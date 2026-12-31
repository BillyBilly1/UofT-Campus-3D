"""Read Toronto multipatches at full precision. Build wall schedules and
surface packets keyed by real site. The buildingid alone is not a primary key.
"""
from observations import *
from patch_index import feature
from collections import defaultdict, Counter
from math import hypot, copysign
import mapbox_earcut as cut
import sys,re
from shapely.ops import polygonize
from shapely.geometry.polygon import orient
from functools import lru_cache
pack=qa/'relief'
pack.mkdir(exist_ok=True)
blocks=source/'blocks'
blocks.mkdir(exist_ok=True)
db=surveydata('identity-patch')
survey3=surveydata('register-patch')
massdb=surveydata('identity-mass')
raw3=measured26()
selected={raw3[k]['id']:k for k in db if db[k]['owner']!='duplicate'}
def order(k):return (survey3[k]['block'],-round(survey3[k]['y']),round(survey3[k]['x']))
def physical_base(q):
    # In City Planning model-space the continuous basement prism extends
    # 10 m below the LOCAL floor. The attributes are orthometric spot levels.
    # Reconcile to the actual section, retaining all upper-floor intervals.
    base=q['base']
    bottom=q['bounds'][2]
    if q['source']=='City Planning' and 7.95<base-bottom<11.88:return round(bottom+10,3)
    return base

def clean(f,z):
    p=[]
    for x,y,h in f:
        a=(x,y,round(h-z,3))
        if not p or a!=p[-1]:p.append(a)
    if len(p)>1 and p[0]==p[-1]:p.pop()
    return p
def raw_faces(q):
    fid,t,polys=feature(q)
    base=physical_base(q)
    index={}
    for j,rs in enumerate(polys):
        if not rs:continue
        g=[]
        for path in rs:
            a=clean(path,base)
            if len(a)>2:g.append(a)
        if not g:continue
        if max(z for x,y,z in g[0])<.014:continue
        # Multipatch exterior rings are wound clockwise looking from outside.
        # Opposing duplicate party walls cannot both be visible. Keep a single
        # record with the source index for auditing/hand corrections.
        key=tuple(tuple(sorted(r)) for r in g)
        if key not in index:index[key]=(j,[r[::-1] for r in g])
    return list(index.values())
def normal(p):
    x,y,z=p[0]
    s=t=u=0.
    a,b,c=p[1]
    a-=x;b-=y;c-=z
    for d,e,f in p[2:]:
        d-=x;e-=y;f-=z
        s+=b*f-c*e;t+=c*d-a*f;u+=a*e-b*d
        a,b,c=d,e,f
    return s*.5,t*.5,u*.5

def section(f,z):
    # Intersections in signed order around the vertical plane, including
    # interior openings in a wall. The result is a set of undirected spans.
    cuts=[]
    for ring in f:
        p=ring[-1]
        for q in ring:
            if (p[2]>z)!=(q[2]>z):
                d=(z-p[2])/(q[2]-p[2])
                cuts.append((p[0]+d*(q[0]-p[0]),p[1]+d*(q[1]-p[1])))
            p=q
    if len(cuts)>2:
        k=max((max(t)-min(t),i) for i,t in enumerate(zip(*cuts)))[1]
        cuts.sort(key=lambda t:t[k])
    for a,b in zip(cuts[0::2],cuts[1::2]):
        if hypot(a[0]-b[0],a[1]-b[1])>.00035:yield a,b

def floor_rooms(spans,grid=.002):
    if not spans:return Polygon(),0.,0.
    seg=geo.linestrings(np.array(spans))
    linework=geo.union_all(seg,grid_size=grid)
    polys,extras,dangles,bad=geo.polygonize_full(geo.get_parts(linework))
    sheets=[p for p in flat(polys) if p.area>.000015]
    # A fully enclosed atrium is only an obstacle at its actual walls.
    # Nested contours forming a void retain the parity of the boundary.
    if not sheets:return Polygon(),dangles.length+extras.length,linework.length
    kept=[]
    for p in sheets:
        q=p.representative_point()
        if sum(1 for parent in sheets for ring in parent.interiors if Polygon(ring).contains(q))%2:continue
        kept.append(p)
    body=geo.union_all(kept,grid_size=grid)
    # Thin pilasters below 2 cm cannot close the space between door jambs.
    return body,dangles.length+extras.length,linework.length

def floor_cut(faces,z):
    spans=[line for j,f in faces for line in section(f,z)]
    p,extra,length=floor_rooms(spans)
    if extra>3 and extra>.065*length:
        for step in (.001,.005,.01):
            g,d,l=floor_rooms(spans,step)
            if d<extra and g.area>=p.area*.88:p,extra,length=g,d,l
            if extra<.02*length:break
    return p,extra,length

def plane(rings,n):
    k=max(range(3),key=lambda j:abs(n[j]))
    # Order the projection axes so that a positive 2D cross product is
    # parallel to the exterior normal when lifted back onto the surface.
    a,b=(k+1)%3,(k+2)%3
    if n[k]<0:a,b=b,a
    pts=np.array([(p[a],p[b]) for r in rings for p in r],dtype='f8')
    ringsEnd=np.cumsum([len(r) for r in rings],dtype=np.uint32)
    abc=cut.triangulate_float64(pts,ringsEnd).reshape(-1,3)
    if not len(abc):return []
    xyz=[p for path in rings for p in path]
    return [[xyz[i],xyz[j],xyz[k]] for i,j,k in abc]

def as_rectangle(rings,n):
    if len(rings)!=1 or len(rings[0])!=4 or abs(n[2])>.0001:return None
    p=rings[0]
    low=min(u[2] for u in p);high=max(u[2] for u in p)
    if high-low<.023:return None
    lower=[u[:2] for u in p if u[2]==low]
    if len(lower)!=2 or set(lower)!=set(u[:2] for u in p if u[2]==high):return None
    (a,b),(c,d)=lower
    if (d-b)*n[0]-(c-a)*n[1]<0:a,b,c,d=c,d,a,b
    return a,b,c,d,low,high
def qc(k):
    q=raw3[k]
    f=raw_faces(q);i=q['id']; low=physical_base(q)
    exposed=[];tops=[]; rectcount=0; areawall=0.; rectarea=0.;nangles=0;tiny=0
    for j,rs in f:
        n=normal(rs[0]);area=hypot(*n)
        if area<.000002:tiny+=1;continue
        rect=as_rectangle(rs,n)
        if rect:
            rectcount+=1;rectarea+=area
            x,y,u,v,z,t=rect
            if t-z>1.6 and hypot(u-x,v-y)>1.05:
                exposed.append((j,*rect,round(hypot(u-x,v-y),3)))
        if abs(n[2])<area*.12:areawall+=area
        elif n[2]>area*.95 and area>.8:
            tops.append((j,round(rs[0][0][2],3),round(area,2)))
        else:nangles+=1
    ground,extra,length=floor_cut(f,1.65)
    plan=[rings(orient(s.simplify(.006,preserve_topology=True))) for s in flat(ground)]
    save(pack/(str(i)+'.json'),dict(key=k,base=low,level=1.65,ground=plan,rects=exposed,tops=tops))
    return [k,db[k]['owner'],survey3[k]['block'],low,round(q['bounds'][5]-low,3),len(f),tiny,round(q['poly'].area,1),round(ground.area,1),round(extra,1),round(length,1),rectcount,len(exposed),round(areawall),round(rectarea),nangles,' | '.join(survey3[k]['addresses']),survey3[k]['name']]
if __name__=='__main__':
    keys=[k for k in sorted(db,key=order) if db[k]['owner'] in ('core','joint') or raw3[k]['id'] in (2450,2427,2499,2562)]
    keys=[k for k in keys if raw3[k]['id'] not in (2935,2901,3793)]
    if sys.argv[1:]:keys=[selected[int(i)] for i in sys.argv[1:]]
    rows=[]
    for j,k in enumerate(keys):
        rows.append(qc(k))
        if j%30==0:print(j+1,k,flush=True)
    if len(rows)>120:
        table(qa/'volume-sections.csv','key,owner,block,base,height,n,tiny,roof,occupied,unclosed,length,rectangles,panelSites,wallArea,rectArea,angles,addresses,name',rows)
    else:print(rows)
    print('processed',len(rows))
