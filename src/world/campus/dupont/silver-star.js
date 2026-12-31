// 374 Dupont, Signet Group Oct 17, 2025. Two different street signs,
// narrow office beside the bays, and Studio North behind the forecourt.
// See north10/refs17.json. Fittings inside are interpreted from the apron.
import {
  B,
  M,
  v,
  place,
  X,
  quad,
  tri,
  rod,
  pipe,
  panel,
  ring,
  line,
  lead,
  ink,
  iron,
  zinc,
  cream,
  oak,
  stone,
  brass,
  ash,
  lamp,
  paint,
  lit,
  side,
  under,
} from '../spadina-link/detail.js';
import { block } from '../../../engine/geometry/context.js';
import { concrete, soil } from '../spadina-north/parts.js';
import { shrub, species } from '../spadina-north/gardens-detail.js';
const white = new M(0xe2dcd0, 0.0214),
  black = new M(0x20232c, 0.382),
  cherry = new M(0xc12138, 0.319),
  foam = new M(0xe1dad1, 0.311),
  sun = new M(0xf4c22a, 0.286),
  deck = new M(0x79746e, 0.0213),
  clear = new M(0xabbcc1, 0.366),
  cloth = new M(0x28282d, 0.481),
  oil = new M(0x575354, 0.213);
function column(word, x, y, z, t, w) {
  const h = (t - z) / word.length;
  [...word].forEach((s, i) => line(s, x, y, t - h * (i + 0.914), w, h * 0.823, sun));
}
function seats(a, x, y) {
  B(x - 0.312, y + 0.04, 0.497, x + 2.012, y + 0.135, 0.551, iron);
  for (const p of [x - 0.176, x + 1.872]) {
    B(p - 0.032, y - 0.163, 0.141, p + 0.037, y + 0.268, 0.197, iron);
    B(p - 0.021, y + 0.05, 0.177, p + 0.016, y + 0.107, 0.523, zinc);
  }
  for (let i = 0; i < 4; i++) {
    const u = x + i * 0.56;
    B(u - 0.24, y - 0.183, 0.527, u + 0.241, y + 0.19, 0.591, i === 0 && a ? paint.orange : cherry);
    const m = i === 0 && a ? paint.orange : cherry;
    B(u - 0.205, y + 0.189, 0.57, u + 0.204, y + 0.264, 0.849, m);
    for (const s of [-1, 1])
      rod(v(u + s * 0.181, y + 0.216, 0.822), v(u + s * 0.111, y + 0.211, 0.898), 0.058, m, 6);
    B(u - 0.121, y + 0.18, 0.783, u + 0.123, y + 0.252, 0.937, m);
    B(u - 0.112, y + 0.172, 0.693, u + 0.113, y + 0.213, 0.716, lead);
  }
}
export function bay374(w, h, opening) {
  const xs = [
    [0, 3.976, 0.521, 3.342],
    [3.976, w, 4.147, 7.361],
  ];
  for (const [a, b, l, r] of xs) {
    if (!a) {
      opening(a, b, 0.079, h, l, r, 0.177, 2.878, white, black, 3, iron, 7.246, lead);
      for (const z of [0.412, 0.913, 1.398, 1.898, 2.424]) B(l, -0.018, z, r, 0.176, z + 0.047, black);
      B(l + 0.022, -0.076, 0.623, r - 0.028, 0.051, 1.587, paint.blue);
      B(l + 0.027, -0.084, 0.798, r - 0.034, -0.075, 1.32, cherry);
      line('CAR WASH', (l + r) / 2, -0.09, 0.878, 2.655, 0.376, lit.white);
    } else {
      panel(a, l, 0, 0.068, h, white);
      panel(r, b, 0, 0.068, h, white);
      panel(l, r, 0, 2.878, h, white);
      side(l, 0, 7.794, 0.11, 2.878, lead);
      side(r, 0, 7.794, 0.11, 2.878, lead, true);
      // The continuous forecourt slab already reaches the wash bay.
      // Its floor and this former second floor were coplanar.
      under(l, r, 0, 7.794, 2.878, iron, true);
      panel(l, r, 7.793, 0.094, 2.878, black);
      for (const u of [l + 0.361, r - 0.417]) B(u, 1.191, 0.152, u + 0.197, 7.732, 0.191, zinc);
      for (const d of [2.611, 5.963]) {
        for (const x of [l + 0.294, r - 0.302]) {
          B(x - 0.144, d - 0.194, 0.152, x + 0.139, d + 0.182, 2.633, cherry);
          pipe(x, d + 0.261, 0.23, 2.211, 0.234, paint.indigo, 8);
        }
        B(l + 0.073, d - 0.043, 2.534, r - 0.073, d + 0.237, 2.771, iron);
        B(l + 0.181, d - 0.056, 2.499, r - 0.186, d + 0.066, 2.542, lamp);
      }
      for (const p of [l + 0.113, r - 0.125]) {
        rod(v(p, 0.424, 2.761), v(p + 0.068, 3.377, 2.659), 0.028, zinc, 6);
        B(p - 0.064, 0.097, 0.139, p + 0.067, 0.223, 2.852, ink);
      }
      for (const y of [0.84, 2.442, 4.214, 5.813]) B(l + 0.263, y, 2.805, r - 0.23, y + 0.106, 2.88, lamp);
    }
  }
  for (const [x, b, word] of [
    [0.037, 0.527, 'DETAILING'],
    [3.351, 4.159, 'SHAMPOO'],
    [7.339, w - 0.021, 'WAXING'],
  ]) {
    B(x, -0.204, 0.107, b, 0.053, 2.887, cherry);
    column(word, (x + b) / 2, -0.212, 0.244, 2.873, 0.301);
  }
  B(-0.021, -0.232, 2.829, w + 0.021, 0.049, h + 0.043, cherry);
  B(-0.161, -0.404, h - 0.039, w + 0.135, 0.203, h + 0.099, white);
  line('Silver Star Car Wash', w / 2, -0.245, 2.972, 7.624, 0.469, lit.white, 1, 0.013);
  seats(true, 0.534, -0.571);
  block(-168.578, 1577.299, -166.144, 1577.774);
  for (const z of [1.363, 1.488, 1.611, 1.733]) {
    B(4.282, 0.78, z, 4.477, 1.333, z + 0.075, iron);
    B(4.229, 0.805, z + 0.061, 4.481, 1.296, z + 0.083, stone);
  }
}
export function highwayAd(w, h) {
  panel(0, w, 0, 0.05, h, cherry);
  B(0, -0.082, 0.061, w, 0.085, 0.398, paint.indigo);
  B(0, -0.023, h - 0.051, w, 0.059, h + 0.076, cream);
  line('HAND', w / 2, -0.041, 1.898, w - 0.203, 1.151, lit.white);
  line('CAR WASH', w / 2, -0.041, 0.498, w - 0.193, 1.143, lit.white);
}
export function office374(w, h, opening, approach) {
  const x = 1.236;
  opening(0, 2.118, 0.071, h, 0.688, 1.791, 0.184, 2.513, white, black, 1, ink, 3.179, lead);
  opening(2.118, w, 0.073, h, 2.156, w - 0.291, 0.654, 2.511, white, black, 3, iron, 3.34, cream);
  B(x - 0.132, -0.052, 0.907, x - 0.092, 0.156, 1.332, zinc);
  B(x - 0.318, 0.016, 1.67, x + 0.294, 0.157, 1.903, ink);
  line('374', x, -0.005, 1.704, 0.488, 0.157, lit.white);
  B(0.643, -0.203, 0.086, 1.882, 0.079, 0.197, stone);
  approach(358044, 0, x, 1.483, 0.109);
  for (const u of [2.182, 3.586, 4.871]) {
    B(u, 1.813, 0.642, u + 0.676, 2.211, 0.897, cherry);
    B(u, 2.104, 0.88, u + 0.673, 2.243, 1.558, cherry);
    for (const z of [1.792, 2.106]) B(u - 0.228, 2.981, z, u + 0.67, 3.313, z + 0.036, oak);
  }
  B(2.068, 0.719, 0.632, 3.809, 1.096, 1.218, oak);
  B(2.037, 0.677, 1.208, 3.831, 1.107, 1.26, stone);
  B(2.497, 0.756, 1.249, 3.128, 0.913, 1.649, iron);
  for (const t of [0.231, 0.352, 0.473, 0.594]) panel(2.116, w - 0.171, -0.041, t, t + 0.095, stone);
  for (const t of [2.531, 3.984, 5.137]) B(t, 0.308, 2.321, t + 0.557, 0.501, 2.365, lamp);
  B(4.511, 0.012, 1.732, 5.633, 0.089, 2.239, foam);
  line('OPEN', 5.083, 0.006, 1.834, 1.027, 0.25, cherry);
  B(-0.141, -0.311, 2.301, w + 0.084, 0.167, 2.998, white);
  B(-0.175, -0.334, 2.297, 4.638, -0.307, 2.531, sun);
  line('HAND CAR WASH', 2.329, -0.344, 2.553, 4.708, 0.377, cherry, 1, 0.009);
  line('Detailing - Carpet Shampoo - Wax', 2.223, -0.35, 2.331, 4.513, 0.17, black);
  B(0.053, -0.251, 0.161, 0.528, 0.039, 2.522, cherry);
  column('WAXING', 0.291, -0.263, 0.223, 2.395, 0.21);
  seats(false, 2.289, -0.543);
  B(w - 0.444, -0.79, 0.169, w - 0.055, -0.39, 0.801, paint.blue);
  B(w - 0.486, -0.822, 0.777, w - 0.01, -0.355, 0.842, black);
  block(-158.577, 1577.244, -156.205, 1577.753);
  block(-155.098, 1577.127, -154.576, 1577.703);
}
export function studioFront(w, h, open, approach) {
  // The two distinct doors shown in the Signet photograph: the 374
  // black leaf is the only pedestrian door. The other is a rolling shutter.
  const left = 5.109,
    right = 6.193,
    lo = 3.647;
  open(0, 7.176, 0.081, lo, left, right, 0.216, 2.64, white, ink, 1, stone, 2.78, lead);
  B(left, 0.013, 0.211, right, 0.127, 1.641, black);
  B(left, 0.013, 1.983, right, 0.127, 2.631, black);
  B(left, 0.004, 1.615, left + 0.412, 0.137, 2.019, black);
  B(right - 0.394, 0.002, 1.616, right, 0.149, 2.023, black);
  B(left + 0.052, -0.067, 1.133, left + 0.163, 0.079, 1.216, zinc);
  B(left - 0.127, -0.288, 0.099, right + 0.143, 0.157, 0.235, concrete);
  const x = (left + right) / 2;
  approach(358888, 5, x, 1.247, 0.218);
  for (let i = 0; i < 3; i++) line('374'[i], right + 0.219, -0.021, 2.133 - i * 0.154, 0.139, 0.139, black);
  B(4.184, -0.128, 1.319, 4.611, 0.021, 1.551, ink);
  B(4.201, -0.153, 1.523, 4.644, -0.091, 1.568, lead);
  B(x - 0.093, -0.208, 2.881, x + 0.102, 0.015, 3.039, iron);
  B(x - 0.082, -0.212, 2.839, x + 0.09, -0.059, 2.889, lamp);
  for (const u of [6.488, 6.796]) pipe(u, -0.095, 0.131, 0.663, 0.032, lead, 5);
  B(6.448, -0.168, 0.421, 6.864, 0.008, 0.655, zinc);
  open(7.176, 11.366, 0.095, lo, 7.627, 11.152, 0.189, 3.407, white, black, 1, ink, 4.289, stone);
  open(11.366, w, 0.071, lo, 11.834, 12.711, 1.312, 2.535, white, ink, 1, stone, 1.71, lead);
  B(13.037, -0.391, 1.936, 13.892, 0.111, 2.556, iron);
  for (let j = 0; j < 6; j++) panel(13.08, 13.848, -0.396, 1.988 + 0.079 * j, 2.016 + 0.079 * j, zinc);
  for (let j = 0; j < 5; j++) B(7.69, 0.029, 0.209 + j * 0.636, 11.1, 0.156, 0.294 + j * 0.636, black);
  B(7.688, 0.017, 0.207, 11.093, 0.151, 0.751, black);
  ring(8.519, 0.021, 1.978, 0.84, 0.845, ink, 0.149, 18);
  line('S', 8.512, -0.001, 1.529, 0.859, 0.906, ink, 1, 0.011);
  B(10.149, 0.013, 1.112, 10.47, 0.145, 2.899, ink);
  tri(v(9.374, 0.012, 2.111), v(11.034, 0.012, 2.111), v(10.254, 0.012, 3.187), ink);
  for (const [a, b, z] of [
    [7.772, 8.084, 1.731],
    [8.506, 9.315, 1.088],
    [9.673, 10.818, 2.26],
  ])
    B(a, 2.17, 0.231, b, 2.971, z, ash);
  panel(0, w, 0, lo, 5.846, white);
  B(0, -0.042, 5.832, w, 0.067, 5.874, black);
  B(3.811, -0.072, 4.035, 12.763, 0.036, 5.494, black);
  line('STUDIONORTH', 6.694, -0.081, 4.562, 4.526, 0.396, lit.white, 1, 0.01);
  tri(v(8.672, -0.099, 4.733), v(9.119, -0.099, 4.733), v(8.895, -0.099, 4.991), cream);
  panel(8.857, 8.932, -0.099, 4.567, 4.902, cream);
  line('TORONTO', 10.748, -0.083, 4.559, 3.023, 0.396, stone);
  open(0, 4.951, 5.846, 7.979, 3.36, 3.858, 6.958, 7.562, black, ink, 1, null, 0.881);
  open(4.951, 7.569, 5.846, 7.979, 5.113, 5.663, 6.958, 7.562, black, ink, 1, null, 0.881);
  open(7.569, w, 5.846, 7.979, 7.897, 13.416, 5.933, 7.921, black, ink, 5, null, 3.512, lead);
  panel(0, w, 0, 7.979, h, white);
  for (let j = 1; j <= 4; j++) B(7.87 + j * 1.118, 0.017, 5.906, 7.961 + j * 1.118, 0.134, 7.966, black);
  for (const u of [8.148, 9.934, 11.673]) B(u, 1.598, 7.618, u + 0.964, 1.929, 7.702, lamp);
  for (const u of [2.146, 3.08, 7.188, 11.07, 13.837]) panel(u, u + 0.011, -0.014, 0.157, 5.826, stone);
  pipe(1.455, -0.123, 0.134, 7.453, 0.033, iron, 6);
  B(1.263, -0.158, 7.233, 1.629, 0.043, 7.651, lead);
}
function flood(x, y, z) {
  B(x - 0.074, y - 0.061, z - 0.239, x + 0.087, y + 0.051, z + 0.371, lead);
  B(x - 0.333, y - 0.178, z + 0.348, x + 0.348, y + 0.08, z + 0.723, iron);
  panel(x - 0.269, x + 0.293, y - 0.185, z + 0.399, z + 0.677, foam);
}
export function studioPlant() {
  // The chimney at the west shoulder lines up with the dark roof seam.
  // Its position relative to the annex is approximate. The light roofing
  // north of it and the tall return follow the second massing facet 358887.
  B(-162.253, 1602.089, 0.076, -157.127, 1605.393, 12.796, white);
  B(-162.347, 1602.037, 12.784, -157.079, 1605.484, 12.88, iron);
  B(-162.142, 1602.224, 12.849, -157.314, 1605.292, 12.925, deck);
  for (const u of [-161.543, -159.961, -158.41]) {
    B(u - 0.475, 1602.008, 10.423, u + 0.474, 1602.107, 12.077, iron);
    panel(u - 0.362, u + 0.356, 1601.993, 10.589, 11.925, clear);
    B(u - 0.407, 1601.964, 11.538, u + 0.409, 1602.061, 11.609, lead);
  }
  block(-162.253, 1602.089, -157.127, 1605.393);
  block(-159.904, 1595.953, -159.028, 1596.846);
  block(-160.643, 1588.874, -159.207, 1595.458);
  block(-163.836, 1588.926, -160.798, 1594.197);
  block(-163.38, 1594.614, -161.118, 1597.435);
  // Rear awning ties the brick stack to the small pitched utility wing.
  B(-161.791, 1597.69, 0.134, -157.15, 1602.24, 3.514, white);
  block(-161.791, 1597.69, -157.15, 1602.24);
  B(-161.853, 1597.617, 3.513, -157.078, 1602.35, 3.678, deck);
  quad(
    v(-161.903, 1597.663, 3.652),
    v(-157.136, 1597.663, 5.262),
    v(-157.136, 1602.264, 5.262),
    v(-161.903, 1602.264, 3.652),
    zinc,
  );
  tri(v(-161.903, 1597.663, 3.652), v(-157.136, 1597.663, 3.652), v(-157.136, 1597.663, 5.262), deck);
  for (const z of [3.151, 4.532, 8.878]) B(-159.611, 1595.217, z, -159.368, 1596.072, z + 0.139, iron);

  B(-159.904, 1595.953, 0.066, -159.028, 1596.846, 13.174, new M(0x62534a, 0.0215));
  for (const z of [4.644, 7.641, 9.91, 11.643, 13.083])
    B(-159.945, 1595.919, z, -158.991, 1596.886, z + 0.103, iron);
  B(-159.991, 1595.878, 13.166, -158.948, 1596.913, 13.334, concrete);
  B(-159.823, 1596.107, 13.333, -159.11, 1596.688, 13.337, black);
  B(-159.446, 1586.961, 9.232, -145.164, 1595.369, 9.294, ink);
  B(-156.94, 1595.478, 9.23, -145.223, 1624.471, 9.273, deck);
  for (const [x, y] of [
    [-155.34, 1596.763],
    [-149.173, 1596.794],
    [-155.331, 1602.541],
    [-149.201, 1602.584],
  ]) {
    B(x - 1.427, y - 1.196, 9.248, x + 1.412, y + 1.205, 9.426, iron);
    B(x - 1.356, y - 1.136, 9.417, x + 1.363, y + 1.138, 9.493, zinc);
    B(x - 1.289, y - 1.067, 9.487, x + 1.283, y + 1.077, 9.655, clear);
    B(x - 1.138, y - 0.917, 9.653, x + 1.128, y + 0.927, 9.726, white);
  }
  for (const x of [-153.61, -146.717]) pipe(x, 1588.052, 9.291, 10.366, 0.097, paint.aqua, 7);
  for (const y of [1589.138, 1590.222, 1591.306]) {
    B(-160.287, y - 0.321, 4.029, -159.453, y + 0.331, 4.115, zinc);
    pipe(-159.868, y, 4.1, 4.863, 0.302, iron, 9);
    pipe(-159.868, y, 4.858, 4.947, 0.314, stone, 9);
    pipe(-159.868, y, 4.948, 4.953, 0.236, lead, 9);
  }
  // A lower service roof runs behind the central car-wash bay.
  B(-160.643, 1588.874, 0.077, -159.207, 1595.458, 4.041, white);
  B(-160.727, 1588.843, 4.039, -159.225, 1595.552, 4.157, lead);
  B(-160.684, 1588.861, 0.129, -160.622, 1595.521, 0.296, concrete);
  B(-160.69, 1592.528, 0.166, -160.641, 1593.77, 2.327, ink);
  B(-160.746, 1592.727, 0.982, -160.626, 1592.792, 1.057, brass);
  // Covered bins and corrugated storage, not another occupied building.
  B(-163.836, 1588.926, 0.116, -160.798, 1594.197, 2.596, paint.blue);
  B(-163.884, 1588.847, 2.576, -160.721, 1594.317, 2.721, paint.aqua);
  for (let j = 0; j < 20; j++)
    B(-163.873, 1588.951 + j * 0.259, 0.18, -163.821, 1588.986 + j * 0.259, 2.597, paint.indigo);
  for (const y of [1595.263, 1596.773]) {
    B(-163.38, y - 0.649, 0.129, -161.118, y + 0.662, 1.267, paint.bottle);
    B(-163.442, y - 0.68, 1.261, -161.072, y + 0.701, 1.393, black);
    B(-163.476, y - 0.313, 0.596, -163.374, y + 0.367, 0.975, cream);
  }
  for (const [x, y] of [
    [-163.351, 1578.931],
    [-155.18, 1578.7],
  ])
    flood(x, y, x < -160 ? 3.661 : 3.011);
  for (const [x, y] of [
    [-160.579, 1579.994],
    [-160.832, 1583.369],
    [-168.116, 1578.649],
  ])
    pipe(x, y, 2.899, 5.775, 0.018, zinc, 6);
}
function grate(x, y) {
  B(x - 0.317, y - 0.202, 0.133, x + 0.313, y + 0.198, 0.173, zinc);
  B(x - 0.279, y - 0.183, 0.167, x + 0.278, y + 0.165, 0.179, ink);
  for (let j = 0; j < 8; j++)
    B(x - 0.261 + j * 0.068, y - 0.191, 0.171, x - 0.241 + j * 0.068, y + 0.181, 0.182, iron);
}
export function forecourt() {
  // Boundary rails between 374 and 370, parking stripes, the water trail
  // from the drive-through and drain grates. Recent ortho confirms split.
  for (let j = 0; j < 6; j++) {
    const a = 1568.493 + j * 3.239;
    B(-144.949, a, 0.155, -144.866, a + 0.067, 1.927, iron);
    B(-144.928, a + 0.047, 0.325, -144.872, a + 3.252, 1.892, cloth);
    B(-144.979, a + 0.821, 1.391, -144.897, a + 1.247, 1.744, lead);
    B(-144.993, a + 0.899, 1.413, -144.965, a + 1.155, 1.701, white);
    for (const z of [0.29, 1.893]) B(-144.943, a, z, -144.862, a + 3.29, z + 0.044, zinc);
  }
  block(-144.946, 1568.471, -144.871, 1587.641);
  for (let y = 1568.646; y < 1586.127; y += 2.835) {
    quad(
      v(-149.251, y - 0.047, 0.172),
      v(-145.44, y + 1.706, 0.172),
      v(-145.44, y + 1.798, 0.172),
      v(-149.251, y + 0.042, 0.172),
      foam,
    );
  }
  for (const [x, y] of [
    [-168.937, 1574.203],
    [-173.282, 1569.023],
    [-182.131, 1578.645],
    [-202.451, 1573.062],
    [-151.177, 1585.391],
  ])
    grate(x, y);
  const drain = [
    [-165.51, 1577.792],
    [-165.329, 1575.92],
    [-164.757, 1575.26],
    [-164.401, 1573.228],
    [-164.975, 1572.762],
    [-165.269, 1569.634],
    [-166.725, 1568.169],
  ];
  for (let i = 1; i < drain.length; i++) {
    const [x, y] = drain[i - 1],
      [u, t] = drain[i];
    const r = i === 1 ? 0.713 : i === 2 ? 0.315 : 0.167;
    quad(v(x - r, y, 0.173), v(u - r * 0.593, t, 0.173), v(u + r * 0.477, t, 0.173), v(x + r, y, 0.173), oil);
  }
  // White concrete at the studio garage is distinct from the asphalt.
  B(-151.982, 1580.43, 0.129, -148.124, 1586.983, 0.165, concrete);
  for (const y of [1581.701, 1583.456, 1585.281]) B(-152.016, y, 0.164, -148.102, y + 0.024, 0.169, ash);
  B(-159.408, 1586.211, 0.137, -145.133, 1586.951, 0.173, deck);
  // Kerb transitions around the actual gap west of the three pairs.
  for (const [x, y] of [
    [-145.39, 1585.784],
    [-145.461, 1583.442],
    [-145.071, 1577.73],
  ]) {
    shrub(x, y, species.Hosta, 0.52, 0.58, 0.171);
  }
}
// Twin repair doors at the end of the shared 374/390 service court.
// The sign and two sets of paired vision slots are visible in photo 245.
export function repair(w, h) {
  panel(0, w, 0, 0.079, h, white);
  for (const x of [3.741, 8.492]) {
    B(x - 2.139, -0.062, 0.117, x + 2.139, 0.014, 3.768, lead);
    B(x - 2.047, -0.092, 0.148, x + 2.047, -0.039, 3.667, foam);
    for (let j = 1; j < 8; j++)
      panel(x - 2.044, x + 2.044, -0.094, 0.167 + j * 0.437, 0.182 + j * 0.437, deck);
    for (const q of [x - 0.752, x + 0.701]) B(q - 0.322, -0.12, 1.923, q + 0.329, -0.081, 2.178, black);
    B(x - 2.213, -0.381, 3.746, x + 2.214, 0.073, 3.871, iron);
  }
  B(2.432, -0.164, 3.879, 10.209, 0.077, 4.917, deck);
  B(2.492, -0.219, 3.936, 10.156, -0.148, 4.845, foam);
  line('DUPONT AUTO REPAIR', 6.329, -0.233, 4.216, 6.793, 0.416, paint.indigo);
  B(11.436, -0.098, 0.175, 12.443, 0.014, 2.423, deck);
  B(11.53, -0.113, 0.222, 12.39, -0.091, 2.341, foam);
  B(12.217, -0.181, 1.136, 12.304, -0.087, 1.197, ink);
  B(11.297, -0.238, 2.388, 12.553, 0.014, 2.515, iron);
}
