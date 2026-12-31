"""Capture the fixed R20 frontage views from the actual local High build.

Run at repository root, with TORONTO_CHROME set as in tests/performance.mjs.
A second run resumes here only if the built assets match. Equal poses share a
single JPEG and the ledger marks every alias with its actual capture ID.
"""
import concurrent.futures
import hashlib
import itertools
import json
import os
from pathlib import Path
import shutil
import subprocess
import sys
import time

root = Path(os.getenv('EVIDENCE', 'qa/spadina-adversary/facades20'))
stage = root / 'capture'
workers = int(os.getenv('CAPTURE_WORKERS', '3'))
stage.mkdir(exist_ok=True)
get = lambda k: json.loads((root / (k+'.json')).read_text())
plan = get('views')['Campus']
order = list(plan)
for k in ('extra','more'):
    for t in get(k):
        assert t['id'] not in plan, t['id']
        plan[t['id']] = t['view']
if root.name=='facades20':assert len(plan) == 4001
elif root.name=='facades23':assert len(plan)>150 and 'r23-137087-limit'in plan
elif root.name=='facades24':assert len(plan)>50 and 'r24-622-front'in plan and 'r24-193-front'in plan
else:assert len(plan)>=1084
old = json.loads((root.parent/('facades'+str(int(root.name[-2:])-1))/'review.json').read_text())
critical = {t['key'] for t in old if t['status']=='退回'}
if root.name=='facades22':critical.update(t['key']for t in old if t['status']=='需补证')
new = [k for k in plan if k.startswith(('r22-','r21-', 'r20-', 'south20-', 'bv20-'))]
if root.name=='facades23':
    sheetOrder={t['id']:['near','ends','repairs','wells','bev','main','distant'].index(sheet['name'][:-2]) for sheet in get('capture/plan')for t in sheet['shots']}
def priority(k):
    q = plan[k]
    if root.name=='facades23':
        return (sheetOrder[k],q[2]>=9,q[6:]or[0],round(q[1]/12),q[0])
    return (0 if k in ['auc','reference-uc-rake'] or k.removeprefix('rake-') in critical or root.name=='facades22' and k.startswith(('r22-','r21-richmond-','r14-h14','r11-h14','r17-h136497','r20-alink140637-140219-38','r20-alink140637-140285-42')) else
            1 if k in new or k.startswith(('south19-','r19-','north19-')) else
            2 if k in order else 3, q[2] >= 9, q[6:] or [0], round(q[1]/12), q[0])
canonical = {}
alias = {}
for k in sorted(plan,key=priority):
    alias[k] = canonical.setdefault(tuple(plan[k]), k)
batches = [dict((k,plan[k]) for k in list(canonical.values())[i::workers]) for i in range(workers)]
for i, batch in enumerate(batches):
    (stage/f'views{i}.json').write_text(json.dumps(batch, ensure_ascii=False))
print('jobs',len(plan),'poses',len(canonical),'batches',list(map(len,batches)),flush=True)
if '--plan' in sys.argv:
    sys.exit()

def fingerprint():
    return {f.name: hashlib.sha256(f.read_bytes()).hexdigest() for f in Path('data').glob('*.js')}
state = {'files':fingerprint(),'workers':workers,'poses':hashlib.sha256(json.dumps(plan).encode()).hexdigest()}
if (stage/'state.json').exists():
    if json.loads((stage/'state.json').read_text()) != state:
        raise RuntimeError('Build or camera list changed, keep old evidence and use a new round')
(stage/'state.json').write_text(json.dumps(state,indent=2))
def run(i):
    d = stage/str(i)
    d.mkdir(exist_ok=True)
    env = dict(os.environ, SECT='Campus', PLACE='zone=Campus&stop=108',QUAD_VIEWS=str(stage/f'views{i}.json'),
               EVIDENCE=str(d),RESUME='1',ARCH_QUALITY='high',SURVEY_FAST='1')
    for attempt in range(6):
        print(time.ctime(),i,'starting',attempt,flush=True)
        with open(d/'shot.log','ab') as out:
            result = subprocess.run(['node','tests/performance.mjs','--quad'],env=env,stdout=out,stderr=out)
        if result.returncode == 0:
            return
        time.sleep(3)
    raise RuntimeError('See '+str(d/'shot.log'))

def collect(final=False):
    logs = {}
    for i, batch in enumerate(batches):
        d = stage/str(i)
        log=d/'log.jsonl'
        if not log.exists():
            continue
        for s in log.read_text().splitlines(keepends=True):
            if not s.endswith('\n') and not final: break
            t = json.loads(s)
            k = t['name']
            assert k in batch and batch[k] == t['view']
            assert t['zone']=='Campus' and t['frames']>=10 and t['settled']>=6
            assert all(abs(p-q)<.01 for p,q in zip(t['eye'],t['view']))
            logs[k] = (d,t)
    with open(stage/'log.tmp','w') as out:
        for k,v in alias.items():
            if v not in logs: continue
            d,t = logs[v]
            src,dst=d/(v+'.jpg'),root/(k+'.jpg')
            if not dst.exists():
                os.link(src,dst)
            if not src.samefile(dst):
                raise RuntimeError('Conflicting capture '+str(dst))
            out.write(json.dumps(dict(t,name=k,captureId=v))+'\n')
    (stage/'log.tmp').replace(root/'log.jsonl')
    if final:
        assert len(logs)==len(canonical)
        assert state['files']==fingerprint(), 'Data changed during capture'
        (root/'capture-complete').write_text(f'{time.ctime()}\n{len(logs)} distinct poses, {len(plan)} references\n')
    return len(logs)

if '--collect' in sys.argv:
    print(collect())
    sys.exit()

with concurrent.futures.ThreadPoolExecutor(max_workers=workers) as pool:
    runs=[pool.submit(run,i) for i in range(workers)]
    while True:
        time.sleep(10)
        print(time.ctime(), 'saved', collect(), 'distinct views',flush=True)
        if all(f.done() for f in runs):break
    for f in runs: f.result()
print('complete',collect(True))
