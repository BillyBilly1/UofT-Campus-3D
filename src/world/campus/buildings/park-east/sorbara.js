// Sorbara Hall. Counted from the west court, the municipal 2021
// photograph and 2024 orthophoto. Street gables group the room bays;
// the west gables already have their projection in the survey.
import {
  M,
  rod,
  quad,
  tri,
  shift,
  sash,
  reveal,
  segment,
  ring,
  v,
  Y,
  Z,
  letters,
  metal,
  light,
  ash,
  pale,
  lamp,
  bronze,
  pole,
} from './common.js';
import { block } from '../../../../engine/geometry/context.js';
import { objects, ObjectValue } from '../../../../simulation/campus/trail-grade.js';
import { Crimson, Budding } from '../../landscape/tree-sites.js';
const cream = new M(0xc7b293, 0.0215),
  sand = new M(0xb9ac96, 0.0216),
  copper = new M(0x62867a, 0.371),
  seam = new M(0x47403c, 0.218),
  slate = new M(0x514c4c, 0.249),
  alum = new M(0x706a69, 0.372),
  dark = new M(0x26303c, 0.316),
  pane = new M(0x454852, -6),
  gold = new M(0xcca853, 0.335),
  blue = new M(0x293976, 0.21);
const windows = {
  frame: alum,
  divisions: 2,
  transom: 0.561,
  sill: false,
  glass: pane,
  depth: 1.761,
  plane: -0.168,
  tint: 0x343230,
};
function sign() {
  const f = segment([1232.757, 199.199], [1232.704, 201.056]);
  const x = f.width / 2;
  f.ledge(0.084, f.width - 0.084, 0.662, 1.701, -0.137, 0.039, dark);
  for (const t of [0.02, f.width - 0.029]) f.ledge(t - 0.044, t + 0.044, 0.084, 1.711, -0.101, 0.059, metal);
  for (const z of [0.749, 1.341]) f.ledge(0.084, f.width - 0.084, z, z + 0.017, 0.027, 0.057, pale);
  letters(f, 'ST MICHAELS COLLEGE', x, 1.548, 1.269, 0.069, 0.071, pale);
  letters(f, 'UNIVERSITY OF TORONTO', x, 1.439, 1.286, 0.067, 0.071, pale);
  letters(f, 'SORBARA HALL', x, 1.143, 1.223, 0.089, 0.071, pale);
  letters(f, 'STUDENT RESIDENCE', x, 1.008, 1.167, 0.069, 0.071, pale);
  letters(f, '70 ST JOSEPH STREET', x, 0.812, 1.269, 0.065, 0.071, pale);
  block(1232.65, 199.147, 1232.914, 201.116);
}
function entrance(f, x, z) {
  f.ledge(x - 1.75, x + 1.721, 0.072, 0.182, -0.511, 3.128, ash);
  f.ledge(x - 1.267, x + 1.253, 0.088, 0.182, 3.091, 9.846, ash);
  for (const s of [-1, 1]) {
    const u = x + s * 1.53;
    f.ledge(u - 0.436, u + 0.434, z, 4.668, -0.148, 0.083, light);
    for (let k = 0; k < 7; k++) {
      const a = u - 0.411,
        b = u + 0.411,
        t = 0.209 + k * 0.591;
      f.ledge(a, b, t, t + 0.578, 0.078, 0.119, k % 3 ? pale : light);
    }
    f.ledge(u - 0.141, u + 0.148, 2.13, 2.862, 0.074, 0.231, metal);
    f.ledge(u - 0.102, u + 0.105, 2.164, 2.815, 0.212, 0.299, lamp);
    f.ledge(x + s * 1.041 - 0.077, x + s * 1.041 + 0.077, 0.144, 3.01, -0.309, 0.218, sand);
    const p = f.at(x + s * 1.541, 0, 0.453);
    rod(v(p.x, p.y, 0.196), v(p.x, p.y, 0.874), 0.173, metal, 10, 0.253);
  }
  f.ledge(x - 1.173, x + 1.176, 2.941, 4.707, -0.159, 0.173, light);
  // Low-curvature lintel, flanked transom and glazing bars.
  for (let j = 0; j < 10; j++) {
    const a = (i) => f.at(x - 1.231 + i * 0.2462, 2.941 + 0.103 * Math.sin((i * Math.PI) / 10), 0.193);
    rod(a(j), a(j + 1), 0.107, sand, 5);
  }
  reveal(f, x - 0.977, x + 0.977, 0.182, 2.921, {
    ...windows,
    divisions: 1,
    transom: 0.819,
    depth: 3.614,
    plane: -0.411,
    blind: false,
  });
  for (const s of [-1, 1]) {
    const u = x + s * 0.529;
    f.ledge(u - 0.045, u + 0.043, 0.181, 2.485, -0.412, -0.31, alum);

    f.ledge(u - 0.048, u + 0.05, 0.181, 2.556, -0.327, -0.255, alum);
  }
  for (const re of [1.089, 1.722]) f.ledge(x - 0.958, x + 0.977, re, re + 0.041, -0.396, -0.322, alum);
  f.ledge(x - 0.552, x + 0.553, 0.184, 0.547, -0.412, -0.292, alum);
  f.ledge(x - 0.956, x + 0.957, 2.515, 2.939, -0.408, -0.327, dark);
  letters(f, 'SORBARA HALL', x, 2.727, 1.026, 0.076, -0.316, pale);
  letters(f, '70 ST JOSEPH STREET', x, 2.604, 1.229, 0.067, -0.316, pale);
  rod(f.at(x - 0.399, 1.116, -0.189), f.at(x - 0.399, 1.51, -0.189), 0.027, metal, 7);
  // Only the silhouette and colours of the shield are represented.
  f.ledge(x - 0.784, x + 0.786, 3.264, 4.631, 0.164, 0.239, sand);
  const a = (i) => f.at(x + 0.563 * Math.cos((Math.PI * i) / 8), 3.964 + 0.562 * Math.sin((Math.PI * i) / 8), 0.282);
  for (let j = 0; j < 16; j++) {
    tri(a(j + 1), a(j), f.at(x, 3.964, 0.284), pale);
    rod(a(j), a(j + 1), 0.037, gold, 5);
  }
  for (const [d, r, m] of [
    [0.303, 0.323, gold],
    [0.319, 0.261, blue],
  ]) {
    f.panel(x - r, x + r, 3.838, 3.887 + r, d, m);
    tri(f.at(x + r, 3.856, d), f.at(x - r, 3.856, d), f.at(x, 3.847 - r, d), m);
  }
  f.panel(x - 0.031, x + 0.031, 3.823, 4.121, 0.329, gold);
  f.panel(x - 0.171, x + 0.171, 3.977, 4.034, 0.329, gold);
  sign();
}
// True opening in the cheek rather than glass placed on the brick.
function lodging(f, l, r, z, h, gable, door) {
  const s = (l + r) / 2;
  const rows = [
    [1.116, 0.261, 0.954],
    [5.081, 2.431, 4.463],
    [9.372, 6.601, 8.613],
    [h, 10.986, 12.951],
  ];
  let last = z;
  for (const [t, lo, hi] of rows) {
    if (door && lo < 5) {
      last = t;
      continue;
    }
    const wide = gable && lo > 1;
    const a = wide ? l + 0.412 : l,
      b = wide ? r - 0.416 : r;
    if (wide) {
      f.panel(l, a, last, t, 0, cream);
      f.panel(b, r, last, t, 0, cream);
    }
    const ratio = wide ? 0.789 : lo < 1 ? 0.302 : 0.366;
    sash(f, a, b, last, t, lo, hi, cream, wide ? light : sand, {
      ...windows,
      divisions: lo < 1 ? 1 : 2,
      head: true,
      ratio,
      jamb: wide,
    });
    if (wide) {
      for (const u of [s - (b - a) * ratio * 0.5, s + (b - a) * ratio * 0.5, s])
        f.ledge(u - 0.071, u + 0.071, lo - 0.063, hi + 0.045, -0.169, 0.117, light);
    }
    last = t;
  }
  if (door) {
    const a = s - 1.963,
      b = s + 1.963;
    f.panel(l, a, z, 5.081, 0, cream);
    f.panel(b, r, z, 5.081, 0, cream);
    f.panel(a, b, 4.659, 5.081, 0, cream);
    entrance(f, s, z);
  } else f.ledge(l, r, z, 0.21, -0.156, 0.096, sand);
}
function roofEdge(f, a, b, z, high, d) {
  const x = (a + b) * 0.5;
  const tip = f.at(x, high, 0.149),
    p = f.at(x, high, -d);
  for (const u of [a, b]) {
    const e = f.at(u, z, 0.157),
      w = f.at(u, z, -d);
    const q = [e, tip, p, w];
    quad(...(u === a ? q.reverse() : q), slate);
    rod(e, tip, 0.071, alum, 5);
  }
  rod(tip, p, 0.05, alum, 5);
}
function peak(f, x, w, h, d) {
  // The upper pair sits in a taller gable face than the roof lights.
  const a = x - w / 2,
    b = x + w / 2,
    z = h - 0.198,
    t = h + 1.786,
    y = h + 4.604;
  for (const [u, v] of [
    [a, x],
    [x, b],
  ])
    sash(f, u, v, z, t, h + 0.191, t - 0.138, cream, null, { ...windows, ratio: 0.465, divisions: 1, transom: 0.507 });
  for (const u of [a, b]) f.ledge(u - 0.034, u + 0.029, z, t, -3.715, 0.041, cream);
  f.wedge(a, b, t, y, 0.004, cream);
  roofEdge(f, a - 0.121, b + 0.121, t - 0.052, y + 0.089, d);
  for (const p of [a + 0.459, b - 0.452]) {
    rod(f.at(p, 13.136, 0.519), f.at(p, 13.872, 0.043), 0.058, seam, 6);
  }
  f.ledge(a + 0.421, b - 0.431, 13.12, 13.412, -0.161, 0.347, copper);
  for (let i = 0; i < 4; i++)
    f.ledge(a + 0.398, b - 0.393, 13.376 + 0.122 * i, 13.502 + 0.122 * i, -0.161, 0.569 - 0.121 * i, slate);
}
function dormer(f, x, h) {
  const g = shift(f, 0.211),
    a = x - 0.861,
    b = x + 0.861,
    top = h + 1.432,
    y = h + 2.716;
  sash(g, a, b, h - 0.064, top, h + 0.076, top - 0.083, alum, null, {
    ...windows,
    ratio: 0.811,
    transom: 0.504,
    divisions: 1,
    plane: -0.137,
    depth: 0.417,
  });
  for (const u of [a, b]) g.ledge(u - 0.063, u + 0.054, h - 0.131, top, -1.759, 0.057, alum);
  g.wedge(a, b, top, y, 0.036, alum);
  g.ledge(a - 0.055, b + 0.074, top - 0.082, top + 0.032, -0.063, 0.121, metal);
  roofEdge(g, a - 0.096, b + 0.088, top - 0.064, y + 0.07, 3.273);
  for (let i = 0; i < 8; i++) {
    const a = (j) =>
      g.at(x + 0.169 * Math.cos((Math.PI * j) / 4), top + 0.412 + 0.166 * Math.sin((Math.PI * j) / 4), 0.061);
    tri(a(i + 1), a(i), g.at(x, top + 0.412, 0.061), seam);
  }
}
function longWing(f, z, h, peaks, lights) {
  const w = f.width;
  let a = 0;
  for (const mid of [...peaks, w + 2.756]) {
    const b = mid - 2.756;
    if (b > a) {
      const bays = lights.filter((t) => t > a && t < b).length || 1;
      for (let i = 0; i < bays; i++)
        lodging(f, a + ((b - a) * i) / bays, a + ((b - a) * (i + 1)) / bays, z, h, false, false);
      f.ledge(a, b, h - 0.188, h + 0.049, -0.098, 0.231, alum);
    }
    if (mid > w) break;
    const g = shift(f, 0.793, b, b + 5.512);
    for (const t of [b, b + 5.512]) f.ledge(t - 0.059, t + 0.057, z, h + 0.11, -0.141, 0.796, cream);
    lodging(g, 0, 2.756, z, h, true, false);
    lodging(g, 2.756, 5.512, z, h, true, false);
    peak(g, 2.756, 5.512, h, 6.291);
    a = b + 5.512;
  }
  for (const t of lights) dormer(f, t, h);
}
export function sorbara(f, z, h) {
  const w = f.width,
    west = f.n.x < -0.94,
    east = f.n.x > 0.94;
  if (w < 1.76) {
    f.panel(0, w, z, h, 0, cream);
    return;
  }
  if (f.n.y < -0.94 && w > 43)
    return longWing(f, z, h, [8.542, 22.706, 37.189], [3.051, 13.767, 17.461, 27.887, 31.487, 42.338]);
  if (east && w > 30) return longWing(f, z, h, [6.831, 24.962], [2.016, 11.784, 15.741, 19.741, 29.811]);
  if (f.n.y > 0.94) {
    if (w > 22) return longWing(f, z, h, [3.463, 14.826], [9.069, 20.199]);
    if (w > 18) return longWing(f, z, h, [], [2.561, 6.199, 9.953, 13.618, 17.273]);
    return longWing(f, z, h, [7.056], [2.347]);
  }
  if (west && w > 12) {
    const x = w / 2;
    for (const [a, b] of [
      [0, x - 2.168],
      [x - 2.168, x + 2.168],
      [x + 2.168, w],
    ])
      lodging(f, a, b, z, h, false, a > 0 && b < w);
    for (const t of [x - 4.026, x, x + 4.026]) dormer(f, t, h);
  } else if (west && w > 5 && w < 7) {
    lodging(f, 0, w / 2, z, h, true, false);
    lodging(f, w / 2, w, z, h, true, false);
    peak(f, w / 2, w, h, 6.263);
    return;
  } else if (w > 9) {
    for (let i = 0; i < 3; i++) lodging(f, (i * w) / 3, ((i + 1) * w) / 3, z, h, false, false);
    f.wedge(0, w, h, h + 5.736, 0, cream);
  } else {
    lodging(f, 0, w, z, h, false, false);
    dormer(f, w / 2, h);
  }
  f.ledge(0, w, h - 0.174, h + 0.041, -0.117, 0.23, alum);
  for (const u of [0.114, w - 0.124]) rod(f.at(u, 0.233, 0.086), f.at(u, h, 0.086), 0.053, alum, 6);
}
function roof(f, w, h) {
  roofEdge(f, 0, w, h, h + 5.748, f.o.y < 190 ? 46.435 : 20.18);
}
export function sorbaraRoof() {
  const h = 13.947;
  roof(segment([1227.2, 169.964], [1227.066, 181.822]), 11.891, h);
  roof(segment([1233.907, 213.212], [1233.699, 224.953]), 11.839, h);
  // Broad central ridge meets the east–west ranges, rather than
  // terminating in two free-standing hips.
  const f = segment([1238.206, 175.824], [1237.627, 219.117]);
  for (const [a, b] of [
    [-0.147, 6.136],
    [6.136, 12.487],
  ]) {
    const z = (d) => (Math.abs(d - 6.136) < 0.1 ? 19.734 : h);
    quad(f.at(0, z(a), -a), f.at(0, z(b), -b), f.at(f.width, z(b), -b), f.at(f.width, z(a), -a), slate);
  }
  const x = 1244.117,
    y = 197.764;
  for (const [lo, hi, r, m] of [
    [18.457, 20.632, 0.849, seam],
    [20.516, 22.092, 0.774, metal],
    [21.985, 22.218, 0.973, alum],
  ])
    pole(x, y, lo, hi, r, m, 8);
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4,
      u = x + 0.784 * Math.cos(a),
      t = y + 0.784 * Math.sin(a);
    pole(u, t, 20.519, 22.112, 0.068, alum, 6);
    for (let j = 0; j < 2; j++)
      rod(
        v(u, t, 20.726 + j * 0.474),
        v(x + 0.784 * Math.cos(a + Math.PI / 4), y + 0.784 * Math.sin(a + Math.PI / 4), 20.726 + j * 0.474),
        0.019,
        bronze,
        5,
      );
  }
  rod(v(x, y, 22.149), v(x, y, 22.49), 1.079, alum, 8, 0.793);
  rod(v(x, y, 22.488), v(x, y, 24.74), 0.795, alum, 8, 0.079);
  pole(x, y, 24.436, 25.763, 0.034, metal, 7);
  rod(v(x, y - 0.386, 25.296), v(x, y + 0.386, 25.296), 0.033, metal, 6);
  ring(v(x, y, 25.296), Y, Z, 0.197, 0.018, metal, 12);
  objects.push(new ObjectValue(1, 1233.491, 201.782, 0.087, 0, Budding, 6.176));
  objects.push(new ObjectValue(1, 1235.031, 192.431, 0.087, 0, Crimson, 7.84));
}
