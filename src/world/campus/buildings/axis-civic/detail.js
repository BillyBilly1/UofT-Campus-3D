// Common *parts*, authored on a local right-handed exterior face. All
// glazing sits in front of independent, recessed geometry.
import {
  M,
  B,
  X,
  Y,
  Z,
  v,
  quad,
  face,
  rod,
  place,
  span,
  panel,
  glazing,
  door,
  inscription,
  emitter,
  charcoal,
  cream,
  ash,
  lead,
  zinc,
  lamp,
  oak,
  brass,
  pair,
  group,
} from '../bloor/detail.js';
import { elevation, hip, mould, arch, room } from '../legislature/stone.js';
export * from '../bloor/detail.js';
export { elevation, hip, mould, room };
export const ivory = new M(0xe4dccb, 0.0212),
  stone = new M(0xb3aea3, 0.0214),
  sand = new M(0xc6b597, 0.0212),
  bronze = new M(0x635041, 0.46),
  clay = new M(0x974c3e, 0.0215),
  copper = new M(0x678983, 0.39),
  night = new M(0x22272c, 0.44),
  glass = new M(0xc8e6ee, -7),
  ice = new M(0xd8ddd9, 0.43),
  lumen = new M(0xffefd5, 1.67),
  iron = new M(0x212528, 0.31),
  felt = new M(0x625f5e, 0.0213),
  mortar = new M(0x7b776e, 0.0212);
export function sides(a, b, u, t, make, omit = []) {
  for (const [dir, x, y, w] of [
    [0, a, b, u - a],
    [1, u, b, t - b],
    [2, u, t, u - a],
    [3, a, t, t - b],
  ])
    if (!omit.includes(dir)) elevation(x, y, dir, () => make(w, dir));
}
export function text(str, x, y, z, w, h, m = night, slant = 0) {
  inscription(str, x - w / 2, y, z - h / 2, w, h, m, slant);
}
export function rodZ(x, y, z, h, r, m, n = 10, r2 = -1) {
  rod(v(x, y, z), v(x, y, h), r, m, n, r2);
}
export function lintel(a, b, z, m = ivory, d = 0.39, y = 0, teeth = false) {
  for (const [h, k, r, mat] of [
    [-0.37, -0.29, 0.48, ash],
    [-0.29, -0.1, 0.66, m],
    [-0.1, 0.05, 1, m],
    [0.05, 0.11, 1.02, lead],
  ])
    B(a, y - r * d, z + h, b, y + 0.08, z + k, mat);
  if (teeth)
    for (let x = a + 0.15; x < b - 0.15; x += 0.32)
      B(x - 0.089, y - d * 0.57, z - 0.54, x + 0.089, y + 0.04, z - 0.36, m);
}
export function tiers(a, b, y, z, h, pitch = 1.35, rise = 0.58, m = mortar) {
  const n = Math.ceil((h - z) / rise),
    dy = (h - z) / n;
  for (let i = 0; i < n; i++) {
    const t = z + i * dy;
    panel(a, b, y, t, t + 0.016, m);
    for (let x = a + pitch * (i % 2 ? 0.5 : 1); x < b - 0.025; x += pitch) panel(x, x + 0.014, y, t + 0.016, t + dy, m);
  }
}
export function crown(x, y, z, r, top, m = ivory, grooved = false) {
  const e = Math.min(r * 1.3, (top - z) * 0.21);
  for (const [a, b, f, t] of [
    [0, 0.16, 1.45, 1.45],
    [0.16, 0.41, 1.32, 1.33],
    [0.41, 0.63, 1.24, 1.07],
    [0.63, 0.82, 1.1, 1.1],
    [0.82, 1, 1.05, 1],
  ])
    rodZ(x, y, z + a * e, z + b * e, f * r, m, 14, t * r);
  rodZ(x, y, z + e, top - e, r, m, 16, 0.89 * r);
  if (grooved)
    for (let i = 0; i < 16; i++) {
      let p = (i * Math.PI) / 8;
      rod(
        v(x + r * Math.cos(p), y + r * Math.sin(p), z + e),
        v(x + 0.89 * r * Math.cos(p), y + 0.89 * r * Math.sin(p), top - e),
        r * 0.047,
        sand,
        4,
      );
    }
  for (const [a, b, f, t] of [
    [0, 0.22, 1.33, 1.33],
    [0.22, 0.6, 1.29, 1.05],
    [0.6, 0.71, 1.16, 1.13],
    [0.71, 0.88, 0.96, 0.92],
    [0.88, 1, 1, 0.9],
  ])
    rodZ(x, y, top - b * e, top - a * e, t * r, m, 14, f * r);
  B(x - r * 1.42, y - r * 1.42, top - 0.14 * e, x + r * 1.42, y + r * 1.42, top, m);
}
export function pediment(x, y, z, r, h, m = sand, edge = ivory) {
  const a = v(x - r, y, z),
    b = v(x + r, y, z),
    c = v(x, y, z + h),
    d = v(0, 0.41, 0);
  quad(a, b, c, c, m);
  quad(c.add(d), b.add(d), a.add(d), a.add(d), m);
  for (let p of [a, b]) {
    if (p === a) quad(p, c, c.add(d), p.add(d), edge);
    else quad(c, p, p.add(d), c.add(d), edge);
    for (const t of [0, 0.12]) rod(p.add(v(0, 0, t)), c.add(v(0, 0, t)), t ? 0.057 : 0.098, t ? lead : edge, 6);
  }
  lintel(x - r, x + r, z, edge, 0.19, y + 0.16);
}
export function rail(a, b, y, z, h = 0.94, m = iron, n = Math.ceil((b - a) / 0.19)) {
  for (const t of [0.15, h - 0.12, h]) B(a, y - 0.034, z + t, b, y + 0.034, z + t + 0.045, m);
  for (let i = 0; i <= n; i++) {
    const x = a + ((b - a) * i) / n,
      r = i % 8 ? 0.013 : 0.038;
    B(x - r, y - r, z + (i % 8 ? 0.15 : 0), x + r, y + r, z + h, m);
  }
}
export function stepsAt(x, y, z, w, n, run = 0.29, m = stone) {
  for (let i = 0; i < n; i++) {
    const h = 0.19 + (z - 0.19) * (1 - i / n),
      t = y - i * run;
    B(x - w / 2, t - run, 0.07, x + w / 2, t + 0.03, h, m);
    B(x - w / 2, t - run - 0.021, h - 0.057, x + w / 2, t - run, h, ivory);
  }
  for (let s of pair) {
    let a = x + s * (w * 0.5 - 0.16);
    rodZ(a, y, z, z + 0.94, 0.04, zinc);
    rodZ(a, y - n * run, 0.18, 1.13, 0.04, zinc);
    rod(v(a, y, z + 0.94), v(a, y - n * run, 1.13), 0.043, zinc);
  }
}
export function sash(a, b, y, lo, hi, x, r, z, h, m, trim = ivory, round = false, bars = 3, divs = 4, frame = bronze) {
  const l = x - r,
    u = x + r,
    t = h - (round ? r : 0),
    d = 0.287,
    seed = Math.floor(Math.abs(x * 73 + z * 37));
  panel(a, l, y, lo, hi, m);
  panel(u, b, y, lo, hi, m);
  panel(l, u, y, lo, z, m);
  if (hi - lo > 3.7 && b - u > 0.41 && m !== clay) {
    tiers(a, l, y - 0.005, lo, hi);
    tiers(u, b, y - 0.005, lo, hi);
    if (z - lo > 0.25) tiers(l, u, y - 0.005, lo, z);
  }
  room(l, u, y, z, h, z < 7 ? 1.85 : 1.13, seed);
  panel(l, u, y + d, z, t, glazing(z < 7 ? -6 : -7));
  if (round) {
    arch(x, y, t, r, hi, d, m, glazing(), 16);
    mould(x, y, t, r, 0.18, 0.09, false, 19, [trim, sand, trim]);
    mould(x, y - 0.072, t, r, 0.043, 0.045, false, 17, [trim]);
    for (let j = -2; j < 3; j++) {
      const p = j * 0.55;
      rod(v(x, y + 0.205, t), v(x + Math.sin(p) * r, y + 0.205, t + Math.cos(p) * r), 0.023, frame, 5);
    }
  } else {
    panel(l, u, y, h, hi, m);
    B(l - 0.144, y - 0.107, h, u + 0.144, y + 0.151, h + 0.143, trim);
  }
  for (let j = 0; j <= bars; j++) {
    const q = l + (j * 2 * r) / bars,
      k = j === 0 || j === bars ? 0.061 : 0.027;
    B(q - k, y + 0.148, z, q + k, y + 0.28, t, frame);
  }
  for (let j = 1; j <= divs; j++) {
    const q = z + ((t - z) * j) / divs;
    B(l, y + 0.115, q - 0.031, u, y + 0.244, q + 0.031, frame);
  }
  for (let q of [l, u]) B(q - 0.065, y - 0.083, z, q + 0.065, y + 0.066, t, trim);
  B(l - 0.171, y - 0.184, z - 0.158, u + 0.171, y + 0.25, z, trim);
  B(l - 0.123, y - 0.123, z - 0.218, u + 0.123, y + 0.101, z - 0.157, ash);
}
export function sashRow(
  a,
  b,
  y,
  z,
  h,
  n,
  m,
  trim = ivory,
  round = false,
  w = 0.45,
  bars = 2,
  divs = 3,
  frame = bronze,
) {
  const step = (b - a) / n;
  for (let j = 0; j < n; j++)
    sash(
      a + j * step,
      a + (j + 1) * step,
      y,
      z,
      h,
      a + (j + 0.5) * step,
      (step * w) / 2,
      z + (h - z) * 0.2,
      h - (h - z) * 0.15,
      m,
      trim,
      round,
      bars,
      divs,
      frame,
    );
}
export function grid(a, b, y, z, h, n, f, wall, pier, sill, style = {}) {
  const {
    trim = lead,
    pane = glass,
    lip = 0.048,
    bay = 0,
    profile = 0,
    balcony = 0,
    breaks = [],
    roof = false,
  } = style;
  const dx = (b - a) / n,
    dz = (h - z) / f;
  const depth = style.depth ?? (z < 3 ? 2.64 : 1.53),
    reveal = style.reveal ?? 0.156;
  // Transom and spandrel rhythms are independent of the structural bay.
  for (let i = 0; i < f; i++) {
    let lo = z + i * dz,
      hi = lo + dz,
      k = sill + (breaks.includes(i) ? 0.31 : 0),
      t = lo + k;
    if (k > 0) {
      B(a, y, lo, b, y + reveal + 0.07, t, wall);
      if (profile) B(a, y - 0.037, t - 0.083, b, y + 0.157, t, trim);
    }
    B(a, y + reveal, t, b, y + depth, t + 0.051, ash);
    B(a, y + reveal, hi - 0.116, b, y + depth, hi, lead);
    if (profile === 2 || breaks.includes(i)) B(a, y - 0.27, hi - 0.17, b, y + 0.09, hi, wall);
    if (roof && i === f - 1) lintel(a, b, hi, wall, 0.48, y);
    if (balcony && i >= 1) {
      const q = balcony;
      B(a, y - q, lo - 0.162, b, y + 0.09, lo + 0.061, ivory);
      panel(a, b, y - q + 0.06, lo + 0.061, lo + 1.13, glazing(-8));
      for (let c of [a, b]) face(v(c, y - q, lo), Y.scale(q), Z.scale(1.13), glazing(-8));
      B(a, y - q + 0.019, lo + 1.106, b, y - q + 0.09, lo + 1.164, zinc);
    }
    for (let j = 0; j < n; j++) {
      const l = a + j * dx,
        r = l + dx,
        s = (i * 19 + j * 23 + i * j * 13 + Math.floor(z * 37)) % 127,
        px = (l + r) / 2;
      const screen = new M(
        [0x414548, 0x606262, 0x55514d, 0x464544, 0x657173, 0x444e53, 0x6d6758][s % 7],
        0.3791 + 0.00001 * (s % 59),
      );
      panel(l, r, y + depth, t, hi, screen);
      panel(l, r, y + reveal, t, hi, pane);
      if (s % 5 < 2) {
        let drop = (hi - t) * (0.19 + (s % 8) * 0.079);
        panel(l + 0.05, r - 0.04, y + reveal + 0.37, hi - drop, hi, s % 3 ? stone : zinc);
        panel(l + 0.05, r - 0.04, y + reveal + 0.34, hi - drop - 0.043, hi - drop, lead);
      }
      if (s % 4 === 0) {
        panel(l + dx * 0.13, r - dx * 0.13, y + depth * 0.75, hi - 0.36, hi - 0.298, lumen);
        if (i < 6) B(l + 0.21, y + depth * 0.76, t + 0.33, r - 0.19, y + depth - 0.029, t + 0.459, oak);
      }
      if (profile) panel(l, r, y + reveal - 0.036, hi - 0.78, hi - 0.692, trim);
      if (bay && j % bay === 0) B(l, y + reveal + 0.26, t, l + 0.17, y + depth, hi, stone);
      if (balcony && i) B(l - 0.014, y - balcony + 0.046, lo, l + 0.014, y - balcony + 0.102, lo + 1.15, lead);
      if (i === 0) {
        const post = bay && j % bay === 0;
        const q = (post ? pier * 1.3 : pier) / 2;
        B(l - q, y - (post ? 0.103 : lip), z, l + q, y + reveal + 0.05, h, post ? wall : trim);
      }
    }
  }
  B(b - pier * 0.5, y - lip, z, b + pier * 0.5, y + reveal + 0.03, h, trim);
  for (const c of [a, b]) face(v(c, y, z), Y.scale(depth), Z.scale(h - z), wall);
}
export function vent(x, y, z, w, d, h, m = zinc) {
  B(x, y, z, x + w, y + d, z + h, m);
  B(x - 0.09, y - 0.094, z + h - 0.09, x + w + 0.09, y + d + 0.094, z + h + 0.04, lead);
  sides(x, y, x + w, y + d, (a) => {
    for (let q = z + 0.31; q < z + h - 0.16; q += 0.23) B(0.1, -0.078, q, a - 0.1, 0.024, q + 0.078, lead);
    for (let t = 0.12; t < a; t += 2.2) B(t - 0.047, -0.092, z, t + 0.047, 0.03, z + h, m);
  });
  for (let q = x + d * 0.44; q < x + w - 0.35 * d; q += d * 0.98) {
    const t = y + d / 2,
      r = d * 0.32;
    rodZ(q, t, z + h + 0.04, z + h + 0.18, r, ash, 14);
    rodZ(q, t, z + h + 0.18, z + h + 0.19, r * 0.87, iron, 14);
    for (let j = 0; j < 7; j++) {
      let p = j * 0.898;
      rod(v(q, t, z + h + 0.2), v(q + Math.cos(p) * r, t + Math.sin(p) * r, z + h + 0.2), 0.058, zinc, 4);
    }
  }
}
export function coping(a, b, u, t, h, m = ash) {
  B(a, b, h - 0.13, u, t, h, felt);
  sides(a, b, u, t, (w) => {
    B(0, 0, h, w, 0.238, h + 0.42, m);
    B(-0.024, -0.046, h + 0.42, w + 0.024, 0.279, h + 0.483, zinc);
  });
  for (let x = a + 2; x < u - 0.4; x += 3.6) B(x, b + 0.26, h, x + 0.019, t - 0.26, h + 0.008, ash);
}
export function canopy(a, b, y, z, d, m = zinc) {
  B(a, y - d, z - 0.089, b, y + 0.19, z + 0.026, glazing(-8));
  const n = Math.ceil((b - a) / 1.49);
  for (let i = 0; i <= n; i++) {
    const x = a + ((b - a) * i) / n;
    B(x - 0.048, y - d, z - 0.203, x + 0.048, y + 0.11, z + 0.04, m);
    if (i % 2 === 0) rod(v(x, y - d + 0.19, z + 0.037), v(x, y, z + 1.36), 0.022, m, 6);
  }
  for (let t of [y - d, y - 0.04]) B(a - 0.073, t - 0.073, z - 0.151, b + 0.073, t + 0.071, z + 0.064, m);
  B(a + 0.05, y - 0.23, z - 0.126, b - 0.05, y - 0.18, z - 0.089, lumen);
}
export function flag(x, y, z, us = false, length = 2.3) {
  rodZ(x, y, z - 3, z + 0.14, 0.045, zinc);
  const p = (i, t) => v(x + (length * i) / 10, y - 0.146 * Math.sin(i * 0.97), z - t * length * 0.54 - (0.14 * i) / 10);
  const red = new M(0xbc303b),
    white = new M(0xede9db),
    blue = new M(0x35466e);
  for (let i = 0; i < 10; i++)
    for (let j = 0; j < (us ? 13 : 1); j++) {
      const m = us ? (i < 4 && j < 7 ? blue : j % 2 ? white : red) : i < 2 || i >= 8 ? red : white,
        a = j / 13,
        b = us ? a + 1 / 13 : 1;
      quad(p(i, b), p(i + 1, b), p(i + 1, a), p(i, a), m);
    }
  if (!us)
    for (const s of pair) {
      const q = (i, t) => p(i, t).add(v(0, s * 0.011, 0));
      for (const [a, b, t] of [
        [4, 5, 0.4],
        [5, 6, 0.16],
        [6, 7, 0.46],
      ])
        quad(q(a, 0.58), q(b, 0.62), q(b, 0.38), q(a, t), red);
    }
}
export function bush(x, y, z, scale = 0.6) {
  for (let j = 0; j < 13; j++) {
    const t = j * 2.39,
      d = (j % 5) * 0.16 * scale,
      r = scale * (0.18 + (j % 5) * 0.025),
      h = scale * (1.2 - 0.21 * (j % 4));
    rodZ(
      x + d * Math.cos(t),
      y + d * Math.sin(t),
      z,
      z + h,
      r,
      new M([0x354530, 0x40532d, 0x516536, 0x59683e][j % 4], 0.0217),
      5,
      r * 0.67,
    );
  }
}
export function urn(x, y, z = 0.19) {
  rodZ(x, y, z, z + 0.73, 0.229, iron, 12, 0.414);
  rodZ(x, y, z + 0.68, z + 0.759, 0.436, lead, 14);
  bush(x, y, z + 0.74, 0.36);
  for (let i = 0; i < 11; i++) {
    let t = i * 2.39;
    rodZ(
      x + 0.26 * Math.cos(t),
      y + 0.26 * Math.sin(t),
      z + 0.98,
      z + 1.08 + 0.046 * (i % 4),
      0.061,
      i % 3 ? ivory : 0xbf4445,
      5,
      0.113,
    );
  }
}
