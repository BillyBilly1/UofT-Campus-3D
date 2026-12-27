// Folded galvanised duct. Register corners on the centreline so the
// inside and outside of every elbow meet without a box poking through.
import { M, quad, wall } from './cast.js';
const fold = new M(0xbec1be, 0.51);
const side = new M(0x9c9e9c, 0.43);
const flange = new M(0xd4d3cd, 0.34);
const foot = new M(0x686962, 0.24);

export function duct(points, roof, span = 0.923, height = 0.727, stand = 0.496) {
  const runs = points.slice(1).map((b, i) => wall(points[i], b));
  const half = span / 2,
    z = roof + stand,
    h = z + height;
  const turn = (i) => {
    if (i === 0 || i === runs.length) return 0;
    const a = runs[i - 1].u,
      b = runs[i].u;
    return (half * (a.x * b.y - a.y * b.x)) / (1 + a.x * b.x + a.y * b.y);
  };
  runs.forEach((f, i) => {
    const l = turn(i),
      r = turn(i + 1),
      w = f.width;
    const p = (s, end, t) => f.at(end ? w - s * r : s * l, t, s * half);
    quad(p(-1, 0, h), p(-1, 1, h), p(1, 1, h), p(1, 0, h), fold);
    quad(p(1, 0, z), p(1, 1, z), p(-1, 1, z), p(-1, 0, z), side);
    for (const s of [-1, 1]) {
      const a = +(s > 0),
        b = 1 - a;
      quad(p(s, a, z), p(s, b, z), p(s, b, h), p(s, a, h), side);
    }
    if (!i) f.ledge(-0.07, 0.044, z - 0.024, h + 0.018, -half - 0.029, half + 0.029, flange);
    if (i === runs.length - 1)
      f.ledge(w - 0.044, w + 0.07, z - 0.024, h + 0.018, -half - 0.029, half + 0.029, flange);
    const n = Math.max(1, Math.ceil((w - Math.abs(l) - Math.abs(r)) / 1.357));
    for (let j = 0; j < n; j++) {
      const x = Math.abs(l) + ((w - Math.abs(l) - Math.abs(r)) * (j + 0.5)) / n;
      if (w < Math.abs(l) + Math.abs(r) + 0.109) break;
      f.ledge(x - 0.026, x + 0.026, z - 0.037, h + 0.034, -half - 0.034, half + 0.034, flange);
      if (j % 2 === 0) {
        f.ledge(x - 0.109, x + 0.109, roof, roof + 0.077, -half - 0.092, half + 0.092, foot);
        f.ledge(x - 0.055, x + 0.055, z - 0.11, z - 0.032, -half - 0.062, half + 0.062, side);
        for (const d of [-half + 0.1, half - 0.1])
          f.ledge(x - 0.047, x + 0.047, roof + 0.039, z - 0.093, d - 0.044, d + 0.044, side);
      }
    }
  });
}
