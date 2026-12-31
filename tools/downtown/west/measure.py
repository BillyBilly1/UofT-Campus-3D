"""Reproducible local survey sections used for the west hand-built facades.

This reads the raw Toronto orthographic tile already stored in the research
cache and the Ontario return clips from the independent speccing pass. No
image content enters the game. The plots are inspection aids, not textures.

Run from the root with qa/downtown/py/bin/python tools/downtown/west/measure.py.
The west coordinate frame is defined by the actual promenade facade. For a
projection of a nearby block pass its own facade points, never the campus
camera origin or a neighbouring district's projection.
"""
from pathlib import Path
from urllib.parse import parse_qs,urlsplit
import numpy as np
import math, csv, os, sys, json, re
from PIL import Image,ImageDraw,ImageFont
from scipy.spatial import cKDTree

work=Path('qa/downtown/west')
data=work/'references'
plot=work/'survey'
survey=work.parent/'survey'
cloud=work.parent/'adversary/sources/lidar/clips'
plot.mkdir(exist_ok=True)
geoAxis=complex(444.1188778580719,128.71377430210822)
geoAxis/=abs(geoAxis)

def mercator(x,y):
    p=complex(x,y)*geoAxis
    lon=p.real/80660.77906857332-79.4031284576122
    lat=p.imag/111105.63493802775+43.6609264355332
    return np.array([6378137*math.radians(lon),6378137*math.asinh(math.tan(math.radians(lat)))])

def point_set(mp,pad=None):
    pattern=f'{mp}@*.csv.gz'
    files=[p for p in cloud.glob(pattern)
           if ('_pad' not in p.name if pad is None else f'_pad{pad:.2f}.' in p.name)]
    if len(files)!=1:raise ValueError((mp,pad,files))
    source=files[0]
    cache=plot/(source.stem+'.npy')
    if cache.is_file()and cache.stat().st_mtime>source.stat().st_mtime:
        return np.load(cache)
    # x,y, absolute z, gridded terrain, class, intensity, single-return, source strip
    p=np.loadtxt(source,delimiter=',',skiprows=1,usecols=(5,6,4,7,9,12,16,13))
    np.save(cache,p)
    return p

def axis(dx,dy):
    t=complex(dx,dy)
    return t/abs(t)
def frame(a,b):
    p=complex(*a)
    return p,axis(b[0]-a[0],b[1]-a[1])

class Site:
    def __init__(self,origin,direction,datum):
        self.p=origin;self.u=direction;self.datum=datum
    def point(self,u,v):
        c=self.p+self.u*complex(u,v)
        return c.real,c.imag
    def axes(self,x,y):
        c=(complex(x,y)-self.p)/self.u
        return c.real,c.imag
    def relative(self,points):
        p=points.copy()
        c=(p[:,0]+1j*p[:,1]-self.p)/self.u
        p[:,0]=c.real;p[:,1]=c.imag;p[:,2]-=self.datum
        return p
    def cloud(self,mp,pad=None):
        self.returns=self.relative(point_set(mp,pad))
        return self
    def select(self,u,v,r,t,z=-5,h=100,single=True):
        p=self.returns
        return p[(p[:,0]>=u)&(p[:,0]<r)&(p[:,1]>=v)&(p[:,1]<t)&(p[:,2]>=z)&(p[:,2]<h)&((p[:,6]>0)if single else (p[:,6]>=0))]
    def connect(self,points,dist=.33,n=5):
        # Connected components in plan, with optional vertical separation.
        if not len(points):return []
        xyz=points[:,:3].copy()
        xyz[:,2]*=.321
        tree=cKDTree(xyz)
        paths=tree.query_pairs(dist,output_type='ndarray')
        parent=np.arange(len(points))
        def root(i):
            while i!=parent[i]:
                parent[i]=parent[parent[i]];i=parent[i]
            return i
        for i,j in paths:
            a,b=root(i),root(j)
            parent[b]=a
        targets=np.array([root(i)for i in range(len(points))])
        roots,counts=np.unique(targets,return_counts=True)
        return [points[targets==roots[i]]for i in np.argsort(-counts)if counts[i]>=n]
    def report(self,groups):
        for i,p in enumerate(groups):
            xy=p[:,:2]
            v=list(xy.min(axis=0))+list(xy.max(axis=0))+list(np.percentile(p[:,2],[5,50,95]))
            print(f'{i:2d} n={len(p):5d}',*(f'{f:6.2f}' for f in v))
    def grid(self,im,u,v,r,t,scale,step):
        if step<=0:return im
        d=ImageDraw.Draw(im,'RGBA')
        font=ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial.ttf',11)
        txt=dict(fill='yellow',font=font,stroke_width=1,stroke_fill='black')
        for i in np.arange(math.ceil(u/step)*step,r,step):
            x=round((i-u)*scale)
            d.line([(x,0),(x,im.height)],(255,255,112,80))
            for y in [1,im.height-14]:d.text((x+1,y),f'{i:g}',**txt)
        for j in np.arange(math.ceil(v/step)*step,t,step):
            y=round((t-j)*scale)
            d.line([(0,y),(im.width,y)],(255,255,112,80))
            d.text((1,y+1),f'{j:g}',**txt);d.text((im.width-2,y+1),f'{j:g}',anchor='rt',**txt)
        return im
    def ortho(self,source,out,u,v,r,t,scale=19,step=2):
        file=data/(source+'.jpg')
        raw=Image.open(file)
        bounds=parse_qs(urlsplit(file.with_suffix('.url').read_text().strip()).query)['bbox'][0]
        a,b,c,d=map(float,bounds.split(','))
        def pixel(u,v):
            x,y=mercator(*self.point(u,v))
            return np.array([(x-a)*raw.width/(c-a),(d-y)*raw.height/(d-b)])
        line=pixel(u,t);px=(pixel(r,t)-line)/((r-u)*scale);py=(pixel(u,v)-line)/((t-v)*scale)
        mat=np.array([px,py,line]).T.flatten()
        img=raw.transform((round((r-u)*scale),round((t-v)*scale)),Image.Transform.AFFINE,mat,Image.Resampling.BICUBIC)
        self.grid(img,u,v,r,t,scale,step).save(plot/(out+'.jpg'),quality=96)
    def scatter(self,points,out,u,v,r,t,low,high,scale=19,step=2,rad=1.22,axes=(0,1,2)):
        img=Image.new('RGB',(round((r-u)*scale),round((t-v)*scale)),(24,26,32))
        draw=ImageDraw.Draw(img,'RGBA')
        # navy, teal, lime, cream, burnt orange, rose
        ramp=np.array([[90,105,203],[72,165,174],[146,232,146],[255,248,175],[243,161,83],[255,74,110]])
        xyz=points[:,axes]
        xyz=xyz[np.argsort(xyz[:,2])]
        s=np.clip(5*(xyz[:,2]-low)/(high-low),0,4.9999)
        a=s.astype(int)
        colours=(ramp[a]+(ramp[a+1]-ramp[a])*(s-a)[:,None]).astype('uint8')
        for (x,y,z),color in zip(xyz,colours):
            k=(x-u)*scale;l=(t-y)*scale
            draw.ellipse((k-rad,l-rad,k+rad,l+rad),tuple(color)+(224,))
        self.grid(img,u,v,r,t,scale,step).save(plot/(out+'.png'))

ice=Site(*frame((470.237,-1441.686),(483.007,-1441.628)),88.707)
lcbo=Site(*frame((483.007,-1441.628),(496.025,-1441.609)),88.615)
ocad=Site(complex(689.449,-1127.796),axis(-.011012,.99993939),94.2418)
drug=Site(*frame((512.907,-1441.704),(548.659,-1441.555)),88.5764)
settlement=Site(*frame((601.45,-1223.999),(624.711,-1223.731)),92.9774)
form=Site(*frame((673.969,-1289.023),(695.117,-1288.937)),92.735)
manor=Site(*frame((547.99,-1440.533),(579.353,-1439.896)),89.0932)
if __name__=='__main__':
    drug.cloud(2953,4)
    manor.cloud(2912,4)
    for site,name,x0,y0,x1,y1,l,h,scale in [(drug,'drug',-3,-3,38,34,7.7,19.2,27),(manor,'manor',-35,-3,36,60,2.7,24.65,18)]:
        site.ortho('j1682025-2025',name,x0,y0,x1,y1,scale,2)
        site.scatter(site.select(x0,y0,x1,y1,.65,35),name+'-lidar',x0,y0,x1,y1,l,h,scale,2,1.63)
    drug.scatter(drug.select(-1.5,-1.5,37,5.,0,24,False),'drug-s',-1,0,37,19,-.62,3.9,32,1,1.57,axes=(0,2,1))
    drug.scatter(drug.select(-2,-1,4,32,0,23,False),'drug-w',-1,0,32,19,-.62,3.9,32,1,1.57,axes=(1,2,0))
    manor.scatter(manor.select(-1,-1,33,4,0,15,False),'manor-s',-1,0,33,16,-.92,3.9,32,1,1.6,axes=(0,2,1))
    manor.scatter(manor.select(26,-2,35,53,0,27,False),'manor-e',-2,0,53,27,26,33,24,1,1.6,axes=(1,2,0))
    ice.ortho('queen278-2025','ice',-1,-2,14,38,29,1)
    ice.cloud(128,4.5)
    ice.scatter(ice.select(-1,-1,14,37,.1,18),'ice-laser',-1,-1,14,37,13.08,14.44,29,1,1.713)
    ice.scatter(ice.select(-.5,-.6,13.5,2,.11,17,False),'ice-elevation',-.5,0,13.5,16,-.42,1.55,62,1,2.16,axes=(0,2,1))
    lcbo.ortho('queen278-2025','lcbo',-1,-2,14,38,29,1)
    lcbo.cloud(127)
    lcbo.scatter(lcbo.select(-1,-1,14,37,.5,16),'lcbo-laser',-1,-1,14,37,6.26,9.38,29,1,1.713)
    ocad.ortho('ocad100-2025','ocad100',48,0,104,40,19,2)

