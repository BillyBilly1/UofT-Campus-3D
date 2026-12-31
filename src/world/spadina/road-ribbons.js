import {walkWidth} from '../../simulation/spadina-beverley.js';
// Offline only. Each pair of measured stations bounds one convex road
// trapezoid. Subtract the preceding roads instead of drawing stacked panels
// through a junction. The footway is subordinate to *all* carriageways.
import { V } from '../../engine/geometry/math.js';
import { difference } from './corridor-lots.js';
import { sectionAt, corners, roundCorner } from '../../simulation/spadina.js';

export function bounds(poly) {
  const xs = poly.map(p => p[0]), ys = poly.map(p => p[1]);
  return { poly, l: Math.min(...xs), r: Math.max(...xs), b: Math.min(...ys), t: Math.max(...ys) };
}
const touches = (a, b) => a.l < b.r && b.l < a.r && a.b < b.t && b.b < a.t;
function cells(box, visit) {
  for (let x = Math.floor(box.l / 12); x <= Math.floor(box.r / 12); x++)
    for (let y = Math.floor(box.b / 12); y <= Math.floor(box.t / 12); y++) visit(x * 10000 + y);
}
function outline(road, a, b, full) {
  function point(t, s) {
    const [c, r, width] = sectionAt(road, t);
    const w=walkWidth(road,t,s,width);
    const margin = w ? roundCorner(corners(road, t, s)) : 0;
    const walk = full && w && corners(road, (a + b) / 2, s) >= 0;
    const d = c + s * (r + (walk ? Math.max(w, margin + .26) : margin));
    return road.north ? [d, t] : [t, d];
  }
  const poly = [point(a,-1), point(a,1), point(b,1), point(b,-1)];
  return bounds(road.north ? poly : poly.reverse());
}
export function indexRibbons(plans) {
  const grid = new Map();
  const rank = r => r.main ? 2 : r.name === 'Dupont St' || r.name === 'Queen St W' ? 1 : 0;
  let priority = 0;
  for (const { road, rows } of [...plans].sort((a,b) => rank(b.road) - rank(a.road))) {
    for (const row of rows) {
      row.road = road;
      row.priority = priority;
      row.lane = outline(road, row.a, row.b, false);
      row.full = outline(road, row.a, row.b, true);
      cells(row.full, key => {
        if (!grid.has(key)) grid.set(key, []);
        grid.get(key).push(row);
      });
    }
    priority++;
  }
  return (row) => {
    const nearby = new Set();
    cells(row.full, key => {
      for (const other of grid.get(key)) {
        if (other.road !== row.road && touches(row.full, other.full)) nearby.add(other);
      }
    });
    const lane = [], walk = [];
    for (const other of nearby) {
      if (other.priority < row.priority) {
        lane.push(other.lane);
        walk.push(other.full);
      } else walk.push(other.lane);
    }
    return { lane, walk };
  };
}

// Clip each original triangle separately to preserve the linear gradient
// on dropped kerbs and return ramps. Vertical faces project to a line and
// are clipped by the same half planes as their adjoining deck.
export function trim(points, masks, emit) {
  if (!masks.length) return emit(points);
  const xy = points.map(p => [p.x,p.y,p.z]);
  const box = bounds(xy);
  let pieces;
  for (const mask of masks) {
    if (!touches(box, mask)) continue;
    pieces ??= [[xy[0],xy[1],xy[2]], [xy[0],xy[2],xy[3]]];
    pieces = pieces.flatMap(p => difference(p, mask.poly));
    if (!pieces.length) return;
  }
  if (!pieces) return emit(points);
  for (const poly of pieces) {
    // The packet builder stores Float32 positions. Check after rounding,
    // since two close intersections can collapse onto the same point.
    const q = poly.map(p => new V(...p.map(Math.fround)));
    for (let i = 2; i < q.length; i++) {
      const a = q[0], b = q[i-1], c = q[i];
      const normal = b.sub(a).cross(c.sub(a));
      if (normal.len() > 1e-7 && (normal.z > 0 || Math.abs(normal.z) < normal.len() * .01)) emit([a,b,c,c]);
    }
  }
}
