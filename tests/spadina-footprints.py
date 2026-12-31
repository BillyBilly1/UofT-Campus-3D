"""Optional geometric audit using Shapely 2. All inputs come from the live
metre plans, never from an earlier build or a rendered map."""
import json
import subprocess

from shapely import Polygon, STRtree, unary_union

query = """
import {annexRings} from './src/simulation/campus/annex.js';
import {median} from './src/world/campus/dupont/plan.js';
import {edgeRings} from './src/world/chinatown/spadina-south/edge-plan.js';
import {southRings} from './src/world/chinatown/spadina-south/plan.js';
import {northRoads,southRoads} from './src/simulation/spadina.js';
console.log(JSON.stringify({
    Campus:[annexRings,northRoads,annexRings.indexOf(median)],
    Chinatown:[[...edgeRings,...southRings],southRoads,-1]
}));
"""
plans = json.loads(subprocess.check_output(["node", "--input-type=module", "-e", query]))


def surface(road):
    def edge(row, side):
        station, centre, half_width, _ = row
        point = centre + side * half_width, station
        return point if road["north"] else point[::-1]

    points = road["points"]
    return unary_union([
        Polygon([edge(a, -1), edge(b, -1), edge(b, 1), edge(a, 1)])
        for a, b in zip(points, points[1:])
    ])


def inspect(rings, ways, island):
    plots = [Polygon(row) for row in rings]
    for i, shape in enumerate(plots):
        assert shape.is_valid and shape.area > 0, (i, shape.bounds)
    tree = STRtree(plots)
    overlaps = []
    intrusions = []
    for i, plot in enumerate(plots):
        for j in tree.query(plot):
            if i > j:
                area = plot.intersection(plots[j]).area
                if area:
                    overlaps.append((area, i, int(j)))
    for way in ways:
        ribbon = surface(way)
        for j in tree.query(ribbon):
            if island == j and way['name'] == 'Spadina Rd':
                assert ribbon.covers(plots[j])
                continue
            area = ribbon.intersection(plots[j]).area
            if area:
                intrusions.append((area, way["name"], int(j)))
    a = max(overlaps, default=(0,))
    b = max(intrusions, default=(0,))
    # Separate rounding differences along shared walls from a real overlap.
    assert a[0] <= 1, a
    assert b[0] <= .12, b
    return dict(footprints=len(plots), roads=len(ways), medianExcluded=island >= 0,
                maxWallOverlapM2=round(a[0], 4), maxRoadOverlapM2=round(b[0], 4))


print(json.dumps({zone: inspect(*v) for zone, v in plans.items()}, indent=2))
