"""Project the City 2025 and current One Address survey independently using
the same metric axes. Reuse the original read-only survey loader. Grouping
uses exact polygon coverage, with neither a tolerance nor a tenant lookup.
MASSING and ONE_ADDRESS point to the raw municipal downloads.
"""
from pathlib import Path
import os
import json
from shapely import Polygon,Point
exec(Path('tools/spadina-registration.py').read_text().split('revision =')[0])
dest=Path(os.environ.get('EVIDENCE','qa/spadina-adversary/facades17'))/'market'
lots=json.loads((dest/'inventory.json').read_text())
doors=json.loads((dest/'doors.json').read_text())
out=[]
for t in lots:
    row=masses.shapeRecord(t['id'])
    actual=Polygon(plans(row)[0]).buffer(0)
    model=Polygon(t['ring']).buffer(0)
    inside=sorted([points[n] for n in tree.query(actual,predicate='covers')])
    compared=[]
    for d in doors:
        if d['owner']!=t['key']:
            continue
        x,y=d['wall']
        nx,ny=d['nx'],d['ny']
        label=d['no']+' '+d['road'].replace('Street','St').replace('Avenue','Ave')
        if d['no']=='EXILE':
            label="60 Kensington Ave"
        if d['no']=='43B' and d['road']=='Oxford Street':
            label="43 Oxford St"
        if d['road']=='Heydon Park':
            label="70 D'Arcy St"
        cand=sorted((Point(x,y).distance(Point(*p[:2])),p) for p in points if p[2]==label)
        match=None
        if cand:
            dist,p=cand[0]
            match=dict(point=p,dist=round(dist,3),inside=p in inside,along=round((p[0]-x)*-ny+(p[1]-y)*nx,3),back=round((x-p[0])*nx+(y-p[1])*ny,3))
        compared.append(dict(key=d['key'],address=label,match=match))
    out.append(dict(key=t['key'],id=t['id'],height=round(row.record.AVG_HEIGHT,3),
        heightDiff=round(t['h']-row.record.AVG_HEIGHT,3),
        areas=[round(v.area,3)for v in [actual,model,actual.difference(model),model.difference(actual)]],
        delta=round(actual.hausdorff_distance(model),3),city=plans(row),points=inside,doors=compared))
assert len(out)==(25 if dest.parent.name in ('facades19','facades20') else 22) and sum(len(q['doors']) for q in out)==(65 if dest.parent.name=='facades17' else 73 if dest.parent.name in ('facades19','facades20') else 67)
print('discrepancy',[ (q['key'],q['heightDiff'],q['areas'],q['delta']) for q in out if q['heightDiff'] or q['delta'] ])
print('address',sum(len(q['points']) for q in out),sum(bool(t['match']) and t['match']['inside'] for q in out for t in q['doors']))
for q in out:
    for d in q['doors']:
        if not d['match'] or not d['match']['inside'] or abs(d['match']['along'])>4:
            print(d['key'],d['address'],d['match'])
(dest/'city.json').write_text(json.dumps(out,ensure_ascii=False,indent=2)+'\n')
if dest.parent.name in ('facades18','facades19','facades20'):
    # Only the independently assigned southern wing of 34 Oxford is in
    # marketLots. The earlier footprint includes a taller, stepped wing.
    import subprocess
    command="import {oxford34} from './src/simulation/campus/robert-village.js';console.log(JSON.stringify(oxford34))"
    north=Polygon(json.loads(subprocess.check_output(['node','--input-type=module','-e',command])))
    south=Polygon(next(t for t in lots if t['id']==140384)['ring'])
    actual=Polygon(next(t for t in out if t['id']==140384)['city'][0])
    merged=south|north
    values={
        'overlapOriginal':(north&actual).area,'overlapNew':(north&south).area,
        'missing':(actual-merged).area,'extra':(south-(north|actual)).area,
        'unionArea':merged.area,'unionType':merged.geom_type,
        'voidCount':len(getattr(merged,'interiors',[])),
        'residual':(actual-merged).__geo_interface__,
        'excess':(south-(north|actual)).__geo_interface__,
    }
    (dest/'oxford-joint.json').write_text(json.dumps(values,ensure_ascii=False,indent=2)+'\n')
