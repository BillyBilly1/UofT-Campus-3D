"""Build a seekable index. City buildingid may span many 2025 components."""
from collections import Counter
from geodesy import *
from shapely import union_all, polygons, STRtree
def features():
    for file in sorted(survey.glob('city-Multipatch*.jsonl')):
        with file.open('rb') as fp:
            n=0
            for line in fp:
                fid,t,faces=json.loads(line)
                yield file.name,n,len(line),fid,t,faces
                n+=len(line)
def feature(q):
    with (survey/q['file']).open('rb') as fp:
        fp.seek(q['offset'])
        return json.loads(fp.read(q['size']))
def index():
    mass=load(survey/'mass2025.json')
    pg=[shape(m['ring']) for m in mass]
    tree=STRtree(pg)
    within=Polygon(load(survey/'boundary.json')['ring'])
    result=[]
    for file,off,size,fid,t,faces in features():
        a=np.array([v for face in faces for ring in face for v in ring])
        if a.size==0:continue
        x,y,z=a.min(axis=0);u,v,w=a.max(axis=0)
        if not frame.intersects(box(x,y,u,v)):continue
        h=float(t['bldheight'] or 0)
        # The minimum can be the bottom of an underground extrusion.
        # Keep it and the declared height separately for review.
        obj=dict(id=int(t['buildingid']) if t['buildingid'] else t['tile']+'-fid-'+str(fid),file=file,offset=off,size=size,fid=fid,tile=t['tile'],source=t['source'],faces=len(faces),bounds=[x,y,z,u,v,w],height=h,datum=round(w-h,3))
        raw=[]
        for f in faces:
            r=f[0] if f else []
            if len(r)<3:continue
            area=sum(r[i-1][0]*p[1]-r[i-1][1]*p[0] for i,p in enumerate(r))*.5
            if abs(area)>.002:
                raw.append((abs(area),r,f[1:]))
        raw.sort(key=lambda o:-o[0])
        if not raw:continue
        # Descending order covers the long roof plates before their fittings.
        polys=[]
        built=Polygon()
        for area,r,holes in raw:
            if area<.035 and polys:break
            if not built.is_empty and built.contains(Point(r[0][:2])) and all(built.covers(Point(p[:2])) for p in r[1:]) and area<.5:continue
            g=Polygon([p[:2] for p in r],[[p[:2] for p in ring] for ring in holes if len(ring)>=3])
            if not g.is_valid:g=g.buffer(0)
            if not g.is_empty:polys.append(g)
            if len(polys) in (20,100,500):
                built=union_all(polys).buffer(.002)
        if not polys:continue
        footprint=union_all(polys).buffer(.008,join_style='mitre').buffer(-.008,join_style='mitre').simplify(.009)
        if footprint.is_empty or not footprint.intersects(frame):continue
        obj['surfaces']=[rings(p) for p in flat(footprint) if p.area>.02]
        obj['area']=round(footprint.area,2)
        obj['inside']=round(footprint.intersection(within).area,3)
        ov=[]
        for i in tree.query(footprint):
            a=pg[i].intersection(footprint).area
            if a>.03:ov.append([mass[i]['id'],round(a,2),round(a/pg[i].area,3)])
        obj['masses']=sorted(ov,key=lambda q:-q[1])
        result.append(obj)
        if len(result)%100==0:print(len(result),file,flush=True)
    save(survey/'patches.json',result)
    print('features',len(result),'distinct',len(set(q['id'] for q in result)))
    print('in bounds',len([q for q in result if q['inside']>0]),'faces',sum(q['faces'] for q in result if q['inside']>0))
if __name__=='__main__':index()
