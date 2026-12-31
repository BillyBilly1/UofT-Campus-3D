import { M, group } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { quad } from '../core/geometry.js';
import { approaches } from '../../../simulation/campus/approaches.js';

const line = new M(0x655f55, 0.0214);
const edge = new M(0x938773, 0.0212);
const pavers = [0xb1a795, 0xb7ac9b, 0xafa697, 0xb2a799, 0xb1a695].map((c) => new M(c, 0.0214));
export function entrances() {
  group('Faculties / pavement from doorways to surveyed paths');
  for (const { id, width, points, z } of approaches) {
    const pts = points.map(([x, y]) => new V(x, y, z));
    const normals = [];
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i].sub(pts[i - 1]).unit();
      normals.push(new V(-a.y, a.x));
    }
    // Mitres keep the slab faces continuous even at the angled curb.
    const cross = pts.map((p, i) => {
      const a = normals[Math.max(0, i - 1)],
        b = normals[Math.min(i, normals.length - 1)];
      return a.add(b).scale(1 / (1 + a.x * b.x + a.y * b.y));
    });
    // Meet the herringbone passage instead of bridging it.
    if(id===138845)pts.at(-1).z=.02;
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1],
        b = pts[i],
        c = cross[i - 1],
        d = cross[i];
      const span = b.sub(a),
        diff = d.sub(c);
      const count = Math.max(1, Math.round(span.len() / 1.29));
      const point = (t, v, h = 0) =>
        a
          .add(span.scale(t))
          .add(c.add(diff.scale(t)).scale(v))
          .add(new V(0, 0, h));
      const size = width * 0.5;
      quad(point(0, -size), point(1, -size), point(1, size), point(0, size), line);
      for (const sign of [-1, 1]) {
        const l = sign < 0 ? 0 : 1,
          r = 1 - l;
        const v = size * sign;
        quad(point(l, v, -0.12), point(r, v, -0.12), point(r, v), point(l, v), edge);
      }
      for (let j = 0; j < count; j++) {
        const l = (j + 0.004) / count,
          r = (j + 0.996) / count;
        const bands = width > 3 ? 3 : 2;
        for (let k = 0; k < bands; k++) {
          const u = -size + (width * k) / bands + 0.004,
            v = -size + (width * (k + 1)) / bands - 0.004;
          const surface = pavers[(id + 13 * j + k * k) % pavers.length];
          quad(point(l, u, 0.004), point(r, u, 0.004), point(r, v, 0.004), point(l, v, 0.004), surface);
        }
      }
    }
  }
}
