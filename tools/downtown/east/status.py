"""Track verification separately from plan availability and visual coverage."""
import csv, json
from pathlib import Path
root=Path(__file__).resolve().parents[3]
east=root/'qa/downtown/east'
claimed=set(json.loads((east/'ids.json').read_text()))
audits=east.parent/'adversary/baseline/compare-25.csv'
updates=json.loads((east/'checks.json').read_text())
fields=['id','address','x','y','area','height','refs_26','refs_osm','owner','state','geometry','evidence','needs','visual','independent_review']
with audits.open(encoding='utf-8-sig') as f,(east/'register.csv').open('w',encoding='utf-8-sig') as out:
    rows=csv.DictReader(f)
    writer=csv.DictWriter(out,fieldnames=fields,extrasaction='ignore')
    writer.writeheader()
    for row in rows:
        key=row['id']
        if int(key) not in claimed:continue
        claimed.remove(int(key))
        row.update(owner='east',state='核对地块',geometry='已投影 2025 市政轮廓',evidence='mass2025',needs='独立核实位置、外墙、门窗、入口、屋面、登记现状和实机遮挡',visual='待检查',independent_review='待复核')
        row.update(updates.get(key,{}))
        writer.writerow(row)
    for rec in json.loads((east.parent/'survey/mass2025.json').read_text()):
        if rec['id'] not in claimed: continue
        pts=rec['ring'][0]
        row=dict(id=rec['id'],x=round(sum(p[0] for p in pts)/len(pts),2),y=round(sum(p[1] for p in pts)/len(pts),2),area=rec['area'],height=rec['h'],owner='east',state='边界邻接附楼核对',geometry='已投影 2025 市政轮廓',evidence='mass2025',needs='核实是否属于沿街复合体、墙体接缝和现况',visual='待检查',independent_review='待复核')
        row.update(updates.get(str(rec['id']),{}))
        writer.writerow(row)
        claimed.remove(rec['id'])
if claimed:print('Not in survey',sorted(claimed))
