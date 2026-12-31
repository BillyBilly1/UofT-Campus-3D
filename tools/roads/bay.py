"""Build the Bay double junction in the same pass as the Yonge returns.
All coordinates are metres in the Campus frame. EOR is authoritative in
the junctions. Match the four outer arms at the existing survey stations.
"""
import json,subprocess
import shapely as g
from shapely.geometry import Polygon, box, LineString, Point
from pathlib import Path
from bay_detail import adjoining, south_marks

def reconcile(A, city, blocks):
    clean, union = A.clean, A.union
    def edge(i,axis,at):
        line=LineString([(at,-450),(at,480)]) if axis==0 else LineString([(1200,at),(1450,at)])
        q=city[i].intersection(line)
        assert q.length>1 and q.geom_type=='LineString',(i,at,q)
        return q.bounds[(1-axis)::2]
    def ties(seq,axis=0):
        def point(x,y):
            return (x,y) if not axis else (y,x)
        return Polygon([point(x,a) for x,a,b in seq]+[point(x,b) for x,a,b in seq[::-1]])
    # West arm normals match the hospital entrance and Surrey Place.
    # At the south and north tie the measured offset gradually tapers
    # into the existing 506 and Wellesley approaches.
    # The 506 owns the through track bed and its crossings. Cut at
    # the two skew College section edges, including the small change
    # in tangent at x=1327, then follow the actual 800 Bay radius.
    corner=Polygon([(1321,-391.57923077),(1327,-392.41),(1353,-393.03),
                    (1353,-382.61),(1321,-382.61)])
    college=union([city[7378],city[18406]]).intersection(corner)
    assert college.distance(Point(1350.643,-392.569))>.36
    N=-11
    northEnd=union([city[i]for i in (18415,7427,18488,7645,18487)]).intersection(box(1320,-197,1368,N))
    west=union([
        city[7423],city[18947],city[18948],
        city[18482].intersection(box(1310,-222,1330,-202)),
        city[18409].intersection(box(1312,-326,1323,-306)),
        college,union([city[7378],city[18406]]).intersection(box(1320,-382.61,1354,-328)),
        northEnd,
        city[18411].intersection(box(1364,-218,1368,-204)),
        city[18410].intersection(box(1364,-322,1368,-306)),
        ties([(1288.42,-220.71,-210.07),(1294.7,-219.77,-209.16),
              (1302,-218.34,-207.47),(1310,*edge(18482,0,1310))]),
        ties([(1299.64,-320.52,-310.515),(1312,*edge(18409,0,1312))]),

    ])
    assert len(list(A.parts(west)))==1,west.geom_type
    # Enforce the two existing west normals and both east tie-ins. At an
    # inter-block cut the walk continues along the street, never across it.
    boundary=union([box(1288.42,-239,1368,-195),box(1299.64,-328,1368,-286),
                    box(1325.47,-382.61,1364.64,N),box(1333,-125,1368,-92)])
    ground=union([corner,box(1353,-388.91,1364.64,-382.61),boundary.intersection(west.buffer(3.36,join_style=2,mitre_limit=1.4)),
                  box(1325.47,-382.61,1364.64,-191),
                  box(1325.47,-191,1361.76,-113.569),
                  box(1325.47,-113.569,1360.452,N),
                  box(1355.46,-119,1368,-97.36),
                  # Meet the stockyard's surveyed south edge across the
                  # full frontage including the short west landing.
                  Polygon([(1288.42,-226.03),(1329,-220.85),(1329,-205.016),(1288.42,-205.016)]),
                  box(1299.64,-324.52,1333,-305.276)])
    # The recessed private apron stays distinct from the public walk.
    drive=box(1297.4,-305.94,1303.62,-226.27)
    private,stock,channels=adjoining(A)
    stock=clean(stock.difference(union([west,private])))
    joints=clean(stock.intersection(channels))
    walk=clean(ground.difference(union([west,private,stock,drive,blocks.buffer(.04,join_style=2)])))
    finished=union([west,walk,drive,stock])
    yard=clean(union([box(1297.44,-309.91,1336.16,-222.47),
                       box(1359.23,-306.04,1395.85,-221.96)]).difference(finished))
    # The low asphalt on the three through arms and higher Yonge returns
    # follow linear crossfalls between these exact plan stations.
    breaks=[1299.64,1316,1354.6,1359.5,1368]
    markings=json.loads(subprocess.check_output(['node','--input-type=module','-e',
        "import {crossingBars} from './src/simulation/campus/bay-markings.js';console.log(JSON.stringify(crossingBars()))"],cwd=A.root))
    extra,amber=south_marks(A)
    ink=clean(union([extra]+[box(*a) for a in markings]).intersection(west))
    amber=clean(amber.intersection(west).difference(ink))
    road=clean(west.difference(union([ink,amber])))
    # Subtract ink before triangulation. Round both sides at the very
    # same node. Independently clipping long triangles after packing
    # created minute alternating seams on the northbound lane edge.
    # Never interpolate an apron across a grade change. Clip every
    # finish, including the kerb faces, at exactly the same stations.
    levels=[-420,-391.5,-387.51,-386.61,-382.61,-205.016,-199.947,-191,-141.465,-140.148,0]
    def cuts():
        for x,u in zip([1200]+breaks,breaks+[1410]):
            for y,v in zip(levels,levels[1:]):
                yield box(x,y,u,v)
    layers=[]
    for kind,shape in [('road',road),('ink',ink),('amber',amber),('walk',walk),
                       ('stock',stock.difference(joints)),('joint',joints),('apron',yard),('drive',drive)]:
        for window in cuts():
            for p in A.parts(clean(shape.intersection(window))):
                if p.area>.0005:layers.append([kind,A.rings(p)])
    # 800 Bay. Retain the private threshold inside the west street
    # edge, dropping the old slab that covered the pedestrian bars
    # at both College and Grenville. The outer saw cut, drain grates,
    # hitching rings and lights use these same edge-of-road stations.
    old=Polygon([(1283,-325.45),(1283,-319.93),(1329.43,-319.93),(1331.8,-321.43),
        (1332.58,-325.82),(1332.30,-384.94),(1330.26,-387.46),(1326.56,-388.24),
        (1286.13,-388.24),(1286.22,-382.99),(1288.5,-382.98),(1291,-326)])
    bank=clean(old.difference(finished))
    for p in A.parts(bank):layers.append(['bank',A.rings(p)])
    assert bank.intersection(west).area<.0001
    stations=sorted(set([-381.12,-357.73,-332.17,-375.36,-334.48,-376.2,-351.6,-341.44,-338.61,-332.56]+
                        [round(-324.48-i*2.45,2)for i in range(1,24)]))
    frontage=[]
    for y in stations:
        x=LineString([(1321,y),(1340,y)]).intersection(west).bounds[0]
        assert 1326<x<1330 and walk.covers(Point(x-.84,y)),(x,y)
        frontage.append([y,round(x,4)])
    # Continuous mitred kerb top at the road side of the sidewalk.
    # Width and footway ownership are physically clipped at the tie-ins.
    contact=west.boundary.intersection(union([walk,stock]).buffer(.001,join_style=2)).difference(
        LineString([(1368,-360),(1368,-174)]).buffer(.0002,cap_style=2))
    def segments(line):
        for l in g.get_parts(line):
            if l.geom_type!='LineString':continue
            for a,b in zip(l.coords,list(l.coords)[1:]):
                if Point(a).distance(Point(b))<.004:continue
                if abs(a[0]-b[0])<.001 and any(abs(a[0]-v)<.001 for v in (1299.64,1288.42,1368)):continue
                if abs(a[1]-b[1])<.001 and any(abs(a[1]-v)<.001 for v in (-382.61,N)):continue
                yield [list(a),list(b)]
    lips=[]
    for window in cuts():
        lips.extend(segments(contact.intersection(window)))
    # Light posts are on the walk, beyond the fillet tangent, never
    # positioned relative to a synthetic rectangular junction centre.
    masts=[[1336.8,-220.34,-1],[1355.87,-201.73,1],
           [1327.02,-324.47,-1],[1357.14,-303.18,1]]
    foot=g.intersection(west.buffer(.82,join_style=2).boundary,walk.buffer(-.25))
    for i,(x,y,s) in enumerate(masts):
        from shapely.ops import nearest_points
        pole=nearest_points(Point(x,y),foot)[1]
        assert pole.distance(Point(x,y))<3 and west.distance(pole)>.78,(x,y,pole)
        masts[i]=[round(pole.x,4),round(pole.y,4),s]
    data=dict(sources=[7427,18487,18488,7645,7378,7423,18947,18948,18482,18409,18406,18415,18411,18410],
              layers=layers,kerbs=lips,signals=masts,bank=frontage,north=[round(q,4)for q in edge(7645,1,N)],
              mouths=[[i,1519.5,*[round(q,4)for q in edge(i,0,1519.5)]] for i in [18411,18410]]+
                     [[oid,x,*[round(q,4) for q in edge(oid,0,x)]] for oid,x in
                      ((18487,1475.755),(18578,1458.245),(7765,1470.495),(7792,1462.505))],
              squareMetres=round(west.area,4))
    from bay_upper import section,corridors
    upper=section(A,city,blocks)
    data['sources']+=upper['sources']
    data['squareMetres']=round(west.area+upper['bed'].area,4)
    data['layers']+=upper['layers']
    data['kerbs']+=upper['kerbs']
    data['district']=corridors()
    out=A.root/'src/simulation/campus/bay-survey.js'
    out.write_text('// Generated by tools/roads/returns.py with bay.py. City of Toronto Edge of Road.\n'
        '// Contains information licensed under the Open Government Licence – Toronto.\n'
        +'export const baySurvey = {\n'+''.join('  '+k+': '+json.dumps(v,separators=(',',':'))+',\n' for k,v in data.items())+'};\n')
    print('Bay tie-ins',len(layers),'plates',len(lips),'kerb faces',round(west.area,1),'m²')
    return west,upper['shell']
