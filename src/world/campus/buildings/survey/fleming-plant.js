// Registers the exposed equipment against the existing roof, rather
// than placing the orthophoto's displaced roof outline on the ground.
// Two adjacent banks of 8 and 12 outlets, skylight, ducts and risers.
import { M } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { B, rod, pole, quad } from '../../core/geometry.js';
import { metal } from './fleming-stone.js';
const roof = 19.52;
const paint = new M(0xb8b7b0, 0.35),
  lamp = new M(0x919997, 0.394),
  light = new M(0xadb3af, 0.354),
  dark = new M(0x414241, 0.0213),
  seal = new M(0x4e4d46, 0.174);
const p = (x, y, z) => new V(x, y, z);
function unit(x, y, n, m, z = roof) {
  const s = 1.027,
    r = x + n * s,
    t = y + m * s;
  B(x - 0.1, y - 0.103, z, r + 0.087, t + 0.113, z + 0.204, seal);
  B(x, y, z + 0.201, r, t, z + 1.115, lamp);
  for (const a of [x - 0.024, r + 0.024]) {
    B(a - 0.025, y + 0.068, z + 0.323, a + 0.025, t - 0.069, z + 1.023, dark);
    for (let k = 0; k < 7; k++)
      B(a - 0.057, y + 0.028, z + 0.351 + 0.092 * k, a + 0.057, t - 0.023, z + 0.386 + 0.092 * k, metal);
  }
  for (let i = 0; i < n; i++)
    for (let j = 0; j < m; j++) {
      const a = x + i * s,
        b = y + j * s,
        c = a + s / 2,
        d = b + s / 2;
      B(a + 0.012, b + 0.012, z + 1.1, a + s - 0.012, b + s - 0.012, z + 1.216, paint);
      pole(c, d, z + 1.21, z + 1.26, 0.417, dark, 14);
      const at = (t, r, h) => p(c + Math.cos(t) * r, d + Math.sin(t) * r, z + 1.246 + h);
      for (let k = 0; k < 7; k++) {
        const t = (k * Math.PI * 2) / 7;
        quad(
          at(t, 0.045, 0.022),
          at(t + 0.134, 0.394, 0.018),
          at(t + 0.52, 0.377, 0.064),
          at(t + 0.373, 0.076, 0.061),
          metal,
        );
        rod(at(t, 0.094, 0.107), at(t, 0.421, 0.107), 0.012, seal, 4);
      }
      pole(c, d, z + 1.242, z + 1.376, 0.091, light, 8);
    }
}

function duct(x, y, r, t, z, width) {
  const len = Math.hypot(r - x, t - y),
    a = (r - x) / len,
    b = (t - y) / len;
  const point = (s, d, h) => p(x + a * s - b * d, y + b * s + a * d, z + h);
  const n = Math.ceil(len / 1.085);
  const panel = (lo, hi, w, h, m) => {
    quad(point(lo, -w, h), point(hi, -w, h), point(hi, w, h), point(lo, w, h), m);
    for (const side of [-1, 1]) {
      const l = side < 0 ? lo : hi,
        u = side < 0 ? hi : lo;
      quad(point(l, side * w, 0), point(u, side * w, 0), point(u, side * w, h), point(l, side * w, h), m);
      quad(point(l, side * w, 0), point(l, side * w, h), point(l, -side * w, h), point(l, -side * w, 0), m);
    }
  };
  panel(0, len, width, 0.44, lamp);
  for (let i = 0; i <= n; i++) {
    const d = (i * len) / n;
    panel(d - 0.031, d + 0.031, width + 0.041, 0.484, paint);
    if (i % 2 === 1) {
      const a = point(d, 0, 0);
      B(a.x - 0.131, a.y - 0.131, roof, a.x + 0.131, a.y + 0.131, z, metal);
    }
  }
}

export function plant() {
  // Keep the intersection with the neighbouring Galbraith roof at x559.
  for (const [x, y, r, b, z] of [
    [560, -294.93, 599.47, -235.15, roof],
    [571.55, -277.72, 587.97, -249.56, 23.75],
    [570.64, -289.11, 584.97, -279.11, 23.75],
    [600.96, -301.02, 613.61, -287.92, 14.49],
    [600.41, -241.01, 613.57, -229.62, 10.26],
  ]) {
    for (let i = x + 0.38; i < r; i += 1.311) B(i - 0.016, y, z + 0.008, i + 0.016, b, z + 0.029, seal);
    for (let j = y + 1.024; j < b; j += 5.208) B(x, j - 0.014, z + 0.009, r, j + 0.014, z + 0.026, metal);
    for (const a of [x, r]) B(a - 0.061, y, z, a + 0.061, b, z + 0.133, lamp);
    for (const a of [y, b]) B(x, a - 0.067, z, r, a + 0.067, z + 0.147, light);
  }
  for (let k = 0; k < 11; k++) {
    const y = -276.6 + k * 2.45;
    B(572.4, y, 23.761, 587, y + 0.073, 23.796, metal);
  }
  unit(596.2, -270.2, 2, 4);
  unit(589.88, -276.58, 3, 4);
  unit(594.38, -276.58, 2, 3);
  unit(608.84, -262.59, 3, 1);
  unit(608.79, -267.86, 2, 1);
  unit(565.2, -252.41, 2, 1);
  for (const pts of [
    [588.09, -255.74, 595.85, -255.74],
    [595.85, -255.74, 595.85, -265.89],
    [592.24, -255.74, 592.24, -248.04],
    [592.24, -248.04, 561.72, -248.04],
    [588.13, -272.18, 598.64, -272.18],
    [598.63, -272.15, 598.63, -281.36],
    [598.63, -281.36, 585.3, -281.36],
    [607.5, -258.99, 607.5, -270.28],
    [607.59, -270.28, 611.9, -270.28],
    [560.7, -290.48, 587.39, -290.48],
  ]) {
    duct(...pts, roof + 0.317, 0.224);
  }
  for (let i = 0; i < 4; i++) {
    const x = 588.94 + 1.17 * i;
    B(x - 0.32, -264.87, roof, x + 0.32, -264.21, roof + 0.361, seal);
    rod(p(x, -264.52, roof + 0.285), p(x, -264.52, roof + 1.11), 0.24, lamp, 8);
    pole(x, -264.52, roof + 1.08, roof + 1.157, 0.357, metal, 9);
  }
  // The north-south raised strip over the drum has an opaque pitched
  // hood and alternating dark openings, visible in the ACO overhead.
  B(601.1, -277.34, roof, 605.77, -247.15, roof + 0.61, metal);
  for (let i = 0; i < 23; i++) {
    const y = -277.22 + i * 1.306;
    for (const x of [601.17, 605.68]) {
      B(x - 0.133, y, roof + 0.607, x + 0.133, y + 1.268, roof + 1.074, dark);
      B(x - 0.147, y, roof + 0.566, x + 0.147, y + 0.065, roof + 1.265, light);
    }
  }
  for (const s of [-1, 1]) {
    const a = 603.42 + s * 2.676;
    for (let j = 0; j < 19; j++) {
      const y = -277.49 + 1.61 * j;
      const at = (u, v, h) => p(603.42 + (a - 603.42) * u, y + v, roof + h);
      const q = [at(0, 0, 1.886), at(1, 0, 1.051), at(1, 1.615, 1.051), at(0, 1.615, 1.886)];
      quad(...(s < 0 ? q.reverse() : q), lamp);
      rod(at(0, 0, 1.887), at(1, 0, 1.052), 0.027, paint, 4);
    }
  }
  for (const y of [-277.48, -246.95])
    for (let i = 0; i < 27; i++) {
      const x = 600.82 + i * 0.192;
      B(x, y - 0.078, roof + 0.304, x + 0.195, y + 0.073, roof + 1.833 - 0.305 * Math.abs(x - 603.42), metal);
    }
  B(603.34, -277.53, roof + 1.721, 603.501, -246.81, roof + 1.94, paint);
}
