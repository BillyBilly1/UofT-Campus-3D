"""Repair the historic Yonge survey without rebuilding its authored parcels.
Use from the project root, with the same input directory as import.py.
All clipping is offline in the local, rotated Campus metre grid.
"""
import importlib, subprocess, hashlib, json, math
import numpy as np
import shapely as g
from shapely.geometry import box, Polygon, Point, LineString
from shapely.geometry.polygon import orient
A = importlib.import_module("import")
clean, union, parts, rings = A.clean, A.union, A.parts, A.rings
folder = A.root/'src/world/campus/buildings/yonge-returns'
source = folder/'streets.js'
def node(*args):
    return json.loads(subprocess.check_output(['node', *args], cwd=A.root))
def compact(q):
    return json.dumps(q, ensure_ascii=False, separators=(',', ':'))
raw = node('--input-type=module','-e',"""
import { paving, edges, lawns } from './src/world/campus/buildings/yonge-returns/streets.js';
console.log(JSON.stringify({paving,edges,lawns}));
""")
plans = node('tools/yonge-footprints.mjs')
blocks = union(Polygon(q) for group in plans.values() for q in group)
municipal = {i: clean(q) for q,i,t in A.layers('edge-of-road')}
carriage = union(Polygon(p) for k,p in raw['paving'] if not k)
walk = union(Polygon(p) for k,p in raw['paving'] if k)
lawn = union(Polygon(p) for p in raw['lawns'])

def ends(road):
    # Find the actual silhouette after union. A cut at a 48 m page boundary,
    # a neighbouring street or a parcel can hide up to two of the six chords.
    seen = []
    for polygon in parts(road):
        for ring in rings(g.simplify(polygon,.023)):
            # GEOS preserves the arbitrary first vertex of a closed
            # ring. At a tile seam it can lie mid-chord, masking a cap.
            if len(ring)<5:continue
            mid=np.array(ring);a=np.roll(mid,1,axis=0);b=np.roll(mid,-1,axis=0)
            u=b-a;t=np.clip(((mid-a)*u).sum(axis=1)/np.maximum(1e-12,(u*u).sum(axis=1)),0,1)
            ring=mid[np.linalg.norm(mid-a-u*t[:,None],axis=1)>.022].tolist()
            xy = np.array(ring + ring[:7])
            for j in range(len(ring)):
                for n in (6,5,4):
                    q = xy[j:j+n+1]
                    if len(q) != n+1: continue
                    u, w = q[1]-q[0], q[2]-q[1]
                    if not .36 < u@u < 20 or abs(w@w-u@u) > .079*math.sqrt(u@u): continue
                    if abs((u[0]*w[1]-u[1]*w[0])/(u@u)-.5) > .051: continue
                    t = np.arange(n+1)*math.pi/6
                    basis = np.column_stack((np.cos(t),np.sin(t),np.ones(n+1)))
                    fit = np.linalg.lstsq(basis,q,rcond=None)[0]
                    c = fit[2]
                    r = np.mean(np.linalg.norm(q-c,axis=1))
                    if r < 1.1 or r > 12 or np.linalg.det(fit[:2]) <= 0: continue
                    if np.max(abs(basis@fit-q)) > .029 or np.max(abs(np.linalg.norm(q-c,axis=1)-r)) > .037: continue
                    if any(np.linalg.norm(c-a)<.08 for a in seen): break
                    # Fit the original tangent most closely parallel to
                    # the neighbouring edges. Partial arcs keep both cuts.
                    d = q[n//2]-c if n%2==0 else q[n//2]+q[n//2+1]-2*c
                    d = d/np.linalg.norm(d)
                    seen.append(c)
                    yield c, d, r, q
                    break

# Retain the survey's real turning space and asymmetric alley mouths. The
# adjoining road, never a round buffer, defines the far end of a public lane.
# Each window owns the old pavement only within the stated cross sections.
# Keep small connectors explicit where the old path was displaced from TCL.
adjust = []
def measured(oid,window,*,take=None,throats=(),name=None,extra=1.12):
    city = municipal[oid].intersection(take if take is not None else window)
    outline = union([city, *(Polygon(p) for p in throats)])
    # Survey vintages disagree, notably the Victorian buildings alongside
    # Victoria Street Lane. Keep all modelled wall baselines and porches.
    surface = clean(outline.difference(blocks.buffer(.105, join_style=2)))
    assert surface.area > 1, (oid, name)
    adjust.append((oid,window,surface,extra,name))
# At Bay, continue the municipal normals across to the cut made
# by the Yonge arm. Leave the private bays, the 519 service drives
# and the return at the two schools open. The contrasting surveys
# put some of the old service centre lines in a neighbouring lot.
def corridor(oid,lo,hi,x,name,walk,*,arms=(),joints=()):
    window=box(1368,lo,x,hi)
    bed=union([municipal[i].intersection(window) for i in (oid,*joints)]+
              [Polygon(p) for p in arms])
    assert bed.intersection(blocks.buffer(.105,join_style=2)).area<.001, name
    adjust.append((oid,window,bed,walk,name))

corridor(18578,-1,17.25,1458.245,'Wellesley Street West',2.11,arms=[
    [(1423.60,15.18),(1427.5,15.18),(1427.52,17.25),(1423.61,17.25)]])
corridor(18787,134.94,163.13,1463.068784,'St Joseph Street',1.92,arms=[
    [(1426.75,134.94),(1430.63,134.94),(1430.63,150.44),(1426.75,151)],
    [(1402.415,163.13),(1406.341,163.13),(1406.3,161),(1402.36,161)],
    [(1438.703,163.13),(1442.632,163.13),(1442.23,155),(1438.32,155)]])
corridor(18797,285.21,299.15,1486.05,'Inkerman Street',1.51,joints=(7682,43141),
    arms=[[(1477.8,298.3),(1485.2,298.3),(1484.686,299.15),(1477.683,299.15)],
          [(1477.828,285.21),(1484.845,285.21),(1485.16,287),(1478.32,287)]])
corridor(18812,361.17,372.6,1470.495,'St Mary Street',1.81,joints=(7765,27167),arms=[
    [(1397.128,361.17),(1401.008,361.17),(1401.008,363.31),(1397.128,363.31)],
    [(1454.215,361.17),(1458.23,361.17),(1458.21,362.4),(1454.18,362.4)],
    [(1420.12,372.6),(1424.002,372.6),(1423.96,368.53),(1420.1,368.53)]])
corridor(18815,445.8,457.33,1462.505,'Charles Street West',1.79,joints=(7792,27167))
# Continue the measured northern fork into Balmuto. The parking court
# on the north side of Charles keeps its own return.
measured(7792,box(1440.1,457.33,1462.505,466.68),
         take=box(1440.1,457.33,1462.505,466.68),extra=1.9,name='Balmuto Street return',
         throats=[[(1450.316,466.68),(1457.323,466.68),(1457.4,464),(1450.34,464)]])
measured(27438,box(1713,-1044.8,1773.5,-925),take=box(1712,-1050,1774.2,-925),
    name='Victoria Street Lane',extra=.45)
measured(27248,box(1687,-173,1714,-122),take=box(1686,-174,1716,-117),
    throats=[[(1705,-123),(1712.5,-123),(1712.15,-115.71),(1705,-115.84)]],extra=.62)
# The 27286 service lane reaches the open edge of the Walton turnaround.
# Pair the private southern approach with the exact Chelsea garage normal.
# The court itself belongs to the Yonge arm and follows its terminal grade.
walton = Polygon(node('--input-type=module','-e',"""
import {waltonBed} from './src/simulation/campus/walton.js';
console.log(JSON.stringify(waltonBed));
"""))
measured(27286,box(1531.5,-712.05,1539.9,-684),take=box(1532,-712.2,1539,-684),extra=.55)
serviceSouth=Polygon([(1533.974,-722),(1537.8542,-722),(1537.832,-719.4),
                       (1534,-721.8)]).difference(walton)
adjust.append((54393,box(1533,-722,1539,-720),serviceSouth,.5,'Chelsea loading aisle'))
measured(43141,box(1391,298.48,1400,324),take=box(1396,296,1401,322),extra=.7)
measured(43139,box(1482,87.5,1491,96.8),take=box(1481,83,1491,102),
    throats=[[(1482.7,94),(1489,94),(1489,98),(1482.4,98)]],extra=.7)
measured(4031,box(1686,943,1700,955),take=box(1688,940,1700,956),name='Severn St')
measured(4056,box(1683,1169,1711,1196),take=box(1683,1169,1711,1196),
    throats=[[(1689.97,1169),(1696.89,1169),(1697.2,1173),(1689.5,1173)]],
    name='Rosedale Valley Rd return')
measured(3625,box(1641,1693,1660,1704),take=box(1641,1693,1660,1704),
    name='Ln E Yonge S Price',extra=.44)
measured(3630,box(1715,1734,1731,1746),take=box(1715,1734,1731,1746),
    name='Price St')
# Tacoma is a genuine dead end in front of garages. Do not join through
# those garages to Shaftesbury Place, which passes behind them.
measured(3613,box(1735,2041,1748,2053),name='Tacoma Ave')
measured(42870,box(1471,1277,1474.7,1285),take=box(1456,1276,1475,1285),
    name='Ramsden service lane',extra=.48)
measured(4021,box(1712,833.3,1718.5,841),take=box(1696,822,1721.8,846),
    name='Collier St')

# Two independently built grids met in the middle of the Bay crossings.
# The municipal road polygons share their actual oblique end normals.
from bay import reconcile as bay_approach
west,upperBay=bay_approach(A, municipal, blocks)
# Keep the original service mouths at the older lots where their
# alignment differs from Toronto's newer sidewalk inventory. Connect at
# the next complete section instead of extending a box under the street.
measured(18411,box(1346,-217.8,1546,-204.23),take=box(1368,-218,1519.5,-204),
    name='Grosvenor Street',extra=2.26,throats=[
      [(1404.3187,-201),(1408.21,-201),(1406.86,-206.7),(1401.48,-206.7)],
      [(1498.0192,-201),(1501.8166,-201),(1501.94,-206),(1498,-206)]])
measured(18410,box(1345,-321.51,1546,-307.44),take=box(1368,-322,1519.5,-308),
    name='Grenville Street',extra=2.21,throats=[
      [(1458.557,-306),(1462.4369,-306),(1462.43,-310),(1458.56,-310)]])
measured(18487,box(1347,-114.84,1475.755,-101.05),take=box(1368,-114.84,1475.755,-101.05),
    name='Breadalbane Street',extra=2.12)
measured(43183,box(1396.01,-311,1407.92,-212),name='St Vincent Lane',extra=.88)
measured(27209,box(1504.8,-311,1519.4,-212),name='North-south service lane',extra=.77)
measured(43173,box(1508,-206,1517,-196),take=box(1508,-206,1517,-198),extra=1.03,throats=[
    [(1510.8477,-197),(1514.7276,-197),(1515.11,-199),(1510.02,-199)],
    [(1510.8477,-197),(1514.7276,-197),(1514.72,-195.9),(1510.84,-195.9)]])
measured(61081,box(1510,-329,1519,-319.7),take=box(1510,-326,1519,-319),extra=.83,throats=[
    [(1512.31,-325),(1516.24,-325),(1516.50,-329.1),(1512.57,-329.1)]])
# Half a post on the 2019 traffic island is enough to block access.
# End each municipal transfer at the common normal, inclusive of walks.
bayWing=union([box(1338,-326,1368,-191),box(1337,-120,1368,-97.37)])
eastArms=union([box(1519.5,-221.61,1546,-201.3),box(1519.5,-325.82,1546,-305.8)])
# St Nicholas and the east/west branch of Cottage Lane. The old
# round buffer reached 1.7 m into the ten retained cottage thresholds.
# Match the 43127 edge and keep the private pavement at its own grade.
measured(43127,box(1485.52,248.02,1515.69,255.6),take=box(1485.38,247.8,1515.85,254.7),
    name='Cottage Lane',extra=1.15,throats=[
    [(1485.33,248.31),(1486.08,248.31),(1486.08,252.36),(1485.33,252.34)],
    [(1515.12,249.8),(1515.92,249.8),(1515.92,253.28),(1515.1,253.27)]])
cottages=Polygon(node('--input-type=module','-e',"""
import {cottageFront} from './src/world/campus/buildings/quad/east/cottage-site.js';
const [[x,y],[a,b]]=cottageFront;
const f=4.114/Math.hypot(a-x,b-y),u=f*(b-y),t=-f*(a-x);
console.log(JSON.stringify([[x,y],[a,b],[a+u,b+t],[x+u,y+t]]));
"""))
loss, work, shoulders, register = [],[],[],[]
for c, d, r, q in ends(carriage):
    n = len(q)-1
    x,y = np.round(c,3)
    owners = [i for i,b,s,e,name in adjust if b.distance(Point(c)) < .02]
    s = np.array([-d[1], d[0]])
    p = lambda u,v:c+u*d+v*s
    length = min(.78,.245*r)
    side = r+2.12
    mouth = clean(Polygon([p(u,v)for u,v in [(-.05,-side),(side+.08,-side),(side+.08,side),(-.05,side)]]))
    # A short bevel tied into the tangent, with the aisle ending at the
    # parcel. A clipped crossing keeps its two visible attachment points.
    end = clean(Polygon([p(u,v) for u,v in [(-.1,-r),(.07,-r),(.69*length,-r+.08*length),
          (length,-r+.51*length),(length,r-.51*length),(.69*length,r-.08*length),(.07,r),(-.1,r)]]))
    cap = clean(Polygon(q))
    if n<6:
        cap = clean(cap.buffer(.01,join_style=2))
    else:
        cap = clean(cap.buffer(.014,join_style=2).difference(end))
    loss.append(cap)
    work.append(mouth)
    if not owners:
        # Square the curb return, including the concentric old walk.
        shoulder = clean(Polygon([p(u,v) for u,v in [(-.05,-side),(1.61,-side),
            (length+1.82,-side+.52),(length+1.82,side-.52),(1.61,side),(-.05,side)]]))
        shoulders.append(shoulder)
    register.append([x,y,n,round(float(r),3),owners])
assert len(register) >= 78, len(register)
removals = union(loss+[b for i,b,s,e,name in adjust])
measuredRoad = union(s for i,b,s,e,name in adjust)
road = clean(carriage.difference(removals).union(measuredRoad))
road = clean(road.difference(union([upperBay,walton,cottages])))
assert not list(ends(road)), 'residual legacy cap'
# No grass or pavement may remain in a carriageway. Preserve planted areas
# outside the works. Do not turn the far half of an old disk into a new disk.
service = union(s.buffer(e, join_style=2,mitre_limit=1.4) for i,b,s,e,name in adjust)
area = union(work+[s.buffer(e+.04,join_style=2,mitre_limit=1.4) for i,b,s,e,name in adjust])
existing = union([walk,carriage])
apron = clean(union(shoulders).intersection(existing))
slab = clean(union([walk.difference(area),apron,service.difference(blocks.buffer(.065,join_style=2))]).difference(road))
# New Bay surface, both Yonge approaches and Walton each own their
# pavement up to the common section. Remove the old sidewalk discs too.
transfers = union([west,upperBay,bayWing,eastArms,walton,cottages])
slab = clean(slab.difference(transfers))
green = clean(lawn.difference(union([road,slab,transfers])))
# Kerr Hall's western promenade is a pedestrian court planted in rows.
# Partition the existing surfacing at the TMU entrance. Keep the planted
# openings at the actual authored tree locations, including the seventh
# tree on the boundary between the surveyed path and the adjoining slab.
trees = node('--input-type=module','-e',"""
import { courtTrees } from './src/world/campus/buildings/yonge-returns/kerr-plan.js';
import {city} from './src/world/campus/buildings/yonge-returns/plan.js';
console.log(JSON.stringify([...courtTrees,...city.filter(r=>['08377810','08446561','08446563','08446565'].includes(r[4]))]));
""")
precinct = box(1673,-843,1693,-686)
openings = union(box(x-.84,y-1.12,x+.84,y+1.12) for x,y,*_ in trees if precinct.contains(Point(x,y)))
# Share a measured sidewalk boundary with the storefront, then open
# three planting wells. The lane stays intact, including its gutter.
sidewalks={i:clean(q) for q,i,t in A.layers('physical-area-of-sidewalks')}
front=clean(sidewalks[12497].intersection(box(1478,-326,1505,-319))
    .difference(road).difference(blocks.buffer(.065,join_style=2)))
slab=union([slab,front])
green=clean(green.difference(front))
wells=union(box(x-.74,y-.568,x+.74,y+.568) for x,y,*_ in trees if 1478<x<1505)
assert len(list(parts(wells)))==3 and front.covers(wells) and road.disjoint(wells)
openings=union([openings,wells])
plaza = clean(road.intersection(precinct))
# A tree well can straddle two registered sidewalk tiles. When both
# sides intersect and every missing point is within 2 cm of the mapped
# edges, keep the *whole* well instead of cutting a slot through its soil.
# Retain partial wells beside the promenade or a building.
support=union([plaza,slab])
soil=clean(openings.intersection(support))
keepOut=union([blocks,green,road.difference(precinct)])
for well in parts(openings):
    on=clean(well.intersection(support))
    if (len(list(parts(on)))>1 and on.area>.96*well.area and
        well.difference(on.buffer(.02,join_style=2)).area<1e-7 and
        well.intersection(keepOut).area<1e-7):
        soil=union([soil,well])
road = clean(road.difference(precinct))
slab = clean(slab.difference(soil))
plaza = clean(plaza.difference(soil))
def reconcile(road,slab,plaza,protected):
    """Rejoin two sampled edges of the same paved ground, never a free end.

    A 19 cm close is a candidate search only. Confirm at two or more
    separate normal sections that the void has paved banks, and that
    neither a wall, a planted opening nor an authored lawn occupies it.
    Keep the asphalt at a mixed curb unchanged. The higher walking slab
    terminates at that asphalt boundary. Emit the same solved contours
    to the street mesh and the controller's 32 m access index.
    """
    surface=union([road,slab,plaza])
    # The input is already on the 0.1 mm survey grid. Keep both operations
    # in double precision to avoid generating long filaments along tangents.
    full=g.set_precision(surface,0)
    def grow(q,r):
        return q.buffer(r,join_style=2,mitre_limit=1.36)
    voids=clean(grow(grow(full,.095),-.095).difference(full))
    for p in (surface,road,slab,plaza,protected):
        g.prepare(p)
    work=[[],[],[]]
    checks=[]
    for q in parts(voids):
        if q.area<.0008 or q.intersection(protected).area>.000001:continue
        e=np.diff(np.array(q.minimum_rotated_rectangle.exterior.coords),axis=0)
        sizes=np.linalg.norm(e,axis=1)
        if max(sizes)<.19 or q.area>.214*max(sizes):continue
        along=e[sizes.argmax()]/max(sizes)
        across=np.array([-along[1],along[0]])
        origin=np.array(q.representative_point().coords[0])
        t=(np.array(q.exterior.coords)-origin)@along
        samples=[]
        for dist in np.linspace(min(t),max(t),15)[1:-1]:
            mid=origin+along*dist
            ray=LineString([mid-2*across,mid+2*across])
            for part in g.get_parts(q.intersection(ray)):
                if part.geom_type!='LineString' or not .001<part.length<.197:continue
                pt=part.interpolate(.5,normalized=True)
                a,b=[Point(np.asarray(pt.coords[0])+s*across) for s in (-.128,.128)]
                if not(surface.contains(a) and surface.contains(b)) or surface.contains(pt):continue
                kind=0 if road.contains(a) and road.contains(b) else 2 if plaza.contains(a) and plaza.contains(b) else 1
                samples.append((kind,pt,part.length))
        if len(samples)<2:continue
        kind=max(range(3),key=lambda k:sum(k==a for a,p,w in samples))
        work[kind].append(q)
        checks.append([kind,round(q.area,5),[
            [round(pt.x,5),round(pt.y,5),round(w,5)] for k,pt,w in samples]])
    joined=[clean(poly.union(union(extra))) for poly,extra in zip((road,slab,plaza),work)]
    # Keep each new piece with its adjacent pavement, including where two
    # 48 m authored pages meet. Never emit a second coplanar surface.
    print('Joint reconciliation', [len(a) for a in work], 'cross sections',
          sum(len(c[2])for c in checks), 'm²',round(sum(c[1]for c in checks),4))
    return (*joined,checks,work)

road,slab,plaza,joints,additions = reconcile(road,slab,plaza,union([blocks,green,soil]))

def fields(a):
    for p in parts(a):
        if p.area<.001: continue
        if not p.interiors:
            yield rings(p)[0]
            continue
        # Preserve all holes even though the historic survey format only
        # supports simple rings. Split through a hole before triangulation.
        x = Polygon(p.interiors[0]).representative_point().x
        x0,y0,x1,y1 = p.bounds
        for q in [box(x0-1,y0-1,x,y1+1),box(x,y0-1,x1+1,y1+1)]:
            yield from fields(clean(p.intersection(q)))
# Bake a compact index of the walkable street faces. The old 38 m
# corridor limit blocked long paved alleys with no actual barrier.
# Building and furniture collisions remain independent and authoritative.
# Restrict the index to the extent of the modeled street network.
def chunks(poly,z):
    for p in parts(poly):
        if p.area < .01: continue
        l,b,r,t=p.bounds
        for i in range(math.floor(l/32),math.ceil(r/32)):
            for j in range(math.floor(b/32),math.ceil(t/32)):
                cell=box(32*i,32*j,32*(i+1),32*(j+1))
                for loop in fields(clean(p.intersection(cell))):
                    yield [i+4096*j,z,loop]
zones=union([box(1440,753,1733,2146),box(1440,-1430,1733,-458),
    box(1368,-3.3,1458.245,19.32),
    # St Joseph. The carriageway ends on the joint normal. Its sloping
    # south return continues past it, to the old survey cell at x=1465.
    # The access grid indexes only the actual clipped faces in this box.
    box(1368,132.97,1465,165.17),
    box(1368,283.67,1487.82,300.73),box(1368,359.29,1470.495,374.5),
    box(1368,443.93,1462.505,468.62),
    # Extend the two north walks to the narrow tip of Queen's cut.
    # Keep the access index on the measured pavement past y=-1430.
    box(1680,-1434.5,1692,-1430),
    # Follow Victoria's narrow surveyed continuation south of Queen.
    # The station fence and all building collisions remain authoritative.
    box(1680,-1508,1694,-1449)])
# Kerr Hall has open soil at the trees. It belongs to the pedestrian
# level, including the narrow shoulders beside the covered walkway. The
# separate trunk rings still stop players and protect the planted area.
access=[row for geom,z in [(road,.201),(plaza,.201),(slab,.292),(soil,.184)] for row in chunks(geom.intersection(zones),z)]
index=A.root/'src/simulation/campus/yonge-walks.js'
index.write_text('// Generated by tools/roads/returns.py from the final surveyed street outlines.\n'
    '// Contains information licensed under the Open Government Licence – Toronto. © OpenStreetMap contributors, ODbL.\n'
    +'export const walks = '+compact(access)+';\n')
def trim(source, target, kind):
    # Keep unaffected source indices (and therefore the parcel seeds,
    # group breaks and individual entrance controls) byte-for-byte stable.
    # Retire the old internal tyre-edge vertices as well as the silhouette.
    # Leaving the former six-chord face inside a larger road makes its
    # perimeter reappear under quantization and independent page clipping.
    owned = measuredRoad.difference(upperBay) if kind==0 else Polygon()
    affected = union((target.symmetric_difference(source),owned))
    g.prepare(affected)
    index = 'paving' if kind < 2 else 'lawns'
    entries = []
    # Fuse additions directly to the longest matching bank, so a narrow
    # gap does not become a separate ribbon of hairline triangles. Keep
    # one owner only. Adjacent surveyed road cuts have priority.
    attach={}
    fused=[]
    if kind<2:
        src={i:clean(Polygon(p)) for i,(k,p) in enumerate(raw[index]) if k==kind}
        ids=list(src)
        tree=g.STRtree(list(src.values()))
        for seam in additions[kind]:
            strip=clean(seam.difference(owned))
            candidates=[ids[j] for j in tree.query(strip,predicate='intersects')]
            if not candidates:continue
            def match(i):
                return src[i].boundary.intersection(strip.boundary).length
            owner=max(candidates,key=lambda i:(match(i),-i))
            if match(owner)<.01:continue
            attach.setdefault(owner,[]).append(strip)
            fused.append(strip)
    for i,row in enumerate(raw[index]):
        if kind < 2 and row[0] != kind:continue
        poly = clean(Polygon(row[1]if kind < 2 else row))
        if i not in attach and not affected.intersects(poly):continue
        adjusted=union([poly,*attach[i]]) if i in attach else poly
        cut = clean(adjusted.intersection(target).difference(owned))
        if poly.symmetric_difference(cut).area<.00008: continue
        entries.append([i,list(fields(cut))])
    extra = []
    prior=union([source,*fused]) if fused else source
    for q in parts(clean(target.difference(prior.difference(owned)))):
        lo = math.floor(q.bounds[1]/48)*48
        for y in range(lo,math.ceil(q.bounds[3]),48):
            extra.extend(fields(clean(q.intersection(box(1300,y,1820,y+48)))))
    return [entries,extra]
# Maintain the same working outline for the vertical curb and its cap.
# Markings are retained only inside the resulting road. Never run a
# centre stripe through the mouth of the replacement service return.
boundary = union([area,removals,measuredRoad,transfers,openings,front]).buffer(.095,join_style=2)
edges = []
def paths(a):
    if a.geom_type=='LineString' and a.length>.025:
        yield np.round(np.array(a.coords),4).tolist()
    elif hasattr(a,'geoms'):
        for c in a.geoms:yield from paths(c)
for i,(mark,q) in enumerate(raw['edges']):
    ln = LineString(q)
    if mark:
        change = ln.intersection(road.buffer(-.12,join_style=2)).difference(transfers)
        # Legacy painted centre lines on the former, narrower side streets
        # would cross the service lane mouths and both Bay crosswalks.
        change=change.difference(box(1340,-323,1546,-202))
    else:
        if not boundary.intersects(ln):continue
        change = ln.difference(boundary)
    if abs(ln.length-change.length)>.001:edges.append([i,list(paths(change))])
# No replacement lampposts at private garages or in the crossing itself.
new = list(paths(road.boundary.intersection(boundary).intersection(slab.buffer(.016,join_style=2))
    .difference(union([transfers.buffer(.04,join_style=2),box(1367.85,-324,1368.08,-202),
                       box(1519.43,-323,1519.57,-202),
                       # No transverse kerbs across a handover.
                       box(1367.93,-2,1368.07,17),box(1367.93,149,1368.07,164),
                       box(1367.93,289,1368.07,297),box(1367.93,360,1368.07,373),
                       box(1367.93,444,1368.07,458)]))))
# Expose the true rim wherever the soil sits below the path. Interrupted
# rims, including the ends of wells at a lot boundary, are not closed over.
rims=[]
for surface,z in [(slab,.292),(plaza,.201)]:
    for line in paths(soil.boundary.intersection(surface.boundary)):
        for a,b in zip(line,line[1:]):
            if a!=b:rims.append([a,b,z])
data = dict(rims=rims,joints=joints, promenade=list(fields(plaza)), soil=list(fields(soil)), hash=hashlib.sha256(source.read_bytes()).hexdigest(),ends=register,
            sites=[[i,name,round(s.area,2)]for i,b,s,e,name in adjust],
            road=trim(carriage,road,0),walk=trim(walk,slab,1),planting=trim(lawn,green,2),edge=[edges,new])
out = folder/'fitted.js'
out.write_text('// Generated by tools/roads/returns.py from streets.js and City Edge of Road.\n'
   '// Contains information licensed under the Open Government Licence – Toronto.\n'
   '// © OpenStreetMap contributors, ODbL. Indices refer to the original Yonge survey.\n'
   +'export const fitted = {\n'+''.join('  '+k+': '+compact(v)+',\n' for k,v in data.items())+'};\n')
print('Yonge',len(register),'ends;',len(adjust),'city contours;',len(edges),'curbs or stripes affected;',len(new),'return edges')
print('former overlap with walls (m²)', round(carriage.intersection(blocks).area,2))
print('carriageway m²',round(carriage.area,1),'→',round(road.area,1),'block intersection m²',round(road.intersection(blocks).area,2))
