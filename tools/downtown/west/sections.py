"""Measure AGO and OCAD in the City of Toronto 2026 multipatch survey.

Run after tools/downtown/patch_index.py. Coordinates are local Campus metres.
Intersect the 3D mesh with planes. Do not treat the lowest vertices of an
extruded foundation as a ground or blanket the Sharp undercroft with a hull.
Requires Shapely 2.
"""
from pathlib import Path
import json, argparse
from shapely import line_merge, simplify, union_all
from shapely.geometry import LineString, box

def faces(base, building):
    index = json.loads((base/'patches.json').read_text())
    row = max((v for v in index if str(v['id']) == str(building)),key=lambda v:v['faces'])
    with (base/row['file']).open('rb') as f:
        f.seek(row['offset'])
        _, tags, patches = json.loads(f.read(row['size']))
    assert str(tags['buildingid']) == str(building)
    return patches

def section(patches, axis, value):
    other = [i for i in range(3) if i != axis]
    paths = []
    for patch in patches:
        for ring in patch:
            intersections = []
            for i, a in enumerate(ring):
                b = ring[i-1]
                if (a[axis] < value) == (b[axis] < value):
                    continue
                t = (value-a[axis]) / (b[axis]-a[axis])
                intersections.append([round(a[k]+(b[k]-a[k])*t,3) for k in other])
            intersections.sort()
            for a,b in zip(intersections[::2],intersections[1::2]):
                if a != b:
                    paths.append(LineString((a,b)))
    return paths

def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('building',type=int,help='2026 municipal building ID')
    p.add_argument('axis',choices=['x','y','z'])
    p.add_argument('distances',type=float,nargs='+')
    p.add_argument('--bounds',type=float,nargs=4)
    p.add_argument('--root',type=Path,default=Path('qa/downtown/survey'))
    p.add_argument('--min-length',type=float,default=.12)
    p.add_argument('--tolerance',type=float,default=.02)
    args = p.parse_args()
    patches = faces(args.root, args.building)
    out = {}
    for value in args.distances:
        geom = union_all(section(patches,'xyz'.index(args.axis),value))
        if args.bounds:
            geom = geom.intersection(box(*args.bounds))
        merged = simplify(line_merge(geom),args.tolerance)
        out[value] = [list(c.coords) for c in getattr(merged,'geoms',[merged]) if c.length>=args.min_length]
    print(json.dumps(out, separators=(',',':')))

if __name__=='__main__':
    main()
