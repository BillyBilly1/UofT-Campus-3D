"""Produce the offline map and per-object evidence tables. No source images are copied."""
from ownership import *
import evidence
from datetime import datetime,timezone
from pathlib import Path
import html
import sys
out=root/'output/downtown'
kinds={'mass':'2025 市府体量','patch':'2026 三维记录','osm':'OSM 建筑','topo':'地形顶轮廓','parts':'OSM 分部'}
tracks={'inside':'界内','frontage':'对街','edge':'临界复查','check':'边界门牌复查'}
owners={'legacy':'主组 · 既有近景','joint':'主组 · 补缺与裁重','market':'主组 · 华埠接缝','east':'东组','west':'西组','core':'主组 · 补建','adjacent':'主组 · 邻区','check':'主组 · 边界核查','former':'主组 · 拆除核查','duplicate':'主组 · 重复测绘'}
states={'hold':'待核实','old':'既有待检','todo':'待施工','build':'施工中','stage':'已建待审','fix':'退回修改','pass':'复审通过','skip':'合并或排除'}
default_needs='立面材质、开间与层数，入口及招牌，屋顶与设备，侧后院，近远景、碰撞与实机复审'
def state(k):
    if k=='duplicate':return 'skip'
    if k=='legacy':return 'old'
    if k in ('core','joint'):return 'todo'
    if k in ('east','west'):return 'build'
    return 'hold'
def links(r):
    return {k:[str(key) for key,area,other,self in r.get(k,[]) if max(other,self)>=.05] for k in kinds}
def gref(k):
    q=k.split(':')[0].split('-')[0]
    return 'https://www.openstreetmap.org/'+dict(w='way',n='node',r='relation').get(q[0],'way')+'/'+re.sub('[^0-9].*','',q[1:])
def source_url(kind,k):
    if kind in ('osm','parts'):return gref(k)
    return 'https://open.toronto.ca/dataset/'+('topographic-mapping-building-outlines' if kind=='topo' else '3d-massing')+'/'
def rows(kind,progress,bl):
    infos=surveydata('identity-'+kind)
    records=surveydata('register-'+kind)
    shapes=rings_of(kind);tags=surveydata('osm-points')
    for k,r in records.items():
        q=infos[k]; l=links(r);l[kind]=[k]
        p=shapes[k]
        s=scope=q['scope'];x,y=r['x'],r['y']
        key=kind+'/'+k
        tracker=progress.get(key,{})
        who=tracker.get('owner',q['owner'])
        selected=tracker.get('state',state(who))
        assert selected in states,tracker
        if selected=='pass':assert tracker['review'] and tracker['screens'] and tracker['proof'],tracker
        known='组号 '+q['sources'] if q['sources'] else '待查近景'
        status=tracker.get('review','独立实机复审待做')
        reason=tracker.get('needs',q.get('needs',default_needs))
        proof=tracker.get('proof',q.get('proof',''))
        if who=='duplicate':
            known='与 '+q['same']+' 的三维坐标一致'
            reason='沿用主记录，只计一次'
            status='独立比过逐面 XYZ'
        if who=='former':
            known='旧址已拆，2025 年航片被项目用于核对拆除'
            reason='查门牌和新建工程，防止恢复旧楼'
            proof='16 204093 DEM · 2017-05-02'
        name=r['name']
        addr=r['addresses']
        exterior=tracker.get('geometry',q.get('geometry',known))
        poi=[tags[u][0].get('name','') for u in r['places']]
        link=source_url(kind,k)
        a=dict(id=k,b=r['block'],s=s,x=x,y=y,t=selected,who=owners.get(who,who),title=name,
            street=addr,area=r['area'],z=q['h'],floors=q['levels'],material=q['material'],
            heritage=q['heritage'],year=q['century'],apt=q['apartment'],perm=q['permit'],map=link,
            ref=l,ortho=q['ortho'],poi=poi,old=q['sources'],source=q['source'],density=q['seen'],pre=r.get('preCheck',''),
            geometry=exterior,evidence=proof,needs=reason,shots=tracker.get('screens',[]),audit=status,
            path=[rings(o,2) for o in flat(p.simplify(.025)) if o.area>.001])
        if kind=='topo':a.update(extra=r['subtype']+' · '+r['date'])
        if kind=='patch':
            patch=measured26()[k]
            a.update(extra=' · '.join([patch['source'],'Z−地面 '+str(q['h'])+' m','源表 '+str(patch['height'])+' m',patch['baseSource']]))
        yield a

def safe(v):
    if type(v)==str and v.startswith(('=','+','-','@','\t','\r')):return "'"+v
    return v
def csvrows(vals):
    for q in vals:
        row=[q['id'],tracks[q['s']],q['b'],q['title'],' / '.join(q['street']),q['x'],q['y'],q['area'],q['z'],q['floors'],q['material'],q['extra'] if 'extra' in q else '',q['year'],' '.join(map(str,q['heritage'])),q['apt'],' / '.join(q['perm']),' / '.join(q['poi']),*[' '.join(q['ref'][t]) for t in kinds],' '.join(q['ortho']),q['map'],clusterphoto(q['x'],q['y']),q['who'],states[q['t']],q['old'],q['density'],q['pre'],q['source'],q['geometry'],q['evidence'],q['needs'],' | '.join(q['shots']),q['audit']]
        yield [safe(v) for v in row]
def report():
    out.mkdir(exist_ok=True,parents=True)
    bl=surveydata('blocks')
    progress={}
    refs=qa/'adversary/sources'
    checks=refs/'field-check.csv'
    def annotate(key,field,text):
        if not text or not text.strip():return
        v=progress.setdefault(key,{})
        if text in v.get(field,''):return
        v[field]=' · '.join(filter(None,(v.get(field,''),text)))
    if checks.exists():
        for row in csvdata(checks):
            key=row['source']+'/'+(row['id'].replace('#','.') if row['source']=='topo' else row['id'])
            progress[key]=dict(proof='正射 '+row['orthoYear']+' · '+row['tile']+' · '+row['observation'],review=row['status']+' · '+row['verified'])
    links_to_mass={}
    index=surveydata('register-patch')
    for k,entry in index.items():
        links_to_mass[k]=['mass/'+str(t) for t,area,mr,pr in entry.get('mass',[]) if mr>=.5 or pr>=.75]
    def linked(mp):
        return ['patch/'+mp,*links_to_mass.get(mp,[])]
    for name in ['current-check','roof-evidence']:
        f=refs/(name+'.csv')
        if not f.exists():continue
        for r in csvdata(f):
            if name=='current-check':
                text=' '.join([r['status'],r['evidence'],r['references']]).strip()
            elif r['observation']:
                text='正射 2025 '+r['tile']+' '+r['observation']
            else:continue
            for key in linked(r['mp']):
                annotate(key,'proof','MP'+r['mp'].split('@')[0]+' '+text)
                if r.get('risks'):
                    annotate(key,'needs',default_needs)
                    annotate(key,'needs',r['risks'])
    from heights import notes
    notes(refs,annotate)
    controls,revision=evidence.controls(qa)
    shells=controls/'shell-check.csv'
    if shells.exists():
        for r in csvdata(shells):
            for key in ['patch/'+r['key'],*['mass/'+i for i in r['claims'].split(',') if i]]:
                p=progress.setdefault(key,{})
                p['state']='build'
                annotate(key,'geometry',r['place']+' · 已接入测绘分体，地面截面 '+r['groundArea']+' m²，逐面细节和实机待审')
    evidence.team_records(qa,progress,annotate,index)
    evidence.findings(qa,out,annotate,index,table,safe)
    # Observations on one elevation do not constitute a pass for the whole site.
    rework=refs/'rework.csv'
    if rework.exists():
        issues=csvdata(rework)
        if issues:
            table(out/'rework.csv',','.join(issues[0]),[[safe(v) for v in r.values()] for r in issues])
        cohorts={'新市政厅':[142182,142183,142184,142185],'旧市政厅':[141973,141974,141975],
            'AGO':[141369],'The Grange':[141369],'OCAD 主楼':[141369],
            'OCAD Sharp':[141368],'OCAD Reid':[141369]}
        for r in issues:
            for i in cohorts.get(r['building'],[]):
                annotate('mass/'+str(i),'review',' '.join([r['issue'],r['issueText'],r['state'],r['next']]))
    for f in sorted((qa/'records').glob('*.json')):
        for row in load(f):
            for key in row['ids']:
                for field in ['proof','review']:annotate(key,field,row.get(field))
                progress.setdefault(key,{}).update({k:v for k,v in row.items() if k not in ('ids','proof','review')})
    content={}
    header='原始编号,位置类别,街块,建筑名,门牌,校园X,校园Y,投影平米,参考高m,层数记录,材料记录,口径,年代,保护登记,公寓登记,许可线索,同位置商户与设施,市府2025,市府2026,OSM,地形建筑轮廓,OSM部件,正射分幅,资料页,定位,负责,状态,D48投影组,D48近景占比,D48诊断,原组文件,几何或处理,专项依据,未核实内容,实机图,独立复审'
    for k in kinds:
        vals=list(rows(k,progress,bl))
        vals.sort(key=lambda a:(a['b'], -a['y'],a['x']))
        content[k]=vals
        table(out/(k+'.csv'),header,csvrows(vals))
        print(k,len(vals),dict(Counter(a['t'] for a in vals)))
    street=surveydata('streets')
    outer=Polygon(surveydata('boundary')['ring'])
    roads=[a for a in street if LineString(a['p']).intersection(outer.buffer(.01)).length>.5]
    surveytracks={}
    for f in (qa/'records').glob('streets*.csv'):
        for row in csvdata(f):surveytracks[int(row['id'])]=row
    table(out/'streets.csv','市府路段编号,道路,类别,走向,起点,终点,界内长度m,实机检查,备注',[
        [a['id'],a['name'],a['kind'],a['one'],a['a'],a['b'],round(LineString(a['p']).intersection(outer.buffer(.01)).length,2),surveytracks.get(a['id'],{}).get('status','待实走'),surveytracks.get(a['id'],{}).get('issue','')] for a in roads])
    blcounts=[]
    for u in bl:
        ids=[v for v in content['mass'] if v['b']==u['code'] and v['s']=='inside']
        blcounts.append([u['code'],' / '.join(u['roads']),' / '.join(u['lanes']),u['area'],*[sum(v['b']==u['code'] and v['s']=='inside' for v in content[k]) for k in kinds],*[sum(v['t']==s for v in ids) for s in states]])
    table(out/'blocks.csv','街块,沿街,内巷,面积m²,'+','.join(kinds.values())+','+','.join(states.values()),blcounts)
    package=dict(kinds=kinds,states=states,scope=tracks,date=datetime.now(timezone.utc).strftime('%Y-%m-%d %H:%M UTC'),
        blocks=bl,outline=surveydata('boundary')['ring'],roads=roads,rows=content)
    template=Path(__file__).with_name('ledger.html').read_text()
    (out/'index.html').write_text(template.replace('@@DATA@@',dumps(package).replace('<','\\u003c')))
    print('roads',len(roads),'blocks',len(bl))
if __name__=='__main__':report()
