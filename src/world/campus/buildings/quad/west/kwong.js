// 407 Huron / Thomas Wilson House. The west and south verandahs wrap
// around the 45-degree bay. The rebuilt front (completed by 2020) differs
// from the earlier enclosed portico illustrated in the 2010 report.
import { roofSlate } from '../../../../../engine/materials/masonry.js';
import { B, V, M, X, Y, Z, turn, place, line, panel, face, quad, stroke, arch, group, red,
  concrete } from '../../robarts/sussex-detail.js';
import { ivory, zinc, iron, brass, sill, cut, entry, sign, flue, downlight, intake } from '../../robarts/huron-detail.js';
import { houseWall as wall, segment, sash, cellar, pipe, meter, treads, jack, drip, wedge, hip, gableRoof,
  triangle, sheet, vent, grey, tar, wine, directions, pilaster } from './fabric.js';
import { westPorches } from '../../../../../simulation/campus/quad-west.js';

const maroon = new M(0x733435, 0.0218);
const oxblood = new M(0x51282d, 0.0218);
const paint = new M(0x853b38, 0.0218);
const moulding = new M(0x9d5148, 0.0218);
const rose = new M(0xad826f, 0.0212);
const sandstone = new M(0x9a7968, 0.0216);
const foot = new M(0x80736a, 0.0216);
const brick = red(0xa15a43);
const brickSide = red(0x924c3b);
const charcoal = new M(0x333439, 0.0218);
const graphite = new M(0x2c292c, 0.295);
const black = new M(0x151619, 0.288);
const light = new M(0xefebda, 0.21);
const brassPlate = new M(0x847257, 0.42);
const eave = 8.287;

// Alternating radial joints in the voussoirs. The real sash remains
// behind two concentric arches with a masonry soffit and wood inner rim.
function archStones(x, y, z, r, rise, depth, n) {
  const point = (i, q, d = 0) => {
    const a = Math.PI * i / n;
    return new V(x + (r + q) * Math.cos(a), y + d, z + (rise + q) * Math.sin(a));
  };
  for (let j = 0; j < n; j++) {
    const key = j === (n - 1) / 2;
    const a = j + 0.022, b = j + 0.978, h = depth + (key ? 0.078 : 0);
    const p = point(a, 0), q = point(a, h), t = point(b, h), s = point(b, 0);
    quad(p, q, t, s, key ? rose : sandstone);
    quad(q, point(a, h, 0.088), point(b, h, 0.088), t, rose);
    quad(p, s, point(b, 0, 0.088), point(a, 0, 0.088), sandstone);
  }
}
function bayWindow(span, major, i) {
  const x = span / 2, opening = major ? 1.227 : 0.888;
  wall(0, span, 0.091, 1.034, foot, major ? [] : [cellar(x, 0.739, 0.277, 0.469, 1)], 407);
  drip(0, span, 0, 0.958, 0.093, 0.135, sandstone);
  const stoneTop = 3.402;
  wall(0, span, 1.034, 7.832, brick, [
    cut(x, opening, 1.649, stoneTop, { trim: maroon, rise: opening * 0.529, arch: rose, depth: 0.187,
      split: 3.385, room: major ? 2.014 : 0.768, bar: 0.081 }),
    cut(x, opening + 0.081, 5.484, 7.702, { trim: maroon, split: 7.149,
      depth: 0.166, room: major ? 1.818 : 0.696, bar: 0.068 }),
  ], 407 + i);
  archStones(x, -0.099, stoneTop, opening / 2 + 0.053, opening * 0.529 + 0.063, 0.265, major ? 11 : 9);
  drip(0, span, 0, 1.537, 0.137, 0.126, sandstone);
  drip(0, span, 0, 5.393, 0.135, 0.119, sandstone);
  drip(0, span, 0, 7.685, 0.038, 0.191, rose);
  drip(0, span, 0, 7.876, 0.105, 0.091, maroon);
  for (const x of [0.106, span - 0.106]) {
    B(x - 0.087, -0.038, 7.659, x + 0.09, 0.034, 7.896, sandstone);
    B(x - 0.082, -0.054, 3.319, x + 0.079, 0.03, 3.464, rose);
  }
  if (major) {
    for (const h of [4.5, 4.586]) drip(0, span, 0, h, 0.028, 0.047, brickSide);
    for (const k of directions) {
      const u = x + k * 0.681;
      B(u - 0.044, -0.089, 4.657, u + 0.043, 0.023, 4.718, brassPlate);
    }
  }
}

function oriel() {
  const m = Math.SQRT1_2;
  place(new V(8.213, 2.499), new V(m, m), () => {
    const points = [[-2.165, 1.041], [-0.985, 0], [0.985, 0], [2.165, 1.041]];
    for (let i = 1; i < 4; ++i) segment(...points[i - 1], ...points[i], (w) => bayWindow(w, i === 2, i));
    pipe(-2.021, 0.921, 0.252, 7.831, graphite);
    pipe(2.011, 0.908, 0.238, 7.823, graphite);
    // The attic projects over the stone lintel on cut timber consoles.
    for (const k of directions) {
      for (let j = 0; j < 4; j++) {
        const x = k * (1.039 + 0.154 * j);
        B(x - 0.081, -0.213, 7.865 - j * 0.078, x + 0.085, 0.845, 7.996, maroon);
        line(x, -0.207, 7.889 - j * 0.078, x, -0.273, 7.889 - j * 0.078, 0.093, paint, 7);
      }
    }
    B(-2.177, -0.299, 7.922, 2.177, 1.647, 8.114, maroon);
    B(-2.247, -0.39, 8.086, 2.247, 1.771, 8.218, paint);
    B(-2.199, -0.277, 8.218, 2.199, 1.734, 8.781, maroon);
    for (let j = -18; j <= 18; ++j) {
      const x = j * 0.109;
      B(x - 0.029, -0.332, 7.984, x + 0.029, -0.173, 8.061, moulding);
    }
    for (const u of [-1.978, -0.156, 1.672]) {
      B(u - 0.053, -0.3, 8.241, u + 0.316, -0.276, 8.681, paint);
      for (let i = 0; i < 3; ++i) panel(u + 0.037 + i * 0.091, u + 0.074 + i * 0.091,
        -0.317, 8.293, 8.638, oxblood);
    }
    for (const x of [-0.858, 0.949]) {
      B(x - 0.571, -0.304, 8.297, x + 0.581, -0.277, 8.661, paint);
      for (let j = 0; j <= 7; ++j) {
        const u = x - 0.569 + j * 0.123;
        stroke(u, -0.317, 8.329, u + 0.159, 8.624, 0.014, oxblood);
      }
    }
    drip(-2.278, 2.278, -0.284, 8.692, 0.129, 0.087, moulding);
    wall(-2.128, 2.128, 8.76, 10.681, maroon, [
      cut(0, 2.927, 8.827, 9.409, { rise: 1.124, count: 4, split: 0, arch: moulding, trim: paint,
        bar: 0.079, room: 2.077, depth: 0.181, fine: true }),
    ], 441, -0.12);
    for (const k of directions) {
      const u = k * 0.766;
      B(u - 0.037, -0.003, 9.391, u + 0.037, 0.074, 10.329, paint);
      B(k * 1.592 - 0.056, -0.217, 8.747, k * 1.592 + 0.056, 0.129, 10.47, paint);
      for (const x of [1.728, 1.89]) B(k * x - 0.019, -0.192, 8.785, k * x + 0.019, -0.132, 10.338, moulding);
      for (let j = 0; j <= 9; j++) {
        const z = 8.826 + j * 0.151;
        B(k * 1.686, -0.205, z, k * 2.037, -0.12, z + 0.027, paint);
      }
      // Wrapping side light in the overhanging gable.
      turn(k * 2.128, k > 0 ? -0.127 : 3.693, k > 0 ? 1 : 3, () =>
        wall(0, 3.821, 8.774, 10.512, maroon, [
          cut(k > 0 ? 0.795 : 3.025, 1.032, 8.912, 10.313, { trim: paint, bar: 0.07, room: 0.73 }),
        ], 452));
    }
    B(-0.02, 0.016, 9.386, 0.02, 0.071, 10.434, maroon);
    B(-1.347, 0.013, 9.514, 1.341, 0.075, 9.557, paint);
    triangle(0, -0.119, 10.679, 2.141, 1.948, oxblood);
    for (let j = -6; j <= 6; j++) {
      const u = j * 0.207;
      B(u - 0.025, -0.204, 10.704, u + 0.025, -0.143, 11.017, paint);
      line(u, -0.198, 10.839, u, -0.153, 10.839, 0.051, moulding, 5);
    }
    for (const z of [10.652, 11.012]) drip(-1.513, 1.513, -0.115, z, 0.14, 0.071, paint);
    for (let j = 0; j < 5; j++) {
      const z = 11.194 + j * 0.19, dx = 1.264 - j * 0.21;
      B(-dx, -0.186, z, dx, -0.119, z + 0.035, maroon);
    }
    for (const k of directions) {
      stroke(2.468 * k, -0.531, 10.362, 0, 12.804, 0.239, paint, 0.46);
      stroke(2.468 * k, -0.557, 10.323, 0, 12.734, 0.056, moulding, 0.083);
      for (const t of [0.388, 0.501, 0.815]) {
        const u = 2.468 * t * k, z = 12.831 - 2.451 * t;
        stroke(u - 0.093 * k, -0.581, z - 0.114, u + 0.087 * k, z + 0.086, 0.064, maroon, 0.067);
      }
    }
    gableRoof(0, -0.513, 6.89, 10.367, 12.798, 5.083, charcoal, maroon, 0.157);
    B(-2.135, 3.636, 8.768, 2.141, 6.891, 10.477, brickSide);
    turn(0, 6.876, 2, () => triangle(0, 0, 10.391, 2.527, 2.406, brickSide));
  });
}

function turnedRail(a, b, v, z, height, m) {
  if (a >= b) return;
  const n = Math.ceil((b - a) / 0.111);
  B(a, v - 0.069, z + height, b, v + 0.067, z + height + 0.072, m);
  B(a, v - 0.039, z + 0.044, b, v + 0.039, z + 0.114, m);
  for (let i = 0; i <= n; ++i) {
    const x = a + (b - a) * i / n;
    B(x - 0.024, v - 0.029, z + 0.093, x + 0.024, v + 0.029, z + height, m);
  }
}
function verandaBeam(a, b, y, z, upper) {
  const mid = (a + b) / 2, span = b - a;
  B(a, y - 0.103, z - 0.169, b, y + 0.112, z, maroon);
  const h = upper ? z - 0.154 : z - 0.539;
  if (!upper) {
    B(a, y - 0.083, h, b, y + 0.08, h + 0.065, paint);
    const n = Math.round(span / 0.121);
    for (let j = 1; j < n; ++j) {
      const x = a + span * j / n;
      B(x - 0.016, y - 0.026, h + 0.058, x + 0.016, y + 0.022, z - 0.138, maroon);
      B(x - 0.028, y - 0.034, h + 0.183, x + 0.028, y + 0.039, h + 0.256, paint);
    }
  }
  for (const k of directions) {
    const u = mid + k * (span / 2 - 0.054);
    const run = upper ? 0.686 : 0.534;
    for (let j = 0; j < 7; j++) {
      const p = j * Math.PI / 14, q = (j + 1) * Math.PI / 14;
      const x = t => u - k * run * (1 - Math.cos(t)), top = t => h - run * (1 - Math.sin(t));
      stroke(x(p), y - 0.064, top(p), x(q), top(q), upper ? 0.087 : 0.121, paint, 0.124);
    }
    if (!upper) for (let j = 1; j < 4; j++) {
      const x = u - k * 0.104 * j;
      line(x, y - 0.069, h - 0.107, x, y - 0.083, h - 0.107, 0.06, moulding, 7);
    }
  }
}
function verandah(span, projection, z, posts, opening = null) {
  const gallery = 4.812;
  B(0, 0, 0.088, span, projection, z - 0.099, maroon);
  for (let x = 0.058; x < span; x += 0.147)
    panel(x, x + 0.017, -0.013, 0.197, z - 0.162, oxblood);
  B(-0.101, -0.113, gallery - 0.24, span + 0.109, projection + 0.033, gallery, maroon);
  B(-0.151, -0.153, gallery - 0.118, span + 0.147, projection + 0.057, gallery - 0.016, graphite);
  B(-0.223, -0.229, eave - 0.152, span + 0.175, projection, eave + 0.015, oxblood);
  B(-0.278, -0.294, eave - 0.146, span + 0.239, -0.197, eave + 0.052, graphite);
  for (const [floor, top] of [[z, gallery - 0.226], [gallery, eave - 0.131]]) {
    for (const u of posts) pilaster(u, 0.061, floor, top, 0.133, paint);
    for (let j = 1; j < posts.length; ++j)
      verandaBeam(posts[j - 1], posts[j], 0.064, top, floor === gallery);
    if (floor === gallery || !opening) turnedRail(0.114, span - 0.129, 0.071, floor, 0.981, maroon);
    else {
      turnedRail(0.116, opening[0], 0.08, floor, 0.935, maroon);
      turnedRail(opening[1], span - 0.128, 0.08, floor, 0.935, maroon);
    }
    for (const e of [0.073, span - 0.063]) turn(e, 0.069, 1, () => {
      turnedRail(0.053, projection - 0.112, 0, floor, 0.973, maroon);
      verandaBeam(0.047, projection - 0.071, 0, top, floor === gallery);
    });
  }
}
function westEntry() {
  const f = westPorches.veranda;
  treads(f, paint, concrete);
  turn(f.a, f.front, 0, () => verandah(f.b - f.a, f.rear - f.front, f.top,
    [0.086, 2.682, 5.361], [0.537, 2.418]));
  // The upright balusters continue down the sloping handrail.
  for (const k of directions) {
    const u = 1.786 + k * 0.94;
    for (let i = 0; i <= 18; ++i) {
      const q = i / 3, z = f.top - q * f.rise;
      B(u - 0.029, 0.037 - q * 0.305, z - 0.051, u + 0.029, 0.093 - q * 0.305, z + 0.918, paint);
    }
    line(u, -1.785, f.pad + 0.213, u, 0.061, f.top + 0.014, 0.071, maroon, 4);
  }
  const u = 1.786;
  wall(0, 6.05, 0.061, eave, brickSide, [
    entry(u, 1.239, f.top, 4.052, { trim: maroon, wood: true, split: 3.572, bar: 0.112, depth: 0.25 }),
    entry(u, 1.12, 4.842, 7.367, { trim: maroon, wood: true, split: 6.954 }),
    sash(4.067, 0.889, 6.17, 1.163, 1, maroon, { drape: 'reed' }),
  ], 407, f.rear);
  for (const z of [f.top + 1.132, f.top + 1.869]) B(u - 0.511, 2.099, z, u + 0.511, 2.151, z + 0.101, maroon);
  for (let j = 0; j <= 4; j++) {
    const x = u - 0.397 + j * 0.198;
    B(x - 0.011, 2.111, 3.632, x + 0.011, 2.149, 4.017, maroon);
  }
  sign('407', u, 2.066, 3.731, 0.562, 0.202, light);
  B(2.643, 1.847, 2.705, 3.048, 1.928, 2.865, brassPlate);
  B(2.569, -0.092, 2.574, 3.26, 0.054, 2.901, graphite);
  sign('HONG FOOK', 2.914, -0.109, 2.763, 0.591, 0.082, ivory);
  stroke(2.79, -0.108, 2.672, 3.066, 2.672, 0.022, ivory);
  for (const k of directions) stroke(3.065, -0.109, 2.672, 2.991, 2.672 + k * 0.063, 0.028, ivory);
  // The adjacent arch has been infilled with brick. Its radiating
  // sandstone voussoirs and staggered edges are still visible.
  archStones(3.899, f.rear - 0.093, 3.127, 0.657, 0.721, 0.221, 11);
  drip(2.786, 6.043, f.rear, 3.038, 0.042, 0.161, sandstone);
  for (let j = -2; j <= 2; ++j) {
    const x = 3.899 + j * 0.184;
    B(x - 0.078, f.rear - 0.048, 3.332, x + 0.079, f.rear + 0.021, 3.704 - Math.abs(j) * 0.075, brick);
  }
  for (const x of [0.728, 4.982]) {
    B(x - 0.082, 1.751, 3.02, x + 0.082, 1.929, 3.36, graphite);
    downlight(x, 1.821, 3.014, 3.155, 2.093);
  }
  pipe(0.15, 0.173, 0.278, eave, graphite);
}

function sideAndRoof() {
  turn(10.165, 4.811, 1, () => {
    const span = 8.027;
    B(-0.041, -0.025, 1.193, span + 0.054, 1.721, 1.327, paint);
    verandah(span, 1.71, 1.327, [0.091, 2.657, 5.312, 7.93]);
    wall(0, span, 0.134, eave, brickSide, [
      entry(1.546, 1.087, 1.333, 3.82, { trim: maroon, wood: true }),
      cut(4.132, 1.137, 1.942, 3.493, { rise: 0.478, trim: paint, arch: rose }),
      cut(6.515, 0.963, 2.036, 3.427, { rise: 0.431, trim: paint, arch: rose }),
      sash(1.547, 1.086, 5.679, 1.524, 1, maroon),
      entry(4.125, 1.129, 4.826, 7.322, { trim: maroon, wood: true }),
      sash(6.527, 0.937, 5.492, 1.647, 1, maroon),
    ], 416, 1.707);
    for (const u of [4.132, 6.515]) {
      const r = u < 5 ? 0.613 : 0.543;
      archStones(u, 1.646, u < 5 ? 3.493 : 3.427, r, 0.504, 0.153, 9);
    }
    // Insect screening encloses both south balconies. Keep the mesh open.
    for (const [z, top] of [[2.376, 4.042], [5.923, 8.027]]) {
      for (let x = 0.181; x < span - 0.134; x += 0.087) panel(x, x + 0.009, -0.008, z, top, graphite);
      for (let h = z + 0.04; h < top; h += 0.103) panel(0.177, span - 0.125, -0.007, h, h + 0.007, graphite);
    }
    pipe(7.861, -0.076, 0.192, eave, graphite);
    downlight(1.44, 1.316, 4.534, 3.382, 1.706);
  });
  segment(9.01, 4.766, 8.46, 4.814, (span) => wall(0, span, 0.065, eave, brick));
  segment(6.05, 1.92, 5.946, 1.704, (span) => wall(0, span, 0.062, eave, brick));
  turn(8.458, 12.838, 2, () => wall(0, 8.458, 0.09, eave, brickSide));
  turn(0, 12.841, 3, () => {
    wall(0, 10.921, 0.078, eave, brickSide, [
      cellar(1.187, 1.132), sash(1.183, 1.034, 1.835, 2.031, 1, maroon),
      sash(1.144, 1.036, 5.378, 1.897, 1, maroon), sash(4.591, 1.158, 5.317, 1.999, 1, maroon),
      sash(7.907, 0.843, 5.662, 1.27, 1, maroon), cut(9.196, 0.572, 2.799, 3.528, { trim: maroon }),
    ], 428);
    const plan = [[3.294, 0], [3.893, -0.492], [5.414, -0.492], [5.992, 0]];
    for (let i = 1; i <= 3; i++) segment(...plan[i - 1], ...plan[i], (w) => {
      wall(0, w, 0.083, 1.274, foot);
      wall(0, w, 1.274, 4.241, brickSide, [sash(w / 2, w * 0.76, 1.855, 1.97,
        i === 2 ? 2 : 1, maroon, { room: 0.813 })], 431 + i);
      drip(0, w, 0, 4.137, 0.073, 0.107, maroon);
    });
    hip(3.239, 6.027, -0.548, 0.11, 4.256, 4.728, 3.923, 5.334, 0.01, 0.01, charcoal, tar, graphite, 0);
    pipe(2.407, 0, 0.331, eave, graphite);
    meter(8.232, 0, 1.72);
    // Slate gable with raised firebreak, only visible in the north gap.
    triangle(6.617, -0.029, eave, 6.421, 3.29, brickSide);
    for (const k of directions) stroke(6.617 + k * 6.445, -0.126, eave + 0.132, 6.617,
      eave + 3.35, 0.16, zinc, 0.295);
  });
  // The west slope stops at the diagonal gable. Clip the slate courses
  // at its inside face. Extending this plane to the rectangular corner
  // would slice through the conservatory and leave a floating fascia.
  const slope = (y) => 8.257 + (y + 0.269) * (11.476 - 8.257) / 6.563;
  const edge = y => Math.min(10.176, 5.233 + y);
  const p = y => new V(edge(y), y, slope(y));
  const q = y => new V(0.007, y, slope(y));
  for (const [a, b] of [[-0.269, 4.943], [4.943, 6.294]]) {
    quad(q(a), p(a), p(b), q(b), charcoal);
    const u = p(a), v = p(b);
    line(u.x, u.y, u.z, v.x, v.y, v.z, 0.046, graphite, 5);
  }
  for (let j = 1; j < 17; ++j) {
    const y = -0.269 + j * 6.563 / 17;
    const v = Z.scale(0.014);
    quad(q(y).add(v), p(y).add(v), p(y + 0.022).add(v), q(y + 0.022).add(v), tar);
  }
  const back = y => new V(y, 12.857, 8.257);
  quad(q(6.294), p(6.294), back(10.176), back(0.007), charcoal);
  line(0, 6.294, 11.476, 10.197, 6.294, 11.476, 0.071, graphite);
  for (let j = 1; j < 17; j++) {
    const y = 12.857 - j * 6.563 / 17;
    face(new V(0.007, y, slope(12.588 - y) + 0.014), X.scale(10.169), new V(0, 0.022, -0.01), tar);
  }
  turn(10.176, 0, 1, () => {
    quad(new V(4.811, 0, eave - 0.071), new V(12.857, 0, eave - 0.071), new V(6.294, 0, 11.476),
      new V(4.811, 0, slope(4.811)), brickSide);
    stroke(4.811, -0.076, slope(4.811), 6.294, 11.527, 0.173, graphite, 0.126);
    stroke(12.857, -0.076, eave, 6.294, 11.527, 0.173, graphite, 0.126);
  });
  // The west dormer is distinct from the projecting corner conservatory.
  turn(2.976, 1.184, 0, () => {
    wall(-0.94, 0.94, 8.851, 10.451, maroon, [cut(0, 1.529, 8.947, 10.179,
      { trim: paint, split: 9.701, depth: 0.147, count: 2, bar: 0.073, fine: true })], 440);
    for (const x of [-0.523, -0.251, 0.251, 0.523]) panel(x - 0.014, x + 0.014, 0.096, 9.715, 10.178, paint);
    panel(-0.762, 0.762, 0.092, 9.897, 9.933, paint);
    triangle(0, 0, 10.449, 1.012, 1.184, maroon);
    arch(0, -0.067, 10.393, 0.485, 0.54, 0.07, 0.122, paint, false, 15, maroon);
    for (const k of directions) {
      B(k * 0.928 - 0.06, -0.013, 8.732, k * 0.928 + 0.058, 4.544, 10.581, charcoal);
      pilaster(k * 0.857, -0.042, 8.842, 10.329, 0.137, paint);
    }
    B(-1.021, -0.029, 8.722, 1.023, 4.489, 8.862, graphite);
    gableRoof(0, -0.264, 4.768, 10.333, 11.626, 2.275, charcoal, maroon);
    turn(0, 4.754, 2, () => triangle(0, 0, 10.322, 1.141, 1.306, charcoal));
  });
  flue(0.513, 2.81, 8.422, 10.497, brick);
  // Short former mansard return, visible between the restored house and
  // the recessed clinic lift lobby on the 2025 orthophoto.
  turn(7.921, 12.834, 1, () => {
    wall(0, 2.299, 0.083, 7.704, brickSide, [sash(1.138, 0.917, 2.299, 1.709, 1, maroon),
      sash(1.137, 0.915, 5.498, 1.704, 1, maroon)], 454);
    hip(-0.126, 2.416, -0.142, 7.937, 7.734, 9.167, 0.633, 1.487, 1.148, 6.826, grey, tar, rainMetal);
  });
  turn(0, 15.124, 3, () => wall(0, 2.299, 0.081, 7.759, brickSide, [
    sash(1.344, 0.941, 2.192, 1.689, 1, maroon), sash(1.392, 0.872, 5.664, 1.528, 1, maroon)], 457));
}
const rainMetal = new M(0x474347, 0.34);

function wayfinding() {
  // Name and tenant lettering read from the 2023 site photo. A second
  // direction sign marks the grade-level public entrance on the south.
  const slate = new M(0x383d42, roofSlate);
  turn(6.437, -4.848, 0, () => {
    B(-0.778, 0, 0.104, 0.777, 0.264, 1.924, slate);
    B(-0.329, -0.029, 0.148, 0.738, 0, 0.905, new M(0x758760, 0.18));
    B(-0.363, -0.032, 0.113, -0.345, 0.049, 1.911, black);
    B(-0.771, -0.022, 0.933, 0.77, 0.032, 0.947, black);
    for (const [j, k] of ['4', '0', '7'].entries()) sign(k, -0.553, -0.036, 1.616 - 0.273 * j,
      0.114, 0.198, light);
    for (const [name, z, width, h] of [['KWONG CENTRE', 1.746, 0.872, 0.079], ['FOR HEALTH AND', 1.628, 0.939, 0.071],
      ['WELLNESS', 1.511, 0.667, 0.078], ['SINAI HEALTH', 1.299, 0.689, 0.052], ['HONG FOOK', 1.101, 0.572, 0.053]])
      sign(name, -0.255 + width * 0.5, -0.03, z, width, h, light);
    B(-0.466, 0.044, 0.072, 0.492, 0.231, 0.195, graphite);
  });
  // Two inverted U-shaped hoops at the porch return.
  for (const x of [3.781, 4.451]) {
    for (const y of [-0.562, -1.035]) line(x, y, 0.123, x, y, 0.957, 0.033, zinc);
    line(x, -0.577, 0.958, x, -1.037, 0.958, 0.034, zinc);
  }
}

// 2020 ARK addition. The east and north walls can be seen together in
// UrbanToronto 229282. South ground glazing is pulled back well inside
// the cantilever, leaving a continuous paved passage to bpNichol Lane.
const russet = red(0xa86351), paleBrick = red(0xba7861);
const alu = new M(0x37373a, 0.34), steel = new M(0x818686, 0.35);
const glass = new M(0x7893a5, -7);
const height = 12.151, end = 44.365, start = 15.114, south = 10.856, north = 0.393;
function slot(u, z, w = 0.784, drape) {
  return cut(u, w, z, z + 2.449, { trim: alu, depth: 0.148, tint: glass, split: 0,
    bar: 0.048, sill: false, room: 1.771, use: 'office', drape, fine: false });
}
function eastWindow() {
  const width = south - north;
  turn(south, end, 2, () => {
    const holes = [
      cut(2.167, 3.16, 4.489, 10.923, { trim: alu, count: 3, bar: 0.071, depth: 0.181,
        tint: glass, split: 7.732, sill: false, room: 1.61 }),
      cut(9.174, 1.214, 2.734, 10.921, { trim: alu, bar: 0.068, room: 1.848,
        tint: glass, depth: 0.187, split: 4.461, sill: false }),
      entry(9.174, 1.214, 0.184, 2.734, { trim: alu, tint: glass, depth: 0.187, sill: false }),
    ];
    wall(0, width, 0.083, height, russet, holes, 502);
    for (const [u, w, z, ys] of [[2.167, 3.16, 4.489, [5.934, 7.718, 9.478]],
      [9.174, 1.214, 2.734, [2.731, 4.476, 5.961, 7.691, 9.488]]]) {
      for (const y of ys) B(u - w / 2, 0.125, y, u + w / 2, 0.189, y + 0.052, alu);
      for (const k of directions) B(u + k * w / 2 - 0.027, 0.078, z, u + k * w / 2 + 0.027, 0.138, 10.919, steel);
    }
    drip(0, width, 0, 10.987, 0.023, 0.068, paleBrick);
    drip(0, width, 0, height - 0.039, 0.066, 0.096, alu);
    intake(0.993, 0, 0.593, 1.403, 1.687, steel);
    B(3.689, -0.141, 2.494, 3.934, -0.008, 2.592, black);
    downlight(9.161, 0.136, 2.758, 2.512, 1.921);
  });
}
function clinicWalls() {
  const depth = end - start;
  turn(north, end, 3, () => {
    const positions = [3.845, 5.716, 7.589, 9.461, 11.337, 13.212, 15.086, 16.958, 18.831, 20.708,
      22.577, 24.456, 26.329, 28.181];
    const holes = [];
    for (const u of positions) {
      holes.push(slot(u, 0.978), slot(u, 4.827), slot(u, 8.613));
    }
    wall(0, depth, 0.085, height, russet, holes, 511);
    for (const h of [3.665, 7.524, 11.277]) drip(0, depth, 0, h, 0.021, 0.053, paleBrick);
    for (const u of [1.872, 10.395, 21.508])
      B(u - 0.014, -0.012, 0.149, u + 0.014, 0.061, 11.99, rainMetal);
    intake(1.19, 0, 0.411, 1.314, 1.186, alu);
    drip(0, depth, 0, height - 0.078, 0.054, 0.114, alu);
  });
  // South brick wall starts a little farther east than the screened north
  // return. Paired vertical lights over the undercroft continue to the lane.
  const recess = 4.046;
  turn(south, start + recess, 1, () => {
    const span = depth - recess;
    const positions = [1.711, 3.605, 5.494, 7.387, 9.281, 11.174, 13.067, 14.956, 16.854, 18.742, 20.633, 22.527];
    const holes = positions.flatMap(u => [slot(u, 4.801), slot(u, 8.604)]);
    wall(0, span, 3.855, height, paleBrick, holes, 515);
    for (const u of [2.689, 12.137, 21.593]) B(u - 0.018, -0.021, 3.871, u + 0.018, 0.053, height, russet);
    drip(0, span, 0, height - 0.076, 0.044, 0.11, alu);
    B(0, -0.009, 3.722, span, 2.132, 3.865, rainMetal);
    const ground = [cut(2.173, 4.14, 0.273, 3.607, { count: 4, trim: alu, tint: glass, split: 2.697 }),
      entry(5.482, 1.911, 0.191, 3.607, { count: 2, trim: alu, tint: glass, split: 2.582 })];
    for (const u of [7.825, 11.356, 14.906, 18.445, 21.988])
      ground.push(cut(u, 1.934, 0.439, 3.592, { count: 2, trim: alu, tint: glass, split: 2.617, room: 1.837 }));
    wall(0, span, 0.088, 3.734, brickSide, ground, 518, 1.932);
    for (const u of [0.39, 5.93, 11.591, 17.208, 22.858]) {
      B(u - 0.147, 0.176, 0.115, u + 0.147, 0.516, 3.737, graphite);
      downlight(u + 1.063, 0.913, 3.713, 2.541, 1.653);
    }
    turn(span, -0.019, 2, () => wall(0, 2.335, 0.095, 3.889, russet, [], 517));
  });
  B(north, start, 0.13, 8.023, start + 0.105, height, russet);
  turn(7.717, start, 1, () => wall(0, recess, 0.122, height, russet, [
    entry(2.169, 1.59, 0.163, 2.874, { tint: glass, trim: graphite, count: 2 }),
    slot(1.167, 4.81), slot(2.856, 4.814), slot(1.167, 8.605), slot(2.856, 8.605),
  ], 521));
  turn(7.716, start + recess, 0, () => {
    wall(0, south - 7.716, 3.724, height, russet);
    wall(0, south - 7.716, 0.082, 3.729, alu, [
      entry(1.156, 1.916, 0.169, 3.587, { trim: black, count: 2, split: 2.38, tint: glass, depth: 0.262 }),
    ], 522, 0.023);
    sign('407', 1.153, -0.004, 2.815, 0.657, 0.313, ivory);
    downlight(1.182, -0.081, 3.722);
  });
  eastWindow();
}

function equipmentRoof() {
  const membrane = new M(0xb7aa98, 0.0214), flashing = new M(0x888782, 0.31);
  const coated = new M(0xc6c7bd, 0.283);
  sheet(north, 7.721, start, start + 4.046, height, membrane, 1.321, flashing);
  sheet(north, south, start + 4.046, end, height, membrane, 1.323, flashing);
  for (const [a, b, c, d] of [[north, start, 7.721, start], [7.721, start, 7.721, start + 4.046],
    [7.721, start + 4.046, south, start + 4.046], [south, start + 4.046, south, end],
    [south, end, north, end], [north, end, north, start]]) {
    segment(a, b, c, d, w => {
      B(-0.073, -0.022, height, w + 0.069, 0.122, height + 0.231, russet);
      B(-0.092, -0.056, height + 0.219, w + 0.09, 0.164, height + 0.293, steel);
    });
  }
  B(2.198, 16.139, height, 3.344, 17.214, height + 0.239, flashing);
  B(2.132, 16.034, height + 0.238, 3.449, 17.297, height + 0.292, coated);
  B(5.265, 19.919, height, 7.774, 22.475, height + 0.88, flashing);
  B(5.171, 19.801, height + 0.879, 7.895, 22.567, height + 0.958, membrane);
  const a = 1.611, b = 9.483, c = 22.987, d = 32.343;
  // The tall perimeter screen is dark louvred metal rather than an opaque
  // brick mechanical storey. Keep each slat pitched towards the weather.
  for (const [u, v, x, y] of [[a, c, b, c], [b, c, b, d], [b, d, a, d], [a, d, a, c]]) {
    segment(u, v, x, y, span => {
      const n = Math.ceil(span / 1.445);
      for (let j = 0; j <= n; ++j) {
        const f = span * j / n;
        B(f - 0.044, -0.037, height, f + 0.046, 0.051, height + 1.956, alu);
      }
      for (let j = 0; j < 14; ++j) {
        const h = height + 0.062 + j * 0.13;
        face(new V(0, -0.068, h), X.scale(span), new V(0, 0.112, 0.126), rainMetal);
        face(new V(span, 0.057, h + 0.124), X.scale(-span), new V(0, -0.112, -0.126), steel);
      }
      B(0, -0.096, height + 1.903, span, 0.082, height + 1.992, steel);
    });
  }
  const plenum = (x, y, X1, Y1, z, top) => {
    B(x, y, z, X1, Y1, top, coated);
    B(x - 0.031, y - 0.041, z, X1 + 0.031, y + 0.036, top + 0.034, flashing);
    if (X1 - x > Y1 - y) {
      for (let u = x + 0.864; u < X1 - 0.165; u += 0.879)
        B(u, y - 0.028, top - 0.131, u + 0.031, Y1 + 0.031, top + 0.037, zinc);
    } else {
      for (let v = y + 0.841; v < Y1 - 0.164; v += 0.877)
        B(x - 0.028, v, top - 0.127, X1 + 0.032, v + 0.034, top + 0.041, zinc);
    }
  };
  plenum(2.562, 24.464, 7.074, 25.201, height + 0.178, height + 1.163);
  plenum(2.562, 25.197, 3.363, 29.005, height + 0.178, height + 1.163);
  plenum(3.712, 25.508, 6.368, 26.384, height + 0.103, height + 1.397);
  plenum(3.724, 26.389, 4.605, 29.181, height + 0.103, height + 1.395);
  plenum(5.081, 26.708, 8.297, 27.577, height + 0.156, height + 0.906);
  B(3.282, 28.838, height, 6.121, 30.538, height + 1.595, coated);
  B(3.223, 28.807, height + 1.588, 6.184, 30.577, height + 1.678, flashing);
  B(6.642, 28.492, height, 8.701, 30.705, height + 1.295, steel);
  for (const y of [29.036, 30.075]) for (const x of [7.137, 8.201]) {
    line(x, y, height + 1.294, x, y, height + 1.316, 0.416, black, 14);
    line(x, y, height + 1.316, x, y, height + 1.359, 0.121, zinc, 8);
    for (let i = 0; i < 4; ++i) {
      const t = Math.PI * i / 2;
      line(x, y, height + 1.345, x + 0.396 * Math.cos(t), y + 0.396 * Math.sin(t),
        height + 1.344, 0.027, zinc, 4);
    }
  }
  vent(3.458, 39.941, height, 0.378, 0.186);
}

export function kwong() {
  group('Huron 407 / Thomas Wilson House, Kwong Centre');
  const f = westPorches.veranda;
  turn(f.x, f.y, 3, () => {
    westEntry();
    oriel();
    sideAndRoof();
    wayfinding();
  });
  group('Huron 407 / ARK clinic wing to bpNichol Lane');
  turn(f.x, f.y, 3, () => {
    clinicWalls();
    equipmentRoof();
  });
}
