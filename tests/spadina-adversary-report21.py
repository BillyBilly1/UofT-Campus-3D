"""Offline comparison with the last full round. Never transfer a JPEG or
a successful validation result between builds. Note changes come from the
reviewer's per-key visual adjudications in the current evidence directory.
"""
from pathlib import Path
from collections import Counter,defaultdict
import hashlib,os,json,csv,math,re
d=Path(os.getenv('EVIDENCE','qa/spadina-adversary/facades21'))
version=int(d.name[-2:])
old='../facades'+str(version-1)+'/'
read=lambda f:json.loads((d/(f+'.json')).read_text())
def save(f,z): (d/(f+'.json')).write_text(json.dumps(z,ensure_ascii=False,indent=1)+'\n')
assert (d/'capture-complete').is_file()
plans=read('views')['Campus']
more=read('more')+read('extra')
logs=[json.loads(s)for s in (d/'log.jsonl').read_text().splitlines()]
if version==21:
    more+=read('capture/clarify/jobs')
    logs.extend(json.loads(s) for s in (d/'capture/clarify/log.jsonl').read_text().splitlines())
for t in more:plans[t['id']]=t['view']
assert len(logs)==len(plans)
ground=read('camera-ground')
visibility=read('visibility') if version==22 else {}
if visibility:assert set(visibility)==set(plans)
delta=read('photo-delta')
priorCams=read(old+'views')['Campus']
for t in read(old+'extra')+read(old+'more'):
    priorCams[t['id']]=t['view']
if version==22:
    for t in read(old+'capture/clarify/jobs'):priorCams[t['id']]=t['view']
shots={};digests={};used=set()
for t in logs:
    k=t['name'];p=d/(k+'.jpg')
    assert t['backend']=='WebGPU' and t['zone']=='Campus' and t['view']==plans[k] and t['frames']>=6 and t['settled']>=5 and p.exists()
    assert math.dist(t['actual'][:3],t['view'][:3])<.001
    raw=p.read_bytes()
    assert raw[:2]==b'\xff\xd8'and raw[-2:]==b'\xff\xd9'
    digests[k]=hashlib.sha256(raw).hexdigest()
    cam=ground.get(k,{})
    prev=priorCams.get(k)
    repeated=prev==plans[k]
    shots[k]=dict(id=k,path=p.name,pose=t['view'],period=t['period'],frames=t['frames'],settled=t['settled'],
                  captureId=t.get('captureId',k),standing=cam.get('standing'),player=cam.get('player'),rise=cam.get('rise'),
                  earlySurfaces=(visibility.get(k)or{}).get('blocked'),
                  priorCamera=('原机位复拍'if repeated else'重新定位' if prev else '新增机位'),
                  delta=(delta.get(k) or {}).get('facades'+str(version-1)) if repeated else None)
save('photo-ids',digests);save('shots',shots)
byKey=defaultdict(list)
for t in more:byKey[t['key']].append(t['id'])
votes={}
for line in (d/'judgements.txt').read_text().splitlines():
    if not line or line.startswith('#'):continue
    k,s,n=line.split(' ',2)
    assert k not in votes and s in ('需补证','待实景复核','退回') and len(n)>12,k
    votes[k]=(s,n)
def decision(t):
    k=str(t.get('index',t['key']))
    change=k in votes
    s,n=votes.pop(k,(t.get('priorStatus'),t.get('priorNote')))
    assert s in ('需补证','待实景复核','退回') and n,t
    t.update(status=s,note=n,revised=change,decision=('复拍后更新'if change else'复拍后维持原判'))
priorSubjects={t['key']:t for t in read(old+'supplementary')} if version>=22 else {}
def link(t,ids):
    keys=list(dict.fromkeys(ids));used.update(keys)
    t['views']=[shots[k] for k in keys]
    if t['key'] in priorSubjects:
        previous=priorSubjects[t['key']]['views']
        t['priorViews']=[old+q['path']for q in previous if q['id']in keys][:3]
    assert keys
def export(name,rows):
    save(name,rows)
    with (d/(name+'.csv')).open('w',encoding='utf-8-sig',newline='')as f:
        w=csv.writer(f)
        w.writerow(['序号','原分组','编号','观察点','上轮判定','本轮判定','结论','实机判读','主照片','全部机位','资料核对','附加检测'])
        for t in rows:
            w.writerow([t.get('index',''),t.get('originalGroup',t.get('group','')),t['key'],t['label'],t.get('priorStatus'),t['status'],t['decision'],t['note'],t['views'][0]['path'],'|'.join(q['id']for q in t['views']),'registration/index.html#'+t['key'] if 'index'in t else'',t.get('metrics','')])
anchors=read('capture/anchors')
assert len(anchors)==len({t['key']for t in anchors})==541
groups=('market','east','dundas','beverley')
doors={k:read(k+'/doors')for k in groups}
special={i for g in doors.values()for t in g for i in t['views']}
for t in anchors:
    k=t['key'];decision(t);link(t,[k,'rake-'+k]+[v for v in byKey[k]if v not in special])
    t['priorViews']=[old+k+'.jpg',old+'rake-'+k+'.jpg']
if version>=22:
    # The municipal building layer has contiguous and overlapping sub-solids.
    # A mapped address point does not guarantee a street level entrance here.
    with (d/'walls.csv').open(encoding='utf-8-sig')as fp:
        walls={line[0]:line for line in list(csv.reader(fp))[1:]}
    for t in anchors:
        k=str(t.get('cityOid'))
        if k not in walls:
            assert not t.get('cityOid')
            t['metrics']='推断体块。缺少可一一对应的市政墙线，未分配外露长度。'
            continue
        _,address,height,perimeter,exposed,adjacent,overlap=walls[k]
        t['wall']=dict(address=address,height=float(height),perimeter=float(perimeter),exposed=float(exposed),adjacent=adjacent,overlap=overlap)
        t['metrics']=' · '.join(x for x in [
            '市政轮廓 '+k+' 周长 '+perimeter+' 米，估计地面外露 '+exposed+' 米',
            '本体内地址点 '+address if address else '本体内无地址点',
            '相邻编号 / 覆盖米数 '+adjacent if adjacent else '',
            '平面重叠超过 1 平方米 '+overlap if overlap else '',
            '仅作分体判断，不证明入口位置'
        ] if x)
    assert sum('wall' in t for t in anchors)==507
export('review',anchors)
access=read('market/access')
contacts={q['key']:q['tests']for g in [k+'/contact'for k in groups]+['district-contact']+(['queen-contact']if version>=22 else[]) for q in read(g)['rows']}
glass={t['key']:t for g in ['door-glass','beverley/door-glass']for t in read(g)['rows']}
reach={q['key']:q for q in access['reach']}
def diagnostics(t):
    k=t['key'];r=reach[k];g=glass[k];tests=contacts[k]
    v=[x['radial']for x in tests if x.get('radial')is not None]
    gap=g['gap'][1]if g['gap']else None
    t['contact']=dict(probes=len(tests),hit=len(v),low=min(v)if v else None,high=max(v)if v else None)
    t['routeMetres']=r['metres'];t['glassDepth']=gap
    t['metrics']=' · '.join(['Spadina 进路 '+(str(round(r['metres'],2))+' m'if r['metres']!=None else'未连通'),
        ('径向间隙 %.1f 至 %.1f mm（%d 条）'%(min(v)*1e3,max(v)*1e3,len(v))if v else'无接触记录'),
        ('玻璃后中位深度 %.2f m'%gap if gap is not None else '未测得透明门面')])
secondary=[]
labels={'market':'市场与学校','east':'Kensington 东侧与 Queen','dundas':'Dundas 与 Augusta','beverley':'Beverley 与 Peter'}
for group in groups:
    prev=read(old+group+'/review');prev=prev['rows']if type(prev)==dict else prev
    prior={i['key']:i for i in prev}
    batch=[]
    for door in doors[group]:
        k=door['key'];v=prior[k]
        t=dict(key=k,group=labels[group],label=door.get('label')or v.get('name')or v.get('label')or k,priorNote=v['note'],priorStatus=v['status'])
        ids=door['views'][:]
        if group=='market'and 'Kensington'in door.get('road','')or group=='east':
            ids.extend(q for q in shots if q=='r21-porch-'+door['no'])
        for key,prefix in [('m140599-36','r21-36-'),('m140260-22','r20-alink140637-pair-'),('m140285-44','r20-alink140637-coffee-'),('d140598-8','r21-catwalk-'),('d140598-10','r21-catwalk-'),('m140105-170','r20-alink140516-chef'),('east140625-55','r21-lost-')]:
            if k==key:ids.extend(q for q in shots if q.startswith(prefix))
        if k.startswith('d140113-'):ids.extend(q for q in shots if q=='r20-h140667-west-'+door['no'])
        if k=='d140142-578':ids.extend(q for q in shots if q.startswith('south19-h140667-578-'))
        ids.extend(q for q in shots if q.startswith('r22-'+k+'-'))
        if k in ['m140260-22','m140599-36','m140285-44']:ids.extend(q for q in shots if q.startswith('r22-'+door['no']+'-'))
        link(t,ids);diagnostics(t);decision(t);batch.append(t)
    export(group+'/review',batch);secondary.extend(batch)
assert len(secondary)==185
district=[]
for unit in read('district'):
    k=unit['key']
    if any(t['key']==k for t in anchors):t=dict(next(t for t in anchors if t['key']==k))
    else:
        t=dict(key=k,group='Richmond 西段补查',label=unit['label'],ortho=unit['ortho'],map=unit['map'],city=unit['city'],panorama=unit['panorama'])
        if version>=22:
            p=next(q for q in read(old+'district-review')if q['key']==k)
            t.update(priorStatus=p['status'],priorNote=p['note'])
        decision(t);link(t,byKey[k])
        secondary.append(t)
    diagnostics(t);district.append(t)
export('district-review',district)
contexts=read('context')
for t in contexts:
    if t['key']in votes:decision(t)
    ids=[q for q in shots if any(q.startswith(p)for p in t['prefixes'])]
    link(t,ids);t.update(group='景观与独立补查',decision='补查')
    if version>=22 and t['key']=='queen365':
        t['key']='queen-365'
        diagnostics(t)
        t['key']='queen365'
export('supplementary',secondary+contexts)
used.update(['auc','reference-uc-rake'])
assert not votes,votes.keys()
assert used==set(shots),set(shots)-used
counts=lambda arr:dict(Counter(r['status']for r in arr))
summary=dict(earlySurfaces=sum(t['blocked']==5 for t in visibility.values()),records=len(anchors),holdings=len({t['owner']for t in anchors}),images=len(shots),distinctViews=len({tuple(t['pose'])for t in shots.values()}),verified=len(digests),
             periods=Counter(v['period']for v in shots.values()),cameras=Counter(v['priorCamera']for v in shots.values()),player=Counter(str(v['player'])for v in shots.values()),
             decisions=counts(anchors),original={g:counts([t for t in anchors if t['originalGroup']==g])for g in ('退回','待实景复核','需补证','侧街')},
             additional={g:counts([t for t in secondary+contexts if t['group']==g])for g in [*labels.values(),'Richmond 西段补查','景观与独立补查']},
             completeUC=0,changed=sum(q['status']!=q['priorStatus']for q in anchors),access={k:v for k,v in access.items() if k!='reach'})
save('summary',summary)
print(json.dumps(summary,ensure_ascii=False))
data=dict(version=version,summary=summary,rows=anchors+secondary+contexts,uc=[shots['auc'],shots['reference-uc-rake']])
html=Path(__file__).with_suffix('.html').read_text().replace('__DATA__',json.dumps(data,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c'))
(d/'index.html').write_text(html)
