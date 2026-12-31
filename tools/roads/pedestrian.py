"""Remove legacy round buffers at transitions in the mixed UTSG survey.

The survey has already been polygonised. Adjacent finishes inherit the
*negative* of a cap, and the thin verge and the vertical edges are separate
records. A change to just the visible outer ring would leave an open joint.
"""
import math, gzip, json
from collections import Counter
import numpy as np
import shapely as geo
from shapely import Polygon, LineString, Point, STRtree

WALKS=(6,7,8,9,10,11,13)
# Partial curve controls. These are not 180 degree end stops. Retain the
# branching throat, the planted corner or the asymmetric kerb return.
CONTROLS=[
    (699.65,-10.33,'Hart House / King’s College Circle fork, OSM 1236717381 + 1236717389'),
    (530.26,287.27,'Robarts T, OSM 34081706 + 241962843 + 1561891588'),
    (1025.23,361.24,'Victoria service entrance, 2025 City ortho and OSM 7685260 + 204322856'),
]
def find(A,source):
    # Fit by phase as well as radius, including truncated first/last
    # chords where parcel boundaries already intersected a generation.
    rot=np.exp(1j*math.pi/6)
    for layer in WALKS:
        polys=source[layer]['polygons']
        full={(i,j,k) for i,j,k,*_ in A.ends(polys)}
        for i,poly in enumerate(polys):
            for j,q in enumerate(poly):
                count=len(q)
                if count<4:continue
                z=np.array([complex(x,y)for x,y in q])
                v=np.roll(z,-1)-z
                good=(np.abs(v)>.226)&(np.abs(v)<6.8)&(np.abs(np.roll(v,-1)-rot*v)<.0245)
                for k in np.flatnonzero(good&~np.roll(good,1)).tolist():
                    n=2
                    while n<count and good[(k+n-1)%count]:n+=1
                    t=rot**np.arange(n+1)
                    arc=z[(k+np.arange(n+1))%count]
                    R,c=np.linalg.lstsq(np.c_[t,np.ones(n+1)],arc,rcond=None)[0]
                    if max(abs(arc-c-R*t))>.024:continue
                    def partial(at,f):
                        b=v[at%count]/(R*(rot-1)*rot**f)
                        return .025<b.real<1.10 and abs(b.imag)*abs(R)<.042
                    left=partial(k-1,-1)
                    right=partial(k+n,n)
                    if n==5 and left and (i,j,(k-1)%count) in full:
                        k=(k-1)%count
                        n=6
                        left=False
                    if n==2 and not (left and right):continue
                    line=[q[m%count]for m in range(k-int(left),k+n+1+int(right))]
                    yield dict(layer=layer,polygon=i,ring=j,index=k,chords=n,
                        x=round(c.real.item(),5),y=round(c.imag.item(),5),r=round(float(abs(R)),5)),line

def recut(A,source,clear,road,walk,patches):
    # Never change a tread, the actual steps generator or a centre-line.
    # Only the buffer *beyond* the flight's terminal cross section can move.
    steps=[LineString([(x,y),(u,v)])for x,y,u,v,w in A.read('steps')]
    flights=STRtree(steps)
    ways=[]
    with gzip.open(A.root/'assets/Campus/walks.json.gz')as f:
        for key,t,p in json.load(f)['features']:
            if t.get('highway')and len(p)>1:
                ways.append((LineString([v[:2] for v in p]),key))
    refs=STRtree([p for p,_ in ways])
    layers=(*WALKS,5)
    raw={i:A.union(Polygon(q[0],q[1:])for q in source[i]['polygons']) for i in layers}
    raw[12]=road
    existing=A.union(raw[i]for i in WALKS)
    occupied=A.union([existing,road,walk,clear])
    # Split material transitions using the finish sharing the actual arc,
    # not the nearest finish to a centroid or a whole parcel's bounding box.
    boundaries={i:s.boundary.buffer(.012,quad_segs=1)for i,s in raw.items()}
    for shape in boundaries.values():geo.prepare(shape)
    lost={i:[] for i in raw}
    gain={i:[] for i in raw}
    changes=[]
    rows=[]
    for row,line in find(A,source):
        i,x,y,n=[row[k]for k in ('layer','x','y','chords')]
        p=Point(x,y)
        row['ways']=sorted({ways[k][1]for k in refs.query(p,predicate='dwithin',distance=.067)})
        rows.append(row)
        stair=i==6
        if stair:
            k=int(flights.nearest(p))
            assert p.distance(steps[k].boundary)<.004,(row,k)
            row['flight']=k
        if i==13 and row['polygon']==227 and p.distance(Point(527.6,-263.87))<.016:
            # The residual five-point tip of a spur beyond the opposite
            # edge of the Galbraith pavement. The path itself ends at that edge.
            row['action']='trim-overrun'
            g=A.clean(Polygon(source[i]['polygons'][227][0]))
            lost[i].append(g)
            changes.append(g)
            continue
        evidence=next((reason for a,b,reason in CONTROLS if math.hypot(a-x,b-y)<.022),None)
        if evidence or n<4:
            row.update(action='retain-corner',evidence=evidence or 'partial tangent, at most 90 degrees')
            continue
        assert n<=6,(row,'closed circle or island requires a survey')
        arc=LineString(line)
        a,b=np.array(line[0]),np.array(line[-1])
        mid=(a+b)/2
        v=(b-a)/np.linalg.norm(b-a)
        d=np.array([v[1],-v[0]])
        length=max(np.dot(t-mid,d) for t in line[1:-1])
        assert length>.05
        # The two endpoints may have been clipped separately. Use their
        # own chord so that the finish remains joined on both sides.
        shares=sorted(((arc.intersection(g).length/arc.length,k)for k,g in boundaries.items()
                       if k not in (i,5) and g.intersects(arc)),reverse=True)
        share,dest=shares[0] if shares else (0,None)
        if share<.34:dest=None
        if dest==12 and i!=6 and share<.5:dest=None
        # A flat transverse joint at a change of material. For a landing
        # keep the outer edge further out than for a simple pathway.
        reach=min(.13,length*.16) if dest else length*(.84 if stair else .49)
        if dest==12 and stair:reach=.52*length
        if math.hypot(x-529.29,y-339.06)<.022:
            # City 2025 ortho, diagonal transition line through the
            # approach to Robarts. Match the two ends on the inside.
            reach=.289
            row['evidence']='City 2025 ortho, OSM 241962843 to 1162920871'
        if math.hypot(x-1010.31,y-413.25)<.022:
            # The two asphalt arms remain joined. End the paving stones
            # along the skew of the throat, keeping the outer kerb intact.
            reach=.33
            row['evidence']='Victoria Y, OSM 7685260 + 27765871 + 1396670868'
        row.update(action=('joint' if dest else 'landing' if stair else 'threshold'),to=dest)
        # A short splay on either side of a broad, straight nose. Maintain
        # the full tread width across the top or bottom landing.
        cap=A.clean(Polygon(line))
        shoulder=.13 if dest else .11 if stair else .19
        lip=[a+reach*d*.66,a+reach*d+shoulder*reach*v,
             b+reach*d-shoulder*reach*v,b+reach*d*.66]
        front=A.clean(Polygon([a,*lip,b]))
        local=cap.difference(front).intersection(raw[i])
        if local.is_empty:continue
        lost[i].append(local)
        if dest:
            gain[dest].append(local)
        else:
            # Without a neighbour the paved landing may square out onto
            # its old verge. No other pavement or driveway may be crossed.
            extra=front.difference(cap).difference(occupied)
            if not extra.is_empty:gain[i].append(extra)
        changes.append(cap.union(front))
    changed=A.union(changes)
    # Retire vertical lines on BOTH sides of an internal joint. The
    # outside edge of the resulting union is the only place to put a kerb.
    trim=geo.buffer(changed,.159,quad_segs=2,join_style=2,mitre_limit=1.35)
    road=A.union([road,A.union(gain[12]).difference(clear)])
    taken=A.union([road,clear,walk])
    accepted=[]
    for i in WALKS:
        s=A.union([raw[i].difference(A.union(lost[i])),*gain[i]])
        s=A.clean(s.difference(taken))
        patches.append([i,-1,[A.rings(p)for p in A.parts(s)]])
        accepted.append(s)
        taken=A.union([taken,s])
    final=A.union([walk,*accepted])
    # Preserve the 11 cm stone band on outer edges that had one. Do not
    # add a contrasting border to an internal surface transition.
    edgezone=trim.intersection(raw[5].buffer(1.7,quad_segs=1))
    border=geo.buffer(final,.11,join_style=2,mitre_limit=1.58)
    kerb=A.union([raw[5].difference(trim),border.intersection(edgezone)]).difference(taken)
    patches.append([5,-1,[A.rings(p)for p in A.parts(A.clean(kerb))]])
    edges=[]
    edgeclip=trim.difference(clear.buffer(.012))
    for area in A.parts(final):
        if not area.intersects(trim):continue
        for line in A.rings(area):
            path=LineString([*line,line[0]])
            for seg in geo.get_parts(path.intersection(edgeclip)):
                if seg.length<.004:continue
                edges.extend([[*b,*a]for a,b in zip(seg.coords,list(seg.coords)[1:]) if math.dist(a,b)>.004])
    print('Walk treatments',dict(Counter(a['action'] for a in rows)),'new edges',len(edges),
        'walk',round(final.area,4),'asphalt joints',round(A.union(gain[12]).area,4))
    return road,trim,edges,rows
