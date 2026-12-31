"""Correlate independent building records and the shipped mesh, never count a hit as approval."""
from collections import Counter,defaultdict
from pathlib import Path
from shapely import Polygon,Point,STRtree,contains_xy,union_all
import numpy as np
import csv,math,json,sys
P=Path('docs/quad')
scan=Path(sys.argv[1] if len(sys.argv)>1 else 'qa/quad/grid')
trace=Path(sys.argv[2] if len(sys.argv)>2 else 'qa/facades/campus.csv')
model=json.loads((scan/'grid.json').read_text())
groups=model['groups']
west,south,scale=[model[k] for k in ['west','south','scale']]
def load(name,type):
    return np.fromfile(scan/(name+'.bin'),dtype=type).reshape(model['height'],model['width'])
heights,ids,detail=load('z','<f4'),load('group','<u2'),load('detail','<u4')
def samples(poly):
    a,b,c,d=poly.bounds
    x0=max(0,math.floor((a-west)*scale));y0=max(0,math.floor((b-south)*scale))
    x1=min(model['width'],math.ceil((c-west)*scale));y1=min(model['height'],math.ceil((d-south)*scale))
    y,x=np.mgrid[y0:y1,x0:x1]
    inside=contains_xy(poly,west+(x+.5)/scale,south+(y+.5)/scale)
    y,x=y[inside],x[inside]
    if not x.size:return 0,0,0,[],[]
    z=heights[y,x]
    ordered=Counter(ids[y,x].tolist())
    ordered.pop(0,None)
    g=[groups[i] for i,n in ordered.most_common() if n>=max(1,len(x)*.004)][:12]
    return round(float(np.mean(z>0)),3),round(float(np.percentile(z,90)),2),int(detail[y,x].sum()),[a['id'] for a in g],list(dict.fromkeys(a['file'].split('campus/')[-1] for a in g))
def sector(x,y):
    if x<463-.009*y:return 'W'+str(1+(y<388)+(y<206)+(y<0)+(y<-245))
    if x<942-.015*y:return 'C'+str(1+(y<410)+(y<235)+(y<55)+(y<-155))
    return ('P' if x<1344-.022*y else 'E')+str(1+(y<450)+(y<215)+(y<10)+(y<-217))
def loc(g):
    p=g.representative_point()
    return round(p.x,2),round(p.y,2)
def write(name,rows):
    with open(P/(name+'.csv'),'w',encoding='utf-8-sig',newline='') as f:
        out=csv.DictWriter(f,fieldnames=rows[0].keys(),lineterminator='\n')
        out.writeheader()
        for r in sorted(rows,key=lambda r:(r['sector'], -float(r['y']),float(r['x']))):
            out.writerow({k:' | '.join(map(str,v)) if isinstance(v,list) else v for k,v in r.items()})
def catalog(key):return json.loads((P/(key+'.json')).read_text())
city,osm=catalog('municipal'),catalog('openstreetmap')
footprints=osm['buildings']
outlines={k:Polygon(p,h).buffer(0) for k,(t,p,h) in footprints.items()}
masses={k:Polygon(p,city["courtyards"].get(k,[])).buffer(0) for k,(z,p) in city['masses'].items()}
paths={r['id']:r for r in csv.DictReader(open(trace,encoding='utf-8-sig'))}
class Index:
    def __init__(self,shapes):
        self.keys=list(shapes)
        self.tree=STRtree(list(shapes.values()))
        self.data=shapes
    def matches(self,shape):
        pairs=[]
        for i in self.tree.query(shape):
            k=self.keys[i]; g=self.data[k]
            a=g.intersection(shape).area
            if a>min(2.,.07*min(g.area,shape.area)):pairs.append((a,k))
        return [k for _,k in sorted(pairs,reverse=True)]
    def closest(self,pt,dist):
        found=[self.keys[i] for i in self.tree.query(pt,predicate='dwithin',distance=dist)]
        return sorted(found,key=lambda k:(self.data[k].distance(pt),self.data[k].area,k))
oi=Index(outlines);mi=Index(masses)
cross={k:oi.matches(g) for k,g in masses.items()}
# A municipal object can be an independent construction, courtyard or canopy.
# Keep it in the work queue when OSM covers less than a quarter of its area.
residual={k:g for k,g in masses.items() if not cross[k] or union_all([outlines[o] for o in cross[k]]).intersection(g).area<.25*g.area}
work={**outlines,**residual}
wi=Index(work)
addresses=defaultdict(list);pois=defaultdict(list)
for name,source in [('addresses',city['addresses']),('places',osm['places'])]:
    rows=[]
    for k,(x,y,title,kind,*extra) in source.items():
        pt=Point(x,y);near=wi.closest(pt,12)
        dist=round(work[near[0]].distance(pt),2) if near else ''
        if near and dist<=3:
            table=addresses if name=='addresses' else pois
            table[near[0]].append(title)
        rows.append(dict(sector=sector(x,y),id=k,x=x,y=y,label=title,kind=kind,info=extra,closest=near[:3],distance=dist))
    write(name,rows)
def make(k,g,cityrow=False):
    x,y=loc(g)
    t=footprints.get(k,[{}])[0]
    m=[k] if k in masses else mi.matches(g)
    q=[paths.get(j[1:].split('~')[0],{}) for j in m]
    panes=sum(int(r.get('moduleWindows',0)) for r in q)
    walls=sum(sum(int(r.get(c,0)) for c in ('nearby','skinStyle','collegeFront')) for r in q)
    def names(c):return list(dict.fromkeys(r[c] for r in q if r.get(c)))
    cov,h,n,gr,files=samples(g)
    height=max((city['masses'][j][0] for j in m),default=0)
    risk=[]
    if cov<.55:risk.append('投影稀疏')
    if height>h+6 and h<.73*height:risk.append('偏低候选')
    if panes:risk.append('通用窗格')
    if walls:risk.append('通用墙段')
    if any(('yonge-returns/' in f or 'yonge-mid/' in f or 'context.js' in f or 'horizon' in f) for f in files):risk.append('共用外观待查')
    if n/max(1,g.area)<2:risk.append('细节稀疏候选')
    if k in residual:risk.append('轮廓差异')
    if not m:risk.append('无市府对应')
    if not risk:risk=['逐面待核']
    return dict(sector=sector(x,y),id=k,x=x,y=y,name=t.get('name',''),type=t.get('building','体块'),address=sorted(set(addresses[k])),use=sorted(set(pois[k])),area=round(g.area,2),height=height,roof_fraction=cov,mesh_p90=h,triangles=n,panes=panes,walls=walls,risks=risk,links=cross[k] if cityrow else m,project=names('project')+names('separate'),groups=gr,files=files)
bld=[make(k,g) for k,g in work.items()]
lots=[make(k,g,True) for k,g in masses.items()]
write('buildings',bld);write('masses',lots)
parts=[]
for k,(t,ps,holes) in osm['parts'].items():
    g=Polygon(ps,holes).buffer(0);x,y=loc(g)
    parts.append(dict(sector=sector(x,y),id=k,x=x,y=y,name=t.get('name',''),part=t.get('building:part',''),area=round(g.area,2),buildings=wi.matches(g),masses=mi.matches(g)))
write('parts',parts)
print('building outlines',len(outlines),'additional municipal records',len(residual),'municipal',len(lots),'parts',len(parts))
for col in 'WCPE':
    for i in range(1,6):
        sector_id=col+str(i)
        a=[r for r in bld if r['sector']==sector_id]; b=[r for r in lots if r['sector']==sector_id]
        print(sector_id,len(a),len(b),'generic parts',sum(bool(r['panes']+r['walls']) for r in b),'windows',sum(r['panes'] for r in b),'sparse',sum(r['roof_fraction']<.55 for r in a))
