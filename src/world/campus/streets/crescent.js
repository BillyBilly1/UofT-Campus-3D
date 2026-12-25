// Wellesley Street West, looking east in #25 at 445–520 s and #7
// at 357–401 s. The measured axes are ways 8101705, 4000038 and
// 34081801. The 3.5 m clearance sign and the visible curb give
// vertical scale. Arch radius and approach gradients are estimates.
import { M } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { quad } from '../core/geometry.js';
import {
  westFace as west,
  eastFace as east,
  bridgeY,
  spring,
  bank,
  deck,
  toe,
  landing,
  approachX,
  curbRise,
} from '../../../simulation/campus/bridge.js';

const concrete = new M(0xb0a796, 0.0214);
const dark = new M(0x565349, 0.0214);
const curb = new M(0xb7ad99, 0.0212);
const stone = new M(0xa49780, 0.0216);
const soffit = new M(0x827d72, 0.0214);
const asphalt = new M(0x5c5954, 0.0213);
const seam = new M(0x45413a);
const white = new M(0xd3c9ae, 0.12);
const cut = new M(0x62623e, 0.0217);
const p = (x, v, z) => {
  x = approachX(x, v);
  return new V(x, bridgeY(x, v), z);
};

function slab(l, r, a, b, z, w, m) {
  quad(p(l, a, z), p(r, a, z), p(r, b, w), p(l, b, w), m);
}
function kerb(x, a, b, z, w, direction, m) {
  const l = p(x, a, z),
    r = p(x, b, w);
  const u = p(x, a, z + curbRise(a)),
    v = p(x, b, w + curbRise(b));
  if (direction < 0) quad(r, l, u, v, m);
  else quad(l, r, v, u, m);
}

// The skew underpass has a shallow parabolic soffit over an
// asymmetric transverse section. Expansion joints run across the deck.
function barrel() {
  for (let j = 0; j < 32; j++) {
    const a = -9 + (j * 18) / 32,
      b = -9 + ((j + 1) * 18) / 32;
    const z = spring(a),
      w = spring(b);
    slab(west, east, b, a, w, z, soffit);
    if (j === 0 || j === 31) slab(west + 0.26, east - 0.26, b, a, w - 0.026, z - 0.026, dark);
    for (const x of [west, east]) {
      const l = p(x, a, z),
        r = p(x, b, w),
        u = p(x, a, 4.62),
        t = p(x, b, 4.62);
      if (x === west) quad(r, l, u, t, concrete);
      else quad(l, r, t, u, concrete);
    }
    for (const x of [west + 0.46, west + 4.38, east - 4.38, east - 0.46])
      slab(x, x + 0.028, b, a, w - 0.006, z - 0.006, seam);
  }
  for (const v of [-9, 9]) {
    const [l, r] = v < 0 ? [east, west] : [west, east];
    quad(p(l, v, 0.095), p(r, v, 0.095), p(r, v, spring(v)), p(l, v, spring(v)), stone);
  }
}

function approachStrip(x, u) {
  const a = landing(x),
    b = landing(u);
  const road = x < 830 ? new M(0x968f81, 0.0214) : asphalt;
  const p = (r, t, h, d = 0) => new V(r.x, r[t], r[h] + d);
  for (const [l, r, k, m] of [
    ['south', 'north', 'road', road],
    ['v0', 'south', 'side', concrete],
    ['north', 'v1', 'side', new M(0x797977, 0.0214)],
  ]) {
    quad(p(a, l, k), p(b, l, k), p(b, r, k), p(a, r, k), m);
  }
  for (const [l, s] of [
    ['north', 1],
    ['south', -1],
  ]) {
    const [f, g] = s > 0 ? [a, b] : [b, a];
    quad(p(f, l, 'road'), p(g, l, 'road'), p(g, l, 'side'), p(f, l, 'side'), curb);
    const m = p(f, l, 'side', 0.003),
      n = p(g, l, 'side', 0.003);
    const edge = new V(0, s * 0.168);
    quad(m, n, n.add(edge), m.add(edge), curb);
  }
  for (let i = 1; i < 5; i++) {
    const g = landing(x + ((u - x) * i) / 5),
      h = landing(g.x + 0.011);
    quad(
      p(g, 'north', 'side', 0.003),
      p(h, 'north', 'side', 0.003),
      p(h, 'v1', 'side', 0.003),
      p(g, 'v1', 'side', 0.003),
      seam,
    );
  }
  for (const t of ['v0', 'v1']) {
    const [f, g] = t === 'v0' ? [a, b] : [b, a];
    const m = p(f, t, 'side'),
      n = p(g, t, 'side');
    quad(new V(m.x, m.y, 0.06), new V(n.x, n.y, 0.06), n, m, stone);
  }
}
function lowerRoad() {
  approachStrip(812.68, 819.9);
  approachStrip(851.1, 854.18);
  const a = 819.9,
    b = 851.1;
  slab(a, b, -6.37, 4.7, 0.19, 0.19, asphalt);
  for (const [s, v, end] of [
    [-1, -6.37, -9],
    [1, 4.7, 9],
  ]) {
    const route = new M(s > 0 ? 0x938c7c : 0x847d72, 0.0214);
    slab(a, b, Math.min(v, end), Math.max(v, end), 0.286, 0.286, route);
    slab(a, b, Math.min(v, v + 0.16 * s), Math.max(v, v + 0.16 * s), 0.289, 0.289, curb);
    slab(a, b, Math.min(v, v - 0.15 * s), Math.max(v, v - 0.15 * s), 0.195, 0.195, dark);
    const [l, r] = s > 0 ? [a, b] : [b, a];
    quad(p(l, v, 0.186), p(r, v, 0.186), p(r, v, 0.289), p(l, v, 0.289), concrete);
    for (let i = 0; i < 17; i++) {
      const x = a + 1.88 * i;
      slab(x, x + 0.012, Math.min(v, end), Math.max(v, end), 0.289, 0.289, seam);
    }
  }
  // In-situ concrete at the resurface line, old asphalt under the arch.
  slab(a, west - 0.55, -6.29, 4.62, 0.193, 0.193, new M(0xa49d91, 0.0214));
  for (const x of [822.5, 825.13, 827.87, west - 0.57]) slab(x, x + 0.018, -6.29, 4.62, 0.196, 0.196, dark);
  slab(east - 0.31, b, -3.14, 4.21, 0.194, 0.194, new M(0x454244, 0.0213));
  for (let i = 0; i < 7; i++)
    slab(827.43 + i * 3.22, 828.81 + i * 3.22, -0.867, -0.783, 0.197, 0.197, new M(0xb49346, 0.14));
  // Taper skirting where the newer pavement meets the original street.
  for (const x of [a, b]) {
    for (const [v, w, z] of [
      [-9, -6.37, 0.286],
      [-6.37, 4.7, 0.19],
      [4.7, 9, 0.286],
    ]) {
      if (x === a) quad(p(x, w, 0.086), p(x, v, 0.086), p(x, v, z), p(x, w, z), concrete);
      else quad(p(x, v, 0.086), p(x, w, 0.086), p(x, w, z), p(x, v, z), concrete);
    }
  }
  for (const v of [-9, 9]) {
    const [l, r] = v < 0 ? [a, b] : [b, a];
    quad(p(l, v, 0.11), p(r, v, 0.11), p(r, v, 0.286), p(l, v, 0.286), concrete);
  }
}

function shoulder(a, b, face, side) {
  const p0 = p(face, a, bank(face, a)),
    p1 = p(face, b, bank(face, b));
  for (let i = 0; i < 12; i++) {
    const x = face + (toe * side * i) / 12,
      y = face + (toe * side * (i + 1)) / 12;
    const l = Math.min(x, y),
      r = Math.max(x, y);
    quad(p(l, a, bank(l, a)), p(r, a, bank(r, a)), p(r, b, bank(r, b)), p(l, b, bank(l, b)), cut);
  }
  if (Math.abs(a) >= 20 && Math.abs(b) >= 20) return;
  const u = p(face, a, deck(face, a)),
    t = p(face, b, deck(face, b));
  if (side > 0) quad(p0, p1, t, u, stone);
  else quad(p1, p0, u, t, stone);
}

function approach(a, b, i) {
  const z = deck(838, a),
    w = deck(838, b);
  const h = z + curbRise(a),
    k = w + curbRise(b);
  slab(833.89, 842.89, a, b, z, w, asphalt);
  for (const [l, r, dir] of [
    [west, 833.89, 1],
    [842.89, east, -1],
  ]) {
    const x = dir > 0 ? r : l;
    const path = new M([0xaaa390, 0xada592, 0xa8a18f, 0xaaa492][i % 4], 0.0214);
    slab(l, r, a, b, h, k, path);
    kerb(x, a, b, z, w, dir, concrete);
    const c = x - dir * 0.168;
    slab(Math.min(c, x), Math.max(c, x), a, b, h + 0.004, k + 0.004, curb);
    const u = x + dir * 0.24;
    slab(u - 0.045, u + 0.045, a, b, z + 0.004, w + 0.004, white);
    for (const t of [c, (l + r) * 0.5]) slab(t - 0.005, t + 0.005, a, b, h + 0.006, k + 0.006, dark);
    if (i % 2 === 0) slab(l, r, a, a + 0.011, h + 0.004, h + 0.004 + (0.011 * (k - h)) / (b - a), dark);
  }
  if (i % 6 < 3) slab(838.337, 838.447, a, b, z + 0.005, w + 0.005, new M(0xd6ab54, 0.16));
  if (Math.abs((a + b) / 2) > 9) {
    shoulder(a, b, west, -1);
    shoulder(a, b, east, 1);
  }
  for (const x of [836.12, 840.67]) {
    // Linear wear follows the same curved approach as the crown.
    for (const d of [-0.791, 0.791])
      slab(x + d - 0.15, x + d + 0.15, a, b, z + 0.002, w + 0.002, new M(0x565351, 0.0213));
  }
}

export function crescent() {
  // The successor sidewalk splits from the older cross-path on a
  // shallow angle just beyond the southern taper.
  quad(
    new V(832.969, -77.16, 0.17),
    new V(834.17, -77.16, 0.17),
    new V(834.74, -62.231, 0.17),
    new V(833.47, -62.231, 0.17),
    concrete,
  );
  lowerRoad();
  drainage();
  barrel();
  const cuts = [0, 1.5, 3, 4.5, 6, 7.5, 9, 10.2];
  for (let i = 1; i <= 58; i++) cuts.push(10.2 + i);
  cuts.push(20);
  cuts.sort((a, b) => a - b);
  for (const sign of [-1, 1]) {
    for (let i = 1; i < cuts.length; i++) {
      const [a, b] = sign < 0 ? [-cuts[i], -cuts[i - 1]] : [cuts[i - 1], cuts[i]];
      approach(a, b, i);
    }
    const v = sign * 68.2;
    for (const [l, r, z] of [
      [west, 833.89, 0.172],
      [833.89, 842.89, 0.141],
      [842.89, east, 0.172],
    ]) {
      if (sign < 0) quad(p(l, v, 0.081), p(r, v, 0.081), p(r, v, z), p(l, v, z), stone);
      else quad(p(r, v, 0.081), p(l, v, 0.081), p(l, v, z), p(r, v, z), stone);
    }
    for (const [x, w] of [
      [west, -toe],
      [east, toe],
    ]) {
      const a = p(x, v, 0.075),
        b = p(x + w, v, 0.075),
        c = p(x + w, v, 0.101),
        d = p(x, v, 0.172);
      if (sign * w > 0) quad(b, a, d, c, stone);
      else quad(a, b, c, d, stone);
    }
    for (const x of [west - toe, east + toe]) {
      const start = sign * 9;
      const s = x < west ? 1 : -1;
      const [v0, v1] = sign * s > 0 ? [v, start] : [start, v];
      for (let j = 1; j <= 48; j++) {
        const f = v0 + ((v1 - v0) * (j - 1)) / 48,
          g = v0 + ((v1 - v0) * j) / 48;
        quad(p(x, f, 0.062), p(x, g, 0.062), p(x, g, bank(x, g)), p(x, f, bank(x, f)), stone);
      }
    }
    for (const x of [west, east]) {
      const a = x === west ? x - toe : x,
        b = x === west ? x : x + toe;
      const t = sign * 9;
      if (sign > 0) quad(p(a, t, 0.063), p(b, t, 0.063), p(b, t, 0.168), p(a, t, 0.168), stone);
      else quad(p(b, t, 0.063), p(a, t, 0.063), p(a, t, 0.168), p(b, t, 0.168), stone);
    }
  }
}

// The low road collects runoff beside the two abutments. Irregular repairs,
// drain slots, sealant and worn gutter edges are kept below the walk plane.
function drainage() {
  const iron = new M(0x363531, 0.35),
    steel = new M(0x686660, 0.57);
  const wet = new M(0x474848, 0.81),
    tarmac = new M(0x474647, 0.0213);
  for (const [x, v] of [
    [824.84, -6.02],
    [829.89, 4.37],
    [844.04, -6.04],
    [848.57, 4.36],
  ]) {
    slab(x - 0.419, x + 0.419, v - 0.258, v + 0.258, 0.198, 0.198, iron);
    for (let i = 0; i < 13; i++) {
      const t = x - 0.413 + i * 0.066;
      slab(t, t + 0.024, v - 0.244, v + 0.239, 0.201, 0.201, steel);
    }
    for (const u of [v - 0.25, v - 0.009, v + 0.229]) slab(x - 0.421, x + 0.422, u, u + 0.025, 0.204, 0.204, steel);
  }
  for (const [x, v, s] of [
    [831.2, 4.52, 0.73],
    [841.84, -6.23, -1],
    [847.37, 4.48, 1],
    [835.54, -6.16, -0.8],
  ]) {
    for (let i = 0; i < 19; i++) {
      const y = x + i * 0.138;
      const span = (k) => v - s * (0.033 + 0.121 * Math.sin(k * 0.173) + 0.05 * Math.cos(k * 1.347));
      const n = v + s * 0.084;
      const a = p(y, n, 0.198),
        b = p(y + 0.138, n, 0.198),
        c = p(y + 0.138, span(i + 1), 0.198),
        d = p(y, span(i), 0.198);
      if (s > 0) quad(a, d, c, b, wet);
      else quad(a, b, c, d, wet);
    }
  }
  const laneMark = new M(0x43413f, 0.0213);
  for (const [x, v, w] of [
    [829.12, 3.91, 4.6],
    [834.22, -4.87, 3.8],
    [841.11, 1.92, 6.5],
    [832.16, 0.421, 4.7],
  ]) {
    for (let i = 0; i < 18; i++) {
      const t = x + (w * i) / 18,
        u = x + (w * (i + 1)) / 18;
      const edge = (k) => v + 0.13 * Math.sin(k * 1.28 + v) + 0.19 * Math.sin(k * 0.35);
      const o = (k) => Math.min(edge(k) - 0.041, v - 0.28 - 0.23 * Math.sin(k * 1.237 + v) - 0.16 * Math.sin(k * 0.52));
      quad(p(t, o(i), 0.196), p(u, o(i + 1), 0.196), p(u, edge(i + 1), 0.196), p(t, edge(i), 0.196), tarmac);
    }
  }
  for (let j = 0; j < 6; j++) {
    const crack = (k) => p(824.16 + j * 4.693 + k * 0.085, -5.84 + k * 0.297, 0.199);
    for (let k = 0; k < 34; k++) {
      const m = crack(k),
        n = crack(k + 1);
      m.x += 0.11 * Math.sin(k * 2.84 + j);
      n.x += 0.11 * Math.sin((k + 1) * 2.84 + j);
      quad(m, m.add(new V(0.016, 0)), n.add(new V(0.013, 0)), n, laneMark);
    }
  }
  // At-grade continuation of the eastern curb at the crosswalk.
  for (const [x, y, w] of [
    [854.18, 8.88, 3.32],
    [858.57, 8.23, 1.28],
  ]) {
    const u = x + w,
      v = y - w * 0.148;
    quad(new V(x, y, 0.172), new V(u, v, 0.172), new V(u, v + 0.145, 0.172), new V(x, y + 0.145, 0.172), curb);
  }
}
