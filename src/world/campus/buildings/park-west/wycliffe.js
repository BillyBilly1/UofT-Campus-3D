// Hoskin, looking south. The principal range, the chapel, their low
// passage and two cross wings were a single 13.17 m-high survey extrusion.
import {
  B,
  M,
  v,
  Z,
  rod,
  tri,
  quad,
  place,
  pair,
  light,
  metal,
  ash,
  slate,
  segment,
  shift,
  plate,
  letters,
  sash,
  reveal,
  emitter,
} from '../park-east/common.js';
import { archBand, chimney, hip, dormer, gable } from '../park-east/heritage.js';
import { trainIvy } from '../trail-ivy.js';
import { glazing } from '../interiors.js';
import { wycliffeDoor, stairTop, approach } from '../../../../simulation/campus/park-west.js';
import { porch, foundation, roundTrim, tracery, frontage } from './wycliffe-carving.js';
import { shrubs } from './music-yard.js';

const red = new M(0xa1513d, 0.0215),
  russet = new M(0x954432, 0.0215),
  baked = new M(0xb8674c, 0.0215),
  stone = new M(0x877467, 0.0216),
  sienna = new M(0x885143, 0.0216),
  frame = new M(0xddd8c7, 0.312),
  timber = new M(0x492e25, 0.29),
  shadow = new M(0x352d29, 0.0214),
  green = new M(0x3b5649, 0.32),
  glass = glazing(-7);
const eave = 13.17;
function base(f, a, b, z, h, coarse = stone) {
  f.panel(a, b, z, h, 0, coarse);
  if (b - a > 0.26) foundation(f, a, b, Math.max(z, 0.032), h - 0.124);
  f.ledge(a, b, h - 0.149, h + 0.034, -0.042, 0.088, coarse);
}
function square(f, a, b, z, h, lo, hi, width, n = 1, wall = red) {
  sash(f, a, b, z, h, lo, hi, wall, stone, {
    frame,
    ratio: Math.min(0.84, width / (b - a)),
    divisions: n,
    transom: 0.495,
    plane: -0.224,
    blind: lo < 10,
  });
  const x = (a + b) / 2;
  f.ledge(x - width / 2 - 0.074, x + width / 2 + 0.074, hi, hi + 0.151, -0.011, 0.05, baked);
}
function roundLight(f, x, z, top, r, trim = baked, n = 1, wall = red) {
  const t = top - r;
  roundTrim(f, x, t, r);
  reveal(f, x - r, x + r, z, t, {
    frame,
    glass,
    plane: -0.229,
    depth: 1.1,
    divisions: n,
    transom: 0.554,
    blind: false,
  });
  const p = (i, g, d, h) =>
    f.at(x - g * Math.cos((i * Math.PI) / 10), h ?? t + g * Math.sin((i * Math.PI) / 10), d);
  for (let i = 0; i < 10; i++) {
    const j = i + 1;
    quad(p(j, r, 0), p(i, r, 0), p(i, r, 0, top + 0.006), p(j, r, 0, top + 0.006), wall);
    quad(p(i, r, 0), p(j, r, 0), p(j, r, -0.231), p(i, r, -0.231), sienna);
    tri(f.at(x, t, -0.23), p(i, r, -0.23), p(j, r, -0.23), glass);
    tri(f.at(x, t, -0.467), p(i, r, -0.467), p(j, r, -0.467), shadow);
    quad(p(i, r, 0.105), p(j, r, 0.105), p(j, r + 0.17, 0.105), p(i, r + 0.17, 0.105), trim);
    quad(p(j, r + 0.17, 0.105), p(i, r + 0.17, 0.105), p(i, r + 0.17, 0), p(j, r + 0.17, 0), russet);
  }
  f.ledge(x - r - 0.145, x + r + 0.145, z - 0.158, z - 0.033, -0.173, 0.145, stone);
  f.ledge(x - r, x + r, t - 0.062, t + 0.017, -0.205, -0.145, frame);
  for (const s of pair) {
    const u = x + s * (r + 0.084);
    f.ledge(u - 0.084, u + 0.084, z, t, -0.012, 0.081, trim);
    f.ledge(u - 0.13, u + 0.13, t - 0.098, t + 0.024, -0.011, 0.152, sienna);
  }
}
function arched(f, a, b, z, h, lo, hi, w, n = 1, trim = baked) {
  const x = (a + b) / 2,
    r = w / 2;
  f.panel(a, x - r, z, h, 0, red);
  f.panel(x + r, b, z, h, 0, red);
  f.panel(x - r, x + r, z, lo, 0, red);
  f.panel(x - r, x + r, hi, h, 0, red);
  roundLight(f, x, lo, hi, r, trim, n);
}
function basement(f, a, b, z, n) {
  const w = (b - a) / n;
  for (let i = 0; i < n; i++) {
    const l = a + i * w;
    if (w >= 1.48) {
      const margin = (w - Math.min(0.57 * w, 1.05)) * 0.5;
      foundation(f, l, l + margin - 0.01, 0.049, 2.008);
      foundation(f, l + w - margin + 0.01, l + w, 0.049, 2.008);
    }
    if (w < 1.48) base(f, l, l + w, z, 2.18);
    else
      sash(f, l, l + w, z, 2.18, 0.49, 1.885, stone, ash, {
        frame,
        ratio: Math.min(0.57, 1.05 / w),
        plane: -0.173,
        transom: 0.68,
      });
  }
  f.ledge(a, b, 2.005, 2.214, -0.053, 0.109, stone);
}
function grilles(f, a, b, h) {
  f.ledge(a, b, h - 0.285, h - 0.194, -0.025, 0.104, russet);
  for (let x = a + 0.153; x < b - 0.067; x += 0.43)
    f.ledge(x - 0.066, x + 0.066, h - 0.48, h - 0.273, -0.014, 0.081, baked);
  f.ledge(a, b, h - 0.19, h - 0.043, -0.063, 0.184, sienna);
  f.ledge(a - 0.035, b + 0.035, h - 0.052, h + 0.055, -0.1, 0.234, metal);
}
function pediment(f, x, w, z, h, depth) {
  const g = shift(f, 0.152, x - w / 2, x + w / 2);
  gable(g, w / 2, w, z, h, depth, red, baked, slate);
  for (const s of pair) {
    const a = x + s * w * 0.5;
    f.ledge(a - 0.125, a + 0.125, z - 1.473, z + 0.448, -0.186, 0.325, russet);
    f.ledge(a - 0.185, a + 0.185, z + 0.354, z + 0.518, -0.224, 0.364, stone);
    rod(f.at(a, z + 0.506, 0.21), f.at(a, z + 0.923, 0.21), 0.182, baked, 5, 0.035);
  }
  f.ledge(x - 0.132, x + 0.132, h - 0.946, h + 0.265, -0.165, 0.421, baked);
}
function range(f, a, b, z, n, attic = false) {
  basement(f, a, b, z, n);
  const w = (b - a) / n;
  for (let i = 0; i < n; i++) {
    const l = a + i * w,
      r = l + w;
    if (w >= 2.72) arched(f, l, r, 2.18, 6.43, 2.979, 5.844, 1.472);
    else square(f, l, r, 2.18, 6.43, 3.052, 5.524, 1.07);
    square(f, l, r, 6.43, 9.447, 6.735, 8.739, 1.132);
    square(f, l, r, 9.447, eave, 10.09, attic ? 12.393 : 11.798, 1.091);
    if (attic) gable(f, l + w / 2, Math.min(w - 0.11, 2.18), 12.996, 14.043, 2.17, red, slate, slate);
  }
  f.ledge(a, b, 6.018, 6.169, -0.068, 0.095, russet);
  f.ledge(a, b, 9.439, 9.551, -0.056, 0.074, baked);
  f.ledge(a, b, 12.82, 13.03, -0.121, 0.164, metal);
}
function tower(f, c, z) {
  const p = wycliffeDoor,
    h = stairTop(p),
    q = shift(f, 1.26, c - 2.103, c + 2.103),
    x = 2.103;
  const a = c - x,
    b = c + x;
  for (const s of pair) {
    const l = c + s * x;
    const t = segment(
      [f.at(l, 0, s === 1 ? 1.26 : 0).x, f.at(l, 0, s === 1 ? 1.26 : 0).y],
      [f.at(l, 0, s === 1 ? 0 : 1.26).x, f.at(l, 0, s === 1 ? 0 : 1.26).y],
    );
    base(t, 0, t.width, z, 2.18);
    t.panel(0, t.width, 2.18, 6.002, 0, russet);
    const d = x + s * 1.585;
    base(q, d - 0.518, d + 0.518, z, 2.18);
    q.panel(d - 0.518, d + 0.518, 2.18, 6.002, 0, red);
    q.ledge(d - 0.239, d + 0.252, h + 0.715, 4.061, -0.01, 0.218, russet);
    q.ledge(d - 0.32, d + 0.322, 3.943, 4.161, -0.04, 0.293, baked);
    q.ledge(d - 0.144, d + 0.144, 4.176, 5.843, -0.06, 0.122, sienna);
    rod(q.at(x + s * 1.218, h + 0.014, 0.083), q.at(x + s * 1.218, 4.061, 0.083), 0.13, sienna, 9);
    f.ledge(l - s * 0.06 - 0.129, l - s * 0.06 + 0.129, 6.32, 14.369, -0.081, 0.414, russet);
    f.ledge(l - s * 0.06 - 0.181, l - s * 0.06 + 0.181, 14.271, 14.519, -0.163, 0.474, stone);
    rod(f.at(l, 14.525, 0.211), f.at(l, 15.012, 0.211), 0.181, baked, 5, 0.025);
  }
  // A genuine recessed vestibule. The three archivolts step back to a
  // dark pair of doors at the surveyed wall, below a divided fanlight.
  const l = c - 1.067,
    r = c + 1.067;
  for (const u of [l, r]) {
    const low = f.at(u, h),
      high = f.at(u, 4.109);
    if (u === r) quad(low, high, f.at(u, 4.109, 1.26), f.at(u, h, 1.26), russet);
    else quad(low, f.at(u, h, 1.26), f.at(u, 4.109, 1.26), high, russet);
  }
  f.panel(l, r, z, 4.963, 0, shadow);
  porch(q, x, f, c, h);
  const pnt = (i, d, top) =>
    q.at(x - Math.cos((i * Math.PI) / 16) * 1.067, top ?? 4.064 + Math.sin((i * Math.PI) / 16) * 1.067, d);
  for (let i = 0; i < 16; i++) {
    quad(pnt(i + 1, 0), pnt(i, 0), pnt(i, 0, 6.002), pnt(i + 1, 0, 6.002), red);
    quad(pnt(i, 0), pnt(i + 1, 0), pnt(i + 1, -1.26), pnt(i, -1.26), sienna);
    tri(q.at(x, 4.064, -1.24), pnt(i, -1.24), pnt(i + 1, -1.24), glass);
    if (i % 4 === 0) rod(q.at(x, 4.064, -1.219), pnt(i, -1.219), 0.038, timber, 6);
  }
  archBand(q, x, 4.064, 1.067, 0.136, 0.103, sienna);
  archBand(q, x, 4.064, 1.203, 0.17, 0.147, baked);
  archBand(q, x, 4.064, 1.373, 0.113, 0.173, russet);
  q.ledge(0, q.width, 5.827, 6.003, -0.156, 0.379, sienna);
  q.ledge(0, q.width, 5.974, 6.078, -1.04, 0.288, baked);
  for (const u of [0.189, q.width - 0.189]) {
    q.ledge(u - 0.192, u + 0.192, 5.899, 6.892, -0.135, 0.491, russet);
    q.ledge(u - 0.229, u + 0.229, 6.786, 6.965, -0.227, 0.53, stone);
  }
  for (const s of pair) {
    const u = x + s * 1.744;
    for (let i = 0; i < 6; i++)
      q.ledge(u - 0.117, u + 0.117, 4.476 + i * 0.19, 4.526 + i * 0.19, 0.112, 0.191, baked);
  }
  for (const t of [1.682, 4.717]) q.ledge(x - 0.772, x + 0.772, t, t + 0.093, -1.127, -1.072, timber);
  q.ledge(-0.041, q.width + 0.041, 6.627, 6.816, -0.211, 0.414, stone);
  f.ledge(a, b, 5.802, 6.037, -0.03, 1.292, stone);
  const t = shift(f, 0.233, a, b);
  tracery(t, x);
  for (const l of [a, b]) f.ledge(l - 0.114, l + 0.114, 6.077, 13.792, -0.014, 0.294, russet);
  square(t, 0, t.width, 6.021, 9.636, 6.878, 8.635, 1.998, 2);
  square(t, 0, t.width, 9.636, 13.869, 10.164, 12.446, 1.835, 2);
  archBand(t, x, 11.473, 1.521, 0.174, 0.148, russet);
  for (const s of pair) t.ledge(x + s * 1.52 - 0.107, x + s * 1.52 + 0.107, 9.671, 11.473, -0.049, 0.137, russet);
  t.ledge(0, t.width, 9.481, 9.713, -0.012, 0.126, baked);
  t.ledge(0, t.width, 13.614, 13.871, -2.63, 0.154, metal);
  hip(f.at(c, 0, -0.753).x, f.at(c, 0, -0.753).y, t.width, 2.642, 13.85, 14.813, 1.27);
  q.ledge(x - 0.11, x + 0.11, 5.539, 5.765, 0, 0.065, green);
  emitter(q.at(x, 4.812, -0.474), 3.75, 0.736, 0xffd899, 2);
}
function entrance(f, z) {
  frontage(f);
  const c = 16.679,
    a = c - 2.103,
    b = c + 2.103;
  range(f, 0, 3.493, z, 1);
  // From Hoskin the four small ground-floor lights and the triple
  // panel of carved clay are on the right (west). The pair of round
  // attic windows is on the left (east).
  basement(f, 3.493, 10.179, z, 2);
  for (let i = 0; i < 4; i++) {
    const a = 3.493 + i * 1.6715,
      b = a + 1.6715;
    square(f, a, b, 2.18, 6.176, 2.907, 5.344, 1.098);
    for (const z of [4.73, 5.022])
      f.ledge((a + b) / 2 - 0.551, (a + b) / 2 + 0.551, z, z + 0.041, -0.256, -0.152, frame);
  }
  f.ledge(3.493, 10.179, 5.363, 5.721, -0.034, 0.231, stone);
  for (const [l, h, n] of [
    [3.493, 5.631, 1],
    [5.631, 8.041, 2],
    [8.041, 10.179, 1],
  ]) {
    square(f, l, h, 6.176, 9.627, 6.738, 8.846, n * 0.934, n);
    square(f, l, h, 9.627, eave, 9.923, 11.736, n * 0.934, n);
  }
  archBand(f, 6.836, 11.407, 1.426, 0.201, 0.173, russet);
  for (const side of pair)
    f.ledge(6.838 + side * 1.516 - 0.094, 6.838 + side * 1.516 + 0.094, 6.276, 11.416, -0.046, 0.151, russet);
  pediment(f, 6.836, 6.686, 13.17, 16.845, 6.731);
  basement(f, 10.179, a, z, 2);
  arched(f, 10.179, a, 2.18, 6.329, 2.943, 5.712, 1.924);
  square(f, 10.179, a, 6.329, 9.673, 6.66, 8.711, 1.279);
  square(f, 10.179, a, 9.673, eave, 10.977, 12.236, 2.581, 3);
  tower(f, c, z);
  basement(f, b, 22.061, z, 1);
  for (const t of [b, b + (22.061 - b) / 2]) square(f, t, t + (22.061 - b) / 2, 2.18, 6.213, 2.913, 4.086, 0.692);
  arched(f, b, 22.061, 9.676, eave, 10.096, 12.417, 1.147);
  square(f, b, 22.061, 6.213, 9.676, 6.782, 8.846, 1.109);
  const r = f.width;
  basement(f, 22.061, r, z, 2);
  for (const l of [22.061, (r + 22.061) / 2]) {
    const b = l + (r - 22.061) / 2;
    arched(f, l, b, 2.18, 6.43, 2.979, 5.844, 1.729);
    square(f, l, b, 6.43, 9.447, 6.735, 8.739, 1.321);
    arched(f, l, b, 9.447, eave, 10.09, 12.447, 1.273);
  }
  pediment(f, 26.071, 7.979, 13.17, 17.142, 6.647);
  f.ledge(b, r, 6.092, 6.242, -0.087, 0.116, russet);
  f.ledge(0, a, 6.146, 6.293, -0.087, 0.116, russet);
  f.ledge(0, a, 9.497, 9.673, -0.071, 0.092, baked);
  f.ledge(b, r, 9.497, 9.676, -0.071, 0.092, baked);
}
function croft(f, z) {
  const w = f.width,
    a = 1.829,
    b = w - a;
  basement(f, 0, w, z, 3);
  for (const [l, r] of [
    [0, a],
    [b, w],
  ])
    f.panel(l, r, 2.18, 6.631, 0, red);
  const g = shift(f, 0.924, a, b);
  for (const t of [a + 0.319, b - 0.319]) rod(f.at(t, 1.632, 0.087), f.at(t, 2.537, 1.019), 0.077, metal, 5);
  f.ledge(a, b, 1.975, 2.498, -0.065, 0.955, sienna);
  f.ledge(a, b, 2.493, 2.735, -0.094, 1.051, red);
  for (let i = 0; i < 4; i++)
    arched(g, (g.width * i) / 4, (g.width * (i + 1)) / 4, 2.732, 6.391, 3.065, 5.698, 1.061, 1, stone);
  for (const s of [a, b]) {
    const x = f.at(s, 2.735),
      y = f.at(s, 6.491, 0.924);
    const pts = [x, f.at(s, 2.735, 0.924), y, f.at(s, 6.491)];
    quad(...(s === a ? pts : pts.reverse()), russet);
  }
  f.ledge(a - 0.211, b + 0.211, 6.317, 6.606, -0.072, 1.154, metal);
  f.ledge(a, b, 6.604, 6.677, -0.1, 0.963, red);
  for (let i = 0; i < 3; i++) {
    const l = (i * w) / 3,
      r = ((i + 1) * w) / 3;
    square(f, l, r, 6.628, 9.603, 6.915, 8.927, 1.104);
    if (i === 1) f.panel(l, r, 9.603, eave, 0, red);
    else arched(f, l, r, 9.603, eave, 10.212, 12.213, 1.061);
  }
  pediment(f, w / 2, w, eave, 17.747, 9.72);
  f.ledge(0, w, 9.327, 9.482, -0.01, 0.128, baked);
}
// The apse and main chapel have no ordinary dormitory floor lines.
const chapelTop = 8.758;
function buttress(f, c) {
  f.ledge(c - 0.264, c + 0.264, -0.099, 2.18, -0.026, 0.784, stone);
  f.ledge(c - 0.261, c + 0.261, 2.18, 6.133, -0.026, 0.762, red);
  f.ledge(c - 0.267, c + 0.267, 6.133, 6.323, -0.034, 0.794, stone);
  f.ledge(c - 0.203, c + 0.203, 6.323, 8.966, -0.02, 0.616, red);
  f.ledge(c - 0.237, c + 0.237, 8.924, 9.08, -0.109, 0.724, baked);
  f.ledge(c - 0.095, c + 0.095, 9.03, 9.598, -0.075, 0.559, russet);
  f.ledge(c - 0.129, c + 0.129, 9.561, 9.652, -0.101, 0.595, ash);
}
function chapel(f, z) {
  const w = f.width;
  if (f.n.y > 0.8 && w > 9) {
    const c = w / 2,
      r = 3.604,
      count = 9;
    for (const [l, b] of [
      [0, c - r],
      [c + r, w],
    ]) {
      base(f, l, b, z, 2.18);
      f.panel(l, b, 2.18, chapelTop, 0, red);
    }
    f.panel(c - r, c + r, 7.697, chapelTop, 0, russet);
    const p = (i) => f.at(c - r * Math.cos((i * Math.PI) / count), 0, Math.sin((i * Math.PI) / count) * 2.88);
    const top = f.at(c, 10.647, 0);
    for (let i = 0; i < count; i++) {
      const a = p(i),
        b = p(i + 1),
        t = segment([a.x, a.y], [b.x, b.y]);
      base(t, 0, t.width, z, 2.18);
      if (i % 2 === 0) arched(t, 0, t.width, 2.18, 7.727, 4.118, 6.372, 0.761, 1, sienna);
      else {
        t.panel(0, t.width, 2.18, 7.727, 0, red);
        t.ledge(t.width / 2 - 0.137, t.width / 2 + 0.137, 2.334, 5.764, -0.044, 0.217, russet);
        t.ledge(t.width / 2 - 0.19, t.width / 2 + 0.19, 5.736, 5.865, -0.038, 0.253, stone);
      }
      for (const end of [0, t.width - 0.218]) {
        t.ledge(end, end + 0.218, 5.715, 5.873, -0.013, 0.166, stone);
        t.ledge(end, end + 0.218, 5.605, 5.718, -0.015, 0.122, sienna);
      }
      grilles(t, 0, t.width, 7.711);
      tri(b.add(Z.scale(7.712)), a.add(Z.scale(7.712)), top, slate);
      rod(top, a.add(Z.scale(7.728)), 0.029, metal, 5);
    }
    gable(f, c, w, chapelTop, 12.683, 8.692, red, sienna, slate);
    return;
  }
  base(f, 0, w, z, 2.18);
  if (w > 11.5) {
    const n = 4,
      edge = f.n.x > 0 ? 3.168 : 0;
    if (edge > 0) {
      f.panel(0, edge, 2.18, chapelTop, 0, red);
      gable(f, edge / 2, edge, chapelTop, 10.401, 2.027, red, baked, slate);
    }
    for (let i = 0; i < n; i++) {
      const a = edge + ((w - edge) * i) / n,
        b = edge + ((w - edge) * (i + 1)) / n;
      // The intermediate stone course stops before the jambs. The
      // long lights are single round-headed windows with a fine lead grid.
      arched(f, a, b, 2.18, chapelTop, 3.637, 7.309, 1.246, 1, sienna);
      const centre = (a + b) * 0.5;
      for (const s of pair) {
        const x = centre + s * 0.702;
        f.ledge(x - 0.139, x + 0.139, 6.475, 6.641, -0.023, 0.161, stone);
        f.ledge(x - 0.153, x + 0.153, 6.618, 6.669, -0.021, 0.192, baked);
        for (const q of [0.198, 0.411]) {
          const xx = centre + s * q;
          f.ledge(xx - 0.009, xx + 0.009, 3.674, 6.578, -0.238, -0.197, green);
        }
      }
      for (let k = 1; k < 8; k++)
        f.ledge(centre - 0.584, centre + 0.584, 3.662 + k * 0.373, 3.679 + k * 0.373, -0.227, -0.199, green);
      for (const [l, r] of [
        [a, centre - 0.812],
        [centre + 0.812, b],
      ])
        f.ledge(l, r, 6.543, 6.644, -0.04, 0.103, baked);
      // Individual tapered arch stones rise above the brick return.
      for (let j = 0; j < 15; j++) {
        const at = (q, r) =>
          f.at(centre + Math.cos((q * Math.PI) / 15) * r, 6.686 + Math.sin((q * Math.PI) / 15) * r, 0.137);
        const left = j + 0.017,
          right = j + 0.981,
          h = j === 7 ? 0.869 : 0.815;
        quad(
          at(left, 0.645),
          at(right, 0.645),
          at(right, h),
          at(left, h),
          j === 7 ? stone : j % 2 ? russet : baked,
        );
      }
      f.ledge(centre - 0.779, centre + 0.779, 3.484, 3.548, -0.142, 0.187, ash);
      if (i < n - 1) buttress(f, b);
    }
    buttress(f, edge + 0.223);
    // Independent stepped end caps on the side toward Hoskin.
    if (edge > 0) {
      for (const u of [edge + 0.223, edge + (w - edge) / 4, edge + (w - edge) / 2, edge + (3 * (w - edge)) / 4]) {
        const t = f.at(u, 9.962, 0.264);
        for (const s of pair) {
          const v = f.at(u + s * 0.259, 9.05, 0.695);
          rod(v, t, 0.065, sienna, 5);
        }
        rod(f.at(u, 9.629, 0.264), t, 0.116, red, 4, 0.045);
      }
    }
  } else {
    f.panel(0, w, 2.18, chapelTop, 0, red);
    if (w > 2.85) buttress(f, w - 0.529);
  }
  grilles(f, 0, w, chapelTop);
}
function passage(f, z) {
  const w = f.width;
  base(f, 0, w, z, 1.182);
  for (let i = 0; i < 3; i++) square(f, (w * i) / 3, (w * (i + 1)) / 3, 1.182, 3.817, 2.103, 2.917, 0.615);
  f.ledge(0, w, 3.767, 3.924, -0.127, 0.179, metal);
}
// #171, 549–574 s. Four straight lights on Hoskin face the three-quarter
// gable. Crux's blue door is between the tall round light and the brick pier.
function westCorner(f, z) {
  const w = f.width,
    l = (w - 7.42) / 2;
  for (const u of [0, w - l]) f.panel(u, u + l, z, eave, 0, red);
  basement(f, l, w - l, z, 4);
  for (let i = 0; i < 4; i++) {
    const a = l + i * 1.855,
      b = a + 1.855;
    square(f, a, b, 2.18, 5.688, 2.858, 4.887, 1.096);
    square(f, a, b, 5.688, 9.231, 6.154, 8.915, 1.096);
    square(f, a, b, 9.231, eave, 9.52, 12.217, 1.096);
    if (i > 0) f.ledge(a - 0.184, a + 0.184, 5.563, 12.516, -0.048, 0.169, russet);
  }
  for (const h of [2.184, 5.471, 9.118, 12.52]) f.ledge(0.822, w - 0.822, h, h + 0.162, -0.032, 0.167, sienna);
  f.ledge(0, w, 12.766, eave, -0.175, 0.335, metal);
  const t = shift(f, 0.122, w / 2 - 2.153, w / 2 + 2.153);
  for (const a of [0, 2.153]) arched(t, a, a + 2.153, 12.715, 15.546, 13.164, 15.166, 0.928);
  archBand(t, 2.153, 14.104, 1.565, 0.171, 0.122, sienna);
  gable(t, 2.153, 4.554, 15.411, 17.414, 5.692, red, baked);
  for (const s of pair) {
    f.ledge(w / 2 + s * 2.155 - 0.126, w / 2 + s * 2.155 + 0.126, 12.57, 15.668, -0.124, 0.348, russet);
    f.ledge(w / 2 + s * 4.401 - 0.191, w / 2 + s * 4.401 + 0.191, 0.255, 6.317, -0.016, 0.286, red);
  }
}
function towerRoad(f, z) {
  const w = f.width;
  const blank = (a, b) => {
    base(f, a, b, z, 2.34);
    f.panel(a, b, 2.34, eave, 0, red);
  };
  blank(0, 3.174);
  f.panel(3.174, 6.901, z, 2.429, 0, stone);
  const blue = new M(0x354c54, 0.33);
  f.ledge(4.328, 5.859, 0.127, 2.276, 0, 0.043, blue);
  f.ledge(4.172, 6.008, 2.264, 2.414, -0.032, 0.152, stone);
  for (const c of [4.764, 5.448]) {
    f.ledge(c - 0.26, c + 0.26, 0.38, 1.342, 0.043, 0.072, blue);
    f.ledge(c - 0.26, c + 0.26, 1.529, 2.048, 0.043, 0.072, blue);
  }
  f.ledge(4.915, 5.286, 2.566, 2.735, 0.075, 0.201, new M(0xffd58e, 1.5));
  emitter(f.at(5.09, 2.413, 0.244), 2.638, 0.971, 0xffcc7b, 2);
  square(f, 3.174, 6.901, 2.429, 6.221, 2.911, 5.841, 1.259);
  for (const [a, b] of [
    [3.174, 6.901],
    [6.901, 10.299],
    [10.299, 12.888],
  ]) {
    if (a > 4) {
      basement(f, a, b, z, 1);
      if (a < 9) arched(f, a, b, 2.18, 6.221, 2.995, 5.83, 1.798);
      else square(f, a, b, 2.18, 6.221, 2.966, 5.71, 1.047);
    }
    square(f, a, b, 6.221, 9.54, 6.73, 8.842, 1.315);
    square(f, a, b, 9.54, eave, 9.896, 12.312, 1.315);
  }
  range(f, 12.888, 18.09, z, 2);
  blank(18.09, w);
  f.ledge(0, w, 6.116, 6.291, -0.057, 0.098, russet);
  f.ledge(0, w, 9.291, 9.467, -0.057, 0.117, sienna);
  for (const a of [2.961, 6.816, 12.888, 18.04, w - 0.65])
    f.ledge(a - 0.131, a + 0.131, 2.17, 12.917, -0.091, 0.237, russet);
  for (const [a, b, h] of [
    [2.44, 3.296, 4.265],
    [6.08, 7.421, 9.63],
    [10.309, 11.31, 12.16],
    [13.847, 15.124, 11.221],
    [14.125, 17.34, 3.893],
  ])
    trainIvy(f.at(b, 0, 0.163), f.at(a, 0, 0.163), 0.773, h, 7811 + Math.round(a * 31));
  place(f.o, f.u, () => {
    shrubs(0.135, 3.36, 0.354, 0.113, 0.633);
    shrubs(6.564, 17.94, 0.427, 0.129, 0.481);
  });
}
// Leonard Library, 1929. No residential storey divisions in the reading
// room. The two canted west oriels keep all six surveyed wall directions.
function leonard(f, z, h) {
  const w = f.width,
    p = f.at(w * 0.5, 0),
    oriel = p.x < 697.411 && w < 3.161;
  const limestone = new M(0xb8b1a6, 0.0216),
    rubble = new M(0x948e84, 0.0216);
  if (oriel || w > 9.633 || p.x > 708) {
    const n = oriel ? 1 : Math.max(1, Math.round(w / 4.174));
    if (w < 1.87) f.panel(0, w, z, 3.462, 0, rubble);
    else {
      for (let i = 0; i < n; i++)
        sash(f, (w * i) / n, (w * (i + 1)) / n, z, 3.462, 0.918, 2.379, rubble, limestone, {
          frame: metal,
          ratio: oriel ? 0.637 : 0.39,
          divisions: 2,
          transom: 0.574,
          jamb: true,
          head: true,
        });
    }
    if (w > 10) {
      const x = w * 0.5;
      f.panel(0, x - 3.307, 3.462, h, 0, rubble);
      f.panel(x + 3.307, w, 3.462, h, 0, rubble);
      f.panel(x - 3.307, x + 3.307, 3.462, 3.736, 0, rubble);
      f.panel(x - 3.307, x + 3.307, 10.187, h, 0, rubble);
      roundLight(f, x, 3.736, 10.187, 3.307, limestone, 6, rubble);
      for (let i = -2; i <= 2; i++) {
        const a = x + 1.101 * i,
          t = 6.88 + Math.sqrt(3.307 ** 2 - (i * 1.101) ** 2);
        f.ledge(a - 0.056, a + 0.056, 3.686, t, -0.153, 0.129, limestone);
      }
      for (let t of [5.731, 6.919, 7.993]) f.ledge(x - 3.117, x + 3.117, t, t + 0.109, -0.155, 0.113, limestone);
      gable(f, x, w, h, 14.761, 7.033, rubble, limestone);
    } else {
      sash(f, 0, w, 3.462, h, 3.764, h - 0.898, limestone, limestone, {
        frame: metal,
        ratio: 0.686,
        divisions: 2,
        transom: 0.486,
        plane: -0.212,
        blind: false,
      });
      for (const a of [w * 0.157, w * 0.5, w * 0.843])
        f.ledge(a - 0.058, a + 0.058, 3.701, h - 0.793, -0.185, 0.079, limestone);
      for (const a of [w * 0.329, w * 0.671]) f.panel(a - 0.016, a + 0.016, 3.774, h - 0.953, -0.139, metal);
      for (let t = 4.14; t < 6.711; t += 0.423) f.panel(w * 0.157, w * 0.846, t, t + 0.031, -0.148, metal);
      for (const t of [6.712, 7.936, 8.991]) {
        f.ledge(w * 0.143, w * 0.857, t, t + 0.116, -0.147, 0.064, limestone);
        for (const c of [w * 0.329, w * 0.671])
          for (const s of pair)
            rod(f.at(c + s * w * 0.123, t - 0.233, 0.032), f.at(c, t + 0.041, 0.032), 0.036, limestone, 5);
      }
    }
  } else {
    f.panel(0, w, z, h, 0, rubble);
    if (p.y > 179) {
      const a = w - 0.44;
      f.ledge(a - 0.338, a + 0.338, 0.075, 9.913, -0.191, 0.431, rubble);
      for (const s of pair) {
        const t = a + s * 0.193;
        f.ledge(t - 0.101, t + 0.101, 3.875, 9.722, 0.202, 0.569, limestone);
        rod(f.at(t, 9.613, 0.377), f.at(t, 10.923, 0.377), 0.205, limestone, 5, 0.045);
        rod(f.at(t, 7.941, 0.443), f.at(t, 7.758, 0.889), 0.104, limestone, 5);
      }
    }
  }
  f.ledge(0, w, h - 0.468, h - 0.211, -0.031, 0.145, limestone);
  f.ledge(0, w, h - 0.183, h + 0.059, -0.04, 0.168, metal);
  if (oriel && p.x < 696.57 && w > 2.16) {
    trainIvy(f.at(w, 0, 0.058), f.at(w * 0.814, 0, 0.073), 0.519, 2.743, 3649);
    place(f.o, f.u, () => shrubs(0.122, w - 0.079, 0.328, 0.146, 0.346));
  }
  if (!oriel && w > 3.1 && p.x < 698)
    place(f.o, f.u, () => shrubs(0.239, w - 0.231, 0.433, 0.141, p.y > 174 ? 0.93 : 0.662));
}

function backHall(f, z, h) {
  const w = f.width;
  if (w < 1.519) {
    base(f, 0, w, z, 2.18);
    f.panel(0, w, 2.18, h, 0, russet);
    return;
  }
  const n = Math.max(1, Math.round(w / 3.286));
  const longHall = f.o.x < 730 && f.o.y < 184 && w > 10;

  for (let i = 0; i < n; i++) {
    const a = (w * i) / n,
      b = (w * (i + 1)) / n;
    const oriel = f.o.x < 698 && f.o.y < 184 && w < 4;
    basement(f, a, b, z, 1);
    f.panel(a, b, 2.18, 2.912, 0, red);
    if (longHall) arched(f, a, b, 2.912, 7.628, 3.042, 7.031, 1.562, 2, sienna);
    else square(f, a, b, 2.912, 6.193, 3.213, 5.727, oriel ? 1.206 : 1.291, oriel ? 2 : 1);
    if (!longHall) square(f, a, b, 6.193, 9.366, 6.798, 8.689, oriel ? 1.214 : 1.107, oriel ? 2 : 1);
    if (h > 11.48)
      square(
        f,
        a,
        b,
        longHall ? 7.628 : 9.366,
        h,
        longHall ? 8.793 : 10.128,
        11.854,
        longHall ? 1.915 : 1.14,
        longHall ? 2 : 1,
      );
    else if (longHall) square(f, a, b, 7.628, h, 8.319, h - 0.422, 1.213, 2);
    else f.panel(a, b, 9.366, h, 0, red);
  }
  f.ledge(0, w, longHall ? 7.439 : 6.252, longHall ? 7.619 : 6.418, -0.036, 0.089, baked);
  f.ledge(0, w, h - 0.259, h + 0.029, -0.09, 0.199, metal);
}
// The enclosed T138592 shaft lies between the library passage and the
// north dormitory. The 13.17 m hull swallows the recess and the lower
// west return. The 2023 elevation raster resolves both changes of level.
const lowPassage = 5.863,
  lowerLink = 9.763;
function returnWall(f, z, h) {
  const w = f.width;
  if (w < 1.43) {
    base(f, 0, w, z, 1.423);
    f.panel(0, w, 1.423, h, 0, russet);
  } else {
    const n = Math.max(1, Math.round(w / 2.921));
    for (let i = 0; i < n; i++) {
      const a = (i * w) / n,
        b = ((i + 1) * w) / n;
      base(f, a, b, z, 1.386);
      arched(f, a, b, 1.386, 5.261, 1.819, 4.792, Math.min(1.443, (b - a) * 0.563), 2);
      if (h < 7) f.panel(a, b, 5.261, h, 0, red);
      else square(f, a, b, 5.261, h, 5.837, 8.52, Math.min(1.143, (b - a) * 0.58), 1);
    }
  }
  f.ledge(0, w, 5.034, 5.193, -0.038, 0.103, baked);
  f.ledge(0, w, h - 0.387, h - 0.231, -0.028, 0.172, russet);
  f.ledge(0, w, h - 0.245, h + 0.038, -0.153, 0.239, metal);
}
function shaft() {
  const paving = new M(0x8a8276, 0.0222),
    pipe = new M(0x53605d, 0.387),
    flashing = new M(0x79736b, 0.389);
  const a = [727.93, 187.68],
    b = [727.82, 194.176],
    c = [734.387, 194.176],
    d = [734.508, 187.648];
  // Each run faces into the court. Nothing connects through to the
  // player routes outside the college.
  const west = segment(b, a),
    north = segment(c, b),
    east = segment(d, c),
    south = segment(a, d);
  backHall(north, -0.145, eave);
  backHall(east, -0.145, eave);
  returnWall(west, -0.145, lowPassage);
  returnWall(south, -0.145, lowerLink);
  const northWest = [724.01, 194.18],
    sw = [724.18, 186.75],
    knee = [727.944, 186.857];
  // The stepped west wall ends at the return. Above it the north range
  // is solid brick with one vertical pair of lights.
  const upper = segment(b, northWest);
  square(upper, 0, upper.width, lowPassage, 9.366, 6.798, 8.689, 1.099);
  square(upper, 0, upper.width, 9.366, eave, 10.128, 11.854, 1.121);
  upper.ledge(0, upper.width, 12.916, eave + 0.052, -0.14, 0.186, metal);
  const southReturn = segment([734.64, 179.15], d);
  for (let j = 0; j < 3; j++)
    square(
      southReturn,
      (j * southReturn.width) / 3,
      ((j + 1) * southReturn.width) / 3,
      lowerLink,
      eave,
      10.215,
      11.894,
      1.161,
    );
  const corner = segment(knee, sw);
  corner.panel(0, corner.width, lowPassage, lowerLink, 0, red);
  const low = [
    [719.48, 183.06],
    [719.5, 185.19],
    [721.1, 186.56],
    sw,
    northWest,
    b,
    a,
    knee,
    [724.151, 181.217],
    [722.76, 181.34],
    [720.96, 181.57],
  ];
  plate(low, lowPassage, slate);
  hip(725.988, 190.459, 4.121, 7.835, lowPassage + 0.014, 6.629, 1.441);
  hip(722.031, 184.071, 5.343, 4.317, lowPassage + 0.016, 6.354, 1.818);
  const top = [
    [722.76, 181.34],
    [724.151, 181.217],
    knee,
    a,
    d,
    [734.64, 179.15],
    [727.84, 179.36],
    [722.87, 180.49],
  ];
  plate(top, lowerLink, slate);
  hip(731.196, 183.453, 6.857, 8.517, lowerLink + 0.013, 10.411, 2.057);
  const leg = segment([724.151, 181.217], knee);
  leg.panel(0, leg.width, lowPassage, lowerLink, 0, red);
  const head = segment([722.76, 181.34], [724.151, 181.217]);
  head.panel(0, head.width, lowPassage, lowerLink, 0, red);
  const join = segment([722.87, 180.49], [727.84, 179.36]);
  join.panel(0, join.width, lowerLink - 0.016, 10.594, 0, red);
  for (const f of [west, north, east, south]) {
    const t = f === west ? lowPassage : f === south ? lowerLink : eave;
    f.ledge(0.018, f.width - 0.01, t - 0.088, t - 0.013, 0.185, 0.277, flashing);
    const x = f.width - 0.346;
    rod(f.at(x, 0.243, 0.262), f.at(x, t - 0.067, 0.262), 0.065, pipe, 8);
    for (let z = 1; z < t - 0.2; z += 2.146) rod(f.at(x, z, 0.029), f.at(x, z, 0.26), 0.055, flashing, 6);
    f.ledge(0, f.width, 0.069, 0.352, -0.019, 0.133, stone);
  }
  plate([b, c, d, a], 0.152, paving);
  for (let i = 0; i < 8; i++) B(728 + i * 0.885, 187.877, 0.149, 728.022 + i * 0.885, 194.034, 0.157, stone);
  B(730.404, 190.552, 0.153, 731.129, 191.277, 0.168, metal);
  for (let j = 0; j < 9; j++) B(730.428 + j * 0.082, 190.565, 0.168, 730.477 + j * 0.082, 191.261, 0.182, flashing);
}

function lodge(f, z, h) {
  const w = f.width,
    main = f.n.x < -0.94 && w > 11;
  if (w < 2.452) {
    base(f, 0, w, z, 1.36);
    f.panel(0, w, 1.36, h, 0, russet);
    return;
  }
  const n = main ? 3 : Math.max(1, Math.round(w / 3.983));
  for (let i = 0; i < n; i++) {
    const a = (w * i) / n,
      b = (w * (i + 1)) / n;
    if (main && i === 1) {
      f.panel(a, b, z, 4.812, 0, red);
      const c = (a + b) / 2;
      f.ledge(c - 0.836, c + 0.836, 0.085, 3.239, -0.057, 0.086, timber);
      for (const s of pair) f.panel(c + s * 0.386 - 0.264, c + s * 0.386 + 0.264, 1.474, 2.993, 0.096, glass);
      f.ledge(c - 1.748, c + 1.748, 3.322, 3.577, -0.096, 1.922, stone);
      for (const s of pair) {
        const x = c + s * 1.476;
        f.ledge(x - 0.155, x + 0.155, 0.061, 3.412, 1.409, 1.721, red);
        f.ledge(x - 0.24, x + 0.24, 0.051, 0.673, 1.321, 1.804, stone);
      }
      gable(shift(f, 1.902), c, 3.514, 3.575, 4.756, 2.171, red, stone, slate);
    } else {
      base(f, a, b, z, 1.364);
      square(f, a, b, 1.364, 4.812, 1.706, 4.115, Math.min(2.309, (b - a) * 0.615), 2);
    }
    square(f, a, b, 4.812, h, 5.502, 7.622, Math.min(1.749, (b - a) * 0.604), 2);
  }
  f.ledge(0, w, 4.75, 4.917, -0.03, 0.107, stone);
  f.ledge(0, w, h - 0.434, h - 0.176, -0.056, 0.239, red);
  f.ledge(0, w, h - 0.175, h + 0.06, -0.083, 0.392, metal);
}
export function wycliffe(f, z, h, doors, id) {
  if (id === 137770) return lodge(f, z, h);
  const w = f.width;
  const p = f.at(0.5 * w, 0);
  if (p.x < 697 && w > 21) return towerRoad(f, z);
  if (p.x < 708 && p.y > 211 && w > 9) return westCorner(f, z);
  if (p.x < 709.119 && p.y < 184.062) return leonard(f, z, 10.593);
  if (p.x > 779.58 && p.y > 190.959) return chapel(f, z);
  if (p.x > 786.673 && p.y < 191.03) {
    base(f, 0, w, z, 1.182);
    f.panel(0, w, 1.182, 5.54, 0, red);
    return;
  }
  if (p.x > 769.359 && p.y < 195 && p.y > 193.847) return passage(f, z);
  if (w > 30 && p.y < 192) {
    const g = shift(f, 0, 0, 5.312);
    base(g, 0, g.width, z, 2.18);
    arched(g, 0, g.width, 2.18, chapelTop, 4.074, 7.535, 1.238, 2);
    passage(shift(f, 0, 5.312, 17.39), z);
    backHall(shift(f, 0, 17.39, w), z, eave);
    return;
  }
  if (p.y > 208 && f.n.y > 0.916) {
    if (doors.length) return entrance(f, z);
    if (p.x > 757) return croft(f, z);

    return range(f, 0, w, z, 5, true);
  }
  if (p.x > 769 && p.x < 770 && w > 16) {
    range(f, 0, w, z, 5, true);
    return;
  }
  if (p.x > 719.33 && p.x < 726.83 && p.y > 181.16 && p.y < 194.138) return returnWall(f, z, lowPassage);
  if (p.x > 727.87 && p.x < 734.64 && p.y > 178.9 && p.y < 179.54) return returnWall(f, z, lowerLink);
  const west = p.y < 181.451 && p.x < 729;
  backHall(f, z, west ? 10.593 : eave);
}
function doorSteps() {
  const p = wycliffeDoor,
    h = stairTop(p),
    w = p.half,
    d = p.depth,
    finish = d + p.count * p.tread;
  place(v(p.x, p.y), v(1, -p.slope).unit(), () => {
    B(-w, -0.05, 0.047, w, d, h, stone);
    for (let i = 0; i < p.count; i++) {
      const a = d + i * p.tread,
        b = a + p.tread,
        t = h - i * p.rise;
      B(-w, a, 0.042, w, b, t - 0.063, stone);
      B(-w - 0.04, a, t - 0.066, w + 0.04, b + 0.018, t, ash);
    }
    B(-w, finish, 0.08, w, 9.109, approach, new M(0xb7b1a5, 0.0214));
    for (const s of pair) {
      const u = s * (w - 0.078);
      rod(v(u, d, h + 0.892), v(u, finish, approach + 0.893), 0.037, metal, 7);
      for (let i = 0; i <= 4; i++) {
        const y = d + ((finish - d) * i) / 4,
          t = h - ((h - approach) * i) / 4;
        rod(v(u, y, t - 0.095), v(u, y, t + 0.88), 0.029, metal, 6);
      }
      const x = s * (w + 0.179);
      B(x - 0.17, 1.157, 0.061, x + 0.17, d, h + 0.477, stone);
      for (let i = 0; i < p.count; i++) {
        const a = d + i * p.tread,
          t = h - i * p.rise + 0.416;
        B(x - 0.166, a, 0.049, x + 0.166, a + p.tread, t, stone);
      }
      const a = v(x, d, h + 0.495),
        b = v(x, finish, approach + 0.497);
      rod(a, b, 0.211, ash, 4);
      place(v(s * (w + 0.634), finish - 0.392), v(0, 1), () => shrubs(0, 4.872, 0, 0.149, 0.689));
    }
  });
}
function forecourt() {
  // North drive terminates at the low service passage. The larger car
  // court has separate east access below the chapel (#171 and 2024 ortho).
  const asphalt = new M(0x625e5b, 0.0214),
    curb = new M(0xbbafa0, 0.0214);
  plate(
    [
      [769.424, 194.713],
      [769.249, 212.018],
      [770.495, 212.212],
      [770.221, 223.176],
      [774.983, 223.269],
      [775.141, 211.745],
      [780.781, 209.576],
      [781.044, 194.753],
    ],
    0.17,
    asphalt,
  );
  plate(
    [
      [749.601, 173.641],
      [749.316, 189.498],
      [754.99, 194.016],
      [755.37, 190.733],
      [787.117, 190.485],
      [790.311, 188.939],
      [814.718, 188.147],
      [814.742, 183.918],
      [792.873, 183.682],
      [781.619, 183.949],
      [781.175, 180.473],
      [776.583, 180.37],
      [776.597, 173.432],
    ],
    0.168,
    asphalt,
  );
  for (let i = 0; i < 5; i++) {
    const t = 195.319 + i * 2.754;
    B(776.537, t, 0.171, 780.632, t + 0.071, 0.179, curb);
  }
  for (let i = 0; i < 7; i++) {
    const x = 751.36 + i * 3.352;
    B(x, 173.742, 0.169, x + 0.078, 178.686, 0.176, curb);
    B(x - 0.371, 173.597, 0.111, x + 2.947, 173.817, 0.259, curb);
  }
  place(v(791.443, 195.761), v(0, 1), () => shrubs(0, 7.931, 0, 0.145, 0.532));
  shrubs(783.892, 787.571, 214.416, 0.149, 0.467);
  const sign = segment([704.09, 218.561], [707.655, 218.504]);
  sign.ledge(0, sign.width, 0.653, 2.146, -0.132, 0.085, frame);
  for (const x of [0.092, sign.width - 0.09]) sign.ledge(x - 0.068, x + 0.068, 0.091, 2.321, -0.197, 0.135, green);
  sign.ledge(0, sign.width, 2.086, 2.188, -0.149, 0.124, green);
  letters(sign, 'WYCLIFFE', 1.783, 1.53, 2.39, 0.324, 0.104, green);
  letters(sign, 'COLLEGE', 1.783, 1.071, 1.889, 0.263, 0.104, green);
  for (const x of [699.012, 714.472, 766.458]) shrubs(x, x + 3.416, 212.87, 0.141, 0.682);
  for (const [x, y, w] of [
    [696.52, 219.804, 7.227],
    [703.75, 219.81, 20.851],
    [727.959, 219.426, 12.174],
  ]) {
    B(x, y, 0.363, x + w, y + 0.036, 0.407, metal);
    B(x, y, 1.181, x + w, y + 0.036, 1.229, metal);
    for (let a = x; a < x + w; a += 0.19) B(a, y, 0.18, a + 0.024, y + 0.022, 1.307, metal);
  }
}
export function wycliffeRoof() {
  // Irregular roof plates terminate at the surveyed re-entrant corners.
  const main = [
    [696.48, 189.46],
    [696.9, 211.78],
    [707.23, 211.59],
    [707.09, 204.19],
    [709.41, 204.15],
    [709.51, 209.14],
    [739.56, 208.58],
    [758.41, 208.87],
    [758.36, 211.87],
    [769.07, 212.03],
    [769.34, 194.47],
    [769.31, 190.97],
    [755.52, 191.02],
    [755.65, 195.38],
    [749.84, 195.55],
    [749.97, 193.41],
    [749.23, 191.4],
    [747.74, 189.86],
    [745.43, 188.77],
    [745.21, 187.55],
    [745.15, 180.17],
    [749.59, 180.01],
    [749.44, 176.74],
    [747.83, 176.81],
    [748.45, 176.02],
    [748.34, 173.47],
    [747.88, 172.57],
    [742.62, 172.66],
    [742.55, 170.4],
    [737.22, 170.56],
    [737.25, 171.6],
    [732.68, 171.74],
    [732.82, 176.61],
    [734.57, 176.56],
    [734.64, 179.15],
    [734.387, 194.176],
    [724.01, 194.18],
    [710.95, 194.47],
    [711.14, 189.8],
    [702.75, 189.96],
    [702.74, 189.35],
  ];
  const lower = [
    [697.71, 162.23],
    [697.83, 166.31],
    [696.36, 167.8],
    [696.48, 170.14],
    [697.76, 171.19],
    [697.78, 174.91],
    [696.51, 175.98],
    [696.63, 178.31],
    [697.8, 179.37],
    [697.72, 183.51],
    [709.08, 183.66],
    [709.07, 180.89],
    [722.87, 180.49],
    [727.84, 179.36],
    [727.46, 166.56],
    [709.01, 167.12],
    [708.85, 161.89],
  ];
  shaft();
  plate(main, eave, slate);
  plate(lower, 10.593, slate);
  hip(702.043, 200.883, 10.708, 21.999, eave, 17.276, 4.797);
  hip(731.701, 201.692, 61.221, 14.918, eave, 17.064, 5.611);
  hip(763.348, 201.548, 12.533, 21.411, eave, 17.862, 4.322);
  hip(739.787, 187.314, 10.831, 32.958, eave, 17.673, 4.772);
  hip(703.436, 172.812, 11.672, 21.353, 10.604, 14.785, 4.763);
  hip(717.899, 173.719, 19.426, 13.704, 10.604, 14.386, 6.53);
  chimney(712.936, 205.28, 13.12, 16.364, russet, 2);
  chimney(730.24, 205.842, 13.103, 16.73, red, 2);
  chimney(699.581, 204.843, 13.096, 17.064, red, 3);
  place(v(695.944, 182.854), v(0, -1), () => shrubs(0, 19.864, 0, 0.13, 0.613));
  for (let x = 713.484; x < 724; x += 3.217)
    dormer(segment([x, 193.968], [x - 2.881, 194.056]), 1.36, 13.019, 1.554, 1.047, 2.36, red);
  for (let y = 183.17; y < 194; y += 3.187)
    dormer(segment([745.532, y + 2.521], [745.516, y]), 1.266, 13.033, 1.454, 1.114, 2.229, red);
  chimney(702.026, 194.821, 13.118, 17.589, russet, 4);
  chimney(740.593, 174.007, 13.129, 17.363, russet, 3);

  for (const pair of [
    [
      [781.32, 194.66],
      [781.37, 190.938],
    ],
    [
      [769.306, 190.975],
      [769.34, 194.47],
    ],
  ]) {
    const f = segment(...pair);
    f.panel(0, f.width, 3.768, pair[0][0] > 780 ? chapelTop : eave, 0, russet);
  }
  B(769.24, 190.846, 3.795, 781.472, 194.618, 3.912, slate);
  hip(775.342, 192.724, 12.201, 3.963, 3.904, 4.684, 1.106);
  plate(
    [
      [781.29, 190.944],
      [781.12, 207.66],
      [779.76, 207.64],
      [779.7, 211.1],
      [790.73, 211.27],
      [790.99, 194.01],
      [790.48, 194],
      [790.53, 191.02],
    ],
    chapelTop,
    slate,
  );
  plate(
    [
      [786.67, 190.92],
      [789.23, 189.62],
      [790.53, 191.02],
      [790.47, 192.81],
      [786.54, 192.91],
    ],
    5.54,
    slate,
  );
  hip(785.963, 201.12, 10.456, 20.486, chapelTop, 12.842, 3.276);
  hip(784.365, 173.691, 15.794, 13.481, 9.13, 12.64, 6.213);
  hip(786.841, 174.284, 11.173, 18.624, 9.13, 12.315, 4.178);
  for (const [x, y, u, t] of [
    [777.237, 176.735, 777.102, 180.293],
    [784.824, 183.707, 789.018, 183.474],
    [786.048, 165.611, 782.635, 165.472],
  ]) {
    const f = segment([x, y], [u, t]);
    dormer(f, f.width / 2, 9.064, 2.731, 1.564, 3.731, red);
  }
  doorSteps();
  forecourt();
}
