// 27 King's College Circle. The paired Ionic pilasters, curved hood,
// double return and unequal wings are visible in the U of T and Varsity
// photographs listed in docs/circle-west.md. Do not mirror the two wings.
import { V } from '../../../engine/geometry/math.js';
import { M, group } from '../../../engine/geometry/context.js';
import { Y, Z } from '../../../simulation/campus/coordinates.js';
import { simcoe, landing } from '../../../simulation/campus/circle-west.js';
import { B, face, quad, pole, rod } from '../core/geometry.js';
import { cityscapeRoof } from './context.js';
import { emitter, Dice } from './design.js';
import { inscription } from '../../chinatown/buildings/dundas-inscriptions.js';
import {
  address,
  along,
  arch,
  ash,
  brass,
  buff,
  cream,
  frontOf,
  hedge,
  iron,
  lantern,
  lead,
  light,
  pale,
  panel,
  pane,
  room,
  sash,
  sides,
  skin,
  steps,
  stroke,
  surround,
} from './circle-west-masonry.js';

const brick = new M(0xbfa77e, 0.0215),
  stone = new M(0xcdb997, 0.0212);
const dressed = new M(0xb69d7a, 0.0212),
  shadow = new M(0x806f58, 0.0212);
const blue = new M(0x122f59, 0.212),
  lacquer = new M(0x203038, 0.0219);
const roof = new M(0x585651, 0.214),
  creamTrim = new M(0xe2d5b8, 0.0212);
const height = 12.79;
const head = landing(simcoe);
const half = Math.hypot(7.64, 8.39) / 2;

function scroll(x, y, z, s) {
  rod(new V(x, y + 0.032, z), new V(x, y - 0.031, z), 0.183, shadow, 14);
  const point = (i) => {
    const a = (i * Math.PI) / 6,
      r = 0.184 - 0.00655 * i;
    return [x + s * r * Math.sin(a), z + r * Math.cos(a)];
  };
  for (let i = 0; i < 23; i++) {
    const a = point(i),
      b = point(i + 1);
    stroke(a[0], y - 0.071, a[1], b[0], b[1], 0.041, creamTrim, 0.042);
  }
  rod(new V(x, y - 0.069, z), new V(x, y - 0.088, z), 0.037, stone, 8);
}
function pilaster(x) {
  const d = new Dice(10337 + Math.round(x * 86));
  B(x - 0.62, -0.448, 0.087, x + 0.62, 0.287, 0.835, ash);
  for (let i = 0; i < 16; i++) {
    const z = 1.23 + i * 0.551;
    B(x - 0.508, -0.358, z, x + 0.508, 0.102, z + 0.548, new M(d.tint(0xc5ae8d, 0.075), 0.0212));
  }
  for (const [z, w, h, y, m] of [
    [0.83, 0.619, 0.14, -0.459, shadow],
    [0.961, 0.603, 0.13, -0.453, pale],
    [1.083, 0.557, 0.091, -0.413, ash],
    [1.166, 0.577, 0.095, -0.423, stone],
    [9.962, 0.525, 0.109, -0.378, buff],
    [10.061, 0.563, 0.061, -0.443, pale],
    [10.127, 0.637, 0.218, -0.408, dressed],
    [10.347, 0.682, 0.086, -0.454, creamTrim],
    [10.426, 0.702, 0.075, -0.483, ash],
    [10.49, 0.734, 0.166, -0.498, pale],
  ])
    B(x - w, y, z, x + w, 0.128, z + h, m);
  for (const sign of sides) scroll(x + 0.535 * sign, -0.505, 10.226, sign);
  for (let i = -3; i <= 3; i++) {
    const p = x + 0.088 * i;
    stroke(p - 0.04, -0.449, 10.307, p, 10.163, 0.043, pale, 0.05);
    stroke(p + 0.04, -0.449, 10.307, p, 10.163, 0.043, pale, 0.05);
  }
}

function threshold() {
  const a = light(0, 2.49, head, 4.052, 1.188);
  surround(a, 0.289, stone, -0.19, 0.457, false);
  arch(0, -0.332, a.z, a.r + 0.14, 1.326, 0.147, 0.306, buff, false, 20);
  arch(0, -0.378, a.z, a.r + 0.275, 1.447, 0.051, 0.264, pale, false, 20);
  for (const sign of sides) {
    B(sign * 1.197, -0.245, head, sign * 1.265, 0.221, a.z, cream);
    B(sign * 0.018, -0.119, head, sign * 1.19, 0.089, a.z, lacquer);
  }
  B(-0.035, -0.111, head, 0.035, 0.18, a.z, iron);
  function field(x, z, h) {
    B(x - 0.489, -0.151, z, x + 0.489, -0.117, z + h, iron);
    B(x - 0.423, -0.17, z + 0.076, x + 0.423, -0.149, z + h - 0.076, lacquer);
    for (const side of sides)
      B(x + 0.44 * side - 0.023, -0.199, z + 0.038, x + 0.44 * side + 0.023, -0.164, z + h - 0.041, lead);
    for (const q of [z + 0.034, z + h - 0.058]) B(x - 0.471, -0.191, q, x + 0.471, -0.148, q + 0.031, lead);
  }
  for (const s of sides) {
    const x = s * 0.598;
    field(x, head + 0.177, 0.885);
    field(x, head + 1.246, 0.996);
    field(x, head + 2.364, 0.416);
    rod(new V(x, -0.181, head + 1.783), new V(x, -0.232, head + 1.783), 0.129, iron, 9);
    const at = (i) =>
      new V(x + 0.094 * Math.cos((i * Math.PI) / 5), -0.27, head + 1.722 + 0.113 * Math.sin((i * Math.PI) / 5));
    for (let i = 0; i < 10; i++) rod(at(i), at(i + 1), 0.018, lead, 4);
    for (const q of [1.98, 2.14]) rod(new V(0.079 * s, -0.118, q), new V(0.079 * s, -0.224, q), 0.046, brass, 7);
  }
  B(-1.251, -0.279, 3.979, 1.251, 0.125, 4.071, cream);
  const fan = light(0, 2.39, 4.052, 4.059, 1.146);
  pane(fan, 0.084);
  room(fan, 280, 0.095, 2.009, 'lobby');
  arch(0, -0.216, a.z, 1.143, 1.102, 0.064, 0.326, cream, false, 16);
  arch(0, -0.168, a.z, 0.241, 0.202, 0.031, 0.041, cream, false, 10);
  for (let i = 1; i < 8; i++) {
    const point = (t) => [Math.cos((t * Math.PI) / 8), Math.sin((t * Math.PI) / 8)];
    const [u, v] = point(i);
    stroke(u * 0.249, -0.16, a.z + v * 0.209, u * 1.138, a.z + v * 1.116, 0.027, cream, 0.031);
    const [b, c] = point(i - 0.95);
    stroke(b * 1.14, -0.158, a.z + c * 1.115, (b + u) * 0.458, a.z + (c + v) * 0.446, 0.022, cream);
    stroke((b + u) * 0.458, -0.158, a.z + (c + v) * 0.446, u * 1.14, a.z + v * 1.115, 0.022, cream);
  }
  for (const s of sides) {
    const x = s * 1.77,
      y = -0.641;
    B(x - 0.356, -1.02, head - 0.026, x + 0.356, 0.128, head + 0.236, buff);
    pole(x, y, head + 0.227, head + 0.293, 0.363, pale, 16);
    pole(x, y, head + 0.291, head + 0.377, 0.306, dressed, 16);
    rod(new V(x, y, head + 0.368), new V(x, y, 4.817), 0.271, stone, 20, 0.225);
    pole(x, y, 4.801, 4.871, 0.265, pale, 16);
    rod(new V(x, y, 4.864), new V(x, y, 5.203), 0.252, dressed, 12, 0.385);
    for (let j = 0; j < 12; j++) {
      const p = new V(Math.cos((j * Math.PI) / 6), Math.sin((j * Math.PI) / 6));
      rod(new V(x, y, 4.902).add(p.scale(0.215)), new V(x, y, 5.135).add(p.scale(0.412)), 0.048, pale, 5, 0.078);
    }
    B(x - 0.402, -1.034, 5.194, x + 0.402, -0.161, 5.352, buff);
    B(x - 0.316, -0.93, 5.341, x + 0.316, -0.202, 5.773, stone);
    for (const z of [5.379, 5.664, 5.763]) B(x - 0.355, -1.037, z, x + 0.355, -0.101, z + 0.067, pale);
    B(x - 0.453, -1.151, 5.854, x + 0.453, 0.049, 6.04, buff);
  }
  B(-2.292, -0.409, 5.633, 2.292, 0.073, 5.792, stone);
  for (let i = -9; i <= 9; i++) B(i * 0.205 - 0.047, -0.666, 5.553, i * 0.205 + 0.047, -0.391, 5.689, pale);
  arch(0, -1.139, 5.925, 1.986, 0.972, 0.189, 1.23, buff, false, 28, stone);
  arch(0, -1.202, 5.925, 2.121, 1.105, 0.082, 1.262, pale, false, 28);
  arch(0, -1.215, 5.925, 2.197, 1.186, 0.062, 1.288, lead, false, 28);
  const hood = light(0, 3.992, 5.729, 5.932, 1.019);
  pane(hood, -0.137, stone);
  rod(new V(0, -0.143, 6.168), new V(0, -0.212, 6.168), 0.283, buff, 14);
  for (let i = 1; i < 18; i++) {
    const t = (Math.PI * i) / 18;
    const x = 1.958 * Math.cos(t),
      z = 5.919 + 0.956 * Math.sin(t);
    B(x - 0.053, -1.104, z - 0.082, x + 0.053, -0.945, z + 0.061, pale);
  }
  emitter(new V(0, -0.956, 5.48), 7.4, 27, 0xffdfb3, 5);
}

function crest() {
  // Relief is a simplified crest model. The stepped shield and wreath
  // stand at different depths against the triangular tympanum.
  const h = 13.742;
  for (let i = -4; i <= 4; i++) {
    const x = i * 0.084;
    B(x - 0.043, -0.636, h - 0.463 + Math.abs(i) * 0.053, x + 0.043, -0.346, h + 0.287, stone);
  }
  for (const s of sides) {
    for (let i = 0; i < 11; i++) {
      const t = i * 0.217 - 0.94;
      const p = new V(s * (0.073 + 0.597 * Math.cos(t)), -0.579, h + 0.498 * Math.sin(t));
      rod(p, p.add(new V(s * 0.186, -0.091, 0.087)), 0.065, dressed, 5, 0.032);
    }
    stroke(0, -0.642, h - 0.314, 0.407 * s, h - 0.128, 0.068, pale, 0.084);
    stroke(0.064 * s, -0.651, h + 0.144, 0.25 * s, h + 0.004, 0.056, shadow, 0.044);
    stroke(0.137 * s, -0.661, h + 0.013, 0.317 * s, h - 0.111, 0.058, shadow, 0.046);
    stroke(0.48 * s, -0.605, h - 0.311, 1.009 * s, h - 0.492, 0.103, pale, 0.145);
  }
  B(-0.341, -0.64, h + 0.382, 0.341, -0.421, h + 0.477, buff);
  for (let i = -2; i <= 2; i++) pole(i * 0.145, -0.587, h + 0.45, h + 0.552 + Math.abs(i) * 0.017, 0.046, pale, 7);
}

function pediment() {
  const peak = 15.124,
    z = 12.948;
  for (const [lo, hi, d, w, m] of [
    [10.596, 10.791, -0.338, half, stone],
    [10.773, 10.897, -0.433, half + 0.057, buff],
    [11.856, 12.054, -0.313, half + 0.036, pale],
    [12.043, 12.162, -0.441, half + 0.133, shadow],
    [12.163, 12.413, -0.504, half + 0.229, buff],
    [12.407, 12.508, -0.671, half + 0.284, stone],
    [12.501, 12.69, -0.735, half + 0.335, pale],
    [12.687, z, -0.675, half + 0.299, buff],
  ]) {
    if (lo < 11) for (const s of sides) B(1.197 * s, d, lo, w * s, 0.103, hi, m);
    else B(-w, d, lo, w, 0.493, hi, m);
  }
  for (const s of sides) {
    B(2.759 * s, -0.433, 10.729, half * s, 0.051, 12.111, stone);
    for (const x of [3.411, 4.927]) {
      rod(new V(x * s, -0.432, 11.43), new V(x * s, -0.473, 11.43), 0.334, dressed, 22);
      rod(new V(x * s, -0.472, 11.43), new V(x * s, -0.49, 11.43), 0.295, stone, 22);
    }
  }
  for (let i = -25; i <= 25; i++) B(i * 0.225 - 0.064, -0.639, 12.13, i * 0.225 + 0.064, -0.431, 12.376, pale);
  const left = new V(-half - 0.254, -0.327, z - 0.091),
    right = new V(half + 0.254, -0.327, z - 0.091),
    tip = new V(0, -0.327, peak - 0.101);
  quad(left, right, tip, tip, stone);
  for (const s of sides) {
    const x = s * (half + 0.351);
    for (const [dz, y, w, m] of [
      [-0.31, -0.579, 0.149, dressed],
      [-0.174, -0.632, 0.179, pale],
      [-0.046, -0.761, 0.116, buff],
      [0.068, -0.779, 0.151, creamTrim],
      [0.174, -0.804, 0.073, lead],
    ])
      stroke(x, y, z + dz, 0, peak + dz, w, m, 0.559);
    for (let i = s === 1 ? 1 : 0; i < 21; i++) {
      const t = i / 21;
      B(
        x * t - 0.069,
        -0.569,
        peak - 0.457 - t * (peak - z),
        x * t + 0.069,
        -0.297,
        peak - 0.296 - t * (peak - z),
        buff,
      );
    }
    const a = new V(x, -0.305, z + 0.06),
      b = new V(0, -0.305, peak + 0.073);
    const back = Y.scale(4.02);
    if (s < 0) quad(a, b, b.add(back), a.add(back), roof);
    else quad(b, a, a.add(back), b.add(back), roof);
    const side = Y.scale(4.01);
    face(s < 0 ? a : a.add(side), side.scale(-s), Z.scale(-0.367), dressed);
    for (let i = 1; i <= 7; i++) {
      const seam = Y.scale(i * 0.51).add(Z.scale(0.009));
      rod(a.add(seam), b.add(seam), 0.019, lead, 5);
    }
  }
  const rear = Y.scale(4.052);
  quad(tip.add(rear), right.add(rear), left.add(rear), left.add(rear), dressed);
  crest();
  pole(0, 1.093, peak - 0.016, peak + 0.23, 0.158, lead, 10);
  pole(0, 1.093, peak + 0.21, peak + 4.185, 0.036, cream, 9);
  pole(0, 1.093, peak + 4.17, peak + 4.268, 0.066, brass, 9);
  const flag = (i, v) =>
    new V(
      i * 0.207,
      1.093 + Math.sin(i * 0.91 + v) * 0.117,
      peak + 4.08 - i * 0.027 - v * 0.899 + Math.sin(i * 0.92) * 0.087,
    );
  for (let i = 0; i < 9; i++)
    for (let j = 0; j < 4; j++) {
      const a = flag(i, j / 4),
        b = flag(i + 1, j / 4),
        c = flag(i + 1, (j + 1) / 4),
        d = flag(i, (j + 1) / 4);
      const mat = i < 3 || (i > 4 && i < 8 && j === 1) ? blue : cream;
      quad(a, b, c, d, mat);
      quad(d, c, b, a, mat);
    }
}
function mainFront() {
  const window = light(0, 1.792, 7.144, 10.152, 0.931);
  const central = light(0, 2.49, head, 4.052, 1.188);
  const side = sides.map((s) => light(s * 1.946, 1.022, 7.161, 10.216));
  skin(-half, half, -0.149, height, brick, [central, window, ...side]);
  sash(window, 411, cream, 4, 5, 0, stone);
  arch(0, -0.158, window.z, window.r + 0.131, window.rise + 0.131, 0.116, 0.209, stone, false, 16);
  B(-0.146, -0.202, 11.149, 0.146, 0.107, 11.551, buff);
  for (const f of side) sash(f, 417 + Math.sign(f.x), cream, 2, 5, 0, stone);
  for (const s of sides) {
    B(2.782 * s, -0.149, 10.903, half * s, 0.05, 11.989, buff);
    B(1.153 * s, -0.054, 10.892, 2.883 * s, 0.041, 12.056, stone);
  }
  for (const s of sides) B(0.942 * s, -0.071, 7.093, 1.418 * s, 0.081, 10.193, stone);
  B(-2.833, -0.134, 6.999, 2.833, 0.124, 7.149, ash);
  for (const s of sides) {
    for (const x of [3.419, 4.882]) pilaster(s * x);
    B(2.931 * s, -0.162, 0.003, half * s, 0.184, 0.604, ash);
    B(3.265 * s, -1.714, 0.117, 4.713 * s, 0.128, head - 0.053, ash);
    B(3.229 * s, -1.776, head - 0.104, 4.764 * s, 0.152, head + 0.029, buff);
    const x = s * 3.933;
    lantern(x, -1.173, head + 0.018, 1.114);
    B(x - 0.386, -1.247, 2.506, x + 0.386, -1.19, 3.618, blue);
    inscription('TORONTO', x - 0.286, -1.258, 3.05, 0.571, 0.101, cream);
    for (const z of [2.751, 2.829]) panel(x - 0.203, x + 0.203, -1.254, z, z + 0.025, cream);
  }
  threshold();
  pediment();
  const end = simcoe.edge + 0.08;
  for (const y of [end, -1.75, -0.631]) {
    const z = Math.min(head, 0.17 + simcoe.rise * ((y - simcoe.edge) / simcoe.run + 1));
    pole(0, y, z - 0.052, z + 0.931, 0.028, iron, 7);
  }
  rod(new V(0, end, 0.17 + simcoe.rise + 0.943), new V(0, -1.29, head + 0.941), 0.037, iron, 8);
  rod(new V(0, -1.291, head + 0.941), new V(0, -0.42, head + 0.941), 0.037, iron, 8);
  address(-4.693, -3.631, 0.129, 27, 'SIMCOE HALL', blue);
  for (const s of sides) hedge(s < 0 ? -5.514 : 3.991, s < 0 ? -4.831 : 5.638, -2.14, 119 + s, 0.61);
}

function sideDoor(x) {
  B(x - 1.122, -0.018, 0.098, x + 1.122, 0.172, 2.989, iron);
  for (const s of sides) {
    const u = x + s * 0.447;
    B(u - 0.434, -0.074, 0.151, u + 0.434, 0.008, 2.738, lacquer);
    for (const h of [0.437, 1.512]) B(u - 0.324, -0.1, h, u + 0.324, -0.071, h + 0.926, iron);
    B(x + s * 0.128, -0.151, 1.072, x + s * 0.183, -0.094, 1.279, brass);
    B(x + s * 0.963, -0.156, 0.087, x + s * 1.181, 0.16, 2.934, buff);
    for (let i = 0; i < 10; i++) {
      const t = i / 10;
      stroke(
        x + s * (1.21 - 0.342 * t),
        -0.179,
        3.193 + 0.689 * t * t,
        x + s * (1.21 - 0.342 * (t + 0.1)),
        3.193 + 0.689 * (t + 0.1) ** 2,
        0.102,
        stone,
        0.164,
      );
    }
  }
  B(x - 1.307, -0.315, 2.827, x + 1.307, 0.09, 3.099, buff);
  B(x - 1.376, -0.348, 3.056, x + 1.376, 0.077, 3.199, stone);
}

function wing(w, n, kind = 'rear', seed = 183) {
  const half = w / 2;
  const formal = kind === 'formal',
    north = kind === 'north';
  const windows = [],
    openings = [];
  for (let i = 0; i < n; i++) {
    const x = w * ((i + 0.5) / n - 0.5);
    const gate = north && i === 0;
    if (gate) {
      openings.push(light(x, 2.107, 0.167, 2.976));
      sideDoor(x);
      windows.push(light(x, 1.18, 3.32, 4.634));
    } else windows.push(light(x, 1.25, 1.618, formal ? 4.192 : 4.596));
    windows.push(formal ? light(x, 1.817, 6.322, 9.459, 0.922) : light(x, 1.318, 6.394, 8.555));
    if (!north && i % 3 === 1) {
      B(x - 0.44, -0.389, formal ? 3.7 : 4.106, x + 0.44, 0.222, formal ? 4.13 : 4.536, cream);
      for (let j = 0; j < 6; j++)
        panel(
          x - 0.328,
          x + 0.206,
          -0.403,
          (formal ? 3.79 : 4.181) + j * 0.043,
          (formal ? 3.808 : 4.199) + j * 0.043,
          ash,
        );
    }
  }
  skin(-half, half, -0.152, height, brick, [...openings, ...windows]);
  windows.forEach((f, i) => {
    sash(f, i + seed, cream, f.rise ? 4 : 3, f.rise ? 6 : f.low > 5 ? 4 : 6, 0, buff, north && f.low < 2);
    if (f.rise) {
      arch(f.x, -0.127, f.z, f.r + 0.161, f.rise + 0.142, 0.119, 0.231, buff, false, 16);
      for (const s of sides) B(f.x + 1.062 * s, -0.112, 5.346, f.x + 1.185 * s, 0.107, f.z, buff);
      B(f.x - 1.123, -0.173, 5.189, f.x + 1.123, 0.12, 5.377, ash);
      B(f.x - 1.192, -0.094, 5.369, f.x + 1.192, 0.122, 6.239, buff);
      B(f.x - 0.934, -0.136, 5.469, f.x + 0.934, -0.089, 6.107, stone);
    }
  });
  const threshold = -half + (w * 0.5) / n;
  const divide = north
    ? [
        [-half, threshold - 1.29],
        [threshold + 1.29, half],
      ]
    : [[-half, half]];
  if (north) {
    // Continue the return at the same heights as the three bays over
    // the Convocation Hall connection, without a cornice over the doorway.
    for (const [a, b] of divide) {
      B(a, -0.041, 0.05, b, 0.049, 0.702, ash);
      B(a, -0.105, 0.687, b, 0.049, 0.874, buff);
      B(a, -0.114, 0.86, b, 0.049, 0.939, pale);
    }
    for (const [z, h, d, m] of [
      [9.37, 9.506, 0.104, pale],
      [9.491, 10.61, 0.069, buff],
      [10.596, 10.742, 0.17, ash],
      [10.738, 10.914, 0.211, buff],
      [10.909, 11.225, 0.306, lead],
      [11.217, 11.416, 0.394, ash],
      [12.546, 12.738, 0.164, buff],
      [12.725, 12.79, 0.188, lead],
    ])
      B(-half, -d, z, half, 0.049, h, m);
  } else {
    B(-half, -0.092, 0.101, half, 0.073, 0.483, ash);
  }
  if (!formal && !north) {
    B(-half, -0.071, 9.37, half, 0.067, 10.609, buff);
    B(-half, -0.104, 9.201, half, 0.099, 9.436, stone);
    B(-half, -0.181, 9.38, half, 0.161, 9.518, buff);
  }
  if (!north)
    for (const [z, d, h, m] of [
      [10.618, 0.185, 0.151, buff],
      [10.769, 0.291, 0.193, shadow],
      [10.953, 0.367, 0.188, dressed],
      [11.141, 0.468, 0.158, ash],
      [11.284, 0.504, 0.132, lead],
      [12.679, 0.149, 0.136, lead],
    ])
      B(-half - 0.041, -d, z, half + 0.041, 0.331, z + h, m);
  if (formal) hedge(-half + 0.628, half - 0.634, -0.684, 1129, 0.867);
  if (north) {
    hedge(threshold + 1.43, half - 0.901, -0.631, 569, 0.763);
    B(threshold - 1.046, -2.57, 0.073, threshold + 1.046, 0.129, 0.177, ash);
    for (let i = 0; i < 5; i++) {
      const v = -0.539 * i;
      B(threshold - 1.042, v - 0.519, 0.159, threshold + 1.042, v, 0.184, buff);
    }
    B(threshold - 0.834, -2.629, 0.123, threshold + 0.834, -1.786, 0.192, iron);
  }
}

export function simcoeHall() {
  group('Simcoe Hall / pediment, fanlight and west wing');
  frontOf(simcoe, mainFront);
  steps(simcoe, buff);
  // OID 138632, clipped where Convocation Hall takes over. At the
  // western link Myhal already owns the glazed door and its wall panel.
  const p = [
    [574.34, -165.71],
    [560.19, -165.98],
    [562.92, -163.14],
    [555.28, -154.75],
    [552.74, -157.08],
    [552.57, -142.25],
    [535.67, -142.44],
    [535.64, -143.23],
    [535.61, -146.59],
    [535.8, -160.9],
    [536.78, -160.89],
    [537.23, -199.46],
    [536.1, -199.47],
    [536.3, -217.09],
    [552.49, -216.63],
    [552.32, -211.12],
    [554.84, -211.15],
    [554.75, -208.03],
    [558.14, -208.16],
    [558.22, -212.72],
    [574.34, -212.57],
  ];
  for (let i = 0; i < p.length; i++) {
    if (i === 2 || i === 7) continue;
    along(p[i], p[(i + 1) % p.length], (w) => {
      if (i === 0) wing(w, 4, 'north');
      else if (i === 4) wing(w, 4, 'formal');
      else if (w > 5.06 && i !== 20) wing(w, Math.max(1, Math.round(w / 3.27)), 'rear', 60 + i * 73);
      else {
        panel(-w / 2, w / 2, 0, -0.12, height, brick);
        B(-w / 2, -0.167, 10.762, w / 2, 0.148, 11.343, buff);
        if (i === 1 || i === 3) {
          B(-w / 2, -0.17, 11.281, w / 2, 0.183, 12.928, stone);
          B(-w / 2, -0.316, 12.914, w / 2, 0.209, 13.081, lead);
        }
      }
    });
  }
  // Enclose both light-well returns and the oblique neck to the entrance.
  cityscapeRoof(
    p.map(([x, y]) => new V(x, y)),
    height - 0.009,
    roof,
  );
  roofLights();
}

// ERA's oblique rooftop photograph (p. 102) shows the old octagonal hall
// aperture, the much longer clerestory, and separate small roof lights.
// The service chimney farther east belongs to the Convocation Hall link.
const skyGlass = new M(0x8cabae, -6.05);
const metal = new M(0xd7d9d1, 0.365);
function hipLight(x, y, r, aspect = 1, octagon = false) {
  const n = octagon ? 8 : 4;
  const a = Math.PI / n;
  const point = (i, side, z) => {
    const t = 2 * i * a + a;
    return new V(x + (side * Math.cos(t)) / Math.cos(a), y + (aspect * side * Math.sin(t)) / Math.cos(a), z);
  };
  const lip = octagon ? 0.513 : 0.223;
  const apex = new V(x, y, 13.146 + r * 0.308);
  const frame = octagon ? metal : lead;
  for (let i = 0; i < n; i++) {
    const lo = point(i, r, 12.758),
      hi = point(i, r, 13.118),
      inner = point(i, r - lip, 13.118);
    const lo2 = point(i + 1, r, 12.758),
      hi2 = point(i + 1, r, 13.118),
      inner2 = point(i + 1, r - lip, 13.118);
    quad(lo, lo2, hi2, hi, frame);
    quad(hi, hi2, inner2, inner, frame);
    quad(inner, inner2, apex, apex, skyGlass);
    for (let j = 0; j < 2; j++) {
      const p = inner.add(inner2.sub(inner).scale(j * 0.5));
      rod(p, apex, 0.043, frame, 5, 0.026);
    }
  }
  pole(x, y, apex.z - 0.043, apex.z + 0.045, 0.147, metal, 8);
}

function roofLights() {
  hipLight(552.467, -163.328, 3.528, 0.964, true);
  for (const y of [-155.774, -163.671, -170.083, -177.473, -198.046, -205.704]) hipLight(539.601, y, 1.338, 1.466);
  for (const [x, y, r, a] of [
    [547.181, -168.627, 0.982, 1.113],
    [549.723, -171.733, 0.818, 1.017],
    [544.229, -172.979, 0.851, 1.775],
    [546.323, -160.655, 0.807, 1.361],
    [553.986, -170.117, 1.218, 1.124],
  ])
    hipLight(x, y, r, a);
  const x = 557.118,
    y0 = -204.929,
    y1 = -176.238,
    eave = 14.062;
  B(x - 5.84, y0, 12.758, x + 5.841, y1, eave, lead);
  for (const s of sides) {
    const a = new V(x + s * 5.983, y0 - 0.194, eave - 0.124),
      b = new V(x, y0 - 0.194, 15.514);
    const t = Y.scale(y1 - y0 + 0.391);
    // Both sides of the long raised collector face away from the ridge.
    const [p, q] = s < 0 ? [a, b] : [b, a];
    quad(p, q, q.add(t), p.add(t), metal);
    quad(q, p, new V(x, y0 - 0.194, eave - 0.125), q, lead);
    quad(p.add(t), q.add(t), new V(x, y1 + 0.197, eave - 0.125), p.add(t), lead);
    rod(a, a.add(t), 0.064, lead, 6);
    for (let i = 0; i < 53; i++) {
      const dy = Y.scale((i * (y1 - y0 + 0.391)) / 52);
      rod(a.add(dy), b.add(dy), 0.037, cream, 4);
    }
  }
  // Raised collector has a strip of glazing facing each side of the ridge.
  B(554.933, -198.411, 15.02, 559.309, -182.379, 15.371, lead);
  for (const s of sides) {
    const a = new V(x + s * 2.203, -198.452, 15.444),
      b = new V(x, -198.452, 16.348);
    const t = Y.scale(16.156);
    const [p, q] = s < 0 ? [a, b] : [b, a];
    quad(p, q, q.add(t), p.add(t), skyGlass);
    quad(q, p, new V(x, -198.452, 15.444), q, metal);
    quad(p.add(t), q.add(t), new V(x, -182.296, 15.444), p.add(t), metal);
    for (let i = 0; i < 13; i++) {
      const dy = Y.scale((i * 16.156) / 12);
      rod(a.add(dy), b.add(dy), 0.05, metal, 4);
    }
    rod(a, a.add(t), 0.082, cream, 5);
    if (s === 1) rod(b, b.add(t), 0.059, metal, 5);
  }
  for (const y of [-166.238, -188.263, -194.932]) {
    B(542.847, y, 12.748, 545.687, y + 3.424, 13.918, ash);
    for (let j = 0; j < 8; j++) panel(542.978, 545.578, y - 0.029, 12.911 + j * 0.117, 12.996 + j * 0.117, lead);
    B(542.723, y - 0.118, 13.856, 545.744, y + 3.513, 14.02, lead);
  }
  const run = [
    [549.07, -169.699, 13.48],
    [549.118, -174.459, 13.48],
    [550.011, -176.326, 13.48],
    [550.071, -191.06, 13.48],
    [546.812, -193.237, 13.48],
    [546.811, -205.31, 13.48],
  ];
  for (let i = 0; i < run.length - 1; i++) {
    const a = new V(...run[i]),
      b = new V(...run[i + 1]);
    rod(a, b, 0.239, ash, 8);
    const n = Math.ceil(b.sub(a).len() / 2.278);
    for (let j = 0; j < n; j++) {
      const q = a.add(b.sub(a).scale(j / n));
      B(q.x - 0.291, q.y - 0.114, 12.76, q.x + 0.291, q.y + 0.117, 13.372, lead);
    }
  }
}
