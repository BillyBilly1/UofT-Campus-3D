// Local x follows the street, positive y goes into the galleries. Courses
// stop at the jambs. A recessed pane never sits on top of a solid wall.
import {
  B,
  M,
  X,
  Y,
  Z,
  v,
  face,
  quad,
  tri,
  rod,
  place,
  arch,
  panel,
  glazing,
  pair,
  lead,
  zinc,
  brass,
  oak,
  slate,
  inscription,
  emitter,
} from './detail.js';
export const cut = new M(0xd3c3aa, 0.0212),
  honey = new M(0xb9a389, 0.0212),
  chalk = new M(0xe0d2bc, 0.0212),
  shadow = new M(0x78695a, 0.0212),
  bronze = new M(0x463f35, 0.4),
  granite = new M(0x928781, 0.0214);
const rock = [
  0xb4a18b, 0xc8b69d, 0xbfac92, 0xc1af98, 0xc2b19b, 0xcdbca4, 0xa99681, 0xcab8a1, 0xd1c1a8, 0xb2a18e, 0xc7b599,
  0xc4b096,
].map((c) => new M(c, 0.0212));
const dressing = [0xb5aca1, 0xaaa096, 0xafa599, 0xa3998e, 0xb1a598].map((c) => new M(c, 0.0214));
const mortar = new M(0x897d70, 0.0212);
const local = (i, j, k) => {
  let n = Math.imul(i + 53, 73856093) ^ Math.imul(j + 19, 19349663) ^ Math.imul(k + 47, 83492791);
  n = Math.imul(n ^ (n >>> 16), 0x45d9f3b);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
};
// Random-length beds with split courses and a darker, recessed mortar joint.
// Chipped arrises are inclined faces. Low ashlar has longer, smoother courses.
export function masonry(l, r, lo, hi, seed, base = false, y = 0) {
  if (r - l < 0.025 || hi - lo < 0.02) return;
  panel(l, r, y, lo, hi, mortar);
  const palette = base ? dressing : rock;
  const bed = (a, b, z, t, i, j) => {
    const f = local(i, j, seed),
      g = local(j, i, seed + 35);
    const col = palette[Math.floor(f * palette.length)];
    const d = y - (base ? 0.031 : 0.028 + g * 0.041),
      e = base ? 0.009 : 0.008 + f * 0.012;
    const h = base ? 0.01 : 0.011 + g * 0.01;
    const A = v(a + e, d, z + h),
      D = v(a + e, d, t - h),
      C = v(b - e, d, t - h),
      E = v(b - e, d, z + h);
    const a0 = v(a + 0.003, y, z + 0.004),
      b0 = v(b - 0.003, y, z + 0.004),
      a1 = v(a + 0.003, y, t - 0.004),
      b1 = v(b - 0.003, y, t - 0.004);
    quad(A, E, C, D, col);
    quad(a0, b0, E, A, shadow);
    quad(D, C, b1, a1, col);
    quad(a0, A, D, a1, col);
    quad(E, b0, b1, C, col);
    if (!base && f < 0.26 && b - a > 0.36) {
      const m = a + 0.1 + 0.42 * (b - a);
      tri(
        v(a + 0.035, d - 0.001, t - h),
        v(m, d - 0.002, t - h - 0.029 * g - 0.015),
        v(b - 0.05, d - 0.001, t - h),
        palette[(i + j + 3) % palette.length],
      );
    }
  };
  let z = lo;
  for (let i = 0; z < hi - 0.001; i++) {
    const h = base ? 0.418 : [0.215, 0.294, 0.252, 0.164, 0.31, 0.195, 0.263][(i + seed) % 7];
    const t = hi - z < h + 0.132 ? hi : z + h;
    for (let j = 0, a = l; a < r - 0.001; j++) {
      const w = (base ? 1.57 : 0.52) + local(seed + 64, j, i) * (base ? 0.63 : 0.77);
      const b = r - a < w + 0.28 ? r : a + w;
      if (!base && t - z > 0.25 && local(i, j, seed + 91) < 0.205) {
        bed(a, b, z, (t + z) / 2, i, j);
        bed(a, b, (t + z) / 2, t, i, j + 55);
      } else bed(a, b, z, t, i, j);
      a = b;
    }
    z = t;
  }
}
export function ledge(l, r, z, depth = 0.265) {
  B(l, -depth * 0.72, z - 0.214, r, 0.058, z - 0.138, honey);
  B(l, -depth, z - 0.14, r, 0.06, z - 0.04, cut);
  B(l, -depth - 0.018, z - 0.04, r, 0.065, z, shadow);
  quad(v(l, -depth - 0.018, z), v(r, -depth - 0.018, z), v(r, 0.043, z + 0.046), v(l, 0.043, z + 0.046), chalk);
}
function surround(x, z, h, w, d = 0.34) {
  for (const s of pair) {
    const a = x + (s * w) / 2;
    B(a, -0.149, z, a + s * 0.168, 0.078, h, cut);
    B(a + s * 0.16, -0.088, z, a + s * 0.232, 0.112, h, honey);
    const k = v(a, -0.149, z),
      j = v(a - s * 0.133, d, z);
    if (s < 0) face(k, j.sub(k), Z.scale(h - z), cut);
    else face(j, k.sub(j), Z.scale(h - z), cut);
  }
  for (const a of [z, h]) B(x - w / 2 - 0.19, -0.08, a - 0.025, x + w / 2 + 0.19, d + 0.01, a + 0.025, honey);
}
const blinds = [0x544c44, 0x38444b, 0x554f47, 0x6d5d4e, 0x444848, 0x39383b, 0x51473d].map(
  (c, i) => new M(c, 0.37912 + i * 0.00011),
);
const amber = new M(0xf5d398, 1.36);
function lights(x, y, z, h, w, i, round = false) {
  const l = x - w / 2,
    r = x + w / 2,
    b = y + (round ? 1.24 : 2.17);
  const pane = glazing(-6);
  panel(l, r, b, z, h + 0.02, blinds[i % blinds.length]);
  face(v(l, y, z), Y.scale(b - y), Z.scale(h - z), shadow);
  face(v(r, y, z), Z.scale(h - z), Y.scale(b - y), shadow);
  face(v(l, y, z), X.scale(w), Y.scale(b - y), granite);
  face(v(l, y, h), Y.scale(b - y), X.scale(w), shadow);
  if (!round) {
    B(l + 0.04, b - 0.89, z + 0.36, r - 0.04, b - 0.1, z + 0.48, oak);
    if (i % 3 === 0) {
      rod(v(x, b - 0.52, z + 0.48), v(x, b - 0.52, z + 0.84), 0.098, honey, 8, 0.17);
      rod(v(x, b - 0.52, z + 0.84), v(x, b - 0.52, z + 1.08), 0.17, brass, 8, 0.062);
    } else {
      for (let j = -1; j <= 1; j++)
        B(
          x + 0.178 * j - 0.059,
          b - 0.55,
          z + 0.48,
          x + 0.178 * j + 0.059,
          b - 0.28,
          z + 0.71 + 0.077 * ((i + j) % 4),
          j ? bronze : brass,
        );
    }
    if (i % 4 === 0) B(l + 0.02, b - 0.94, h - 0.136, r - 0.02, b - 0.73, h - 0.092, amber);
    if (i % 5 === 1) B(l + 0.012, y + 0.36, h - 0.72, r - 0.012, y + 0.387, h, granite);
  }
  panel(l, r, y + 0.078, z, h, pane);
  for (let j = 0; j <= 4; j++) {
    const a = l + (w * j) / 4,
      d = j === 2 || j === 0 || j === 4 ? 0.021 : 0.009;
    B(a - d, y - 0.007, z, a + d, y + 0.084, h, bronze);
  }
  const n = round ? 4 : 7;
  for (let j = 0; j <= n; j++) {
    const a = z + ((h - z) * j) / n,
      d = j === n || j === 0 || j === 4 ? 0.025 : 0.01;
    B(l, y - 0.022, a - d, r, y + 0.085, a + d, bronze);
  }
}
function triplet(x, z, h, i) {
  const step = 1.236,
    w = 0.903;
  for (const s of [-1, 0, 1]) lights(x + s * step, 0.521, z, h, w, i + 1 + s);
  for (const s of pair) {
    const a = x + (s * step) / 2;
    B(a - 0.178, 0.152, z, a + 0.178, 0.733, h, cut);
    for (const t of [z, h - 0.174]) B(a - 0.219, 0.103, t, a + 0.219, 0.58, t + 0.174, honey);
    B(a - 0.138, 0.111, z + 0.222, a + 0.138, 0.184, h - 0.24, chalk);
    for (const t of [z + 0.2, h - 0.218]) B(a - 0.194, 0.084, t, a + 0.194, 0.41, t + 0.039, cut);
    for (const t of [z + 0.71, z + 1.42]) B(a - 0.147, 0.102, t, a + 0.147, 0.169, t + 0.011, honey);
  }
  B(x - 1.8, 0.014, z - 0.139, x + 1.8, 0.76, z, cut);
  B(x - 1.8, 0.043, h, x + 1.8, 0.74, h + 0.14, cut);
}
// A small frieze in three tones. Paired birds flank a raised limestone
// vessel. This is a geometric interpretation of the coloured spandrels.
function frieze(x, y, z, i) {
  const russet = new M(i % 2 ? 0xa36b54 : 0x9c7156, 0.0212),
    clay = new M(0xc89172, 0.0212);
  B(x - 1.783, y, z, x + 1.783, y + 0.25, z + 1.31, cut);
  for (const h of [z + 0.046, z + 1.228]) B(x - 1.778, y - 0.014, h, x + 1.778, y + 0.016, h + 0.036, honey);
  for (const s of pair) {
    const p = (a, b, d = 0) => v(x + s * a, y - 0.025 - d, z + b);
    for (let j = 0; j < 7; j++) {
      const a = 0.32 + j * 0.2;
      tri(p(a - 0.092, 0.28), p(a, 0.12), p(a + 0.092, 0.28), clay);
      tri(p(a - 0.092, 1.04), p(a, 1.169), p(a + 0.092, 1.04), clay);
    }
    quad(p(0.66, 0.69), p(0.92, 0.37), p(1.19, 0.44), p(1.46, 0.898), russet);
    for (let j = 0; j < 4; j++)
      tri(
        p(0.91 + j * 0.074, 0.53, 0.014),
        p(0.972 + j * 0.073, 0.517, 0.014),
        p(1.251 + j * 0.133, 0.938 - j * 0.056, 0.014),
        j % 2 ? cut : clay,
      );
    rod(p(0.816, 0.584), p(0.592, 0.876), 0.056, russet, 5, 0.042);
    rod(p(0.57, 0.86), p(0.57, 0.86, 0.042), 0.097, russet, 8);
    tri(p(0.52, 0.867), p(0.533, 0.81), p(0.312, 0.806), russet);
    for (const t of [0.92, 1.09])
      B(x + s * t - 0.012, y - 0.041, z + 0.241, x + s * t + 0.012, y, z + 0.46, russet);
  }
  B(x - 0.122, y - 0.042, z + 0.204, x + 0.122, y, z + 0.348, honey);
  rod(v(x, y, z + 0.348), v(x, y, z + 0.76), 0.098, clay, 8, 0.227);
  rod(v(x, y, z + 0.76), v(x, y, z + 0.906), 0.228, russet, 8, 0.132);
  B(x - 0.19, y - 0.164, z + 0.906, x + 0.19, y, z + 0.96, honey);
}
function threeArches(x, z, i) {
  const h = z + 1.216,
    r = 0.352;
  B(x - 1.551, 0.388, h, x + 1.551, 0.527, h + 0.646, honey);
  for (let j = -1; j <= 1; j++) {
    const a = x + j * 0.957;
    lights(a, 0.254, z, h, r * 2, i + j + 2, true);
    const p = (k, t) => v(a + r * Math.cos((k * Math.PI) / 10), t, h + r * Math.sin((k * Math.PI) / 10));
    for (let k = 0; k < 10; k++) {
      const u = p(k, 0),
        q = p(k + 1, 0);
      quad(q, u, v(u.x, 0, h + 0.64), v(q.x, 0, h + 0.64), honey);
      quad(u, q, p(k + 1, 0.33), p(k, 0.33), shadow);
      tri(v(a, 0.33, h), p(k, 0.33), p(k + 1, 0.33), glazing(-6));
      tri(v(a, 0.62, h), p(k, 0.62), p(k + 1, 0.62), slate);
    }
    arch(a, -0.011, h, r, 0.134, 0.124, cut, 11);
    for (const s of pair) {
      const b = a + s * (r + 0.105);
      B(b - 0.118, -0.033, z, b + 0.118, 0.35, h, cut);
      rod(v(b, -0.063, z), v(b, -0.063, h), 0.081, chalk, 7);
      B(b - 0.141, -0.173, h - 0.138, b + 0.141, 0.17, h, cut);
    }
  }
  ledge(x - 1.548, x + 1.548, z, 0.176);
}
function ventilation(x) {
  B(x - 1.24, -0.093, 0.314, x + 1.24, -0.066, 1.171, shadow);
  B(x - 1.177, -0.106, 0.356, x + 1.177, -0.088, 1.096, bronze);
  for (let i = -8; i <= 8; i++) B(x + 0.134 * i - 0.013, -0.137, 0.35, x + 0.134 * i + 0.013, -0.102, 1.13, zinc);
  for (const z of [0.356, 0.849, 1.098]) B(x - 1.193, -0.146, z, x + 1.193, -0.106, z + 0.033, lead);
}
export function eastRange(w, north) {
  const n = 9,
    step = w / n;
  for (let j = 0; j < n; j++) {
    const l = j * step,
      r = (j + 1) * step,
      x = (l + r) * 0.5,
      i = j + (north ? 40 : 17);
    masonry(l, r, -0.07, 2.348, i, true);
    ventilation(x);
    if (j % 2 === 1) {
      B(l - 0.211, -0.338, 2.457, l + 0.211, -0.066, 2.551, bronze);
      B(l - 0.138, -0.323, 2.551, l + 0.138, -0.221, 2.566, amber);
      emitter(v(l, -0.862, 2.816), 6.68, 16.8, 0xffdfb7);
    }
    masonry(l, r, 2.348, 3.075, i + 48);
    for (const [a, b] of [
      [l, x - 1.88],
      [x + 1.88, r],
    ])
      masonry(a, b, 3.075, 11.633, i + (a === l ? 44 : 53));
    surround(x, 3.075, 11.633, 3.76);
    triplet(x, 3.254, 5.723, i);
    triplet(x, 8.316, 10.868, i + 11);
    B(x - 1.774, 0.11, 5.719, x + 1.774, 0.695, 8.32, honey);
    frieze(x, 0.055, 6.29, i);
    B(x - 1.78, 0.119, 10.86, x + 1.78, 0.73, 11.639, honey);
    for (let k = -8; k <= 8; k++)
      B(x + k * 0.207 - 0.069, -0.184, 11.59, x + k * 0.207 + 0.069, -0.026, 11.823, cut);
    ledge(x - 2.102, x + 2.102, 11.993, 0.233);
    masonry(l, r, 11.633, 13.412, i + 3);
    masonry(l, x - 1.547, 13.412, 15.268, i + 4);
    masonry(x + 1.547, r, 13.412, 15.268, i + 5);
    threeArches(x, 13.412, i);
    masonry(l, r, 15.268, 17.517, i + 18);
    B(l + 0.081, -0.088, 16.99, r - 0.081, 0.082, 17.487, cut);
    ledge(l + 0.06, r - 0.06, 17.582, 0.238);
    if (j % 2 === 1) B(l + 0.068, -0.142, 17.58, r - 0.068, 0.174, 17.793, honey);
    for (let k = 0; k < 11; k++)
      B(l + 0.126 + (step * k) / 11, -0.112, 16.873, l + 0.372 + (step * k) / 11, 0.031, 17.05, honey);
  }
  ledge(0, w, 2.394, 0.242);
  for (const x of [0.058, w - 0.376]) B(x, -0.121, 0.192, x + 0.314, 0.078, 17.472, honey);
}

// Queen's Park wing end, as seen across Bloor. The centre is stepped
// forward, with a blind arch and three carved lights above the upper lintel.
export function endPavilion(l, r, north) {
  const id = north ? 75 : 102;
  for (const [a, b] of [
    [l, -4.18],
    [4.18, r],
  ]) {
    const x = (a + b) / 2;
    masonry(a, b, -0.05, 2.38, id, true);
    ventilation(x);
    masonry(a, b, 2.38, 12.33, id + 1);
    for (const [u, j] of [
      [a, x - 0.52],
      [x + 0.52, b],
    ])
      masonry(u, j, 12.33, 15.26, id + 5);
    lights(x, 0.286, 12.34, 14.41, 0.94, id, true);
    panel(x - 0.52, x + 0.52, 0.41, 14.41, 15.26, slate);
    arch(x, -0.07, 14.41, 0.504, 0.182, 0.137, cut, 15);
    for (const s of pair) B(x + s * 0.51 - 0.064, -0.121, 12.33, x + s * 0.51 + 0.064, 0.34, 14.42, cut);
    ledge(x - 0.79, x + 0.79, 12.34);
    masonry(a, b, 15.26, 17.46, id + 7);
    ledge(a, b, 17.497);
    ledge(a, b, 2.41);
    if (north && x < 0) {
      B(x - 1.99, -0.298, 3.68, x + 1.99, -0.226, 11.81, chalk);
      for (const z of [3.64, 11.82]) B(x - 2.02, -0.356, z, x + 2.02, 0.014, z + 0.083, bronze);
      emitter(v(x, -1.144, 4.85), 8.07, 27.16, 0xffdeb5);
      // Oblique black folds in the tall, street-facing museum standard.
      for (let i = 0; i < 20; i++) {
        const a = x - 1.941 + i * 0.194;
        const z = 9.95 + 0.8 * Math.sin(i * 0.364);
        quad(
          v(a, -0.306, z),
          v(a + 0.176, -0.306, z + 0.29),
          v(a + 0.174, -0.306, 11.77),
          v(a, -0.306, 11.77),
          i % 4 === 1 ? bronze : lead,
        );
      }
      inscription('OPEN', x - 1.19, -0.326, 8.281, 2.38, 0.54, bronze);
      inscription('ROM', x - 1.696, -0.333, 5.273, 3.392, 2.558, bronze);
      inscription('MUSEUM', x - 1.374, -0.324, 4.287, 2.748, 0.366, bronze);
    }
  }
  for (const s of pair) B(s * 4.18, -0.577, 0.14, s * 4.32, 0.212, 18.673, cut);
  place(v(0, -0.48), X, () => {
    masonry(-4.18, 4.18, -0.13, 2.61, id + 2, true);
    for (const [a, b] of [
      [-4.18, -1.92],
      [1.92, 4.18],
    ])
      masonry(a, b, 2.61, 13.394, id + 9);
    for (const [z, h] of [
      [2.61, 5.34],
      [7.441, 11.574],
    ]) {
      surround(0, z, h, 3.84);
      triplet(0, z + 0.012, h - 0.01, id + 5);
      ledge(-2.158, 2.158, z);
      ledge(-2.158, 2.158, h + 0.17);
    }
    masonry(-1.92, 1.92, 5.34, 7.441, id + 16);
    masonry(-1.92, 1.92, 11.574, 13.394, id + 17);
    masonry(-4.18, 4.18, 13.394, 18.53, id + 18);
    for (const s of pair) {
      B(s * 3.328, -0.196, 6.814, s * 3.493, 0.13, 13.391, cut);
      rod(v(s * 3.268, -0.228, 7.025), v(s * 3.268, -0.228, 13.39), 0.117, cut, 9);
      B(s * 3.023, -0.367, 13.076, s * 3.681, 0.176, 13.432, honey);
    }
    for (let i = 0; i < 3; i++)
      arch(0, -0.074, 13.39, 2.858 + i * 0.222, 0.222, 0.139 + i * 0.108, i === 1 ? cut : honey, 28);
    for (const j of [-1, 0, 1]) {
      const x = j * 1.49;
      B(x - 0.544, -0.125, 12.01, x + 0.544, -0.048, 13.938, shadow);
      for (const s of pair) rod(v(x + s * 0.576, -0.199, 12.04), v(x + s * 0.576, -0.199, 13.94), 0.104, cut, 7);
      arch(x, -0.143, 13.941, 0.491, 0.202, 0.153, cut, 12);
      for (let k = 0; k < 12; k++) {
        const p = (i) =>
          v(x + 0.502 * Math.cos((i * Math.PI) / 12), -0.13, 13.941 + 0.502 * Math.sin((i * Math.PI) / 12));
        tri(v(x, -0.13, 13.941), p(k), p(k + 1), shadow);
      }
    }
    ledge(-3.08, 3.08, 12.049, 0.327);
    ledge(-4.22, 4.22, 18.56, 0.287);
    tri(v(-4.18, 0, 18.52), v(4.18, 0, 18.52), v(0, 0, 21.17), honey);
    for (const s of pair) {
      const p = v(s * 4.21, -0.181, 18.587),
        q = v(0, -0.181, 21.23);
      rod(p, q, 0.133, cut, 6);
      rod(p.sub(Z.scale(0.38)), q.sub(Z.scale(0.38)), 0.068, cut, 6);
      quad(v(0, 0, 21.16), v(s * 4.18, 0, 18.52), v(s * 4.18, 1.42, 18.52), v(0, 1.42, 21.16), lead);
    }
    for (let i = 0; i < 5; i++) B(-4.18, 0.028, 17.452 + i * 0.24, 4.18, 1.189, 17.7 + i * 0.24, honey);
    for (const h of [17.43, 19.028]) {
      rod(v(0, -0.182, h), v(0, -0.027, h), 0.497, shadow, 12);
      rod(v(0, -0.256, h), v(0, -0.183, h), 0.38, cut, 10);
    }
  });
}
