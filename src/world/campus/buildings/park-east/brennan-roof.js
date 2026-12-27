// City 2024 ortho. One east-west ridge, projecting south gables, five and
// seven dormers. The service wing and diagonal refectory are flat-roofed.
import { M, B, v, tri, quad, rod, pole, segment, mix, pair, metal, zinc, light, sash } from './common.js';
import { field, dressed, copper, coping } from './brennan-stone.js';
const slate = new M(0x77777a, 0.28),
  course = new M(0x545653, 0.29),
  lead = new M(0x414747, 0.38),
  foil = new M(0xa9aaa5, 0.56);
function pitched(a, b, c, d, n) {
  // From eave a-b to ridge d-c. Clip each slate course to the hip/valley.
  const normal = b.sub(a).cross(d.sub(a)).unit();
  const lift = normal.scale(normal.z > 0 ? 0.026 : -0.026);
  function side(p, q, r, s, m) {
    if (normal.z > 0) quad(p, q, r, s, m);
    else quad(s, r, q, p, m);
  }
  side(a, b, c, d, slate);
  for (let j = 0; j < n; j++) {
    const t = j / n,
      w = (j + 0.78) / n;
    const p = mix(a, d, t),
      q = mix(b, c, t);
    side(
      p.add(lift),
      q.add(lift),
      mix(b, c, w).add(lift.scale(0.24)),
      mix(a, d, w).add(lift.scale(0.24)),
      j % 7 === 3 ? new M(0x717172, 0.31) : slate,
    );
    side(p, q, q.add(lift), p.add(lift), course);
  }
}
export function peak(f, z, high, cross = false, filled = 0) {
  const w = f.width,
    m = w / 2,
    p = f.at(m, high, 0.048);
  const start = filled || z;
  const dx = (m * (start - z)) / (high - z);
  tri(f.at(w - dx, start), f.at(dx, start), f.at(m, high), field);
  for (let j = 0; start + j * 0.417 < high - 0.27; j++) {
    const t = start + j * 0.417;
    const r = (m * (high - t - 0.41)) / (high - z);
    for (let x = m - r; x < m + r - 0.257; x += 1.27) {
      const k = Math.floor((x + f.o.x) * 17 + j * 13);
      if (k % 4 === 0)
        f.panel(x + 0.012, Math.min(x + 1.239, m + r), t + 0.036, t + 0.371, 0.023, k % 3 === 0 ? coping : dressed);
    }
  }
  for (const a of [0, w]) {
    const edge = f.at(a, z, 0.048);
    rod(edge, p, 0.128, dressed, 6);
    rod(f.at(a, z - 0.117, 0.113), f.at(m, high - 0.144, 0.114), 0.043, coping, 5);
    f.ledge(a - 0.118, a + 0.118, z - 0.693, z + 0.197, -0.211, 0.122, dressed);
  }
  if (cross) {
    f.ledge(m - 0.122, m + 0.122, high - 0.072, high + 0.307, -0.173, 0.136, dressed);
    f.ledge(m - 0.064, m + 0.064, high + 0.278, high + 1.059, -0.074, 0.079, dressed);
    f.ledge(m - 0.326, m + 0.326, high + 0.737, high + 0.853, -0.082, 0.084, dressed);
    for (const u of [m - 0.315, m + 0.315])
      f.ledge(u - 0.044, u + 0.044, high + 0.716, high + 0.889, -0.094, 0.093, coping);
  }
}
function dormer(x, s) {
  const y = s === 1 ? 269.932 : 259.093,
    z = 13.518,
    h = 15.68;
  const f = segment([x - s * 1.032, y], [x + s * 1.032, y]);
  sash(f, 0, f.width, z, h, z + 0.342, h - 0.18, light, dressed, {
    ratio: 0.853,
    divisions: 2,
    depth: 0.63,
    blind: false,
    frame: lead,
    transom: 0.515,
  });
  for (const x of [0.577, 1.487]) f.panel(x - 0.016, x + 0.016, z + 0.342, h - 0.19, -0.119, coping);
  f.ledge(f.width / 2 - 0.038, f.width / 2 + 0.038, z + 0.29, h - 0.16, -0.174, 0.054, dressed);
  for (const i of [0, f.width]) {
    const p = f.at(i, z + 0.088),
      q = f.at(i, h),
      r = f.at(i, h + 0.452, -2.55);
    const face = [p, q, r, f.at(i, z + 0.181, -2.55)];
    quad(...(i === 0 ? face.reverse() : face), course);
  }
  pitched(f.at(0, h, 0.123), f.at(f.width, h, 0.123), f.at(f.width, h + 0.453, -2.55), f.at(0, h + 0.453, -2.55), 9);
  f.ledge(-0.105, f.width + 0.105, h - 0.119, h + 0.033, -0.215, 0.155, copper);
}
function flatWorks() {
  const pipe = [v(1184.48, 271.33, 8.34), v(1207.34, 271.29, 8.35), v(1213.31, 271.22, 8.38)];
  const feed = [v(1207.34, 271.29, 8.35), v(1207.38, 276.12, 8.34), v(1215.07, 280.94, 8.34), v(1215.71, 280.94, 8.34)];
  for (const run of [pipe, feed]) {
    for (let i = 1; i < run.length; i++) {
      const p = run[i - 1],
        q = run[i],
        n = Math.ceil(q.sub(p).len() / 1.13);
      rod(p, q, 0.316, foil, 10);
      for (let t = 0; t < n; t++) {
        const a = mix(p, q, t / n);
        rod(a, a.add(q.sub(p).unit().scale(0.067)), 0.339, zinc, 8);
        if (t % 3 === 0) B(a.x - 0.181, a.y - 0.211, 7.357, a.x + 0.193, a.y + 0.183, 8.115, metal);
      }
    }
  }
  for (const [x, y] of [
    [1187.2, 274.63],
    [1191.71, 274.33],
    [1195.3, 274.31],
    [1199.62, 274.56],
    [1196.74, 289.72],
    [1199.14, 284.16],
    [1202.3, 274.63],
  ]) {
    pole(x, y, 7.354, 7.535, 0.428, lead, 10);
    pole(x, y, 7.533, 8.063, 0.294, foil, 10);
    pole(x, y, 7.945, 8.074, 0.324, metal, 10);
    pole(x, y, 8.067, 8.202, 0.413, foil, 10);
  }
  for (const x of [1190.7, 1194.17, 1197.44, 1203.22, 1209.65]) {
    B(x - 0.544, 275.52, 7.321, x + 0.544, 276.33, 7.611, zinc);
    B(x - 0.443, 275.61, 7.609, x + 0.448, 276.22, 7.668, foil);
  }
  for (const [x, y] of [
    [1218.1, 295.13],
    [1219.3, 296.33],
  ]) {
    B(x - 0.773, y - 0.797, 9.677, x + 0.744, y + 0.774, 10.493, metal);
    for (let j = 0; j < 9; j++)
      B(x - 0.761, y - 0.752 + j * 0.171, 10.493, x + 0.736, y - 0.685 + j * 0.171, 10.551, zinc);
  }
  // Raised copper curb surrounding the square hall.
  for (const [p, q] of [
    [
      [1189.7, 300.73],
      [1201.71, 312.7],
    ],
    [
      [1201.71, 312.7],
      [1213.88, 300.88],
    ],
    [
      [1213.88, 300.88],
      [1201.87, 288.81],
    ],
    [
      [1201.87, 288.81],
      [1189.7, 300.73],
    ],
  ]) {
    const f = segment(p, q);
    f.ledge(-0.027, f.width + 0.027, 11.268, 11.713, -0.17, 0.094, copper);
    for (let i = 0; i < 26; i++) {
      const u = (i * f.width) / 26;
      f.ledge(u, u + 0.029, 11.29, 11.746, -0.053, 0.124, lead);
    }
  }
}
export function brennanRoof() {
  const a = v(1182.356, 257.842, 13.12),
    b = v(1221.92, 257.684, 13.12),
    c = v(1221.946, 264.376, 19.37),
    d = v(1182.346, 264.293, 19.37);
  const e = v(1182.395, 270.842, 13.121),
    g = v(1221.924, 270.867, 13.121);
  pitched(a, b, c, d, 34);
  pitched(e, g, c, d, 34);
  rod(d, c, 0.117, copper, 8);
  peak(segment([1221.946, 270.867], [1221.92, 257.684]), 13.08, 19.37);
  B(1194.29, 257.77, 13.039, 1213.79, 258.56, 13.119, copper);
  for (const [x, y, w] of [
    [1190.03, 257.26, 8.701],
    [1217.735, 254.4, 8.111],
  ]) {
    const p = v(x, y - 0.083, 19.389),
      q = v(x, 264.365, 19.389);
    for (const s of pair) {
      const l = v(x + (s * w) / 2, y - 0.076, 13.131),
        r = v(x + (s * w) / 2, 257.874, 13.131);
      pitched(l, r, q, p, 31);
      rod(r, q, 0.083, copper, 7);
    }
    rod(p, q, 0.106, copper, 7);
  }
  for (let i = 0; i < 5; i++) dormer(1196.39 + i * 3.82, -1);
  for (let i = 0; i < 7; i++) dormer(1187.24 + i * 3.99, 1);
  flatWorks();
}
