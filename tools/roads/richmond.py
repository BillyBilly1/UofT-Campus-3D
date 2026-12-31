"""South side of Richmond at University. Never bridge the two distinct
carriageways with a single broad strip. Toronto Edge of Road 56665,
55515 and 55516 and the 2025 orthophoto, in the Campus metre grid.
"""
import json,math
import shapely as g
from shapely.geometry import LineString,Point,box,Polygon
from shapely.geometry.polygon import orient

ids=(56665,55515,55516)
end=-1642.80
edge=-1540
west=939
east=1002

def build(A,roads):
    city=A.union(q for q,i,t in roads if i in ids)
    frame=box(west,end,east,edge)
    # Preserve the east and west Richmond stations, including the
    # 0.5 and 0.6 per cent slopes of the old surveyed centreline.
    def throat(x):
        return -1535.52-5.51+(x-970.09)*(.005 if x<970.09 else .006)
    sw=LineString([(west+2,edge-5),(west+2,edge)])
    se=LineString([(east-2,edge-5),(east-2,edge)])
    def lip(x,probe):
        u,v=probe.intersection(city).bounds[:2]
        return Polygon([(x,throat(x)),(u,v),(u,edge),(x,edge)])
    bed=A.union([city.intersection(box(west+2,end,east-2,edge)),lip(west,sw),lip(east,se)])
    point=Point(970.371,-1544.202)
    refuge=next(p for p in A.parts(frame.difference(bed)) if p.contains(point))
    assert refuge.area>180 and refuge.bounds[0]>960 and refuge.bounds[2]<998,refuge.bounds
    standards=[[970.371,-1544.202],[967.371,-1549.103],[974.601,-1549.08]]
    for p in standards:
        assert refuge.buffer(-.19).contains(Point(p)),p
    # Cut both outside walks to the kerb return. The old side road
    # walk meets this 3.24 m width on the outer normals.
    outer=A.clean(bed.buffer(3.24,join_style=2,mitre_limit=1.5).intersection(frame)
                  .difference(A.union([bed,refuge])))
    def row(y):
        line=LineString([(west,y),(east,y)])
        blocks=[q for q in g.get_parts(line.intersection(bed))if q.length>.02]
        if len(blocks)!=2:raise AssertionError((y,[q.bounds for q in blocks]))
        return [(q.bounds[0],q.bounds[2]) for q in blocks]
    # The signal heads stand on the original unplanted crown. Use
    # individual planted beds farther south, with a clear access gap.
    plot=A.union([refuge.buffer(-.92,join_style=2).intersection(box(955,b,1000,t))
                  for b,t in [(-1554.91,-1550.43),(-1561.72,-1556.88),
                              (-1589.84,-1563.77),(-1614.18,-1591.89)]])
    refugeWalk=A.clean(refuge.difference(plot))
    white=[]
    def stripe(a,b,w):
        white.append(LineString([a,b]).buffer(w/2,cap_style=2))
    # True ladder is interrupted by the refuge. No white rectangles
    # across the walk or on the traffic signal anchor plates.
    for x,n in [(949.72,15),(976.69,14)]:
        for i in range(n):
            u=x+i*1.098
            stripe((u,-1543.78),(u+.04,-1547.96),.533)
    stripe((976.32,-1549.38),(992.48,-1549.29),.428)
    # Broken stripes follow the actual bend in both decks. Fractional
    # offsets leave the surveyed outer-lane taper and its hatched nose.
    routes=[[],[]]
    def at(y,i,u):
        a,b=row(y)[i]
        return (a+u*(b-a),y)
    for k in range(49):
        y=-1548.33+(end+.01+1548.33)*k/48
        for i,(a,b) in enumerate(row(y)):
            routes[i].append([round((a+b)*.5,4),round(y,4),round((b-a)*.5,4)])
    for side in (0,1):
        for f in (.238,.486,.739):
            y=-1551.35 if side else -1549.63
            while y>end+4:
                stripe(at(y,side,f),at(y-3.08,side,f),.133)
                y-=8.93
    for i in (0,1):
        x=0.047 if not i else .959
        for k in range(47):
            y=-1551.4-k*1.94
            if y-1.94>end:stripe(at(y,i,x),at(y-1.94,i,x),.119)
    ink=A.clean(A.union(white).intersection(bed))
    # Crosswise joints for the pavers stop at the planted perimeter.
    mortar=A.clean(A.union([box(952,-1549-i*1.806,999,-1548.979-i*1.806)
                             for i in range(52)]).intersection(refugeWalk))
    curb=A.clean(outer.intersection(bed.buffer(.242,join_style=2)))
    inner=A.clean(refugeWalk.intersection(bed.buffer(.225,join_style=2)))
    layers=[('asphalt',bed.difference(ink)),('paint',ink),('walk',outer.difference(curb)),
            ('curb',curb),('island',refugeWalk.difference(A.union([inner,mortar]))),
            ('band',inner.difference(mortar)),('mortar',mortar),('soil',plot)]
    graph=g.union_all([q.boundary for k,q in layers]+
        [LineString([(west,y),(east,y)])for y in (-1543,-1550,-1569,-1590,-1619)]+
        [LineString([(x,-1543),(x,edge)]) for x in (950.1,990.3)],grid_size=.0001)
    parts=g.get_parts(g.polygonize(g.get_parts(graph)))
    samples=g.point_on_surface(parts)
    shapes=[]
    used=set()
    for kind,geom in layers:
        g.prepare(geom)
        for i in g.contains(geom,samples).nonzero()[0]:
            if i in used:continue
            used.add(i)
            if parts[i].area>.000001:shapes.append([kind,A.rings(parts[i])])
    lips=[]
    for kind,q in [('walk',outer),('island',refuge)]:
        for line in g.get_parts(q.boundary.intersection(bed.boundary)):
            if line.geom_type!='LineString':continue
            for a,b in zip(line.coords,list(line.coords)[1:]):
                if math.dist(a,b)>.001:lips.append([kind,list(a),list(b)])
    trees=[]
    for y in [-1559.21,-1566.11,-1574.21,-1584.23,-1596.41,-1604.33]:
        axis=LineString([(west,y),(east,y)])
        stripe=plot.intersection(axis)
        if stripe.length>=1.7:trees.append([round(stripe.centroid.x,4),y])
    data=dict(eor=ids,limits=list(frame.bounds),routes=routes,standards=standards,
              trees=trees,layers=shapes,lips=lips,bedArea=round(bed.area,5),islandArea=round(refuge.area,5))
    output=A.root/'src/simulation/campus/richmond-survey.js'
    output.write_text('// Generated by tools/roads/import.py and richmond.py. City of Toronto Edge of Road.\n'
        '// Contains information licensed under the Open Government Licence – Toronto.\n'
        +'export const richmond = {\n'+''.join('  '+k+': '+json.dumps(v,separators=(',',':'))+',\n'for k,v in data.items())+'};\n')
    print('University south',data['bedArea'],'m², island',data['islandArea'],'m²,',len(lips),'kerb segments')
