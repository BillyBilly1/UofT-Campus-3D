// Paving sections, stone seats, metal park furniture and bronze castings.
import { block } from '../../../../engine/geometry/context.js';
import { M, B, place, quad, rod, v, tri, X, emitter, lamp } from '../../buildings/bloor/detail.js';
export { M, B, place, quad, rod, v, tri, X, block };
export { group } from '../../../../engine/geometry/context.js';
export { inscription, Y, Z } from '../../buildings/bloor/detail.js';
export { Dice } from '../../buildings/design.js';
export const iron = new M(0x2d3436, 0.61),
  edge = new M(0x52595a, 0.43),
  granite = new M(0x948e89, 0.0212),
  ash = new M(0xc1bdb3, 0.0214),
  flint = new M(0x646367, 0.0212),
  mortar = new M(0x55565a, 0.0214),
  hex = new M(0xaba5a1, 0.0226),
  band = new M(0x827f7d, 0.0223),
  gravel = new M(0x999189, 0.0213),
  soil = new M(0x584739, 0.0217),
  bronze = new M(0x394540, 0.43),
  high = new M(0x55615b, 0.38),
  low = new M(0x272f2e, 0.5);
export const tau = Math.PI * 2;
export const along = (x, y, a, fn) => place(v(x, y), v(Math.cos(a), Math.sin(a)), fn);
export const turn = (x, y, z, h, r, R, m, n = 16) => rod(v(x, y, z), v(x, y, h), r, m, n, R);
// Horizontal ruled rings with a different radial section on each side.
export function rim(x, y, a, b, z, c, d, h, m, start = 0, end = tau, n = 48) {
  const p = (t, u, w, f) => v(x + u * Math.cos(t), y + w * Math.sin(t), f);
  for (let i = 0; i < n; ++i) {
    const t = start + ((end - start) * i) / n,
      k = start + ((end - start) * (i + 1)) / n;
    quad(p(t, a, b, z), p(k, a, b, z), p(k, c, d, h), p(t, c, d, h), m);
  }
}
export function disc(x, y, a, b, z, m, n = 40) {
  const p = (t) => v(x + a * Math.cos(t), y + b * Math.sin(t), z);
  for (let i = 0; i < n; ++i) tri(v(x, y, z), p((tau * i) / n), p((tau * (i + 1)) / n), m);
}
export function seatWall(x, y, r, w, a, b, z, h, n, colour = ash) {
  for (let i = 0; i < n; i++) {
    const start = a + ((b - a) * i) / n + 0.005 / r,
      end = a + ((b - a) * (i + 1)) / n - 0.005 / r;
    for (const [u, f, l, t, m] of [
      [r - 0.055, z, r - 0.055, h - 0.11, granite],
      [r - 0.055, h - 0.11, r, h - 0.105, flint],
      [r, h - 0.105, r, h - 0.021, colour],
      [r, h - 0.021, r - 0.021, h, colour],
      [r - 0.021, h, r - w, h, colour],
      [r - w, h, r - w, z, granite],
    ])
      rim(x, y, u, u, f, l, l, t, m, start, end, 2);
    for (const t of [start, end]) {
      const p = (k, z) => v(x + k * Math.cos(t), y + k * Math.sin(t), z);
      const q = [p(r, z), p(r - w, z), p(r - w, h), p(r, h)];
      quad(...(t === end ? q : q.reverse()), granite);
    }
  }
}
export function path(points, width, z, m, trim = 0) {
  // Bisect each corner to keep both kerbs joined.
  const normals = points.slice(1).map(([x, y], i) => v(points[i][1] - y, x - points[i][0]).unit());
  const offsets = points.map((p, i) => {
    const a = normals[i - 1] || normals[i],
      b = normals[i] || a;
    return a.add(b).scale(1 / (1 + a.x * b.x + a.y * b.y));
  });
  const at = (i, d, h = z) => v(...points[i], h).add(offsets[i].scale(d));
  const r = width / 2;
  for (let i = 0; i < normals.length; i++) {
    const j = i + 1;
    quad(at(i, -r), at(j, -r), at(j, r), at(i, r), m);
    for (const s of [-1, 1]) {
      const d = (r + trim) * s;
      if (trim) quad(at(i, d), at(j, d), at(j, s * r), at(i, s * r), band);
      const q = [at(i, d, 0.062), at(j, d, 0.062), at(j, d), at(i, d)];
      quad(...(s === -1 ? q : q.reverse()), trim ? band : m);
    }
  }
}
export function island(x, y, a, b) {
  for (let j = -8; j <= 8; j++) {
    const d = b / 8.5,
      w = a * Math.sqrt(1 - (j / 8.5) ** 2);
    block(x - w, y + (j - 0.5) * d, x + w, y + (j + 0.5) * d);
  }
}
// A bronze volume from measured sections. The ring centres follow the
// bend of the neck, fetlock or coat, so the outline reads in the round.
export function cast(rows, m = bronze, n = 12) {
  const ring = ([x, y, z, a, b], i) => v(x + a * Math.cos((i * tau) / n), y + b * Math.sin((i * tau) / n), z);
  const p = (i, j) => ring(rows[i], j),
    k = rows.length - 1;
  for (let j = 0; j < n; j++) {
    for (let i = 0; i < k; i++) quad(p(i, j), p(i, j + 1), p(i + 1, j + 1), p(i + 1, j), m);
    tri(v(...rows[0].slice(0, 3)), p(0, j + 1), p(0, j), m);
    tri(v(...rows[k].slice(0, 3)), p(k, j), p(k, j + 1), m);
  }
}
export function bead(x, y, z, a, b, c, m = bronze, n = 9) {
  cast(
    [
      [-0.98, 0.18],
      [-0.69, 0.724],
      [-0.17, 0.986],
      [0.44, 0.9],
      [0.819, 0.57],
      [0.99, 0.11],
    ].map(([k, r]) => [x, y, z + c * k, a * r, b * r]),
    m,
    n,
  );
}
export function cord(points, m, r = 0.023, segments = 6) {
  for (let i = 1; i < points.length; i++) rod(v(...points[i - 1]), v(...points[i]), r, m, segments);
}
export function bench(x, y, a = 0, z = 0.19, n = 1) {
  const paint = new M(0x283b33, 0.47);
  along(x, y, a, () => {
    const r = 1.018 * n;
    B(-r - 0.095, -0.465, 0.064, r + 0.095, 0.56, z, band);
    for (let i = 0; i < 6; i++) {
      const d = -0.221 + i * 0.081,
        c = z + 0.426 + Math.abs(i - 3) * 0.008;
      B(-r, d, c, r, d + 0.065, c + 0.045, paint);
    }
    for (let i = 0; i < 5; i++) {
      const d = 0.2 + i * 0.026,
        c = z + 0.544 + i * 0.089;
      B(-r, d, c, r, d + 0.043, c + 0.071, paint);
    }
    for (let i = 0; i <= n; i++) {
      const q = ((i / n) * 2 - 1) * (r - 0.172);
      for (const s of [-1, 1]) {
        B(q - 0.078, 0.18 * s - 0.075, z, q + 0.078, 0.18 * s + 0.075, z + 0.048, iron);
        rod(v(q, 0.18 * s, z + 0.04), v(q, 0.133 * s, z + 0.425), 0.041, iron, 6, 0.031);
      }
      B(q - 0.053, -0.24, z + 0.37, q + 0.053, 0.256, z + 0.428, iron);
      rod(v(q, 0.197, z + 0.413), v(q, 0.353, z + 0.981), 0.031, iron, 6);
      cord(
        [
          [-0.186, 0.454],
          [-0.262, 0.559],
          [-0.201, 0.657],
          [-0.124, 0.69],
          [0.163, 0.69],
          [0.242, 0.631],
        ].map(([d, h]) => [q, d, z + h]),
        iron,
        0.025,
        6,
      );
    }
  });
  for (let j = -n * 2; j <= n * 2; j++) {
    const u = j * 0.45;
    const p = x + u * Math.cos(a),
      q = y + u * Math.sin(a);
    block(p - 0.205, q - 0.205, p + 0.205, q + 0.205);
  }
}
export function lantern(x, y, z = 0.17) {
  const part = (a, b, r, t, m = iron, n = 8) => turn(x, y, a + z, b + z, r, t, m, n);
  for (const t of [
    [-0.095, 0.124, 0.189, 0.189],
    [0.124, 0.21, 0.167, 0.116],
    [0.21, 0.77, 0.111, 0.082],
    [0.76, 0.88, 0.114, 0.101],
    [0.88, 3.65, 0.073, 0.055],
    [3.64, 3.77, 0.121, 0.084],
    [3.77, 3.85, 0.084, 0.177],
    [3.85, 4.38, 0.158, 0.243, lamp, 6],
    [4.38, 4.44, 0.308, 0.308],
    [4.44, 4.65, 0.296, 0.069],
    [4.65, 4.77, 0.071, 0.019],
  ])
    part(...t);
  for (let i = 0; i < 6; i++) {
    const p = (r, h) => v(x + r * Math.cos((i * tau) / 6), y + r * Math.sin((i * tau) / 6), z + h);
    rod(p(0.177, 3.83), p(0.26, 4.4), 0.018, iron, 5);
  }
  emitter(v(x, y, 4.08 + z), 10, 23, 0xffdbac, 4);
  block(x - 0.074, y - 0.074, x + 0.074, y + 0.074);
}
