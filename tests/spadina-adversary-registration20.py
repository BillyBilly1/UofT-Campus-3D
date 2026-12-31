"""Independent parcel / address / road checks for the original 541 views.

Run using Shapely 2 and a local ONE_ADDRESS CSV. City of Toronto Open Data.
Only geographic and public address records are used. We neither retrieve
panoramas nor infer facade geometry or tenants from the Google map links.
"""
import csv, hashlib, io, json, math, os, re, zipfile
from pathlib import Path
from collections import Counter,defaultdict
from shapely import Point, Polygon, STRtree, LineString, union_all

base=Path(os.getenv('EVIDENCE','qa/spadina-adversary/facades20'))
is21=base.name in ('facades21','facades22')
dest=base/'registration'
dest.mkdir(exist_ok=True)
cache=base.parent/'facades20/registration/cache'
cache.mkdir(exist_ok=True,parents=True)
def get(name):return json.loads((base/(name+'.json')).read_text())
def save(name,data):
    (dest/(name+'.json')).write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
axis=complex(444.1188778580719,128.71377430210822)
rotate=axis.conjugate()/abs(axis)
def project(lon,lat,*_):
    p=complex((lon+79.4031284576122)*80660.77906857332,
              (lat-43.6609264355332)*111105.63493802775)*rotate
    return [round(p.real,4),round(p.imag,4)]
def in_scope(lon,lat,*_):
    return -79.421<lon<-79.381 and 43.638<lat<43.683
def polygons():
    with zipfile.ZipFile(cache/'city-properties.zip') as z:
        with z.open(z.namelist()[0]) as f:
            # Stream the municipal FeatureCollection in its original format.
            buf=b''
            while True:
                raw=f.read(1<<20)
                sep=b'\n\t\t{\r\n'
                rows=(buf+raw).split(sep)
                buf=rows.pop()
                if not raw:rows.append(buf)
                for body in rows:
                    if b'"geometry"' not in body:continue
                    rec=json.loads(b'{\r\n'+body.split(b'\r\n\t\t}')[0]+b'}')
                    g,p=rec['geometry'],rec['properties']
                    if not g:continue
                    assert g['type'] in ('Polygon','MultiPolygon')
                    parts=g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']]
                    for part in parts:
                        if not any(in_scope(*a)for a in part[0]):continue
                        yield dict(id=p['OBJECTID'],type=p['F_TYPE'],rings=[[project(*a)for a in ring]for ring in part])
                if not raw:break
def addresses():
    with open(os.environ['ONE_ADDRESS'],encoding='utf-8-sig') as f:
        for r in csv.DictReader(f):
            try:p=json.loads(r['geometry'])['coordinates'][0]
            except (IndexError, TypeError, KeyError, ValueError):continue
            if not in_scope(*p):continue
            yield dict(id=r['ADDRESS_POINT_ID'],name=r['ADDRESS_FULL'],number=r['ADDRESS_NUMBER'],
                road=r['LINEAR_NAME_FULL'],link=r['ADDRESS_POINT_ID_LINK'],line=r['CENTRELINE_ID'],
                side=r['CENTRELINE_SIDE'],kind=r['ADDRESS_CLASS_DESC'],xy=project(*p))
def sources(name,f):
    path=cache/(name+'.json')
    if not path.exists():path.write_text(json.dumps(list(f()),ensure_ascii=False))
    data=json.loads(path.read_text())
    print(name,len(data),flush=True)
    assert len(data)>200
    return data
props=sources('bounds',polygons)
addr=sources('address',addresses)
def roads():
    with (cache/'city-roads.geojson').open() as f:
        for text in f:
            if '"CENTRELINE_ID"' not in text:continue
            r=json.loads(text.strip().rstrip(','));p=r['properties'];g=r['geometry']
            if not g:continue
            parts=g['coordinates'] if g['type']=='MultiLineString' else [g['coordinates']]
            for part in parts:
                if len(part)<2 or not any(in_scope(*a)for a in part):continue
                yield dict(id=str(p['CENTRELINE_ID']),name=p['LINEAR_NAME_FULL'],xy=[project(*a)for a in part])
tcl=sources('centreline',roads)
def norm(k):return (k or '').lower().replace('’',"'").strip()
roads_by_name=defaultdict(list)
for r in tcl:
    roads_by_name[norm(r['name'])].append((r['id'],LineString(r['xy'])))
def roadname(k):
    name=norm(k)
    if name in roads_by_name:return name
    short=re.sub(' [nswe]$','',name)
    return dict([('walmer circle','walmer rd'),('spadina crescent','spadina cres'),('lot street lane','lot st lane')]).get(short,short)
def side_of_axis(axis,p):
    centre=axis.project(p)
    near=axis.interpolate(centre)
    a=axis.interpolate(max(0,centre-.1));b=axis.interpolate(min(axis.length,centre+.1))
    dx=b.x-a.x;dy=b.y-a.y
    if math.hypot(dx,dy)<.01:return '?'
    delta=dx*(p.y-near.y)-dy*(p.x-near.x)
    return 'L' if delta>.01 else 'R' if delta<-.01 else '?'
def oneside(p,road):
    lines=roads_by_name[road]
    if not lines:return None
    id,line=min(lines,key=lambda t:p.distance(t[1]))
    side=side_of_axis(line,p)
    return dict(line=id,side=side,dist=round(p.distance(line),3),axis=line)
parcels=[Polygon(p['rings'][0],holes=p['rings'][1:]).buffer(0) for p in props]
ptr=STRtree(parcels)
points=[Point(*a['xy'])for a in addr];atr=STRtree(points)
named=defaultdict(list)
for i,a in enumerate(addr):named[norm(a['road']),norm(a['number'])].append(i)
s=get('review');plans=get('../west10/plans');inv={q['key']:q for q in get('inventory')}
visits=get('../west10/visits')
srcName=next(n for n in ((base.name,'facades21','facades20')if is21 else ('facades20','facades19')) if (base.parent/'west10'/(n+'.json')).exists())
refs={t['key']:t for t in get('../west10/'+srcName)['items']}
coverage=defaultdict(list)
def inspect(r):
    key=r['key'];owner=r['owner'];plan=plans[owner];lot=inv[owner]
    face=next((t for t in lot['pieces'] if t['key']==key),lot['face'])
    x,y=map(float,r['target'].split(','))
    nx,ny=face['nx'],face['ny']
    wall=Polygon(plan['wall']).buffer(0)
    p=Point(x,y);inner=Point(x-.25*nx,y-.25*ny)
    if not wall.covers(inner) and wall.covers(Point(x+.25*nx,y+.25*ny)):inner=Point(x+.25*nx,y+.25*ny)
    road=roadname(r['road'])
    side=oneside_axis=oneside(p,road)
    matches={}
    for i in ptr.query(wall,predicate='intersects'):
        piece=parcels[i]
        area=piece.intersection(wall).area
        if area<.5 or area<wall.area*.0025: continue
        gap=inner.distance(piece)
        matches[i]=dict(id=props[i]['id'],type=props[i]['type'],share=round(area/wall.area,4),offset=round(gap,3))
    primary=[i for i,t in matches.items() if t['offset']<=.08]
    same={i for j in primary for i in atr.query(parcels[j],predicate='covers')}
    internal=set(atr.query(wall,predicate='covers'))
    claimed=re.match(r'^(\d{1,4}[A-Z]?)(?:[–-](\d{1,4}[A-Z]?))?(?:\s|$)',r['label'])
    requested=list(filter(None,claimed.groups())) if claimed and r['role']=='铺位' else []
    declared=[i for q in requested for i in named[road,norm(q)] if p.distance(points[i])<180]
    nearby=sorted((i for i in atr.query(p,predicate='dwithin',distance=46)
                   if norm(addr[i]['road'])==road),key=lambda i:p.distance(points[i]))
    def one(i):
        a=addr[i];point=points[i]
        sameRoad=norm(a['road'])==road
        town=oneside_axis;rule=None
        if sameRoad and town:
            axis=town['axis']
            if town['line']==a['line'] and a['side'] in ['L','R']:
                rule=town['side']==a['side'] if town['side']!='?' else None
            elif town['side']!='?' and point.distance(axis)<60 and side_of_axis(axis,point)!='?':
                rule=town['side']==side_of_axis(axis,point)
        return {**a,'sameStreet':sameRoad,'sameSide':rule,'inWall':i in internal,
                'inParcel':i in same,'claimed':i in declared,
                'wallDistance':round(point.distance(wall),2),'targetDistance':round(p.distance(point),2)}
    full=sorted((one(i)for i in set(declared)|internal|same),key=lambda a:(not a['claimed'],not a['inParcel'],not a['sameStreet'],not a['inWall'],a['targetDistance']))
    candidates=[a for a in full if a['sameSide'] and a['inParcel']]
    near=[a for a in map(one,nearby) if a['sameSide']][:4]
    main=[a for a in candidates if a['inWall']]
    decl=[a for a in full if a['claimed']]
    if requested and not decl:status=' no-number'
    elif any(a['sameSide']==False for a in decl):status='opposite'
    elif requested and not any(a['inParcel'] for a in decl):status='other-parcel'
    elif not primary:status='no-parcel'
    elif len(primary)>1:status='parcel-edge'
    elif main:status='same-address'
    elif candidates:status='same-land'
    elif same:status='other-road'
    else:status='no-address'
    if side:side={k:v for k,v in side.items()if k!='axis'}
    ref=refs[key]
    image=r.get('ortho','../west10/ortho/'+key+'.jpg')
    f=base/image
    return dict(index=r['index'],key=key,label=r['label'],cityOid=r.get('cityOid'),role=r['role'],
       original=r['originalGroup'],status=r['status'],target=[x,y],inner=[round(inner.x,2),round(inner.y,2)],
       street=r['road'],axis=side,anchorGap=round(p.distance(wall),3),footprint=owner,basis=r['cityBasis'],
       covered=round(sum(t['share'] for t in matches.values()),4),
       parcels=sorted(matches.values(),key=lambda t:t['offset']),primary=[props[i]['id'] for i in primary],
       address=full,near=near,requested=requested,finding=status.strip(),mapLink=r['city'],panoLink=r['panorama'],
       visit=visits.get(key),sources=ref.get('refs',[]),documentation=ref.get('detail'),
       ortho=image,photoSize=f.stat().st_size,photoHash=hashlib.sha256(f.read_bytes()).hexdigest())
out=[inspect(r)for r in s]
assert len({q['key'] for q in out})==541
save('register',out)
print(Counter(t['finding']for t in out))
print('no roads',Counter(t['street']for t in out if not t['axis']))
for t in out:
    if t['status']=='需补证' or t['finding'] in ('no-number','other-parcel','opposite'):
        print(t['index'],t['key'],t['street'],t['finding'],t['primary'],[a['name']+('+'if a['inParcel']else '-')for a in t['address'][:8]],[a['name'] for a in t['near'][:3]])
# Store both the obsolete camera axis and the city address evidence. A
# district route (e.g. "Dundas") is not necessarily the postal street.
from urllib.parse import urlparse
cases=get('registration/cases')
case_links=get('registration/case-links')
original={r['key']:r for r in get('../facades10/review')}
massing={r['owner']:r for r in get('massing'if (base/'massing.json').exists()else'../facades20/massing')['rows']}
used=set()
by_id={a['id']:a for a in addr}
parcel_index={q['id']:i for i,q in enumerate(props)}
def score(t):
    if t['finding']=='opposite':return '对街冲突'
    if not t['primary']:return '检查地界或退进'
    if len(t['primary'])>1:return '位于分界'
    if t['key']=='h137007s0u0':return '交叉口关联门牌'
    if t['finding']=='other-parcel':
        if any(a['claimed'] and a.get('linkedToParcel') for a in t['address']):return '关联至同地块'
        return '铺位跨界待查'
    if t['finding']=='no-number':return '店牌街名待查'
    if t['axis'] and t['axis']['dist']>42:return '街段偏远或背街'
    if t['finding']=='same-address':return '同侧、同地块且点在轮廓内'
    if t['finding']=='same-land':return '同侧、同地块但点在楼外'
    if t['finding']=='other-road':return '异街地块或转角'
    return '地块无门牌'
def assess(t):
    key=t['key'];claim=t['requested']
    t['case']=cases.get(key)
    t['currentLinks']=case_links.get(key,[])
    t['sourceEdition']=srcName
    t['sources']=list(dict.fromkeys(t['currentLinks']+t['sources']))
    t['specific']=[url for url in t['sources']if not any(host in (urlparse(url).hostname or '')for host in ['open.toronto.ca','gis.toronto.ca','google.']) and url.startswith('https://')]
    t['oldCentre']=t['target'] if t['ortho'].startswith('ortho/') else list(map(float,original[key]['target'].split(',')))
    if is21 and key.startswith('h136986s2u') and srcName=='facades20':t['documentation']='第 20 轮旧铺位资料，仅供比较。'+(t['documentation']or '')
    t['photoShift']=round(math.dist(t['target'],t['oldCentre']),3)
    assert t['photoShift']<18
    assert (base/t['ortho']).read_bytes()[:2]==b'\xff\xd8'
    t['cityComparison']=massing[t['footprint']]
    t['parcelDisplay']=[p['id']for p in t['parcels']if p['offset']<24]
    used.update(t['parcelDisplay'])
    for a in t['address']:
        a['isExactSide']=bool(t['axis'] and a['sameStreet'] and a['line']==t['axis']['line'] and a['side'] in ['L','R'])
        if a['link'] and a['link'] in by_id:
            main=by_id[a['link']];a['linkedAddress']=main['name']
            a['linkedToParcel']=any(parcels[parcel_index[i]].covers(Point(*main['xy']))for i in t['primary'])
        a['properties']=[props[i]['id'] for i in ptr.query(Point(*a['xy']),predicate='covered_by')]
        official=oneside(Point(*t['target']),norm(a['road']))
        if official:
            a['municipalSideAtFace']=official['side'] if official['line']==a['line'] else None
            a['distanceToRoad']=official['dist']
    t['support']=score(t)
    t['sameSide']=[q['name']for q in t['address'] if q['sameSide'] and q['inParcel']]
    t['strict']=[q['name']for q in t['address'] if q['sameSide'] and q['inParcel'] and q['inWall'] and q['isExactSide']]
    # Where the best city boundary sits behind the measured 0.25 m point
    # we explicitly distinguish the one-metre sensitivity band, never assign
    # a street number by proximity alone.
    if not t['primary']:
        t['sensitivity']=[{**p,'points':[addr[i]['name'] for i in atr.query(parcels[parcel_index[p['id']]],predicate='covers') if norm(addr[i]['road'])==roadname(t['street'])]} for p in t['parcels'] if p['offset']<=1]
    else:t['sensitivity']=[]
    gaps=[]
    if not t['visit']:gaps.append('无既有 Street View 逐门定位')
    elif t['visit']['match']!='number':gaps.append('旧定位只及附近、商户或第三方全景')
    else:gaps.append('旧页面门牌相符，现铺面与侧墙未核')
    if not t['specific']:gaps.append('另无专门来源链接')
    if t['basis']!='2025':gaps.append('体量为推断')
    if not t['strict']:gaps.append('缺原街同侧同地块、同体量的门牌点')
    if t['photoShift']>.5:gaps.append('正射裁片中心有偏移，已按原位置叠加')
    if t['anchorGap']>1:gaps.append('取样目标在轮廓外超过一米，核查退进')
    if t['status']=='退回':gaps.append('仍有实机或门牌退件')
    t['gaps']=gaps
for t in out:assess(t)
assert all(t.get('case')for t in out if t['status']=='需补证')
save('register',out)
save('plots',{str(k):props[parcel_index[k]] for k in sorted(used)})
summary={'total':len(out),'registrationSource':srcName,'cases':len(cases),'uniqueImages':len(set(t['photoHash']for t in out)),
         'support':Counter(t['support']for t in out),'edition':Counter(t['basis']for t in out)}
def tally(rows):
    return dict(n=len(rows),buildings=len(set(t['footprint']for t in rows)),
        cityMass=sum(t['basis']=='2025'for t in rows),
        sourceLink=sum(bool(t['sources'])for t in rows),
        specific=sum(bool(t['specific'])for t in rows),
        knownStreetView=sum(bool(t['visit'])for t in rows),
        pastPageNumber=sum(bool(t['visit']and t['visit']['match']=='number')for t in rows),
        parcel=sum(bool(t['primary'])for t in rows),
        inWall=sum(any(a['inWall']for a in t['address'])for t in rows),
        sameSide=sum(bool(t['sameSide'])for t in rows),
        strict=sum(bool(t['strict'])for t in rows),
        unlocatedParcel=sum(not t['primary']for t in rows),
        conflictingParcel=sum(t['support']=='铺位跨界待查'for t in rows))
summary['groups']={k:tally([t for t in out if t['original']==k]) for k in ('退回','待实景复核','侧街','需补证')}
summary['groups']['合计']=tally(out)
save('summary',summary)
print(summary)
with (dest/'register.csv').open('w',encoding='utf-8-sig',newline='')as f:
    w=csv.writer(f)
    w.writerow(['序号','原分组','编号','观察点','首次判定','市府体量 OID','原巡检街','中心线','左右侧','抽样处地块 ID','同侧同地块','同中心线同地块同轮廓','同地块全部地址','判断','保留缺口','具体案例','正射图','地图入口','街景入口','旧页月份','旧页粒度','补充来源'])
    for t in out:
        w.writerow([t['index'],t['original'],t['key'],t['label'],t['status'],t['cityOid'],t['street'],(t['axis']or {}).get('line'),(t['axis']or {}).get('side'),
            '|'.join(map(str,t['primary'])),'|'.join(t['sameSide']),'|'.join(t['strict']),'|'.join(a['name']for a in t['address']if a['inParcel']),t['support'],'；'.join(t['gaps']),t['case'],'../'+t['ortho'],t['mapLink'],t['panoLink'],(t['visit']or {}).get('date'),(t['visit']or {}).get('match'),'|'.join(t['sources'])])
