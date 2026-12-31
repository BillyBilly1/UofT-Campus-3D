"""Confront the street survey with City of Toronto One Address and 3D Massing.
MASSING points to the 2025 city file and ONE_ADDRESS to the original CSV.
Address matches here are geometric observations, not tenant assignments.
"""
import csv
import json
import os
from pathlib import Path
from shapely import Point, Polygon, STRtree
from math import degrees, sinh, atan
import shapefile

folder = Path('qa/spadina-adversary')
axis = complex(444.1188778580719, 128.71377430210822)
rotate = axis.conjugate() / abs(axis)


def project(lon, lat):
    p = complex((lon + 79.4031284576122)*80660.77906857332,
                (lat - 43.6609264355332)*111105.63493802775)*rotate
    return [round(p.real, 3), round(p.imag, 3)]


def plans(record):
    shape = record.shape
    cuts = list(shape.parts)+[len(shape.points)]
    return [[project(degrees(x/6378137), degrees(atan(sinh(y/6378137))))
             for x, y in shape.points[a:b]] for a, b in zip(cuts, cuts[1:])]


def address_points():
    with open(os.environ['ONE_ADDRESS'], encoding='utf-8-sig') as file:
        for row in csv.DictReader(file):
            try:
                lon, lat = json.loads(row['geometry'])['coordinates'][0]
            except (IndexError, TypeError, KeyError, ValueError):
                continue
            if -79.418 < lon < -79.381 and 43.64 < lat < 43.682:
                yield [*project(lon, lat), row['ADDRESS_FULL'], int(row['ADDRESS_POINT_ID'])]


points = list(address_points())
geo = [Point(*p[:2]) for p in points]
tree = STRtree(geo)
masses = shapefile.Reader(os.environ['MASSING'])
assert masses.numRecords == 428184 and abs(masses.record(360455).AVG_HEIGHT-25.1) < .001
revision = os.environ.get("SURVEY_ROUND", "facades12")
inventory = json.loads((folder/revision/'inventory.json').read_text())
source = json.loads((folder/revision/'massing.json').read_text())
rows = {v['owner']: v for v in source['rows']}
out = {}
for item in inventory:
    key = item['key']
    if key not in rows:
        continue
    row = rows[key]
    dx, dy = (152.17, -961.01) if item['zone'] == 'Chinatown' else (0, 0)
    ring = [[round(x+dx, 3), round(y+dy, 3)] for x, y in item['ring']]
    wall = Polygon(ring).buffer(0)
    # An address on the opposite side of a party wall isn't evidence for this building.
    found = sorted([points[n] for n in tree.query(wall, predicate='covers')], key=lambda p: p[2])
    city = plans(masses.shapeRecord(row['oid'])) if 'oid' in row else []
    out[key] = dict(wall=ring, city=city, points=found)
assert len(rows) == len(out)
dest = folder/'west10'
dest.mkdir(exist_ok=True)
(dest/'plans.json').write_text(json.dumps(out, ensure_ascii=False, separators=(',', ':')))
print(len(out), 'owners,', sum(len(r['points']) for r in out.values()), 'address points,',
      sum(bool(r['points']) for r in out.values()), 'with internal address points')
