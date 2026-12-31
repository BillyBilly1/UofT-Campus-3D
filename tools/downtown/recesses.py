"""Recess geometry against the surveyed interior, in the wall's own frame.

Some Toronto multipatches reverse only a single storey or a row of
spandrels, and some inside a covered passage have no back room. A sign for
the entire volume cannot distinguish those cases. Read oriented intervals
from the plan, without building a convex hull over the courtyards.

Input is the source survey, prior to packet compilation. An optional
argument selects an isolated copy of the same set of parcel sources.
"""
from pathlib import Path
from math import hypot
import sys, json, csv, re
import numpy as np
import shapely as sh
from shapely import box,Polygon
from shapely.affinity import affine_transform
from collections import Counter

def local_section(p,x,y,a,b):
    w=hypot(a-x,b-y)
    u=(a-x)/w;v=(b-y)/w
    # Clip the section locally first. A window cannot look through an
    # adjoining party wall into a deeper part of the same building.
    region=box(min(x,a)-4.74,min(y,b)-4.74,max(x,a)+4.74,max(y,b)+4.74)
    body=sh.clip_by_rect(p,*region.bounds)
    if body.is_empty:return w,[]
    g=affine_transform(body,[u,v,-v,u,-x*u-y*v,x*v-y*u])
    lines=[]
    for poly in sh.get_parts(g):
        if poly.geom_type!='Polygon':continue
        for ring in [poly.exterior,*poly.interiors]:
            pts=list(ring.coords)
            for (l,d),(r,e) in zip(pts,pts[1:]):
                if r<l:l,r,d,e=r,l,e,d
                if r-l<1e-8 or l>=w or r<=0:continue
                lines.append((l,r,d,e))
    return w,lines

def profiles(w,lines):
    # Include each entrance return, courtyard corner and interruption at
    # the original plane. Between two events the depth is linear.
    stops={0.,w}
    for l,r,d,e in lines:
        if l>0:stops.add(l)
        if r<w:stops.add(r)
        if abs(e-d)<1e-9:continue
        for h in (-4.32,-.043,.043,4.32):
            u=l+(r-l)*(h-d)/(e-d)
            if max(0,l)<u<min(r,w):stops.add(u)
    cuts=sorted(stops)
    front=[];reverse=[]
    for l,r in zip(cuts,cuts[1:]):
        if r-l<1e-7:continue
        mid=(l+r)*.5
        def depth(line,t):
            a,b,c,d=line
            return c+(d-c)*((t-a)/(b-a))
        walls=sorted((row for row in lines if row[0]<mid<row[1]),key=lambda row:depth(row,mid))
        if len(walls)%2:raise ValueError(('unbalanced section',l,r,walls))
        fw=[0.,0.];bw=[0.,0.]
        for a,b in zip(walls[::2],walls[1::2]):
            lo=depth(a,mid);hi=depth(b,mid)
            if lo<.043 and hi>.043:
                fw=[max(0.,min(4.32,depth(b,x)-.015)) for x in (l,r)]
            if hi>-.043 and lo<-.043:
                bw=[max(0.,min(4.32,-depth(a,x)-.015)) for x in (l,r)]
        front.append([l,r,*fw])
        reverse.append([w-r,w-l,bw[1],bw[0]])
    return front,reverse[::-1]

def effective(profile):
    # The first two decimetres are decisive on an external wall. The
    # deeper score distinguishes a glazed recess from a narrow reveal.
    return sum((r-l)*(min(.2,(d+e)*.5)*6+min(1,(d+e)*.5)*.62+min(3,(d+e)*.5)*.11)
               for l,r,d,e in profile)

def simplify(profile):
    result=[]
    for l,r,d,e in profile:
        a,b,h,t=[round(z,5) for z in (l,r,d,e)]
        if b-a<.00001:continue
        if result:
            p,q,u,v=result[-1]
            z=u+(t-u)*(q-p)/(b-p)
            if abs(q-a)<.00002 and max(abs(v-z),abs(h-z))<.00022:
                result[-1]=[p,b,u,t];continue
        result.append([a,b,h,t])
    return result

def measure(plan,row):
    j,x,y,a,b,z,t=row[:7]
    w,lines=local_section(plan,x,y,a,b)
    direct,inverse=profiles(w,lines)
    f=effective(direct);r=effective(inverse)
    # Do not invert a wall based on a few millimetres at a mitred end.
    backwards=r>f+max(.014,.07*w)
    profile=simplify(inverse if backwards else direct)
    if not profile:profile=[[0,round(w,5),0,0]]
    limited=any(min(d,e)<4.23 for l,r,d,e in profile)
    return int(backwards),profile if limited else [],f,r

def extract(blocks):
    plans={}
    for line in (blocks/'plans.js').read_text().splitlines():
        if not line.startswith('  ['):continue
        key,items=json.loads(line.strip().rstrip(','))
        p=sh.union_all([sh.make_valid(Polygon(r[0],r[1:])) for r in items])
        assert p.is_valid,key
        plans[key]=p
    items=[]
    text=(blocks/'envelopes.js').read_text().splitlines()
    for k,row in enumerate(text):
        if not row.startswith('  ['):continue
        i=int(row.strip()[1:].split(',')[0])
        if i in {2499,2503,2502,2649,267}:continue
        if i not in plans:raise ValueError(('site lacks a ground plan',i))
        s=text[k+1].strip()
        assert s.startswith('JSON.parse(') and s.endswith('),'),(i,s[:65])
        walls=json.loads(json.loads(s[11:-2]))
        items.append((i,walls))
    return plans,items

def run(blocks,review,write=False):
    plans,data=extract(blocks)
    review.mkdir(parents=True,exist_ok=True)
    assert len(data)>15
    records=[];cut=[];byid={}
    for i,walls in data:
        for j,item in enumerate(walls):
            key,x,y,a,b,z,t=item[:7]
            w=hypot(a-x,b-y)
            if w<.164 or t<=.082 or z>=2.61 or t-z<.119:continue
            rev,profile,f,r=measure(plans[i],item)
            if not rev and not profile:continue
            limit=lambda depth:sum(b-a for a,b,d,e in profile if max(d,e)<depth)
            records.append([i,j,key,z,t,round(w,4),rev,round(f,4),round(r,4),round(limit(.12),4),round(limit(.9),4),len(profile)])
            byid.setdefault(i,[]).append([j,key,rev,profile])
    with (review/'facing.csv').open('w') as f:
        w=csv.writer(f)
        w.writerow('id face mp lo hi width reverse in out screen shallow changes'.split())
        w.writerows(records)
    print('registered',len(records),'inverse',sum(r[6] for r in records),'sites',len(data),'limited',sum(bool(r[-1]) for r in records))
    print('narrow',dict(Counter(r[0] for r in records if r[9]>.16)))
    out=blocks/'recesses.js' if write else review/'recesses.js'
    with out.open('w') as f:
        f.write('// Contains information licensed under the Open Government Licence – Toronto.\n')
        f.write('// Ground-floor returns, resolved against plans.js by tools/downtown/recesses.py.\n')
        f.write('// Per site and wall index, store source face, direction and rear depth intervals.\n')
        f.write('export const recesses=new Map([\n')
        for i,rows in byid.items():
            f.write('  ['+str(i)+',new Map([\n')
            for n,j,rev,profile in rows:
                f.write('    ['+str(n)+','+json.dumps([j,rev,profile],separators=(',',':'))+'],\n')
            f.write('  ])],\n')
        f.write(']);\n')
    print('depth profiles',out.stat().st_size)
if __name__=='__main__':
    root=Path(__file__).resolve().parents[2]
    path=Path(sys.argv[1]).resolve() if len(sys.argv)>1 and not sys.argv[1].startswith('--') else root
    run(path/'src/world/campus/downtown/blocks',root/'qa/downtown/recesses',write='--write' in sys.argv)

