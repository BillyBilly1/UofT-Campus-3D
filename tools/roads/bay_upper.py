"""Bay at Wellesley, St Basil, St Joseph, Irwin, Inkerman, St Mary,
Charles and the Bloor tie. City Edge of Road, physical sidewalk outlines,
local building survey and 2025 Toronto orthophoto. Coordinates are metres.
"""
from shapely.geometry import box, Polygon, LineString, Point
import shapely as g

# Common transfer stations. The same closed polygons are subtracted from
# the 2019 west survey, the east walk and the coarse Yonge backing strip.
def corridors():
    def straight(a,b,l,r):
        return [(l,a),(r,a),(r,b),(l,b)]
    def bend(a,b,l,r,u,t):
        return [(l,a),(r,a),(t,b),(u,b)]
    return [
        straight(-11,1.4,1325.47,1360.452),
        straight(-3.457,17.079,1315.79,1368),
        bend(17.079,74.5,1333.942,1359.46,1333.30,1358.61),
        [(1329.45,74.50),(1368,74.50),(1368,89.84),(1333.66,89.84),
         (1333.66,84.02),(1329.37,84.02),(1329.37,81.54)],
        straight(84.02,139.29,1333.66,1359.46),
        straight(139.29,152.58,1332.98,1368),
        straight(152.58,166.06,1299.83,1368),
        straight(166.06,173,1322.37,1368),
        bend(173,237.2,1322.37,1356.58,1322.37,1354.60),
        bend(237.2,277,1317.67,1357,1317.67,1357),
        straight(277,304,1317.67,1368),
        bend(304,355,1317.67,1353.72,1317.67,1351.13),
        straight(355,379,1310,1368),
        bend(379,436,1316.13,1350.64,1316.13,1349.84),
        straight(436,465,1316.13,1368),
        straight(445.29,464.19,1290,1316.13),
        bend(465,613.12,1318.16,1352.79,1318.16,1352.79),
    ]

def reserve(A):
    return A.union(Polygon(p) for p in corridors())

def section(A,city,blocks):
    union,clean=A.union,A.clean
    def vertical(i,x):
        q=city[i].intersection(LineString([(x,-11),(x,618)]))
        assert q.geom_type=='LineString' and q.length>1,(i,q)
        return q.bounds[1::2]
    def normal(rows):
        return Polygon([(x,a)for x,a,b in rows]+[(x,b)for x,a,b in reversed(rows)])
    def road(i,l,r):
        return city[i].intersection(box(l,-11,r,614))
    # At the three western interfaces the campus data is authoritative
    # up to the common cut. Do not continue its circular OSM end buffers.
    W,J,M,C=1315.79,1299.83,1310,1290
    y0=596.4
    curb=city[18821].intersection(LineString([(1300,y0),(1370,y0)])).bounds[::2]
    ids=[7645,18492,7659,18790,7667,8077,7665,18805,7784,18816,7803,18821]
    roads=[
        *(city[i].intersection(box(1300,-11,1368,y0)) for i in ids),
        Polygon([(curb[0],y0),(curb[1],y0),(1340.6,613.12),(1321.26,613.12)]),
        normal([(W,1.4,14.42),(1322,*vertical(18726,1322))]),road(18726,1322,1326),
        road(18578,1363,1368),
        # Existing ramp at 56 Wellesley. The last 5 m splay onto the
        # municipal Lane Edge. The underground slab keeps its original cut.
        Polygon([(1329.45,74.50),(1331.55,76.12),(1334.09,77.76),(1335.47,77.88),
                 (1335.24,84.03),(1331.17,83.02),(1329.37,81.54)]),
        # Private drop-off under the podium opposite St Basil. City EOR
        # omits the covered aisle. Match both visible kerbs at x=1368.
        normal([(1350.9,78.07,88.68),(1352.3,78.64,88.17),(1353.8,79.8,87.6),
                (1356.2,80.36,87.36),(1368,80.3018,87.3019)]),
        normal([(J,154.634,163.359),(1306,*vertical(18762,1306))]),road(18762,1306,1324),
        road(18787,1360,1368),
        road(18796,1356,1357),
        road(18797,1350,1368),
        road(18807,M,1317),road(18812,1353,1368),
        normal([(C,448.39,459.79),(1294.5,449.62,459.91),(1301.8,452.96,460.89),
                (1306,*vertical(18824,1306))]),road(18824,1306,1314),road(18815,1350,1368)]
    shell=reserve(A)
    full=union(roads)
    bed=clean(full.intersection(shell))
    assert len(list(A.parts(bed)))==1,[(q.area,q.bounds)for q in A.parts(bed)]
    # Keep the west court, planters, tower and the original Clover lawn.
    # A lowered garage has two distinct landings, never a large road fill.
    from bay_detail import adjoining
    import json,subprocess
    lawn=Polygon(json.loads(subprocess.check_output(['node','--input-type=module','-e',
        "import {cloverLawn} from './src/world/campus/buildings/park-east/clover-edge.js';"
        "console.log(JSON.stringify(cloverLawn));"],cwd=A.root)))
    private=union([adjoining(A)[0],lawn,blocks.buffer(.032,join_style=2),
        box(1294.8,-3.46,1333.94,-3.455),box(1300,14.42,1333.68,17.08)])
    walk=clean(shell.difference(union([bed,private])))
    # Break material along the physical walk limits. Rear concrete
    # forecourts remain a distinct finish without a hidden lower slab.
    selected={11980,11982,11986,11994,11993,12004,12501,12001,12404,12422}
    municipal=union(p.intersection(shell)for p,i,t in A.layers('physical-area-of-sidewalks')if i in selected)
    front=clean(walk.intersection(union([municipal,bed.buffer(1.28,join_style=2)])))
    rear=clean(walk.difference(front))
    # Add control joints perpendicular to the block face, stopping at
    # tree wells and outside intersecting roads. The kerb shares the exact
    # asphalt silhouette. The side-street handovers are open at each end.
    lines=[]
    for a,b,k in [(19,73,-.013),(89,138,-.012),(174,249,-.038),(278,287,-.037),
                  (299,350,-.038),(382,435,-.037),(472,611,-.0039)]:
        y=a
        while y<b:
            c=centre(y)
            for s in (-1,1):
                lines.append(LineString([(c+s*d,y-s*d*k)for d in (8.43,13.57)]).buffer(.0095,cap_style=2))
            y+=2.14
    joints=clean(union(lines).intersection(front))
    front=clean(front.difference(joints))
    white,gold=northern_marks(A)
    white=clean(white.intersection(bed))
    gold=clean(gold.intersection(bed).difference(white))
    asphalt=clean(bed.difference(union([white,gold])))
    # Split only at actual grade stations. Include walk cuts on the
    # same side of a control line as paint to avoid a one-pixel zipper.
    xs=[1280,1299.83,1310,1315.79,1320.0,1325.0,1327.0,1330.4,1348.4,1354.6,1357,1359.5,1368]
    ys=[-11,30,74.5,84.02,138,173,237.2,277,355,379,436,465,596.4,613.12]
    def cliplets(geom):
        l,b,r,t=geom.bounds
        for a,c in zip(xs,xs[1:]):
            if c<=l or a>=r:continue
            for u,v in zip(ys,ys[1:]):
                if u>=t or v<=b:continue
                yield geom.intersection(box(a,u,c,v))
    # Node the entire subdivision once, including joints abutting a
    # surveyed walk. Rounding the long edge independently from the
    # short edges next to it otherwise creates thin overlaps at T nodes.
    layers=[('road',asphalt),('ink',white),('amber',gold),('walk',front),
            ('back',rear),('score',joints)]
    cuts=[LineString([(x,-11),(x,613.12)]) for x in xs]
    cuts.extend(LineString([(1280,y),(1368,y)]) for y in ys)
    graph=g.union_all([q.boundary for k,q in layers]+cuts,grid_size=.0001)
    patches=g.get_parts(g.polygonize(g.get_parts(graph)))
    probes=g.point_on_surface(patches)
    pieces=[]
    seen=set()
    for kind,geom in layers:
        g.prepare(geom)
        for i in g.contains(geom,probes).nonzero()[0]:
            if i in seen:continue
            seen.add(i)
            p=patches[i]
            if p.area>.000001:pieces.append([kind,A.rings(p)])
    lips=[]
    # A face at an external normal would be a wall across the street.
    # Take only the line common to a pedestrian and a vehicle finish.
    for line in cliplets(bed.boundary.intersection(walk.buffer(.00008,join_style=2))):
        for q in g.get_parts(line):
            if q.geom_type!='LineString':continue
            for a,b in zip(q.coords,list(q.coords)[1:]):
                if Point(a).distance(Point(b))<.001:continue
                if abs(a[0]-b[0])<.0003 and any(abs(a[0]-u)<.0003 for u in (C,J,M,W,1357,1368)):continue
                if abs(a[1]-b[1])<.0003 and any(abs(a[1]-u)<.0003 for u in (-11,613.12)):continue
                lips.append([list(a),list(b)])
    print('Bay north',len(pieces),'pieces',len(lips),'kerbs',round(bed.area,2),'m² of bed',
        'clipped at reserve',round(full.difference(bed).area,3),'m²','wall overlap',round(blocks.intersection(bed).area,3))
    return dict(layers=pieces,sources=ids+[18726,18578,43140,18762,18787,18796,18797,18807,18812,18824,18815],
                kerbs=lips,bed=bed,walk=walk,shell=shell)

def centre(y):
    # Centre of the lanes, including the slight S at Charles.
    stations=[(-11,1344.36),(19,1344.19),(138,1342.405),(174,1342.06),
        (250,1339.23),(340,1335.71),(435,1332.05),(471,1330.87),(598,1330.43),(613.12,1330.93)]
    for (a,u),(b,v) in zip(stations,stations[1:]):
        if y<=b:return u+(y-a)*(v-u)/(b-a)
    return stations[-1][1]

def northern_marks(A):
    """Approximate the individual paint extents visible in the orthophoto.
    Each crossing owns its own orientation, offsets, spacing and stop bar.
    Worn Charles rectangles remain lighter than full ladder markings.
    """
    white=[];gold=[]
    def stripe(dest,p,q,w):
        dest.append(LineString([p,q]).buffer(w/2,cap_style=2))
    def line(dest,l,a,r,b,w=.117):
        stripe(dest,(centre(a)+l,a),(centre(b)+r,b),w)
    def ladder(x,y,n,dx,dy,m,w):
        d=(dx*dx+dy*dy)**.5
        for i in range(n):
            a=x+dx*i;b=y+dy*i
            stripe(white,(a-dy*m/d,b+dx*m/d),(a+dy*m/d,b-dx*m/d),w)
    # Wellesley West and the southbound turn lane. The north ladder is
    # interrupted at the centre refuge. The adjoining bar ends at the turn.
    ladder(1336.67,-2.70,15,1.116,.018,1.44,.536)
    ladder(1336.46,17.22,6,1.118,.017,1.43,.55)
    ladder(1345.46,17.36,7,1.119,.017,1.43,.55)
    ladder(1333.92,1.62,11,-.014,1.135,1.56,.555)
    ladder(1354.62,1.23,12,-.018,1.16,1.51,.55)
    stripe(white,(1344.35,-5.11),(1352.1,-4.98),.376)
    stripe(white,(1336.22,19.69),(1344.27,19.79),.35)
    stripe(white,(1331.1,1.25),(1331.04,7.53),.382)
    stripe(white,(1357.31,8.39),(1357.23,14.36),.348)
    # St Joseph has zebra markings on Bay but conventional side bars.
    ladder(1334.69,150.10,15,1.093,-.023,1.50,.517)
    ladder(1334.4,165.09,15,1.097,-.023,1.495,.527)
    stripe(white,(1342.11,147.49),(1350.46,147.34),.392)
    stripe(white,(1334.09,167.57),(1342.3,167.38),.364)
    for x in [1330.18,1332.42,1352.05,1354.54]:
        stripe(white,(x,154.31 if x<1340 else 151.58),(x-.15,162.24),.16)
    # The east mouth, 32 m north of the old Irwin plate.
    ladder(1349.78,260.87,7,-.022,1.089,1.42,.522)
    stripe(white,(1352.09,264.67),(1352.01,267.46),.315)
    # Four independent zebras at St Mary.
    ladder(1327.08,359.41,15,1.098,.003,1.51,.53)
    ladder(1326.58,374.18,15,1.094,.003,1.47,.53)
    ladder(1324.04,363.25,7,-.039,1.065,1.33,.52)
    ladder(1345.08,362.59,9,-.04,1.048,1.39,.52)
    stripe(white,(1334.76,357.09),(1342.7,357.05),.372)
    stripe(white,(1326.09,376.52),(1333.85,376.44),.368)
    stripe(white,(1321.54,363.07),(1321.4,366.5),.34)
    stripe(white,(1347.51,367.09),(1347.39,371.25),.35)
    # Charles, worn pair of edges and set-back stop lines.
    for y in [442.24,444.87,461.72,464.23]:
        line(white,-7.9,y,7.94,y+.34,.141)
    for x,a,b in [(1319.15,453.72,460.61),(1321.6,453.46,460.79),
                  (1341.11,446.85,456.79),(1343.65,446.83,456.73)]:
        stripe(white,(x,a),(x-.24,b),.16)
    line(white,.16,441.20,8.14,441.54,.34)
    line(white,-8.10,465.25,-.16,465.43,.351)
    stripe(white,(1317.64,453.72),(1317.42,456.94),.328)
    stripe(white,(1344.89,452.05),(1344.65,456.98),.348)
    # The protected turn pocket fades to a single line at each crossing.
    for l,r in [(-11,-5.6),(20.24,147.04),(329.69,356.4),(377,440.88),(466,613.12)]:
        line(gold,-.123,l,-.123,r,.126)
        if r-l>18:line(gold,.13,l,.13,r,.12)
    for s in (-1,1):
        line(gold,s*.12,168.13,s*1.319,187.31,.123)
        line(gold,s*1.319,187.31,s*1.319,255.52,.123)
        line(gold,s*1.319,273.94,s*1.319,317.32,.123)
        line(gold,s*1.319,317.32,s*.12,329.69,.123)
    line(gold,-1.319,255.52,-1.319,273.94,.123)
    line(gold,1.319,273.94,-1.319,260.25,.123)
    for a,b in [(188,255),(274,318)]:
        y=a
        while y+4.42<b:
            line(gold,-1.312,y,1.312,y+4.27,.437)
            y+=7.42
    # Outside-lane diamonds and the short broken lane separators follow
    # the surveyed centre. Leave the mouths and police / garage bays open.
    for a,b in [(-11,-5.76),(21.17,146.7),(169.54,356.67),(378.53,440.1),(467.9,613.12)]:
        for s in [-1,1]:
            y=a+(0 if s>0 else 1.55)
            while y+2.94<=b:
                if not (s>0 and (254<y<271 or 286<y<298)):
                    d=s*(4.71 if 187<y<327 else 4.08)
                    line(white,d,y,d,y+2.94,.122)
                y+=8.88
    for y,s in [(27,1),(33,-1),(68,-1),(94,1),(122,-1),(136,1),(176,-1),(179,1),
                (225,-1),(307,1),(345,-1),(383,1),(409,-1),(429,1),(482,1),(493,-1),
                (542,-1),(551,1),(598,1)]:
        x=s*6.19
        for d in (-.51,.51):
            line(white,x,y-1.83,x+d,y)
            line(white,x+d,y,x,y+1.83)
    return A.union(white),A.union(gold)
