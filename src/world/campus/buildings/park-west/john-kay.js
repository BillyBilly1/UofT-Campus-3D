// 65 St George, John Kay Junior House. Unit axes in this file stay in
// campus coordinates. Its west porch is open on TWO sides, below the
// enclosed sunroom. The house at 63 has its own, quite different facade.
import { flue, brickwork } from '../flues.js';
import {
  group,
  M,
  v,
  B,
  quad,
  tri,
  segment,
  shift,
  rod,
  pole,
  bronze,
  letters,
  reveal,
  emitter,
  Z,
  lamp,
  plate,
} from '../park-east/common.js';
import { hip, gable } from '../park-east/heritage.js';
import { shrubs } from './music-yard.js';
import { block } from '../../../../engine/geometry/context.js';
import { Dice } from '../design.js';
import { kayStair as stair, stairTop } from '../../../../simulation/campus/park-west.js';

const brick = new M(0x8d4838, 0.0215),
  wine = new M(0x753c34, 0.0215),
  limestone = new M(0x968078, 0.0216),
  belt = new M(0xb09a83, 0.0216),
  mortar = new M(0x544841, 0.0216),
  slate = new M(0x414756, 0.237),
  lead = new M(0x545453, 0.36),
  light = new M(0xd1c3a9, 0.0218),
  trim = new M(0xb8a589, 0.0218),
  white = new M(0xe3d6ba, 0.28),
  wood = new M(0x77402c, 0.0218),
  oak = new M(0x4b2a22, 0.0218),
  ebony = new M(0x393233, 0.25),
  brass = new M(0xb9934c, 0.452),
  grass = new M(0x516b3e, -0.693);
const tones = [0x736158, 0x81695e, 0x856f67, 0x695852, 0x897060, 0x775e50].map((c) => new M(c, 0.0216));
const top = stairTop(stair);
function rock(f, a, b, l, h) {
  if (b - a < 0.028 || h - l < 0.028) return;
  f.panel(a, b, l, h, 0, mortar);
  const d = new Dice(Math.round(487 * f.o.x + 239 * f.o.y + 154 * a + 635 * l));
  const rows = Math.ceil((h - l) / 0.327);
  for (let i = 0; i < rows; i++) {
    const t = l + ((h - l) * i) / rows,
      z = l + ((h - l) * (i + 1)) / rows;
    for (let k = a; k < b - 0.024; ) {
      let x = k + d.sample(0.333, 0.979);
      if (x > b - 0.209) x = b;
      const p = d.sample(0.021, 0.063),
        m = d.pick(tones);
      f.ledge(k + 0.009, x - 0.009, t + 0.009, z - 0.009, -0.029, p, m);
      const u = f.at(
        k + (x - k) * d.sample(0.27, 0.71),
        t + (z - t) * d.sample(0.31, 0.69),
        p + d.sample(0.006, 0.024),
      );
      const q = [
        f.at(k + 0.01, t + 0.013, p),
        f.at(k + 0.01, z - 0.015, p),
        f.at(x - 0.014, z - 0.012, p),
        f.at(x - 0.013, t + 0.012, p),
      ];
      for (let j = 0; j < 4; j++) tri(q[j], q[(j + 1) % 4], u, m);
      k = x;
    }
  }
}
function sash(f, l, u, z, h, n, leaded = false, frame = light) {
  reveal(f, l, u, z, h, {
    frame,
    divisions: n,
    plane: -0.211,
    depth: 1.018,
    transom: leaded ? 0.727 : 0.578,
    sill: false,
    tint: 0x594a3e,
  });
  const t = z + (h - z) * (leaded ? 0.727 : 0.578);
  for (let j = 0; j <= n; j++) {
    const x = l + ((u - l) * j) / n;
    f.ledge(x - 0.045, x + 0.045, z - 0.034, h + 0.062, -0.228, -0.092, frame);
    if (leaded && j) {
      for (let i = 1; i < 5; i++) {
        const s = x - ((u - l) * i) / (5 * n);
        f.ledge(s - 0.01, s + 0.01, t, h, -0.212, -0.174, frame);
      }
    }
  }
  f.ledge(l, u, t - 0.047, t + 0.048, -0.231, -0.064, frame);
  f.ledge(l - 0.119, u + 0.119, z - 0.142, z + 0.024, -0.225, 0.182, belt);
  f.ledge(l - 0.12, u + 0.12, h, h + 0.144, -0.133, 0.136, frame);
  for (const x of [l, u]) f.ledge(x - 0.086, x + 0.086, z, h, -0.17, 0.121, frame);
}
function cornice(f, z, heavy = true) {
  const w = f.width;
  f.ledge(-0.046, w + 0.048, z - 0.352, z - 0.287, -0.088, 0.114, light);
  f.ledge(-0.113, w + 0.113, z - 0.281, z - 0.126, -0.092, 0.217, trim);
  f.ledge(-0.17, w + 0.17, z - 0.124, z + 0.042, -0.086, 0.326, light);
  f.ledge(-0.231, w + 0.231, z + 0.042, z + 0.104, -0.17, 0.36, lead);
  if (heavy)
    for (let a = 0.012; a < w - 0.034; a += 0.232) f.ledge(a, a + 0.108, z - 0.304, z - 0.09, 0.107, 0.253, light);
}
function course(f, n = 1, feature = false, upper = 7.731) {
  const w = f.width;
  for (let i = 0; i < n; i++) {
    const a = (w * i) / n,
      b = (w * (i + 1)) / n,
      c = (a + b) / 2;
    const count = feature ? 3 : b - a > 3.993 ? 2 : 1;
    const r = feature ? 1.443 : Math.min((b - a) * 0.26, count * 0.578);
    const l = c - r,
      u = c + r;
    rock(f, a, l, 0.027, 4.09);
    rock(f, u, b, 0.027, 4.09);
    rock(f, l, u, 0.027, 1.362);
    rock(f, l, u, 3.571, 4.09);
    sash(f, l, u, 1.362, 3.571, count, true, feature ? white : trim);
    const d = feature ? 1.07 : Math.min(r, 0.943);
    f.panel(a, c - d, 4.09, upper, 0, brick);
    f.panel(c + d, b, 4.09, upper, 0, brick);
    f.panel(c - d, c + d, 4.09, 4.936, 0, brick);
    f.panel(c - d, c + d, 6.946, upper, 0, brick);
    sash(f, c - d, c + d, 4.936, 6.946, feature ? 2 : count, false, white);
    if (feature) {
      for (const x of [0.096, 0.832, 1.54, w - 1.54, w - 0.832, w - 0.096])
        f.ledge(x - 0.071, x + 0.071, 4.184, 7.481, -0.054, 0.126, light);
      for (const z of [4.281, 4.814, 7.016, 7.372]) f.ledge(-0.06, w + 0.06, z, z + 0.126, -0.023, 0.157, light);
    }
  }
  f.ledge(-0.072, w + 0.072, 0.51, 0.681, -0.049, 0.141, limestone);
  f.ledge(-0.111, w + 0.111, 3.991, 4.176, -0.11, 0.142, belt);
  f.ledge(-0.147, w + 0.147, 4.137, 4.261, -0.04, 0.186, light);
  cornice(f, upper, feature || w < 7);
}
function frontGable(f) {
  const w = f.width,
    c = w / 2,
    tip = 11.943,
    z = 7.73;
  course(f, 1, true);
  // Slate roof over the front cross-gable and separate rake mouldings.
  gable(f, c, w + 0.552, z, tip, 6.28, trim, light, slate);
  for (const s of [-1, 1]) {
    const a = f.at(c + s * (c + 0.347), z - 0.063, 0.412),
      b = f.at(c, tip + 0.133, 0.412);
    rod(a, b, 0.143, white, 4);
    rod(a.add(Z.scale(-0.173)), b.add(Z.scale(-0.173)), 0.065, trim, 5);
    for (let j = 1; j < 15; j++) {
      const p = a.add(b.sub(a).scale(j / 15));
      rod(p, p.add(Z.scale(-0.227)), 0.065, light, 4);
    }
  }
  // The attic sash is set into a projecting timber box.
  const g = shift(f, 0.271);
  g.ledge(c - 1.078, c + 1.078, 8.374, 8.533, -0.293, 0.166, light);
  for (let j = 0; j < 3; j++) {
    const a = c - 0.962 + j * 0.642;
    g.panel(a, a + 0.642, 8.53, 9.667, -0.198, new M(0x474946, 0.12));
    g.panel(a + 0.041, a + 0.601, 8.531, 9.667, -0.095, new M(0xc4d4df, -7));
    for (const x of [a, a + 0.642]) g.ledge(x - 0.046, x + 0.046, 8.503, 9.721, -0.291, 0.019, white);
  }
  g.ledge(c - 0.989, c + 0.989, 9.667, 9.756, -0.288, 0.096, light);
  for (const x of [c - 0.649, c, c + 0.649]) g.ledge(x - 0.052, x + 0.052, 7.779, 8.419, -0.282, -0.112, trim);
}
// Segmental arch with continuous masonry soffit and independent wedge stones.
function opening(f, r, spring, h, top) {
  const c = f.width / 2;
  const p = (i, d, scale = 0) =>
    f.at(c - (r + scale) * Math.cos((Math.PI * i) / 19), spring + (h + scale) * Math.sin((Math.PI * i) / 19), d);
  for (let i = 0; i < 19; i++) {
    const a = p(i, 0),
      b = p(i + 1, 0);
    quad(
      b,
      a,
      f.at(c - r * Math.cos((i * Math.PI) / 19), top, 0),
      f.at(c - r * Math.cos(((i + 1) * Math.PI) / 19), top, 0),
      limestone,
    );
    quad(a, b, p(i + 1, -0.619), p(i, -0.619), limestone);
    const d = i === 9 ? 0.156 : 0.109;
    quad(p(i + 0.972, d), p(i, d), p(i, d, 0.341), p(i + 0.972, d, 0.341), i % 4 ? limestone : belt);
    quad(p(i, d), p(i + 0.972, d), p(i + 0.972, 0), p(i, 0), belt);
    quad(p(i + 0.972, d, 0.341), p(i, d, 0.341), p(i, 0, 0.341), p(i + 0.972, 0, 0.341), belt);
    rod(p(i, 0.127, 0.334), p(i + 1, 0.127, 0.334), 0.03, belt, 5);
  }
  for (const [a, b] of [
    [0, c - r],
    [c + r, f.width],
  ]) {
    f.ledge(a, b, 0.12, top, -0.62, -0.01, mortar);
    rock(f, a, b, 0.12, spring);
    f.panel(a, b, spring, top, 0, limestone);
    f.ledge(a - 0.074, b + 0.074, spring - 0.16, spring + 0.053, -0.684, 0.137, belt);
  }
}
function sunroom(f) {
  const w = f.width;
  f.ledge(0, w, 4.099, 4.822, -0.182, 0.052, trim);
  for (let j = 0; j < 7; j++) {
    const l = (j * w) / 7;
    f.ledge(l + 0.057, l + w / 7 - 0.053, 4.232, 4.689, 0.023, 0.077, light);
    f.ledge(l + 0.106, l + w / 7 - 0.105, 4.281, 4.646, 0.071, 0.092, trim);
  }
  f.ledge(0, w, 5.999, 6.47, -0.196, 0.028, trim);
  sash(f, 0.171, w - 0.171, 4.83, 5.996, 3, false, trim);
  for (let j = 1; j < 18; j++) {
    const x = 0.171 + ((w - 0.342) * j) / 18;
    f.ledge(x - 0.012, x + 0.012, 4.842, 5.988, -0.186, -0.148, trim);
  }
  for (let i = 1; i < 6; i++)
    f.ledge(0.173, w - 0.173, 4.831 + i * 0.192, 4.853 + i * 0.192, -0.188, -0.141, trim);
  for (const x of [0.066, w - 0.066]) f.ledge(x - 0.091, x + 0.091, 4.114, 6.349, -0.163, 0.123, light);
  cornice(f, 4.115);
  cornice(f, 6.52);
}
function porch() {
  const west = segment([481.077, -25.066], [481.077, -21.154]),
    south = segment([484.96, -25.066], [481.077, -25.066]);
  opening(west, 1.218, 2.932, 0.542, 4.122);
  opening(south, 1.073, 2.932, 0.542, 4.122);
  sunroom(west);
  sunroom(south);
  B(481.073, -25.068, 0.137, 485.101, -21.12, top, limestone);
  B(481.054, -25.061, 3.919, 485.085, -21.11, 4.114, trim);
  B(481.56, -24.898, 3.847, 484.862, -21.189, 3.935, oak);
  for (let i = 0; i < 14; i++) B(481.589 + i * 0.225, -24.883, 3.801, 481.663 + i * 0.225, -21.211, 3.853, wood);
  hip(482.942, -23.124, 4.616, 4.616, 6.53, 8.371, 2.219);
  gable(south, 1.937, 2.375, 6.575, 7.808, 2.36, wine, light, slate);
  const f = segment([484.684, -25.12], [484.684, -21.154]),
    c = f.width / 2;
  rock(f, 0, c - 0.849, 0.03, 4.123);
  rock(f, c + 0.849, f.width, 0.03, 4.123);
  rock(f, c - 0.849, c + 0.849, 3.708, 4.123);
  f.panel(0, f.width, 4.113, 7.709, 0, brick);
  f.ledge(c - 0.883, c + 0.883, top, 3.705, -0.22, -0.113, oak);
  for (const x of [c - 0.791, c + 0.791, c]) f.ledge(x - 0.058, x + 0.058, top, 3.737, -0.151, 0.036, wood);
  for (const s of [-1, 1]) {
    const x = c + s * 0.393;
    for (const z of [top + 0.171, top + 0.692]) f.ledge(x - 0.295, x + 0.295, z, z + 0.431, -0.135, -0.066, wood);
    f.panel(x - 0.298, x + 0.298, top + 1.271, 3.514, -0.041, new M(0xd8e5ed, -7));
    for (const z of [top + 1.191, 3.486]) f.ledge(x - 0.371, x + 0.371, z, z + 0.102, -0.124, 0.007, wood);
    rod(f.at(c + s * 0.163, top + 0.893, 0.132), f.at(c + s * 0.163, top + 1.228, 0.132), 0.034, brass, 7);
  }
  f.ledge(c - 0.887, c + 0.887, 3.519, 3.787, -0.261, 0.045, oak);
  letters(f, '65', c, 3.614, 0.332, 0.167, 0.069, brass);
  for (const x of [c - 0.919, c + 0.919]) f.ledge(x - 0.106, x + 0.106, top - 0.071, 3.821, -0.251, 0.153, belt);
  const z = 3.324;
  pole(483.201, -23.1, z + 0.27, 3.84, 0.032, bronze, 6);
  pole(483.201, -23.1, z, z + 0.291, 0.143, lamp, 6);
  for (const h of [z - 0.059, z + 0.293]) pole(483.201, -23.1, h, h + 0.075, 0.184, bronze, 6);
  emitter(v(483.201, -23.1, z - 0.044), 4.264, 3.662, 0xffd098, 2);
  for (let i = 0; i < stair.count; i++) {
    const x = stair.x - stair.tread * i,
      h = top - stair.rise * i;
    B(x - stair.tread, stair.y - stair.half, 0.118, x + 0.012, stair.y + stair.half, h - 0.046, limestone);
    B(
      x - stair.tread - 0.023,
      stair.y - stair.half - 0.04,
      h - 0.047,
      x + 0.018,
      stair.y + stair.half + 0.04,
      h,
      belt,
    );
  }
  for (const s of [-1, 1]) {
    const y = stair.y + s * (stair.half - 0.074);
    for (let j = 0; j <= 2; j++) {
      const x = stair.x - j * stair.tread * 2.5;
      pole(x, y, top - j * stair.rise * 2.5 - 0.13, top - j * stair.rise * 2.5 + 0.831, 0.023, bronze, 6);
    }
    rod(
      v(stair.x, y, top + 0.831),
      v(stair.x - stair.tread * 5, y, top - 5 * stair.rise + 0.831),
      0.032,
      bronze,
      6,
    );
  }
  // The southern arch sits over a return wall, not an extra flight.
  B(481.196, -25.06, top, 484.901, -24.715, top + 0.693, limestone);
  B(481.196, -25.097, top + 0.675, 484.901, -24.667, top + 0.762, belt);
}

function stack(x, y, z, h) {
  B(x - 0.436, y - 0.472, z, x + 0.435, y + 0.469, h, brickwork(brick));
  for (const [p, d] of [
    [0.97, 0.443],
    [0.82, 0.478],
    [0.66, 0.498],
    [0.5, 0.534],
    [0.32, 0.546],
    [0.169, 0.566],
  ]) {
    B(x - d, y - d - 0.044, h - p, x + d, y + d + 0.044, h - p + 0.149, p === 0.169 ? wine : brick);
  }
  for (let i = 0; i < 3; i++) {
    const b = y + i * 0.297 - 0.297;
    flue(x, b, h - 0.006, 0.388, 0.131, { material: wine, rim: brick, sides: 8 });
  }
}
function wingBay() {
  const p = [
    [493.121, -25.25],
    [493.852, -26.515],
    [496.536, -26.515],
    [497.223, -25.25],
  ];
  for (let i = 1; i < 4; i++) {
    const f = segment(p[i], p[i - 1]),
      w = f.width;
    rock(f, 0, w, 0.052, 4.061);
    f.ledge(-0.11, w + 0.11, 4.003, 4.314, -0.096, 0.197, trim);
    f.ledge(0, w, 4.311, 4.788, -0.174, 0.082, light);
    f.ledge(0, w, 6.936, 7.323, -0.116, 0.049, light);
    f.ledge(0, 0.182, 4.732, 6.956, -0.417, 0.101, light);
    f.ledge(w - 0.182, w, 4.732, 6.956, -0.417, 0.101, light);
    sash(f, 0.183, w - 0.183, 4.763, 6.899, i === 2 ? 2 : 1, true);
    cornice(f, 7.471);
    for (const u of [0.217, w - 0.217])
      rod(f.at(u, 3.488, -0.028), f.at(u, 4.027, 0.226), 0.112, limestone, 5, 0.184);
    tri(f.at(w, 7.525, 0.351), f.at(0, 7.525, 0.351), v(495.243, -24.414, 9.014), slate);
  }
  plate(p, 7.454, slate);
}
function roof() {
  // Four pitches enclosing the long, lower flat well visible from above.
  const outer = [
    [481.706, -10.59],
    [501.712, -10.59],
    [501.712, -25.583],
    [484.491, -25.583],
  ];
  const inner = [
    [486.016, -14.44],
    [498.16, -14.44],
    [498.16, -21.34],
    [486.016, -21.34],
  ];
  const p = (i, t) =>
    v(...outer[i], 7.76)
      .scale(1 - t)
      .add(v(...inner[i], 11.103).scale(t));
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4;
    quad(p(j, 0), p(i, 0), p(i, 1), p(j, 1), slate);
    const lower = Z.scale(0.109);
    quad(p(i, 0).sub(lower), p(j, 0).sub(lower), p(j, 1).sub(lower), p(i, 1).sub(lower), ebony);
    quad(p(j, 0).sub(lower), p(i, 0).sub(lower), p(i, 0), p(j, 0), lead);
    rod(p(i, 0), p(i, 1), 0.073, lead, 6);
    rod(p(i, 1), p(j, 1), 0.081, lead, 6);
    for (let k = 1; k < 21; k++) rod(p(i, k / 21), p(j, k / 21), 0.012, lead, 4);
    const low = Z.scale(0.328);
    quad(p(i, 1), p(j, 1), p(j, 1).sub(low), p(i, 1).sub(low), lead);
  }
  // Close the small cutback where the cross-gable intersects the hip.
  plate(
    [
      [481.706, -10.59],
      [501.712, -10.59],
      [501.712, -25.583],
      [484.491, -25.583],
      [484.491, -21.129],
      [481.706, -21.129],
    ],
    7.694,
    slate,
    true,
  );
  plate(
    [
      [481.706, -10.59],
      [484.491, -25.583],
      [484.491, -21.129],
      [481.706, -21.129],
    ],
    7.751,
    slate,
  );
  B(485.83, -21.52, 10.596, 498.348, -14.361, 10.877, new M(0x74706e, 0.0216));
  for (let x of [488.42, 492.82, 496.13]) {
    B(x - 0.547, -18.979, 10.828, x + 0.552, -17.341, 11.169, lead);
    for (let j = 0; j < 3; j++)
      B(x - 0.477, -18.888 + j * 0.502, 11.168, x + 0.47, -18.44 + j * 0.502, 11.19, new M(0x597179, 0.498));
  }
  hip(505.352, -19.634, 9.671, 14.182, 7.689, 10.948, 4.736);
  stack(482.927, -13.381, 7.684, 11.929);
  stack(484.131, -21.762, 7.684, 11.316);
  stack(491.711, -24.641, 7.684, 11.023);
  stack(504.351, -13.884, 7.634, 10.601);
}
function yard() {
  B(479.698, -36.211, 0.057, 512.094, -10.809, 0.201, grass);
  const path = new M(0xb3a993, 0.0216);
  const p = (i) => v(472.287 + 0.692 * i, -24.071 + 0.959 * Math.sin(i * 0.158), 0.232);
  for (let j = 0; j < 11; j++) {
    const a = p(j),
      b = p(j + 1),
      d = v(0, 0.929);
    quad(a.sub(d), b.sub(d), b.add(d), a.add(d), path);
  }
  B(478.82, -24.36, 0.192, 481.189, -21.978, 0.233, path);
  shrubs(478.738, 480.238, -20.471, 0.223, 0.821);
  shrubs(482.33, 486.159, -25.632, 0.199, 0.913);
  shrubs(475.033, 477.416, -12.155, 0.209, 0.864);
  shrubs(498.697, 501.774, -26.062, 0.217, 0.469);
  const f = segment([476.122, -26.413], [476.122, -24.941]);
  for (const u of [0.042, 1.431]) f.ledge(u - 0.034, u + 0.034, 0.176, 1.931, -0.07, 0.071, lead);
  f.ledge(0.044, 1.423, 0.412, 1.88, -0.041, 0.044, white);
  f.ledge(0.044, 1.423, 1.523, 1.561, 0.036, 0.059, ebony);
  for (const [word, z, w, h] of [
    ['UNIVERSITY OF TORONTO', 1.682, 1.182, 0.082],
    ['SCHOOL OF', 1.231, 1.039, 0.126],
    ['GRADUATE STUDIES', 1.055, 1.219, 0.104],
    ['65 ST GEORGE', 0.543, 0.915, 0.086],
  ])
    letters(f, word, 0.736, z, w, h, 0.061, ebony);
}
export function kayHouse() {
  group('65 St George / School of Graduate Studies');
  const wall = (a, b, n) => course(segment(a, b), n);
  frontGable(segment([480.49, -21.154], [480.49, -15.483]));
  wall([480.49, -15.483], [481.963, -15.483], 1);
  wall([481.963, -15.483], [481.963, -10.891], 1);
  wall([481.963, -10.891], [501.316, -10.891], 6);
  wall([501.316, -10.891], [501.316, -12.867], 1);
  wall([501.316, -12.867], [509.646, -12.867], 3);
  wall([509.646, -12.867], [509.646, -26.515], 4);
  wall([509.646, -26.515], [501.316, -26.515], 2);
  wall([501.316, -26.515], [501.316, -25.25], 1);
  wall([501.316, -25.25], [497.223, -25.25], 1);
  wall([493.121, -25.25], [484.68, -25.25], 3);
  wall([484.68, -21.154], [480.49, -21.154], 1);
  B(480.449, -21.197, 7.641, 486.174, -15.311, 7.792, slate);
  B(480.499, -21.176, 7.789, 481.957, -15.457, 7.827, lead);
  // Raised gable over the small southern return of the front bedroom.
  gable(segment([486.073, -21.144], [480.49, -21.144]), 2.933, 2.511, 7.769, 9.653, 2.79, brick, light, slate);
  for (const [x, y] of [
    [481.644, -11.026],
    [480.329, -20.994],
    [487.321, -25.444],
    [509.734, -26.5],
    [509.781, -12.941],
  ]) {
    pole(x, y, 0.349, 7.819, 0.072, lead, 8);
    rod(v(x, y, 0.379), v(x, y - 0.262, 0.227), 0.073, lead, 8);
    for (let z = 1; z < 7.68; z += 1.639) pole(x, y, z, z + 0.071, 0.092, bronze, 8);
  }
  wingBay();
  porch();
  roof();
  yard();
  // Keep closed rooms solid. The covered threshold is outside these boxes.
  block(480.49, -21.154, 485, -15.483);
  block(481.963, -15.483, 501.311, -10.891);
  block(484.735, -25.25, 509.646, -12.867);
  block(501.316, -26.515, 509.646, -25.249);
  block(493.792, -26.48, 496.591, -25.21);
}
