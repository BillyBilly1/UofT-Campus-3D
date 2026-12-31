"""Join the shipped scene and measured surveys in metres. Never count a massing ID as a house."""
from geodesy import *
import gzip
from functools import lru_cache
from collections import Counter,defaultdict
import shapely as geo

def idkey(q):return f"{q['id']}@{q['tile']}#{q['fid']}"
def tagkey(q):return f"{q['id']}@{q['tile']}"
@lru_cache(None)
def surveydata(name):return load(survey/(name+'.json'))
@lru_cache(None)
def building2025():
    ids=defaultdict(list);meta={}
    for q in surveydata('mass2025'):
        ids[q['id']].append(shape(q['ring']))
        meta[q['id']]=q
    return {k:(geo.union_all(vals),meta[k]) for k,vals in ids.items()}
@lru_cache(None)
def measured26():
    sh=surveydata('mass2026-distinct')
    out={}
    for q in surveydata('patches'):
        q=q.copy()
        x,y,z,r,t,u=q['bounds']
        geoids=sh.get(tagkey(q),[])
        # The source attributes often refer to only one of several joined
        # volumes. The lowest vertex also includes basements. Keep all three.
        base,method=(z if q['source'].startswith('Geo') else z+10),'estimated'
        if geoids:
            assert len(set(v[0] for v in geoids))==1
            base,method=geoids[0][0],'shp'
        if abs(base-q['datum'])<.12:base,method=q['datum'],'consistent'
        q['base']=round(base,3)
        q['geoheight']=round(u-base,3)
        q['baseSource']=method
        q['poly']=geo.union_all([shape(p) for p in q['surfaces']]).buffer(0)
        out[idkey(q)]=q
    return out
class Delivered:
    def __init__(self,directory=qa/'adversary/baseline/map'):
        self.dir=directory
        self.meta=load(directory/'layers.json')
        self.origin=self.meta['region'][:2]
        self.s=self.meta['scale']
        self.w,self.h=self.meta['w'],self.meta['h']
        self.bykey={m['id']:i for i,m in enumerate(self.meta['meta']) if m}
    @lru_cache(None)
    def read(self,k):
        f=self.dir/(k+'.bin.gz')
        dtype=self.meta['types'][k]
        return np.frombuffer(gzip.decompress(f.read_bytes()),dtype=dtype).reshape(self.h,self.w)
    def coords(self,p):
        ox,oy=self.origin
        l,b,r,t=p.bounds
        s=self.s
        left=max(0,int((l-ox)*s)); right=min(self.w,math.ceil((r-ox)*s))
        bottom=max(0,int((b-oy)*s)); top=min(self.h,math.ceil((t-oy)*s))
        yy,xx=np.ogrid[bottom:top,left:right]
        geo.prepare(p)
        y,x=np.nonzero(geo.contains_xy(p,(xx+.5)/s+ox,(yy+.5)/s+oy))
        return (y+bottom,x+left)
    def grouped(self,p):
        ij=self.coords(p)
        if not len(ij[0]):return {}
        n=len(ij[0]);top=self.read('top')[ij];second=self.read('second')[ij]
        a=self.read('owner')[ij];b=self.read('owner2')[ij]
        out={}
        for k in np.union1d(a,b):
            if not k:continue
            tt=(a==k)&(top>1.85);uu=(b==k)&(second>1.85)
            z=np.r_[top[tt],second[uu]]
            if not len(z): continue
            md=self.meta['meta'][k]
            out[md['id']]=[round(tt.sum().item()/n,4),round(uu.sum().item()/n,4),
                round(float(np.median(z)),2),round(float(np.percentile(z,99)),2)]
        return dict(sorted(out.items(),key=lambda q:-(q[1][0]+q[1][1])))
def register_groups():
    c=Delivered()
    mass=building2025()
    for k,f in [('mass',lambda r:mass[r['id']][0]),('osm',lambda r:shape(surveydata('osm-buildings')[r['id']][1])),('patch',lambda r:measured26()[r['id']]['poly'])]:
        reg=surveydata('register-'+k)
        out={key:c.grouped(f(r)) for key,r in reg.items()}
        save(survey/('delivered-'+k+'.json'),out)
        print(k,len(out),'without >1.85m',sum(not v for v in out.values()),flush=True)
    save(survey/'groups.json',{m['id']:{'name':m['name'],'file':m['file'],'triangles':m['triangles'],'bounds':m['bounds']} for m in c.meta['meta'] if m})
if __name__=='__main__':register_groups()
