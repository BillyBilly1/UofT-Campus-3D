"""Optional authoring tool (Shapely 2). The normal build uses the checked-in
court rings and needs only Node. Run from the project root after moving a road.
"""
import json
import subprocess
from pathlib import Path
from shapely import Polygon, box, get_parts, unary_union
from shapely.geometry.polygon import orient

north, south = json.loads(subprocess.check_output([
    "node", "--input-type=module", "-e",
    "import {northRoads,southRoads} from './src/simulation/spadina.js';"
    "console.log(JSON.stringify([northRoads,southRoads]))"
]))
def envelope(road):
    def point(row, side):
        t, c, half, walk = row
        q = c + side * (half + max(0, walk - .32))
        return (q, t) if road["north"] else (t, q)
    rows = road["points"]
    return Polygon([point(r,-1) for r in rows]+[point(r,1) for r in rows[::-1]]).buffer(0)

def squares(ground):
    l, b, r, t = map(int, ground.bounds)
    outlines = []
    # Keep even large residential yards below the 48 m shared-mesh cutoff.
    for y in range(b-1, t+1, 40):
        for x in range(l-1, r+1, 40):
            for poly in get_parts(box(x,y,x+40,y+40).intersection(ground)):
                if poly.area < .04:
                    continue
                assert not poly.interiors
                edge = orient(poly.simplify(.01)).exterior
                outlines.append([[round(a,3),round(b,3)] for a,b in list(edge.coords)[:-1]])
    return '[\n  '+',\n  '.join(json.dumps(item,separators=(',',':')) for item in outlines)+'\n]'

def replace(file, key, shape):
    p=Path('src/world')/file
    text=p.read_text()
    start=text.index('[',text.index('const '+key+'='))
    end=text.index('];',start)
    p.write_text(text[:start]+squares(shape)+text[end+1:])

# Preserve the parking forecourt beyond Bloor. The school pitch, bridge
# approaches and Dupont gardens already carry their own detailed slabs.
roads=unary_union([envelope(road) for road in north])
annex=box(-120,745.76,325,1459.1).union(box(136.73,733.5,207,745.76))
outer=box(-139,1459.1,326,1912).difference(box(-17,1459.1,265,1776))
replace('campus/spadina-north/ground.js','beds',annex.difference(roads))
replace('campus/spadina-north/ground.js','outer',outer.difference(roads))
yards = box(-222,-687,254,-75).difference(
    unary_union([envelope(r) for r in south]+[box(53.1,-380.6,151.22,-347.31)]))
replace('chinatown/spadina-south/yards.js','blocks',yards)
