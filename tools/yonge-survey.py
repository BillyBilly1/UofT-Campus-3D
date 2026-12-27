"""python3 tools/yonge-survey.py DIRECTORY DINESAFE.csv
Use Toronto CKAN address-points-*Yonge.json, street-tree-data-YONGE ST.json,
and OSM 0.6 XML extracts. Keep camera footage and contributor details local.
"""
import csv, glob, json, os, re, subprocess, sys
from collections import defaultdict
from xml.etree import ElementTree as xml
from pathlib import Path

folder=Path(sys.argv[1])
axis=json.loads(subprocess.check_output(['node','--input-type=module','-e',
  "import {axis} from './src/simulation/campus/yonge-profile.js'; console.log(JSON.stringify(axis))"]))
def project(lon,lat):
    offset=complex((float(lon)+79.4031284576122)*80660.77906857332,(float(lat)-43.6609264355332)*111105.63493802775)
    arm=complex(444.1188778580719,128.71377430210822)
    p=offset*arm.conjugate()/abs(arm)
    return round(p.real,2),round(p.imag,2)
def dist(x,y):
    if -1515<y<2150:
        for (a,b,*_), (u,v,*_) in zip(axis,axis[1:]):
            if a<=y<=u:return x-b-(v-b)*(y-a)/(u-a)
    return 10000
def records(pattern):
    for f in folder.glob(pattern):
        for r in json.loads(f.read_text())['result']['records']:
            if r['geometry']=='None':continue
            p=json.loads(r['geometry'])['coordinates']
            yield project(*(p[0] if isinstance(p[0],list) else p)),r
def write(name,fields,rows):
    with open('docs/yonge-'+name+'.csv','w',newline='') as f:
        out=csv.writer(f,lineterminator='\n')
        out.writerow(fields.split(','))
        out.writerows(sorted(rows,key=lambda r:(-r[1],r[0])))
    print(name,len(rows))
def key(a):
    m=re.match(r'^(\d+[A-Z]?) YONGE (ST|STREET)\b',a.upper())
    return m[1] if m else None
def fixtures(t):
    a=t.get('amenity','')
    if a in ['bench','bicycle_parking','post_box','waste_basket']:return a
    if t.get('highway')=='bus_stop':return 'shelter' if t.get('shelter')=='yes' else 'ttc'
    if t.get('emergency')=='fire_hydrant':return 'plug'
    if t.get('man_made')=='street_cabinet':return 'cabinet'
    if t.get('highway')=='street_lamp':return 'light'
poi={}
fittings={}
nodes={}
footprints={}
for file in sorted(folder.glob('*.osm')):
    for r in xml.parse(file).getroot():
        t={e.get('k'):e.get('v') for e in r.findall('tag')}
        oid=r.tag+'/'+r.get('id','')
        if r.tag=='node':
            x,y=nodes[r.get('id')]=project(r.get('lon'),r.get('lat'))
            kind=fixtures(t)
            if kind and abs(dist(x,y))<13.3:fittings[oid]=[x,y,kind]
        elif r.tag=='way' and (t.get('name') or t.get('building')):
            pts=[nodes[e.get('ref')] for e in r.findall('nd')]
            if not pts:continue
            if t.get('building') and any(1210<a<1870 and -1640<b<2700 for a,b in pts):
                footprints[r.get('id')] = [pts, {k:t[k] for k in ('building','name') if k in t}]
            x,y=(round(sum(a)/len(a),2) for a in zip(*pts))
        else:continue
        if abs(dist(x,y))>112 or not t.get('name'):continue
        typ=next((t[k] for k in ['shop','amenity','leisure','office','craft','building','tourism','railway'] if k in t),None)
        if not typ:continue
        addr=(t.get('addr:housenumber','')+' '+t.get('addr:street','')).strip()
        poi[oid]=[x,y,oid,addr,t['name'],typ,t.get('level',''),t.get('building:levels',''),t.get('building:material','')]
(folder/'yonge-buildings.json').write_text(json.dumps([footprints,{}]))
write('pois','x,y,osm,address,name,type,level,storeys,material',poi.values())
tenants=defaultdict(set)
for x,y,oid,addr,name,*_ in poi.values():
    if key(addr):tenants[key(addr)].add(name)
seen=defaultdict(dict)
for r in csv.DictReader(open(sys.argv[2])):
    k=key(r['address'])
    day=r['inspectionDate'][:10]
    if k and day<='2026-05-31':
        name=r['estName']
        seen[k][name]=max(day,seen[k].get(name,''))
addresses=[]
for (x,y),r in records('address-points-*Yonge.json'):
    if abs(dist(x,y))>130:continue
    addr=r['ADDRESS_FULL']
    k=key(addr)
    if not k:continue
    addresses.append([x,y,'E' if dist(x,y)>0 else 'W',addr,r['ADDRESS_POINT_ID'],r['PLACE_NAME'] or '',
        ' / '.join(sorted(tenants[k])),' / '.join(sorted('%s (%s)'%(n,d) for n,d in seen[k].items()))])
write('addresses','x,y,side,address,municipal_id,place,osm_candidates,dinesafe_last_by_may_2026',addresses)
trees=[]
for (x,y),r in records('street-tree-data-YONGE ST.json'):
    if abs(dist(x,y))<14 and r['TREE_SIZE_DBH'] and r['TREE_SIZE_DBH']>0:
        trees.append([x,y,r['SPECIES_CODE'],r['TREE_SIZE_DBH'],r['EWMS_ID']])
with open('src/simulation/campus/yonge-sites.js','w') as f:
    for name,rows,src in [('trees',trees,'Toronto Street Tree Data. Species, DBH (cm), EWMS.'),('fittings',list(fittings.values()),'© OpenStreetMap contributors (ODbL). Pre-clearance coordinates.')]:
        print('// '+src+'\nexport const '+name+' = [',file=f)
        for row in sorted(rows,key=lambda r:-r[1]):print('  '+json.dumps(row)+',',file=f)
        print('];',file=f)
        print(name,len(rows))
