"""Offline cross-reference for the 2026-05 Bloor field study.
python3 tools/bloor-register.py survey-folder
Inputs are the City's 2025 3D Massing SHP (pyshp), CKAN JSON results for
Bloor, DineSafe CSV and OSM XML extracts. No user or changeset metadata.
"""
import csv, glob, json, math, re, sys
from collections import defaultdict
from pathlib import Path
from xml.etree import ElementTree
from shapely.geometry import Polygon, Point, box
import shapefile

base = Path(sys.argv[1])
def local(lon,lat):
    offset=complex((float(lon)+79.4031284576122)*80660.77906857332,(float(lat)-43.6609264355332)*111105.63493802775)
    axis=complex(444.1188778580719,128.71377430210822)
    z=offset*axis.conjugate()/abs(axis)
    return round(z.real,2),round(z.imag,2)

def records(pattern):
    for file in base.glob(pattern):
        yield from json.loads(file.read_text())['result']['records']

def point(row):
    p=json.loads(row['geometry'])['coordinates']
    return local(*(p[0] if isinstance(p[0],list) else p))

def segment(x):
    return 'Annex' if x<124.36 else 'St George' if x<460.03 else 'Museum' if x<937.64 else 'Mink' if x<1330.34 else 'Yonge'

band=box(-597,571,1657,689)
R=6378137
mass=shapefile.Reader(str(next(base.glob('*.shp'))))
lots=[]
for s in mass.iterShapeRecords(bbox=(-8841400,5409500,-8834300,5417500)):
    ps=[local(math.degrees(x/R),math.degrees(math.atan(math.sinh(y/R)))) for x,y in s.shape.points]
    for i,j in zip(s.shape.parts,list(s.shape.parts)[1:]+[len(ps)]):
        ring=ps[i:j-1]
        if len(ring)<3:continue
        poly=Polygon(ring).buffer(0)
        if poly.intersects(band) and poly.area>.8:
            lots.append((s.record.oid,round(s.record.AVG_HEIGHT,2),ring,poly))

nodes={}
features={}
for file in sorted(base.glob('*.osm')):
    for r in ElementTree.parse(file).getroot():
        t={a.get('k'):a.get('v') for a in r.findall('tag')}
        if r.tag=='node':
            p=local(r.get('lon'),r.get('lat'))
            nodes[r.get('id')]=p
        elif r.tag=='way' and (t.get('building') or t.get('name')):
            ps=[nodes[a.get('ref')] for a in r.findall('nd')]
            if len(ps)<3:continue
            g=Polygon(ps).buffer(0)
            if g.is_empty:continue
            p=g.representative_point().coords[0]
        else:continue
        if t and band.contains(Point(p)):features[r.tag+'/'+r.get('id')]=(p,t)

addr=defaultdict(list)
for row in records('address-points-*.json'):
    p=point(row)
    if (-598.5<=p[0]<=1658 or row['ADDRESS_FULL'] in ('2 Bloor St E','20 Bloor St E')) and 505<p[1]<790:
        addr[row['ADDRESS_FULL']].append((p,row['ADDRESS_POINT_ID'],row['PLACE_NAME']))
candidates=defaultdict(dict)
for row in csv.DictReader(open(base/'dinesafe.csv')):
    m=re.match(r'(\d+\w?) Bloor St ([WE])\b',row['address'],re.I)
    if not m:continue
    a=m[1].upper()+' Bloor St '+m[2].upper()
    if a in addr:
        name=row['estName']
        candidates[a][name]=min(candidates[a].get(name,'9999'),row['inspectionDate'])

def near(p):
    result=[]
    for oid,h,pts,g in lots:
        d=g.distance(Point(p))
        if d<=5:result.append((round(d,2),-h,oid))
    return sorted(result)
objects=[]
tags=defaultdict(list)
for key,(p,t) in features.items():
    if not t.get('name') or not any(k in t for k in ['amenity','shop','office','tourism','craft','building','leisure','railway']):continue
    a=t.get('addr:housenumber','')+' '+t.get('addr:street','').replace('Street West','St W').replace('Street East','St E')
    if a.strip() in addr:tags[a].append(t['name'])
    objects.append([round(p[0],2),round(p[1],2),key,a.strip(),t['name'],t.get('level',''),t.get('building:levels',''),t.get('building:material',''),t.get('shop',t.get('amenity','')), '待核实可见性、日期及楼层'])
def write(file,header,rows):
    with open('docs/bloor-'+file+'.csv','w',newline='') as fp:
        w=csv.writer(fp,lineterminator='\n')
        w.writerow(header.split(','))
        w.writerows(sorted(rows))
    print(file,len(rows))
output=[]
for a,points in addr.items():
    (x,y),code,title=min(points,key=lambda e:abs(e[0][1]-630))
    matches=near((x,y))
    first=matches[0] if matches else ('','','')
    output.append([x,y,segment(x),a,code, ' / '.join(sorted(set(tags[a]))), ' / '.join(n+' ('+d+')' for n,d in candidates[a].items()),first[2],-first[1] if first[1] else '',first[0], title if title!='None' else '', '初查，参照分段核实表'])
write('addresses','x,y,area,address,city_id,osm_name,dinesafe_first_available,nearest_mass,height_m,distance_m,city_place,status',output)
write('pois','x,y,osm,address,name,level,floors,material,type,status',objects)
write('mass','x,y,oid,height_m,ring_m,source',[[round(g.centroid.x,2),round(g.centroid.y,2),oid,h,json.dumps(ps,separators=(',',':')),'Toronto 3D Massing 2025'] for oid,h,ps,g in lots])
write('trees','x,y,ewms,species,dbh_cm,setting',[[*point(r),r['EWMS_ID'],r['SPECIES_CODE'],r['TREE_SIZE_DBH'],r['GROWING_ENVIRONMENT_TYPE']] for r in records('street-tree-*.json') if band.contains(Point(point(r)))])
