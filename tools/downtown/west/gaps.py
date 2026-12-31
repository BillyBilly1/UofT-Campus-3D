"""Cross-check municipal roof columns against Ontario lidar and our studio.

Run after roofs.mjs. Check the 2025 footprint; neither a rectangular roof
over a real courtyard nor an unrelated tree should clear a missing building.
Report the conflicting cells separately from linked/unlinked buildings.
"""
import json,csv
from pathlib import Path
import numpy as np
from scipy.ndimage import label
from shapely import Polygon,contains_xy,union_all
from measure import work,survey,point_set

read=lambda path:json.loads(path.read_text())
meta=read(work/'notes/roofs.json')
factor=meta['factor']
roof=np.fromfile(work/'notes/roofs.f32',dtype='<f4').reshape((meta['height'],meta['width']))
shapes=read(survey/'mass2025.json')
samples=[
 (141382,4231287,24),(141050,4231287,24),(140879,36999,6),(141383,36999,6),
 (141381,2691,6),(140898,2956,6),(140878,3665,6),(141395,37000,6),
 (141133,3963574,6),(141282,36992,6),(141466,37001,6),
]
def components(i,mp,pad):
    parcel=union_all([Polygon(v['ring'][0],v['ring'][1:]).buffer(0)for v in shapes if v['id']==i])
    p=point_set(mp,pad)
    x0,y0,x1,y1=parcel.bounds;dx,dy=meta['x0'],meta['y0']
    lo=int((x0-dx)*factor);hi=int((x1-dx)*factor)+1
    bottom=int((y0-dy)*factor);top=int((y1-dy)*factor)+1
    x=dx+(np.arange(lo,hi)+.5)/factor;y=dy+(np.arange(bottom,top)+.5)/factor
    area=contains_xy(parcel,x[None,:],y[:,None])
    miss=area&(roof[bottom:top,lo:hi]<2.)
    comp,n=label(miss,np.ones((3,3)))
    gx=np.floor((p[:,0]-dx)*factor).astype(int)-lo
    gy=np.floor((p[:,1]-dy)*factor).astype(int)-bottom
    inside=(gx>=0)&(gx<hi-lo)&(gy>=0)&(gy<top-bottom)
    pts=p[inside];group=comp[gy[inside],gx[inside]]
    for k in np.argsort(-np.bincount(comp.ravel())):
        if not k:continue
        arr=pts[group==k];hits=arr[arr[:,6]>0];z=hits[:,2]-hits[:,3]
        a,b=np.where(comp==k)
        yield [i,k,mp,len(a),len(a)/factor**2,*[round(u,2)for u in [x[min(b)],y[min(a)],x[max(b)],y[max(a)]]],
            len(arr),len(hits),sum(z>2),sum(arr[:,4]==2),
            *([round(a,2)for a in np.percentile(z,[20,50,80])]if len(hits)else ['','',''])]
if __name__=='__main__':
    path=work/'notes/roof-gaps.csv'
    with path.open('w',newline='') as f:
        w=csv.writer(f)
        w.writerow(['OID','component','MP','cells','area','xmin','ymin','xmax','ymax',
            'returns','singleClass6','high','ground','h20','h50','h80'])
        for args in samples:
            for row in components(*args):
                w.writerow(row)
                if row[3]>8:print(*row)

