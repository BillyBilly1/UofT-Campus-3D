"""Join the municipal rail centre lines to detailed, existing rail profiles.
Official polylines are centre tracks, NOT the individual grooved rails.
"""
from terrain import *
from scipy.interpolate import PchipInterpolator
from shapely.ops import linemerge
from math import sin,cos,pi
from shapely import LineString

def horizontal(k,a,b,s,phase,axis):
    line=LineString(rail[k])
    if line.coords[0][0]>line.coords[-1][0]:line=geo.reverse(line)
    q=np.array(line.coords)
    measured={x:y for x,y in q}
    xs=np.array(sorted(measured))
    ys=np.array([measured[x] for x in xs])
    if not (xs[0]-5<a[0] and b[0]<xs[-1]+12):raise ValueError((k,a,b,xs[[0,-1]]))
    # Smooth the small registration difference inside each tie-in zone,
    # keeping tangency and rail gauge fixed at the existing first joint.
    x0,y0,z0,h0=a;x1,y1,z1,h1=b
    def blend(t):
        t=max(0,min(1,t));return (t*t)*(3-2*t)
    def point(x):
        p=blend((x-x0)/38)
        q=blend((x1-x)/37)
        y=np.interp(x,xs,ys)
        y=(y*p+(y0+(x-x0)*s[0])*(1-p))*q+(y1+(x-x1)*s[1])*(1-q)
        z=.128
        if x0<450:z=.021+.107*min(1,(x-x0)/5.5)
        z=z+(z0-z)*(1-blend((x-x0)/4.5)) if x0>450 else z
        z=z+(z1-z)*(1-blend((x1-x)/5.4))
        h=5.849+(h0-5.849)*(1-p)+(h1-5.849)*(1-q)
        # The higher University crossing is a continuous overlay from
        # approach to approach. Keep the higher rail head and messenger
        # elevation on this stretch, including both connecting curves.
        near=blend((x-axis[0]+6)/6)*blend((axis[1]+6-x)/6)
        z+=(.137-z)*near
        h+=(5.86-h)*near
        return [round(x,4),round(y,4),round(z,5),round(h,4)]
    # 0.5m at the transition to a low market bed. The midline is otherwise
    # sampled at each cadastral change in direction and every 3.5m.
    xs0=np.r_[np.linspace(x0,x1,ceil((x1-x0)/3.5)+1),xs[(xs>x0)&(xs<x1)],x0+.21,x1-.21]
    xs0=np.r_[xs0,axis[0],axis[1],axis[0]-6,axis[1]+6]
    if x0<450:xs0=np.r_[xs0,np.arange(x0+.5,x0+5.51,.5)]
    res=[]
    for x in sorted(set(xs0)):
        if x1-.09<x<x1 or res and x-res[-1][0]<.06 and x<x1:continue
        res.append(point(x))
    return [str(k),phase,res]

def transition(key,shift):
    # Anchor turnouts to the two continuous lines. OSM resolves which
    # branches run through the undercroft; the survey resolves the bed.
    t,p=osm['w'+str(key)]
    l=LineString(p)
    if min(a[1] for a in p)< -1600 or max(a[1] for a in p)>-422:
        cropped=l.intersection(box(600,-1533,1447,-434.52))
        if cropped.is_empty:return
        l=max(lines(cropped),key=lambda a:a.length)
    pos=np.array(l.coords)
    pos=np.array([q for i,q in enumerate(pos) if i==0 or np.linalg.norm(q-pos[i-1])>.02])
    if len(pos)<2:return
    distances=np.r_[0,np.linalg.norm(np.diff(pos,axis=0),axis=1).cumsum()]
    # Preserve every measured control point. Subdivide the curved cast
    # turnouts with a shape-preserving cubic through the survey tangents.
    at=PchipInterpolator(distances,pos)
    track=[]
    for j in range(len(pos)-1):
        a,b=distances[j:j+2]
        for s in np.linspace(a,b,ceil((b-a)/(1.03 if b-a<8 else 3.5)),endpoint=False):
            track.append(at(s))
    track.append(pos[-1])
    rows=[]
    for x,y in track:
        x,y,z,h=shift(x,y)
        rows.append([round(float(x),4),round(float(y),4),z,h])
    return ['w'+str(key),'siding',rows]
def ramp(v):
    f=min(1,max(0,v))
    return f*f*(3-2*f)
def mccaul(x,y):
    w=ramp((27-abs(y+968.1))/16)
    # The tight curve through the Village by the Grange courtyard remains
    # separated from the tower footprint; no overhead support in the drive.
    if y< -1330:
        a=ramp((23-abs(y+1450))/14)
        y=y-.06*a
    elif 678<x<735 and y>-1045:
        # Reconcile the two legacy section heights at the crossing.
        y+=(-1.59+.55*ramp((x-684)/28))*w
    z=round(.1296+.009*w,5)
    return x,y,z,5.828
def bay(x,y):
    a=ramp((35-abs(y+990))/25)
    return x,y-1.98*a,round(.1295+.003*a,5),5.819
def york(x,y):
    a=ramp((30-abs(y+1447))/19)
    return x,y-.45*a,round(.129+.0093*a,5),5.81
def tie_end(t,base,atbegin):
    a=t[2]
    if not atbegin:a.reverse()
    p=Point(a[0][:2])
    u=LineString([v[:2] for v in base[2]])
    v=u.interpolate(u.project(p))
    if p.distance(v)>.001 and p.distance(v)<4.8:
        for j,q in enumerate(a):
            k=ramp(1-p.distance(Point(q[:2]))/14)
            if not k:break
            q[0]=round(q[0]+(v.x-p.x)*k,4)
            q[1]=round(q[1]+(v.y-p.y)*k,4)
    if not atbegin:a.reverse()
def main():
    global rail,osm
    rail={q['t']['OBJECTID']:q['p'] for q in surveydata('topo-railway')}
    osm=surveydata('osm-tracks')
    fixed=[]
    for role,name,left,origin in [('Dundas','DUNDAS ST W',[3346,3345],(370.17,-966.51,1.54,-1.54,5.76)),('Queen','QUEEN ST W',[3914,3354],(419.17,-1450.567,1.51,-1.54,5.74))]:
        axis=next(row for row in surveydata('legacy-streets') if row['source']=='axis' and row['name']==name)
        near=next(row for row in surveydata('legacy-streets') if row['source']=='arm' and row['name'].upper()==name)
        lo,hi=axis['p'][0],axis['p'][-1]; end=near.get('tip',near['p'])[0]
        x0,y0,d1,d0,h=origin
        # Join the original survey lines all the way through University
        # Avenue. Keeping an artificial, symmetric centre section here
        # displaced the stops and left two sets of rails at the splice.
        ids=([3346,3970,3338,4380],[3345,3974,3337,4379]) if role=='Dundas' else (
            [3914,3290,4291,4189,4256,4253,4300,4301,4254,4258],[3354,4284,4275,4276])
        for sign,k,f,keys in zip([-1,1],left,[d0,d1],ids):
            points=sorted(p for oid in keys for p in rail[oid])
            # Unify duplicate tile-boundary stations (<70 mm).
            rail[k]=[v for i,v in enumerate(points) if not i or v[0]-points[i-1][0]>.075]
            track=horizontal(k,(x0,y0+f,.021,h),
                (end[0],end[1]+sign*1.612,.127,5.798),
                (0,.004) if role=='Dundas' else (.123/23,.011),
                role,(lo[0],hi[0]))
            if role=='Queen':
                # Carry the existing 501 through York. The west pair of
                # switching curves, not the east arm cutoff, ends live wire.
                p=track[2]
                stop=1114.52
                i=next(i for i,q in enumerate(p) if q[0]>stop)
                a,b=p[i-1],p[i]
                mid=[round(v+(u-v)*(stop-a[0])/(b[0]-a[0]),5) for u,v in zip(b,a)]
                track[2]=p[:i]+[mid]
                fixed.append([str(keys[-1]),'closed',[mid]+p[i:]])
            fixed.append(track)
    mc=[transition(i,mccaul) for i in [681159851,681159852,1168164850,1167869910,681284223,1167869911,9423201,681170699,681171002,681172043,681172056,681172191,681284219,681284222,681284224,681284225]]
    ba=[transition(i,bay) for i in [9454845,695649273,695649214,695649215]]
    yo=[transition(i,york) for i in [1304160850,672184851,1285732569,1332747751]]
    # Every approach meets a surveyed running line. Tie both ends of
    # each turnout before casting its flanges.
    routes=[*fixed,*mc,*ba,*yo]
    for t in [*mc[7:],*ba,*yo[:2]]:
        for start in [True,False]:
            x,y=t[2][0 if start else -1][:2]
            if min(abs(y+1448.5),abs(y+967.65),abs(y+990.55))>4.4:continue
            near=min([r for r in routes if r[1]!='siding'],key=lambda r:LineString([p[:2] for p in r[2]]).distance(Point(x,y)))
            tie_end(t,near,start)
    rails=routes
    save(survey/'tracks.json',rails)
    write_source(spine/'rails.js','tracks',rails,True)
    print('rail runs',len(rails),'length',round(sum(LineString([q[:2] for q in f[2]]).length for f in rails),2))
if __name__=='__main__':main()
