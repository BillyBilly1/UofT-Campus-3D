// 138322, two different end fronts and one longer range around the lawn.
// TOBuilt 3691 shows five-light sashes to the SW, four to the NW,
// the oak doors in south-facing returns, and an arch at the head of the
// crescent path. The 2024 ortho gives the three ridges and cross-gables.
import {
  B,
  M,
  v,
  tri,
  quad,
  rod,
  pole,
  segment,
  place,
  reveal,
  shift,
  ash,
  metal,
  bronze,
  light,
  lamp,
} from './common.js';
import { quarryBand } from '../trail-stone.js';
import { Dice } from '../design.js';
import { objects, ObjectValue } from '../../../../simulation/campus/trail-grade.js';
import { landing } from '../victoria/landings.js';
import { block } from '../../../../engine/geometry/context.js';
const field = new M(0xb5a893, 0.0216),
  face = new M(0xc4b7a6, 0.0216),
  rough = new M(0x9d8d7d, 0.0216),
  ledge = new M(0xb8ad9c, 0.0216),
  pane = new M(0x4c5459, -6),
  lead = new M(0x3d3838, 0.375),
  copper = new M(0x64917f, 0.306),
  oak = new M(0x70402d, 0.211),
  slate = new M(0x53585b, 0.392);
function ashlar(f, a, b, z, h) {
  if (b - a < 0.005 || h - z < 0.005) return;
  f.panel(a, b, z, h, 0, field);
  const r = new Dice(Math.floor(3113 * f.o.x + a * 847 + z * 97));
  // Change coursing at window sills and keep a few rusticated blocks
  // standing proud. Do not cover the reveals with a continuous texture.
  const n = Math.ceil((h - z) / 0.441);
  for (let i = 0; i < n; i++) {
    const t = z + ((h - z) * i) / n;
    for (let x = a; x < b - 0.07; ) {
      const end = Math.min(b, x + r.sample(0.458, 1.155));
      const y = r.sample();
      if (y < 0.343)
        f.panel(
          x + 0.009,
          end - 0.008,
          t + 0.008,
          t + (h - z) / n - 0.008,
          0.011,
          y < 0.12 ? rough : y < 0.189 ? face : ledge,
        );
      x = end;
    }
  }
}
function casement(f, x, r, z, h, n, transom = 0.69) {
  const a = x - r,
    b = x + r,
    w = (2 * r) / n;
  reveal(f, a, b, z, h, { glass: pane, frame: lead, plane: -0.213, depth: 1.851, sill: false, divisions: n, transom });
  for (let j = 0; j <= n; j++) {
    const t = a + w * j,
      l = j === 0 || j === n ? 0.092 : 0.063;
    f.ledge(t - l, t + l, z - 0.076, h + 0.066, -0.212, 0.038, face);
    if (j < n) {
      for (const d of [0.33, 0.67]) f.panel(t + w * d - 0.017, t + w * d + 0.014, z, h, -0.139, lead);
    }
  }
  for (const y of h - z > 1.794 ? [0.241, 0.451, 0.831] : [0.322, 0.804]) {
    const t = z + (h - z) * y;
    f.panel(a, b, t - 0.013, t + 0.016, -0.137, lead);
  }
  if (h - z > 1.817)
    f.ledge(a - 0.083, b + 0.082, z + (h - z) * transom - 0.05, z + (h - z) * transom + 0.055, -0.218, 0.046, face);
  f.ledge(a - 0.132, b + 0.132, z - 0.138, z, -0.222, 0.119, ledge);
  f.ledge(a - 0.109, b + 0.106, h, h + 0.134, -0.106, 0.031, face);
}
function row(f, a, b, z, h, lo, hi, lights) {
  let t = a;
  for (const [x, r, n] of lights) {
    ashlar(f, t, x - r, z, h);
    ashlar(f, x - r, x + r, z, lo);
    casement(f, x, r, lo, hi, n);
    ashlar(f, x - r, x + r, hi, h);
    t = x + r;
  }
  ashlar(f, t, b, z, h);
}
function wingPier(f, u) {
  for (const [z, h, r, d] of [
    [0.025, 3.666, 0.299, 0.528],
    [3.662, 7.301, 0.268, 0.32],
    [7.292, 10.621, 0.236, 0.209],
  ]) {
    f.ledge(u - r, u + r, z, h, -0.073, d, ledge);
    f.ledge(u - r - 0.041, u + r + 0.041, h - 0.143, h, -0.114, d + 0.036, face);
    quad(
      f.at(u + r + 0.044, h, d + 0.041),
      f.at(u - r - 0.044, h, d + 0.041),
      f.at(u - r - 0.044, h + 0.214, -0.016),
      f.at(u + r + 0.044, h + 0.214, -0.016),
      face,
    );
  }
}
function drain(f, x, h = 11.903) {
  rod(f.at(x, 0.212, 0.148), f.at(x, h, 0.148), 0.061, copper, 7);
  rod(f.at(x, 0.316, 0.154), f.at(x, 0.189, 0.39), 0.064, copper, 6);
  f.ledge(x - 0.102, x + 0.102, h - 0.322, h - 0.065, 0.054, 0.229, copper);
  for (let i = 1; i <= 4; i++) f.ledge(x - 0.087, x + 0.081, i * 2.344, i * 2.344 + 0.042, 0.08, 0.225, lead);
}
function pitch(f, x, w, z, h, d, m, slots = 0) {
  const a = x - w / 2,
    b = x + w / 2;
  const apex = f.at(x, h, 0.097),
    ridge = f.at(x, h, -d);
  f.wedge(a, b, z, h, 0, m);
  tri(f.at(a, z, -d), f.at(b, z, -d), ridge, m);
  for (const k of [a, b]) {
    const end = f.at(k, z, 0.089),
      back = f.at(k, z, -d);
    const roof = k === a ? [end, apex, ridge, back] : [apex, end, back, ridge];
    quad(...roof, slate);
    quad(
      ...roof
        .slice()
        .reverse()
        .map((p) => p.add(v(0, 0, 0.052))),
      slate,
    );
    rod(end, apex, w > 5 ? 0.105 : 0.063, m, 6);
    rod(end, back, 0.075, copper, 6);
  }
  rod(apex, ridge, 0.073, copper, 6);
  for (let i = 0; i < slots; i++) {
    const u = x + (i - (slots - 1) / 2) * 0.383,
      t = z + (h - z) * 0.374 + (slots > 1 && i === 1 ? 0.348 : 0);
    f.panel(u - 0.073, u + 0.073, z + 0.747, t, 0.024, lead);
    const a = f.at(u - 0.073, t, 0.026),
      b = f.at(u + 0.073, t, 0.025);
    tri(b, a, f.at(u, t + 0.122, 0.028), lead);
  }
}
function dormer(f, x, wide) {
  const r = wide ? 1.514 : 1.149,
    z = 11.634,
    h = 13.597;
  const g = shift(f, wide ? 0.149 : -0.154, x - r, x + r);
  row(g, 0, 2 * r, z, h, 11.973, 13.322, [[r, 0.814, 2]]);
  for (const a of [0, 2 * r]) {
    const p = [g.at(a, z), g.at(a, h), g.at(a, h, -2.755), g.at(a, z, -2.755)];
    quad(...(a === 0 ? p.slice().reverse() : p), wide ? field : slate);
    rod(g.at(a, z, 0.061), g.at(a, h, 0.067), 0.041, copper, 5);
  }
  if (!wide)
    for (let j = 0; j < 7; j++) {
      const t = z + 0.231 * j;
      for (const a of [0, r + 0.961]) g.panel(a, a + 0.188, t, t + 0.025, 0.016, slate);
    }
  pitch(g, r, 2 * r + 0.073, h - 0.012, h + (wide ? 1.627 : 1.09), 3.739, wide ? face : slate);
}
function gateway(f, x, z, h, middle = false, side = false) {
  const r = middle ? 1.393 : 1.022,
    t = middle ? 2.887 : 3.043,
    rise = middle ? 1.613 : 1.122;
  const floor = middle ? 0.182 : side ? 0.639 : 0.591;
  const back = middle ? 2.74 : 0.276;
  ashlar(f, x - r, x + r, z, floor);
  const node = (i, d = 0) => {
    const u = Math.cos((i * Math.PI) / 18);
    return f.at(x + u * r, t + rise * Math.sqrt(1 - Math.abs(u)) * (1 + 0.233 * Math.abs(u)), d);
  };
  for (let i = 0; i < 18; i++) {
    const a = node(i),
      b = node(i + 1),
      p = node(i, -back),
      q = node(i + 1, -back);
    quad(a, b, v(b.x, b.y, h), v(a.x, a.y, h), field);
    quad(b, a, p, q, ledge);
    tri(f.at(x, t, -back), q, p, oak);
  }
  for (const s of [-1, 1]) {
    const a = x + s * r;
    const pts = [f.at(a, floor), f.at(a, t), f.at(a, t, -back), f.at(a, floor, -back)];
    quad(...(s > 0 ? pts.slice().reverse() : pts), ledge);
    for (let j = 0; j < 2; j++) {
      const u = x + s * (r + 0.064 + 0.173 * j);
      f.ledge(u - 0.074, u + 0.071, floor, t, -0.179, 0.218 - 0.105 * j, face);
      f.ledge(u - 0.106, u + 0.101, t - 0.094, t + 0.038, -0.165, 0.24 - 0.096 * j, ledge);
    }
    f.ledge(a + 0.168 * s, a + 0.852 * s, z, 0.521, -0.111, 0.124, ash);
    if (!middle) {
      const u = x + s * (r + 0.672);
      f.ledge(u - 0.123, u + 0.123, 2.213, 2.68, 0.089, 0.372, metal);
      f.ledge(u - 0.103, u + 0.098, 2.272, 2.582, 0.236, 0.407, lamp);
      rod(f.at(u, 2.662, 0.262), f.at(u, 2.844, 0.262), 0.202, lead, 5, 0.031);
      for (let j = 0; j < 7; j++)
        f.ledge(x + s * (j * 0.145 + 0.041), x + s * (j + 0.981) * 0.145, floor, t, -back - 0.021, -back + 0.013, oak);
      const y = x + s * 0.424;
      f.ledge(y - 0.102, y + 0.104, 2.316, 2.677, -back, -back + 0.047, bronze);
      f.panel(y - 0.086, y + 0.087, 2.332, 2.657, -back + 0.062, pane);
      rod(f.at(x + 0.096 * s, 1.631, -back + 0.121), f.at(x + 0.096 * s, 1.928, -back + 0.121), 0.021, bronze, 6);
    }
  }
  f.ledge(x - r, x + r, floor, t, -back - 0.113, -back - 0.027, middle ? lead : oak);
  f.ledge(x - 0.038, x + 0.039, floor, t, -back - 0.028, -back + 0.021, bronze);
  place(f.at(x, 0), f.u.scale(-1), () => {
    for (let j = 0; j < 2; j++)
      quarryBand(0, -0.21 + 0.107 * j, t, r + 0.156 * j, rise + 0.156 * j, 0.161, 0.244, j ? ledge : face, true, 18);
    if (middle) {
      B(-r, 0, 0.036, r, back, 0.187, ash);
      for (let j = 0; j < 3; j++) B(-r, 0.946 + j * 0.327, 0.029, r, back, 0.324 + 0.147 * j, ledge);
      B(-r, 2.503, 0.616, r, back, 3.064, oak);
      B(-0.032, 2.456, 0.644, 0.031, 2.592, 3.051, metal);
      for (const u of [-0.691, 0.691]) B(u - 0.418, 2.448, 1.348, u + 0.418, 2.586, 2.551, lead);
    }
  });
}
// The wing gables differ by one full window. The short attic windows
// flank three vertical vents. No line of dormers across either gable.
function wing(f, z, h) {
  const w = f.width,
    x = w * 0.5,
    n = w > 10 ? 5 : 4;
  const broad = [[x, n * 0.487, n]],
    pairs = [
      [x - 1.449, 0.784, 2],
      [x + 1.449, 0.784, 2],
    ];
  row(f, 0, w, z, 1.641, 0.382, 1.227, pairs);
  row(f, 0, w, 1.641, 5.691, 1.948, 4.732, broad);
  row(f, 0, w, 5.691, 9.343, 6.061, 8.924, broad);
  row(f, 0, w, 9.343, h, 9.828, 11.427, pairs);
  pitch(f, x, w + 0.061, h - 0.034, 17.373, 25.18, field, 3);
  for (const u of [1.061, w - 1.061]) wingPier(f, u);
}
// PIMS is three storeys over its narrower basement. The arched recess
// leads to the steps *inside* the doorway. The public path is level.
function court(f, z, h) {
  const w = f.width,
    x = w * 0.5;
  if (w < 2.25) {
    ashlar(f, 0, w, z, h);
    return;
  }
  if (w < 8) {
    ashlar(f, 0, x - 1.393, z, 4.933);
    ashlar(f, x + 1.393, w, z, 4.933);
    gateway(f, x, z, 4.933, true);
    row(f, 0, w, 4.933, 8.226, 5.268, 7.483, [[x, 1.746, 4]]);
    row(f, 0, w, 8.226, h, 8.604, 10.892, [[x, 1.742, 4]]);
    for (const u of [0.292, w - 0.292]) wingPier(f, u);
    pitch(f, x, w + 0.041, h - 0.017, 16.385, 7.124, field, 1);
    return;
  }
  const pts = [
    [x - 3.968, 1.211, 3],
    [x, 0.866, 2],
    [x + 3.968, 1.211, 3],
  ];
  row(f, 0, w, z, 1.463, 0.321, 1.079, pts);
  row(f, 0, w, 1.463, 4.863, 1.845, 4.225, pts);
  row(f, 0, w, 4.863, 8.103, 5.181, 7.562, pts);
  row(f, 0, w, 8.103, h, 8.539, 10.891, pts);
  f.ledge(0, w, h - 0.214, h + 0.041, -0.088, 0.212, copper);
  drain(f, w < 12 ? w - 0.194 : 0.232);
  for (const u of [x - 2.588, x + 2.571]) dormer(f, u, false);
}
function lancetEntrance(f, z, h) {
  const w = f.width,
    x = w * 0.5;
  ashlar(f, 0, x - 1.022, z, 5.029);
  gateway(f, x, z, 5.029);
  ashlar(f, x + 1.022, w, z, 5.029);
  row(f, 0, w, 5.029, h, 6.149, 8.379, [[x, 0.927, 2]]);
  drain(f, w - 0.136);
}
function innerRange(f, z, h) {
  const w = f.width,
    north = f.n.y < 0;
  const a = north ? 5.04 : w - 5.14,
    d = north ? 1 : -1;
  const lights = [
    [a, 1.427, 3],
    [a + 5.755 * d, 0.947, 2],
  ];
  if (!north) lights.reverse();
  if (!north) lights.unshift([3.371, 0.875, 2]);
  row(f, 0, w, z, 1.506, 0.338, 1.139, lights);
  row(f, 0, w, 1.506, 5.707, 1.922, 4.552, lights);
  row(f, 0, w, 5.707, 9.629, 6.098, 8.821, lights);
  row(f, 0, w, 9.629, h, 9.969, 11.395, [
    [a - 0.996, 0.739, 2],
    [a + 1.002, 0.741, 2],
  ]);
  pitch(f, a, 5.87, h - 0.019, 16.104, 5.512, field, 1);
  for (const p of [a - 3.033, a + 3.077]) drain(f, p);
  dormer(f, a + 5.745 * d, false);
  if (!north) dormer(f, 3.374, false);
}
function outerRange(f, z, h, pts) {
  const south = f.n.y < 0,
    w = f.width;
  const axis = south ? w - 3.708 : (pts[0] ?? w - 9.94);
  const elevated = south ? 6.454 : w - 6.723;
  const lights = (south ? [4.43, 9.831, 14.627, 19.795, 23.402] : [3.718, 8.311, 13.636, 24.648, 27.797]).map(
    (u, i) => [u, i === 1 ? 1.325 : 0.879, i === 1 ? 3 : 2],
  );
  const a = axis - 1.022,
    b = axis + 1.022;
  const lo = lights.filter(([u, r]) => u + r < a),
    hi = lights.filter(([u, r]) => u - r > b);
  row(f, 0, a, z, 1.452, 0.324, 1.067, lo);
  row(f, b, w, z, 1.452, 0.324, 1.067, hi);
  row(f, 0, a, 1.452, 5.467, 1.814, 4.538, lo);
  row(f, b, w, 1.452, 5.467, 1.814, 4.538, hi);
  gateway(f, axis, z, 5.467, false, south);
  row(f, 0, w, 5.467, 9.446, 5.994, 8.683, [...lo, [axis, 0.828, 2], ...hi]);
  row(f, 0, w, 9.446, h, 9.756, 11.539, [
    [elevated - 1.066, 0.741, 2],
    [elevated + 1.069, 0.741, 2],
  ]);
  pitch(f, elevated, 6.239, h - 0.031, 16.929, 6.714, field, 1);
  for (const x of south ? [14.582, 19.478, 23.694] : [6.221, 11.179, 15.388])
    dormer(f, x, x === (south ? 19.478 : 11.179));
  f.ledge(south ? elevated + 3.131 : 0, south ? w : elevated - 3.134, h - 0.128, h + 0.097, -0.061, 0.17, copper);
  for (const x of [0.179, w - 0.18]) drain(f, x);
}
function east(f, z, h) {
  const positions = [
    2.539, 6.563, 10.374, 14.614, 19.029, 22.733, 26.601, 30.662, 34.897, 39.485, 43.311, 47.217, 51.334,
  ];
  const openings = positions.map((x, i) => [x, [3, 6, 9].includes(i) ? 1.217 : 0.856, [3, 6, 9].includes(i) ? 3 : 2]);
  row(f, 0, f.width, z, 1.483, 0.317, 1.134, openings);
  row(f, 0, f.width, 1.483, 4.814, 1.911, 4.233, openings);
  row(f, 0, f.width, 4.814, 8.138, 5.283, 7.569, openings);
  row(f, 0, f.width, 8.138, h, 8.62, 10.914, openings);
  for (const x of [5.44, 48.163]) pitch(f, x, 8.763, h - 0.021, 17.302, 5.71, field, 1);
  for (const x of [12.807, 16.588, 20.337, 24.513, 29.516, 33.166, 37.151, 41.241]) dormer(f, x, false);
  for (const x of [0.212, 10.164, 26.663, 43.271, 53.319]) drain(f, x);
  f.ledge(9.813, 43.783, h - 0.109, h + 0.086, -0.119, 0.161, copper);
}
export function teefy(f, z, h, pts) {
  if (f.n.x < -0.92) {
    if (f.o.x < 1076) return wing(f, z, h);
    return court(f, z, h);
  }
  if (f.n.x > 0.92) return east(f, z, h);
  if (f.width < 2.56) return ashlar(f, 0, f.width, z, h);
  if (f.width < 5) return lancetEntrance(f, z, h);
  if (f.width < 21) return innerRange(f, z, h);
  outerRange(f, z, h, pts);
}
function westRail() {
  const f = segment([1070.713, 186.207], [1069.694, 241.788]);
  // The gate piers stand taller than the run of intermediate posts.
  // Keep the two ends of the existing public crescent walk open.
  for (const [lo, hi, spans] of [
    [0, 10.368, 2],
    [14.122, 25.039, 2],
    [28.604, 39.098, 2],
    [43.023, 55.51, 2],
  ]) {
    f.ledge(lo, hi, -0.104, 0.201, -0.168, 0.142, rough);
    for (let i = 0; i <= spans; i++) {
      const x = lo + ((hi - lo) * i) / spans;
      const door = (i === 0 && lo > 0) || (i === spans && hi < 55.51),
        t = door ? 2.394 : 2.007;
      f.ledge(x - 0.263, x + 0.263, 0.139, t, -0.298, 0.26, field);
      for (const z of [0.233, t - 0.47, t - 0.174]) f.ledge(x - 0.292, x + 0.292, z, z + 0.117, -0.334, 0.311, face);
      f.ledge(x - 0.336, x + 0.336, t - 0.119, t + 0.055, -0.369, 0.332, ledge);
      const p = f.at(x, t);
      pole(p.x, p.y, t + 0.029, t + 0.128, 0.319, light, 8);
    }
    for (const z of [0.322, 1.236, 1.427]) f.ledge(lo, hi, z, z + 0.039, -0.048, 0.041, lead);
    const n = Math.round((hi - lo) / 0.207);
    for (let j = 1; j < n; j++) {
      const x = lo + ((hi - lo) * j) / n,
        p = f.at(x, 1.392);
      f.ledge(x - 0.014, x + 0.014, 0.163, 1.542, -0.015, 0.016, lead);
      if (j % 2 === 1) rod(p.add(v(0, 0, 0.073)), p.add(v(0, 0, 0.267)), 0.045, lead, 4, 0.008);
    }
    const a = f.at(lo, 0),
      b = f.at(hi, 0);
    block(a.x - 0.049, a.y, b.x + 0.048, b.y);
  }
}
export function teefyRoof() {
  // End the transept roofs at the long ridge instead of putting hip
  // ends through the west gables. The little copper light is visible
  // over the south range in the winter photograph.
  const f = segment([1094.105, 241.18], [1103.78, 241.35]);
  pitch(f, 4.841, 10.031, 11.874, 17.349, 53.671, field);
  const g = segment([1104.72, 187.88], [1094.248, 187.692]);
  g.wedge(0, g.width, 11.819, 17.331, 0.017, field);
  const x = 1099.213,
    y = 213.93;
  pole(x, y, 16.473, 17.748, 1.064, copper, 8);
  pole(x, y, 17.61, 19.184, 0.838, lead, 8);
  for (let j = 0; j < 8; j++) {
    const u = (Math.PI * j) / 4;
    pole(x + 0.831 * Math.cos(u), y + 0.831 * Math.sin(u), 17.636, 19.211, 0.078, copper, 6);
  }
  pole(x, y, 19.144, 19.291, 1.016, copper, 8);
  rod(v(x, y, 19.255), v(x, y, 22.961), 1.079, copper, 8, 0.046);
  pole(x, y, 22.903, 23.393, 0.037, bronze, 7);
  westRail();
  landing('teefyNorth', true);
  landing('teefySouth', true);
  B(1074.672, 226.884, 0.084, 1078.028, 231.891, 0.159, ash);
  B(1070.632, 185.183, 0.108, 1079.463, 186.956, 0.166, ash);
  B(1090.002, 212.213, 0.099, 1093.332, 214.889, 0.183, ash);
  for (const p of objects) {
    if (p.tag === 7 && Math.hypot(p.x - 1091.336, p.y - 214.186) < 0.147) {
      p.y = 218.52;
      p.x = 1092.802;
    }
    if (p.tag === 1 && Math.hypot(p.x - 1085.864, p.y - 217.66) < 0.21) {
      p.y = 221.861;
      p.x = 1087.321;
    }
  }
  for (const [x, y, r] of [
    [1091.093, 209.455, 0.937],
    [1091.856, 207.743, 0.926],
    [1092.636, 217.587, 0.821],
    [1092.588, 219.117, 0.987],
    [1078.422, 229.541, 0.874],
    [1074.412, 230.164, 0.711],
    [1081.482, 228.921, 0.627],
    [1083.742, 228.724, 0.838],
    [1086.017, 228.726, 0.881],
    [1089.284, 228.714, 0.62],
    [1087.131, 199.291, 0.822],
    [1090.862, 199.814, 0.827],
  ])
    objects.push(new ObjectValue(6, x, y, 0.098, 0, r, r * 1.428));
}
