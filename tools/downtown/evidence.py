"""Bind construction records to a frozen intake list, not the moving authoring branch."""
from pathlib import Path
from collections import defaultdict
import json,re,csv,os

def read(path):
    return list(csv.DictReader(path.open(encoding='utf-8-sig'))) if path.is_file() else []

def controls(qa):
    rev=os.environ.get('DOWNTOWN_REV','')
    if not rev:return qa,rev
    if not re.fullmatch(r'r[0-9]+[a-z]?',rev):raise ValueError(rev)
    base=qa/(rev+'-ledger')
    if not (base/'assembled-east.json').is_file():raise FileNotFoundError(base)
    return base,rev

def images(qa,rev):
    directory=qa/rev
    path=directory/'log.jsonl'
    if not rev or not path.is_file():return {}
    result={}
    for text in path.read_text().splitlines():
        f=json.loads(text)
        name=f['name']
        if not re.fullmatch(r'[\w.-]+',name):raise ValueError(name)
        if f.get('zone')!='Campus' or f.get('backend') not in ('WebGPU','WebGL2','WebGL 2'):continue
        if len(f.get('eye',[]))<3 or max(abs(a-b) for a,b in zip(f['eye'][:3],f['view'][:3]))>=.11:continue
        if not (directory/(name+'.jpg')).is_file():continue
        result[name]='../../qa/downtown/'+rev+'/'+name+'.jpg'
    return result

# Establish a finite set of candidate views at each address. No photo,
# including an aerial of a mapped structure, approves individual details.
west={
  140981:'shop-',141127:'tower-',141368:'ocad-',141369:'ago- ocad-',141370:'park-',
  141371:'gt-',141372:'gt-',141373:'gt-',141374:'church-',141375:'church-',141376:'church-',
  141377:'us-',141378:'us-',141379:'us-',
  141398:'man-',141399:'man-',141400:'man-',141401:'man-',
  141402:'sdm-',141403:'man-',141404:'man-',141405:'man-',
  141406:'lcbo-',141407:'ice-',141408:'qw-'
}

def candidate_views(row,team,n,frames):
    hits=[]
    if team=='west':
        for prefix in west.get(n,'').split():
            hits.extend(k for k in frames if k.startswith(prefix))
    else:
        parts=re.findall(r'[a-z][a-z0-9-]*(?:\*)?',row.get('visual',''))
        prefix=''
        for key in parts:
            if key.endswith('*'):
                prefix=key.split('-')[0]
                hits.extend(t for t in frames if t.startswith(key[:-1]))
            elif key in frames:
                prefix=key.split('-')[0]
                hits.append(key)
            elif prefix and prefix+'-'+key in frames:
                hits.append(prefix+'-'+key)
    keys=list(dict.fromkeys(hits))
    if len(keys)>9:keys=[keys[round(i*(len(keys)-1)/8)] for i in range(9)]
    return [frames[k] for k in keys]

def team_records(qa,progress,annotate,index):
    base,rev=controls(qa)
    frames=images(qa,rev)
    front=read(base/'west/queen-frontages.csv')
    for name,source in [('east','register.csv'),('west','ledger.csv')]:
        src=base/name/source
        if not src.exists():continue
        roster=base/('assembled-'+name+'.json')
        staged=set(json.loads(roster.read_text())) if roster.exists() else set()
        accounted=set()
        for row in read(src):
            rid=row.get('id','')
            number=int(rid) if rid.isdigit() else None
            if number is not None:key='mass/'+rid
            elif rid.startswith('w'):key='osm/'+rid
            elif rid.startswith('MP'):
                options=[k for k in index if k.split('@')[0]==rid[2:]]
                if len(options)!=1:continue
                key='patch/'+options[0]
            else:continue
            placed=number in staged
            if placed:accounted.add(number)
            item=progress.setdefault(key,{})
            item['owner']=name
            # An address in an intake file is not a completed building.
            item['state']='stage' if placed else ('build' if row.get('modules') or row.get('geometry') else 'hold')
            if number==141370:item['state']='hold'
            if number==142511 and '局部' in row.get('state',''):item['state']='build'
            if placed and rev:
                item['screens']=candidate_views(row,name,number,frames)
                annotate(key,'geometry',rev.upper()+' 合区登记。'+('局部交接，保留其他旧楼体。' if number==142511 else ''))
            annotate(key,'proof',row.get('evidence'))
            if name=='east':
                annotate(key,'geometry',row.get('geometry'))
            else:
                annotate(key,'geometry',' '.join([row['unit'],row['modules']]))
                if row['studio_samples']:
                    annotate(key,'proof','西组独立样本 '+row['studio_samples']+'。需在合区重查')
                for q in front:
                    if q['oid2025']!=rid:continue
                    annotate(key,'geometry',q['address']+' '+q['observed_use'])
                    annotate(key,'proof',q['address']+' '+q['evidence'])
                    annotate(key,'needs',q['pending'])
            annotate(key,'review',row.get('independent_review'))
            annotate(key,'needs',row.get('needs') or row.get('to_verify'))
        if rev and staged-accounted:raise ValueError('Missing packet owners '+str(staged-accounted))

# Explicit subjects, independent of camera number, file order or city IDs.
# Unmapped remarks stay in the full chronological table.
subjects=[
 (r'MP2502\b|95 Walton|Enwave',2502),
 (r'MP2499\b|175 Elizabeth|Elizabeth 天桥',2499),
 (r'MP2503\b|686 Bay|Gilgan',2503),
 (r'MP2649\b|喜来登|Sheraton',2649),
 (r'MP2487\b|Hydro|Intact|700 University',2487),
 (r'MP2887\b|Queen.s Park 站西南',2887),
 (r'MP2559\b|Panda|20 Edward',2559),
 (r'MP2726\b|Bell Trinity',2726),
 (r'MP267\b|23 Henry',267),
 (r'旧市政厅|旧厅西|Old City Hall',2651),
]
def findings(qa,out,annotate,index,table,safe):
    log=read(qa/'adversary/sources/review-full.csv')
    if not log:return
    fields=['id','owner','place','issue','state','evidence','images','accepted']
    table(out/'independent.csv',','.join(fields),[[safe(v.get(key,'')) for key in fields]for v in log])
    ids=defaultdict(list)
    for key in index:ids[key.split('@')[0]].append(key)
    for report in log:
        for token,n in subjects:
            if not re.search(token,report['place'],re.I):continue
            if len(ids[str(n)])!=1:continue
            root=ids[str(n)][0]
            for target in ['patch/'+root,*['mass/'+str(oid)for oid,area,frac,share in index[root].get('mass',[])if frac>.6]]:
                annotate(target,'review',' '.join([report['id'],report['state'],report['issue']]))

