"""Link local captures without serving files or loading third-party scripts."""
import json, csv, sys, re
from pathlib import Path
root=Path(__file__).resolve().parents[1]
d=root/'qa'/'bloor'/'detail'
run=sys.argv[1] if len(sys.argv)>1 else 'release29'
# Full street transects were captured before the final six-lot correction.
# Keep that complete survey and use the newer files only for reshot views.
version='release28' if run=='release29' else run
def rows(name):
 with (root/'docs'/('bloor-'+name+'.csv')).open(encoding='utf-8-sig')as f:return list(csv.reader(f))[1:]
def load(name):return json.loads((d/name).read_text())
def shots(name):
 key='journey' if name.endswith(('drive','foot')) else 'views'
 data=load(name+'/'+key+'.json')
 return {x['key']:[round(x['x'],2),round(x['y'],2),*[round(v,2)for v in x.get('pose',[])[0:5]],x.get('period',0)] for x in data if x.get('key') and (d/name/(x['key']+'.jpg')).is_file()}
orig=shots('original')
sets={'pairs':version,'close':version+'-close'}
for k in ['frames','returns','transect','drive','foot']:sets[k]=version+'-'+k
for group in ['roof','attics']:
 if (d/(version+'-'+group)/'views.json').is_file():sets[group]=version+'-'+group
if version=='check4':
 for k in list(sets)[2:]:sets[k]='check2-'+k
images={k:shots(v) for k,v in sets.items()}
latest={}
if run=='release29':
 for group,name in [('pairs',run),('close',run+'-close')]:
  current=shots(name)
  images[group].update(current)
  latest[group]=dict.fromkeys(current,name)
assert set(images['pairs'])==set(orig) and len(orig)==456
assert len(images['transect'])==184
extras=json.loads((d/'study.js').read_text().split(' = ')[1].rstrip(';\n'))
old=json.loads((d.parent/'references.js').read_text().split(' = ')[1].rstrip(';\n'))
for k,_,f,*rest in extras:assert (d/f).exists()and (version=='check4' or any(k in group for group in images.values())),k
for k,_,__,f,*rest in old:assert (d.parent/'references'/f).exists(),f
shops={}
for n,tag,side,tenant,*r in rows('shop-work'):
 seq=ord(tag[-1])-96
 shops[n+'-'+str(seq)]=[side,tenant,r[7],r[8],r[6]]
upper={r[0]:[r[1],r[3],r[11],r[12]]for r in rows('upper')}
for n,l,r,y,depth,h,floors,layout,title,*_ in rows('annex-fronts'):
 if n in upper:upper[n]+=[title]
middle={r[10].split('/')[-1].split('.')[0]:[r[1],r[2],r[5],r[7],r[8]] for r in rows('middle-work')}
central=[s for s in images['pairs']if s.startswith('central-')]
if not set(middle)==set(central):
 middle={k:[r[1],r[2],r[5],r[7],r[8]] for k,r in zip(central,rows('middle-work'))}
assert len(shops)==118 and len(middle)==22
stats=[]
for kind in ['lite','retina','sustained']:
 path=(run if version!='check4' else 'check2')+'-'+kind+'/performance.json'
 if (d/path).is_file():stats.append(load(path))
east={}
for ln in (root/'docs'/'bloor-mink.md').read_text().splitlines():
 if ln.startswith('## 北'):side='n'
 if ln.startswith('## 南'):side='s'
 if ln.startswith('## 实施'):break
 m=re.match(r'^[|](\d+)[–—-](\d+)[|]',ln)
 if m:
  lo,hi=map(int,m.groups())
  cols=ln.split('|')
  for key in images['pairs']:
   if key.startswith('east-'+side)and lo<=int(key[6:])<=hi:
    east[key]=[cols[2].split('，')[0],cols[4]]
# This evidence stays in the local review page. Never include it in the game.
survey={}
for r in rows('observations'):
 for tag in re.findall(r'(?<!\d)\d{3}[a-d]\b',r[10]):
  survey.setdefault(tag,[]).append([r[i]for i in (0,5,8,12,13,14)])
pending={r[9][5:-4]:r[8] for r in rows('followup')}
assert set(survey)=={r[1]for r in rows('shop-work')} and shops.keys()==pending.keys()
for unit in pending:
 assert 'shop-'+unit in images['pairs'] and 'upper-'+unit.split('-')[0] in images['pairs']
 assert 'pane-'+unit in images['close']
info=dict(latest=latest,pending=pending,survey=survey,east=east,sets=sets,images=images,orig=orig,shops=shops,upper=upper,middle=middle,stats=stats)
(d/'data.js').write_text('const atlas = '+json.dumps(info,ensure_ascii=False,separators=(',',':'))+';\n')
print({k:len(v)for k,v in images.items()},'references',len(extras)+len(old))
print('Missing',[(k,f)for k,_,__,f,*rest in old if k not in images['frames']and k not in images['returns']])
