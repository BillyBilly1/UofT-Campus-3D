// Ground-to-threshold projection. Each wall is free to be oblique to the
// road. Solve each edge of the path separately against its own cross-section
// so that the corner touching the walk does not leave a sliver of grass.
import { northRoads, sectionAt, annexAprons } from '../../../simulation/spadina.js';
import { v, quad, concrete, stone, ash, band } from './parts.js';
export const doorPaths = [];
import {flowerRoute} from '../../../simulation/campus/flower-route.js';
export {flowerRoute};
export function reach(p, k, maxDistance = 42) {
  const vertical = Math.abs(k.x) > Math.abs(k.y);
  const direction = vertical ? k.x : k.y,
    advance = vertical ? k.y : k.x;
  const pos = vertical ? p.x : p.y,
    station = vertical ? p.y : p.x;
  let closest;
  for (const way of northRoads) {
    if (way.north !== vertical) continue;
    if (station < way.start - 4 || station > way.end + 4) continue;
    let d = 0;
    for (let j = 0; j < 5; j++) {
      const [c, r, w] = sectionAt(way, station - d * advance);
      d = (pos - c - Math.sign(direction) * (r + w - 0.034)) / direction;
    }
    if (
      d < -0.47 ||
      d > maxDistance ||
      station - d * advance < way.start - 0.08 ||
      station - d * advance > way.end + 0.08
    )
      continue;
    if (!closest || closest.d > d) closest = { way, d: Math.max(0.041, d) };
  }
  return closest;
}
// Build in the local frame; the origin and interior direction are used
// exclusively for projecting into the road network. +X is frontage tangent.
export function connection(id, origin, k, x, w, yStart, z = 0.177, material = concrete) {
  const apron=annexAprons[id];
  if(apron){w=apron.width;z=apron.z}
  if(id===360436){
    for(let i=1;i<flowerRoute.length;i++){
      const entry=v(...flowerRoute[i-1]),delta=entry.sub(v(...flowerRoute[i]));
      doorPaths.push({id,entry,k:delta.unit(),width:w,bend:0,road:'Walmer Circle',
        yStart:i===1?yStart:0,d:delta.len(),continuation:i>1});
    }
    return;
  }
  if (id === 357366 || id === 357396) {
    // Carriage house doors open into the service drive between Madison lots.
    const len = apron?.length ?? 3.912;
    const pos = (dx, d) => v(x + dx, -d, z);
    quad(pos(-w / 2, len), pos(w / 2, len), pos(w / 2, yStart), pos(-w / 2, yStart), material);
    return;
  }
  const u = v(k.y, -k.x),
    r = w / 2;
  const point = (a) => origin.add(u.scale(a));
  const shift=id===359857?1.868:0;
  const left = reach(point(x - r+shift), k),
    right = reach(point(x + r+shift), k),
    mid = reach(point(x+shift), k);
  const bend = id === 359841 ? 1.81 : id === 359819 && origin.y < 1393 ? -1.52 : shift;
  doorPaths.push({ id, bend, entry: point(x), k, width: w, yStart, road: mid?.way.name, d: mid?.d });
  if (!mid) return;
  const depth = (q) => (q && q.way === mid.way ? q.d : mid.d);
  const a = depth(left),
    b = depth(right);
  if (Math.max(a, b) < yStart - 0.02) return;
  // A chord between the two edge intersections clips Walmer Circle at
  // 35 Walmer. Keep every sidewalk vertex crossed by a path in its apron.
  // Project those vertices into the path frame, including skewed frontages.
  const cuts = [0, 0.053, 0.947, 1];
  const pt = point(x);
  if (!bend && left?.way === mid.way && right?.way === mid.way) {
    const north = mid.way.north,
      dir = Math.sign(north ? k.x : k.y);
    for (const [station, c, radius, sidewalk] of mid.way.points) {
      const edge = c + dir * (radius + sidewalk - 0.034);
      const delta = (north ? v(edge, station) : v(station, edge)).sub(pt);
      const t = 0.5 + (delta.x * u.x + delta.y * u.y) / w;
      if (t > 0.0001 && t < 0.9999 && cuts.every((f) => Math.abs(f - t) > 0.0001)) cuts.push(t);
    }
  }
  cuts.sort((a, b) => a - b);
  const depths = new Map(
    cuts.map((t) => [t, cuts.length > 4 ? depth(reach(point(x - r + w * t), k)) : a + t * (b - a)]),
  );
  const pos = (t, s, h = z) => v(x - r + w * t + bend * s, -((1 - s) * yStart + s * depths.get(t)), h);
  const n = Math.max(1, Math.round((mid.d - yStart) / 1.37));
  for (let i = 1; i < cuts.length; i++) {
    const t = cuts[i - 1],
      q = cuts[i];
    const edge = t < 0.053 || q > 0.947;
    quad(pos(t, 1), pos(q, 1), pos(q, 0), pos(t, 0), edge ? stone : material);
    if (edge) continue;
    for (let j = 1; j < n; j++) {
      const low = (j - 0.006) / n,
        high = (j + 0.006) / n;
      quad(pos(t, high, z + 0.003), pos(q, high, z + 0.003), pos(q, low, z + 0.003), pos(t, low, z + 0.003), ash);
    }
  }
  for (const t of [0, 1]) quad(pos(t, 0, 0.108), pos(t, 1, 0.108), pos(t, 1), pos(t, 0), band);
}
