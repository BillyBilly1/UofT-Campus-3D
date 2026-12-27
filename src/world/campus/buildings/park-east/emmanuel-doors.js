// Emmanuel's two main entrances are quite different. The west carries
// pale carved spandrels and leaded oak, the quadrangle porch is rubble
// with a short copper drip and a six-light screen above.
import {
  v,
  B,
  X,
  Z,
  rod,
  ring,
  pole,
  M,
  quad,
  tri,
  metal,
  bronze,
  brass,
  lamp,
  emitter,
  segment,
  letters,
} from './common.js';
import { field, buff, mid, light, rubble, casement } from '../victoria/burwash-stone.js';
import { shrubs } from '../park-west/music-yard.js';
import { glazing } from '../interiors.js';
const wood = new M(0x734b31, 0.0218),
  dark = new M(0x392b23, 0.0218),
  oak = new M(0x634331, 0.0218),
  glass = glazing(-7);
function quarries(x, z, r, n) {
  ring(v(x, -0.188, z), X, Z, r, 0.033, buff, 18);
  ring(v(x, -0.163, z), X, Z, r + 0.046, 0.024, light, 18);
  for (let i = 0; i < n; i++) {
    let a = (2 * Math.PI * i) / n;
    const p = (u, d, b) => v(x + r * d * Math.cos(a + u), b, z + r * d * Math.sin(a + u));
    const c = p(0, 0.564, -0.262);
    const q = [p(0, 0.08, -0.204), p(-0.373, 0.671, -0.169), p(0, 0.946, -0.21), p(0.373, 0.671, -0.169)];
    for (let k = 0; k < 4; k++) tri(q[k], q[(k + 1) % 4], c, k % 2 ? buff : mid);
  }
  rod(v(x, -0.143, z), v(x, -0.276, z), r * 0.214, light, 8, r * 0.139);
}
function westPortal(c, w) {
  for (const s of [-1, 1]) {
    const x = c + s * 1.748;
    B(x - 0.453, -0.128, 3.916, x + 0.452, 0.031, 4.928, buff);
    quarries(c + s * 1.717, 4.331, 0.385, 8);
    quarries(c + s * 1.106, 4.633, 0.203, 5);
    quarries(c + s * 1.973, 3.681, 0.178, 5);
    for (let j = 0; j < 7; j++) {
      const z = 0.69 + j * 0.436;
      B(c + s * 1.781, -0.141, z, c + s * (j % 2 ? 2.101 : 1.951), 0.082, z + 0.424, buff);
    }
    for (const [radius, d] of [
      [1.39, -0.245],
      [1.54, -0.177],
      [1.686, -0.118],
    ]) {
      const p = (j) =>
        v(
          c + s * radius * (1 - (j * j) / 324),
          d,
          3.021 + (((radius + 0.015) * j) / 18) * (1 + 0.233 * (1 - (j * j) / 324)),
        );
      rod(v(c + s * radius, d, 0.874), p(0), 0.044, light, 7);
      for (let j = 0; j < 18; j++) rod(p(j), p(j + 1), 0.044, light, 6);
    }
  }
  B(0.047, -0.159, 4.812, w - 0.047, 0.072, 5.01, mid);
  for (let i = 0; i < 29; i++) {
    const x = 0.257 + ((w - 0.514) * i) / 28;
    rod(v(x, -0.177, 4.847), v(x - 0.06, -0.195, 4.98), 0.038, light, 5, 0.017);
    rod(v(x, -0.177, 4.847), v(x + 0.06, -0.195, 4.98), 0.038, light, 5, 0.017);
  }
  B(c + 2.254, -0.188, 2.721, c + 2.976, -0.081, 3.068, bronze);
  letters(segment([c + 2.976, -0.19], [c + 2.254, -0.19]), 'VICTORIA', 0.361, 2.874, 0.626, 0.102, 0.011, brass);
}
export function leaves(c, r, floor, spring, rise, w, east, west) {
  const bottom = floor + 0.047;
  const point = (x) => spring + rise * Math.sqrt(Math.max(0, 1 - Math.abs(x / r))) * (1 + 0.233 * Math.abs(x / r));
  const count = r > 1 ? 10 : 8;
  const step = (r * 2) / count;
  B(c - r, 0.917, bottom, c + r, 1.08, spring + rise, dark);
  for (let i = 0; i < count; i++) {
    const dx = i * step - r,
      x = c + dx;
    const h = Math.min(point(dx), point(dx + step)) - 0.024;
    B(x + 0.005, 0.845, bottom, x + step - 0.004, 0.946, bottom + 1.204, oak);
    B(x + 0.031, 0.817, bottom + 0.195, x + step - 0.032, 0.85, bottom + 1.101, i % 3 ? wood : oak);
    B(x + 0.018, 0.892, bottom + 1.231, x + step - 0.018, 0.907, h, glass);
    const u = point(dx + step / 2);
    if (i) B(x - 0.031, 0.789, bottom + 0.121, x + 0.031, 0.902, point(dx) - 0.039, wood);
    const top = v(x + step * 0.5, 0.801, u - 0.074);
    for (const t of [x + 0.019, x + step - 0.019]) {
      rod(v(t, 0.798, h - 0.126), top, 0.029, oak, 5);
    }
    for (let j = 0; j < 2; j++) {
      let k = x + (step * (j + 1)) / 3;
      B(k - 0.007, 0.865, bottom + 1.218, k + 0.007, 0.89, h, bronze);
    }
    for (let z = bottom + 1.348; z < h; z += 0.154) B(x, 0.859, z, x + step, 0.893, z + 0.013, bronze);
    B(x, 0.78, bottom + 1.142, x + step, 0.883, bottom + 1.253, wood);
    B(x, 0.795, spring - 0.092, x + step, 0.906, spring, wood);
    B(x, 0.779, bottom, x + step, 0.877, bottom + 0.138, bronze);
  }
  for (const s of [-1, 1]) {
    const x = c + s * 0.122;
    B(x - 0.055, 0.732, bottom + 0.727, x + 0.055, 0.843, bottom + 1.043, brass);
    rod(v(x, 0.679, bottom + 0.768), v(x, 0.679, bottom + 0.993), 0.021, bronze, 7);
    for (const z of [0.768, 0.993]) rod(v(x, 0.679, bottom + z), v(x, 0.81, bottom + z), 0.022, bronze, 7);
    const a = c + s * r;
    for (const z of [bottom + 0.392, bottom + 1.162]) {
      B(a, 0.769, z, a - s * r * 0.426, 0.818, z + 0.061, bronze);
      for (let i = 0; i < 4; i++)
        rod(
          v(a - s * 0.109 * (i + 1), 0.784, z + 0.03),
          v(a - s * 0.109 * (i + 1), 0.75, z + 0.03),
          0.013,
          brass,
          5,
        );
    }
  }
  B(c - 0.043, 0.762, bottom, c + 0.043, 0.877, spring + rise - 0.04, wood);
  const z = spring + rise - 0.872;
  pole(c, 0.244, z + 0.47, z + 0.892, 0.022, metal, 6);
  pole(c, 0.244, z + 0.051, z + 0.413, 0.129, lamp, 7);
  for (let j = 0; j < 7; j++) {
    const x = c + 0.141 * Math.cos(j * 0.8976),
      y = 0.244 + 0.141 * Math.sin(j * 0.8976);
    pole(x, y, z + 0.036, z + 0.432, 0.014, bronze, 4);
  }
  rod(v(c, 0.244, z + 0.411), v(c, 0.244, z + 0.551), 0.194, bronze, 7, 0.027);
  rod(v(c, 0.244, z - 0.071), v(c, 0.244, z + 0.06), 0.034, bronze, 7, 0.17);
  emitter(v(c, 0.147, z + 0.057), 2.956, 1.614, 0xffdca4, 2);
  if (west) westPortal(c, w);
  if (east) {
    for (const s of [-1, 1]) {
      const x = c + s * 2.212;
      rubble(x - 0.345, x + 0.345, 0.123, 4.476, true, true);
      B(x - 0.377, -0.374, 0.156, x + 0.377, 0.142, 3.19, field);
      for (let j = 0; j < 10; j++)
        B(x - 0.361, -0.396, 0.225 + j * 0.296, x + 0.364, -0.341, 0.508 + j * 0.296, j % 3 ? field : mid);
      for (let j = 0; j < 6; j++)
        B(
          x - 0.444 + j * 0.034,
          -0.545 + j * 0.046,
          3.141 + 0.126 * j,
          x + 0.444 - j * 0.034,
          -0.27,
          3.268 + 0.126 * j,
          j % 2 ? buff : mid,
        );
      B(x - 0.26, -0.379, 3.88, x + 0.257, 0.078, 4.601, field);
    }
  }
}
export function libraryWindow(c, w, h) {
  const r = 2.087;
  rubble(0, c - r, 5.013, h);
  rubble(c + r, w, 5.013, h);
  casement(c, r * 2, 5.221, 9.263, 6);
  rubble(c - r, c + r, 9.263, h);
  for (let j = 0; j < 6; j++) {
    const x = c - r + ((j + 0.5) * r) / 3;
    for (const s of [-1, 1]) {
      rod(v(x + s * 0.297, -0.091, 8.798), v(x + s * 0.173, -0.096, 9.006), 0.051, buff, 6);
      rod(v(x + s * 0.173, -0.096, 9.006), v(x, -0.088, 9.183), 0.045, buff, 6);
    }
  }
}
// Fine intersecting bars terminate below the main arch. Existing lancet
// owns all six vertical lights, its carved heads and the glass behind.
export function head(c, r, z, h) {
  for (const s of [-1, 1]) {
    for (const [x, a, t] of [
      [0, 0.754, 1.639],
      [0.536, 0.596, 1.317],
      [1.076, 0.324, 0.96],
    ]) {
      const p = (i) => v(c + s * (x + a * Math.sin((i * Math.PI) / 16)), -0.122, z + (t * i) / 16);
      for (let i = 0; i < 16; i++) rod(p(i), p(i + 1), 0.035, buff, 6);
    }
  }
  for (let i = -2; i <= 2; i++)
    ring(v(c + i * 0.536, -0.148, z + 0.941 - 0.154 * Math.abs(i)), X, Z, 0.113, 0.027, light, 10);
  B(c - r - 0.16, -0.218, h - 0.291, c + r + 0.16, 0.104, h - 0.188, mid);
}
export function court() {
  // Cast ring on the east apron. Vary section and axis around its arc.
  const x = 1001.183,
    y = 390.143;
  pole(x, y, 0.094, 0.436, 1.123, mid, 28);
  pole(x, y, 0.416, 0.488, 1.161, buff, 28);
  pole(x, y, 0.484, 0.503, 1.041, field, 28);
  const patina = new M(0x514a3c, 0.376),
    age = new M(0x55756c, 0.381);
  const p = (i, j) => {
    let a = -2.045 + (4.692 * i) / 32,
      b = j * 0.785398,
      r = 0.719 + 0.126 * Math.cos(b) + 0.059 * Math.cos(2 * a + b);
    return v(
      x + 0.16 * Math.sin(b) + 0.091 * Math.sin(2 * a),
      y + 0.461 - r * Math.cos(a),
      1.254 + r * Math.sin(a),
    );
  };
  for (let i = 0; i < 32; i++)
    for (let j = 0; j < 8; j++)
      quad(p(i, j), p(i + 1, j), p(i + 1, j + 1), p(i, j + 1), j === 1 || j === 6 ? age : patina);
  for (let i of [0, 32]) for (let j = 1; j < 7; j++) tri(p(i, 0), p(i, j), p(i, j + 1), age);
  shrubs(997.53, 1001.13, 390.492, 0.161, 0.651);
  shrubs(974.026, 976.412, 383.418, 0.134, 0.798);
  shrubs(973.845, 976.332, 390.723, 0.159, 0.812);
  for (let j = 0; j < 6; j++) B(983.25 + j * 0.638, 383.956, 12.603, 983.331 + j * 0.638, 385.431, 12.662, metal);
  for (let j = 0; j < 8; j++) B(986.901 + j * 1.667, 364.793, 12.409, 986.981 + j * 1.667, 366.18, 12.5, metal);
}
