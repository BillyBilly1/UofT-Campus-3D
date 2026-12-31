"""Create a local source crosswalk for the four-street survey.

python3 tools/quad-register.py <survey/ready/file.shp> address.csv campus.osm east.osm north.osm
Python 3.9+, pyshp 3, shapely 2, numpy. Inputs and coverage in docs/quad/README.md.
Only projected observations and source ids are kept, never OSM contributor metadata.
"""
import csv, json, math, sys, subprocess, gzip
from collections import defaultdict
from pathlib import Path
import xml.etree.ElementTree as ET
import shapefile
from shapely.geometry import Point, Polygon, LineString
P=Path('docs/quad')
P.mkdir(exist_ok=True)
def project(lon,lat):
    arm=complex(444.1188778580719,128.71377430210822)
    z=complex((float(lon)+79.4031284576122)*80660.77906857332,(float(lat)-43.6609264355332)*111105.63493802775)*arm.conjugate()/abs(arm)
    return [round(z.real,2), round(z.imag,2)]
def read_points(way):
    return [nodes[ref.get('ref')] for ref in way.findall('nd')]
def dump(file,rows):
    (P/file).write_text(json.dumps(rows,ensure_ascii=False,separators=(',',':'))+'\n')
def bounds():
    bloor,yonge=json.loads(subprocess.check_output(['node','--input-type=module','-e',"""
    import {streetAxis} from './src/simulation/campus/bloor-road.js';
    import {axis} from './src/simulation/campus/yonge-profile.js';
    console.log(JSON.stringify([streetAxis.filter(([x])=>x>=124.36&&x<=1555.91),axis.filter(([y])=>y>=-402.48&&y<=607.75).map(([y,x])=>[x,y])]))
    """]))
    walks=json.load(gzip.open('assets/Campus/walks.json.gz'))['features']
    crescent=next(ps for i,t,ps in walks if t.get('name')=='Spadina Crescent' and t.get('highway')=='primary' and ps[0][0]<135)
    west=[[133.73,573.53],[146.64,388.06],[146.13,205.9],[145.91,0.5],[146.4,-100],*crescent,[147.4,-283],[147.2,-387.9]]
    college=[[156.22,-391.9],[241.39,-394.74],[300.63,-395.51],[399.3,-397.08],[484.13,-398.33],[503.21,-399.68],[644.5,-400.55],[727.71,-400.27],[937.3,-398.91],[958,-398.83],[1206.15,-396.51],[1346.8,-399.1]]
    return bloor+yonge[::-1]+college[::-1]+west[::-1]
boundary=bounds()
area=Polygon(boundary)
assert area.is_valid
print(round(area.area),'square metres')
def keep(g):return not g.is_empty and g.intersects(area) and g.intersection(area).area>0
def tags(e):return {a.get('k'):a.get('v') for a in e.findall('tag')}
ways={}; places={}; roads={}; relations={}
for f in sys.argv[3:]:
    osm=ET.parse(f).getroot()
    nodes={e.get('id'):project(e.get('lon'),e.get('lat')) for e in osm.findall('node')}
    for e in osm:
        t=tags(e)
        if not t and e.tag!='way':continue
        if e.tag=='relation':
            if t.get('building') and t.get('type')=='multipolygon':
                relations[e.get('id')]=(t,[(child.get('role'),child.get('ref')) for child in e.findall('member') if child.get('type')=='way'])
            continue
        if e.tag=='way':
            ps=read_points(e)
            if len(ps)<2:continue
            ways[e.get('id')]=(t,ps)
            if t.get('highway') in {'primary','secondary','tertiary','residential','unclassified','living_street','service','pedestrian'} and t.get('name') and area.intersects(LineString(ps)):
                roads[e.get('id')]=[t['name'],ps]
            pt=Polygon(ps).buffer(0).representative_point() if len(ps)>=4 and ps[0]==ps[-1] else LineString(ps).interpolate(.5, normalized=True)
        elif e.tag=='node':pt=Point(nodes[e.get('id')])
        else:continue
        category=next((t[k] for k in ['shop','amenity','tourism','office','craft','leisure','historic'] if k in t),'')
        if t.get('name') and category and area.contains(pt):
            places[e.tag[0]+e.get('id')]=[*pt.coords[0],t['name'],category,(t.get('addr:housenumber','')+' '+t.get('addr:street','')).strip(),t.get('level','')]
buildings={};parts={};masses={};courtyards=defaultdict(list)
def building(key,t,ps,inner=None):
    if len(ps)<3:return
    g=Polygon(ps,inner or []).buffer(0)
    if not keep(g):return
    selected={k:t[k] for k in ['name','building','building:part','building:levels','building:material','building:colour','roof:shape','roof:material','height','addr:housenumber','addr:street','start_date','architect','wikimedia_commons'] if k in t}
    dst=buildings if t.get('building') else parts
    dst[key]=[selected,ps,inner or []]
# Assemble member paths before clipping. A chord between the ends of a
# partially mapped perimeter would turn the Hart House court into five lots.
def rings(members,role):
    pending={k:ways[k][1] for kind,k in members if kind==role and k in ways}
    while pending:
        key=next(iter(pending)); chain=pending.pop(key)[:]
        while chain[0]!=chain[-1]:
            nextkey=next((k for k,p in pending.items() if chain[-1] in (p[0],p[-1])),None)
            if nextkey is None:break
            p=pending.pop(nextkey)
            chain.extend((p if p[0]==chain[-1] else p[::-1])[1:])
        if len(chain)>3 and chain[0]==chain[-1]:yield key,chain
outer=set()
for rid,(t,members) in relations.items():
    holes=[p for _,p in rings(members,'inner')]
    for k,ps in rings(members,'outer'):
        inside=[h for h in holes if Polygon(ps).buffer(0).contains(Point(h[0]))]
        building('R'+rid+'-'+k,{**ways[k][0],**t},ps,inside)
        outer.update(k for role,k in members if role=='outer')
for k,(t,ps) in ways.items():
    if k not in outer and (t.get('building') or t.get('building:part')):building('O'+k,t,ps)
print('OSM',len(buildings),len(parts),len(places))
city=shapefile.Reader(sys.argv[1]); R=6378137
for obj in city.iterShapeRecords(bbox=(-8841400,5409500,-8834300,5417500)):
    points=[project(math.degrees(x/R),math.degrees(math.atan(math.sinh(y/R)))) for x,y in obj.shape.points]
    for j,(a,b) in enumerate(zip(obj.shape.parts,list(obj.shape.parts)[1:]+[len(points)])):
        ps=points[a:b]
        if len(ps)<3:continue
        g=Polygon(ps).buffer(0)
        if keep(g):
            key='T'+str(obj.record.oid)
            if sum(a*d-b*c for (a,b),(c,d) in zip(ps,ps[1:]))>0:
                courtyards[key].append(ps)
                continue
            assert key not in masses
            masses[key]=[round(obj.record.AVG_HEIGHT,2),ps]
print('City',len(masses))
addr={}
with open(sys.argv[2],encoding='utf-8-sig') as f:
    for r in csv.DictReader(f):
        if not r['geometry'] or r['geometry']=='None' or '-79.3' not in r['geometry'] and '-79.4' not in r['geometry']:continue
        coords=json.loads(r['geometry'])['coordinates']
        lon,lat=coords[0] if isinstance(coords[0],list) else coords
        if -79.406<lon<-79.382 and 43.656<lat<43.672:
            pt=project(lon,lat)
            if area.covers(Point(pt)):
                addr[r['ADDRESS_POINT_ID']]=[*pt,r['ADDRESS_FULL'],r['ADDRESS_CLASS'],r['GENERAL_USE'],r['PLACE_NAME'] if r['PLACE_NAME']!='None' else '']
print('Addresses',len(addr))
dump('openstreetmap.json',dict(credit='© OpenStreetMap contributors. ODbL 1.0. https://www.openstreetmap.org/copyright',boundary=boundary,buildings=buildings,parts=parts,places=places,roads=roads))
dump('municipal.json',dict(credit='Contains information licensed under the Open Government Licence – Toronto. 3D Massing 2025 and One Address Repository.',masses=masses,courtyards=courtyards,addresses=addr))
