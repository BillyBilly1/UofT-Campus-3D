"""D35 repeat shots. Campus coordinates include off-limit diagnostic views."""
import json
from pathlib import Path
from collections import defaultdict
d=Path('qa/spadina-adversary/facades24')
old=d.parent/'facades23'
read=lambda k:json.loads((old/(k+'.json')).read_text())
for k in ['capture','pages','checks','market','dundas','east','beverley']:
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
for k in ('auc','reference-uc-rake'):camera('check','uc',k)
for t in add:
 k=t['key']
 area={'dundas620':'lot','m140602-187':'cover','dundas618':'lot','m140105-184':'cover','augusta148':'row','augusta159':'row'}
 if k in area:
    for v in t['views']:camera(area[k],k,v['id'],v['pose'])
for t in main:
 k=t['key']
 if k in ['alink140516','alink140621','a358491','h140667','alink141263']:
    for v in t['views'][:2]:camera('check',k,v['id'],v['pose'])
for name,p in [
 ('approach',[-170,-965,1.73,-184,-948,1.8]),
 ('front',[-183,-963,1.77,-183,-947,2.53]),
 ('west',[-192,-963,2.188,-185,-946,2.295]),
 ('street',[-160.3,-967,1.77,-187,-949,2.63]),
 ('sunset',[-179.6,-965.8,1.765,-186,-947.3,2.26,1]),
 ('night',[-173.1,-962,1.773,-184,-948.3,2.18,2]),
 ('roof',[-178.2,-973,28,-186,-941,1.85]),
 ('reverse',[-181,-935,23,-169,-968,1.68])]:
 camera('change','dundas620','r24-622-'+name,p)
for name,p in [
 ('approach',[-50,-711,1.755,-61,-717,2.66]),
 ('front',[-63,-713,1.793,-63,-717,2.39]),
 ('high',[-48,-710,13,-61,-725,1]),
 ('east',[-40.5,-711.6,1.782,-60.1,-717.07,2.606]),
 ('west',[-73.3,-710.8,1.753,-58,-717.1,2.681]),
 ('night',[-43,-711.59,1.743,-61.4,-716.93,2.122,2]),
 ('sunset',[-53,-711.7,1.749,-61.38,-717.7,2.151,1]),
 ('reverse',[-61.21,-740.43,18.52,-59.3,-714.7,3.1])]:
 camera('change','m140602-187','r24-193-'+name,p)
for k in ('r23-walmer','r23-rail-deck','r23-davenport-steps','r23-dundas-link','r19-a358491-hill','r21-huron-over','r20-h140667-augusta-ridge','r17-alink141263-above'):
 camera('check','overview',k)
for name,p in [
 ('south',[1769.8,433.3,177.61,1771.7,460.3,174.31]),
 ('north',[1796,516.9,181.91,1775.1,497.97,175.38]),
 ('upper',[1745,457.5,188,1770,477.5,175.82]),
 ('street',[1771.97,437.77,1.78,1771.82,456.83,23.11]),
 ('far',[1874,332,88.27,1771.22,478.83,135.53]),
 ('west',[1493,278,92.33,1771.22,478.83,145.53]),
 ('south-long',[1770.22,7,82,1771.22,478.83,142.1]),
 ('distant',[1350.82,327,108.72,1771.22,478.83,127.71]),
 ('market-west',[-184.73,-1047,76,-88.38,-776,5.1]),
 ('market-north',[-76.7,-418.5,63.2,-83.58,-803.25,7.12]),
 ('market-south',[-82.58,-1186.6,73.1,-116.55,-917,6.72]),
 ('market-east',[103.25,-787.28,45.61,-80.45,-801,5.12])]:
 camera('far','overview','r24-'+name,p)
for name,p in [
 ('622-door',[-184.989,-949.822,1.75,-184.936,-946.88,1.61]),
 ('626-door',[-190.011,-949.558,1.743,-190.243,-946.85,1.61]),
 ('622-glass',[-179.427,-950.672,1.775,-181.132,-945.38,1.41]),
 ('626-glass',[-187.366,-950.79,1.746,-187.742,-945.61,1.411]),
 ('191a-right',[-55.267,-714.833,1.762,-55.417,-717.39,1.7]),
 ('193-counter',[-59.958,-714.662,1.743,-60.383,-718.62,1.54]),
 ('193h-left',[-65.658,-714.074,1.758,-66.312,-718.164,1.614]),
 ('193-canopy',[-60.733,-716.09,1.76,-60.715,-717.069,2.82])]:
 camera('detail','dundas620'if name.startswith('62')else'm140602-187','r24-'+name,p)
# From inside the old playable footprint. Verify connectivity independently.
for name,p in [
 ('dundas-tracks',[-98.5,-967.75,1.642,-183,-947.4,2.4]),
 ('dundas-south',[-99.75,-975.25,1.751,-185,-947,3.08]),
 ('dundas-north',[-117.5,-961.25,1.649,-184,-947.3,3.092]),
 ('dundas-sidewalk',[-117.25,-958,1.755,-174,-959.1,2.316]),
 ('dundas-last',[-120.25,-963,1.649,-187.2,-947.15,3.09]),
 ('dundas-night',[-98.5,-967.75,1.642,-183,-947.4,2.4,2]),
 ('augusta-west',[-111.25,-907,1.741,-121.69,-896.6,2.9]),
 ('augusta-east',[-110.5,-908,1.741,-101.75,-890,3.54]),
 ('baldwin-south',[-42.5,-715.75,1.761,-60.5,-717.1,2.56]),
 ('baldwin-north',[-42.75,-708,1.741,-60.5,-717.1,2.56]),
 ('baldwin-middle',[-43.25,-711.75,1.651,-60.5,-717.1,2.56]),
 ('baldwin-west',[-41.75,-710,1.672,-65.32,-717.1,2.56]),
 ('baldwin-sunset',[-42.75,-708,1.741,-60.5,-717.1,2.56,1]),
 ('baldwin-night',[-43.25,-711.75,1.651,-60.5,-717.1,2.56,2]),
 ('baldwin-lane',[-37.25,-710.25,1.661,-58.82,-716.97,2.493]),
 ('baldwin-187',[-33,-711,1.664,-52.72,-717.3,2.53])]:
 k='dundas620' if name.startswith('dundas')else 'augusta148' if name=='augusta-west' else 'augusta159' if name=='augusta-east' else 'm140602-187'
 camera('approach',k,'r24-path-'+name,p)
# Apply shared new views also to their other indexed portals, where relevant.
for t in main+add:
 for v in t['views']:
    if v['id'] in plan:camera('shared',t['key'],v['id'])
put('views',{'Campus':plan});put('more',[]);put('extra',[])
put('capture/links',links)
put('capture/plan',[dict(name=name+'%02d'%(i//20),cols=4,width=380,shots=items[i:i+20])for name,items in sheets.items()for i in range(0,len(items),20)])
pairs=[]
for n in ('denison','setback','park','baldwin','roof','baldwin-west'):
 k='r23-west-'+n
 for origin,label in [('../facades23/','D34'),('','D35')]:
    pairs.append(dict(id=origin+k,label=label+' / '+k))
put('capture/before',[dict(name='pairs',cols=2,width=596,shots=pairs)])
print(len(plan),{k:len(v)for k,v in sheets.items()})
