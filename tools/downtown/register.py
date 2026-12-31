"""Municipal and OSM inventory, including interior buildings and both street walls.
Inspection links identify sources. Registration never implies visual approval.
"""
from geodesy import *
import csv, re, itertools
from shapely import union_all, STRtree, polygonize, get_parts, line_interpolate_point
from collections import Counter,defaultdict
from urllib.parse import quote
boundary=load(survey/'boundary.json')
inside=Polygon(boundary['ring'])
sides={n:LineString(s['p']) for n,s in boundary['sides'].items()}
roadIds={v for s in boundary['sides'].values() for v in s['ids']}
rawstreets=load(survey/'streets.json')
def blocks():
    # Join by intersection key, not rounded endpoint coordinates. Divided
    # boulevards use the City's single centreline. Keep lanes as internal edges.
    nodes=defaultdict(list)
    for q in rawstreets:
        for k,p in zip('ab',[q['p'][0],q['p'][-1]]): nodes[q[k]].append(p)
    junctions={i:np.mean(a,axis=0).tolist() for i,a in nodes.items()}
    edges=[]; streets=[]
    for q in rawstreets:
        p=[junctions[q['a']],*q['p'][1:-1],junctions[q['b']]]
        path=LineString(p)
        streets.append(path)
        if q['kind'] in ('Local','Major Arterial','Minor Arterial','Collector','Collector Ramp'):edges.append(path)
    group=list(get_parts(polygonize(get_parts(union_all(edges)))))
    # Resolve sub-centimetre centreline rounding by clipping boundary cells
    # to the official boundary and returning each sliver to its closest cell.
    area=[g.intersection(inside) for g in group if inside.covers(g.representative_point())]
    for sliver in flat(inside.difference(union_all(area))):
        i=max(range(len(area)),key=lambda j:sliver.boundary.intersection(area[j].boundary).length)
        area[i]=area[i].union(sliver).buffer(0)
    assert all(p.geom_type=='Polygon' for p in area), 'disconnected block'
    area.sort(key=lambda p:(-round(p.centroid.y/50),p.centroid.x))
    units=[]; idx=STRtree(streets)
    def sector(x,y):
        return ('S' if x<490 else 'G' if x<740 else 'U' if x<1100 else 'B' if x<1350 else 'Y')+('1' if y>-630 else '2' if y>-820 else '3' if y>-973 else '4' if y>-1185 else '5')
    for i,g in enumerate(area):
        u,v=g.centroid.coords[0]
        names=set(); lanes=set()
        for j in idx.query(g.buffer(.02)):
            s=rawstreets[j];line=streets[j]
            if s['kind']=='Laneway' and line.intersection(g).length>1:lanes.add(s['name'])
            elif line.intersection(g.boundary.buffer(.02)).length>1:names.add(s['name'])
        units.append(dict(code=sector(u,v)+'-'+str(i+1).zfill(2),p=rings(g),x=round(u,2),y=round(v,2),area=round(g.area,2),roads=sorted(names),lanes=sorted(lanes)))
    save(survey/'blocks.json',units)
    print('Blocks',len(area),round(sum(g.area for g in area),2),'left',round(inside.difference(union_all(area)).area,3))
    return area,units

class Collection:
    def __init__(self,items,polys):
        self.ids=items
        self.g=polys
        self.idx=STRtree(polys)
    def cover(self,p):
        scores=[]
        for i in self.idx.query(p):
            g=self.g[i]
            a=g.intersection(p).area
            if a>1e-4:scores.append([self.ids[i],round(a,3),round(a/g.area,4),round(a/p.area,4)])
        return sorted(scores,key=lambda o:-o[1])
def firstwall(c):
    picked=defaultdict(set)
    # Sweep outward at half-metre spacing along every real centreline segment.
    for name,l in sides.items():
        for a,b in zip(l.coords,list(l.coords)[1:]):
            a,b=complex(*a),complex(*b)
            v=(b-a)/abs(b-a); n=v*1j
            if inside.contains(Point((a+n*3).real,(a+n*3).imag)):n=-n
            for s in np.arange(.12,abs(b-a),.5):
                p=a+v*s
                start=Point(p.real,p.imag)
                line=LineString([(p.real,p.imag),((p+n*110).real,(p+n*110).imag)])
                d=[]
                for i in c.idx.query(line,predicate='intersects'):
                    g=c.g[i]
                    q=g.intersection(line)
                    if q.length<.01:continue
                    d.append((start.distance(q),i))
                if d:
                    m=min(d)[0]
                    for k,i in d:
                        if k<=m+1.5:picked[c.ids[i]].add(name)
    return picked

def load_obs():
    mass=load(survey/'mass2025.json')
    b=load(survey/'osm-buildings.json')
    parts=load(survey/'osm-parts.json')
    geo26=load(survey/'patches.json') if (survey/'patches.json').exists() else []
    ids=defaultdict(list)
    for q in mass:ids[q['id']].append(shape(q['ring']))
    geo={k:union_all(v) for k,v in ids.items()}
    patch={str(q['id'])+'@'+q['tile']+'#'+str(q['fid']):q for q in geo26 if q['surfaces']}
    topo={str(r['t']['OBJECTID'])+'.'+str(r['part']):r for r in load(survey/'topo-building-outlines.json')}
    return {
        'topo':(Collection(list(topo),[shape(r['p']) for r in topo.values()]),{k:v['t'] for k,v in topo.items()}),
        'mass':(Collection(list(geo),list(geo.values())),{r['id']:r for r in mass}),
        'osm':(Collection(list(b),[shape(p) for t,p in b.values()]),{k:v[0] for k,v in b.items()}),
        'parts':(Collection(list(parts),[shape(p) for t,p in parts.values()]),{k:v[0] for k,v in parts.items()}),
        'patch':(Collection(list(patch),[union_all([shape(p) for p in q['surfaces']]).buffer(0) for q in patch.values()]),patch)}
def register():
    areas,units=blocks()
    blocksIndex=Collection([u['code'] for u in units],areas)
    obs=load_obs()
    addr=load(survey/'addresses.json')
    at=STRtree([Point(*p[:2]) for p in addr])
    points=load(survey/'osm-points.json')
    points={k:v for k,v in points.items() if v[0].get('name') and any(t in v[0] for t in ('office','shop','amenity','craft','historic','healthcare','tourism','leisure'))}
    placeIds=list(points)
    pt=STRtree([Point(*points[k][1]) for k in placeIds])
    # Cross-check the existing game by delivered triangles, not an AABB.
    audit=qa/'adversary/baseline/footprints-25.csv'
    results={int(r['id']):r for r in csv.DictReader(audit.open(encoding='utf-8-sig'))} if audit.exists() else {}
    regs={}
    for kind in ['mass','osm','patch','parts','topo']:
        c,meta=obs[kind]
        wall=firstwall(c) if kind!='parts' else {}
        records={}
        for i,(k,g) in enumerate(zip(c.ids,c.g)):
            if g.is_empty or g.area<=.0001:continue
            d=inside.distance(g)
            a=inside.intersection(g).area
            if d>110 and k not in wall:continue
            addresses=[addr[j] for j in at.query(g,predicate='covers')]
            frontage=any(r[-1] and int(r[-1]) in roadIds for r in addresses)
            ref=results.get(k,{})
            if a>.0001:scope='inside'
            elif k in wall or frontage or ref.get('scope')=='界外边界门牌':scope='frontage'
            elif d<=36 or ref.get('scope')=='界外邻路':scope='edge'
            else:continue
            p=g.representative_point();x,y=p.coords[0]
            bl=blocksIndex.cover(g)
            nearest=min(sides,key=lambda s:sides[s].distance(g))
            block=bl[0][0] if bl and bl[0][3]>.012 else 'F-'+nearest.split(' ')[0]
            names=sorted(set(r[3] for r in addresses if r[3]))
            places=sorted(placeIds[j] for j in pt.query(g.buffer(.75),predicate='covers'))
            obsIds={m:obs[m][0].cover(g) for m in obs if m!=kind and not (m=='parts' and kind=='patch')}
            u=meta[k]
            if kind in ('osm','parts'):
                name=u.get('name','')
                h=u.get('height','')
                inferred=(u.get('addr:housenumber','')+' '+u.get('addr:street','')).strip()
                if inferred and not names:names=[inferred]
            else:
                name=next((obs['osm'][1][key].get('name') for key,b,pc,pr in obsIds['osm'] if pr>.28 and obs['osm'][1][key].get('name')),'')
                h=u.get('h',u.get('height',u.get('DERIVED_HEIGHT','')))
            rec=dict(id=k,scope=scope,block=block,side=sorted(wall.get(k,set())),x=round(x,3),y=round(y,3),area=round(g.area,3),inside=round(a,3),name=name,height=h,addresses=names,addressIds=sorted(r[2] for r in addresses),places=places,**obsIds)
            if kind=='topo':rec.update(subtype=u['SUBTYPE_DESC'],date=u.get('LAST_GEOMETRY_MAINT',''))
            if kind=='mass' and ref:rec.update(baseline=ref['groups'],score=float(ref['covered'] or 0),preCheck=ref['issue'])
            records[k]=rec
        print(kind,len(records),Counter(r['scope'] for r in records.values()),flush=True)
        save(survey/('register-'+kind+'.json'),records)
        regs[kind]=records
    return regs
if __name__=='__main__':register()
