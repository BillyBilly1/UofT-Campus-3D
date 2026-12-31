"""College 506 in the Campus datum, just east of the hospital shortcut.

Reconcile the City centre tracks with the two existing cross sections.
In each special work make a single casting with flangeways cut *through*
the crossing rails. Adding an independent second rail on top shimmers.
The contact lines have separate paths above the special work.

Input coordinates and references from source archives, never game imagery.
"""
from terrain import *
from scipy.interpolate import PchipInterpolator
from shapely.geometry import LineString,Point,box
from shapely.ops import substring
import math

west=659.
east=1451.76
y0=-400.665
y1=-401.56304
fixed=[(3969,3352,4619,3336),(3968,3351,4627,4618,3341,4664)]
municipal={row['t']['OBJECTID']:row['p'] for row in surveydata('topo-railway')}
osm=surveydata('osm-tracks')
def smooth(v):
    v=min(1,max(0,v))
    return v*v*(3-2*v)
def axis(side):
    xy=[(x,y) for k in fixed[side] for x,y in municipal[k]]
    # Duplicate stations between adjoining survey objects differ by a mm.
    keep=[]
    for p in sorted(xy):
        if keep and p[0]-keep[-1][0]<.016:continue
        keep.append(p)
    interp=PchipInterpolator(*zip(*keep))
    d=2*side-1
    def value(x):
        l=y0+1.65*d
        r=y1+1.612*d+(x-east)*-.008
        a=smooth((x-west)/17)
        b=smooth((east-x)/31.7)
        return (1-a)*l+(1-b)*r+a*b*float(interp(x))
    xx=sorted(set([p[0] for p in keep if west<p[0]<east]+[west,west+.53,west+1.17,1353.,1376.,1432.6,east-.68,east]))
    pts=[]
    for a,b in zip(xx,xx[1:]):
        for x in np.linspace(a,b,ceil((b-a)/2.93),endpoint=False):
            if pts and x-pts[-1][0]<.08:continue
            pts.append((float(x),value(x)))
    pts.append((east,value(east)))
    return LineString(pts)
def turnout(key,main):
    meta,raw=osm['w'+str(key)]
    assert meta['railway']=='tram' and meta['electrified']=='contact_line'
    p=LineString(raw).intersection(box(600,-434.52,1400,-380))
    pts=np.asarray(p.coords)
    if pts[0,1]<pts[-1,1]:pts=pts[::-1].copy()
    # Carry through the observed first curvature and branch alignment.
    # The terminal points lie on the actual rather than rounded flangeway.
    start=Point(pts[0])
    d=main.project(start)
    delta=np.array(main.interpolate(d).coords[0])-pts[0]
    assert np.linalg.norm(delta)<.75,(key,delta)
    along=np.r_[0,np.linalg.norm(np.diff(pts,axis=0),axis=1).cumsum()]
    for j,a in enumerate(along):pts[j]+=delta*smooth(1-a/11)
    # Force a tangent on both special works, never the diagonal chord from
    # the end of the survey polyline to the adjacent straight.
    dir=1 if pts[1,0]>pts[0,0] else -1
    if along[1]>1.5:
        pts=np.insert(pts,1,np.array(main.interpolate(d+.659*dir).coords[0]),axis=0)
    along=np.r_[0,np.linalg.norm(np.diff(pts,axis=0),axis=1).cumsum()]
    interp=PchipInterpolator(along,pts)
    out=[]
    for a,b in zip(along,along[1:]):
        for s in np.linspace(a,b,ceil((b-a)/.85),endpoint=False):
            out.append(tuple(interp(s)))
    return LineString(out+[tuple(pts[-1])])
def paths():
    long=[axis(0),axis(1)]
    branches=[]
    for i,key in enumerate([681159851,681159852,9454845,695649273,681159849,681159850,695649261,695649262]):
        g=turnout(key,long[int(i>=4)])
        if i>=4:
            end=Point(g.coords[-1])
            lead=min(branches[:4],key=lambda q:q.distance(end))
            dx=np.array(lead.interpolate(lead.project(end)).coords[0])-np.array(end.coords[0])
            assert np.linalg.norm(dx)<.2
            g=LineString([np.array(q)+dx*smooth(1-end.distance(Point(q))/4) for q in g.coords])
        branches.append(g)
    return long+branches
def adjusted(points):
    # Exact east-west terminals at a common, vertical section regardless
    # of track offset. Stop at the splice on both approach branches too.
    if points.bounds[0]<660:
        a,b=points.coords[0],points.coords[-1]
        points=LineString([(west-1,a[1]),*points.coords,(east+1,b[1]-.008)])
    elif min(p[1] for p in points.coords)<-434.51:
        a,b=points.coords[-2:]
        points=LineString([*points.coords,(b[0]+(a[0]-b[0])/(b[1]-a[1]),b[1]-1)])
    return points
def weld(lines):
    # Rubber joint, cast bed, wheel-flange slot, polished running table and
    # guard edge. Single physical boundaries over all ten routes.
    domain=box(west,-434.52,east,-380)
    railsets=[[] for _ in range(5)]
    for g0 in lines:
        g=adjusted(g0).simplify(.00044,preserve_topology=False)
        for s in [-1,1]:
            rail=g.offset_curve(s*.7475,join_style='mitre')
            assert rail.geom_type=='LineString'
            for bags,(d,w) in zip(railsets,[(0,.127),(0,.100),(-.050,.023),(.017,.035),(-.084,.009)]):
                if not d: lane=rail
                else:lane=rail.offset_curve(d*s,join_style='mitre')
                bags.append(lane.buffer(w,cap_style='flat',join_style='mitre'))
    def metal(p):return geo.set_precision(p,.00025)
    seal,bed,groove,lip,rim=[metal(geo.union_all(q).intersection(domain)) for q in railsets]
    lip=metal(lip.difference(groove))
    rim=metal(rim.difference(groove.union(lip)))
    field=bed.difference(groove.union(lip).union(rim))
    mats=[seal.difference(bed),field,groove,lip,rim]
    # Split every change in grade. A single long triangle would otherwise
    # cut through the high part of the crown near both approach roads.
    xs=[west]+sorted(set([x for x in range(672,1447,17)]+[667,1353,1376,1432.6]))+[east]
    res=[]
    for j,k in enumerate(mats):
        for a,b in zip(xs,xs[1:]):
            yy=[-434.52,-413.,-379.] if a<715 and b>668 or a<1356.6 and b>1312 else [-434.52,-379.]
            for u,t in zip(yy,yy[1:]):
                for f in flat(k.intersection(box(a,u,b,t))):
                    if f.area<.000001:continue
                    f=orient(f,1)
                    coords=[list(g.coords)[:-1] for g in [f.exterior,*f.interiors]]
                    res.append([j,coords])
    print('Rail castings',len(res),'area',round(sum(p.area for p in mats),3),'excess',round(sum(p.area for p in mats)-seal.area,4))
    return res

# Pole attachment selections. A few primary poles share two spans. Small
# roadside service posts are not assumed to carry contact conductors.
pairs=[
  (129360,129359),(129362,129365),(129368,129369),(129371,129373),(129372,129374),(129561,129562),
  (129563,129564),(129565,129566),(129567,135534),(129575,135542),(135543,135545),
  (135552,135553),(135559,135558),(135608,135611),(135615,135612),(135617,135616),
  (135622,135623),(135626,135629),(135627,135631),(135632,135633),
  (138254,135639),(138255,138256),(138259,138258),(138260,138266),(138263,138268),
  (138287,138290),(138293,138296),(138298,138320),(138301,138323),(138302,138324)]
def anchors():
    pole={r['t']['OBJECTID']:r for r in surveydata('topo-poles')}
    def end(i):
        r=pole[i]
        kind=r['t']['SUBTYPE_DESC']
        return [i,*r['p'],int('Street Light' in kind)+2*int('Traffic Signal' in kind)]
    selected=[]
    for i,j in pairs:
        a,b=end(i),end(j)
        assert 13.4<b[2]-a[2]<22 and abs(b[1]-a[1])<12,(a,b)
        selected.append([a,b])
    return selected
def rounded(p):
    return [[round(float(x),4),round(float(y),4)] for x,y in p.coords]
def main():
    rails=paths()
    profiles=weld(rails)
    from college_paint import collect
    collect(rails)
    data=[rounded(p) for p in rails]
    supports=anchors()
    write_source(spine/'college-railbed.js','castings',profiles,True)
    write_source(spine/'college-lines.js','routes',data,True)
    write_source(spine/'college-masts.js','supports',supports)
    print('Contact routes',len(rails),sum(len(v) for v in data),round(sum(p.length for p in rails),2),'span pairs',len(supports))
    table(qa/'college-survey.csv','source,line,length,west or mouth,east or return',
      [['City of Toronto / rail survey' if j<2 else 'OpenStreetMap / tram',str(fixed[j]) if j<2 else 'w'+str([681159851,681159852,9454845,695649273,681159849,681159850,695649261,695649262][j-2]),round(p.length,2),str(data[j][0]),str(data[j][-1])] for j,p in enumerate(rails)])
if __name__=='__main__': main()

