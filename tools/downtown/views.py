"""Clipped, reoriented research plates for local visual checks only."""
from observations import *
import cv2,sys
from math import ceil
from functools import lru_cache
out=qa/'study'
out.mkdir(exist_ok=True)
cells=load(qa/'ortho/index.json')
@lru_cache(5)
def photo(k):return cv2.imread(str(qa/'ortho'/(k+'.jpg')))
def view(bounds,px=7,label=None):
    l,b,r,t=bounds
    w=ceil((r-l)*px); h=ceil((t-b)*px)
    origin=np.float64(merc(l,t))
    dx=(np.float64(merc(r,t))-origin)/w
    dy=(np.float64(merc(l,b))-origin)/h
    xx=np.arange(w)[None,:];yy=np.arange(h)[:,None]
    U=xx*dx[0]+yy*dy[0]+origin[0];V=xx*dx[1]+yy*dy[1]+origin[1]
    pixels=np.zeros((h,w,3),np.uint8)
    best=np.full((h,w),-1.)
    for q in sorted(cells,key=lambda q:(q['x']-(l+r)/2)**2+(q['y']-(b+t)/2)**2):
        a,d,c,e=q['extent']
        if a>U.max() or c<U.min() or d>V.max() or e<V.min():continue
        sc=q['size']/(c-a)
        u=(U-a)*sc-.5;v=(e-V)*sc-.5
        ok=np.minimum(np.minimum(u,v),np.minimum(q['size']-u,q['size']-v))
        ids=ok>best
        if not np.any(ids):continue
        plate=cv2.remap(photo(q['key']),u.astype('f'),v.astype('f'),cv2.INTER_LINEAR)
        best[ids]=ok[ids];pixels[ids]=plate[ids]
    if label:cv2.imwrite(str(out/(str(label)+'.jpg')),pixels,[cv2.IMWRITE_JPEG_QUALITY,94])
    return pixels
def inspect(ids):
    photos=measured26(); db=surveydata('identity-patch')
    for i in ids:
        q=next(q for k,q in photos.items() if int(q['id'])==int(i) and k in db and db[k]['owner']!='duplicate')
        l,b,r,t=q['poly'].bounds
        px=min(9,930/(r-l+16),880/(t-b+16))
        view((l-8,b-8,r+8,t+8),px,i)
if __name__=='__main__':inspect(sys.argv[1:])
