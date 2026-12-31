// Offline construction. Intersect convex faces with every change of
// longitudinal grade before triangulation. The offset above rise is
// linear along an edge. Keep kerb walls, paint and ramps on that surface.
import { heights, rise } from '../../../../simulation/campus/yonge-profile.js';
import { v } from '../../buildings/bloor/detail.js';

export function onGrade(points, emit) {
  let lo = Infinity, hi = -Infinity;
  for (const p of points) {
    lo = Math.min(lo, p.y);
    hi = Math.max(hi, p.y);
  }
  let face = points;
  function draw(q) {
    if (q.length === 4) return emit(q);
    for (let i = 2; i < q.length; ++i) emit([q[0], q[i-1], q[i], q[i]]);
  }
  for (const [y, z] of heights) {
    if (hi <= y + 1e-7) break;
    if (lo >= y - 1e-7) continue;
    const south = [], north = [];
    if (face[2] === face[3]) face = face.slice(0, 3);
    for (let i = 0; i < face.length; ++i) {
      const a = face[i], b = face[(i+1) % face.length];
      const s = a.y - y, t = b.y - y;
      if (s <= 1e-7) south.push(a);
      if (s >= -1e-7) north.push(a);
      if ((s < -1e-7 && t > 1e-7) || (s > 1e-7 && t < -1e-7)) {
        const f = s / (s-t);
        const p = v(a.x + f*(b.x-a.x), y, z + (1-f)*(a.z-rise(a.y)) + f*(b.z-rise(b.y)));
        south.push(p);
        north.push(p);
      }
    }
    draw(south);
    face = north;
  }
  draw(face);
}
