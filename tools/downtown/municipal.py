"""Extract Toronto source IDs without retaining personal data. Inputs in docs/downtown."""
from geodesy import *
from shapely import union_all, get_parts, polygonize, contains
from collections import Counter
import shapefile, os, sys, mmap, struct

def roads():
    out=[]
    for r in csv.DictReader((raw/'centreline-version-2-4326.csv').open(encoding='utf-8-sig')):
        if not r['geometry'] or 'coordinates' not in r['geometry']: continue
        for ps in json.loads(r['geometry'])['coordinates']:
            if len(ps)<2: continue
            if not any(-79.406<lon<-79.373 and 43.642<lat<43.668 for lon,lat,*_ in ps): continue
            l=LineString([local(*p[:2]) for p in ps])
            if l.length<.002 or not l.intersects(frame): continue
            out.append(dict(id=int(r['CENTRELINE_ID']),name=r['LINEAR_NAME_FULL'],kind=r['FEATURE_CODE_DESC'],one=r['ONEWAY_DIR_CODE'],a=r['FROM_INTERSECTION_ID'],b=r['TO_INTERSECTION_ID'],p=list(l.coords)))
    print('TCL',len(out),Counter(r['kind'] for r in out))
    save(survey/'streets.json',out)

def indices(path):
    # SHX offsets and polygon bboxes are read in bulk. Record numbers stay
    # zero-based, including polygons discarded before the detailed pass.
    loX,loY,hiX,hiY=bbox
    index=np.memmap(path.with_suffix('.shx'),offset=100,dtype='>u4',mode='r').reshape(-1,2)
    data=np.memmap(path,mode='r',dtype='<f8',shape=(path.stat().st_size//8,))
    for k in range(0,len(index),100000):
        offs=index[k:k+100000,0].astype('int64')*2+12
        sub=np.zeros((len(offs),4))
        for residue in (0,4):
            ids=np.where(offs%8==residue)[0]
            if not len(ids): continue
            page=np.memmap(path,mode='r',offset=residue,dtype='<f8',shape=((path.stat().st_size-residue)//8,))
            sub[ids]=page[(offs[ids]//8)[:,None]+np.arange(4)]
        for i in np.flatnonzero((sub[:,0]<=hiX)&(sub[:,2]>=loX)&(sub[:,1]<=hiY)&(sub[:,3]>=loY)):
            yield int(i+k)
def massing(year):
    path=Path(os.environ['MASSING']) if year==2025 else next(raw.glob('3dmassingshapefile*/**/*.shp'))
    s=shapefile.Reader(str(path))
    print(path.name,s.numRecords,flush=True)
    if year==2025: assert s.numRecords==428184 and abs(s.record(360455).AVG_HEIGHT-25.1)<.001
    out=[]
    for oid in indices(path):
        r=s.shapeRecord(oid)
        q=r.shape
        cuts=list(q.parts)+[len(q.points)]
        facets=[]
        for a,b in zip(cuts,cuts[1:]):
            coords=[planar(x,y) for x,y in q.points[a:b]]
            if len(coords)<3: continue
            g=Polygon(coords)
            if not g.is_valid:g=g.buffer(0)
            if g.area>.000001:facets.append(g)
        if not facets:continue
        g=facets[0]
        for f in facets[1:]:g=g.symmetric_difference(f)
        if not g.intersects(frame):continue
        rec=r.record
        if year==2025:
            base,h,sourceid=rec.SURF_ELEV,rec.AVG_HEIGHT,rec.HEIGHT_SRC
        else:
            base,h,sourceid=rec.baseelev,rec.bldgheight,rec.buildingid
        for j,p in enumerate(flat(g)):
            if p.area<=.000001:continue
            out.append(dict(id=oid,part=j,h=round(h or 0,3),z=round(base or 0,3),source=sourceid,area=round(p.area,3),ring=rings(p),**(dict(tile=rec.tile) if year==2026 else {})))
    save(survey/f'mass{year}.json',out)
    print(year,len(out),len(set(r['id'] for r in out)),Counter(round(r['h']) for r in out).most_common(5),flush=True)
def points():
    for name,file,fields in [
        ('addresses','address.csv','ADDRESS_POINT_ID ADDRESS_FULL ADDRESS_CLASS_DESC PLACE_NAME GENERAL_USE CENTRELINE_ID'),
        ('trees','current-street-tree-data-4326.csv','EWMS_ID SPECIES_COMMON_NAME TREE_SIZE_DBH GROWING_ENVIRONMENT_TYPE'),
        ('signals','traffic-signal-4326.csv','PX MAIN_STREET SIDE1_STREET SIDE2_STREET NUMBEROFAPPROACHES BICYCLE_SIGNAL TRANSIT_PREEMPT'),
        ('crossovers','pedestrian-crossover-4326.csv','PX MAIN_STREET SIDE1_STREET SIDE2_STREET'),
        ('dinesafe','dinesafe.csv','estId estName address typeDesc inspectionDate')]:
        out={}
        with (raw/file).open(encoding='utf-8-sig') as fp:
            reader=csv.DictReader(fp)
            for r in reader:
                try:
                    if name=='dinesafe':lon,lat=float(r['longitude']),float(r['latitude'])
                    else:
                        ps=json.loads(r['geometry'])['coordinates']
                        lon,lat=(ps[0] if isinstance(ps[0],list) else ps)[:2]
                except (ValueError,TypeError,IndexError,KeyError):continue
                if not (-79.406<lon<-79.373 and 43.642<lat<43.668):continue
                x,y=local(lon,lat)
                if not(lim[0]<=x<=lim[2] and lim[1]<=y<=lim[3]):continue
                vals=[r[f] if r.get(f) not in ['None','Null',None] else '' for f in fields.split()]
                key=vals[0] or r['_id']
                if name=='dinesafe' and key in out and out[key][-1]>vals[-1]:continue
                out[key]=[x,y,*vals]
        print(name,len(out),flush=True)
        save(survey/f'{name}.json',list(out.values()))
if __name__=='__main__':
    for q in sys.argv[1:] or ['roads','2025','2026','points']:
        if q=='roads': roads()
        elif q=='points':points()
        else:massing(int(q))
