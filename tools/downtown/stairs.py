"""Independent wall sections above the public steps.

The old ground-level slice also includes the risers, which are safe to
climb. Build a second set of collision envelopes from the *indexed* triangles
of these buildings, excluding the risers at the walker's current altitude.
No collision is inferred from the rectangle used to select a flight.
"""
import numpy as np
import shapely as sh
from thresholds import load,packed,emit,dest
import sys,json

# tight survey crop around each set of public steps, plus a margin.
landings=[
 ('A1296',919,-564,926,-557,.905),('A1296',922,-595,930,-587,1.106),
 ('A1301',920,-677,929,-636,.694),('A1305',922,-751,926,-747,1.172),
 ('A1337',934,-1342,938,-1331,.927),('A1331',933,-1180,936,-1163,.64),
 ('A1332',933,-1212,939,-1197,1.36),('A1334',1015,-1237,1021,-1215,1.144),
 ('A1333',917,-1420,922,-1415,1.125),('A1341',1073,-1378,1091,-1374,1.17)
]

def clip(path,z,above):
    out=[]
    a=path[-1]
    ca=(a[2]>=z)==above
    for b in path:
        cb=(b[2]>=z)==above
        if ca!=cb:
            u=(z-a[2])/(b[2]-a[2])
            out.append([a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,z])
        if cb:out.append(b)
        a=b;ca=cb
    return out

def imprint(tr,z,t):
    active=tr[(tr[:,:,2].max(axis=1)>=z)&(tr[:,:,2].min(axis=1)<t)]
    # Triangles with zero projected area still have a nonzero horizontal
    # length. Keep them, since many are hand-built planar glass panes.
    segs=[]
    for face in active.tolist():
        q=clip(face,z,True)
        if q:q=clip(q,t,False)
        if len(q)>1:segs.append(np.array(q)[:,:2])
    if not segs:return sh.Polygon()
    p=sh.convex_hull(sh.multipoints(sh.points(np.concatenate(segs)),indices=np.repeat(np.arange(len(segs)),list(map(len,segs)))))
    return sh.union_all(sh.buffer(p,.035,quad_segs=2)).simplify(.0014).buffer(.204,quad_segs=9).simplify(.0016)
def run(stem):
    a,keys=load(stem)
    groups={k:i for i,(k,_) in enumerate(keys)}
    records=[]
    for k,l,b,r,t,top in landings:
        tr=a[a[:,9]==groups[k],:9].astype('f8').reshape(-1,3,3)
        tr=tr[(tr[:,:,0].min(axis=1)<r)&(tr[:,:,0].max(axis=1)>l)&(tr[:,:,1].min(axis=1)<t)&(tr[:,:,1].max(axis=1)>b)]
        assert len(tr)>0,k
        clipbox=sh.box(l,b,r,t)
        # A ten-centimetre band index is rounded down. Every band starts
        # above a single riser at the upper end but below the next two.
        bank={}
        for i in range(1,int(top*10)+1):
            floor=i/10
            poly=imprint(tr,floor+.291,floor+1.889).intersection(clipbox)
            if poly.is_empty:continue
            data=json.dumps(list(packed(emit(poly))),separators=(',',':'))
            bank.setdefault(data,[]).append(i)
        print(k,len(tr),len(bank),sum(map(len,bank)),flush=True)
        for data,bands in bank.items():records.append([bands,json.loads(data)])
    with (dest/'stair-sections.js').open('w') as f:
        f.write('// Body clearance on the civic and hospital landings. tools/downtown/stairs.py\nexport const stairWalls = [\n')
        for record in records:f.write(json.dumps(record,separators=(',',':'))+',\n')
        f.write('];\n')

if __name__=='__main__':run(sys.argv[1])

