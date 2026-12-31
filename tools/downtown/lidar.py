"""Read the local proofing team's 2023 CanElevation metric tiles unchanged.
XY is in Campus metres. Keep CGVD2013 heights separate from game grades.
"""
from geodesy import *
from functools import lru_cache

cache=qa/'adversary/sources/lidar'
@lru_cache(None)
def pages():
    for_check=sorted(cache.glob('2023-E*_N*/metadata.json'))
    assert for_check
    data=load(for_check[0])
    return [q.parent for q in for_check],data['spacing'],np.dtype([tuple(p) for p in data['dtype']])
def cloud(bounds):
    x0,y0,x1,y1=bounds
    paths,spacing,dtype=pages()
    rows=[]
    for p in paths:
        for i in range(math.floor(x0/spacing),math.floor(x1/spacing)+1):
            for j in range(math.floor(y0/spacing),math.floor(y1/spacing)+1):
                f=p/(str(i-100*j)+'.bin')
                if f.exists():
                    a=np.memmap(f,dtype,mode='r')
                    keep=(a['x']>=x0)&(a['y']>=y0)&(a['x']<=x1)&(a['y']<=y1)
                    if keep.any():rows.append(a[keep])
    return np.concatenate(rows) if rows else np.empty(0,dtype)
def level(grid,x,y,r=.6,percent=30):
    q=grid[(grid['x']-x)**2+(grid['y']-y)**2<=r**2]
    if not len(q):return None
    return round(np.percentile(q['Z'],percent)/100,2)

