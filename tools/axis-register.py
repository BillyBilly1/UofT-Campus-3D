"""Reconcile street frontage candidates with the Campus projection.
python3 tools/axis-register.py DIRECTORY [DINESAFE.CSV]
DIRECTORY contains OSM XML extracts, unmodified CKAN datastore address
responses (address-points-*.json), and the City 2025 3D Massing SHP.
Requires pyshp, Shapely 2 and Node. Exports no OSM user metadata.
"""
import csv, json, math, re, sys, subprocess
from collections import defaultdict
from pathlib import Path
from xml.etree import ElementTree
import shapefile
from shapely.geometry import Polygon, Point, LineString, box
from shapely import STRtree, union_all

base = Path(sys.argv[1])
def local(lon,lat):
    offset=complex((float(lon)+79.4031284576122)*80660.77906857332,(float(lat)-43.6609264355332)*111105.63493802775)
    axis=complex(444.1188778580719,128.71377430210822)
    z=offset*axis.conjugate()/abs(axis)
    return round(z.real,2),round(z.imag,2)

def records(pattern):
    for path in sorted(base.glob(pattern)):
        for r in json.loads(path.read_text())['result']['records']:
            if r.get('geometry') and r['geometry']!='None':
                yield r

def point(row):
    p=json.loads(row['geometry'])['coordinates']
    return local(*(p[0] if isinstance(p[0],list) else p))

def segment(y):
    return 'Avenue' if y>690 else 'Queen’s Park' if y>-458 else 'Medical' if y>-984 else 'Civic'

plan=json.loads(subprocess.check_output(['node','--input-type=module','-e',"""
 import {axisRings} from './src/simulation/campus/axis.js';
 import {profile,junctions} from './src/simulation/campus/axis-profile.js';
 console.log(JSON.stringify([axisRings,junctions.map(([y,,l,r,w])=>[profile(y)[0],y,l,r,w])]))
"""]))
strips=[box(889,676,983,1368),box(897,-1528,1021,-455),
        box(869,270,1022,676),box(799,-350,1110,270),box(863,-459,1050,-348)]
for x,y,l,r,w in plan[1]:
    strips.append(box(x-l-5,y-w-24,x+r+5,y+w+24))
band=union_all(strips)
masks=[Polygon(q).buffer(0) for q in plan[0] if len(q)>2]
masks=union_all([q for q in masks if q.area>8])
mass=shapefile.Reader(str(next(base.glob('*.shp'))))
lots=[]
R=6378137
for s in mass.iterShapeRecords(bbox=(-8841400,5404000,-8834300,5417500)):
    ps=[local(math.degrees(x/R),math.degrees(math.atan(math.sinh(y/R)))) for x,y in s.shape.points]
    for i,j in zip(s.shape.parts,list(s.shape.parts)[1:]+[len(ps)]):
        ring=ps[i:j-1]
        if len(ring)<3:continue
        g=Polygon(ring).buffer(0)
        if g.area>1 and band.intersects(g):
            lots.append((s.record.oid,round(s.record.AVG_HEIGHT,2),g))
tree=STRtree([g for _,_,g in lots])
def match(pt):
    if pt.is_empty:return ('','','','')
    choices=[]
    for i in tree.query(pt.buffer(6)):
        oid,h,g=lots[i]
        d=pt.distance(g)
        if d<=6:choices.append((round(d,2),-h,oid,i))
    if not choices:return ('','','','')
    d,h,oid,i=min(choices)
    g=lots[i][2]
    return oid,-h,d,round(masks.intersection(g).area/g.area,3) if segment(pt.y)!='Queen’s Park' else ''

def write(name,fields,rows):
    with open('docs/axis-'+name+'.csv','w',newline='') as fp:
        w=csv.writer(fp,lineterminator='\n')
        w.writerow(fields.split(','))
        w.writerows(sorted(rows,key=lambda r:(-r[1],r[0],str(r[2]))))
    print(name,len(rows))

features={}
nodes={}
roads=defaultdict(dict)
for file in sorted(base.glob('*.osm')):
    for r in ElementTree.parse(file).getroot():
        t={a.get('k'):a.get('v') for a in r.findall('tag')}
        if r.tag=='node':
            p=local(r.get('lon'),r.get('lat'))
            nodes[r.get('id')]=p
        elif r.tag=='way' and t.get('name'):
            ps=[nodes[a.get('ref')] for a in r.findall('nd')]
            if len(ps)>=2 and t.get('highway') in {
                'residential','unclassified','secondary','tertiary','primary','trunk','primary_link'
            }:
                roads[t['name'].upper()][r.get('id')]=LineString(ps)
            if len(ps)<3:continue
            g=Polygon(ps).buffer(0)
            if g.is_empty:continue
            p=g.representative_point().coords[0]
        else:continue
        if t.get('name') and band.contains(Point(p)):
            features[r.tag+'/'+r.get('id')]=(p,t)

def norm(a):
    return re.sub(r'\s+',' ',a.lower().strip()).replace('street','st').replace('avenue','ave').replace(' west',' w').replace('road','rd')
pois=[]
tags=defaultdict(list)
for key,(p,t) in features.items():
    if not any(k in t for k in ('shop','amenity','office','tourism','craft','building','leisure','railway')):continue
    a=(t.get('addr:housenumber','')+' '+t.get('addr:street','')).strip()
    if a:tags[norm(a)].append(t['name'])
    pois.append([*map(lambda z:round(z,2),p),key,a,t['name'],t.get('level',''),t.get('building:levels',''),t.get('building:material',''),t.get('shop',t.get('amenity','')), '候选，街面可见性、营业日期和楼层须另核'])
write('pois','x,y,osm,address,name,level,floors,material,type,status',pois)

inspections=defaultdict(dict)
if len(sys.argv)>2:
    for r in csv.DictReader(open(sys.argv[2])):
        a,n,d=norm(r['address']),r['estName'],r['inspectionDate']
        if d[:10]<='2026-05-31':
            inspections[a][n]=max(inspections[a].get(n,''),d[:10])
addresses=[]
for r in records('address-points-*.json'):
    p=point(r)
    if not band.contains(Point(p)):continue
    a=r['ADDRESS_FULL']
    k=norm(a)
    place_name = r.get('PLACE_NAME') or ''
    addresses.append([*p,segment(p[1]),a,r['ADDRESS_POINT_ID'],'' if place_name == 'None' else place_name,
        ' / '.join(sorted(set(tags[k]))),' / '.join(f'{n} ({d})' for n,d in sorted(inspections[k].items())),
        *match(Point(p)), '最近体量与碰撞覆盖率仅作定位，详见分区档案'])
write('addresses','x,y,area,address,city_id,city_place,osm_names,dinesafe_last_by_may_2026,nearest_mass,height_m,distance_m,plan_overlap,status',addresses)

# This measures agreement with the input centreline, not independent ground
# truth. Omit the intersection centre at a T where the way ends at a kerb.
crossings,stops=json.loads(subprocess.check_output(['node','--input-type=module','-e',"""
 import {junctions,profile,crossY} from './src/simulation/campus/axis-profile.js';
 import {axisStops} from './src/simulation/campus/axis.js';
 import {axisBase} from './src/simulation/campus/locations.js';
 const rows=junctions.filter(j=>j[1]).map(j=>{
   const [x,w]=profile(j[0]);
   const points=[-80,-53,-31,-15,0,15,31,53,80]
     .filter(v=>v>=-j[2] && v<=j[3] && Math.abs(v)>=(j[9]||0) && (v!==0 || j[2] && j[3]))
     .map(v=>[x+v,crossY(j,v)]);
   return [j,x,w,points];
 });
 console.log(JSON.stringify([rows,axisStops.map((v,i)=>[i+axisBase+1,v[2],v[3]])]));
"""]))
with open('docs/axis-junctions.csv','w',newline='') as fp:
    out=csv.writer(fp,lineterminator='\n')
    out.writerow(['street','x','y','main_curb_m','side_curb_m','west_m','east_m','setback_m',
                  'signal_model','tracks','nearest_stop','osm_way','samples','max_center_offset_m','note'])
    for j,x,width,points in crossings:
        y,name,left,right,side=j[:5]
        title=name.replace(' ST',' STREET').replace(' AVE',' AVENUE').replace(' RD',' ROAD')
        if title.endswith(' W'):title+='EST'
        ways=roads[title]
        near=[min((g.distance(Point(p)),k) for k,g in ways.items()) for p in points if ways]
        stop=min(stops,key=lambda t:(t[1]-x)**2+(t[2]-y)**2)
        out.writerow([title,round(x,2),y,round(width*2,2),round(side*2,2),left,right,
                      j[9] if len(j)>9 else 0,int(len(j)>7 and j[7]),int(len(j)>8 and j[8]),
                      'M'+str(stop[0]),' '.join(sorted({k for d,k in near})),len(near),
                      max((round(d,2) for d,k in near),default=''),
                      '路宽和车道为估计，偏差仅相对 OSM 路线抽样'])
print('junctions',len(crossings))
