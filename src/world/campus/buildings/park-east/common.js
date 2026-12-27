// Clockwise survey rings. An elevation runs from right to left as seen from
// the pavement. A positive offset is outside, a negative one is in the room.
import { ShapeUtils, Vector2 } from 'three';
import { Front } from '../context-skin.js';
import { M, v, tri, place, inscription, charcoal, rod } from '../bloor/detail.js';
import { reveal, bronze } from '../reveals.js';
export {
  M,
  group,
  v,
  V,
  B,
  tri,
  quad,
  rod,
  X,
  Y,
  Z,
  pair,
  mix,
  place,
  slate,
  charcoal,
  brass,
  lamp,
  zinc,
  cream,
  emitter,
} from '../bloor/detail.js';
export { pole, ring } from '../../core/geometry.js';
export { reveal, bronze, limestone, precast, aluminium } from '../reveals.js';
export { base, door, cap, shop } from '../survey/components.js';
export { Front } from '../context-skin.js';
export const light = new M(0xc9c1af, 0.0216),
  shadow = new M(0x655e58, 0.0214),
  metal = new M(0x343b41, 0.35);
export const ash = new M(0xa59c90, 0.0216),
  pale = new M(0xd4cdbf, 0.0214),
  rock = new M(0x958774, 0.0216);
export const rose = new M(0xab806c, 0.0216),
  brick = new M(0x8d4234, 0.0215),
  brown = new M(0x674336, 0.27);
export const segment = (a, b) => new Front(v(...a), v(...b));
export const shift = (f, d, a = 0, b = f.width) => new Front(f.at(a, 0, d), f.at(b, 0, d));
export const rectangle = (x, y, u, t) => [
  [x, y],
  [x, t],
  [u, t],
  [u, y],
];
export function faces(p, fn) {
  for (let i = 0; i < p.length; i++) fn(segment(p[i], p[(i + 1) % p.length]), i);
}
export function plate(p, z, m, flip = false) {
  const verts = p.map(([x, y]) => v(x, y, z));
  for (const [a, b, c] of ShapeUtils.triangulateShape(
    p.map(([x, y]) => new Vector2(x, y)),
    [],
  ))
    tri(verts[a], verts[flip ? c : b], verts[flip ? b : c], m);
}
export function flat(f, z, m, d = 0.15) {
  f.ledge(-0.018, f.width + 0.018, z - 0.22, z + 0.17, -0.23, d, m);
  f.ledge(-0.02, f.width + 0.02, z + 0.17, z + 0.233, -0.25, d + 0.032, metal);
}
export function letters(f, word, x, z, width, h, d, m = charcoal) {
  place(f.at(x + width / 2, z, d), f.u.scale(-1), () => inscription(word, 0, 0, 0, width, h, m));
}
// Open only the span occupied by the sash. Its four reveals, back wall,
// glass, mullions and sill are modelled separately, including above grade.
export function sash(f, a, b, z, h, lo, hi, wall, trim = light, opts = {}) {
  const r = ((b - a) * (opts.ratio ?? 0.56)) / 2,
    mid = (a + b) / 2,
    l = mid - r,
    u = mid + r;
  if (b - a < 0.86 || hi - lo < 0.51 || lo < z || hi > h) {
    f.panel(a, b, z, h, 0, wall);
    return;
  }
  f.panel(a, l, z, h, 0, wall);
  f.panel(u, b, z, h, 0, wall);
  f.panel(l, u, z, lo, 0, wall);
  f.panel(l, u, hi, h, 0, wall);
  reveal(f, l, u, lo, hi, { frame: bronze, transom: 0.66, depth: 1.35, plane: -0.17, ...opts });
  if (trim) {
    f.ledge(l - 0.105, u + 0.105, lo - 0.146, lo - 0.054, -0.049, 0.158, trim);
    if (opts.head) f.ledge(l - 0.117, u + 0.117, hi - 0.014, hi + 0.177, -0.04, 0.097, trim);
    if (opts.jamb)
      for (const x of [l - 0.065, u + 0.065]) f.ledge(x - 0.066, x + 0.066, lo - 0.077, hi + 0.018, -0.05, 0.074, trim);
  }
}
export function fence(f, a, b, z, h, d, m = metal) {
  const count = Math.ceil((b - a) / 1.64);
  for (let i = 0; i <= count; i++) {
    const x = a + ((b - a) * i) / count;
    rod(f.at(x, z, d), f.at(x, h, d), 0.028, m, 6);
  }
  for (const t of [z + 0.17, h - 0.048, h]) rod(f.at(a, t, d), f.at(b, t, d), 0.024, m, 6);
}
export function courses(f, a, b, z, h, material = light, d = 0.018, span = 1.2, pitch = 0.48) {
  const m = Math.max(1, Math.round((h - z) / pitch));
  for (let j = 0; j < m; j++) {
    const low = z + ((h - z) * j) / m,
      high = z + ((h - z) * (j + 1)) / m;
    for (let x = a; x < b - 0.015; ) {
      const end = Math.min(b, x + (j % 2 && x === a ? 0.54 : 1) * span);
      f.panel(x + 0.004, end - 0.004, low + 0.004, high - 0.004, d, material);
      x = end;
    }
  }
}
