#!/usr/bin/env python3
"""Offline check of Bloor side-street footprints against Toronto's One Address data.

Run without arguments to recheck the checked-in municipal subset. Supply
--city FILE with the original Address Points - 4326.csv for the city-wide
selection and byte comparison, adding --write to rebuild only the two tables.
See docs/bloor-side-addresses.md for sources, scope and interpretation.
"""
import argparse
import csv
import hashlib
import io
import json
import math
import re
import subprocess
from collections import Counter, defaultdict
from pathlib import Path
from typing import NamedTuple

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "docs"
POINTS = DOCS / "bloor-side-points.csv"
REPORT = DOCS / "bloor-side-addresses.csv"
FIELDS = ("ADDRESS_POINT_ID", "ADDRESS_FULL", "LINEAR_NAME_FULL", "ADDRESS_CLASS",
          "MAINT_STAGE", "ADDRESS_POINT_ID_LINK", "longitude", "latitude")
CITY_DIGEST = "8327392fee106de3bacbc179133cd32a95fdb14aa98d5adcc99b4bbfffd934a1"
# Coordinates of the source rings are in centimetres. Keep a slightly wider
# box for negative examples and possible rounding changes along the boundary.
BOX_PAD = .02
BOUNDARY = .01


def require(condition, message):
    if not condition:
        raise ValueError(message)


class Shape(NamedTuple):
    number: int
    source: str
    street_hint: str
    ring: list
    bounds: tuple
    file: str

    def candidate(self, x, y):
        a, b, c, d = self.bounds
        return a - BOX_PAD <= x <= c + BOX_PAD and b - BOX_PAD <= y <= d + BOX_PAD


class Address(NamedTuple):
    key: int
    full: str
    street: str
    kind: str
    stage: str
    parent: int
    lon: str
    lat: str

    @property
    def xy(self):
        # Campus axes from tools/collect.js, before rounding.
        e = (float(self.lon) + 79.4031284576122) * 80660.77906857332
        n = (float(self.lat) - 43.6609264355332) * 111105.63493802775
        a, b = 444.1188778580719, 128.71377430210822
        r = math.hypot(a, b)
        return (e * a + n * b) / r, (n * a - e * b) / r

    @classmethod
    def read(cls, row, lon, lat):
        return cls(int(row[FIELDS[0]]), row[FIELDS[1]], row[FIELDS[2]], row[FIELDS[3]],
                   row[FIELDS[4]], int(row[FIELDS[5]] or 0), str(lon), str(lat))


def edges(ring):
    return zip(ring, ring[1:] + ring[:1])


def cross(a, b, p):
    return (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])


def cm(p):
    # Exactly Math.round, including for negative positions.
    return tuple(math.floor(t * 100 + .5) for t in p)


def validate(ring):
    grid = [cm(p) for p in ring]
    require(len(set(grid)) == len(grid) >= 3, "duplicate or missing vertices")
    require(all(abs(q / 100 - x) < 1e-9 for p in ring for q, x in zip(cm(p), p)),
            "outline no longer on centimetre grid")
    # Non-adjacent edges of a simple ring must be disjoint.
    for i, (a, b) in enumerate(edges(grid)):
        for c, d in list(edges(grid))[i+1:]:
            if a in (c, d) or b in (c, d):
                continue
            if any(max(a[k], b[k]) < min(c[k], d[k]) or max(c[k], d[k]) < min(a[k], b[k])
                   for k in (0, 1)):
                continue
            require(cross(a, b, c) * cross(a, b, d) > 0 or cross(c, d, a) * cross(c, d, b) > 0,
                    "self-intersecting outline")


def load_shapes():
    # Import only two arrays. Do not execute building generators or read a
    # mutable scene ID. Model polygons omitted from the ledger stay omitted.
    query = """
import {backs} from './src/world/campus/buildings/bloor/backs.js';
import {beyond} from './src/world/campus/buildings/bloor/deeper.js';
console.log(JSON.stringify({'backs.js':backs,'deeper.js':beyond}));
"""
    arrays = json.loads(subprocess.check_output(
        ["node", "--input-type=module", "-e", query], cwd=ROOT))
    all_shapes = {}
    for file, data in arrays.items():
        for number, height, ring in data:
            require(number not in all_shapes, "duplicate source ID")
            all_shapes[number] = file, height, ring
    shapes = {}
    with (DOCS / "bloor-side-work.csv").open(encoding="utf-8-sig", newline="") as f:
        for row in csv.DictReader(f):
            i = int(row["轮廓编号"])
            require(i not in shapes, f"duplicate ledger ID {i}")
            file, height, ring = all_shapes[i]
            validate(ring)
            xs, ys = zip(*ring)
            require(len(ring) == int(row["轮廓边数"]) and abs(height - float(row["量体高度m"])) < .006
                    and abs(sum(xs)/len(xs) - float(row["中心X"])) < .00501
                    and abs(sum(ys)/len(ys) - float(row["中心Y"])) < .00501, f"ledger drift {i}")
            bounds = (min(xs), min(ys), max(xs), max(ys))
            shapes[i] = Shape(i, row["来源"], row["街道方向索引"], ring, bounds, file)
    require(len(shapes) == 239 and sum(i > 0 for i in shapes) == 198, "review extent changed")
    return shapes


def extract(city, shapes):
    """Keep candidates only, then follow the municipality's explicit parent links."""
    digest = hashlib.sha256()
    with city.open("rb") as f:
        for piece in iter(lambda: f.read(1024 * 1024), b""):
            digest.update(piece)
    require(digest.hexdigest() == CITY_DIGEST, "use the dated municipal CSV in the study")
    bounds = list(zip(*(p.bounds for p in shapes.values())))
    box = Shape(0, "", "", [], (min(bounds[0]), min(bounds[1]), max(bounds[2]), max(bounds[3])), "")
    points = {}
    ids = set()
    with city.open(encoding="utf-8-sig", newline="") as f:
        reader = csv.reader(f)
        fields = next(reader)
        pos = [fields.index(name) for name in FIELDS[:6]]
        geo = fields.index("geometry")
        for row in reader:
            key = int(row[pos[0]])
            require(key not in ids, f"city point ID repeated {key}")
            ids.add(key)
            # Preserve the published decimal strings when exporting the study.
            geom = json.loads(row[geo], parse_float=str)
            coords = geom["coordinates"]
            if geom["type"] == "MultiPoint":
                require(len(coords) == 1, f"multiple coordinates at {key}")
                coords = coords[0]
            else:
                require(geom["type"] == "Point", "unexpected geometry")
            p = Address(key, *(row[j] for j in pos[1:5]), int(row[pos[5]] or 0), *coords)
            x, y = p.xy
            if box.candidate(x, y) and any(s.candidate(x, y) for s in shapes.values()):
                points[key] = p
    print(f"City snapshot: {len(ids)} points, {len(points)} inside expanded rectangular envelopes.")
    # Parent locations can be outside the footprint. Include the Howland 5R
    # negative control by ID. It receives exactly the same spatial test.
    while True:
        need = {p.parent for p in points.values() if p.parent} | {14200366}
        need.difference_update(points)
        if not need:
            break
        require(need <= ids, f"absent municipal parent IDs {need - ids}")
        with city.open(encoding="utf-8-sig", newline="") as f:
            reader = csv.reader(f)
            next(reader)
            for row in reader:
                if int(row[pos[0]]) not in need:
                    continue
                item = dict(zip(fields, row))
                coords = json.loads(row[geo], parse_float=str)["coordinates"]
                if isinstance(coords[0], list):
                    require(len(coords) == 1, "unexpected multipoint")
                    coords = coords[0]
                p = Address.read(item, *coords)
                points[p.key] = p
                need.remove(p.key)
                if not need:
                    break
    return points


def load_points():
    points = {}
    with POINTS.open(encoding="utf-8-sig", newline="") as f:
        for row in csv.DictReader(f):
            p = Address.read(row, row["longitude"], row["latitude"])
            require(p.key not in points, f"duplicate study ID {p.key}")
            points[p.key] = p
    return points


def land_ids(points):
    roots = {}
    for p in points.values():
        seen = {p.key}
        leaf = p
        while leaf.parent:
            require(leaf.parent not in seen, f"cycle at {leaf.key}")
            seen.add(leaf.parent)
            leaf = points[leaf.parent]
        require(leaf.kind == "L", f"chain terminates at {leaf.kind}, point {leaf.key}")
        roots[p.key] = leaf.key
    return roots


def locate(point, ring):
    """Winding number at original precision and independent parity on the cm grid."""
    x, y = point
    winding = 0
    gap = float("inf")
    for a, b in edges(ring):
        t = cross(a, b, point)
        if a[1] <= y < b[1] and t > 0:
            winding += 1
        if b[1] <= y < a[1] and t < 0:
            winding -= 1
        u, v = b[0] - a[0], b[1] - a[1]
        f = ((x - a[0]) * u + (y - a[1]) * v) / (u*u + v*v)
        f = min(1, max(0, f))
        gap = min(gap, math.hypot(x - a[0] - f*u, y - a[1] - f*v))
    require(abs(winding) <= 1, "invalid winding")
    x, y = cm(point)
    odd, edge = False, False
    for a, b in edges([cm(p) for p in ring]):
        t = cross(a, b, (x, y))
        if t == 0 and min(a[0], b[0]) <= x <= max(a[0], b[0]) and min(a[1], b[1]) <= y <= max(a[1], b[1]):
            edge = True
        if (a[1] > y) != (b[1] > y) and ((t > 0) == (b[1] > a[1])):
            odd = not odd
    if gap <= BOUNDARY or edge or odd != bool(winding):
        return "edge", gap
    return ("inside" if odd else "outside"), gap


def joined(values):
    return " | ".join(str(v) for v in dict.fromkeys(values))


def calculate(shapes, points):
    roots = land_ids(points)
    rows = [list(FIELDS) + ["地块级点ID", "X", "Y", "保留原因", "面内轮廓", "对应边距m", "临界轮廓"]]
    inside, boundary, overlaps = defaultdict(list), defaultdict(list), defaultdict(list)
    outside = Counter()
    for key, p in sorted(points.items()):
        xy = p.xy
        x, y = (x / 100 for x in cm(xy))
        hits, edges, gaps = [], [], []
        candidate = False
        for i, shape in shapes.items():
            if not shape.candidate(*xy):
                continue
            candidate = True
            status, gap = locate(xy, shape.ring)
            if status == "inside":
                inside[i].append(p)
                hits.append(i)
                gaps.append(f"{gap:.4f}")
            elif status == "edge":
                boundary[i].append(key)
                edges.append(i)
            else:
                outside[i] += 1
        if len(hits) > 1:
            for i in hits:
                overlaps[i].append(key)
        reason = "包围盒" if candidate else "5R 对照" if key == 14200366 else "上级链"
        rows.append([*p[:5], p.parent or "", p.lon, p.lat, roots[key], f"{x:.2f}", f"{y:.2f}",
                     reason, joined(hits), joined(gaps), joined(edges)])
    report = [["轮廓编号", "轮廓来源", "轮廓文件", "地址点结果", "面内点数", "门牌数", "地块级点数",
               "市政街道", "市政门牌", "面内点ID", "地块级点ID", "地址类型", "预留点ID", "同点跨轮廓ID",
               "临界点ID", "包围盒内排除点数", "方向索引比对", "原方向索引_仅供查错"]]
    for i, shape in shapes.items():
        def address_order(p):
            digits = re.match(r"[0-9]+", p.full)
            return p.street, int(digits[0]) if digits else 0, p.full, p.key

        ps = sorted(inside[i], key=address_order)
        sites = {roots[p.key] for p in ps}
        names = {p.full for p in ps}
        streets = {p.street for p in ps}
        if not ps:
            result = "仅临界" if boundary[i] else "未命中"
        elif len(sites) > 1:
            result = "多地块级点"
        elif len(names) > 1:
            result = "同地块多门牌"
        elif len(ps) > 1:
            result = "同门牌多点"
        else:
            result = "单点"
        compare = "无点不判"
        if streets:
            agree = [st in shape.street_hint.split(" / ") or
                     (shape.street_hint == "Bloor St" and st in ("Bloor St W", "Bloor St E"))
                     for st in streets]
            compare = "相符" if all(agree) else "部分相符" if any(agree) else "不符"
        report.append([i, shape.source, shape.file, result, len(ps), len(names), len(sites),
                       joined(p.street for p in ps), joined(p.full for p in ps), joined(p.key for p in ps),
                       joined(roots[p.key] for p in ps), joined(p.kind for p in ps),
                       joined(p.key for p in ps if p.stage != "REGULAR"),
                       joined(overlaps[i]), joined(boundary[i]), outside[i], compare, shape.street_hint])
    for k in (3, 16):
        print(report[0][k], dict(Counter(r[k] for r in report[1:])))
    print(f"{len(points)} source points. {sum(map(len, inside.values()))} hits, "
          f"{sum(map(len, boundary.values()))} boundary, {sum(map(len, overlaps.values()))} incidences on overlapping rings.")
    return rows, report


def validate_controls(rows):
    expected = {
        357499: [11034707, 14208679, 14208678, 14208677],
        360077: [11034673, 11034674], 357887: [30000128],
        357681: [11034675, 30023713, 30023714, 14208676, 30023716, 30023717],
        357528: [11034676, 11034677], -307222160: [8408615, 8408616, 8408618, 8408620]
    }
    ids = {r[0]: set(r[9].split(" | ")) for r in rows[1:]}
    for i, keys in expected.items():
        require(set(map(str, keys)) <= ids[i] and "14200366" not in ids[i], f"control failure {i}")


def encoded(rows):
    out = io.StringIO(newline="")
    csv.writer(out, lineterminator="\n").writerows(rows)
    return out.getvalue().encode("utf-8-sig")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--city", type=Path, help="original Address Points - 4326.csv")
    parser.add_argument("--write", action="store_true", help="replace the two study tables")
    args = parser.parse_args()
    if args.write and not args.city:
        parser.error("a complete --city CSV is required for --write")
    shapes = load_shapes()
    points = extract(args.city, shapes) if args.city else load_points()
    rows, report = calculate(shapes, points)
    validate_controls(report)
    for file, table in [(POINTS, rows), (REPORT, report)]:
        data = encoded(table)
        if args.write:
            file.write_bytes(data)
        require(data == file.read_bytes(), f"mismatch in {file.name}")
        print(file.name, len(table) - 1, "OK")


if __name__ == "__main__":
    main()
