"""Measure a survey elevation on a line, in local metres.

Outputs a list of on-plane rings and perpendicular offsets. Planar
outlines are candidates for openings, frames or wall panels. Inspect
the source photographs before assigning any glazing.
"""
from sections import faces
from pathlib import Path
import argparse
import json
from shapely.geometry import Polygon
from shapely import union_all, make_valid

def profile(patches, a, b, floor, max_offset, min_area):
    origin = complex(a[0],a[1])
    tangent = complex(b[0],b[1]) - origin
    length = abs(tangent)
    tangent /= length
    for index, patch in enumerate(patches):
        if not patch or len(patch[0])<3:
            continue
        transformed = [[((complex(x,y)-origin)/tangent, z-floor) for x,y,z in ring] for ring in patch]
        exterior = transformed[0]
        normal = [p.imag for p,h in exterior]
        if min(normal) > max_offset or max(normal)<-max_offset:
            continue
        if max(normal)-min(normal)>.11:
            continue
        if min(p.real for p,h in exterior)<-.25 or max(p.real for p,h in exterior)>length+.25:
            continue
        if max(h for p,h in exterior)<-.3:
            continue
        paths = [[[round(p.real,3),round(z,3)] for p,z in ring] for ring in transformed if len(ring)>2]
        shape = make_valid(Polygon(paths[0],paths[1:]))
        if shape.area<min_area:
            continue
        yield dict(face=index, y=round(sum(normal)/len(normal),4), area=round(shape.area,3),
                   bounds=shape.bounds,rings=paths)

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('id',type=int)
    parser.add_argument('line',type=float,nargs=4)
    parser.add_argument('--floor',type=float,required=True)
    parser.add_argument('--tol',type=float,default=.55)
    parser.add_argument('--area',type=float,default=.01)
    parser.add_argument('--root',type=Path,default=Path('qa/downtown/survey'))
    opt=parser.parse_args()
    patches=faces(opt.root,opt.id)
    rows=profile(patches,opt.line[:2],opt.line[2:],opt.floor,opt.tol,opt.area)
    print(json.dumps(list(rows),separators=(',',':')))

if __name__=='__main__':
    main()
