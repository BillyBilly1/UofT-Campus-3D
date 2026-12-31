"""Read the local One Address export for the new lots and disputed labels."""
import csv
import json
import os
from pathlib import Path
from shapely import Polygon, Point
d=Path(os.environ.get('EVIDENCE','qa/spadina-adversary/facades13'))
base=json.loads((d/'inventory.json').read_text())+json.loads((d/'dupont/inventory.json').read_text())
targets={'Dupont St':[360,362,364,366,368,370],'Brunswick Ave':[539],'Bernard Ave':[119,121],'Walmer Rd':[154,156],
         'Madison Ave':[200],'Macpherson Ave':[420,428],'Spadina Rd':[169,134,136],
         'Spadina Ave':[352,368,351,396,407],'Dundas St W':[526,530],'St Andrew St':[6,8]}
if d.name=='facades14':
    targets['Dupont St'] += [353,355,357,359,361,363,374,388,390]
    targets['Brunswick Ave'] += [535,537]
    targets['Spadina Ave'] += [116,433,552,554]
    targets['Spadina Cres'] = [552,554]
    targets['Queen St W'] = [431,433,435,437,439,441]
    targets['Madison Ave'] += [52,54,70,72,84,86,145,169,171,173,175]
    targets['St Andrew St'] += [20]
    targets['Baldwin St'] = [161]
    green=json.loads((d/'green-place.json').read_text())
    base.append(green)
polygons=[(q['key'],q['label'],Polygon([(x+152.17,y-961.01) if q['zone']=='Chinatown' else (x,y) for x,y in q['ring']]).buffer(0)) for q in base if q['key']!='auc']
rows=[]
a=complex(444.1188778580719,128.71377430210822)
with open(os.environ['ONE_ADDRESS'],encoding='utf-8-sig')as f:
    for line in csv.DictReader(f):
        street,no=line['LINEAR_NAME_FULL'],line['ADDRESS_NUMBER']
        if street not in targets or not no.isdigit() or int(no) not in targets[street]:continue
        lon,lat=json.loads(line['geometry'])['coordinates'][0]
        z=complex((lon+79.4031284576122)*80660.77906857332,(lat-43.6609264355332)*111105.63493802775)*a.conjugate()/abs(a)
        pt=Point(z.real,z.imag)
        nearest=sorted([[round(shape.distance(pt),3),k,label]for k,label,shape in polygons])[:3]
        rows.append({'address':line['ADDRESS_FULL'],'point':line['ADDRESS_POINT_ID'],'class':line['ADDRESS_CLASS_DESC'],'link':line['ADDRESS_POINT_ID_LINK'],'Campus':[round(z.real,3),round(z.imag,3)],'nearestInScope':nearest})
        print(line['ADDRESS_FULL'],line['ADDRESS_POINT_ID'],line['ADDRESS_POINT_ID_LINK'],rows[-1]['Campus'],nearest[0][0],nearest[0][1])
(d/'one-address.json').write_text(json.dumps({'source':'https://open.toronto.ca/dataset/address-points-municipal-toronto-one-address-repository/','licence':'https://open.toronto.ca/open-data-licence/','note':'按本轮范围内的轮廓筛选最近项。编号点位于体块内时距离为零，不代表对应实际门位。','rows':rows},ensure_ascii=False,indent=2)+'\n')
