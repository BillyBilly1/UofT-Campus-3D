// Southwest corner, Madison and Davenport. C8078000 documents the
// structure before Louf. The illuminated lowercase mast, pale dining
// room, terracotta floor and front lights use February 2025 photographs.
import {
  B,
  M,
  v,
  Z,
  quad,
  tri,
  span,
  perimeter,
  plate,
  rod,
  panel,
  ring,
  pipe,
  arc,
  hip,
  glazing,
  chalk,
  iron,
  ink,
  stone,
  cream,
  oak,
  lead,
  brass,
  lamp,
} from '../spadina-link/detail.js';
import { gable, concrete, band, timber, slate, shingles, soil } from '../spadina-north/parts.js';
import { shrub, border, species } from '../spadina-north/gardens-detail.js';
import { opening } from './brunswick-corner.js';
import { porch, light, setts } from './davenport-office.js';
import { plum, shale, tar } from './details.js';
const grey = new M(0x9a9c8f, 0.0213),
  paprika = new M(0xd1623e, 0.317),
  biscuit = new M(0xaf7451, 0.0213),
  linen = new M(0xe3d8bf, 0.0213),
  walnut = new M(0x603623, 0.29);
function identity() {
  pipe(0, 0, 0.149, 3.624, 0.062, ink, 8);
  pipe(0, 0, 0.111, 0.375, 0.123, iron, 8);
  light(0, 0, 3.362, 0.133);
  pipe(0, 0, 3.637, 3.691, 0.196, ink, 8);
  pipe(0, 0, 3.672, 3.769, 0.089, ink, 8);
  B(0.142, -0.057, 1.456, 1.187, 0.046, 2.938, ink);
  B(0.158, -0.073, 1.471, 1.17, 0.059, 2.919, paprika);
  for (const z of [1.648, 2.797]) B(0, -0.014, z, 0.169, 0.021, z + 0.036, ink);
  // A small individually drawn logotype. The lower writing is not legible.
  B(0.36, -0.091, 2.278, 0.39, -0.071, 2.54, lamp);
  ring(0.493, -0.091, 2.386, 0.074, 0.114, lamp, 0.026, 18);
  for (const x of [0.594, 0.712]) B(x, -0.096, 2.35, x + 0.027, -0.071, 2.487, lamp);
  arc(0.666, -0.087, 2.35, 0.059, 0.064, 0.014, lamp, 7, Math.PI, 2 * Math.PI);
  B(0.711, -0.096, 2.275, 0.742, -0.071, 2.487, lamp);
  B(0.808, -0.096, 2.267, 0.836, -0.071, 2.529, lamp);
  B(0.769, -0.094, 2.46, 0.903, -0.069, 2.484, lamp);
  arc(0.867, -0.091, 2.528, 0.045, 0.035, 0.014, lamp, 6);
}
function dining(w, { path, box, bed }) {
  B(0, -0.018, 0.063, 0.581, 0.536, 3.379, grey);
  B(w - 0.666, -0.013, 0.074, w, 0.524, 3.379, grey);
  B(0.521, 0.064, 0.094, w - 0.58, 4.858, 0.188, biscuit);
  B(0.523, 0.048, 2.868, w - 0.61, 4.862, 3.389, cream);
  for (const q of [0.536, w - 0.666]) {
    B(q, 0.092, 0.14, q + 0.103, 4.841, 2.884, linen);
    B(q + 0.06, 0.807, 0.155, q + 0.121, 4.378, 1.237, biscuit);
  }
  B(0.587, 4.782, 0.176, w - 0.638, 4.919, 2.963, linen);
  panel(0.612, w - 0.644, 0.164, 0.18, 2.917, glazing());
  for (const x of [0.611, 1.908, 3.659, w - 0.679])
    B(x - 0.037, 0.061, 0.171, x + 0.041, 0.207, 2.904, cream);
  B(1.915, 0.086, 2.414, 3.686, 0.18, 2.481, cream);
  B(3.466, -0.057, 1.076, 3.503, 0.113, 1.578, iron);
  for (const q of [1.319, 4.17]) {
    const s = q < 2 ? -1 : 1;
    for (const y of [1.356, 2.734, 4.124]) {
      const u = q - 0.066 * s;
      B(u - 0.443, y - 0.341, 0.883, u + 0.437, y + 0.337, 0.957, oak);
      pipe(u, y, 0.181, 0.912, 0.048, iron);
      pipe(u, y, 0.174, 0.22, 0.234, ink, 8);
      for (const t of [-1, 1]) {
        pipe(u + t * 0.24, y, 0.957, 0.981, 0.109, t < 0 ? paprika : shale, 8);
        pipe(u + t * 0.216, y + 0.179, 0.951, 1.102, 0.046, stone, 6);
      }
      pipe(u, y, 0.958, 1.189, 0.032, linen);
      pipe(u, y, 1.142, 1.236, 0.053, paprika, 6);
      pipe(u, y, 2.537, 2.904, 0.009, bronze);
      pipe(u, y, 2.504, 2.561, 0.091, lamp, 8);
      const a = u - s * 0.599;
      B(a - 0.211, y - 0.21, 0.541, a + 0.216, y + 0.204, 0.598, walnut);
      B(a - s * 0.221 - 0.031, y - 0.189, 0.191, a - s * 0.221 + 0.032, y + 0.191, 1.056, timber);
      for (const d of [-0.161, 0.167]) pipe(a + s * 0.141, y + d, 0.185, 0.553, 0.019, timber);
    }
    B(q + s * 0.37 - 0.251, 0.724, 0.18, q + s * 0.37 + 0.251, 4.612, 0.595, biscuit);
  }
  setts(-0.054, w + 0.073, -4.049, 0.302, 0.523, 0.749, concrete);
  path(2.792, 1.613, 0);
  // Historic shed-roofed patio: pitch down to the sidewalk, deep fascia.
  const p = v(-0.283, -3.801, 2.766),
    r = v(w + 0.168, -3.801, 2.766),
    t = v(w + 0.168, 0.065, 3.459),
    u = v(-0.283, 0.065, 3.459),
    z = Z.scale(0.119);
  quad(p, u, t, r, linen);
  quad(p.add(z), r.add(z), t.add(z), u.add(z), shale);
  for (const [a, b] of [
    [p, r],
    [r, t],
    [t, u],
    [u, p],
  ])
    quad(a, b, b.add(z), a.add(z), grey);
  for (const x of [0.131, w - 0.096]) {
    B(x - 0.068, -3.623, 0.131, x + 0.066, -3.485, 2.851, iron);
    box(x - 0.082, -3.649, x + 0.083, -3.452);
  }
  for (const y of [-0.836, -2.423]) {
    const z = 3.45 + 0.18 * y;
    pipe(4.387, y, z - 0.464, z, 0.01, iron);
    pipe(4.387, y, z - 0.51, z - 0.45, 0.194, ink, 8);
    pipe(4.387, y, z - 0.532, z - 0.505, 0.123, lamp, 8);
    B(3.861, y - 0.331, 0.894, 4.605, y + 0.326, 0.961, oak);
    pipe(4.213, y, 0.112, 0.903, 0.061, iron);
    pipe(4.213, y, 0.16, 0.196, 0.287, ink);
  }
  for (const z of [0.579, 0.789, 1.011, 1.214, 1.436, 1.661, 1.899, 2.119, 2.318])
    B(w - 0.116, -3.522, z, w - 0.062, 0.018, z + 0.041, timber);
  for (let j = 0; j <= 14; j++)
    B(w - 0.148, -3.463 + j * 0.236, 0.203, w - 0.092, -3.394 + j * 0.236, 2.366, oak);
  B(w - 1.063, -3.704, 0.167, w - 0.041, -3.373, 0.624, iron);
  bed(w - 0.449, -3.526, species.Lily, 1.079, 0.881, 0.597);
  B(-0.276, -3.476, 0.156, 1.247, -3.086, 0.812, oak);
  bed(0.068, -3.283, species.Spirea, 0.898, 0.741, 0.777);
  bed(0.762, -3.269, species.Lily, 0.826, 0.583, 0.778);
  box(-0.13, -3.474, 1.187, -3.136);
  opening(0, w, 3.354, 5.813, 1.127, 4.429, 3.755, 5.294, grey, chalk, 4, band, 2.334, linen);
  B(0.886, -0.107, 5.467, 4.668, 0.113, 5.647, cream);
  B(0.821, -0.152, 5.603, 4.737, 2.871, 5.821, shale);
  for (const q of [1.157, 4.409]) B(q - 0.162, -0.037, 3.753, q + 0.104, 0.279, 5.618, grey);
}
const bronze = new M(0x583d32, 0.317);
function side(w, { path, bed, box }) {
  opening(0, 1.616, 0.092, 4.61, 0.323, 1.105, 1.423, 2.504, grey, cream, 1, stone, 1.271);
  opening(1.616, 4.82, 0.091, 4.61, 1.879, 4.327, 1.163, 2.491, grey, grey, 2, band, 2.256, linen);
  opening(4.82, w, 0.077, 4.61, 5.097, 6.668, 0.512, 2.341, grey, timber, 2, stone, 1.748);
  // Heavy pair of oak leaves with the round brick head under the gable.
  B(5.156, 0.036, 0.487, 6.609, 0.136, 2.362, oak);
  for (let j = 0; j < 10; j++) B(5.172 + j * 0.143, 0.009, 0.546, 5.303 + j * 0.143, 0.066, 2.338, timber);
  for (const u of [5.776, 5.963]) B(u - 0.014, -0.076, 1.34, u + 0.013, 0.018, 1.611, brass);
  for (let i = 0; i < 20; i++) {
    const q = (j, t, y) =>
      v(
        5.887 + (0.802 + t) * Math.cos((j * Math.PI) / 20),
        y,
        2.324 + (0.687 + t) * Math.sin((j * Math.PI) / 20),
      );
    tri(v(5.887, -0.031, 2.309), q(i, 0, -0.031), q(i + 1, 0, -0.031), oak);
    quad(q(i, 0.21, -0.076), q(i + 1, 0.21, -0.076), q(i + 1, -0.009, -0.076), q(i, -0.009, -0.076), plum);
  }
  light(7.189, -0.263, 2.486);
  B(4.943, -0.874, 0.131, 6.895, 0.166, 0.519, band);
  B(4.954, -1.226, 0.132, 6.896, -0.852, 0.356, concrete);
  path(5.876, 1.789, 1.226);
  for (const u of [4.834, 6.885]) {
    rod(v(u, -0.961, 1.403), v(u, -1.651, 1.014), 0.028, iron, 6);
    pipe(u, -1.649, 0.136, 1.034, 0.029, iron);
  }
  opening(0, 3.901, 4.597, 6.098, 1.626, 2.341, 4.862, 5.862, grey, stone, 1, stone, 1.479);
  opening(3.901, w, 4.597, 6.098, 5.209, 5.982, 4.864, 5.861, grey, stone, 1, stone, 1.439);
  gable(w * 0.5, -0.064, 6.083, w + 0.077, 2.461, 5.618, grey, shingles, cream, false);
  downSpout(w - 0.126);
}
function downSpout(x) {
  pipe(x, -0.069, 0.133, 5.806, 0.052, cream);
}
export function corner501(r) {
  perimeter(r, (w, i) => {
    const route = porch(r, i, 356132);
    if (i === 9) return dining(w, route);
    if (i === 8) return side(w, route);
    if (i === 0 || i === 5 || i === 3) {
      const n = i === 0 ? 3 : 2;
      for (let j = 0; j < n; j++) {
        const a = (w * j) / n,
          b = (w * (j + 1)) / n,
          c = (a + b) * 0.5;
        opening(
          a,
          b,
          0.074,
          3.134,
          c - 0.633,
          c + 0.629,
          1.278,
          2.743,
          grey,
          stone,
          2,
          band,
          1.063,
          limestoneWall,
        );
        opening(a, b, 3.127, 5.804, c - 0.449, c + 0.473, 3.976, 5.107, grey, stone, 1, band, 1.206);
      }
    } else panel(0, w, 0, 0.069, 5.821, grey);
  });
  plate(r, 5.783, shale);
  B(208.141, 1852.175, 5.734, 214.924, 1859.452, 5.938, grey);
  hip(208.167, 1852.19, 214.902, 1859.436, 5.889, 7.438, 2.721, shingles);
  B(207.658, 1856.102, 5.753, 213.878, 1867.768, 5.939, grey);
  hip(207.69, 1856.12, 213.84, 1867.732, 5.887, 8.304, 2.661, shingles);
  B(213.69, 1858.279, 6.327, 214.298, 1858.935, 8.879, tar);
  B(213.612, 1858.201, 8.822, 214.372, 1859.008, 8.961, iron);
  B(214.321, 1866.617, 0.141, 218.225, 1871.689, 0.217, soil);
  span([216.763, 1870.527], [215.771, 1870.622], identity);
  for (const [x, y, k, g, h] of [
    [215.036, 1868.054, species.Yew, 1.754, 1.631],
    [217.378, 1867.674, species.Box, 1.728, 1.192],
    [214.528, 1869.957, species.Spirea, 1.442, 0.925],
    [214.787, 1871.178, species.Sedge, 1.677, 1.126],
    [216.572, 1871.197, species.Sedge, 1.628, 1.183],
    [217.771, 1870.449, species.Hosta, 1.466, 0.877],
    [217.28, 1869.096, species.Hydrangea, 1.542, 1.086],
  ])
    shrub(x, y, k, g, h, 0.212);
  border([217.817, 1851.057], [217.823, 1863.598], species.Spirea, 1.333, 1.378, 1.161);
  border([215.347, 1852.857], [216.092, 1863.181], species.Yew, 1.72, 1.769, 1.971);
  for (const [a, b] of [
    [1851.383, 1864.185],
    [1866.598, 1871.598],
  ]) {
    for (const z of [0.239, 0.791]) B(218.398, a, z, 218.451, b, z + 0.036, ink);
    for (let q = a; q < b; q += 0.184) pipe(218.426, q, 0.133, 0.853, 0.016, ink, 4);
  }
}
const limestoneWall = new M(0xcfba9d, 0.0212);
