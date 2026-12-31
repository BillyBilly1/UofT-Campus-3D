"""Survey the five west College mouths against the actual TTC track bed."""
import math, json
import shapely as g
from shapely import Polygon, LineString, box

def prepare(A,roads,masks,seams):
    # Frame of the original track survey. Finish west of the whole
    # Brunswick mouth rather than cutting its west edge in half.
    loc={i:p for p,i,_ in roads}
    center=(96.,-381.28)
    west=-195.
    slope=-3.05/283.3
    yend=center[1]+(west-center[0])*slope
    bed=LineString([center,(west,yend)]).buffer(10.1,cap_style=2)
    area=LineString([center,(west,yend)]).buffer(14.22,cap_style=2)
    # Normal sections of Major, Robert, Brunswick and two service lanes.
    # The northern portion of each approach remains in the city survey.
    for i,l,r,b,t in [(22891,-86,-74,-370.4,-363.12),
                       (23445,-190.41,-180.21,-369.1,-359.47),
                       (43126,62,70,-372,-366),
                       (43601,80.1,88,-394,-390.7)]:
        shape=A.clean(loc[i].intersection(box(l,b,r,t)).difference(bed))
        masks.append(shape)
        seams.append(dict(name='College W, curved return',ids=[i],area=round(shape.area,3)))
    # EOR 43601 stops 0.04 to 0.4 m south of the independently surveyed
    # track bed. Extend both measured tangents only as far as the kerb.
    masks.append(A.clean(Polygon([(82.5966,-392.1909),(81.7333,-391.2891),
        (81.412,-390.95),(87.408,-390.95),(87.0111,-391.6298),(86.4725,-392.6746)]).difference(bed)))
    # Both sides of the rendered mouth and its receiving kerbs use
    # exactly the same normal. Export cut stones after clipping.
    return A.clean(bed),A.clean(area)

def tie(A,bed,area,road):
    walk=A.clean(area.difference(A.union([bed,road])))
    lips=[]
    # The short transverse ends are map cuts, not physical curbs.
    for part in g.get_parts(bed.boundary):
        for a,b in zip(part.coords,list(part.coords)[1:]):
            if math.dist(a,b)<100:continue
            for seg in g.get_parts(LineString([a,b]).intersection(walk.buffer(.0002,quad_segs=1))):
                if seg.length>.01:lips.append([list(seg.coords[0]),list(seg.coords[-1])])
    assert len(lips)>=7,len(lips)
    # Surveyed lamp standards by object ID. Keep overhead wire spans
    # between the two sides of the same section. The foot survey and
    # the track survey differ by up to 1.22 m. Project only the bases
    # lacking 345 mm of curb clearance back into the nearest footway.
    from shapely.ops import nearest_points
    ids=[(128392,128346),(128344,128345),(128338,128340),
        (128336,128339),(128335,128331),(128326,128325),
        (128322,128323),(128317,128318),(128309,128314),(128098,128104)]
    observed={k:p.centroid for p,k,kind in A.layers('poles') if 'Street Light' in kind}
    safe=walk.buffer(-.345,join_style=2)
    def fit(k):
        q=observed[k]
        p=nearest_points(safe,q)[0]
        assert q.distance(p)<1.8,(k,q,p)
        return [k,round(p.x,4),round(p.y,4),round(q.distance(p),4)]
    standards=[[fit(a),fit(b)] for a,b in ids]
    data=dict(walk=[A.rings(s) for s in A.parts(walk)],lips=lips,standards=standards)
    dst=A.root/'src/world/campus/streets/college-west-survey.js'
    dst.write_text('// tools/roads/import.py. City of Toronto Edge of Road and Poles.\n'
       '// Contains information licensed under the Open Government Licence – Toronto.\n'
       'export const westCollege='+json.dumps(data,separators=(',',':'))+';\n')
    print('College western returns',len(lips),len(data['walk']),round(walk.area,2))
