// Dated facade evidence: Signet / Oct 2025 for the upper concrete
// elevation and court. Typist's June 2026 repaint announcement governs
// the colour of the formerly green ground floor. No vintage logo is
// assumed to be legible at the scale of these windows.
import {
  B,
  M,
  v,
  X,
  Y,
  Z,
  tri,
  rod,
  pipe,
  panel,
  line,
  ellipse,
  ink,
  zinc,
  cream,
  oak,
  iron,
  ash,
  stone,
  lead,
  lamp,
  paint,
  brass,
} from '../spadina-link/detail.js';
import { block } from '../../../engine/geometry/context.js';
import { soil, concrete, timber } from '../spadina-north/parts.js';
import { edgeLots } from './edge-lots.js';
const ivory = new M(0xdbd8d1, 0.0216),
  black = new M(0x232836, 0.397),
  amber = new M(0xe6702f, 0.322),
  spruce = new M(0x57815b, 0.281),
  grey = new M(0x898781, 0.349),
  shade = new M(0x9eaba1, 0.31),
  ashwood = new M(0xac7349, 0.0218),
  cover = new M(0xf2eade, 0.468);
function blind(l, r, z, t, m) {
  panel(l, r, 0.287, z, t, m);
  panel(l, r, 0.263, z, z + 0.042, ink);
}
export function ribbons(w, h, open) {
  for (const [a, b, l, r, n] of [
    [0, 5.476, 2.617, 5.088, 2],
    [5.476, 9.667, 6.051, 9.037, 2],
    [9.667, w, 10.194, 12.491, 2],
  ]) {
    open(a, b, 2.997, h, l, r, 5.468, 6.726, ivory, black, n, stone, 1.973, lead);
    B(l, 0.027, 5.868, r, 0.168, 5.912, iron);
    for (let u = l + 0.612; u < r - 0.235; u += 0.681) B(u, 0.047, 5.506, u + 0.024, 0.163, 5.891, zinc);
    for (const u of [l + 0.272, r - 0.411]) B(u, 0.562, 5.552, u + 0.115, 1.103, 5.949, concrete);
    if (a === 0) {
      blind(l, l + 1.641, 6.027, 6.703, shade);
      blind(l + 1.676, r, 5.521, 6.676, paint.indigo);
    } else if (b === w) {
      blind(l, l + 0.959, 5.534, 6.628, paint.indigo);
      blind(l + 1.042, r, 5.798, 6.639, shade);
    } else blind(l + 0.059, r - 0.047, 6.113, 6.704, iron);
  }
  // Four vertical navy lines return into two horizontal lintel ribbons.
  for (const x of [5.223, 5.613, 9.315, 9.705]) {
    B(x, -0.052, 2.824, x + 0.161, 0.013, h - 0.049, black);
    B(x + 0.024, -0.128, 2.673, x + 0.146, 0.029, 2.901, ivory);
    B(x + 0.036, -0.154, 2.648, x + 0.138, -0.051, 2.711, lamp);
  }
  for (const t of [h - 0.428, h - 0.185]) panel(2.434, 12.756, -0.059, t, t + 0.121, black);
  for (const x of [0.571, 13.424]) B(x, -0.179, h - 0.593, x + 1.232, 0.011, h - 0.529, lead);
  for (const x of [1.153, 2.864, 4.64, 7.272, 8.644, 10.57, 12.497, 13.73]) {
    B(x - 0.037, -0.058, 5.284, x + 0.037, 0.025, 5.366, iron);
    panel(x - 0.017, x + 0.011, -0.016, 4.844, 5.279, stone);
  }
}
function planter(a, b) {
  B(a, -5.014, 0.138, b, -4.578, 0.866, timber);
  B(a - 0.027, -5.039, 0.823, b + 0.024, -4.564, 0.917, ashwood);
  B(a + 0.044, -4.977, 0.91, b - 0.036, -4.617, 0.936, soil);
  for (let x = a + 0.034; x < b - 0.058; x += 0.137) B(x, -5.033, 0.169, x + 0.123, -4.976, 0.861, ashwood);
  for (let x = a + 0.284; x < b - 0.116; x += 0.499) {
    for (const u of [-0.093, 0.048, 0.115])
      rod(v(x, -4.732, 0.923), v(x + u, -4.826, 1.084), 0.073, spruce, 5, 0.019);
    rod(v(x, -4.82, 1.061), v(x, -4.814, 1.131), 0.063, paint.red, 6);
  }
}
function bench(x, y, w) {
  B(x - w / 2, y - 0.201, 0.171, x - w / 2 + 0.153, y + 0.201, 0.546, lead);
  B(x + w / 2 - 0.154, y - 0.201, 0.171, x + w / 2, y + 0.201, 0.546, lead);
  for (const p of [y - 0.214, y - 0.061, y + 0.091])
    B(x - w / 2 - 0.024, p, 0.536, x + w / 2 + 0.022, p + 0.14, 0.618, ashwood);
}
export function coffeeCourt(w, i) {
  const ring = edgeLots[357464][1],
    o = v(...ring[i]),
    u = v(...ring[i + 1])
      .sub(o)
      .unit(),
    k = Z.cross(u);
  for (const [a, b] of [
    [0.095, 4.48],
    [10.417, w - 0.1],
  ]) {
    const left = a === 0.095,
      p = left ? a : b;
    planter(a, b);
    B(p - 0.03, -4.934, 0.166, p + 0.037, -0.033, 1.493, timber);
    for (let j = 0; j < 29; j++)
      B(p - 0.066, -4.816 + j * 0.163, 0.179, p + 0.072, -4.661 + j * 0.163, 1.496, ashwood);
    B(p - 0.073, -4.873, 1.488, p + 0.077, -0.048, 1.538, oak);
    const from = o.add(u.scale(a)).sub(k.scale(5.015)),
      to = o.add(u.scale(b));
    block(from.x, from.y, to.x, to.y);
    pipe(p, -3.721, 1.484, 2.714, 0.027, iron, 6);
    rod(v(p, -3.721, 2.697), v(p + 0.596 * (left ? 1 : -1), -0.016, 2.924), 0.011, lead, 4);
    for (let j = 0; j < 9; j++)
      pipe(
        p + (left ? 1 : -1) * 0.06 * j,
        -3.721 + j * 0.39,
        2.561 + j * 0.024,
        2.715 + j * 0.024,
        0.031,
        lamp,
        6,
      );
  }
  for (const [x, y, w] of [
    [3.204, -0.351, 2.328],
    [11.447, -0.34, 2.729],
    [3.317, -3.712, 1.872],
  ])
    bench(x, y, w);
  for (const [x, y] of [
    [2.147, -2.47],
    [4.628, -1.977],
    [10.064, -1.777],
    [13.134, -3.136],
  ]) {
    B(x - 0.038, y - 0.064, 0.158, x + 0.047, y + 0.057, 0.849, iron);
    B(x - 0.442, y - 0.319, 0.823, x + 0.414, y + 0.342, 0.893, oak);
    for (const p of [x - 0.68, x + 0.638]) {
      B(p - 0.116, y - 0.146, 0.164, p + 0.127, y + 0.157, 0.561, iron);
      B(p - 0.186, y - 0.21, 0.55, p + 0.191, y + 0.209, 0.607, shade);
      B(p - 0.185, y + 0.124, 0.569, p + 0.188, y + 0.221, 0.967, shade);
    }
  }
  // One ivory octagonal umbrella on the west half.
  const x = 2.956,
    y = -2.238;
  pipe(x, y, 0.172, 2.966, 0.027, iron, 6);
  const peak = v(x, y, 3.12);
  for (let j = 0; j < 8; j++) {
    const at = (i) =>
      v(x + 1.319 * Math.cos((Math.PI * i) / 4), y + 1.319 * Math.sin((Math.PI * i) / 4), 2.658);
    tri(peak, at(j), at(j + 1), cover);
    tri(peak, at(j + 1), at(j), cream);
    rod(v(x, y, 2.842), at(j), 0.014, ivory, 4);
  }
  pipe(11.732, -2.727, 0.198, 0.539, 0.442, iron, 10);
  pipe(11.732, -2.727, 0.534, 0.566, 0.486, black, 10);
  pipe(11.732, -2.727, 0.565, 0.591, 0.388, ashwood, 10);
  // freestanding directory at the outer west edge of the forecourt
  const q = 0.313;
  for (const p of [q, q + 2.364]) B(p - 0.068, -13.989, 0.124, p + 0.072, -13.843, 4.487, iron);
  B(q, -13.964, 1.269, q + 2.372, -13.827, 4.404, black);
  for (const z of [1.779, 2.428, 3.077]) panel(q + 0.061, q + 2.347, -13.97, z, z + 0.027, ivory);
  line('390', q + 1.18, -13.976, 1.401, 0.742, 0.283, ivory);
  line('TYPIST', q + 1.18, -13.976, 3.686, 1.988, 0.34, ivory);
  line('STUDIOS', q + 1.18, -13.976, 3.306, 1.531, 0.208, ivory);
  const a = o.add(u.scale(q)).sub(k.scale(13.983)),
    b = o.add(u.scale(q + 2.381)).sub(k.scale(13.814));
  block(a.x, a.y, b.x, b.y);
}
export function door(open, w, i, approach) {
  const x = 7.488;
  open(0, 5.979, 0.064, 2.997, 2.61, 4.872, 0.303, 2.846, amber, cream, 1, stone, 4.437, paint.wine);
  open(5.979, 8.959, 0.066, 2.997, 6.114, 8.871, 0.211, 2.868, amber, black, 3, stone, 4.07, lead);
  open(8.959, w, 0.082, 2.997, 10.069, 12.664, 0.362, 2.874, amber, cream, 1, stone, 4.57, paint.wine);
  B(x + 0.213, -0.006, 0.998, x + 0.289, 0.16, 1.472, zinc);
  B(x - 0.523, 0.007, 0.186, x + 0.521, 0.162, 0.37, zinc);
  B(x - 0.534, -0.136, 0.092, x + 0.547, 0.121, 0.227, stone);
  B(x - 0.36, 0.013, 1.833, x + 0.36, 0.118, 2.13, ink);
  line('TYPIST', x, 0.007, 1.903, 0.633, 0.14, ivory);
  for (const p of [6.383, 8.425]) {
    B(p - 0.174, 0.056, 0.68, p + 0.174, 0.128, 1.182, p === 6.383 ? paint.orange : cream);
    for (const t of [0.769, 0.844, 0.922, 1.061]) panel(p - 0.136, p + 0.136, 0.05, t, t + 0.011, black);
  }
  approach(357464, i, x, 1.918, 0.128);
  for (const p of [1.188, 5.428, 9.41, 13.469]) {
    B(p - 0.066, -0.274, 2.611, p + 0.074, 0.014, 2.787, iron);
    B(p - 0.13, -0.322, 2.581, p + 0.138, -0.124, 2.717, cream);
    B(p - 0.101, -0.302, 2.551, p + 0.117, -0.151, 2.598, lamp);
  }
  for (const x of [3.121, 3.883, 4.567]) {
    B(x - 0.294, 1.181, 0.303, x + 0.313, 1.917, 0.934, timber);
    B(x - 0.307, 1.124, 0.928, x + 0.337, 1.918, 0.987, oak);
    pipe(x, 1.413, 1.856, 2.845, 0.015, iron, 5);
    pipe(x, 1.413, 1.825, 2.055, 0.136, brass, 8);
  }
  B(10.417, 1.163, 0.372, 12.44, 1.962, 1.149, ashwood);
  B(10.326, 1.084, 1.145, 12.514, 1.984, 1.226, cream);
  B(11.539, 1.367, 1.204, 12.197, 1.844, 1.649, iron);
  B(11.484, 1.293, 1.622, 12.25, 1.85, 1.756, zinc);
  for (const p of [2.944, 4.163, 10.487, 11.796]) {
    B(p - 0.41, 3.85, 1.336, p + 0.416, 3.979, 2.359, oak);
    panel(p - 0.375, p + 0.374, 3.837, 1.406, 2.28, p < 4 ? shade : paint.orange);
  }
}
export function vents(h) {
  for (const [x, y] of [
    [-192.226, 1587.473],
    [-192.134, 1598.773],
    [-191.997, 1609.397],
  ]) {
    B(x - 0.771, y - 0.781, h + 0.03, x + 0.778, y + 0.792, h + 0.223, iron);
    for (const s of [-1, 1]) {
      const a = v(x, y - 0.759, h + 0.758),
        b = v(x, y + 0.767, h + 0.758),
        c = v(x + 0.754 * s, y + 0.767, h + 0.231),
        d = v(x + 0.754 * s, y - 0.759, h + 0.231);
      if (s > 0) {
        tri(a, d, c, clearGlass);
        tri(a, c, b, clearGlass);
      } else {
        tri(a, b, c, clearGlass);
        tri(a, c, d, clearGlass);
      }
      rod(a, d, 0.049, cream, 5);
      rod(b, c, 0.047, cream, 5);
    }
    rod(v(x, y - 0.822, h + 0.747), v(x, y + 0.815, h + 0.747), 0.049, cream, 5);
  }
  for (const [x, y] of [
    [-188.239, 1593.464],
    [-188.239, 1604.137],
    [-188.205, 1611.52],
    [-188.294, 1617.644],
    [-193.46, 1618.34],
  ]) {
    B(x - 0.7, y - 0.714, h, x + 0.708, y + 0.716, h + 0.184, lead);
    B(x - 0.64, y - 0.659, h + 0.157, x + 0.642, y + 0.667, h + 0.338, ivory);
  }
  for (const y of [1584.917, 1596.138, 1608.521]) {
    pipe(-185.417, y, h, h + 0.587, 0.356, ash, 8);
    pipe(-185.417, y, h + 0.564, h + 0.693, 0.417, zinc, 8);
  }
  for (const [a, b] of [
    [
      [-193.698, 1584.483],
      [-193.698, 1606.529],
    ],
    [
      [-193.698, 1594.692],
      [-197.143, 1594.692],
    ],
    [
      [-193.698, 1606.529],
      [-191.126, 1606.529],
    ],
  ])
    rod(v(...a, h + 0.081), v(...b, h + 0.081), 0.043, paint.yellow, 6);
}
const clearGlass = new M(0x859da6, 0.392);
