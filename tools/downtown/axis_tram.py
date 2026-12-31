"""Measured rail and kerb stations on the two University cross-streets.

Export existing.mjs, then tracks.py before this step. The outer edges stay
on the inherited street profile. A section carries *both* kerbs, both
backs, and the local divider measured between the two civil track axes.
Interpolate the road edge only through unsurveyed crossing throats.
"""
from terrain import *
from shapely.ops import unary_union
from collections import defaultdict
import numpy as np
sim=root/'src/simulation/campus/downtown'

# Through-arm EOR polygons. The intervening, larger intersection polygons
# include return radii and legs which are built separately by axis/joins.
corridors=[
 ('DUNDAS ST W',-984.31,[56233,56274,56270,55847,55850],['3346','3345']),
 ('QUEEN ST W',-1447.34,[40539,40512,40506,40425,40423],['3914','3354'])]
def series(p):
    a=np.array(p)[:,:2]
    return lambda x:np.interp(x,a[:,0],a[:,1])
def tracks_at(ids):
    t={k:p for k,q,p in surveydata('tracks')}
    return [series(t[i]+(t['4258' if i=='3914' else '4276'][1:] if i in ['3914','3354'] else [])) for i in ids]

def section(name,y,oids,ids):
    legacy=next(q for q in surveydata('legacy-streets') if q['source']=='axis' and q['name']==name)
    # Raw centre only. Do not feed the narrowed sidewalk into a later run.
    middle=series(legacy['p'])
    lo,hi=[legacy['p'][i][0] for i in [0,-1]]
    old=legacy['p'][0][2]+3.24
    a,b=tracks_at(ids)
    def centre(x):return (a(x)+b(x))*.5
    keep=[]
    for sign in [-1,1]:
        pts=[]
        for r in surveydata('topo-edge-of-road'):
            if r['t']['OBJECTID'] not in oids:continue
            seg=sorted([x,sign*(v-centre(x))] for x,v in r['p'][0][:-1]
                    if lo<x<hi and sign*(v-centre(x))>3)
            pts.extend(seg)
        arr=sorted(pts)
        # The three crossing mouths contain no longitudinal kerb. Carry
        # the end widths into the intersection, not across the side street.
        keep.append(series(arr))
    def record(x):
        c=centre(x);s=middle(x)
        l=c-keep[0](x);h=c+keep[1](x)
        # Keep a usable back at the south return of the S curve. Fit
        # the first and last stations to the two outside streets.
        l=max(l,s-old+1.18)
        return [x,l,h,s-old,s+old,c]
    xs=set(np.arange(lo,hi,.25).tolist()+[hi])
    for r in surveydata('topo-edge-of-road'):
        if r['t']['OBJECTID'] in oids:xs.update(x for x,_ in r['p'][0] if lo<x<hi)
    for k,q,p in surveydata('tracks'):
        if k in ids:xs.update(x for x,*_ in p if lo<x<hi)
    vals=np.array([record(x) for x in sorted(xs)])
    # Simplify the 5 ordinates together. Lighting and grade use the exact
    # same section as the paving. Avoid needle triangles at almost coincident
    # survey marks by removing points within 9 cm of a retained point.
    def thin(i,j):
        if j-i<=1:return [i]
        block=vals[i+1:j]
        ts=(block[:,0]-vals[i,0])/(vals[j,0]-vals[i,0])
        err=np.abs(block-(vals[i]+ts[:,None]*(vals[j]-vals[i]))).max(axis=1)
        n=np.argmax(err)
        if err[n]<.012:return [i]
        k=i+1+n
        return thin(i,k)+thin(k,j)
    out=[]
    for i in thin(0,len(vals)-1):
        if hi-vals[i,0]<.09 or out and vals[i,0]-out[-1][0]<.09:continue
        out.append(vals[i])
    out.append(vals[-1])
    out=np.array(out)
    delta=max(np.max(np.abs(np.interp(vals[:,0],out[:,0],out[:,i])-vals[:,i])) for i in range(1,6))
    print(name,len(out),'sections; max reduction',round(delta,4),'clear',round(min(out[:,1]-out[:,3]),3),round(min(out[:,4]-out[:,2]),3))
    assert delta<.025
    return [y,np.round(out,5).tolist()]

def run():
    sections=[section(*a)for a in corridors]
    write_source(sim/'track-returns.js','tramStreets',sections)
    save(survey/'axis-returns.json',sections)
    line=tracks_at(['3914'])[0]
    x=940.24;d=30.186
    slope=(line(x)-line(x-d))/d
    with (sim/'track-returns.js').open('a') as f:
        f.write('// Nose and trailing truck sit on the measured Queen 501 alignment.\n')
        f.write('export const queenCar={x:940.24,y:%.6f,slope:%.9f};\n'%(line(x),slope))
if __name__=='__main__':run()
