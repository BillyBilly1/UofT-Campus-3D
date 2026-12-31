"""A limited round must not imply that old pictures were reshot."""
from pathlib import Path
import hashlib,json,csv,os
d=Path(os.getenv('EVIDENCE','qa/spadina-adversary/facades23'))
version=int(d.name[-2:])
j=lambda k:json.loads((d/(k+'.json')).read_text())
links=j('capture/links')
if (d/'capture/clarify/jobs.json').exists():
 for t in j('capture/clarify/jobs'):links[t['key']].append(t['id'])
hashes={r:j(f'../facades{r}/photo-ids')for r in range(22,version+1)}
seen=set()
for k in ('review','supplementary'):
 entries=j(k)
 assert len(entries)==(541 if k=='review'else 200)
 rows=list(csv.DictReader((d/(k+'.csv')).open(encoding='utf-8-sig')))
 assert len(entries)==len(rows)
 for entry,row in zip(entries,rows):
    key=entry['key']
    new=[s['id']for s in entry['views']if s['sourceRound']==version]
    assert new==links.get(key,[]) and int(row['新拍'])==len(new)
    if (version==23 and entry.get('originalGroup')=='退回') or entry['priorStatus']=='退回':
        assert len(new)>=2,key
    assert row['编号']==key and row['本轮判定']==entry['status']
    assert len(entry['views'])==len(row['全部机位'].split('|'))
    for s,p in zip(entry['views'],row['全部机位'].split('|')):
        rr=s['sourceRound'];i=s['id']
        assert s['path']==p+'.jpg' and p==('' if rr==version else f'../facades{rr}/')+i
        if (rr,i)not in seen:
            seen.add((rr,i))
            assert hashlib.sha256((d/s['path']).read_bytes()).hexdigest()==hashes[rr][i],i
for k in links['uc']+links['overview']:
 assert hashlib.sha256((d/(k+'.jpg')).read_bytes()).hexdigest()==hashes[version][k]
rightful={k for r,k in seen if r==version}|set(links['uc']+links['overview'])
assert set(hashes[version])==rightful
assert len(j('visibility'))==len(rightful)
assert not j('market/access')['failures']
assert all(t['valid']==77 for well in j('market/risers')for t in well['risers'])
picker=j('picker/views') if (d/'picker/views.json').exists() else []
if version==23:assert {t['zone']for t in picker}=={'Campus','Chinatown'}
for t in picker:
    assert t['backend']=='WebGPU'and(d/'picker'/t['file']).is_file()
print('checked 741 rows, distinct subject photos',{r:sum(z==r for z,k in seen)for r in hashes},'fresh with overview and UC',len(rightful),'picker transitions',len(picker))

if version==24:
 paths=[t for t in j('market/camera-paths') if t['id'].startswith('r24-path-')]
 assert len(paths)==16
 assert all((t['metres']is not None)==t['connected'] for t in paths)
 assert any(t['connected'] and 'dundas' in t['id'] for t in paths)
 assert any(t['connected'] and 'baldwin' in t['id'] for t in paths)
 assert all((d/(q['id']+'.jpg')).is_file() for p in j('capture/before')for q in p['shots'])
 print('western route checks',sum(t['connected']for t in paths),'of',len(paths))
