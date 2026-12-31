"""Check each new doorway against the City's 2025 aerial footprint and street
address points. The door station and the address point need not coincide."""
from pathlib import Path
import json,os,subprocess
from shapely import Polygon,union_all
exec(Path('tools/spadina-registration.py').read_text().split('revision =')[0])
d=Path(os.environ.get('EVIDENCE','qa/spadina-adversary/facades20'))/'beverley'
cmd="""
import {beverleyParcels} from './src/world/campus/spadina-link/beverley-parcels.js';
import {peterLots} from './src/world/chinatown/spadina-south/peter20-plan.js';
import {east,north} from './src/simulation/spadina-origin.js';
console.log(JSON.stringify({...beverleyParcels,...Object.fromEntries(peterLots.map(([id,h,r])=>[id,[h,r.map(([u,v])=>[u+east,v+north])]]))}));
"""
lots=json.loads(subprocess.check_output(['node','--input-type=module','-e',cmd]))
doors=json.loads((d/'doors.json').read_text())
rows=[]
for oid in sorted({q['id'] for q in doors}):
    h,ring=lots[str(oid)]
    wall=Polygon(ring).buffer(0)
    row={'id':oid,'height':h,'ring':ring, 'doors':[]}
    if oid==10486300:
        row['basis']='address'
        shape=wall
    else:
        row['basis']='massing'
        rec=masses.shapeRecord(oid)
        city=plans(rec)
        shape=union_all([Polygon(p).buffer(0) for p in city if len(p)>=3])
        row.update(city=city,cityHeight=round(rec.record.AVG_HEIGHT,3),offset=round(shape.centroid.distance(wall.centroid),3),
                   iou=round((wall&shape).area/(wall|shape).area,5),hausdorff=round(wall.hausdorff_distance(shape),3))
    inside=sorted(points[i] for i in tree.query(shape,predicate='covers'))
    row['inside']=inside
    for q in [q for q in doors if q['id']==oid]:
        p=Point(q['x'],q['y'])
        candidates=sorted((round(p.distance(Point(*v[:2])),3),v) for v in inside if v[2].split(' ')[0]==q['no'])
        nearest=sorted((round(p.distance(geo[i]),3),points[i]) for i in tree.query(p.buffer(32)) if points[i][2].split(' ')[0]==q['no'])
        row['doors'].append({'key':q['key'],'no':q['no'],'matchingNumber':candidates,'neighbourNumbers':nearest[:2]})
    rows.append(row)
assert len(doors)==72 and sum(len(r['doors']) for r in rows)==72
print('Door axes',len(doors),'municipal sources',len(rows),'spatial number match',sum(bool(q['matchingNumber']) for r in rows for q in r['doors']))
print('relocated or absent',[(q['key'],q['neighbourNumbers'][:1]) for r in rows for q in r['doors'] if not q['matchingNumber']])
print('IoU < .95',[(q['id'],q.get('iou'))for q in rows if q.get('iou',1)<.95])
(d/'survey.json').write_text(json.dumps(rows,ensure_ascii=False,indent=2)+'\n')
