// Surface routes use the district raster. Route the overlapping underground
// floor separately, then join the paths at the head of a single open flight.
// Never jump directly between two overlapping XYs.
import { V } from '../../engine/geometry/math.js';
import { island, hall, mouths, mouthAt, stationBarrier, stationLevel, inStation } from './museum.js';

export const platformView = { x: 938.25, y: 322.75, floor: island };
export const concourseView = { x: 931.5, y: 453.25, floor: hall };
export const destination = (x, y) => [platformView, concourseView].find((p) => p.x === x && p.y === y);

function underground(start, end) {
  const stride = 128,
    rows = 704;
  const key = (x, y) => Math.round((x - 924) * 4) + stride * Math.round((y - 292) * 4);
  const point = (i) => new V((i % stride) * 0.25 + 924, Math.floor(i / stride) * 0.25 + 292);
  const open = (p) => inStation(p.x, p.y) && stationBarrier(p.x, p.y, island) === false;
  const nearest = (p) => {
    const i = key(p.x, p.y);
    for (const d of [0, -1, 1, stride, -stride, stride + 1, stride - 1, 1 - stride, -1 - stride]) {
      const q = point(i + d);
      if (open(q) && open(p.add(q.sub(p).scale(0.5)))) return i + d;
    }
    return -1;
  };
  const from = nearest(start),
    to = nearest(end);
  if (from < 0 || to < 0) return null;
  const parent = new Int32Array(stride * rows),
    queue = new Int32Array(stride * rows);
  parent[from] = -1;
  queue[0] = from;
  let n = 1;
  for (let k = 0; k < n && !parent[to]; k++) {
    const i = queue[k],
      p = point(i);
    const h = stationLevel(p.x, p.y, island);
    for (const d of [-stride, stride, -1, 1]) {
      const j = i + d;
      if (parent[j]) continue;
      const q = point(j);
      if (!open(q) || Math.abs(stationLevel(q.x, q.y, island) - h) > 0.21) continue;
      parent[j] = i;
      queue[n++] = j;
    }
  }
  if (!parent[to]) return null;
  const route = [end];
  let last = 0;
  for (let i = to; i !== from; i = parent[i]) {
    if (last !== i - parent[i]) route.push(point(i));
    last = i - parent[i];
  }
  route.push(point(from), start);
  return route.reverse();
}
export function stationRoute(guide, route, p, from, to) {
  const shaft = mouthAt(p.x, p.y);
  const inside = p.floor < -0.48 && (inStation(p.x, p.y) || shaft);
  const goal = destination(to.x, to.y);
  if (!inside && !goal) return null;
  let path;
  if (shaft?.name && inside) {
    const a = new V(shaft.x, shaft.y - 1.03 * shaft.dir);
    if (goal) {
      if (!stationRoute(guide, route, { x: a.x, y: a.y, floor: 0 }, a, to)) return false;
    } else if (!guide.path(a, to, route)) return false;
    path = [from, a, ...route.points];
  } else if (inside && goal) {
    path = underground(from, to);
  } else {
    const outside = inside ? to : from;
    const options = mouths
      .slice(0, 3)
      .sort((a, b) => Math.hypot(a.x - outside.x, a.y - outside.y) - Math.hypot(b.x - outside.x, b.y - outside.y));
    for (const f of options) {
      const lip = new V(f.x, f.y + 0.37 * f.dir),
        join = new V(f.x, f.y - 1.03 * f.dir);
      const tunnel = underground(inside ? from : to, lip);
      if (!tunnel) continue;
      if (inside && guide.path(join, to, route)) path = tunnel.concat(route.points);
      if (!inside && guide.path(from, join, route)) path = route.points.concat([join], tunnel.reverse());
      if (path) break;
    }
  }
  if (!path) return false;
  route.reset();
  for (const q of path) {
    const last = route.points.at(-1);
    if (last && q.sub(last).len() < 0.001) continue;
    if (last) route.length += q.sub(last).len();
    route.points.push(q);
  }
  if (goal) route.points.at(-1).floor = goal.floor;
  return route.active();
}
