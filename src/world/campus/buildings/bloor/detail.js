import {stoneStep} from '../../streets/stone-step.js';
// Street elevations use a local tangent (+x to the right, +y into the room).
// Each reveal is a hole through the masonry with its own glazing and interior.
import { M } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { X, Y, Z } from '../../../../simulation/campus/coordinates.js';
import { B, quad, face, rod } from '../../core/geometry.js';
import { place, emitter } from '../design.js';
import { glazing, upperPane } from '../interiors.js';
export { M, V, X, Y, Z, B, quad, face, rod, place, emitter, glazing, upperPane };
export { group } from '../../../../engine/geometry/context.js';
export { inscription } from '../../../chinatown/buildings/dundas-inscriptions.js';

export const charcoal = new M(0x2a3134, 0.43),
  zinc = new M(0x76848a, 0.46),
  ash = new M(0x777475, 0.0214),
  brass = new M(0xb78c53, 0.42),
  oak = new M(0x86513a, 0.0218),
  lamp = new M(0xffe2ad, 1.67),
  slate = new M(0x434a55, 0.28),
  cream = new M(0xd3c6ac, 0.0212),
  brick = new M(0xa34830, 0.0215),
  sandstone = new M(0xad9081, 0.0216),
  basalt = new M(0x665454, 0.0216),
  lead = new M(0x4b4645, 0.39);
export const pair = [-1, 1];
export const v = (x, y, z = 0) => new V(x, y, z);
export const mix = (a, b, t) => a.add(b.sub(a).scale(t));
export const tri = (a, b, c, m) => quad(a, b, c, c, m);
export function span(a, b, build) {
  const p = v(...a),
    d = v(...b).sub(p);
  place(p, d.unit(), () => build(d.len()));
}
export function panel(a, b, y, z, h, m) {
  if (b > a && h > z) face(v(a, y, z), X.scale(b - a), Z.scale(h - z), m);
}
export function lip(a, b, y, z, d, m) {
  B(a, y - d, z - 0.19, b, y + 0.1, z, m);
  B(a, y - d - 0.024, z, b, y + 0.11, z + 0.047, lead);
}

// Half-round voussoirs in front of the spandrel. A separate return reaches
// the pane. The stone faces and glass share the same arc subdivision.
export function arch(x, y, z, r, thick, depth, mat, n = 16) {
  const at = (i, t, d) => v(x + Math.cos((i * Math.PI) / n) * t, y - d, z + Math.sin((i * Math.PI) / n) * t);
  for (let i = 0; i < n; i++) {
    const d = depth * (i === n >> 1 ? 1.17 : 1);
    quad(at(i, r, d), at(i, r + thick, d), at(i + 1, r + thick, d), at(i + 1, r, d), mat);
    quad(at(i, r, 0), at(i, r, d), at(i + 1, r, d), at(i + 1, r, 0), lead);
    quad(at(i, r + thick, d), at(i, r + thick, 0), at(i + 1, r + thick, 0), at(i + 1, r + thick, d), mat);
    quad(
      at(i, r, d + 0.003),
      at(i, r + thick, d + 0.003),
      at(i + 0.035, r + thick, d + 0.003),
      at(i + 0.035, r, d + 0.003),
      basalt,
    );
  }
}

export function opening(x, y, z, h, width, top, m, trim = cream, round = false, bars = 1, seed = 0) {
  const r = width / 2,
    l = x - r,
    b = x + r,
    s = h - (round ? r : 0),
    d = 0.26;
  const glass = glazing(z < 5 ? -6 : upperPane);
  const back = z < 5 ? 1.97 : 1.14;
  const wall = new M([0x443f39, 0x505256, 0x3e464b, 0x685449, 0x634d42][seed % 5], 0.3791 + (seed % 60) * 0.00001);
  panel(l, b, y + back, z, h, wall);
  face(v(l, y, z), Y.scale(back), Z.scale(h - z), basalt);
  face(v(b, y, z), Z.scale(h - z), Y.scale(back), basalt);
  face(v(l, y, z), X.scale(width), Y.scale(back), ash);
  face(v(l, y, h), Y.scale(back), X.scale(width), lead);
  if (seed % 4 === 1) panel(l, b, y + 0.61, h - (h - z) * 0.39, h, ash);
  if (z < 5) {
    B(l + 0.08, y + 1.12, z + 0.39, b - 0.08, y + 1.85, z + 0.49, oak);
    for (let i = 0; i < 3; i++)
      B(
        l + 0.1 + i * 0.13,
        y + 1.26,
        z + 0.49,
        l + 0.198 + i * 0.13,
        y + 1.58,
        z + 0.74 + i * 0.039,
        i === 1 ? brass : lead,
      );
  }
  panel(l, b, y + d, z, s, glass);
  if (round) {
    const p = (i, t) => v(x + r * Math.cos((i * Math.PI) / 12), y + t, s + r * Math.sin((i * Math.PI) / 12));
    for (let i = 0; i < 12; i++) {
      const a = p(i, 0),
        c = p(i + 1, 0);
      quad(c, a, v(a.x, y, top), v(c.x, y, top), m);
      quad(a, c, p(i + 1, d), p(i, d), lead);
      tri(v(x, y + d, s), p(i, d), p(i + 1, d), glass);
    }
    arch(x, y, s, r, 0.173, 0.081, trim, 13);
  } else {
    panel(l, b, y, h, top, m);
    B(l - 0.103, y - 0.084, h, b + 0.103, y + 0.056, h + 0.19, trim);
  }
  for (let i = 0; i <= bars; i++) {
    const t = l + (width * i) / bars;
    const end = s + (round ? Math.sqrt(Math.max(0, r * r - (t - x) ** 2)) : 0);
    B(t - 0.045, y + 0.122, z, t + 0.045, y + 0.269, end, charcoal);
  }
  for (const q of round ? [s, z + (s - z) * 0.51] : [z + (h - z) * 0.58])
    B(l, y + 0.117, q - 0.049, b, y + 0.268, q + 0.05, charcoal);
  B(l - 0.107, y - 0.187, z - 0.157, b + 0.107, y + 0.268, z, trim);
}
export function row(a, b, y, z, h, n, w, s, t, m, trim = cream, round = false, bars = 1) {
  for (let i = 0; i < n; i++) {
    const l = a + ((b - a) * i) / n,
      u = a + ((b - a) * (i + 1)) / n,
      x = (l + u) * 0.5;
    panel(l, x - w / 2, y, z, h, m);
    panel(x + w / 2, u, y, z, h, m);
    panel(x - w / 2, x + w / 2, y, z, s, m);
    opening(x, y, s, t, w, h, m, trim, round, bars, Math.round(x * 23 + s * 51 + 52500) % 977);
  }
}

export function door(x, y, z, w, h, frame = charcoal) {
  const a = x - w / 2,
    b = x + w / 2;
  for (const t of [a, x, b]) B(t - 0.059, y - 0.089, z, t + 0.059, y + 0.049, z + h, frame);
  for (const t of [z + 0.01, z + h - 0.13]) B(a, y - 0.084, t, b, y + 0.051, t + 0.115, frame);
  panel(a, b, y, z, z + h, glazing());
  for (const side of pair) {
    const t = x + side * 0.178;
    for (const r of [0.74, 1.47]) B(t - 0.025, y - 0.183, z + r, t + 0.025, y, z + r + 0.042, brass);
    rod(v(t, y - 0.179, z + 0.72), v(t, y - 0.179, z + 1.56), 0.023, brass, 7);
  }
}

// Full-height atrium with slab edges, soffit strips, railings, internal
// columns and a timber-lined back. Dimensions are inferred from bay spacing.
export function curtain(a, b, y, z, h, count, levels, doors = [], depth = 3.6) {
  const dy = (h - z) / levels,
    dx = (b - a) / count;
  for (let i = 0; i < levels; i++) {
    const lo = z + i * dy,
      hi = lo + dy;
    panel(a, b, y + depth, lo, hi, new M(i % 2 ? 0x59443a : 0x4a4946, 0.37913 + i * 0.00001));
    B(a, y + 0.13, lo, b, y + depth, lo + 0.12, ash);
    B(a, y + 0.16, hi - 0.32, b, y + depth, hi, lead);
    B(a, y + 0.33, hi - 0.349, b, y + 0.396, hi - 0.316, lamp);
    if (i) {
      B(a, y + 0.47, lo + 0.96, b, y + 0.51, lo + 1.016, zinc);
      for (let j = 1; j < count; j += 2) B(a + j * dx - 0.03, y + 0.46, lo, a + j * dx + 0.03, y + 0.52, lo + 1, zinc);
    }
    for (let j = 0; j < count; j++) {
      const l = a + j * dx,
        t = l + dx;
      if (!i && doors.includes(j)) {
        door((l + t) / 2, y + 0.024, z + 0.113, dx - 0.092, 2.456);
        panel(l, t, y + 0.04, z + 2.569, hi, glazing());
      } else panel(l, t, y + 0.042, lo, hi, glazing(i ? upperPane : -6));
      if (j % 3 === 0) B(l + 0.11, y + depth * 0.58, lo, l + 0.38, y + depth * 0.58 + 0.3, hi, cream);
      if (j % 4 === 1) {
        B(l, y + depth * 0.54, lo + 0.4, t, y + depth * 0.72, lo + 0.52, oak);
        for (const x of [l + 0.2, t - 0.2])
          B(x - 0.04, y + depth * 0.63, lo, x + 0.04, y + depth * 0.67, lo + 0.4, charcoal);
      }
    }
    for (const t of [lo, hi - 0.125, hi - 0.84]) B(a, y - 0.059, t, b, y + 0.132, t + 0.097, charcoal);
  }
  for (let j = 0; j <= count; j++) B(a + dx * j - 0.054, y - 0.116, z, a + dx * j + 0.054, y + 0.177, h, charcoal);
  face(v(a, y, z), Y.scale(depth), Z.scale(h - z), lead);
  face(v(b, y, z), Z.scale(h - z), Y.scale(depth), lead);
}

export function pavement(x, y, u, vv, z = 0.175) {
  B(x, y, 0.02, u, vv, z, new M(0xbab2a6, 0.0214));
  for (let a = x + 2.3; a < u; a += 2.3) B(a, y, z, u < a + 0.013 ? u : a + 0.013, vv, z + 0.003, ash);
  for (let b = y + 1.55; b < vv; b += 1.55) B(x, b, z + 0.001, u, b + 0.014, z + 0.004, ash);
}

export function steps(f) {
  const r = f.width / 2;
  for (let i = 0; i < f.n; i++) {
    const y = -f.landing - (f.n - i) * f.run,
      h = 0.175 + (i + 1) * f.rise;
    stoneStep(-r,y,.06,r,y+f.run,h,ash,cream,.061,.02);
  }
  const h = 0.175 + f.n * f.rise;
  B(-r, -f.landing, 0.05, r, f.recess, h, ash);
  for (const s of pair) {
    const x = s * (r - 0.118);
    for (const y of [-f.landing - f.n * f.run, -f.landing, -0.25]) {
      const z = y < -f.landing ? 0.175 : h;
      rod(v(x, y, z), v(x, y, z + 1), 0.039, charcoal);
    }
    rod(v(x, -f.landing - f.n * f.run, 1.175), v(x, -f.landing, h + 1), 0.048, charcoal);
    rod(v(x, -f.landing, h + 1), v(x, -0.24, h + 1), 0.048, charcoal);
  }
}
