"""R23 selects revised and historically returned sites from the full R22.
The unsampled streets stay in the full review with explicit R22 attribution.
"""
import json,shutil
from pathlib import Path
from collections import defaultdict
d=Path('qa/spadina-adversary/facades23')
old=d.parent/'facades22'
read=lambda k:json.loads((old/(k+'.json')).read_text())
for k in ['capture','pages','checks','market','dundas','east','beverley','picker']:
 (d/k).mkdir(parents=True,exist_ok=True)
def put(k,v):(d/(k+'.json')).write_text(json.dumps(v,ensure_ascii=False,indent=1)+'\n')
for k in ['approach-20','full-entries','huron-portals','market/inventory','market/doors','beverley/doors','dundas/doors','east/doors','inventory','extra-doors','district']:
 put(k,read(k))
shots=read('shots');main=read('review');add=read('supplementary')
plan={};links=defaultdict(list);sheets=defaultdict(list)
def camera(sheet,key,name,pose=None):
 if name not in plan:
    plan[name]=pose if pose is not None else shots[name]['pose']
    sheets[sheet].append(dict(id=name,label=name))
 if name not in links[key]:links[key].append(name)
for k in ('auc','reference-uc-rake'):camera('main','uc',k)
for t in add:
 key=t['key']
 if t['status']=='退回' or key in ('dundas618','augusta144','augusta146','augusta155','augusta157','m140207-39','m140207-41','m140284-34','m140284-36','m140264-40','m140264-38'):
    for v in t['views']:camera('ends',key,v['id'])
    if key.startswith('m') and t['status']=='退回':
        a,b,c,x,y,z=t['views'][0]['pose'][:6]
        camera('near',key,'r23-'+key+'-side',[a+3.17,b,1.78,x-8,y,2.89])
        camera('near',key,'r23-'+key+'-west',[a-1.8,b,1.78,x-18,y,3.51])
 if key.startswith('bv'):
    for v in t['views']:
        if v==t['views'][0] or '-edge' in v['id']or '-north' in v['id']:camera('bev',key,v['id'])
 if key in ('m140219-38','m140285-42','m140260-22','m140599-36','m140285-44','coffee44'):
    for v in t['views']:
        if v==t['views'][0] or v['id'].startswith(('r22-','r21-36-down')):camera('wells',key,v['id'])
 if key in ('h136986s2u5','h136986s2u6','h136986s2u1'):
    for v in t['views'][:3]:camera('repairs',key,v['id'])
for t in main:
 k=t['key']
 if t['originalGroup']=='退回' or t['priorStatus']=='退回' or t['status']=='需补证' or t['index']in [71,106,113,328,360,361,370,371,372,373,375,376,431,436,478,479,484,485,486,487,489,493,494,495,496,497,498,499,500,536]:
    for v in t['views'][:2]:camera('main',k,v['id'])
    if t['priorStatus']=='退回':
        for v in t['views']:
            if v['id'].startswith('r22-'):camera('repairs',k,v['id'])
for name,p in [('limit',[417.74,-1459.8,1.78,428,-1462.7,1.94]),('approach',[402.7,-1458.49,1.78,421.43,-1462.4,2.11]),
 ('wall',[422.71,-1451.05,1.78,428,-1462.65,2.97]),('middle',[440.3,-1450.23,1.78,439,-1462.67,2.79]),
 ('return',[452.74,-1451.22,1.78,456,-1461.99,2.91]),('roof',[425,-1438,34,440,-1473,1.98]),
 ('evening',[416.93,-1458.77,1.78,424.2,-1462.7,2.23,1]),('late',[415.41,-1458.94,1.78,423.64,-1462.7,2.23,2]),
 ('vestibule',[412.29,-1460.34,1.78,412.40,-1462.427,1.66,2])]:
    camera('near','queen365','r23-137087-'+name,p)
for name,p in [('oxford',[-16,-526,17,-23,-543,2]),('nassau',[-21,-613,20,-31,-632,1]),('baldwin',[-25,-699,16,-46,-717,2]),
 ('augusta',[-93,-926,12,-122,-895,2]),('dundas',[-145,-972,15,-174,-954,2])]:
    camera('near',dict(oxford='m140346-43',nassau='m140359-43',baldwin='m140602-187',augusta='augusta159',dundas='dundas620')[name],'r23-'+name+'-high',p)
over=json.loads(Path('tests/spadina-overview.json').read_text())
for zone,items in over.items():
 for k,p in items.items():
    if zone=='Chinatown':
        for i in (0,3):p[i]+=152.17;p[i+1]-=961.01
    camera('distant','overview','r23-'+k,p)
for k in ('r19-a358491-hill','r21-huron-over','r21-west-high','r20-h140667-augusta-ridge','r21-lofts-0','r17-alink141263-above'):
 if k in shots:camera('distant','overview',k)
put('views',{'Campus':plan});put('more',[]);put('extra',[])
put('capture/links',links)
put('capture/plan',[dict(name=name+'%02d'%(i//24),cols=4,width=328,shots=items[i:i+24])for name,items in sheets.items()for i in range(0,len(items),24)])
print(len(plan),{k:len(v)for k,v in sheets.items()})
