// Shared details of the UC ranges. Outside is -Y. The silhouette, glazing
// and deep reveals are geometry at every viewing distance.
import { M } from '../../../engine/geometry/context.js';
import { roofSlate } from '../../../engine/materials/masonry.js';
import { V } from '../../../engine/geometry/math.js';
import { X, Y, Z } from '../../../simulation/campus/coordinates.js';
import { B, quad, face, rod, pole } from '../core/geometry.js';
import { Dice } from './design.js';
import { tri } from './botany.js';
import { glazing, upperPane } from './interiors.js';

export const stone = new M(0x585553, 0.0212),
  salt = new M(0x908a80, 0.0212);
export const shadow = new M(0x3c3936, 0.0212),
  soot = new M(0x373437, 0.0212);
export const honey = new M(0xab9376, 0.0212),
  cream = new M(0xc7b699, 0.0212);
export const flash = new M(0x597770, 0.37),
  lead = new M(0x414044, 0.37),
  iron = new M(0x28282d, 0.43);
export const slate = new M(0x848886, roofSlate),
  lilac = new M(0x706472, roofSlate);
const moulding = new M(0x8e7763, 0.0212),
  sash = new M(0xe0d7bc, 0.193);
const pi = Math.PI;
const pair = [-1, 1];

// Only the exterior, top lip and one end of each projecting course are
// exposed. Fit the joints against individual openings, never behind glass.
export function masonry(l, r, y, z, h, openings, seed, base = 0x535253, course = 0.255, grout = null) {
  const d = new Dice(seed);
  const accent =
    base > 0x897000
      ? [0x908572, 0xa29482, 0x867565, 0xb79778]
      : [0x393635, 0x736963, 0x8b8276, 0x5a5651, 0x433f3d, 0x756e64];
  const mortar = new M(d.tint(grout ?? base, 0.08), 0.0216);
  const rows = Math.max(1, Math.ceil((h - z) / course));
  function strip(a, b, bottom, top) {
    if (b - a < 0.002) return;
    face(new V(a, y, bottom), X.scale(b - a), Z.scale(top - bottom), mortar);
    const step = (top - bottom) / course;
    if (step < 0.29) return;
    while (b - a > 0.08) {
      let end = a + d.sample(0.28, 0.78) * (0.77 + 0.26 * step);
      if (end > b - 0.19) end = b;
      const tint =
        d.sample() < (base > 0xa80000 ? 0.033 : 0.083) ? d.pick(accent) : d.tint(base, base > 0xa80000 ? 0.054 : 0.115);
      const paint = new M(tint, 0.0212);
      const depth = d.sample(0.007, 0.035);
      const p = new V(a + 0.003, y - depth, bottom + (grout ? 0.009 : 0.005));
      const w = X.scale(end - a - (grout ? 0.018 : 0.007)),
        up = Z.scale(top - bottom - (grout ? 0.019 : 0.011));
      face(p, w, up, paint);
      face(p.add(up), w, Y.scale(depth + 0.003), paint);
      if (depth > 0.022) face(p.add(w), Y.scale(depth + 0.004), up, shadow);
      a = end;
    }
  }
  let low = z;
  const levels = new Set(Array.from({ length: rows }, (_, i) => z + ((i + 1) * (h - z)) / rows));
  for (const [, base, head, , rise] of openings) {
    if (base > z && base < h) levels.add(base);
    if (head + rise > z && head + rise < h) levels.add(head + rise);
  }
  const ordered = openings.slice().sort((a, b) => a[0] - b[0]);
  for (const high of [...levels].sort((a, b) => a - b)) {
    if (high - low < 0.0001) continue;
    let left = l;
    for (const [x, base, head, r, rise] of ordered) {
      if (base >= high - 0.0001 || head + rise <= low + 0.0001) continue;
      strip(left, x - r, low, high);
      left = Math.max(left, x + r);
    }
    strip(left, r, low, high);
    low = high;
  }
}

// Rolled and ashlar arches. The intrados, archivolt and extrados have
// different stone finishes. Separate wedges preserve the radial joints.
export function arch(x, y, z, rx, rz, width, depth, paint = cream, n = 13, lining = shadow) {
  const at = (a, t = 0) => new V(x + (rx + t) * Math.cos(a), y, z + (rz + t) * Math.sin(a));
  const back = Y.scale(depth);
  for (let i = 0; i < n; i++) {
    const a = (i * pi) / n,
      b = ((i + 1) * pi) / n;
    const l = at(a),
      r = at(b),
      p = at(a, width),
      q = at(b, width);
    const mat = i % 6 === 2 && width > 0.125 ? (paint === cream ? honey : salt) : paint;
    quad(l, p, q, r, mat);
    quad(l, r, r.add(back), l.add(back), lining);
    quad(p, p.add(back), q.add(back), q, mat);
    if (i && width > 0.112) {
      const joint = Y.scale(-0.003);
      quad(l.add(joint), p.add(joint), at(a + 0.011, width).add(joint), at(a + 0.011).add(joint), shadow);
    }
  }
}

export function shaft(x, y, z, h, r, mat = honey) {
  pole(x, y, z, h, r, mat, 8);
  for (const [level, a, b, c] of [
    [z, 1.42, 1.14, 0.12],
    [h - 0.165, 1, 1.59, 0.14],
  ]) {
    rod(new V(x, y, level), new V(x, y, level + c), a * r, mat, 7, b * r);
  }
  B(x - r * 1.54, y - r * 1.54, h - 0.044, x + r * 1.54, y + r * 1.54, h + 0.053, cream);
  B(x - r * 1.48, y - r * 1.48, z - 0.046, x + r * 1.48, y + r * 1.48, z + 0.046, salt);
}

// An aperture is [centre, sill, spring, halfWidth, rise, type].
// Each opening gets a recessed optical surface with a furnished recess
// beyond it. Neighbouring sashes share the same head and transom.
export function windowBay([x, z, h, r, rise, kind = 'plain'], seed, depth = 0.73) {
  const d = new Dice(seed);
  const a = x - r,
    b = x + r,
    hl = h - z,
    pane = glazing(upperPane);
  const py = Math.min(0.128, depth * 0.26);
  const room = new M(d.pick([0x262829, 0x393634, 0x292924, 0x393938]), 0.3791 + (d.next() % 64) * 0.00001);
  face(new V(a, depth, z), X.scale(2 * r), Z.scale(hl + rise), room);
  for (const sign of pair) {
    const u = x + sign * r;
    face(new V(u, sign < 0 ? 0 : depth, z), Y.scale(-sign * depth), Z.scale(hl), sign < 0 ? salt : shadow);
    B(u - sign * 0.011, -0.159, z - 0.023, u + sign * 0.154, 0.023, h + 0.018, kind === 'plain' ? salt : honey);
    B(u - 0.136, -0.204, h - 0.074, u + 0.134, 0.03, h + 0.035, salt);
    B(u - 0.041, py - 0.083, z, u + 0.041, py + 0.023, h, sash);
  }
  face(new V(a, 0, z), X.scale(2 * r), Y.scale(depth), honey);
  const at = (i, y) => new V(x + r * Math.cos((i * pi) / 12), y, h + rise * Math.sin((i * pi) / 12));
  if (rise > 0) {
    for (let i = 0; i < 12; i++) {
      const l = at(i, 0),
        t = at(i + 1, 0);
      const high = new V(l.x, 0, h + rise),
        high2 = new V(t.x, 0, h + rise);
      quad(l, high, high2, t, stone);
      quad(l, t, at(i + 1, depth), at(i, depth), shadow);
      tri(new V(x, py, h), at(i, py), at(i + 1, py), pane);
    }
    arch(x, -0.177, h, r, rise, 0.188, 0.19, kind === 'plain' ? salt : honey, 12);
    arch(x, py - 0.064, h, r - 0.041, rise - 0.039, 0.05, 0.067, sash, 12);
    if (kind === 'grand' || kind === 'leaded') {
      arch(x, -0.24, h, r + 0.148, rise + 0.147, 0.079, 0.15, cream, 12);
      arch(x, -0.136, h, r + 0.235, rise + 0.235, 0.092, 0.148, shadow, 12);
    }
  } else B(a - 0.182, -0.164, h, b + 0.182, 0.12, h + 0.165, salt);
  face(new V(a, py, z), X.scale(2 * r), Z.scale(hl), pane);
  const glassBar = (v, w) => B(a, py - 0.043, v - w, b, py + 0.017, v + w, sash);
  if (kind !== 'leaded') glassBar(z + hl * 0.622, 0.023);
  glassBar(z + 0.044, 0.046);
  if (kind === 'grid' || kind === 'vent') {
    glassBar(z + hl * 0.282, 0.016);
    glassBar(h, 0.02);
    for (const sign of pair)
      B(x + sign * r * 0.324 - 0.012, py - 0.044, z, x + sign * r * 0.324 + 0.012, py + 0.011, h + rise * 0.937, sash);
  }
  // Quiet reading niches. Room colours are deliberately restrained
  // to retain the deep black and ivory rhythm of the masonry.
  if (kind === 'blind' || (kind !== 'leaded' && kind !== 'grid' && d.sample() < 0.27)) {
    const bottom = z + hl * (kind === 'blind' ? 0.34 : d.sample(0.37, 0.84));
    face(
      new V(a, py + 0.031, bottom),
      X.scale(2 * r),
      Z.scale(h + rise - bottom),
      new M(d.tint(0x948f86, 0.072), 0.22),
    );
    B(a, py + 0.02, bottom, b, py + 0.045, bottom + 0.028, moulding);
  }
  if (kind !== 'leaded' && depth > 0.5 && r > 0.395 && seed % 4 < 2) {
    const start = a + 0.08,
      edge = Math.min(b - 0.034, a + 0.68);
    B(start, depth - 0.234, z + 0.13, edge, depth - 0.009, z + 0.18, moulding);
    for (let i = 0; i < 7; i++) {
      const x = start + 0.023 + i * 0.074;
      B(
        x,
        depth - 0.203,
        z + 0.18,
        x + 0.061,
        depth - 0.018,
        z + d.sample(0.325, 0.475),
        new M(d.pick([0x644538, 0x64594c, 0x3b4748, 0x4c372f]), 0.195),
      );
    }
  }
  B(a - 0.211, -0.238, z - 0.103, b + 0.21, 0.037, z + 0.023, cream);
  B(a - 0.153, -0.173, z - 0.176, b + 0.154, 0.034, z - 0.109, shadow);
}

export function sill(l, r, z, project = 0.232) {
  B(l, -project, z - 0.117, r, 0.077, z + 0.018, shadow);
  B(l - 0.014, -project - 0.038, z + 0.019, r + 0.014, 0.072, z + 0.089, stone);
}

// A blind corbel arcade changes pitch along the sloping shoulders.
export function corbels(l, r, z, h, n, mat = salt, project = 0.18) {
  const step = (r - l) / n;
  for (let j = 0; j < n; j++) {
    const x = l + step * (j + 0.5),
      level = z + ((j + 0.5) * (h - z)) / n;
    const rise = Math.min(0.282, step * 0.358);
    arch(x, -project, level, step * 0.502, rise, 0.082, project + 0.025, mat, 7);
    const a = x - step * 0.5;
    B(a - 0.067, -project - 0.026, level - 0.173, a + 0.066, 0.044, level + 0.019, mat);
    B(a - 0.092, -project - 0.05, level - 0.033, a + 0.09, -0.034, level + 0.047, honey);
  }
}

// Regularly spaced open iron loops at the tops of the pavilion roofs.
// Thin bars are four-sided; no flat cutout faces or distant substitutes.
export function ironwork(l, r, y, z, ornate = true) {
  const n = Math.ceil((r - l) / (ornate ? 0.397 : 1.365));
  const step = (r - l) / n;
  const bar = (x, a, b, h, r = 0.019) => rod(new V(x, y, z + a), new V(b, y, z + h), r, iron, 4);
  const high = ornate ? 0.612 : 0.238;
  bar(l, 0.079, r, 0.079, 0.026);
  bar(l, high, r, high, 0.022);
  for (let i = 0; i <= n; i++) {
    const x = l + i * step,
      post = i === 0 || i === n,
      top = post && ornate ? 1.423 : high + 0.372;
    bar(x, -0.061, x, top, post ? 0.034 : 0.023);
    bar(x - 0.091, top - 0.2, x + 0.091, top - 0.2);
    rod(new V(x, y, z + top - 0.112), new V(x, y, z + top + 0.064), 0.061, iron, 5, 0.004);
    if (ornate && i < n) {
      const p = (j) =>
        new V(x + step * (0.5 + 0.5 * Math.cos(j * pi * 0.25)), y, z + 0.352 + 0.265 * Math.sin(j * pi * 0.25));
      for (let k = 0; k < 8; k++) rod(p(k), p(k + 1), 0.015, iron, 4);
    }
  }
}

// Reconstructed grey-violet slate courses and narrow oxidized seams.
export function stripes(a, b, c, d, count = 28, bands = true) {
  const at = (p, q, t) => p.add(q.sub(p).scale(t));
  const dither = new Dice(3771 + Math.round(a.x * 137));
  // The rafter length varies from the steep pavilion to the lower hips.
  // Match the 172 mm slate exposure and retain the surveyed band pattern.
  const run = d.sub(a).add(c.sub(b)).len() * 0.5;
  count = Math.max(count, Math.round(run/0.172));
  const edging = new M(0x494846, 0.314);
  for (let j = 0; j < count; j++) {
    const t = j / count,
      v = (j + 1) / count;
    const p = at(a, d, t),
      q = at(b, c, t),
      u = at(b, c, v),
      w = at(a, d, v);
    const lip = Z.scale(0.008);
    if (bands === 'chevron') {
      // East side only. Stagger each course by half a slate. The centre
      // band climbs and falls in repeating Vs below two level courses.
      const tiles = 110,
        offset = j % 2 ? 0.5 : 0;
      for (let k = 0; k < tiles + offset; k++) {
        const lo = Math.max(0, (k - offset) / tiles),
          hi = Math.min(1, (k + 1 - offset) / tiles);
        const saw = Math.abs((((lo + hi) * 4) % 1) - 0.5) * 2;
        const mauve =
          (t > 0.127 && t < 0.205) || (t > 0.76 && t < 0.836) || Math.abs(t - (0.376 + saw * 0.237)) < 0.062;
        const tint = new M(dither.tint(mauve ? lilac.col : slate.col, 0.047), roofSlate);
        quad(at(p, q, lo).add(lip), at(p, q, hi).add(lip), at(w, u, hi), at(w, u, lo), tint);
      }
    } else {
      const material = bands && ((t > 0.165 && t < 0.344) || (t > 0.55 && t < 0.731)) ? lilac : slate;
      const tint = new M(dither.tint(material.col, 0.037), roofSlate);
      quad(p.add(lip), q.add(lip), u, w, tint);
    }
    quad(p, q, q.add(lip), p.add(lip), edging);
  }
  for (const [v, w] of [
    [a, d],
    [b, c],
  ])
    rod(v, w, 0.041, flash, 5);
}

export function roofStrip(l, r, y, back, e, h, bands = true) {
  const ridge = (y + back) / 2;
  const a = new V(l, ridge, h),
    b = new V(r, ridge, h);
  stripes(new V(l, y, e), new V(r, y, e), b, a, 29, bands);
  stripes(new V(r, back, e), new V(l, back, e), a, b, 29, bands);
  B(l, y, e - 0.12, r, back, e, lead);
  for (const x of [l, r])
    tri(new V(x, x === l ? back : y, e), new V(x, x === l ? y : back, e), new V(x, ridge, h), shadow);
  rod(a, b, 0.087, flash, 6);
}

// Narrow patinated hoods with a shallow round opening below the point.
// Their backs actually intersect the slates, even on the steeper fields.
export function vent(x, y, z, w, high) {
  const root = new V(x, y - 0.12, z),
    apex = new V(x, y + w * 0.57, z + high);
  const mid = root.add(new V(0, -0.116, 0.321 * high));
  const shingle = new M(0x595459, roofSlate);
  const zinc = new M(0x789486, 0.36);
  for (const s of pair) {
    const side = root.add(X.scale(s * w * 0.5));
    const back = side.add(Y.scale(w * 1.248));
    if (s < 0) {
      tri(side, mid, apex, flash);
      tri(side, root, mid, soot);
      tri(back, side, apex, shingle);
    } else {
      tri(apex, mid, side, flash);
      tri(mid, root, side, soot);
      tri(apex, side, back, shingle);
    }
    rod(side, mid, 0.035, zinc, 5);
    rod(side, apex, 0.038, flash, 5);
    rod(side, back, 0.047, lead, 5);
  }
  arch(x, y - 0.29, z, w * 0.279, w * 0.223, 0.073, 0.151, honey, 11);
  const pt = (i) => new V(x + w * 0.279 * Math.cos((i * pi) / 13), y - 0.211, z + w * 0.223 * Math.sin((i * pi) / 13));
  for (let i = 0; i < 13; i++) tri(new V(x, y - 0.218, z), pt(i), pt(i + 1), iron);
  rod(mid, apex, 0.051, zinc, 6);
}
