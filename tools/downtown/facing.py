"""Find exposed spans of a surveyed wall between setback levels.

The original assembly remains available as Z sections for troubleshooting.
This routine resolves shared party planes before cutting real window holes.
"""
from multipatch import *

def edges(faces,z):
    q=[ln for low,high,p in faces if low<=z<high for ln in section(p,z)]
    g,unclosed,total=floor_rooms(q,grid=.001)
    if g.is_empty or g.area<.1:return None
    if unclosed>1 and unclosed>.024*total:
        alt,u2,t=floor_rooms(q,grid=.005)
        if u2<unclosed and alt.area>.9*g.area:g=alt
    geo.prepare(g)
    return g
def overlap_runs(items):
    # Some extrusions run right through the adjoining podium. A span entirely
    # inside solid space is retained only in the research source. Equal planes
    # belonging to two adjacent source parts get one continuous finish.
    pending=defaultdict(list)
    for u in items:
        j,x,y,a,b,z,t=u[:7]
        d=complex(a-x,b-y);d/=abs(d)
        p=complex(x,y)
        n=(p*d.conjugate()).imag
        k=(round(d.real,4),round(d.imag,4),round(n,2))
        o=(p*d.conjugate()).real
        l=round(o,4);r=round(o+hypot(x-a,y-b),4)
        area=(t-z)*(r-l)
        pending[k].append((area,[j,x,y,a,b,z,t],l,r))
    fixed=[]
    for key,rows in pending.items():
        if len(rows)==1:
            fixed.append(rows[0][1]);continue
        supply=[]
        for area,rec,l,r in sorted(rows,key=lambda t:-t[0]):
            j,x,y,a,b,z,t=rec
            pieces=[(l,r,z,t)]
            for L,R,H,T in supply:
                if L>r-.002 or R<l+.002 or H>t-.002 or T<z+.002:continue
                after=[]
                for A,B,C,D in pieces:
                    if L>=B or R<=A or H>=D or T<=C:after.append((A,B,C,D));continue
                    after.extend((u,v,h,k) for u,v,h,k in (
                        (A,L,C,D),(R,B,C,D),(max(A,L),min(B,R),C,H),(max(A,L),min(B,R),T,D))
                        if v-u>.003 and k-h>.003)
                pieces=after
                if not pieces:break
            for A,B,C,D in pieces:
                if r-l<.0002:continue
                at=lambda o:[round(k+(m-k)*(o-l)/(r-l),4) for k,m in ((x,a),(y,b))]
                fixed.append([j,*at(A),*at(B),C,D])
            supply.append((l,r,z,t))
    return sorted(fixed)
def resolve(i,faces,walls):
    # When the survey explicitly records individual spandrels, louvres and
    # strips (less than 8 cm), keep the true section, including its returns.
    if i in (2503,2444,2638,2676,2471,2424,2907,2691,2886,255,264,2448):
        return walls
    levels=Counter();sections=[]
    for j,rs in faces:
        lo,hi=min(p[2] for p in rs[0]),max(p[2] for p in rs[0])
        if hi-lo>.006:sections.append((lo,hi,rs))
        if lo==hi:levels[lo]+=abs(normal(rs[0])[2])
    if not sections:return walls
    levels=[(h+.179,a) for h,a in levels.items() if a>.56 and h>.13]
    levels=[round(h,3) for h,a in sorted(levels,key=lambda p:-p[1])[:58]]
    levels=sorted(set([.179,max(h for l,h,r in sections)+.179,*levels]))
    layers={}
    for a,b in zip(levels,levels[1:]):
        if b-a>.052:
            layers[a,b]=edges(sections,(a+b)*.5-.179)
    strips=[]
    for j,x,y,u,v,z,t in walls:
        w=hypot(x-u,y-v)
        if w<.135 or t-z<.26:
            strips.append([j,x,y,u,v,z,t]);continue
        dx=(u-x)/w;dy=(v-y)/w
        visible=[]
        for (l,h),g in layers.items():
            if l>=t-.01 or h<=z+.01:continue
            a,b=max(z,l if l>.18 else z),min(t,h)
            if b-a<.012:continue
            if g is None or (z>=l+.016 and t<h-.015):
                visible.append([0,w,a,b,1]);continue
            # Intersect the whole span with both offset planes. Running a
            # single centre sample loses the corner of a tower behind a podium.
            step=.027
            sign=1
            n=max(3,math.ceil(w/.65))
            loc=np.linspace(.05,w-.05,n)
            xx=x+dx*loc;yy=y+dy*loc
            ab=geo.contains_xy(g,xx-dy*step,yy+dx*step)
            cd=geo.contains_xy(g,xx+dy*step,yy-dx*step)
            state=np.where(ab&cd,0,np.where(cd,-1,1))
            runs=[0.]
            modes=[int(state[0])]
            for k0 in np.nonzero(state[1:]!=state[:-1])[0]:
                r,s=loc[k0],loc[k0+1]
                for _ in range(9):
                    m=(r+s)*.5
                    xx=x+dx*m;yy=y+dy*m
                    e=geo.contains_xy(g,xx-dy*step,yy+dx*step)
                    d=geo.contains_xy(g,xx+dy*step,yy-dx*step)
                    if (0 if d and e else -1 if d else 1)==state[k0]:r=m
                    else:s=m
                runs.append(round((r+s)*.5,3));modes.append(int(state[k0+1]))
            for l0,r0,k0 in zip(runs,runs[1:]+[w],modes):
                if k0 and r0-l0>.017:visible.append([l0,r0,a,b,k0])
        if not visible:
            if any(g is not None for (a,b),g in layers.items() if z-.01<=(a+b)/2<t+.01):continue
            strips.append([j,x,y,u,v,z,t]);continue
        prev={}
        for a,b,l,h,sgn in visible:
            key=(round(a,2),round(b,2),sgn)
            if key in prev and abs(prev[key][6]-l)<.061:
                prev[key][6]=h
                continue
            A,B=(a,b) if sgn==1 else (b,a)
            q=[j,round(x+dx*A,4),round(y+dy*A,4),round(x+dx*B,4),round(y+dy*B,4),l,h]
            strips.append(q);prev[key]=q
    return overlap_runs(strips)
