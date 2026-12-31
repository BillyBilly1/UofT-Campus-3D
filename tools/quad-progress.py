"""Build the file:// map. Add --verify after all four camera runs finish."""
from pathlib import Path
from collections import Counter
import csv,json,math,sys
root=Path(__file__).resolve().parents[1]
P=root/'docs/quad'
Q=root/'qa/quad'
stages={'unresolved':'待查','researched':'已查资料','modelled':'已改模型','revised':'已返工','checked':'已核验改动','retained':'原作核留'}
owners=dict(W='west',C='core',P='park',E='east')
def rows(p):return {r['id']:r for r in csv.DictReader(p.open(encoding='utf-8-sig'))}
def read(p):return json.loads(p.read_text(encoding='utf-8'))
locations=root/'.cache/Campus.json'
stops=read(locations)['stops'] if locations.is_file() else []
# Use the tested street entrance where the nearest stop faces another
# building. For every other lot, name the nearby public stop explicitly.
entrances={'O20251223':174, 'O22775068':36, 'R1989-7948422':116,
           'R4323-20898047':395, 'R47346-12001167':397, 'O23435826':256}
def game_stop(x,y,record,collections):
    if not stops:return None
    def distance(n):
        a,b=stops[n-1][:2]
        return math.hypot(x-a,y-b)
    n=gallery[collections[0]]['stop'] if collections else entrances.get(record)
    if not n:n=min(range(1,len(stops)+1),key=distance)
    assert 1<=n<=len(stops) and int(stops[n-1][2].split()[0])==n,(record,n)
    return [n,stops[n-1][2].split(None,1)[-1],round(distance(n))]
osm=read(P/'openstreetmap.json')
city=read(P/'municipal.json')
items=rows(P/'buildings.csv')
base=rows(Q/'baseline/buildings.csv') if (Q/'baseline/buildings.csv').exists() else items
assert base.keys()==items.keys(), 'A source record disappeared. Compare the ledger inputs.'
updates={}
strict='--verify' in sys.argv
for letter,name in owners.items():
    f=P/name/'status.json'
    if not f.exists():continue
    for status in read(f):
        k=status['id']
        assert k in items and items[k]['sector'][0]==letter and k not in updates,(k,name)
        assert status['stage'] in stages,status
        if status['stage']!='unresolved':assert status.get('source') and status.get('work'),status
        updates[k]=status
# These projects have a separate camera registry, including those that
# cross survey sectors. The building identifier is assigned by hand.
campus=root/'qa/campus-detail'
gallery={}
if (P/'campus.json').is_file() and (campus/'pairs.json').is_file():
    pairs=read(campus/'pairs.json')
    assert pairs['rebuilt']=='afterHD'
    keys={s['k']:s for s in pairs['shots']}
    assert len(keys)==len(pairs['shots'])
    for g in pairs['gallery']:
        assert keys[g['cover']]['id']==g['id']
        gallery[g['id']]=g
    seen=set()
    for status in read(P/'campus.json'):
        k=status['id']
        assert k in items and k not in updates and items[k]['sector'].startswith(status['sector']),k
        assert status['stage'] in stages and status['source'] and status['work'] and status['limits']
        for collection in status['collections']:
            assert collection in gallery and collection not in seen,collection
            seen.add(collection)
        updates[k]=status
# Evidence is opt-in per site. A nearby tripod pointing the other way
# does not prove that a building was seen.
evidence={}
for area in owners.values():
    positions=read(P/area/'views.json') if (P/area/'views.json').exists() else {}
    for p in sorted((Q/area).glob('*/log.jsonl'),key=lambda p:p.stat().st_mtime):
        # RESUME overwrites the JPEG and appends to the log. The last
        # record for a name is the only one that describes that file.
        rows_by_name={}
        for line in p.read_text().splitlines():
            if not line.strip():continue
            shot=json.loads(line)
            rows_by_name[shot['name']]=shot
        for shot in rows_by_name.values():
            name=shot['name']
            f=p.parent/(name+'.jpg')
            pose=positions.get(name)
            if not pose or pose!=shot.get('view') or shot.get('flight')!=(pose[2]>=9):continue
            period=pose[6] if len(pose)>6 else 0
            if shot.get('period') not in [('Day','日间'),('Sunset','斜阳'),('Night','夜间')][period]:continue
            if len(shot.get('eye',[]))!=3 or any(abs(e-q)>.11 for e,q in zip(shot['eye'],pose)):continue
            if f.is_file() and f.stat().st_size>12000 and shot.get('zone')=='Campus':
                key='before' if f.parent.name=='before' else 'after'
                evidence.setdefault((area,name),{})[key]='../../'+str(f.relative_to(root))
allrows=[]
for k,r in items.items():
    status=updates.get(k,{})
    sector=r['sector'];section=owners[sector[0]]
    # A porch and its parent may fall in different sectors. Share only
    # explicitly named shots and keep the original position and log checks.
    source_area=status.get('viewArea',section)
    assert source_area in owners.values(),(k,source_area)
    pics=[]
    for shot in status.get('views',[]):
        source=evidence.get((source_area,shot))
        if source and 'after' in source:pics.append([shot,source])
    albums=[]
    for collection in status.get('collections',[]):
        g=gallery[collection]
        albums.append([collection,g['zh']])
        selected=[g['cover'],*status['pairs'][collection]]
        for shot in dict.fromkeys(selected):
            assert keys[shot]['id']==collection,(shot,k)
            source={}
            for side,folder in [('before','beforeHD'),('after','afterHD')]:
                photo=campus/folder/(shot+'.jpg')
                assert photo.is_file() and photo.stat().st_size>2048,photo
                source[side]='../../'+str(photo.relative_to(root))
            pics.append([shot,source])
    if status.get('stage') in ('checked','retained'):
        if strict:
            paired={name for name,photos in pics if set(photos)=={'before','after'}}
            missing=set(status.get('views',[]))-paired
            if not paired or missing or len(paired)!=len(pics):
                raise ValueError(f'{k} needs complete, distinct before/after pairs. Missing {sorted(missing)}')
        elif not pics:
            print('verify archived evidence',k,file=sys.stderr)
    if k in osm['buildings']:
        tags,outer,voids=osm['buildings'][k]
    else:
        outer=city['masses'][k][1];voids=city['courtyards'].get(k,[])
    alt=base[k]
    allrows.append(dict(id=k,sector=sector,address=r['address'],name=r['name'],use=r['use'],kind=r['type'],
        stop=game_stop(float(r['x']),float(r['y']),k,status.get('collections')),
        x=float(r['x']),y=float(r['y']),rings=[outer,*voids],height=float(r['height']),area=float(r['area']),
        risk=alt['risks'],links=r['links'],group=r['groups'],files=r['files'],before=int(alt['panes']),now=int(r['panes']),
        stage=status.get('stage','unresolved'),source=status.get('source',''),work=status.get('work',''),limits=status.get('limits',''),pics=pics,albums=albums))
def simple(value):return json.dumps(value,ensure_ascii=False,separators=(',',':'))
data=dict(items=allrows,boundary=osm['boundary'],roads=list(osm['roads'].values()),stages=stages)
(P/'review-data.js').write_text('window.survey = '+simple(data)+';\n')
with (P/'progress.csv').open('w',encoding='utf-8-sig') as fp:
    writer=csv.writer(fp,lineterminator='\n')
    writer.writerow(['sector','id','name','address','use','stage','work','source','limits','risk','links','evidence'])
    for item in allrows:
        writer.writerow([item[k] for k in ['sector','id','name','address','use','stage','work','source','limits','risk','links']]+[' | '.join(p[0] for p in item['pics'])])
print(len(allrows),Counter(r['stage'] for r in allrows))
for k in owners:
    print(k,Counter(r['stage'] for r in allrows if r['sector'][0]==k))
