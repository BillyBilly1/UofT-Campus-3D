// Cut openings in a real wall. X points right as viewed from the street,
// Y into the room. The brick, glazing and the rear of the shop are separate
// surfaces so that a doorway viewed down a side street keeps its parallax.
import {
  M,
  B,
  face,
  v,
  X,
  Y,
  Z,
  quad,
  panel,
  roofPanel,
  pole,
  rod,
  letters,
  roundel,
  glass,
  cream,
  tin,
  cast,
  slate,
  iron,
  zinc,
  oak,
  bronze,
} from './kit.js';

const paints = new Map();
export function paint(colour, finish = 0.21) {
  const i = colour + ' ' + finish;
  if (!paints.has(i)) paints.set(i, new M(colour, finish));
  return paints.get(i);
}
export const chalk = paint(0xece6d7, 0.0214),
  limestone = paint(0xbaa992, 0.0214),
  gunmetal = paint(0x33383c, 0.348),
  terracotta = paint(0x984f37, 0.0215),
  brass = paint(0xad864c, 0.463),
  black = paint(0x202325, 0.213),
  felt = paint(0x554f46, 0.143),
  milk = paint(0xe3dcc9, 0.29),
  blush = paint(0xaa724c, 0.0215),
  redOak = paint(0x73432e, 0.0218);
const paper = paint(0xe5d8b1),
  foam = paint(0xf2eacc, 1.27);

// No rear face is needed on embedded trim. All exposed arrises, soffits
// and end caps remain visible from the footway.
export function mould(l, r, y, d, b, t, m) {
  if (r <= l || t <= b || d <= y) return;
  panel(l, r, y, b, t, m);
  face(v(l, d, b), Y.scale(y - d), Z.scale(t - b), m);
  face(v(r, y, b), Y.scale(d - y), Z.scale(t - b), m);
  roofPanel(l, r, y, d, t, m);
  roofPanel(l, r, d, y, b, m);
}
export function sill(l, r, z, mat = cast, depth = 0.138) {
  mould(l - 0.066, r + 0.066, -depth, 0.046, z - 0.094, z, mat);
  panel(l - 0.038, r + 0.038, -depth - 0.002, z - 0.072, z - 0.063, slate);
  roofPanel(l + 0.012, r - 0.012, 0.024, 0.201, z + 0.007, mat);
}
export function surround(l, r, b, t, y, d, mat, p = 0.053) {
  mould(l - p, l + p, y, d, b, t, mat);
  mould(r - p, r + p, y, d, b, t, mat);
  mould(l + p, r - p, y, d, t - p, t + p, mat);
  mould(l + p, r - p, y, d, b - p, b + p, mat);
}
export function chamber(l, r, b, t, near, far, floor, wall, side = wall, roof = cream) {
  panel(l, r, far, b, t, wall);
  face(v(l, near, b), Y.scale(far - near), Z.scale(t - b), side);
  face(v(r, far, b), Y.scale(near - far), Z.scale(t - b), side);
  roofPanel(l, r, near, far, b, floor);
  roofPanel(l, r, far, near, t, roof);
}
export function flutes(l, r, b, t, y, count, trim, shade) {
  const step = (r - l) / count;
  for (let i = 0; i < count; i++) {
    const x = l + step * i;
    quad(v(x, y, b), v(x + step * 0.45, y - 0.041, b), v(x + step * 0.45, y - 0.041, t), v(x, y, t), trim);
    quad(
      v(x + step * 0.45, y - 0.041, b),
      v(x + step, y, b),
      v(x + step, y, t),
      v(x + step * 0.45, y - 0.041, t),
      shade,
    );
  }
}
export function courses(l, r, b, t, y, h, m, detail = limestone) {
  // Individual rusticated blocks, drafted bed joints and mitred top edge.
  const n = Math.max(1, Math.round((t - b) / h)),
    dz = (t - b) / n;
  for (let i = 0; i < n; i++) {
    const a = b + dz * i,
      c = a + dz;
    mould(l, r, y, 0.055, a + 0.014, c - 0.016, m);
    quad(v(l, y, c - 0.016), v(r, y, c - 0.016), v(r, y + 0.043, c), v(l, y + 0.043, c), detail);
    panel(l, r, y + 0.05, a, a + 0.014, slate);
  }
}
export function coping(l, r, h, mat, accent = cream, drop = 0.32) {
  mould(l, r, -0.102, 0.019, h - drop, h - 0.216, mat);
  mould(l, r, -0.187, 0.035, h - 0.208, h - 0.118, accent);
  mould(l, r, -0.251, 0.119, h - 0.109, h - 0.056, mat);
  mould(l, r, -0.319, 0.241, h - 0.049, h + 0.021, accent);
  mould(l, r, -0.331, 0.304, h + 0.021, h + 0.05, tin);
}
export function curved(l, r, z, rise, y, d, depth, coat, grout, segments = 13) {
  // Flat spring with a shallow intrados. Tapered voussoirs and projecting
  // central key are built independently of the glazing below.
  const curve = (u, w, rim) => v(l + (r - l) * u, w, z + rise * 4 * u * (1 - u) + rim);
  const top = z + rise + depth + 0.047;
  for (let i = 0; i < segments; i++) {
    const u = i / segments,
      q = (i + 1) / segments,
      k = i === Math.floor(segments / 2);
    const py = k ? y - 0.067 : y;
    const a = curve(u, py, 0),
      b = curve(q, py, 0),
      c = curve(q, py, depth),
      e = curve(u, py, depth);
    quad(a, b, c, e, coat);
    quad(a, curve(u, d, 0), curve(q, d, 0), b, coat);
    quad(e, c, curve(q, d, depth), curve(u, d, depth), coat);
    quad(c, curve(q + 0.0023, py - 0.003, depth), curve(q + 0.0023, py - 0.003, 0), b, grout);
    quad(curve(u, d, 0), curve(q, d, 0), v(b.x, d, top), v(a.x, d, top), grout);
    if (k) {
      quad(a, e, curve(u, y, depth), curve(u, y, 0), coat);
      quad(b, curve(q, y, 0), curve(q, y, depth), c, coat);
    }
  }
}
export function rail(l, r, y, z, h, mat = iron, step = 0.137) {
  const n = Math.max(2, Math.ceil((r - l) / step));
  for (let i = 0; i <= n; i++) {
    const p = l + ((r - l) * i) / n;
    if (i % 9 === 0 || i === n) B(p - 0.022, y - 0.024, z, p + 0.022, y + 0.024, z + h, mat);
    else panel(p - 0.011, p + 0.011, y - 0.01, z + 0.093, z + h - 0.051, mat);
  }
  B(l - 0.051, y - 0.035, z + h - 0.051, r + 0.051, y + 0.035, z + h + 0.014, mat);
  B(l, y - 0.021, z + 0.073, r, y + 0.021, z + 0.121, mat);
}
export function utility(l, y, z, scale = 1) {
  B(l - 0.18 * scale, y, z, l + 0.18 * scale, y + 0.19 * scale, z + 0.488 * scale, gunmetal);
  panel(l - 0.157 * scale, l + 0.154 * scale, y - 0.004, z + 0.024 * scale, z + 0.465 * scale, zinc);
  roundel(l, y - 0.023, z + 0.321 * scale, 0.11 * scale, iron, 10);
  roundel(l, y - 0.029, z + 0.321 * scale, 0.083 * scale, cream, 10);
  for (let i = -2; i <= 2; i++)
    panel(l + i * 0.03 * scale, l + (i * 0.03 + 0.006) * scale, y - 0.033, z + 0.31 * scale, z + 0.344 * scale, iron);
  for (let off of [-0.115, 0.096]) pole(l + off * scale, y + 0.048 * scale, 0.176, z, 0.026 * scale, tin, 5);
}
export function scupper(x, y, h, mat = tin, b = 0.338) {
  const a = v(x, y, 0.18 + h - 0.53),
    run = v(x, y, b);
  rod(run, a, 0.062, mat, 6);
  rod(a, v(x, y + 0.156, h - 0.091), 0.069, mat, 6);
  rod(v(x, y - 0.149, b - 0.089), run, 0.074, mat, 6);
  for (let z = b + 0.494; z < h - 0.52; z += 3.263) {
    B(x - 0.082, y - 0.074, z, x + 0.082, y + 0.091, z + 0.043, slate);
    B(x - 0.036, y + 0.066, z, x + 0.038, 0.034, z + 0.041, slate);
  }
}
export function springDoor(l, r, y, b, t, frame, number, dual = false) {
  const w = r - l,
    mid = (l + r) / 2,
    head = Math.min(b + 2.197, t - 0.208);
  panel(l, r, y, b, t, glass);
  surround(l + 0.044, r - 0.044, b + 0.04, t - 0.046, y - 0.069, y + 0.029, frame, 0.044);
  for (const z of [b + 0.064, b + 0.839, head]) mould(l + 0.05, r - 0.05, y - 0.064, y + 0.041, z, z + 0.058, frame);
  if (dual) mould(mid - 0.04, mid + 0.04, y - 0.076, y + 0.029, b, head, frame);
  for (const x of dual ? [mid - 0.179, mid + 0.179] : [r - 0.158]) {
    pole(x, y - 0.169, b + 0.71, b + 1.412, 0.021, tin, 7);
    for (const z of [b + 0.782, b + 1.347]) rod(v(x, y - 0.174, z), v(x, y, z), 0.017, tin, 5);
  }
  for (const q of [0.27, 1.68]) B(l + 0.019, y - 0.083, b + q, l + 0.092, y - 0.051, b + q + 0.104, tin);
  if (number)
    letters(
      String(number),
      mid,
      y - 0.024,
      (head + t) / 2 + 0.021,
      w * 0.67,
      Math.min(0.203, (t - head) * 0.54),
      milk,
      0,
      0.013,
    );
  B(l - 0.037, y - 0.13, b - 0.044, r + 0.037, y + 0.07, b + 0.017, tin);
}
export function litCase(l, r, y, z, caption, ink = iron) {
  const x = (l + r) / 2;
  B(l, y, z, r, y + 0.186, z + 0.728, ink);
  panel(l + 0.036, r - 0.036, y - 0.011, z + 0.037, z + 0.69, paper);
  letters(caption, x, y - 0.026, z + 0.562, r - l - 0.144, 0.094, ink);
  for (let i = 0; i < 3; i++) {
    const b = z + 0.151 + i * 0.096;
    panel(l + 0.113, r - 0.214, y - 0.021, b, b + 0.014, ink);
    panel(r - 0.174, r - 0.088, y - 0.021, b, b + 0.014, ink);
  }
  panel(l + 0.039, r - 0.039, y - 0.035, z + 0.04, z + 0.69, glass);
}
export function corridor(l, r, z, b, d, kind) {
  const m = (l + r) / 2,
    w = r - l;
  const n = Math.max(1, Math.round(w / 1.83));
  const colour = kind === 'brick' ? terracotta : kind === 'dark' ? gunmetal : limestone;
  const carpet = kind === 'oak' ? oak : slate;
  chamber(l, r, z, b, 0.082, d, carpet, colour, colour, cast);
  for (let i = 0; i < n; i++) {
    const x = l + (w * (i + 0.5)) / n;
    B(x - 0.106, d * 0.36, b - 0.063, x + 0.109, d * 0.81, b - 0.016, foam);
    if (i % 2 !== 0 || n === 1) {
      B(x - 0.328, d - 0.257, z, x + 0.327, d - 0.003, z + 1.99, black);
      panel(x - 0.293, x + 0.293, d - 0.273, z + 0.145, z + 1.92, kind === 'dark' ? zinc : redOak);
      panel(x - 0.268, x - 0.209, d - 0.284, z + 0.714, z + 1.076, tin);
    } else {
      B(x - 0.464, d - 0.702, z + 0.034, x + 0.463, d - 0.163, z + 0.42, redOak);
      B(x - 0.49, d - 0.716, z + 0.415, x + 0.489, d - 0.113, z + 0.491, cream);
      B(x - 0.49, d - 0.176, z + 0.489, x + 0.488, d - 0.073, z + 0.915, cream);
    }
  }
  if (w > 3.2) B(m - 1.081, 0.336, z + 0.003, m + 1.081, 0.941, z + 0.012, iron);
}
export function nozzle(x, y, z) {
  for (let s of [-1, 1]) {
    rod(v(x + s * 0.082, y - 0.023, z), v(x + s * 0.082, y + 0.253, z), 0.074, brass, 8);
    roundel(x + s * 0.082, y - 0.032, z, 0.066, paint(0xb02d22), 9);
  }
  rod(v(x - 0.12, y + 0.122, z), v(x + 0.12, y + 0.122, z), 0.079, bronze, 7);
  B(x - 0.041, y + 0.069, z - 0.356, x + 0.041, y + 0.173, z, brass);
}
