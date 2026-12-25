// Nona Macdonald Visitors Centre. Looking west in #186 at 474 seconds and
// #200 at 1046/1049: angled stone arch, steel-framed entrance, actuator
// posts, grey forecourt and three lines over the door. The interior is
// a walkable interpretation only; there is no indoor survey in the clips.
import { M, group, scene } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { Z, X, Y } from '../../../simulation/campus/coordinates.js';
import {
  visitorsCentre as origin,
  visitorsRight as axis,
  visitorsLeaf as hinge,
  visitorsDepth as depth,
} from '../../../simulation/campus/college-entry.js';
import { firstVisitors } from '../../../simulation/campus/traffic.js';
import { B, quad, pole, rod, face } from '../core/geometry.js';
import { place, Dice, emitter } from './design.js';
import { inscription } from '../../chinatown/buildings/dundas-inscriptions.js';
const pale = new M(0xcbbeac, 0.0212),
  soft = new M(0xad9f86, 0.0212),
  ash = new M(0x817a72, 0.0212);
const zinc = new M(0x535858, 0.392),
  iron = new M(0x242729, 0.325),
  polished = new M(0x999893, 0.465);
const glass = new M(0x79949d, -8.37),
  bright = new M(0xfff6d6, 1.43),
  clear = new M(0x8e9996, -6.046);
const white = new M(0xd7d8ce, 0.366),
  ink = new M(0x1c2d4c, 0.202),
  honey = new M(0x936542, 0.0218);
const stone = new M(0x8c8175, 0.0216),
  sides = [-1, 1];

function portal() {
  const saved = scene.joint;
  for (const s of sides) {
    scene.joint = firstVisitors + +(s > 0);
    const M0 = (l, r, a, b, mat) => B(l * s, depth - 0.042, a, r * s, depth + 0.042, b, mat);
    M0(0.012, hinge - 0.011, 0.201, 0.418, iron);
    M0(0.011, 0.089, 0.396, 2.343, zinc);
    M0(hinge - 0.079, hinge - 0.012, 0.394, 2.343, iron);
    M0(0.01, hinge - 0.011, 1.024, 1.152, iron);
    M0(0.01, hinge - 0.011, 2.278, 2.35, zinc);
    face(
      new V(Math.min(0.033 * s, (hinge - 0.027) * s), depth + 0.003, 0.362),
      X.scale(hinge - 0.06),
      Z.scale(1.94),
      glass,
    );
    for (const h of [0.461, 1.115, 2.159]) {
      pole(s * hinge, depth + 0.043, h, h + 0.104, 0.024, zinc, 8);
      B((hinge - 0.105) * s, depth - 0.053, h + 0.025, (hinge - 0.013) * s, depth + 0.016, h + 0.071, polished);
    }
    for (const t of sides) {
      const y = depth + 0.125 * t;
      for (const h of [0.881, 1.371]) rod(new V(0.149 * s, depth, h), new V(0.149 * s, y, h), 0.018, polished, 7);
      pole(0.149 * s, y, 0.832, 1.423, 0.021, polished, 8);
    }
    for (let k = 0; k < 8; k++) {
      const x = s * (0.131 + k * 0.093);
      B(x, depth - 0.004, 1.422, x + 0.039 * s, depth + 0.009, 1.456, white);
    }
  }
  scene.joint = saved;
  // Fixed sidelights, framed transom and painted top rails.
  for (const s of sides) {
    B(0.946 * s, -0.006, 0.183, 2.195 * s, 0.334, 0.416, pale);
    B(0.966 * s, -0.028, 0.413, 2.181 * s, 0.291, 0.488, soft);
    for (const x of [0.982, 1.549, 2.104])
      B(
        (x - 0.034) * s,
        0.096,
        0.403,
        (x + 0.034) * s,
        0.225,
        2.736 + Math.sqrt(1 - (x / 2.137) ** 2) * (1.148 - 0.105 * x),
        iron,
      );
    for (let i = 0; i < 6; i++) {
      const z = 0.478 + i * 0.433;
      B(0.971 * s, 0.102, z, 2.116 * s, 0.212, z + 0.032, iron);
    }
    for (let j = 0; j < 2; j++) {
      const x = 0.994 + 0.567 * j;
      face(new V(s > 0 ? x : -x - 0.567, 0.159, 0.473), X.scale(0.567), Z.scale(2.262), clear);
    }
  }
  B(-1.031, 0.087, 2.348, 1.031, 0.229, 2.419, iron);
  B(-1.021, 0.166, 2.426, 1.022, 0.239, 3.497, new M(0xffefce, 1.116));
  B(-1.021, 0.239, 2.418, 1.022, 0.253, 3.498, iron);
  B(-0.39, 0.253, 2.762, 0.39, 0.279, 3.122, new M(0x166f42, 1.053));
  place(new V(0, 0.279, 0), X.scale(-1), () => inscription('EXIT', -0.276, -0.016, 2.84, 0.556, 0.212, bright));
  inscription('NONA MACDONALD', -0.89, 0.147, 3.106, 1.78, 0.119, ink);
  inscription('VISITORS CENTRE', -0.882, 0.147, 2.85, 1.764, 0.126, ink);
  inscription('UNIVERSITY OF TORONTO', -0.709, 0.147, 2.604, 1.419, 0.083, ink);
  face(new V(-1.025, 0.122, 2.423), X.scale(2.05), Z.scale(1.056), glass);
  B(-1.08, 0.093, 3.397, 1.08, 0.227, 3.44, iron);
  B(-0.982, -0.085, 0.168, 0.983, 0.243, 0.196, polished);
}

function arch() {
  // Three concentric courses return to the reveal. Build every stone
  // with a real soffit and backing to avoid light leaks inside.
  const h = 2.736;
  function point(t, r, y) {
    const x = Math.cos(t) * (2.137 + r),
      z = h + Math.sin(t) * (1.148 + r * 0.83) - Math.abs(x) * 0.105 * Math.sin(t);
    return new V(x, y, z);
  }
  let d = new Dice(532183);
  for (let j = 0; j < 24; j++) {
    const a = (j * Math.PI) / 24,
      b = ((j + 1) * Math.PI) / 24;
    for (let layer = 0; layer < 3; layer++) {
      const lo = 0.141 * layer,
        hi = lo + 0.14,
        y = -0.085 - 0.147 * layer;
      const paint = new M(d.tint([0xb3aa99, 0xc9bdac, 0xbbb29a][layer], 0.04), 0.0212);
      quad(point(a, lo, y), point(a, hi, y), point(b, hi, y), point(b, lo, y), paint);
      quad(point(a, lo, y), point(b, lo, y), point(b, lo, 0.395), point(a, lo, 0.395), pale);
    }
    const p = point(a, 0.42, -0.184),
      q = point(b, 0.42, -0.184);
    quad(q, p, new V(p.x, p.y, 6.024), new V(q.x, q.y, 6.024), stone);
    quad(point(a, 0.42, 0.38), point(b, 0.42, 0.38), new V(q.x, 0.38, 6.024), new V(p.x, 0.38, 6.024), soft);
    quad(point(b, 0, 0.393), point(b, 0.424, 0.393), point(a, 0.424, 0.393), point(a, 0, 0.393), pale);
    const u = point(a, 0, 0.15),
      v = point(b, 0, 0.15);
    quad(new V(u.x, u.y, h - 0.01), u, v, new V(v.x, v.y, h - 0.01), clear);
    if (j > 0 && j % 3 === 0)
      rod(new V(u.x, 0.116, Math.abs(u.x) < 1.04 ? 3.43 : h - 0.074), point(a, 0, 0.116), 0.016, iron, 5);
  }
  for (const s of sides) {
    B(2.137 * s, -0.093, 0.148, 2.781 * s, 0.381, h, pale);
    B(2.281 * s, -0.232, 0.131, 2.732 * s, -0.073, h, soft);
    for (let j = 0; j < 5; j++) {
      B(
        2.421 * s,
        -0.387,
        0.151 + j * 0.521,
        2.717 * s,
        -0.223,
        0.667 + j * 0.521,
        new M(d.tint(0xc3b8a5, 0.064), 0.0212),
      );
    }
    B(2.553 * s, -0.117, 0.101, 6.169 * s, 0.395, 6.034, stone);
    B(2.587 * s, -0.214, 0.153, 6.169 * s, 0.248, 0.675, soft);
    for (let r = 0; r < 20; r++) {
      let x = 2.579;
      while (x < 6.12) {
        const next = Math.min(6.162, x + d.sample(0.451, 1.271));
        const front = -0.125 - d.sample(0, 0.074);
        B(
          x * s,
          front,
          0.691 + r * 0.263,
          (next - 0.013) * s,
          -0.102,
          0.941 + r * 0.263,
          new M(d.tint(d.pick([0x827d78, 0x716761, 0x817067, 0x837a70]), 0.068), 0.0212),
        );
        x = next;
      }
    }
    for (const x of [2.933, 5.912]) {
      B((x - 0.232) * s, -0.623, 0.056, (x + 0.242) * s, 0.053, 6.022, stone);
      for (const z of [0.684, 2.115, 3.623, 5.423])
        B((x - 0.276) * s, -0.708, z, (x + 0.276) * s, 0.085, z + 0.149, soft);
    }
    // High iron side windows in each stone wing.
    for (let l = 0; l < 2; l++) {
      const x = s * (4.074 + 0.857 * l);
      B(x - 0.382, -0.244, 1.062, x + 0.382, -0.194, 3.514, ink);
      face(new V(x - 0.346, -0.248, 1.083), X.scale(0.692), Z.scale(2.402), clear);
      for (let z = 1.09; z < 3.52; z += 0.4) B(x - 0.387, -0.274, z, x + 0.387, -0.223, z + 0.036, zinc);
      B(x - 0.022, -0.279, 1.097, x + 0.022, -0.237, 3.497, zinc);
      for (const u of sides) B(x + u * 0.372 - 0.041, -0.38, 1.018, x + u * 0.372 + 0.041, -0.209, 3.534, pale);
      for (const z of [0.962, 3.53]) B(x - 0.451, -0.451, z, x + 0.451, -0.193, z + 0.118, pale);
    }
    B(2.769 * s, -0.681, 2.711, 3.108 * s, -0.614, 3.019, iron);
    B(2.798 * s, -0.849, 2.798, 3.082 * s, -0.67, 3.078, zinc);
    B(2.827 * s, -0.831, 2.765, 3.059 * s, -0.701, 2.8, bright);
    emitter(new V(2.941 * s, -0.783, 2.731), 6.1, 15.9, 0xffe2b6, 5);
    const x = 1.624 * s;
    pole(x, -0.907, 0.118, 1.133, 0.109, polished, 10);
    pole(x, -0.907, 1.132, 1.18, 0.112, ash, 10);
    rod(new V(x, -0.978, 0.954), new V(x, -1.033, 0.954), 0.081, iron, 10);
    rod(new V(x, -1.026, 0.954), new V(x, -1.038, 0.954), 0.052, coldButton, 10);
  }
}
const coldButton = new M(0x3c6079, 0.293);

function reception() {
  const oak = new M(0x805032, 0.0218),
    wall = new M(0xc4b9a1, 0.0214),
    tile = new M(0xb9ad97, 0.0212);
  const d = new Dice(186474);
  B(-4.046, 0.061, 0.067, 4.043, 5.956, 0.184, ash);
  for (let i = 0; i < 13; i++)
    for (let j = 0; j < 10; j++) {
      const x = (i - 6.5) * 0.601,
        y = 0.137 + j * 0.57;
      face(new V(x, y, 0.188), X.scale(0.597), Y.scale(0.566), new M(d.tint(tile.col, 0.056), 0.0212));
    }
  B(-4.084, 5.747, 0.107, 4.084, 5.937, 4.597, wall);
  B(-4.116, 0.29, 4.394, 4.117, 5.887, 4.616, wall);
  B(-4.013, 0.13, 4.033, 4.015, 0.483, 4.51, soft);
  B(-2.268, 5.647, 1.012, 2.261, 5.739, 3.039, ink);
  inscription('UNIVERSITY OF TORONTO', -1.794, 5.628, 2.346, 3.619, 0.188, white);
  inscription('CAMPUS TOURS', -1.055, 5.626, 1.871, 2.11, 0.166, pale);
  B(-2.038, 3.995, 0.173, 1.796, 4.597, 1.093, oak);
  B(-2.077, 3.891, 1.074, 1.837, 4.672, 1.154, pale);
  for (let j = 0; j < 32; j++) {
    let x = -2.021 + j * 0.119;
    B(x, 3.974, 0.227, x + 0.033, 4.012, 1.034, honey);
  }
  for (let j = 0; j < 2; j++) {
    let x = -1.41 + j * 2.609;
    B(x - 0.25, 4.244, 1.288, x + 0.249, 4.296, 1.633, iron);
    B(x - 0.028, 4.193, 1.147, x + 0.038, 4.257, 1.369, zinc);
    B(x - 0.153, 4.122, 1.153, x + 0.164, 4.362, 1.169, zinc);
    B(x - 0.24, 4.297, 1.303, x + 0.238, 4.303, 1.621, coldButton);
    for (let i = 0; i < 8; i++) {
      let w = x - 0.371;
      B(w, 3.967, 1.155 + i * 0.006, w + 0.143, 4.193, 1.16 + i * 0.006, i % 2 ? white : ink);
    }
  }
  B(-0.914, 0.503, 0.187, 0.917, 1.837, 0.199, coalMat);
  for (let j = 0; j < 26; j++) B(-0.912, 0.534 + j * 0.049, 0.197, 0.916, 0.541 + j * 0.049, 0.201, zinc);
  for (const s of sides) {
    const x = 3.838 * s;
    B(x - 0.068, 0.303, 0.141, x + 0.069, 5.81, 4.475, wall);
    for (const z of [0.236, 0.878, 3.368]) B(x - 0.115, 0.411, z, x + 0.116, 5.754, z + 0.108, oak);
    for (let k = 0; k < 3; k++) {
      const y = 1.26 + k * 1.394;
      B(x - 0.135, y - 0.483, 1.337, x + 0.136, y + 0.484, 2.742, oak);
      B(x - 0.147, y - 0.436, 1.393, x + 0.147, y + 0.439, 2.692, white);
      B(x - 0.151, y - 0.371, 1.643, x + 0.152, y + 0.375, 2.595, [coldButton, ink, soft][k]);
      for (let j = 0; j < 3; j++)
        B(x - 0.151, y - 0.318, 1.432 + j * 0.041, x + 0.152, y + 0.337, 1.445 + j * 0.041, iron);
    }
    for (let j = 0; j < 6; j++) {
      const q = s * (3.177 + j * 0.087);
      B(q - 0.036, 1.204, 0.594, q + 0.033, 3.785, 0.662, honey);
    }
    for (const y of [1.493, 3.47]) B(3.28 * s, y, 0.183, 3.538 * s, y + 0.113, 0.594, zinc);
    for (const y of [1.647, 4.193]) {
      const x = s * 1.921;
      B(x - 0.106, y - 0.631, 4.309, x + 0.106, y + 0.636, 4.437, zinc);
      B(x - 0.081, y - 0.597, 4.286, x + 0.081, y + 0.606, 4.313, bright);
      emitter(new V(x, y, 4.243), 6.45, 19.75, 0xffefd7, 3);
    }
  }
}
const coalMat = new M(0x42454a, 0.346);
export function visitorsCentre() {
  group('Nona Macdonald Visitors Centre / accessible forecourt, arch and glass doors');
  place(origin, axis, () => {
    const stone = new M(0x7f8188, 0.0222),
      trim = new M(0x9c988e, 0.0214);
    B(-5.054, -4.931, 0.076, 3.642, 0.116, 0.177, stone);
    for (let i = 0; i < 13; i++) {
      const x = -5.071 + i * 0.673;
      B(x, -1.047, 0.174, x + 0.669, 0.254, 0.184, trim);
    }
    for (const q of [-4.951, 3.464]) B(q, -4.967, 0.087, q + 0.162, -0.03, 0.193, trim);
    arch();
    portal();
    reception();
  });
}
