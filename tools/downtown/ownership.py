"""Trace identities across independent maps; objects on one map are NOT additive."""
from observations import *
from functools import lru_cache
from collections import Counter,defaultdict
import re
import shapely as geo

def csvdata(path):return list(csv.DictReader(path.open(encoding='utf-8-sig')))
def normname(q):
    return re.sub('[^A-Z0-9]','',q.upper().replace(' STREET',' ST').replace(' AVENUE',' AVE').replace(' WEST',' W').replace(' ROAD',' RD'))
def objid(k):return k.split('#')[0].split('@')[0]
def rings_of(kind):
    if kind=='mass':return {str(i):p for i,(p,r) in building2025().items()}
    if kind=='patch':return {k:r['poly'] for k,r in measured26().items()}
    if kind=='topo':return {str(r['t']['OBJECTID'])+'.'+str(r['part']):shape(r['p']) for r in surveydata('topo-building-outlines')}
    return {k:shape(r[1]) for k,r in surveydata('osm-'+('buildings' if kind=='osm' else 'parts')).items()}
def candidates():
    return {int(r['OID25']) for r in csvdata(root/'qa/downtown-coordination/H063-candidates.csv')}
def claims():
    return {k:set(load(qa/k/'ids.json')) for k in ('east','west')}
def properties():
    data={}
    for a in surveydata('apartments'):
        data[normname(a['SITE_ADDRESS'])]=a
    heritage=surveydata('topo-heritage')
    hist=geo.STRtree([Point(r['p']) for r in heritage])
    permit=defaultdict(list)
    for a in surveydata('permits'):
        if a['PERMIT_TYPE'].startswith(('New','Demol','Addition','Sign','Building Add')) or a['DEMOLITION']=='1':permit[a['GEO_ID']].append(a)
    return data,heritage,hist,permit
def clusterphoto(x,y):
    lon,lat=world(x,y)
    box='https://www.openstreetmap.org/#map=20/'+f'{lat:.7f}/{lon:.7f}'
    return box
def deduplicate():
    # Geometry comparisons must use all XYZ. A roof or bridge above another
    # feature can overlap fully in plan and still need its own record.
    pairs=csvdata(qa/'adversary/sources/mp-overlap.csv')
    return {r['a'] if '@50G_NORTH_3' in r['a'] else r['b']:r['b'] if '@50G_NORTH_3' in r['a'] else r['a'] for r in pairs if r['identicalXYZ']=='True'}
def boundary_object(kind,r,p):
    if r['scope']=='inside':return 'inside'
    if r['side']:return 'frontage'
    if r['scope']=='edge':return 'edge'
    d=surveydata('boundary')['sides']
    for name,data in d.items():
        path=LineString(data['p'])
        near=path.distance(p)
        if near>49:continue
        if any(normname(a).endswith(normname(name)) for a in r['addresses']):
            return 'frontage'
    return 'check'
def read_extra():
    changes={}
    for f in sorted((root/'tools/downtown/decisions').glob('*.json')):
        for row in load(f):
            for key in row['ids']:
                if key in changes:raise ValueError((key,f))
                changes[key]=row
    return changes
def own():
    results={}
    c=Delivered()
    d=deduplicate()
    groups=surveydata('groups')
    h=claims()
    ht=candidates()
    assert not h['west'] & h['east']
    apart,heritage,hist,permit=properties()
    overrides=read_extra()
    roofs=surveydata('osm-buildings');parts=surveydata('osm-parts')
    halls=measured26()
    bfr={k:geo.union_all([Polygon(a).buffer(0) for a in load(qa/k/'buffer.json')]) for k in ('west','east')}
    seedWork=csvdata(qa/'adversary/baseline/context-vs-campus.csv')
    present={int(r['id']) for r in seedWork if not r['omit']}
    workframes=load(qa/'ortho/index.json')
    for kind in ['mass','patch','osm','topo','parts']:
        old=surveydata('delivered-'+kind) if kind in ('mass','patch','osm') else {}
        reg=surveydata('register-'+kind)
        shapes=rings_of(kind);rows={}
        for k,r in reg.items():
            p=shapes[k];x,y=r['x'],r['y']
            key=kind+'/'+k
            scope=boundary_object(kind,r,p)
            ids=([int(k)] if kind=='mass' else [i for i,a,o,t in r['mass'] if t>=.08 or o>=.4 and a>=1])
            ownArea={z:sum(a for i,a,o,t in r.get('mass',[]) if i in h[z])/p.area if kind!='mass' else float(int(k) in h[z]) for z in h}
            a=old.get(k) if k in old else c.grouped(p)
            if kind=='mass':omit=int(k) in ht
            else:omit=sum(m[1] for m in r['mass'] if m[0] in ht)>p.area*.15
            owner='core'
            for z in bfr:
                if ownArea[z]>.48 or ownArea[z]>.19 and bfr[z].intersection(p).area/p.area>.42 or bfr[z].covers(p.representative_point()) and bfr[z].intersection(p).area/p.area>.72 and p.area<500:owner=z
            keep={k:v for k,v in a.items() if k!='H063' or not omit}
            legacy=next(iter(keep),None)
            group=groups.get(legacy,{})
            source=group.get('file','')
            sv=float(sum(v[0] for v in keep.values()))
            covered=sv
            if omit and 'H063' in a:covered=min(1,sv+sum(v[1] for v in keep.values()))
            if owner=='core':
                if scope=='edge':owner='adjacent'
                elif scope=='check' and covered<.56:owner='check'
                elif covered>=.82:owner='legacy'
                elif covered>.23:owner='joint'
                elif 'H063' in a and not omit:owner='market'
            if kind=='patch' and k in d:owner='duplicate'
            if kind=='mass' and int(k)==141068:owner='former'
            placements=[o for o in r.get('osm',[]) if o[3]>.16 or o[2]>.75 and o[1]>5]
            tags=[roofs[i][0] for i,b,c1,c2 in placements]
            if kind=='osm':tags=[roofs[k][0]]
            if kind=='parts':tags=[parts[k][0]]
            levels=','.join(dict.fromkeys(str(t['building:levels']) for t in tags if t.get('building:levels')))
            material=','.join(dict.fromkeys(t['building:material'] for t in tags if t.get('building:material')))
            by=next((apart[normname(a)] for a in r['addresses'] if normname(a) in apart),{})
            if by:levels=by['CONFIRMED_STOREYS'] or by['NO_OF_STOREYS'] or levels
            hs=[heritage[j]['t'] for j in hist.query(p.buffer(.8),predicate='covers')]
            ps=[i for a in r['addressIds'] for i in permit.get(a,[])]
            hgt=halls[k]['geoheight'] if kind=='patch' else r['height']
            others=' + '.join(f'{i} {round(v[0]*100)}%/{round(v[1]*100)}%' for i,v in a.items() if v[0]+v[1]>=.035)
            xw,yw=merc(x,y)
            photos=sorted((q['key'] for q in workframes if q['extent'][0]<xw<q['extent'][2] and q['extent'][1]<yw<q['extent'][3]),key=lambda s:s)
            traits=dict(levels=levels,material=material,heritage=[a['Folder_Row'] for a in hs],
                century=','.join(dict.fromkeys(a['CONSTRUCTI'] for a in hs if a.get('CONSTRUCTI'))),permit=[a['PERMIT_NUM'] for a in ps],
                apartment=by.get('_id',''),h=hgt,top=legacy,group=group.get('name',''),sources=others,source=source,cover=round(covered,3),
                seen=round(sum(v[0] for v in a.values()),3),owner=owner,scope=scope,ortho=photos,claims=ids,retireH=omit)
            if kind=='patch' and k in d:traits['same']=d[k]
            if key in overrides:traits.update({u:w for u,w in overrides[key].items() if u!='ids'})
            rows[k]=traits
        save(survey/('identity-'+kind+'.json'),rows)
        results[kind]=rows
        print(kind,'scope',dict(Counter(r['scope'] for r in rows.values())),'inner',dict(Counter(r['owner'] for r in rows.values() if r['scope']=='inside')),flush=True)
    return results
if __name__=='__main__':own()
