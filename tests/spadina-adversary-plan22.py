"""Build a new camera list from R21 geometry and R21 review IDs.
No R21 field photo is ever used to satisfy R22 capture requests.
"""
from pathlib import Path
import json,math,shutil
d=Path('qa/spadina-adversary/facades22')
prev=d.parent/'facades21'
for k in ['capture','pages','checks','registration','ortho','market','east','dundas','beverley']:
    (d/k).mkdir(exist_ok=True,parents=True)
get=lambda f:json.loads((prev/(f+'.json')).read_text())
def put(f,z): (d/(f+'.json')).write_text(json.dumps(z,ensure_ascii=False,indent=1)+'\n')
for name in ['approach-20','full-entries','huron-portals','market/inventory','market/doors','beverley/doors','dundas/doors','east/doors','inventory','extra-doors','district','registration/case-links','registration/cases','views','jobs','context']:
    put(name,get(name))
for f in (prev/'ortho').glob('*.jpg'):
    shutil.copyfile(f,d/'ortho'/f.name)
# Walls are computed from the municipal footprints for this revision.
# At corners an intersecting pair can account for the same run twice.
shutil.copyfile('qa/joint/walls.csv',d/'walls.csv')
cases=get('registration/cases')
cases['a139588']='484 和 486 Spadina 的点均落在高体量内。地面轮廓 116.68 米均邻接其他体块，实体门应在楼群基座上按整栋查找。'
cases['h136425']+='周长 55.65 米与 136423、136426、136424 全部邻接，另设街门缺少墙线依据。'
cases['h140781']='10520951 内唯一市府点为 38 Cameron。该体量自身无地址点，46.31 米地面轮廓均被 140782 与 140783 邻接。按楼群内部体块查屋顶和共墙，缺分层图，不能据此单设入口。'
cases['h140677']+='39.60 米轮廓中估计仅有 2.29 米未邻墙，本体内无地址点。短露面不代表开门，应结合 140678 等外翼查对建筑。'
cases['alink140469']+='地面周长 12.03 米，仅余 2.76 米估计外露，另与 140477 重叠超过 1 平方米。轮廓高度及母楼关系仍需复核。'
put('registration/cases',cases)
anchors=get('capture/anchors')
for t,a in zip(anchors,get('review')):
    assert t['key']==a['key']
    t.update(priorStatus=a['status'],priorNote=a['note'])
put('capture/anchors',anchors)
if not (d/'review.json').exists():put('review',anchors)
more=get('more')+get('capture/clarify/jobs');extra=get('extra')
oldkeys={t['id']for t in extra+more}
priority={t['key']for t in get('review') if t['status']!='待实景复核'}
priority.update({'alink140460','h140694','h136425','h136426','alink140462s0u7','alink140513s4u0','alink141263'})
for t in get('../facades20/more')+get('../facades20/extra'):
    if t['key']in priority and t['id']not in oldkeys and t['id'].startswith(('south15-','south18-','st15-','r14-','r17-','r19-','r20-','inspect-')):
        if '141303' in t['key']or t['id'].endswith(('-door','-crest','-wall','-front','-near')):continue
        extra.append(t)
def new(key,k,pose,why):
    extra.append(dict(id='r22-'+k,key=key,view=[round(z,4)for z in pose],why=why))
for no,oid,i,u,d0,run,n in [(22,140260,8,5.5,-2.891,.223,7),(36,140599,25,4.65,-3.172,.238,8),(44,140285,2,3.16,-2.172,.284,7)]:
    ring=next(q for q in get('market/inventory') if q['id']==oid)['ring']
    a,b=ring[i];e,f=ring[i+1];l=math.hypot(e-a,f-b);x,y=(e-a)/l,(f-b)/l
    pt=lambda s,d:[a+x*s-y*d,b+y*s+x*d]
    low=.137-.174*n
    for v,r,z,dr,t in [('up',.324,1.645,.14,.068),('rise',.412,.325,.704,low+.338),('side',.518,.469,.59,low+.422)]:
        start=pt(u+(.21 if v=='side'else 0),d0+n*run+r)
        target=pt(u,d0+n*run*dr)
        new('alink140637',str(no)+'-'+v,[*start,low+z,*target,t],str(no)+' 下行井从低区向外看，低处机位仅作结构判断')
for q in get('market/doors'):
    if q['key']not in ['m140170-12','m140219-38','m140281-16','m140281-18','m140285-42','m140602-64','m140602-66','m140604-28','m140105-184','m140602-187']:continue
    x,y,nx,ny=[q[k]for k in ['x','y','nx','ny']]
    for v,dn,du,aim in [('rake',4.42,2.743,1.84),('glass',2.932,-1.335,1.55)]:
        new(q['parent'],q['key']+'-'+v,[x+nx*dn-ny*du,y+ny*dn+nx*du,1.78,x,y,aim],q['label'])
for i in [5,6,1]:
    t=next(q for q in get('district')if q['key']=='h136986s2u'+str(i))
    x,y=t['wall']
    for side in [-1,1]:
        new(t['key'],'unit-'+str(i)+'-'+('left'if side<0 else'right'),[x+side*2.463,y-2.473,1.786,x+side*1.872,y+.866,1.53],t['label']+' 玻璃后景')
for q in get('beverley/doors'):
    if not any(r['key']==q['key']and r['status']=='退回' for r in get('beverley/review')):continue
    x,y,nx,ny=[q[k]for k in ['x','y','nx','ny']]
    new('h141267',q['key']+'-rake',[x+nx*6.4-ny*3.15,y+ny*6.4+nx*3.15,1.78,x,y,3.25],'Beverley '+q['no']+' 仰斜复拍')
# Queen 365 is now within the simulation boundary. The first four
# views stay fixed. The next five are along the extended sidewalk.
u=(4.591+6.782)*.5
w=math.hypot(13.335,.019)
nx,ny=-.019/w,13.335/w
x,y=418.059-u*ny,-1462.102+u*nx
q=next(a for a in get('extra-doors')if a['key']=='queen-365')
q.update(x=x-.316*nx,y=y-.316*ny,nx=nx,ny=ny,depth=.316,width=6.782-4.591,wall=[x,y])
put('extra-doors',[t if t['key']!=q['key'] else q for t in get('extra-doors')])
for name,X,Y,z,Z in [('walk',408.126,-1459.217,1.78,1.85),('side',415.213,-1459.621,1.78,1.974),('limit',417.642,-1460.474,1.78,1.894),('station',412.368,-1461.473,1.78,1.706),('leaf',412.371,-1460.612,1.78,1.458)]:
    new('h137502','queen-365-'+name,[X,Y,z,x,y,Z],'Queen 365 东段人行道')
context=get('context')
for t in context:
    t.update(priorStatus=t['status'],priorNote=t['note'])
    if t['key']=='queen365':t['prefixes'].append('r22-queen-365-')
    if t['key']=='coffee44':t['prefixes'].append('r22-44-')
put('context',context)
# Detailed inspections use the as-built targets rather than the centre of the lot.
for q in get('beverley/doors'):
    if q['no'] not in ('181','183','141','182','35','42','84','86','90'): continue
    x,y,nx,ny=[q[k]for k in ['x','y','nx','ny']]
    new('h141267',q['key']+'-edge',[x+nx*10+ny*6,y+ny*10-nx*6,4.2,x,y,3.2],'街角 '+q['no'])
new('h141267','bv141017-183-north',[501,-709,8.15,511,-717,3.45],'181–183 街角北邻')
new('h141415','soho-door',[385.7,-1326.18,1.78,380.82,-1326.18,2],'26 Soho 中间门扇')
new('h141415','soho-left',[385.3,-1331.6,1.78,380.82,-1331.6,2],'26 Soho 左窗')
new('h141415','soho-right',[385.3,-1321.2,1.78,380.82,-1321.2,2],'26 Soho 右窗')
new('h141415','soho-garden',[384.3,-1317.2,2.3,381.52,-1326.1,1.19],'26 Soho 室外花坛')
new('h141414','garage',[346,-1309,1.78,347.28,-1314.53,.34],'19 Phoebe 车位地面')
new('h141414','garage-shutter',[347,-1316.47,1.78,347,-1322.18,1.14],'19 Phoebe 车库雨管')
new('h136497','site-west',[-5,-1541,23,0,-1559,.65],'457 Richmond 西围挡')
new('h136497','site-east',[17,-1569,14,11,-1559,1.32],'457 Richmond 工地堆料场')
new('h136497','site-entry',[1,-1542,1.78,1,-1549,1.56],'457 Richmond 车辆入口')
new('h141055','roof-99',[334,-880,18.5,334,-875,8.4],'D’Arcy 两组背街天沟')
for X in [364,378,394]:
    new('h141298','roof-'+str(X),[X,-885,23.6,X,-876,9.1],'D’Arcy 后厨分缝 '+str(X))
new('h141298','roof-yard',[388,-902,26.4,380,-882,2],'D’Arcy 停车地和后巷')
new('h140711','atkinson-doors',[21.37,-1177.5,1.78,22.116,-1173.244,1.7],'Atkinson 外廊')
new('h140710','napanee-doors',[-15.958,-1158.293,1.78,-19.248,-1158.35,1.73],'Napanee 北翼')
new('h140332','cameron-windows',[41.158,-1227.693,1.78,37.495,-1227.755,1.7],'Cameron 院窗')
put('more',more);put('extra',extra)
assert len({t['id']for t in more+extra})==len(more)+len(extra)
print(len(get('views')['Campus']),len(more),len(extra))
