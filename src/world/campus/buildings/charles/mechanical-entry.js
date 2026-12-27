// Main entrance and the first vestibule from the MC102 & MC252 photos.
// Project coordinates are aligned to the existing level approach.
import {
  B,
  M,
  v,
  Z,
  rod,
  pair,
  quad,
  segment,
  light,
  metal,
  lamp,
  aluminium,
  ash,
  letters,
  zinc,
  emitter,
} from '../park-east/common.js';
import { glazing } from '../interiors.js';
import { block } from '../../../../engine/geometry/context.js';
const face = new M(0xbbaa99, 0.0212),
  trim = new M(0xc2b8a7, 0.0212),
  ceiling = new M(0xaca491, 0.0214),
  sand = new M(0xb2a792, 0.0214),
  bronze = new M(0x594534, 0.42),
  stone = new M(0xaaa18e, 0.0216),
  floor = new M(0xa6a594, 0.0214),
  paver = new M(0x747372, 0.0214),
  seal = new M(0x403e39, 0.31),
  violet = new M(0x533586, -1.41);
function vestibule(f, m) {
  const a = m - 2.096,
    b = m + 2.097;
  f.ledge(a, b, 0.053, 0.185, -5.901, -0.736, floor);
  f.ledge(a, b, 0.061, 0.186, -0.736, 2.135, ash);
  f.ledge(a, b, 3.712, 3.915, -5.946, 0.054, ceiling);
  for (const s of pair) {
    const x = m + 2.09 * s;
    f.ledge(x - 0.081, x + 0.081, 0.167, 3.815, -5.911, 0.038, face);
    f.ledge(x - 0.098, x + 0.098, 0.171, 0.506, -5.823, 0.038, ash);
    for (const z of [0.978, 1.634, 2.297, 2.958]) f.ledge(x - 0.087, x + 0.087, z, z + 0.012, -0.719, 0.04, seal);
  }
  for (let j = 0; j < 6; j++) {
    const t = -1.536 - j * 0.791;
    f.ledge(a, b, 0.079, 0.197, t, t + 0.068, seal);
    f.ledge(a + j * 0.761, a + j * 0.761 + 0.078, 0.081, 0.199, -5.832, -1.469, seal);
  }
  f.panel(a, b, 0.179, 3.734, -5.838, stone);
  f.ledge(m - 1.145, m + 1.145, 0.19, 2.762, -5.861, -5.752, bronze);
  for (const s of pair) {
    const x = m + 0.534 * s;
    f.ledge(x - 0.511, x + 0.511, 0.239, 2.628, -5.789, -5.718, seal);
    for (let j = 0; j < 4; j++) f.panel(x - 0.409, x + 0.407, 0.715 + j * 0.453, 1.067 + j * 0.453, -5.692, glazing());
    const grip = (z, d) => f.at(x - s * 0.427, z, d);
    rod(grip(1.102, -5.593), grip(1.491, -5.593), 0.023, aluminium, 6);
    for (const z of [1.126, 1.464]) rod(grip(z, -5.593), grip(z, -5.751), 0.017, bronze, 5);
  }
  f.ledge(m + 1.274, m + 2.034, 1.646, 2.36, -5.861, -5.652, seal);
  f.ledge(m + 1.301, m + 2.008, 1.693, 2.33, -5.699, -5.647, violet);
  letters(f, 'MC', m + 1.661, 2.071, 0.444, 0.138, -5.625, light);
  for (const s of pair)
    for (let j = 0; j < 3; j++) {
      const p = f.at(m + 0.918 * s, 3.458, -1.863 - j * 1.43);
      rod(p, p.add(Z.scale(0.245)), 0.071, zinc, 6);
      rod(p, p.add(Z.scale(0.094)), 0.174, lamp, 10, 0.249);
    }
}
function glazingSet(f, m) {
  const w = 0.946;
  const d = -0.773;
  for (let j = -2; j < 2; j++) {
    const x = m + j * w;
    f.panel(x, x + w, 0.187, 3.534, d, glazing());
    f.ledge(x, x + w, 0.179, 0.498, d - 0.099, d + 0.051, aluminium);
    for (const y of [1.034, 1.37, 1.522, 2.038, 2.592, 2.719, 3.456]) {
      if (y === 2.038 && (j === 0 || j === -1)) continue;
      f.ledge(x, x + w, y, y + (y > 2.4 ? 0.08 : 0.049), d - 0.058, d + 0.07, aluminium);
    }
    if (j === -1 || j === 0) {
      const u = m + (j === 0 ? 0.144 : -0.144);
      rod(f.at(u, 0.728, d + 0.197), f.at(u, 1.788, d + 0.197), 0.031, aluminium, 8);
      for (const h of [0.797, 1.735])
        rod(f.at(m + (u - m) * 0.174, h, d + 0.047), f.at(u, h, d + 0.199), 0.021, zinc, 6);
    }
    f.ledge(x - 0.04, x + 0.04, 0.177, 3.566, d - 0.144, d + 0.081, zinc);
  }
  f.ledge(m + 2 * w - 0.041, m + 2 * w + 0.052, 0.177, 3.566, d - 0.144, d + 0.081, zinc);
  for (const s of pair) {
    const x = m + 1.979 * s;
    f.ledge(x - 0.088, x + 0.088, 0.171, 3.533, d - 0.051, d + 0.116, face);
  }
  f.ledge(m - 2.116, m + 2.116, 3.532, 3.781, d - 0.212, d + 0.088, trim);
  f.ledge(m - 1.941, m + 1.939, 0.164, 0.204, d - 0.181, d + 0.289, aluminium);
  const access = m + 1.438;
  const p = f.at(access, 1.809, d + 0.049);
  rod(p, p.add(f.n.scale(0.013)), 0.124, new M(0x25467c, 0.21), 16);
  rod(f.at(access, 1.774, d + 0.067), f.at(access, 1.865, d + 0.067), 0.023, light, 5);
  f.ledge(access - 0.077, access + 0.071, 1.788, 1.817, d + 0.061, d + 0.084, light);
}
export function doors(f, m) {
  vestibule(f, m);
  glazingSet(f, m);
  // Board-formed canopy soffit including six recessed square coffers.
  f.ledge(m - 2.979, m + 2.988, 3.689, 3.899, -0.819, 2.314, trim);
  for (let j = 0; j < 3; j++)
    for (let k = 0; k < 7; k++) {
      const x = m - 2.727 + k * 0.797,
        d = -0.676 + j * 0.904;
      f.ledge(x, x + 0.73, 3.673, 3.696, d, d + 0.859, ceiling);
      if (j === 1) f.ledge(x + 0.184, x + 0.511, 3.649, 3.679, d + 0.217, d + 0.524, k === 3 ? lamp : seal);
    }
  f.ledge(m - 3.031, m + 3.028, 3.886, 3.986, -0.915, 2.363, metal);
  f.ledge(m - 3.069, m + 3.071, 3.982, 4.043, -0.958, 2.417, zinc);
  for (const s of pair) {
    const x = m + s * 2.394;
    const p = f.at(x, 0, 1.376);
    block(p.x - 0.22, p.y - 0.22, p.x + 0.22, p.y + 0.22);
    for (const [a, b, r, c] of [
      [0.174, 0.473, 0.263, ash],
      [0.469, 0.553, 0.239, stone],
      [0.547, 3.454, 0.223, trim],
      [3.448, 3.559, 0.235, face],
      [3.552, 3.724, 0.278, stone],
    ])
      rod(f.at(x, a, 1.376), f.at(x, b, 1.376), r, c, 16);
  }
  letters(f, '5', m + 2.744, 2.077, 0.276, 0.378, 0.056, bronze);
  const u = m - 1.602;
  f.ledge(u - 0.396, u + 0.415, 0.186, 1.096, -0.428, 0.317, bronze);
  f.ledge(u - 0.394, u + 0.414, 1.092, 1.296, -0.441, 0.312, aluminium);
  for (let i = 0; i < 3; i++) f.panel(u - 0.316 + 0.241 * i, u - 0.152 + 0.241 * i, 1.139, 1.248, 0.317, seal);
  f.ledge(u - 0.408, u + 0.42, 1.295, 1.359, -0.456, 0.335, zinc);
  for (let j = 0; j < 5; j++) {
    const x = u - 0.391 + j * 0.16;
    f.ledge(x, x + 0.151, 0.204, 1.071, 0.304, 0.325, j % 2 ? zinc : aluminium);
  }
  emitter(f.at(m, 3.572, 0.866), 4.119, 34, 0xffe7ba);
}
function lantern(x, y) {
  const p = (z) => v(x, y, z);
  emitter(p(3.701), 10.4, 28, 0xffd198, 4);
  for (const [a, b, r, t, c] of [
    [0.168, 0.323, 0.168, 0.168, metal],
    [0.296, 0.48, 0.158, 0.094, metal],
    [0.467, 3.316, 0.091, 0.056, metal],
    [3.31, 3.477, 0.083, 0.155, metal],
    [3.471, 3.933, 0.147, 0.244, lamp],
    [3.916, 3.998, 0.267, 0.272, metal],
    [3.978, 4.202, 0.263, 0.046, metal],
    [4.198, 4.28, 0.042, 0.013, metal],
  ])
    rod(p(a), p(b), r, c, 8, t);
  for (let j = 0; j < 6; j++) {
    const a = (j * Math.PI) / 3;
    const s = v(Math.cos(a), Math.sin(a));
    rod(p(3.434).add(s.scale(0.127)), p(3.971).add(s.scale(0.247)), 0.016, metal, 5);
  }
  block(x - 0.144, y - 0.144, x + 0.144, y + 0.144);
}
export function court() {
  B(650.2, -314.11, 0.065, 664.395, -303.42, 0.167, ash);
  for (const y of [-312.56, -305.22]) {
    B(650.2, y - 0.33, 0.166, 664.37, y + 0.33, 0.179, stone);
    B(659.58, y - 0.37, 0.159, 664.27, y + 0.37, 0.68, face);
    B(659.51, y - 0.414, 0.68, 664.35, y + 0.414, 0.753, light);
    block(659.58, y - 0.37, 664.27, y + 0.37);
    for (let j = 0; j < 5; j++) {
      const x = 659.618 + j * 0.911;
      B(x, y - 0.381, 0.174, x + 0.129, y + 0.383, 0.685, stone);
    }
    lantern(656.21, y);
  }
  for (let x = 650.31; x < 664.31; x += 0.585) B(x, -314.09, 0.166, x + 0.014, -303.41, 0.171, sand);
  for (let y = -313.93; y < -303.6; y += 0.337) B(650.23, y, 0.165, 664.37, y + 0.02, 0.173, sand);
  for (const y of [-311.076, -306.701]) B(650.212, y - 0.235, 0.167, 657.826, y + 0.235, 0.177, paver);
  for (const x of [650.289, 657.312]) B(x, -314.108, 0.161, x + 0.428, -303.424, 0.18, paver);
  B(657.29, -311.38, 0.173, 664.2, -306.44, 0.181, ash);
  for (let x = 657.41; x < 664.13; x += 0.758) B(x, -311.3, 0.181, x + 0.017, -306.51, 0.184, stone);
  for (const [a, b, x] of [
    [-334.17, -313.12, 659.36],
    [-304.44, -281.12, 661.284],
  ]) {
    for (const z of [0.591, 0.874, 1.114]) rod(v(x, a, z), v(x, b, z), 0.026, metal, 6);
    const n = Math.ceil((b - a) / 1.761);
    for (let j = 0; j <= n; j++) {
      const y = a + ((b - a) * j) / n;
      rod(v(x, y, 0.081), v(x, y, 1.114), 0.031, metal, 6);
    }
    block(x - 0.026, a, x + 0.026, b);
  }
  const f = segment([657.881, -316.61], [657.881, -315.489]);
  f.ledge(0, f.width, 0.141, 1.746, -0.113, 0.02, metal);
  quad(
    f.at(0, 0.141, -0.113),
    f.at(f.width, 0.141, -0.113),
    f.at(f.width, 1.746, -0.113),
    f.at(0, 1.746, -0.113),
    metal,
  );
  f.ledge(0.036, f.width - 0.034, 0.245, 1.717, 0.017, 0.047, light);
  for (const [t, z] of [
    ['MECHANICAL', 1.273],
    ['ENGINEERING', 1.114],
  ])
    letters(f, t, f.width / 2, z, 0.931, 0.091, 0.052, metal);
  letters(f, 'MC', f.width / 2, 0.62, 0.473, 0.169, 0.054, seal);
  block(657.775, -316.603, 657.991, -315.456);
}
