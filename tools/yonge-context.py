"""Regenerate *candidates* for Yonge back lots in a separate directory.

Run from the project root using Python with Shapely 2. The source directory
contains mass.json (projected [shapefile row index, AVG_HEIGHT, ring] rows),
osm.json ([ways,nodes], each ID -> [Campus coordinates,tags]) and Toronto
Street Tree Data datastore response files tree*.json. See docs/yonge-returns.md.
Compare with the authored modules before taking updates. No game files written.
"""

import subprocess
import json, csv, math, collections, sys
from pathlib import Path as P
from shapely import Point, Polygon, LineString, box, STRtree, union_all, make_valid, get_parts
from shapely.geometry.polygon import orient
from shapely.ops import polylabel

if len(sys.argv) != 3:
    raise SystemExit("python3 tools/yonge-context.py INPUT_DIRECTORY NEW_OUTPUT_DIRECTORY")
s = data = P(sys.argv[1])
out = P(sys.argv[2])
out.mkdir(parents=True, exist_ok=False)
meta = json.loads(
    subprocess.check_output(
        [
            "node",
            "--input-type=module",
            "-e",
            """
import {intersections,armY,axis} from './src/simulation/campus/yonge-profile.js';
import {yongeStops} from './src/simulation/campus/yonge.js';
console.log(JSON.stringify({
  axis,stops:yongeStops.map(a=>a.slice(2,4)),
  arms:intersections.flatMap(j=>j.arms.map(a=>[a.name,j.y,a.s,a.r,a.length,
    Array.from({length:a.length+53},(_,i)=>[j.x+i*a.s,armY(j,a,i*a.s)])]))
}));
""",
        ]
    )
)
streets = meta["arms"]
axis = LineString([(x, y) for y, x, *_ in meta["axis"]])
edge = axis.buffer(215)
protect = [axis.buffer(28, join_style=2)]
# Geometry already present at the Bloor corners, Bay Street, the campus,
# College Park, Ramsden Park and the mouth of the railway bridge.
plans = json.loads(subprocess.check_output(["node", "tools/yonge-footprints.mjs"]))
plans.pop("returns")
for r in plans.values():
    protect.extend([make_valid(Polygon(p)) for p in r])
for item in json.load(open("docs/world.json")):
    b = item["bounds"]
    x, y, l, u, t, h = b
    if (
        not x
        or u < 1328
        or x > 1770
        or h < 8
        or x < 1200
        or item["zone"] != "Campus"
        or "yonge-" in item["file"]
        or "streets/yonge/" in item["file"]
        or "vehicles/" in item["file"]
    ):
        continue
    protect.append(box(x, y, u, t))
protect.extend(
    [
        box(1629, -1386, 1674, -1058),
        box(1400, -608, 1558, -466),
        box(1502, -918, 1588, -846),
        box(1589, -1063, 1678, -970),
        box(1451, 1864, 1619, 1914),
        box(1576, 1794, 1604, 1846),
        box(1588, 1360, 1622, 1418),
        box(1599, 1300, 1621, 1372),
        box(1492, -919, 1546, -872),
        box(1462, -480, 1540, -416),
        box(1310, 541, 1820, 715),
        box(1344, -1443, 1465, -1277),
    ]
)
protect.extend([Point(p).buffer(3) for p in meta["stops"]])
lines = [LineString(pts[: n + 1]) for name, y, a, r, n, pts in streets]
arms = [LineString(pts[: n + 1]).buffer(r + 2.1, cap_style=2) for name, y, a, r, n, pts in streets]
protect.extend(arms)
mask = union_all(protect).buffer(0.22)
tt = STRtree(lines)
parcels = []
attr = []
ways, nodes = json.load(open(data / "osm.json"))
for oid, (p, d) in ways.items():
    if not d.get("building") or len(p) < 4 or p[0] != p[-1]:
        continue
    ring = make_valid(Polygon(p))
    if ring.area < 18:
        continue
    parcels.append(ring)
    attr.append((oid, d))
pt = STRtree(parcels)
ships = []
for oid, h, coords in json.load(open(data / "mass.json")):
    if h < 2.95:
        continue
    poly = make_valid(Polygon(coords))
    if poly.area < 25 or not edge.intersects(poly):
        continue
    x, y = poly.centroid.coords[0]
    a = axis.distance(poly.centroid)
    if y < -1532 or y > 2160 or (x < 1350 and -820 < y < 756) or (x < 1400 and y < -820) or x > 1775:
        continue
    road = tt.nearest(poly.centroid)
    d = lines[road].distance(poly)
    if d > 91 and a > 148 and h < 21:
        continue
    if (x < 1346 and y < 740) or (a > 212 and d > 72):
        continue
    rest = poly.difference(mask)
    if rest.area < (0.22 if x < 1445 and -692 < y < 466 else 0.43) * poly.area:
        continue
    for p in get_parts(rest):
        if p.geom_type != "Polygon" or p.area < 29 or p.area < 0.20 * poly.area:
            continue
        p = p.simplify(0.27, preserve_topology=True)
        center = polylabel(p, tolerance=0.33)
        if center.distance(p.boundary) < 1.43:
            continue
        i = tt.nearest(p.centroid)
        name = streets[i][0]
        hits = sorted([(round(p.intersection(parcels[q]).area, 1), q) for q in pt.query(p)], reverse=True)
        source, tags = attr[hits[0][1]] if hits and hits[0][0] > 0.18 * p.area else ("", {})
        ships.append((oid, h, p, i, source, tags, center))
from shapely import set_precision
from shapely.ops import nearest_points


def chunks(g):
    if g.geom_type == "Polygon":
        if g.interiors:
            b = g.bounds
            x = g.interiors[0].coords[0][0]
            for a in (box(b[0] - 1, b[1] - 1, x, b[3] + 1), box(x, b[1] - 1, b[2] + 1, b[3] + 1)):
                yield from chunks(g.intersection(a))
        else:
            yield g
    elif hasattr(g, "geoms"):
        for r in g.geoms:
            yield from chunks(r)


# Descending height prevents a lower podium swallowing a tower.
ships.sort(key=lambda x: (-x[1], -x[2].area, x[0]))
tree = STRtree([i[2] for i in ships])
built = []
for idx, (oid, h, p, i, source, tags, c) in enumerate(ships):
    higher = [ships[j][2] for j in tree.query(p) if j < idx]
    g = p.difference(union_all(higher)) if higher else p
    for lot in chunks(g):
        if lot.area < 23:
            continue
        lot = set_precision(lot.simplify(0.17), 0.01)
        if lot.geom_type != "Polygon" or lot.is_empty:
            continue
        c = polylabel(lot, tolerance=0.18)
        if c.distance(lot.boundary) < 1.33:
            continue
        built.append((oid, h, orient(lot, 1), i, source, tags, c))
print("blocks", len(built), len(set(j[0] for j in built)))
tree = STRtree([i[2] for i in built])
roads = []
radii = []
paths = []
rules = []
region = (
    axis.buffer(214, cap_style=2)
    .intersection(box(1330, -1520, 1798, 2160))
    .difference(
        union_all(
            [
                box(1310, -863, 1348, 718),
                box(1300, -1566, 1423, -863),
                box(1310, 541, 1820, 715),
                box(1380, -591, 1552, -466),
                box(1350, 1867, 1680, 1917),
                box(1589, -1055, 1690, -999),
                box(1344, -1443, 1465, -1277),
            ]
        )
    )
)
for oid, (p, tags) in ways.items():
    k = tags.get("highway")
    if (
        k
        not in [
            "residential",
            "primary",
            "secondary",
            "tertiary",
            "service",
            "unclassified",
            "living_street",
            "pedestrian",
            "primary_link",
            "secondary_link",
        ]
        or len(p) < 2
    ):
        continue
    if (
        tags.get("tunnel")
        or tags.get("access") == "no"
        or tags.get("area") == "yes"
        or tags.get("indoor") == "yes"
    ):
        continue
    g = LineString(p)
    if g.length < 0.01 or not g.intersects(region):
        continue
    w = (
        1.94
        if k == "service"
        else 3.18
        if k in ["residential", "living_street", "unclassified"]
        else 4.35
        if k == "tertiary"
        else 5.6
    )
    if k not in ["pedestrian", "service"] and tags.get("lanes", "").isnumeric():
        w = min(8, max(2.62, int(tags["lanes"]) * 1.57 + 0.36))
    roads.append(g)
    radii.append(w)
    rules.append(k)
rt = STRtree(roads)
rows = []
csvrows = []


def xy(x, y):
    return [round(x, 2), round(y, 2)]


# Store a sill height for each edge actually exposed above an adjoining roof.
for idx, (oid, h, p, i, source, tags, c) in enumerate(built):
    name = streets[i][0] or "Lane"
    ot = tags.get("name", "")
    x, y = xy(c.x, c.y)
    r = round(c.distance(p.boundary), 2)
    ring = [xy(*v) for v in list(p.exterior.coords)[:-1]]
    faces = []
    best = -1000
    main = -1
    for j, (a, b) in enumerate(zip(ring, ring[1:] + ring[:1])):
        dx, dy = b[0] - a[0], b[1] - a[1]
        w = math.hypot(dx, dy)
        if w < 0.1:
            faces.append(-1)
            continue
        ax, ay = dy / w, -dx / w

        def at(f, n):
            return Point(a[0] + dx * f + n * ax, a[1] + dy * f + n * ay)

        front = at(0.5, 0.08)
        k = rt.nearest(front)
        q = nearest_points(front, roads[k])[1]
        dist = q.distance(front)
        dot = ((q.x - front.x) * ax + (q.y - front.y) * ay) / max(0.01, dist)
        heights = []
        for u in [0.23, 0.5, 0.77]:
            pt = at(u, 0.5)
            heights.append(max([0] + [built[l][1] for l in tree.query(pt, predicate="within") if idx != l]))
        sill = min(heights)
        faces.append(-1 if sill >= h - 1.9 else round(sill, 2))
        score = dot * 12 - dist * 0.38 + min(w, 24) * 0.21 - (6 if rules[k] == "service" else 0) - sill * 6
        if score > best and w > 2.68 and dot > 0.32 and sill < 0.02 and dist < 37:
            main = j
            best = score
    use = tags.get("building", "")
    mat = tags.get("building:material", "")
    if "Casa I" == ot or oid in [171323, 171324]:
        kind = "wrap"
    elif "George Drew" in ot or "office" in use or "Four Seasons" in ot:
        kind = "office"
    elif (
        "Toronto Hydro" in ot
        or "Fire Station" in ot
        or use in ["warehouse", "industrial", "parking", "garage", "garages"]
    ):
        kind = "service"
    elif "Library" in ot or "Sanctuary" in ot or use in ["church", "school", "public"]:
        kind = "civic"
    elif h >= 46 and (mat == "glass" or i in [34, 42, 50, 52, 28, 29, 31, 27]):
        kind = "tower"
    elif h >= 27 or use in ["apartments", "hotel"] and h >= 14:
        kind = "flats"
    elif (
        y > 985
        and h < 14.7
        and p.area < 340
        or use in ["house", "terrace", "detached", "semidetached_house"]
    ):
        kind = (
            "gables"
            if i in [0, 1, 3, 7, 9, 10, 12, 13, 19, 20] or tags.get("roof:shape") in ["gabled", "hipped"]
            else "bay"
        )
    elif h < 6.3:
        kind = "works"
    elif i >= 30 and h < 16.5:
        kind = "lane" if main < 0 or i in [38, 40, 43, 46, 47, 53, 55, 56, 60] else "lintel"
    else:
        kind = "masonry"
    levels = tags.get("building:levels", "")
    n = int(levels) if levels.isnumeric() and 0.79 * h < int(levels) * 3.1 < 1.18 * h else 0
    rows.append([oid, ring, h, n, kind, main, faces, [x, y, r], name, ot, mat])
    csvrows.append([oid, round(p.area, 1), h, name, source, ot, kind, mat, n or "", x, y, main])


def write(name, x):
    with open(out / (name + ".js"), "w") as f:
        f.write(
            "// City of Toronto Open Data, © OpenStreetMap contributors (ODbL). See docs/yonge-returns.md.\n"
        )
        for key, arr in x.items():
            f.write("export const " + key + " = [\n")
            for q in arr:
                f.write("  " + json.dumps(q, separators=(",", ":"), ensure_ascii=False) + ",\n")
            f.write("];\n")


write("lots", dict(lots=rows))
with open(out / "yonge-returns.csv", "w") as f:
    writer = csv.writer(f, lineterminator="\n")
    writer.writerow(
        "massing_id,area_m2,height_m,near_approach,osm_way,osm_name,design,osm_material,osm_compatible_levels,roof_x,roof_y,front_edge".split(
            ","
        )
    )
    writer.writerows(csvrows)
print(collections.Counter(r[4] for r in rows), sum(len(r[1]) for r in rows))
# Extend pavement along mapped centre lines behind the hand-made intersections.
occupied = union_all([p for _, _, p, *_ in built] + protect[: -len(arms)]).buffer(0.27)
armedges = union_all(
    [LineString(pts[: n + 1]).buffer(r + 2.86, cap_style=2) for name, y, a, r, n, pts in streets]
)
keep = region.difference(union_all([occupied, armedges])).buffer(0.024)
# Transition to surveyed widths at the end of each authored arm. A
# junction retaining a planted median has two separate OSM centre lines.
joins = []
for idx, (name, y, side, r, n, pts) in enumerate(streets, 1):
    if idx in [5, 7, 12, 18, 19, 22, 24, 25, 54, 60, 62, 63]:
        continue
    p = Point(pts[n])
    candidates = []
    for k in rt.query(p.buffer(26)):
        way = roads[k]
        q = nearest_points(Point(pts[n + 17]), way)[1]
        if rules[k] == "service" or (q.x - p.x) * side < 8 or abs(q.y - p.y) > 24:
            continue
        candidates.append((q.distance(Point(pts[n + 17])), int(k), q))
    if not candidates:
        continue
    dist, k, q = min(candidates, key=lambda a: a[0])
    if dist > 14:
        continue
    a, b = pts[n]
    c, d = q.coords[0]
    w = radii[k]
    joins.append(Polygon([(a - side * 0.3, b - r), (c, d - w), (c, d + w), (a - side * 0.3, b + r)]))
carriage = union_all([g.buffer(w, cap_style="flat", join_style="mitre", mitre_limit=1.8) for g, w in zip(roads, radii)] + joins)
walk = carriage.buffer(1.94, join_style="mitre", mitre_limit=1.35).difference(carriage)
polys = []
bounds = []
# Cut across grade changes, also keeps triangulations local and stable.
for k, g in enumerate([carriage, walk]):
    surf = g.intersection(keep)
    for y in range(-1536, 2161, 48):
        for p in chunks(surf.intersection(box(1310, y, 1800, y + 48))):
            if p.area < 0.49:
                continue
            polys.append([k, [xy(*v) for v in list(orient(p.simplify(0.105), 1).exterior.coords)[:-1]]])


def linesin(g):
    if g.geom_type == "LineString":
        if g.length > 0.4:
            yield g
    elif hasattr(g, "geoms"):
        for h in g.geoms:
            yield from linesin(h)


for g in linesin(carriage.boundary.intersection(keep)):
    bounds.append([0, [xy(*v) for v in g.simplify(0.065).coords]])
for g, w, k in zip(roads, radii, rules):
    if k not in ["primary", "secondary", "tertiary"] or w < 4.02:
        continue
    for a in linesin(g.intersection(keep)):
        bounds.append([1, [xy(*v) for v in a.coords]])
trees = []
for oid, (p, t) in nodes.items():
    if t.get("natural") != "tree":
        continue
    if keep.contains(Point(p)) and not carriage.contains(Point(p)) and axis.distance(Point(p)) > 31:
        trees.append([*p, int(oid) % 31])
import random

rand = random.Random(34416515)
grass = []
wood = []
for oid, (p, t) in ways.items():
    if len(p) < 4 or p[0] != p[-1]:
        continue
    k = t.get("natural")
    if (
        k in ("wood", "grassland")
        or t.get("landuse") in ("forest", "grass")
        or t.get("leisure") in ("garden", "park")
    ):
        g = make_valid(Polygon(p))
        if k == "wood" or t.get("landuse") == "forest":
            wood.append(g)
        grass.append(g)
allgrass = union_all(grass)
forest = union_all(wood)
# Planted setbacks in the low-rise residential blocks adjacent to the pavement.
verge = (
    carriage.buffer(8)
    .difference(carriage.buffer(1.96))
    .intersection(
        union_all([box(1330, 1530, 1780, 1843), box(1330, 1936, 1799, 2158), box(1330, 1190, 1760, 1410)])
    )
)
lawns = union_all([verge, allgrass]).intersection(keep).difference(walk.union(carriage).buffer(0.12))
plants = []
for y in range(-1536, 2161, 24):
    for g in chunks(lawns.intersection(box(1310, y, 1800, y + 24))):
        if g.area > 4:
            plants.append([xy(*z) for z in list(orient(g.simplify(0.13), 1).exterior.coords)[:-1]])
from shapely import prepare

prepare(region)
city = []
arm = complex(444.1188778580719, 128.71377430210822)
noTree = union_all(
    [occupied.buffer(0.82), carriage.buffer(0.48)]
    + [LineString(pts[: n + 1]).buffer(r + 0.5, cap_style=2) for name, y, a, r, n, pts in streets]
)
prepare(noTree)
for f in sorted(s.glob("tree*.json")):
    for item in json.load(open(f))["result"]["records"]:
        if not str(item["geometry"]).startswith("{") or not item["TREE_SIZE_DBH"]:
            continue
        lon, lat = json.loads(item["geometry"])["coordinates"]
        a = (
            complex(
                (lon + 79.4031284576122) * 80660.77906857332, (lat - 43.6609264355332) * 111105.63493802775
            )
            * arm.conjugate()
            / abs(arm)
        )
        pt = Point(a.real, a.imag)
        if not region.contains(pt) or noTree.contains(pt) or axis.distance(pt) < 28:
            continue
        if item["TREE_SIZE_DBH"] <= 0:
            continue
        city.append([*xy(pt.x, pt.y), item["TREE_SIZE_DBH"], item["SPECIES_CODE"], item["EWMS_ID"]])
trunks = STRtree([Point(row[:2]) for row in city])
trees = [r for r in trees if len(trunks.query(Point(r[:2]).buffer(2.9))) == 0]
shade = []
for g in chunks(forest.intersection(lawns).difference(noTree.buffer(2))):
    if g.area < 12:
        continue
    a, b, c, d = g.bounds
    for j in range(round(g.area / 14)):
        x, y = rand.uniform(a, c), rand.uniform(b, d)
        if g.contains(Point(x, y)) and not any(abs(q - x) + abs(r - y) < 2.4 for q, r, _ in shade):
            shade.append([*xy(x, y), rand.randrange(11, 33)])
print("city, wood, lawns", len(city), len(shade), len(plants))
write("streets", dict(paving=polys, edges=bounds, trees=trees, city=city, wood=shade, lawns=plants))

print("road, curb, trees", len(polys), len(bounds), len(trees))
