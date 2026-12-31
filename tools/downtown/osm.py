"""Keep municipal geometry and © OpenStreetMap contributors ODbL extracts separate.
Input: bounded OSM map XML files, without ever exporting account metadata.
"""
from geodesy import *
from shapely import union_all, polygonize, get_parts, line_merge, MultiLineString
from collections import defaultdict, Counter
import xml.etree.ElementTree as ET

def boundary():
    street=load(survey/'streets.json')
    nodes=['13465489','13464913','13466322','13466982','13465489']
    points=[]; sides={}
    for a,b,name in zip(nodes,nodes[1:],['College St','Yonge St','Queen St W','Spadina Ave']):
        links=[q for q in street if q['name']==name]
        used=set()
        def trace(n):
            if n==b:return []
            for q in links:
                if q['id'] in used or n not in (q['a'],q['b']):continue
                used.add(q['id'])
                direct=n==q['a']
                z=trace(q['b'] if direct else q['a'])
                if z is not None:return [(q['id'],q['p'] if direct else q['p'][::-1])]+z
            return None
        path=trace(a)
        sides[name]=dict(ids=[i for i,_ in path],p=sum([p[:-1] for i,p in path],[])+[path[-1][1][-1]])
        points+=sides[name]['p'][:-1]
    p=Polygon(points)
    assert p.is_valid and abs(p.area-1500000)<10
    save(survey/'boundary.json',dict(area=p.area,sides=sides,ring=points))
    print('Boundary',round(p.area,3),[len(q['ids']) for q in sides.values()])
    return p

def collect():
    nodes={};ways={};rel={};pois={};versions={}
    for path in sorted(raw.glob('*.osm')):
        print(path.name,flush=True)
        for _,e in ET.iterparse(path):
            if e.tag not in {'node','way','relation'}: continue
            i=e.get('id')
            k=e.tag[0]+i
            v=int(e.get('version',1))
            if v<=versions.get(k,-1):e.clear();continue
            versions[k]=v
            t={a.get('k'):a.get('v') for a in e.findall('tag') if a.get('k') not in {'source:geometry','created_by','phone','website','contact:phone','contact:email','email'} and not a.get('k').startswith(('contact:','name:'))}
            if e.tag=='node':
                p=local(e.get('lon'),e.get('lat'))
                nodes[i]=p
                if t and lim[0]<p[0]<lim[2] and lim[1]<p[1]<lim[3]:pois[k]=[t,p]
            if e.tag=='way':ways[i]=(t,[a.get('ref') for a in e.findall('nd')])
            if e.tag=='relation' and t.get('type')=='multipolygon':
                rel[k]=(t,[(a.get('role'),a.get('ref')) for a in e.findall('member') if a.get('type')=='way'])
            e.clear()
    def points(i):return [nodes[n] for n in ways[i][1] if n in nodes]
    links={};rooms={};land={};objects={};parts={};buildings={};tracks={};gaps=[]
    def assemble(m,role):
        a=[]
        for r,i in m:
            if (r or 'outer')!=role or i not in ways:continue
            ps=points(i)
            if len(ps)>1:a.append(LineString(ps))
        if not a:return []
        merged=line_merge(MultiLineString(a))
        return [p for line in lines(merged) if line.is_closed and len(line.coords)>3 for p in flat(Polygon(line.coords).buffer(0))]
    def poly(k,t,g):
        if g.is_empty or g.area<=0 or not g.intersects(frame):return
        if t.get('building') and t['building']!='no':d=buildings
        elif t.get('building:part') and t['building:part']!='no':d=parts
        elif t.get('indoor') or t.get('room'):d=rooms
        else:d=land
        d[k]=[t,rings(g)]
        if t.get('name') and any(t.get(f) for f in ('shop','craft','amenity','tourism','office','leisure','historic','healthcare','public_transport')):
            pois[k]=[t,list(g.representative_point().coords[0])]
    skip=set()
    for k,(t,m) in rel.items():
        holes=assemble(m,'inner')
        outer=assemble(m,'outer')
        for j,g in enumerate(outer):
            for h in holes:
                if g.covers(h.representative_point()):g=g.difference(h)
            for a,p in enumerate(flat(g)):
                poly(k if not j and not a else f'{k}-{j}.{a}',t,p)
        if outer and t.get('building'):skip.update(i for r,i in m if r=='outer')
        if t.get('building') and (not outer or any(i not in ways for r,i in m)):gaps.append(k)
    for i,(t,refs) in ways.items():
        if not t:continue
        k='w'+i
        ps=points(i)
        if len(ps)<2:continue
        l=LineString(ps)
        if not l.intersects(frame):continue
        if t.get('highway'):links[k]=[t,ps]
        if t.get('railway') or t.get('trolley_wire'):tracks[k]=[t,ps]
        if t.get('barrier') or t.get('power') or t.get('man_made') or t.get('natural') or t.get('waterway'):objects[k]=[t,ps]
        if len(ps)>3 and ps[0]==ps[-1] and i not in skip:
            for j,p in enumerate(flat(Polygon(ps).buffer(0))):
                poly(k if not j else f'{k}-{j}',t,p)
    print('Incomplete relations',gaps)
    for name,d in [('buildings',buildings),('parts',parts),('indoor',rooms),('land',land),('roads',links),('tracks',tracks),('objects',objects),('points',pois)]:
        save(survey/('osm-'+name+'.json'),d)
        print(name,len(d))
    return buildings
if __name__=='__main__':
    area=boundary()
    bs=collect()
    within=[i for i,(t,ring) in bs.items() if shape(ring).intersection(area).area>0]
    print('OSM inside',len(within))
