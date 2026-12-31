// 63 St George, viewed from the west. The 1872 house has a later
// horizontal upper storey. The stairs turn up beside the south wall.
import { site, survey } from '../context.js';
import {
  group,
  M,
  segment,
  plate,
  quad,
  v,
  rod,
  reveal,
  pole,
  emitter,
  lamp,
  B,
  letters,
  bronze,
} from '../park-east/common.js';
import { shrubs } from './music-yard.js';
import { block } from '../../../../engine/geometry/context.js';
import { mowatStair as stair, stairTop } from '../../../../simulation/campus/park-west.js';

const buff = new M(0xb19c88, 0.0216),
  band = new M(0x9e8a77, 0.0216),
  ash = new M(0x948576, 0.0216),
  cream = new M(0xe3d6bd, 0.0216),
  trim = new M(0xcebfa9, 0.0218),
  paint = new M(0xe5dece, 0.28),
  roof = new M(0x575862, 0.0214),
  lead = new M(0x686667, 0.33),
  stone = new M(0xa39687, 0.0216),
  oak = new M(0x4a3530, 0.0218),
  wood = new M(0x795439, 0.0218),
  brass = new M(0xb58a55, 0.48),
  iron = new M(0x363634, 0.43);
const top = stairTop(stair),
  eave = 10.755;
const palette = [0xa18a73, 0xb39d83, 0x93806d, 0x927969, 0xb6a490].map((c) => new M(c, 0.0216));

function footing(f, a, b) {
  f.panel(a, b, -0.071, 1.165, 0, band);
  for (let k = 0; k < 4; k++) {
    const z = 0.09 + k * 0.264;
    for (let i = 0, u = a; u < b - 0.031; i++) {
      const w = (i === 0 && k % 2 ? 0.36 : 0.648) + 0.112 * Math.cos(i + k * 3.219 + a);
      const r = Math.min(b, u + w);
      f.ledge(u, r - 0.012, z, z + 0.249, -0.023, 0.046 + 0.019 * Math.sin(i * 3 + k), palette[(i + 3 * k) % 5]);
      u = r;
    }
  }
  f.ledge(a - 0.028, b + 0.028, 1.134, 1.249, -0.017, 0.101, trim);
}
function header(f, x, r, z) {
  // Segmental eyebrow, with a taller projecting central key.
  const h = (u) => z + 0.126 * (1 - u * u);
  for (let i = 0; i < 8; i++) {
    const a = i / 4 - 1,
      b = a + 0.25,
      t = r + 0.192;
    const p = f.at(x + a * t, h(a) + 0.099, 0.098),
      q = f.at(x + b * t, h(b) + 0.099, 0.098);
    // The hood is a swept moulding. Share the end sections of adjacent
    // stones and close the soffit as seen from the ground.
    const section = (u) =>
      [
        [-0.012, -0.009],
        [-0.012, 0.102],
        [0.115, 0.102],
        [0.148, 0.141],
        [0.201, 0.141],
        [0.212, 0.009],
      ].map(([rise, d]) => f.at(x + u * t, h(u) + rise, d));
    const l = section(a),
      rgt = section(b);
    for (let k = 0; k < l.length - 1; k++) quad(rgt[k], l[k], l[k + 1], rgt[k + 1], k === 2 ? trim : cream);
    if (i === 0 || i === 7) {
      const edge = i === 0 ? l : rgt;
      const end = (a, b, c, d) => (i === 0 ? quad(a, b, c, d, trim) : quad(d, c, b, a, trim));
      end(edge[0], edge[1], edge[2], edge[5]);
      end(edge[5], edge[2], edge[3], edge[4]);
    }
    rod(p, q, 0.041, trim, 6);
  }
  f.ledge(x - 0.077, x + 0.077, z - 0.01, z + 0.396, -0.008, 0.165, cream);
  f.ledge(x - 0.11, x + 0.11, z + 0.287, z + 0.378, 0.119, 0.193, trim);
}
function sash(f, a, b, z, h, x, r, lo, hi, { pair = false, depth = 1.34, upper = false } = {}) {
  const l = x - r,
    t = x + r;
  f.panel(a, l, z, h, 0, buff);
  f.panel(t, b, z, h, 0, buff);
  f.panel(l, t, z, lo, 0, buff);
  f.panel(l, t, hi, h, 0, buff);
  reveal(f, l, t, lo, hi, { depth, plane: -0.181, frame: paint, divisions: pair ? 2 : 1, sill: false });
  for (const u of pair ? [l, x, t] : [l, t]) f.ledge(u - 0.041, u + 0.041, lo, hi, -0.201, -0.075, paint);
  for (const s of [lo, (hi + lo) / 2, hi]) f.ledge(l, t, s - 0.031, s + 0.041, -0.189, -0.069, trim);
  for (const u of [l, t])
    f.ledge(u - 0.066, u + 0.064, lo - 0.03, hi + 0.076, -0.122, 0.067, upper ? trim : cream);
  f.ledge(l - 0.136, t + 0.136, lo - 0.088, lo + 0.02, -0.144, 0.165, cream);
  f.ledge(l - 0.101, t + 0.101, hi, hi + 0.086, -0.145, 0.071, trim);
  if (!upper) header(f, x, r, hi + 0.017);
}
function bay(f, c) {
  const p = (s, d) => {
    const w = f.at(c + s, 0, d);
    return [w.x, w.y];
  };
  const edge = [p(-1.843, 0), p(-0.907, 1.052), p(0.907, 1.052), p(1.843, 0)];
  for (let i = 0; i < 3; i++) {
    const w = segment(edge[i], edge[i + 1]),
      b = w.width;
    footing(w, 0, b);
    sash(w, 0, b, 1.248, 4.391, b / 2, i === 1 ? 0.52 : 0.365, 1.56, 3.719, { depth: i === 1 ? 1.67 : 0.743 });
    const z = 4.275;
    w.ledge(-0.082, b + 0.082, z - 0.071, z + 0.074, -0.088, 0.148, trim);
    w.ledge(-0.115, b + 0.115, z + 0.062, z + 0.147, -0.097, 0.197, lead);
    for (const x of [0.075, b - 0.075]) w.ledge(x - 0.04, x + 0.04, 1.27, 4.186, -0.011, 0.05, trim);
    w.ledge(0.165, b - 0.165, 1.255, 1.453, 0.004, 0.042, band);
  }
  plate(edge, 4.423, roof);
  const m = f.at(c, 0, 0);
  block(m.x - 1.075, m.y - 1.465, m.x + 0.019, m.y + 1.465);
}
function cornice(f, h, main) {
  const w = f.width;
  f.ledge(-0.125, w + 0.125, h - 0.656, h - 0.513, -0.037, 0.139, trim);
  f.ledge(-0.291, w + 0.291, h - 0.358, h - 0.263, -0.034, 0.364, trim);
  const d = main ? 0.725 : 0.393;
  f.ledge(-d, w + d, h - 0.258, h - 0.146, -0.09, d, cream);
  f.ledge(-d - 0.037, w + d + 0.037, h - 0.146, h - 0.051, -0.122, d + 0.037, band);
  f.ledge(-d - 0.065, w + d + 0.065, h - 0.051, h + 0.011, -0.137, d + 0.065, lead);
  const n = Math.max(1, Math.round(w / (main ? 0.461 : 0.737)));
  for (let i = 0; i < n; i++) {
    const x = (w * (i + 0.5)) / n;
    f.ledge(x - 0.064, x + 0.064, h - 0.491, h - 0.25, 0.033, d - 0.056, trim);
    f.ledge(x - 0.053, x + 0.053, h - 0.634, h - 0.466, 0.012, 0.221, cream);
  }
}
function elevation(f, j, h) {
  const w = f.width,
    street = j === 15 || j === 17,
    feature = j === 15;
  const count = j === 17 ? 2 : Math.max(1, Math.round(w / 2.96));
  if (j === 6 || j === 7) {
    // Party wall facing the addition, exposed only above its lower roof.
    f.panel(0,w,6.19,h,0,buff);
    cornice(f,h,false);
    return;
  }
  if (j === 13) {
    entry(f);
    return;
  }
  if (w < 1.87 || j === 3) {
    f.panel(0, w, -0.043, h, 0, buff);
    cornice(f, h, false);
    return;
  }
  if (feature) {
    const c = w * 0.496,
      b = c - 1.843,
      t = c + 1.843;
    for (const [l, r] of [
      [0, b],
      [t, w],
    ]) {
      footing(f, l, r);
      f.panel(l, r, 1.248, 4.391, 0, buff);
    }
    bay(f, c);
    for (const s of [-1, 1]) sash(f, s < 0 ? 0 : c, s < 0 ? c : w, 4.39, 7.68, c + s * 0.554, 0.416, 4.818, 6.942);
    for (const x of [0.173, w - 0.173]) f.ledge(x - 0.125, x + 0.125, 1.212, h - 0.323, -0.017, 0.071, buff);
  } else {
    footing(f, 0, w);
    for (let i = 0; i < count; i++) {
      const l = (w * i) / count,
        t = (w * (i + 1)) / count,
        c = (l + t) / 2;
      sash(f, l, t, 1.245, 4.39, c, 0.484, 1.611, 3.685);
      sash(f, l, t, 4.39, 7.68, c, 0.482, 4.853, 6.931);
    }
  }
  for (const z of [4.37, 7.545]) f.ledge(-0.051, w + 0.051, z, z + 0.082, -0.113, 0.094, trim);
  const n = feature ? 1 : street ? 2 : count;
  for (let i = 0; i < n; i++) {
    const l = (w * i) / n,
      r = (w * (i + 1)) / n;
    sash(f, l, r, 7.68, h, (l + r) / 2, Math.min(0.795, (r - l) * 0.352), 8.253, h - 0.864, {
      pair: true,
      upper: true,
    });
  }
  for (const z of [7.69, 7.792, 8.059])
    f.ledge(-0.111, w + 0.111, z, z + (z === 7.792 ? 0.144 : 0.064), -0.124, 0.156, cream);
  for (let z = 8.39; z < h - 0.52; z += 0.36)
    for (let i = 0; i < n; i++) {
      const l = (w * i) / n,
        r = (w * (i + 1)) / n,
        c = (l + r) / 2;
      if (r - l > 2.044)
        for (const [a, b] of [
          [l, c - 0.87],
          [c + 0.87, r],
        ])
          f.ledge(a, b, z, z + 0.026, -0.002, 0.023, band);
    }
  cornice(f, h, street || j === 14 || j === 0 || j === 1);
  if (w > 5) {
    const a = 0.249;
    rod(f.at(a, 0.187, 0.15), f.at(a, h - 0.227, 0.15), 0.06, lead, 7);
    for (let z = 0.884; z < h - 0.52; z += 1.645)
      f.ledge(a - 0.087, a + 0.087, z, z + 0.046, 0.025, 0.219, bronze);
  }
}

function entry(f) {
  const c = f.width / 2,
    x = stair.x,
    y = stair.y;
  f.panel(0, f.width, -0.048, top, 0, ash);
  for (const s of [-1, 1]) {
    const u = c + s * 0.795;
    f.ledge(u - 0.069, u + 0.069, top, 4.061, -0.216, 0.118, cream);
    f.panel(s < 0 ? 0 : u, s < 0 ? u : f.width, top, 4.118, 0, buff);
    const a = c + s * 0.372;
    f.ledge(a - 0.37, a + 0.37, top, 3.645, -0.321, -0.186, oak);
    for (const z of [1.491, 1.919]) f.ledge(a - 0.292, a + 0.292, z, z + 0.336, -0.21, -0.108, wood);
    f.panel(a - 0.273, a + 0.273, 2.501, 3.488, -0.126, new M(0xc1d6e4, -7));
    for (const b of [a - 0.292, a, a + 0.292]) f.ledge(b - 0.019, b + 0.019, 2.482, 3.55, -0.189, -0.082, wood);
    for (const b of [2.482, 2.912, 3.503])
      f.ledge(a - 0.311, a + 0.311, b - 0.024, b + 0.024, -0.172, -0.071, wood);
    const k = c + s * 0.13;
    rod(f.at(k, 2.273, -0.007), f.at(k, 2.622, -0.007), 0.025, brass, 7);
    for (const z of [2.273, 2.622]) rod(f.at(k, z, -0.157), f.at(k, z, -0.007), 0.032, brass, 7);
  }
  f.ledge(c - 0.065, c + 0.065, top, 3.677, -0.19, -0.072, oak);
  f.ledge(c - 0.861, c + 0.861, 3.571, 4.138, -0.292, 0.049, oak);
  letters(f, '63', c, 3.732, 0.362, 0.169, 0.061, brass);
  sash(f, 0, f.width, 4.09, 7.68, c, 0.53, 4.757, 6.931);
  sash(f, 0, f.width, 7.68, eave, c, 0.687, 8.26, 9.878, { upper: true, pair: true });
  cornice(f, eave, true);
  B(x, y - 1.127, 0.097, 492.696, y + 1.134, top, ash);
  for (let i = 0; i < stair.count; i++) {
    const a = x - i * stair.tread,
      z = top - i * stair.rise;
    B(a - stair.tread, y - 1.045, 0.103, a + 0.003, y + 1.045, z - 0.065, ash);
    B(a - stair.tread - 0.029, y - 1.055, z - 0.065, a + 0.009, y + 1.055, z, trim);
  }
  for (const s of [-1, 1]) {
    const t = y + s * 1.047;
    for (const a of [x + 0.161, 492.292]) {
      B(a - 0.142, t - 0.113, top, a + 0.142, t + 0.113, 2.105, band);
      B(a - 0.161, t - 0.131, 2.101, a + 0.161, t + 0.131, 2.218, cream);
      pole(a, t, 2.21, 3.85, 0.108, paint, 10, 0.09);
      for (const z of [2.246, 3.755, 3.814]) pole(a, t, z, z + 0.073, 0.134, cream, 10);
      B(a - 0.156, t - 0.135, 3.858, a + 0.156, t + 0.135, 4.053, trim);
    }
    const rail = (i) => v(x - (i + 0.5) * stair.tread, t, top + 0.879 - stair.rise * i);
    for (let i = 0; i < stair.count; i++) {
      const p = rail(i);
      pole(p.x, t, p.z - 0.901, p.z, 0.025, iron, 6);
    }
    rod(rail(-0.33), rail(7.42), 0.042, iron, 7);
    rod(v(x, t, top + 0.95), v(492.219, t, top + 0.95), 0.046, iron, 7);
    for (let j = 1; j < 17; j++) pole(x + 0.284 + j * 0.164, t, top, top + 0.95, 0.021, iron, 5);
  }
  B(x - 0.19, y - 1.179, 3.993, 492.695, y + 1.207, 4.23, trim);
  B(x - 0.288, y - 1.258, 4.217, 492.698, y + 1.248, 4.331, cream);
  B(x - 0.32, y - 1.286, 4.321, 492.697, y + 1.257, 4.414, lead);
  for (let i = 0; i < 13; i++)
    B(x - 0.204 + i * 0.269, y - 1.144, 3.936, x - 0.128 + i * 0.269, y + 1.147, 4.005, paint);
  pole(490.728, y, 3.693, 4.058, 0.032, iron, 6);
  pole(490.728, y, 3.434, 3.717, 0.112, lamp, 8);
  for (const z of [3.4, 3.699]) pole(490.728, y, z, z + 0.048, 0.158, iron, 8);
  emitter(v(490.728, y, 3.346), 3.727, 3.6, 0xffdaa3, 2);
}
function rooftop(p) {
  plate(p, eave, roof);
  for (let x = 487.417; x < 502.5; x += 1.757)
    B(x, x < 492.633 ? -52.037 : -54.102, eave - 0.019, x + 0.028, -37.881, eave + 0.022, lead);
  for (const [x, y, w, d] of [
    [487.058, -40.8, 0.491, 0.94],
    [486.551, -47.42, 0.483, 0.817],
    [493.525, -54.478, 1.148, 0.46],
    [495.06, -37.946, 0.988, 0.512],
    [501.86, -37.705, 0.542, 1.084],
    [502.013, -50.684, 0.548, 1.084],
  ]) {
    B(x - w / 2, y - d / 2, eave - 0.104, x + w / 2, y + d / 2, 11.513, band);
    B(x - w / 2 - 0.071, y - d / 2 - 0.083, 11.501, x + w / 2 + 0.071, y + d / 2 + 0.083, 11.63, trim);
    for (const s of [-1, 1]) {
      const u = x + (w > d ? 0.235 * s : 0),
        t = y + (d > w ? 0.229 * s : 0);
      pole(u, t, 11.626, 11.701, 0.164, lead, 8);
      pole(u, t, 11.697, 11.707, 0.12, iron, 8);
    }
  }
  B(490.07, -45.381, eave, 491.04, -44.611, 10.987, lead);
  B(490.022, -45.425, 10.972, 491.074, -44.579, 11.066, new M(0x9d6653, 0.32));
  B(496.55, -49.681, eave, 498.082, -48.16, 11.071, lead);
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 3; j++)
      B(
        496.607 + i * 0.489,
        -49.628 + j * 0.49,
        11.068,
        497.05 + i * 0.489,
        -49.185 + j * 0.49,
        11.095,
        new M(0x52687b, -7),
      );
}
// The blue and gold marker is on the lawn south of the stairs in
// Alan L Brown’s street photograph. The rounded crest is modelled in relief.
// The position and proportions are estimates from the 2004 and 2011 photos.
function marker() {
  const x = 477.12, y = -58.61;
  const blue = new M(0x264565, 0.285), gilt = new M(0xe7c987, 0.414);
  pole(x, y, 0.054, 0.174, 0.148, stone);
  pole(x, y, 0.167, 1.254, 0.049, blue);
  pole(x, y, 0.169, 0.298, 0.068, blue);
  for (const z of [1.171, 1.244]) pole(x, y, z, z + 0.041, 0.073, brass);
  B(x - 0.047, y - 0.539, 1.262, x + 0.047, y + 0.539, 1.996, brass);
  for (const s of [-1, 1]) {
    // Right to left as seen from each side.
    const f = segment([x, y + s * 0.539], [x, y - s * 0.539]);
    f.ledge(0.021, 1.057, 1.285, 1.977, 0.046, 0.055, blue);
    const line = (text, u, z, width, height) =>
      letters(f, text, u, z, width, height, 0.06, gilt);
    line('THE MACDONALD', 0.768, 1.875, 0.499, 0.043);
    f.ledge(0.483, 0.51, 1.891, 1.896, 0.054, 0.061, gilt);
    line('MOWAT HOUSE', 0.266, 1.875, 0.421, 0.043);
    line('1872', 0.539, 1.809, 0.175, 0.048);
    // The fine inscription is represented by low raised runs.
    const ends = [0.048, 0.079, 0.059, 0.066, 0.073, 0.049, 0.056, 0.062, 0.088, 0.054, 0.329];
    for (let i = 0; i < ends.length; i++) {
      const z = 1.763 - i * 0.039;
      for (let u = ends[i], j = i; u < 0.993; j++) {
        const right = Math.min(1.021, u + 0.051 + ((j * 17 + i) % 7) * 0.014);
        f.panel(u, right, z, z + 0.011, 0.057, gilt);
        u = right + 0.018;
      }
    }
    f.panel(0.238, 0.84, 1.312, 1.321, 0.057, gilt);
    for (const dir of [-1, 1]) {
      const u = 0.539, q = (t,z,d) => f.at(u + dir * t,z,d);
      // Curving shoulders up to the cast medallion.
      const edge = [[0.093, 2.103], [0.137, 2.051], [0.185, 2.016], [0.257, 1.996]];
      for (let i = 1; i < edge.length; ++i) {
        const [a,h] = edge[i - 1], [b,k] = edge[i];
        const face = dir < 0 ? (a,b,c,d,m) => quad(a,b,c,d,m) : (a,b,c,d,m) => quad(d,c,b,a,m);
        face(q(a,1.996,0.047),q(b,1.996,0.047),q(b,k,0.047),q(a,h,0.047),brass);
        face(q(a,1.977,0.055),q(b,1.977,0.055),q(b,k-0.019,0.055),q(a,h-0.019,0.055),blue);
        face(q(a,h,0.047),q(b,k,0.047),q(b,k,0),q(a,h,0),brass);
      }
    }
    rod(f.at(0.539,2.082,0.055), f.at(0.539,2.082,0.063), 0.119, blue, 24);
    f.ledge(0.501, 0.577, 2.036, 2.119, 0.062, 0.068, gilt);
    f.panel(0.509, 0.569, 2.059, 2.108, 0.069, blue);
    f.panel(0.535, 0.543, 2.059, 2.108, 0.07, gilt);
    f.panel(0.51, 0.568, 2.081, 2.089, 0.071, gilt);
    for (const u of [0.477, 0.601]) {
      const du = u < 0.539 ? -0.018 : 0.018;
      rod(f.at(u,2.029,0.069),f.at(u+du,2.075,0.069),0.009,gilt,5);
      rod(f.at(u+du,2.075,0.069),f.at(u,2.13,0.069),0.009,gilt,5);
      rod(f.at(u+du,2.081,0.068),f.at(0.539,2.063,0.068),0.006,gilt,5);
    }
  }
  rod(v(x - 0.056,y,2.082), v(x + 0.056,y,2.082), 0.137, brass, 24);
  block(x - 0.071,y - 0.539,x + 0.071,y + 0.539);
}

function garden() {
  B(472.275, -60, 0.024, 507.744, -36, 0.124, new M(0x556738, -0.693));
  // Two flags and their substrate return around the surveyed trunk.
  const l = 474.476, r = 475.817, notch = -53.574;
  B(472.268, -55.182, 0.043, l, -52.901, 0.161, stone);
  B(l, -55.182, 0.043, r, notch, 0.161, stone);
  B(r, -55.182, 0.043, 486.802, -52.901, 0.161, stone);
  for (let i = 0; i < 9; i++) {
    const x = 472.37 + i * 1.599, u = x + 1.57;
    const cut = i === 1 || i === 2;
    B(x, -55.151, 0.147, u, cut ? notch - 0.028 : -52.929, 0.175, trim);
    if (i === 1) B(x, notch - 0.028, 0.147, l - 0.026, -52.929, 0.175, trim);
    if (i === 2) B(r + 0.026, notch - 0.028, 0.147, u, -52.929, 0.175, trim);
  }
  // The northern surveyed tree already owns a collision and a leaf skirt.
  // The other two trees were formerly unblocked context placements.
  const bark = [0x54412e, 0x614a35, 0x584431, 0x594534].map((c) => new M(c, 0.0217));
  for (const [x, y, radius] of [
    [475.145, -52.899, 0.607],
    [478.419, -51.566, 0.739],
    [481.433, -58.65, 0.811],
  ]) {
    const centre = v(x, y, 0.139);
    const rim = (i, outside) => {
      const a = (i * Math.PI) / 12;
      const r = radius - 0.039 + 0.029 * Math.cos(5 * a + x) + (outside ? 0.065 : 0);
      return v(x + r * Math.cos(a), y + r * Math.sin(a), outside ? 0.119 : 0.139);
    };
    for (let i = 0; i < 24; i++) {
      const a = rim(i, false), b = rim(i + 1, false);
      quad(centre, a, b, b, bark[2]);
      quad(a, rim(i, true), rim(i + 1, true), b, bark[(i * 3) % 4]);
    }
  }
  block(478.229, -51.756, 478.609, -51.376);
  block(481.223, -58.86, 481.643, -58.44);
  B(472.268, -57.005, 0.086, 503.134, -55.198, 0.152, stone);
  for (const [a, b] of [
    [473.26, 474.312],
    [479.137, 481.762],
    [483.223, 485.62],
  ])
    shrubs(a, b, -52.136, 0.118, 0.69);
  shrubs(483.865, 485.228, -44.813, 0.116, 1.07);
  shrubs(484.916, 486.23, -38.43, 0.121, 1.322);
  const sign = segment([475.222, -50.24], [475.222, -48.763]);
  for (const x of [0.02, 1.449]) sign.ledge(x - 0.028, x + 0.028, 0.12, 2.124, -0.04, 0.058, bronze);
  sign.ledge(0.041, 1.429, 0.418, 2.101, -0.035, 0.047, paint);
  for (const h of [0.722, 1.664]) sign.ledge(0.04, 1.421, h, h + 0.033, 0.046, 0.064, iron);
  for (const [word, z, w, h] of [
    ['UNIVERSITY OF TORONTO', 1.868, 1.193, 0.089],
    ['SCHOOL OF', 1.436, 0.857, 0.092],
    ['GRADUATE STUDIES', 1.296, 1.188, 0.1],
    ['STUDENT SERVICES', 1.024, 1.134, 0.077],
    ['63 ST GEORGE', 0.538, 0.893, 0.083],
  ])
    letters(sign, word, 0.735, z, w, h, 0.057, iron);
  block(475.156, -50.248, 475.269, -48.763);
  marker();
}
export function macdonaldMowat() {
  group('63 St George / Macdonald-Mowat House');
  if (!site.length) survey();
  const p = site.find((t) => t.id === 138616).p.map((q) => [q.x, q.y]);
  p.forEach((a, j) => elevation(segment(a, p[(j + 1) % p.length]), j, eave));
  rooftop(p);
  eastOffices();
  garden();
  block(486.511, -52.733, 502.62, -37.303);
  block(492.633, -54.944, 502.62, -52.733);
}

// 2015 SGS planning report, figs 1.1 and 2.5–6. The east extension has
// different floor datums from the villa. Its meeting room stops at level
// two. A sheet-metal stair wraps its outer corner, not the street entrance.
function eastOffices() {
  const ring = id => site.find(p => p.id === id).p.map(p => [p.x,p.y]);
  const p = ring(138618), apron = ring(138617);
  const brick = new M(0x995d49,.0215), russet = new M(0x854c3c,.0215);
  const zinc = new M(0x787b7a,.37), glassBlue = new M(0x465b69,-7);
  const lower = 6.19, upper = 9.06;
  const corner = [502.775,-45.16], elbow = [515.84,-44.52];
  function offices(a,b,levels,lights,blind=false) {
    const f=segment(a,b), w=f.width;
    const h=levels===3?upper:lower;
    if (!blind) {
      f.ledge(0,w,-.16,.485,-.17,.042,band);
      f.ledge(0,w,.471,.578,-.17,.099,stone);
    }
    for(let i=blind?2:0;i<levels;i++) {
      const z=[.577,3.355,lower][i], t=[3.355,lower,upper][i];
      let edge=0;
      for(const [index,[u,r]] of lights.entries()){
        const x=u*w,l=x-r,b=x+r,lo=z+.59,hi=t-.447;
        f.panel(edge,l,z,t,0,brick);
        f.panel(l,b,z,lo,0,brick);
        f.panel(l,b,hi,t,0,brick);
        reveal(f,l,b,lo,hi,{plane:-.129,depth:1.58,frame:paint,divisions:r>.57?2:1,
          transom:.68,tint:i===2?0x50483f:0x4b5356,glass:glassBlue});
        for(const u of [l,b]) f.ledge(u-.036,u+.036,lo,hi,-.164,-.039,paint);
        f.ledge(l-.076,b+.076,lo-.092,lo+.023,-.133,.123,cream);
        f.ledge(l-.056,b+.056,hi,hi+.194,-.063,.035,russet);
        for(let j=l+.06;j<b+.036;j+=.096)f.panel(j-.005,j,hi,hi+.19,.039,band);
        if((index+i)%3===0) {
          f.ledge(l+.021,b-.021,hi-.43,hi-.019,-.367,-.349,trim);
          f.ledge(l+.006,b-.007,hi-.461,hi-.431,-.373,-.315,oak);
        }
        f.ledge(l+.084,b-.069,lo+.021,lo+.097,-1.54,-.61,wood);
        for(let j=0;j<3+(i+index)%4;j++){
          const u=l+.097+j*.083;
          f.ledge(u,u+.073,lo+.097,lo+.31+(j%3)*.046,-1.36,-1.14,[iron,stone,lead][j%3]);
        }
        edge=b;
      }
      f.panel(edge,w,z,t,0,brick);
    }
    f.ledge(-.025,w+.025,h-.336,h+.087,-.197,.083,russet);
    f.ledge(-.062,w+.062,h+.081,h+.17,-.234,.125,trim);
    f.ledge(-.095,w+.095,h+.17,h+.213,-.26,.166,lead);
    if(w>4.6&&!blind) {
      const x=.236;
      rod(f.at(x,.28,.128),f.at(x,h+.14,.128),.061,zinc,8);
      for(let z=.91;z<h;z+=1.98) f.ledge(x-.083,x+.084,z,z+.035,.017,.199,iron);
    }
  }
  offices(p[0],p[1],3,[]);
  offices(p[1],p[2],3,[]);
  offices(p[2],p[3],3,[[.15,.54],[.275,.42],[.67,.61],[.779,.43]]);
  offices(p[3],p[4],3,[[.25,.57],[.518,.48],[.778,.47]]);
  offices(p[4],p[5],3,[]);
  offices(p[5],elbow,3,[]);
  offices(elbow,p[6],2,[]);
  offices(p[6],p[7],2,[]);
  offices(p[7],p[8],2,[]);
  // T138617 meets the south edge from ground to cornice.
  offices(elbow,corner,3,[[.235,.46],[.338,.44],[.852,.468]],true);
  plate([p[0],...p.slice(1,6),elbow,corner],upper,roof);
  plate([corner,elbow,...p.slice(6)],lower,roof);
  // Flashing at the return of the penthouse, and the light above the hall.
  for(let x=503.2;x<515.78;x+=1.13) {
    B(x,-44.51,upper,x+.024,-35.966,upper+.026,lead);
    B(x,-49.58,lower,x+.024,-45.24,lower+.024,lead);
  }
  B(503.39,-47.886,lower,506.462,-45.561,lower+.29,band);
  for(let j=0;j<4;j++) {
    const x=503.437+j*.745;
    B(x,-47.812,lower+.289,x+.707,-45.63,lower+.34,glassBlue);
    B(x-.024,-47.863,lower+.287,x+.011,-45.57,lower+.363,zinc);
  }
  // South bay below the setback shown in fig. 2.6.
  const face=segment(apron[2],apron[3]);
  for(let i=0;i<2;i++) {
    const z=i*3.095;
    face.ledge(0,face.width,z,z+.774,-.08,.026,band);
    for(let k=0;k<8;k++){
      const a=k*face.width/8,b=(k+1)*face.width/8;
      reveal(face,a,b,z+.776,z+3.093,{depth:.67,frame:paint,plane:-.119,transom:.77,glass:glassBlue});
      face.ledge(a-.031,a+.031,z+.742,z+3.11,-.15,.072,paint);
    }
  }
  for(const [a,b] of [[1,2],[3,0]]) {
    const f=segment(apron[a],apron[b]); f.panel(0,f.width,0,6.39,0,zinc);
  }
  face.ledge(-.075,face.width+.062,6.19,6.416,-.11,.152,cream);
  plate(apron,6.39,lead);
  B(515.81,-49.79,.035,515.93,-44.96,lower+.131,zinc);
  // The fire escape hugs the east wall, leaving the room to its west open.
  for(let k=0;k<18;k++){
    const y=-49.72+k*.259;
    B(515.89,y,.105,515.992,y+.033,lower+.164,iron);
  }
  for(const z of [.31,3.22,lower])B(515.82,-49.83,z,516.074,-44.91,z+.106,lead);
  block(503.01,-51.79,512.551,-35.8);
  block(512.48,-49.62,515.32,-35.8);
}
