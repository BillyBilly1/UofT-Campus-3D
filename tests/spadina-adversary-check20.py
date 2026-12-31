"""Audit the merged Campus and Chinatown scene after running tools/build.js.

Run with a Python environment containing Shapely and PyShp. MASSING and
ONE_ADDRESS point to the municipal 2025 shapefile and address CSV.
"""
from concurrent.futures import ThreadPoolExecutor
import os, subprocess, sys, time
from pathlib import Path

d = Path(os.getenv('EVIDENCE','qa/spadina-adversary/facades20'))
logs = d/'checks'
logs.mkdir(exist_ok=True)
env = dict(os.environ,EVIDENCE=str(d),OFFSET='152.17,-961.01',INVENTORY=str(d/'inventory.json'),
           FULL_INVENTORY=str(d/'full-entries.json'))
def run(command, **kwargs):
    args = command.split()
    check = args[0]
    if check.endswith('.py'):
        path = [sys.executable,'tests/spadina-adversary-'+check]
    else:
        path = ['node','tests/spadina-adversary'+('-'+check if check!='base' else '')+'.mjs']
    prefix = str(kwargs.get('EVIDENCE',d)).split('/')[-1]
    print(time.ctime(),prefix,command,flush=True)
    with open(logs/(prefix+'-'+command.replace(' ','-')+'.log'),'w') as out:
        result=subprocess.run(path+args[1:],stdout=out,stderr=subprocess.STDOUT,
                              env={**env,**{k:str(v) for k,v in kwargs.items()}})
    if result.returncode:
        print('FAILED',prefix,command,flush=True)
        raise RuntimeError(command)
def group(commands):
    for command in commands.split('|'):run(command)
def inventory():
    group('survey13|beverley20|jcc 20')
    group('market17|market-cross18|dundas19|east19|huron16')
def primary():
    group('linkwalk|contact 20 --corridor|landings')
    run('doors',CONTACT=d/'contact-20.json')
    run('ten --as-built')
    run('base',PAIRS=1,PATHS=d)
    group('rematch-ground|sections13|dupont-walk13')
def area(name):
    opts=dict(EVIDENCE=d/name, INVENTORY=d/name/'inventory.json')
    if name=='dupont':run('landings',**opts)
    run('base',PAIRS=1,**(dict(PATHS=d/name) if name=='dupont' else {}),**opts)
def technical():
    group('sky --clerestory --market|sky|sky --clerestory|sky --cohort')
def field(k):
    if k.startswith('@'): area(k[1:])
    else:group(k)
def parallel(tasks):
    with ThreadPoolExecutor(max_workers=int(os.getenv('AUDIT_WORKERS','5'))) as pool:
        jobs=[pool.submit(t if callable(t) else field,*(() if callable(t) else (t,))) for t in tasks]
        for f in jobs:f.result()
if __name__=='__main__':
    inventory()
    parallel([primary,
              'contact 20 --corridor --market --east|contact 20 --corridor --market --dundas|well20|slope19',
              'market-steps18 --beverley|market-motion18 --beverley|glass19 --beverley|contact 20 --corridor --market --beverley',
              'market-grid17|sidewalk20','glass19|boundary19|peter19|huron-panels',
              'market-steps18 --dundas|market-motion18 --dundas|market-steps18 --east|market-motion18 --east',
              'oxford18|edges18|market-steps18|market-motion18',
              'contact 20 --corridor --market|contact 20 --corridor --dense --360',
              'contact 20 --corridor --huron|contact 20 --corridor --sussex|contact 20 --corridor --darcy|contact 20 --corridor --darcy --treads',
              'patio16|vacated16|grade --queen|contact 20 --corridor --433',
              'corridors14|walk|grade|ground-detail',
              'eleven-walk|contact 20 --corridor --yards|contact 20 --corridor --yards --outside|contact 20 --corridor --yards --seam|rematch-ground --yards',
              'contact 20 --corridor --dupont|contact 20 --corridor --dupont --treads|contact 20 --corridor --shops15|contact 20 --corridor --dense',
              '@market','@verge','@dupont','market17.py|survey19.py|massing.py'])
    technical()
    parallel(['firsthit --repeat'+str(v) for v in range(14,20)]+['firsthit|firsthit --edge-grid'])
    run('balconies')
    run('results16')
    print(time.ctime(),'complete')
