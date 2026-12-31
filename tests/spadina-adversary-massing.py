"""Reconcile the surveyed footprint with Toronto's 2025 city model.

Set MASSING to the local copy of 3DMassingShapefile_2025_WGS84.shp.
The archive uses Web Mercator for projected shape points. Record ids
below are offsets into that edition. Requires PyShp and Shapely 2.
"""
import json
import math
import os
from collections import Counter
from pathlib import Path
import shapefile
from shapely import Polygon, union_all

output = Path(os.environ.get('EVIDENCE', 'qa/spadina-adversary/facades9'))
rows = json.loads((output / 'inventory.json').read_text())
city = shapefile.Reader(os.environ['MASSING'])
assert city.numRecords == 428184 and abs(city.record(360455).AVG_HEIGHT - 25.1) < .001


def campus(x, y):
    lon = math.degrees(x / 6378137)
    lat = math.degrees(math.atan(math.sinh(y / 6378137)))
    east = (lon + 79.4031284576122) * 80660.77906857332
    north = (lat - 43.6609264355332) * 111105.63493802775
    axis = complex(444.1188778580719, 128.71377430210822)
    point = complex(east, north) * axis.conjugate() / abs(axis)
    return point.real, point.imag


def massing(oid):
    record = city.shapeRecord(oid)
    p = [campus(*q) for q in record.shape.points]
    cuts = list(record.shape.parts) + [len(p)]
    parts = [Polygon(p[a:b]).buffer(0) for a, b in zip(cuts, cuts[1:]) if b-a >= 3]
    return union_all(parts), round(record.record.AVG_HEIGHT, 3)


def compare(item):
    name = str(item['id']).removeprefix('link')
    row = dict(owner=item['key'], label=item['label'], area=item['source'])
    if not name.isnumeric():
        return dict(row, basis='inferred')
    oid = int(name)
    if oid>=city.numRecords:
        return dict(row, basis='OSM', way=oid, surveyHeight=item['h'])
    shape, h = massing(oid)
    dx, dy = (152.17, -961.01) if item['zone'] == 'Chinatown' else (0, 0)
    wall = Polygon([(x+dx, y+dy) for x, y in item['ring']]).buffer(0)
    union = shape.union(wall).area
    intersection = shape.intersection(wall).area
    result = dict(row, basis='2025', oid=oid, height=h, surveyHeight=item['h'],
                centreOffset=round(shape.centroid.distance(wall.centroid), 3),
                iou=round(intersection / union, 5), areaSurvey=round(wall.area, 2),
                areaCity=round(shape.area, 2),
                maxOffset=round(shape.hausdorff_distance(wall), 3))
    if output.name in ('facades10','facades11','facades12','facades13','facades14'):
        result['cityCovered'] = round(intersection / shape.area, 5)
        result['withinCityShape'] = round(intersection / wall.area, 5)
        if oid in (139091, 141689):
            other = {139091: 139095, 141689: 141690}[oid]
            outer, high = massing(other)
            result['adjacent'] = dict(oid=other, height=high,
                uniqueArea=round(shape.difference(outer).area, 3),
                freePerimeter=round(shape.boundary.difference(outer.buffer(.06)).length, 3))
    # Keep both comparisons. The raw OID may identify one roof segment
    # at 70 Spadina, or only part of a consolidated row of storefronts.
    ids = {359979: list(range(359979, 359984)), 140672: [140672, 140673],
           357605: [357605, 360162]}.get(oid)
    if ids:
        parts = [massing(n) for n in ids]
        operation = 'subtract' if oid == 357605 else 'union'
        grouped = (shape.difference(parts[1][0]) if operation == 'subtract'
                   else union_all([g for g, _ in parts]))
        result['combined'] = dict(oids=ids, operation=operation, heights=[z for _, z in parts],
            iou=round(grouped.intersection(wall).area / grouped.union(wall).area, 5),
            centreOffset=round(grouped.centroid.distance(wall.centroid), 3))
    return result


records = [compare(item) for item in rows if item['key'] != 'auc']
direct = [q for q in records if q['basis'] == '2025']
print('owners', len(records), 'direct', len(direct))
print('overlap < 95%', Counter(q['area'] for q in direct if q['iou'] < .95))
for q in sorted(direct, key=lambda t: t['iou'])[:10]:
    print(q['owner'], q['iou'], q['centreOffset'], q['height'], q['surveyHeight'])
metadata = {'source': 'https://open.toronto.ca/dataset/3d-massing/',
            'edition': 2025, 'licence': 'https://open.toronto.ca/open-data-licence/',
            'verticalReference': [{'oid': q, 'height': massing(q)[1]} for q in [360449, 360455]],
            'rows': records}
(output / 'massing.json').write_text(json.dumps(metadata, indent=2, ensure_ascii=False)+'\n')
