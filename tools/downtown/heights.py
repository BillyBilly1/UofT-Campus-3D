"""Attach height evidence to the *same* observed object. Never propagate a
tower height or a pass to other structures that share an address or envelope."""
import csv, math
from collections import defaultdict

def finite(s, precision=1):
    try:
        v=float(s)
        if math.isfinite(v):
            return f'{v:.{precision}f}'
    except (ValueError,TypeError):pass
    return '—'

def notes(folder, annotate):
    def rows(file):
        p=folder/(file+'.csv')
        if p.is_file():
            with p.open(encoding='utf-8-sig',newline='') as f:
                yield from csv.DictReader(f)
    groups=defaultdict(list)
    for r in rows('hrdem23'):
        name={'MP2026':'patch','City25':'mass','OSM':'osm'}[r['kind']]
        key=name+'/'+(r['key'].split('#')[0] if name=='mass' else r['key'])
        if int(r['n'] or 0)>0 and finite(r['p95'])!='—':
            groups[key].append((r['key'],finite(r['p95']),int(r['n'])))
    for key,parts in groups.items():
        # Disjoint City parts do not share a building nor a Gaussian distribution.
        parts.sort(key=lambda p:-p[2])
        readings='，'.join(('#'+k.rsplit('#',1)[-1]+' ' if len(parts)>1 else '')+h+' m ('+str(n)+' 格)' for k,h,n in parts)
        annotate(key,'proof','2023-05-11 CanElevation 地表减地面 P95 '+readings)
    roofs={r['key']:r for r in rows('laser-roofs')}
    for r in rows('laser-index'):
        p=r['key']
        roof=roofs.get(p)
        n=int(r['single6'])
        h=finite(r['singleHigh95'],2)
        if n<=0 or h=='—':
            label='建筑单回波不足'
        else:
            label=f'建筑类单回波 {n}，其中离地超过 1.8 m 的 P95 为 {h} m'
        if roof and int(roof['patches'] or 0):
            label+='。拟合 '+roof['patches']+' 面，交线 '+roof['ridges']+' 段，平面内点占候选样本 '+finite(float(roof['rate'] or 0)*100,1)+'%'
        annotate('patch/'+p,'proof','TRCA GTA 2023 '+label+'。单次观测，最高点与改建另核')

