"""Grade breaks beyond the last market road cross sections, Campus metres."""
from geodesy import LineString
# Axis (0 runs east, 1 runs north), beginning and end stations,
# corresponding lateral coordinates, half width, run-out and side fall.
# Use exact end stations from existing.mjs. The returns meet a 105 mm
# higher datum in 5.5 m. A transverse shoulder fades into the side courts.
profiles=[
    [0,280,370.17,-966.51,-966.51,10.14,5.5,2.86], # Dundas
    [0,280,419.17,-1450.567,-1450.567,11.41,5.5,2.59], # Queen
    [0,280,323,-601.02,-601.02,6.83,5.5,3.17], # Cecil
    [0,280,548.529,-740.501,-740.501,5.91,5.5,2.55], # Baldwin
    [0,280,589.209,-852.89,-852.89,5.87,5.5,2.13], # D'Arcy
    [1,-921.099,-704.001,500.34,497.321,8.57,5.5,2.14], # Beverley
    [0,280,314.481,-1092.12,-1092.12,5.493,5.5,1.51], # Grange
    [0,280,398.17,-1202.989,-1202.989,5.64,5.5,2.06], # Sullivan
    [0,280,396.08,-1303.15,-1303.15,5.42,5.5,1.58], # Phoebe
    [0,280,412.4,-1544.29,-1544.29,8.15,5.5,2.1], # Richmond
]

def hinges():
    # Projected quads between these lines are planar even on the sloping
    # shoulders. At a corner the end station and the two diagonal rays
    # keep a street triangle from spanning both slopes at once.
    from geodesy import Polygon
    slopes=[]
    for i,(axis,a,b,l,r,w,run,fall) in enumerate(profiles):
        def p(t,u):return (u,t) if axis else (t,u)
        def sides(face):
            # The shoulder can be oblique when the centreline slews.
            x,y,z=face[0];u,v,f=face[1];q,s,h=face[2]
            d=(u-x)*(s-y)-(q-x)*(v-y)
            dx=((f-z)*(s-y)-(h-z)*(v-y))/d
            dy=((u-x)*(h-z)-(q-x)*(f-z))/d
            slopes.append((Polygon([a[:2] for a in face]),i,dx,dy,z-dx*x-dy*y))
        for side in (-1,1):
            sides([(*p(a,l+side*w),0),(*p(b,r+side*w),0),
                   (*p(b,r+side*(w+fall)),1),(*p(a,l+side*(w+fall)),1)])
            for half in (w,w+fall):
                yield LineString([p(a,l+side*half),p(b,r+side*half)])
        for t,c,d in ((a,l,-run),(b,r,run)):
            sides([(*p(t,c-w),0),(*p(t,c+w),0),
                   (*p(t+d,c+w+fall),1),(*p(t+d,c-w-fall),1)])
            for s in (-1,1):
                sides([(*p(t,c+s*w),0),(*p(t,c+s*(w+fall)),1),
                       (*p(t+d,c+s*(w+fall)),1)])
            yield LineString([p(t,c-w-fall),p(t,c+w+fall)])
            yield LineString([p(t+d,c-w-fall),p(t+d,c+w+fall)])
            for side in (-1,1):
                yield LineString([p(t,c+side*w),p(t+d,c+side*(w+fall))])
                yield LineString([p(t,c+side*(w+fall)),p(t+d,c+side*(w+fall))])

    yield from ridges(slopes)

def apron_folds(ramps):
    """Plane breaks, including the ridge where two pavement ramps meet.

    For each return the ground is the minimum of four linear slopes and
    a level dropped tray. The union of two adjacent returns takes the
    lower surface. A ridge at the intersection of the two active planes
    must also become a cut, even when no previous vertex lies on it.
    """
    from geodesy import Polygon
    slopes=[]
    for i,(x,y,u,v,*drive) in enumerate(ramps):
        w=2.35 if drive else 1.86
        def facet(r,c,a,b):
            # s follows the survey normal, t runs along the kerb.
            # h = c + a*s + b*t, s=u*(X-x)+v*(Y-y), t=u*(Y-y)-v*(X-x)
            d=u*u+v*v
            shape=Polygon([(x+(s*u-t*v)/d,y+(s*v+t*u)/d) for s,t in r])
            X=a*u-b*v
            Y=a*v+b*u
            slopes.append((shape,i,X,Y,c-X*x-Y*y))
        l,r=-w+.72,w-.72
        facet([(-.49,l),(.21,l),(.21,r),(-.49,r)],1,0,0)
        facet([(-1.1,-w),(-.49,l),(-.49,r),(-1.1,w)],1.1/.61,1/.61,0)
        facet([(.21,l),(1.82,-w),(1.82,w),(.21,r)],1.82/1.61,-1/1.61,0)
        for sign in (-1,1):
            a=sign*w;b=sign*r
            facet([(-1.1,a),(1.82,a),(.21,b),(-.49,b)],w/.72,0,-sign/.72)
    for p,*_ in slopes:yield p.boundary
    yield from ridges(slopes)

def ridges(slopes):
    import shapely as sh
    tree=sh.STRtree([p for p,*rest in slopes])
    for j,(p,owner,a,b,c) in enumerate(slopes):
        for k in tree.query(p,predicate='intersects'):
            if k<=j:continue
            q,other,u,v,t=slopes[k]
            if owner==other:continue
            dx=a-u;dy=b-v;ds=c-t;norm=dx*dx+dy*dy
            if norm<1e-12:continue
            meet=p.intersection(q)
            if meet.area<.000009:continue
            x,y=meet.centroid.coords[0]
            f=(dx*x+dy*y+ds)/norm
            x-=f*dx;y-=f*dy
            d=8/norm**.5
            line=LineString([(x-d*dy,y+d*dx),(x+d*dy,y-d*dx)])
            crease=line.intersection(meet)
            if crease.length>.002:yield crease
