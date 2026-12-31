"""Extract measured street fabric in the Campus frame. Preserve IDs for spot checks."""
from geodesy import *
from collections import Counter
from pyogrio.raw import read
from pyogrio import read_info
import shapely as geo
import re
import sys

def project(xy):
    a=(xy-np.array([lon0,lat0]))*np.array([east,north])
    x,y=a.T
    return np.round(np.column_stack((x*rotation.real+y*rotation.imag,y*rotation.real-x*rotation.imag)),3)

def convert(v):
    if isinstance(v,(np.datetime64,np.timedelta64)):return str(v)
    if isinstance(v,np.generic):v=v.item()
    if isinstance(v,float) and not math.isfinite(v):return None
    if v in ('None','Null','NaT','NULL',''):return None
    return v

# Exclude credentials, contacts, licence holders and non-physical attributes.
fields={
    'heritage':'OBJECTID Folder_Row BUILDING_T DESCRIPTIO CONSTRUCTI YEAR_DEMOL STATUS ADDRESS HTG_CONSER',
    'fire-hydrants':'OBJECTID FACILITYID LOCDESC FIELDVERIFIED',
    'bicycle-parking-racks':'OBJECTID ADDRESS_FULL CAPACITY MULTIMODAL SEASONAL SHELTERED SURFACE STATUS LOCATION MAP_CLASS',
    'cafeto-curb-lane-parklet-cafe-locations':'_id BUSINESS_ADDRESS INTERVENTION_TYPE PROPOSED_STREET_LOCATION CATEGORY',
    'cycling-network':'SEGMENT_ID STREET_NAME FROM_STREET TO_STREET CNPCLASS ROADCLASS DIR_LOWORDER INFRA_LOWORDER INFRA_HIGHORDER SURFACE INSTALLED UPGRADED',
}
physical='OBJECTID SUBTYPE_CODE SUBTYPE_DESC ELEVATION DERIVED_HEIGHT LAST_GEOMETRY_MAINT SUBTYPE_DE DERIVED_HE LAST_GEOME objectid subtype subtypecod last_geom_'
furniture='OBJECTID ID FRONTINGSTREET ADDRESSNUMBERTEXT ADDRESSSTREET SIDE ASSETTYPE STATUS STYLE POSTERBOARD TYPE'
def extract(file,k):
    name='/vsizip/'+str(file) if file.suffix=='.zip' else str(file)
    info=read_info(name)
    assert info['crs']=='EPSG:4326',info['crs']
    cols=fields.get(k,physical if any(v in info['fields'] for v in ['SUBTYPE_CODE','SUBTYPE_CO','subtypecod']) else furniture)
    cols=[v for v in cols.split() if v in info['fields']]
    possible=np.array([world(*p) for p in frame.exterior.coords])
    meta,ids,wkb,arr=read(name,bbox=(*possible.min(0),*possible.max(0)),columns=cols,return_fids=True)
    feats=geo.transform(geo.from_wkb(wkb,on_invalid='warn'),project)
    out=[]
    for i in np.flatnonzero(geo.intersects(feats,frame)):
        props={k:convert(v[i]) for k,v in zip(meta['fields'],arr) if convert(v[i]) is not None}
        g=feats[i]
        if not g.is_valid:g=geo.make_valid(g)
        if not frame.covers(g):g=g.intersection(frame)
        for j,a in enumerate(geo.get_parts(g)):
            if a.is_empty:continue
            if a.geom_type=='Point':p=list(a.coords[0])
            elif a.geom_type=='Polygon' and a.area>.001:p=rings(a)
            elif a.geom_type=='LineString' and a.length>.001:p=list(a.coords)
            else:continue
            out.append(dict(fid=int(ids[i]),part=j,t=props,p=p))
    save(survey/('topo-'+k+'.json'),out)
    counts=Counter(r['t'].get('SUBTYPE_DESC',r['t'].get('STATUS',r['t'].get('SUBTYPE_DE'))) for r in out)
    print(k,len(out),counts.most_common(8),flush=True)

def properties(topo):
    addr=load(survey/'addresses.json')
    byid={r[2]:r[3] for r in addr}
    norm=lambda r: re.sub('[^A-Z0-9]','',r.upper())
    names={norm(r[3]) for r in addr}
    def readtable(k):
        with (topo/(k+'.csv')).open(encoding='utf-8-sig') as f:
            yield from csv.DictReader(f)
    verified=[]
    for row in readtable('apartment-building-registration'):
        if norm(row['SITE_ADDRESS']) in names:
            verified.append({k:v for k,v in row.items() if k in ('_id','SITE_ADDRESS','BALCONIES','CONFIRMED_STOREYS','EXTERIOR_FIRE_ESCAPE','PARKING_TYPE','YEAR_BUILT','NO_OF_STOREYS','WINDOW_TYPE','BARRIER_FREE_ACCESSIBILTY_ENTR')})
    save(survey/'apartments.json',verified)
    active=[]
    for row in readtable('building-permits-active-permits'):
        if row['GEO_ID'] not in byid:continue
        active.append(dict(address=byid[row['GEO_ID']],**{k:v for k,v in row.items() if k in ('PERMIT_NUM','PERMIT_TYPE','STRUCTURE_TYPE','WORK','GEO_ID','ISSUED_DATE','STATUS','APPLICATION_DATE','DEMOLITION')}))
    save(survey/'permits.json',active)
    print('address matches',len(verified),'apartment',len(active),'active permits')

if __name__=='__main__':
    topo=raw/'topography'
    for file in sorted(topo.glob('*'))+[next((qa/'references/heritage').glob('*.shp'))]:
        if file.suffix not in ('.zip','.gpkg','.shp'):continue
        k='heritage' if file.suffix=='.shp' else file.stem
        if len(sys.argv)==1 or k in sys.argv[1:]:extract(file,k)
    if len(sys.argv)==1 or 'properties' in sys.argv[1:]:properties(topo)
