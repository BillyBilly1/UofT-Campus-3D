"""Cross-check the 13 front lots against City survey and civic-address records.
A tower redevelopment and a stepped-back upper volume require direct review.
The street floor and upper stories must never share a single address test.
"""
from pathlib import Path
import json, os, subprocess
from shapely import Polygon
exec(Path('tools/spadina-registration.py').read_text().split('revision =')[0])
dest=Path(os.environ.get('EVIDENCE','qa/spadina-adversary/facades19'))
script="""
import {sites} from './src/world/campus/spadina-link/survey.js';
import {rowLots} from './src/world/chinatown/spadina-south/market-row-site.js';
import {east,north} from './src/simulation/spadina-origin.js';
import fs from 'node:fs';
const reg=JSON.parse(fs.readFileSync(process.env.EVIDENCE+'/inventory.json')).find(t=>t.id===137502);
const shape=ring=>ring.map(([x,y])=>[x+east,y+north]);
const h=[[137502,reg.h,shape(reg.ring)],...[140625,140620].map(id=>[id,...sites[id].slice(0,2)])];
const d=rowLots.map(([id,z,ring])=>[id,z,shape(ring)]);
console.log(JSON.stringify({east:h,dundas:d}));
"""
q=json.loads(subprocess.check_output(['node','--input-type=module','-e',script],env=dict(os.environ,EVIDENCE=str(dest))))
from math import asinh, tan, radians, sin, cos
def dundas(x,y):
    a=radians(16)
    v=complex(x/6378137+radians(79.398),y/6378137-asinh(tan(radians(43.653))))*6378137*cos(radians(43.653))*complex(cos(a),-sin(a))
    return [round(v.real+152.17,3),round(v.imag-961.01,3)]

all_shapes={}
for key,rows in q.items():
    axes=json.loads((dest/key/'doors.json').read_text())
    report=[]
    for ident,h,ring in rows:
        rec=masses.shapeRecord(ident)
        actual=Polygon(plans(rec)[0]).buffer(0)
        model=Polygon(ring).buffer(0)
        all_shapes[ident]=model
        inside=sorted([points[n] for n in tree.query(actual,predicate='covers')])
        targets=[]
        for a in axes:
            if a['id']!=ident:continue
            p=Point(a['x'],a['y'])
            street=('Kensington Ave' if ident in (140335,140215,140598,140625,140620) or a['no']=='2A' else 'Queen St W' if ident==137502 else 'Augusta Ave' if a['no'] in ('141','143','145','147','149','151','153') else 'Dundas St W')
            number=a['no'] if ident!=137502 else {'door2':'375','door4':'381'}.get(a['no'],'')
            label=number+' '+street if number else None
            pos=next((t for t in points if t[2]==label),None)
            targets.append({'key':a['key'],'label':label,'address':pos,'inCityLot':pos in inside,'separation':round(p.distance(Point(pos[:2])),2) if pos else None})
        group=dict(id=ident,h=h,ring=ring,height=round(rec.record.AVG_HEIGHT,3),city=plans(rec),inside=inside,targets=targets)
        group.update(areas=[round(v.area,4) for v in [model,actual,actual-model,model-actual]],ratio=round((model&actual).area/(model|actual).area,6))
        if key=='dundas' or ident==137502:
            end=rec.shape.parts[1] if len(rec.shape.parts)>1 else len(rec.shape.points)
            alt=Polygon([dundas(x,y) for x,y in rec.shape.points[:end]]).buffer(0)
            a,b,c=actual.centroid,alt.centroid,model.centroid
            group.update(dundasRatio=round((model&alt).area/(model|alt).area,6),
              campusShift=[round(c.x-a.x,4),round(c.y-a.y,4)],nativeShift=[round(c.x-b.x,4),round(c.y-b.y,4)])
        report.append(group)
        print(ident,h,group['height'],group['ratio'],[t['label'] for t in targets if not t['inCityLot']])
    (dest/key/'survey.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n')
others={m['id']:Polygon(m['ring']).buffer(0) for m in json.loads((dest/'market/inventory.json').read_text())}
pairs=[]
for i,shape in all_shapes.items():
    for j,other in {**all_shapes,**others}.items():
        if i==j or (j in all_shapes and i>j):continue
        overlap=shape&other
        if overlap.area>1e-4:pairs.append([i,j,round(overlap.area,5),list(overlap.bounds)])
print(pairs)
(dest/'lot-overlap.json').write_text(json.dumps(pairs,indent=2)+'\n')
