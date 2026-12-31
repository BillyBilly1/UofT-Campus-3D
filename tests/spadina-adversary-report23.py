"""Adjudicate a limited reshoot alongside explicitly retained images from previous packages."""
from pathlib import Path
from collections import Counter
import hashlib,csv,json,math,os
d=Path(os.getenv('EVIDENCE','qa/spadina-adversary/facades23'))
version=int(d.name[-2:])
old=f'../facades{version-1}/'
official='../facades22/'
older=lambda path:os.path.normpath(old+path)
nr=f'第 {version} 轮'
read=lambda f:json.loads((d/(f+'.json')).read_text())
def save(f,v):(d/(f+'.json')).write_text(json.dumps(v,ensure_ascii=False,indent=1)+'\n')
plans=read('views')['Campus'];links=read('capture/links')
assert (d/'capture-complete').exists()
log=[json.loads(k)for k in (d/'log.jsonl').read_text().splitlines()]
if (d/'capture/clarify/jobs.json').exists():
 for job in read('capture/clarify/jobs'):
  k=job['id'];assert k not in plans
  plans[k]=job['view'];links[job['key']].append(k)
 log+=[json.loads(s)for s in (d/'capture/clarify/log.jsonl').read_text().splitlines()]
assert len(log)==len(plans) and set(t['name']for t in log)==set(plans)
previous=read(old+'shots')
olderPoses=read('../facades22/shots') if version>23 else {}
ground=read('camera-ground');visibility=read('visibility');delta=read('photo-delta')
cameraAccess={q['id']:q for q in read('market/camera-paths')} if version==24 else {}
current={};digest={}
for t in log:
 k=t['name'];p=d/(k+'.jpg')
 assert t['view']==plans[k]and t['zone']=='Campus'and t['backend']=='WebGPU'
 assert math.dist(t['actual'][:3],t['view'][:3])<.001 and t['settled']>=6 and t['frames']>=10
 raw=p.read_bytes();assert raw[:2]==b'\xff\xd8' and raw[-2:]==b'\xff\xd9'
 digest[k]=hashlib.sha256(raw).hexdigest()
 before=version-1 if k in previous else 22 if k in olderPoses else None
 if before:assert (previous.get(k)or olderPoses[k])['pose']==plans[k]
 current[k]=dict(id=k,path=p.name,pose=t['view'],period=t['period'],frames=t['frames'],settled=t['settled'],captureId=t.get('captureId',k),
    standing=ground[k]['standing'],player=ground[k]['player'],rise=ground[k]['rise'],earlySurfaces=visibility[k]['blocked'],sourceRound=version,
    priorCamera=nr+('原机位复拍'if k in previous else '复拍第 22 轮机位' if before else '新增机位'),delta=delta.get(k,{}).get(f'facades{before}'))
 if k in cameraAccess:
    path=cameraAccess[k]
    current[k].update(routeSample=path['sample'],routeLength=path['metres'])
save('photo-ids',digest);save('shots',current)
assert set(current)=={k for group in links.values()for k in group}
groups=['market','dundas','east','beverley']
contacts={t['key']:t['tests']for g in [n+'/contact'for n in groups]+['district-contact','queen-contact']for t in read(g)['rows']}
access=read('market/access');reach={t['key']:t for t in access['reach']}
glass={t['key']:t for g in ['door-glass','beverley/door-glass']for t in read(g)['rows']}
def diagnostics(row,k):
 r=reach[k];g=glass[k];tests=contacts[k]
 v=[t['radial']for t in tests if t.get('radial')!=None]
 gap=g['gap'][1]if g['gap']else None
 row.update(contact=dict(probes=len(tests),hit=len(v),low=min(v)if v else None,high=max(v)if v else None),routeMetres=r['metres'],glassDepth=gap)
 row['metrics']=' · '.join([nr+'从 Spadina 出发 '+(str(round(r['metres'],2))+' m'if r['metres']!=None else'未连通'),
  '径向间隙 %.1f 至 %.1f mm（%d 条）'%(min(v)*1e3,max(v)*1e3,len(v))if v else'无接触记录',
  '玻璃后中位深度 %.2f m'%gap if gap!=None else'未测得透明门面'])
clarifications=read('clarifications') if (d/'clarifications.json').is_file() else {}
votes={}
for line in (d/'judgements.txt').read_text().splitlines():
 if not line or line.startswith('#'):continue
 k,s,n=line.split(' ',2)
 assert k not in votes and s in ('待实景复核','需补证','退回')and len(n)>12,k
 votes[k]=(s,n)
main=read(old+'review');add=read(old+'supplementary');subjects={t['key']:t for t in main+add}
assert len(main)==541 and len(add)==200 and len(subjects)==741
used=set(links['uc']+links['overview'])
for t in main+add:
 k=t['key'];ids=links.get(k,[])
 previousViews=t['views']
 t.update(priorNote=t['note'],priorStatus=t['status'],priorViews=[older(q['path'])for q in previousViews[:2]],freshCount=len(ids),revised=k in votes)
 if t.get('ortho'):t['ortho']=older(t['ortho'])
 if version==24 and k in ('dundas620','m140602-187'):
    t['ortho']='survey/'+('dwParking.jpg' if k=='dundas620'else '187inside.jpg')
    t['city']='survey/README.md'
 if t['priorStatus']=='退回':assert k in votes and ids,k
 if k in votes:
    assert ids
    t['status'],t['note']=votes.pop(k)
 t['decision']=nr+'补拍后更新'if t['revised']else nr+'补拍后维持原判'if ids else f'沿用第 {version-1} 轮裁决，本轮未复拍'
 if k in clarifications:
    update=clarifications.pop(k)
    assert not ids and not t['revised']and t['status']=='需补证'
    t.update(revised=True,decision=nr+'补核资料，沿用原照片及判定',**update)
 t['views']=[current[x]for x in ids]
 used.update(ids)
 for v in previousViews:
    if v['id']not in ids:
        r=v.get('sourceRound',version-1)
        t['views'].append(dict(v,path=older(v['path']),sourceRound=r,priorCamera=f'沿用第 {r} 轮照片',delta=None))
 t['retainedCount']=len(t['views'])-len(ids)
 q='queen-365'if k=='queen365'else k
 if q in contacts:diagnostics(t,q)
assert not clarifications and not votes and used==set(current)
def export(name,rows):
 save(name,rows)
 with (d/(name+'.csv')).open('w',encoding='utf-8-sig',newline='')as f:
    w=csv.writer(f)
    w.writerow(['序号','原分组','编号','观察点','上轮判定','本轮判定','结论','实机判读','主照片','全部机位','资料核对','附加检测','新拍','沿用 R22' if version==23 else '沿用'])
    for t in rows:
        w.writerow([t.get('index',''),t.get('originalGroup',t.get('group','')),t['key'],t['label'],t['priorStatus'],t['status'],t['decision'],t['note'],t['views'][0]['path'],'|'.join(v['path'].removesuffix('.jpg')for v in t['views']),official+'registration/index.html#'+t['key']if 'index'in t else'',t.get('metrics',''),t['freshCount'],t['retainedCount']])
export('review',main);export('supplementary',add)
for group in groups:export(group+'/review',[subjects[t['key']]for t in read(group+'/doors')])
export('district-review',[subjects[t['key']]for t in read('district')])
count=lambda a:dict(Counter(t['status']for t in a))
summary=dict(records=541,holdings=len({t['owner']for t in main}),images=len(current),verified=len(digest),distinctViews=len({tuple(v['pose'])for v in current.values()}),
 decisions=count(main),supplementary=count(add),completeUC=0,original={g:count([t for t in main if t['originalGroup']==g])for g in ('退回','待实景复核','需补证','侧街')},
 additional={g:count([t for t in add if t['group']==g])for g in sorted({t['group']for t in add})},changed=sum(t['priorStatus']!=t['status']for t in main+add),
 cameras=Counter(t['priorCamera']for t in current.values()),player=Counter(str(t['player'])for t in current.values()),periods=Counter(t['period']for t in current.values()),
 mainReshot=sum(t['freshCount']>0 for t in main),addReshot=sum(t['freshCount']>0 for t in add),access={k:v for k,v in access.items()if k!='reach'})
save('summary',summary)
print(json.dumps(summary,ensure_ascii=False))
data=dict(version=version,summary=summary,rows=main+add,uc=[current[k]for k in links['uc']])
html=Path('tests/spadina-adversary-report21.html').read_text()
html=html.replace('registration/',official+'registration/').replace('version===22','version>=22')
html=html.replace('所有本轮画面都从这一包的 High 模式实机重新取得。',nr+'只对变化点和上轮问题点复拍，其他画面按实际拍摄轮次标记。地界与门牌沿用第 22 轮的同一位置。')
html=html.replace("。共 '+s.distinctViews", "。"+nr+"新拍主表 '+s.mainReshot+' 项、补查 '+s.addReshot+' 项。新拍含 '+s.distinctViews")
html=html.replace("safe(t.note)+'</p>'","safe(t.note)+'</p><p class=\"muted\">本轮新拍 '+t.freshCount+' 镜，沿用旧图 '+t.retainedCount+' 镜。</p>'")
html=html.replace("photo(q,'第 '+(version-1)+' 轮')","photo(q,'上轮证据 · 第 '+q.split('/')[1].slice(7)+' 轮照片')")
if version==24:
 html=html.replace("link(t.map,'地图入口')", "link(t.map,'地图入口'),link(t.reviewSourceUrl,t.reviewSourceTitle),link(t.componentSource,'构件源码')")
 html=html.replace("+(t.earlySurfaces===5?", "+(t.routeLength!=null?' · 从 Spadina 步行网格 '+t.routeLength.toFixed(1)+' 米':t.player&&t.routeSample?' · 未证实连通':'')+(t.earlySurfaces===5?")
 html=html.replace('<a href="README.md">审查说明</a>', '<a href="README.md">审查说明</a>　<a href="pages/pairs.jpg">西端改前、改后</a>　<a href="pages/approach00.jpg">街口及边界取景</a>　<a href="survey/survey24.json">补查依据</a>')
 html=html.replace('<a href="survey/survey24.json">补查依据</a>','<a href="survey/survey24.json">补查依据</a>　<a href="market/camera-paths.json">机位步行测点</a>')
 html=html.replace("link(t.city,'市府地图服务')","link(t.city,t.city==='survey/README.md'?'正射图与地块依据':'市府地图服务')")
html=html.replace('__DATA__',json.dumps(data,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c'))
(d/'index.html').write_text(html)
