// Detail shared by the elevations along St Thomas. Dimensions in metres.
// The outside of a counterclockwise ring faces -Y in each local frame.
import {
  M,
  B,
  X,
  Y,
  v,
  span,
  face,
  panel,
  lead,
  ash,
  glazing,
  quad,
  tri,
  rod,
  cream,
  charcoal,
} from '../bloor/detail.js';
import { plate } from '../park-east/common.js';
export { plate };
export * from '../bloor/detail.js';
export const brown = new M(0x71473b, 0.0215),
  terra = new M(0x99482e, 0.0215),
  stone = new M(0xb3a597, 0.0216),
  teal = new M(0x226359, 0.33),
  bronze = new M(0x463d37, 0.4),
  pale = new M(0xd6cec2, 0.0216),
  iron = new M(0x3d4648, 0.34);
export const rect = (x, y, r, t) => [
  [x, y],
  [r, y],
  [r, t],
  [x, t],
];
export function perimeter(ring, fn) {
  ring.forEach((a, i) => span(a, ring[(i + 1) % ring.length], (w) => fn(w, i)));
}
export function crown(ring, z, m = lead, h = 0.26) {
  plate(ring, z, ash);
  perimeter(ring, (w) => B(-0.02, -0.069, z - h, w + 0.02, 0.1, z + 0.046, m));
}
// Window units and recessed shadow boxes. Floors, vertical piers and
// spandrels are laid out separately by each building, including the corners.
const rooms = [0x444744, 0x474c50, 0x65564e, 0x373d42, 0x505051, 0x414648].map(
  (c, i) => new M(c, 0.37911 + i * 0.00008),
);
export function lights(a, b, z, h, div = 2, m = iron, y = 0, d = 0.95) {
  const depth = y + d;
  panel(a, b, depth, z, h, rooms[Math.abs(Math.floor(7 * z + 23 * a + 3 * b)) % 6]);
  face(v(a, y, z), X.scale(b - a), Y.scale(d), ash);
  face(v(a, y, h), Y.scale(d), X.scale(b - a), lead);
  face(v(a, y, z), Y.scale(d), v(0, 0, h - z), lead);
  face(v(b, y, z), v(0, 0, h - z), Y.scale(d), lead);
  panel(a, b, y + 0.139, z, h, glazing(-7));
  for (let j = 1; j < div; j++) {
    const u = a + (j * (b - a)) / div;
    panel(u - 0.037, u + 0.037, y + 0.1, z, h, m);
  }
  if (h - z > 1.8) panel(a, b, y + 0.097, h - 0.56, h - 0.495, m);
}
export function hip(x, y, u, t, z, h, r, m) {
  const a = v(x, y, z),
    b = v(u, y, z),
    c = v(u, t, z),
    d = v(x, t, z),
    l = v(x + r, (y + t) / 2, h),
    q = v(u - r, (y + t) / 2, h);
  quad(a, b, q, l, m);
  tri(b, c, q, m);
  quad(c, d, l, q, m);
  tri(d, a, l, m);
  rod(l, q, 0.071, charcoal, 6);
}
export function oriel(x, y, z, h, r, depth, trim = cream) {
  const p = [
    [x - r, y],
    [x - r * 0.69, y - depth],
    [x + r * 0.69, y - depth],
    [x + r, y],
  ];
  plate(p, z, trim, true);
  plate(p, h, trim);
  for (let i = 0; i < 3; i++)
    span(p[i], p[i + 1], (w) => {
      B(0, -0.05, z, w, 0.15, z + 0.19, trim);
      B(0, -0.05, h - 0.16, w, 0.15, h, trim);
      lights(0.04, w - 0.04, z + 0.19, h - 0.16, i === 1 ? 3 : 1, bronze, 0, 0.72);
      B(-0.05, -0.018, z, 0.064, 0.23, h, bronze);
    });
}
