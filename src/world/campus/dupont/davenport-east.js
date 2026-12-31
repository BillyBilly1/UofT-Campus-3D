// South side of Davenport, 511 through 501. Each plan is taken from
// Toronto massing. Front details use listing photographs C12550104,
// C2352997, C8077896, C8190208, C8078000 and Louf, February 2025.
import {
  B,
  v,
  M,
  group,
  span,
  plate,
  perimeter,
  panel,
  quad,
  tri,
  hip,
  rod,
  line,
  arc,
  ring,
  pipe,
  glazing,
  chalk,
  zinc,
  lead,
  iron,
  cream,
  bronze,
  stone,
  brass,
  ink,
  oak,
  ash,
} from '../spadina-link/detail.js';
import { soil, band, concrete, timber, shingles, gable, moss, russet } from '../spadina-north/parts.js';
import { shrub, border, species } from '../spadina-north/gardens-detail.js';
import { davenportLots } from './davenport-rings.js';
import { opening } from './brunswick-corner.js';
import { porch, light, setts } from './davenport-office.js';
import { plum, roof, stucco, ochre, tar, turf, limestone } from './details.js';
import { corner501 } from './louf.js';
const apple = new M(0x9b2926, 0.3216),
  creamPlaster = new M(0xdfceb4, 0.0212),
  cedar = new M(0x864d36, 0.0215),
  taupe = new M(0xb7ad94, 0.0214),
  green = new M(0x746f58, 0.0214),
  umber = new M(0x643d31, 0.0215),
  roseSlate = new M(0x70514b, 0.0213),
  dark = new M(0x352f2a, 0.313);
function head(x, y, z, r, h, m) {
  const at = (i, t) =>
    v(x + Math.cos((Math.PI * i) / 17) * (r + t), y, z + Math.sin((Math.PI * i) / 17) * (h + t));
  for (let j = 0; j < 17; j++)
    quad(at(j, 0.129), at(j + 1, 0.129), at(j + 1, 0.002), at(j, 0.002), j === 8 ? m : umber);
}
function fan(x, y, z, r, h, m, spokes) {
  const at = (i) => v(x + Math.cos((Math.PI * i) / 18) * r, y, z + Math.sin((Math.PI * i) / 18) * h);
  const b = v(x, y, z);
  for (let i = 0; i < 18; i++) tri(b, at(i), at(i + 1), m);
  if (spokes) for (let i = 3; i < 18; i += 3) rod(b, at(i), 0.013, cream, 4);
}
function post(x, y, z, t, r, m) {
  B(x - r, y - r, z, x + r, y + r, t, m);
  for (const q of [z + 0.013, t - 0.104])
    B(x - r - 0.028, y - r - 0.028, q, x + r + 0.028, y + r + 0.028, q + 0.091, m);
}
function key(x, z, m = brass) {
  B(x - 0.02, -0.069, z - 0.176, x + 0.021, 0.054, z + 0.047, m);
  B(x - 0.064, -0.109, z - 0.018, x + 0.019, -0.049, z + 0.015, m);
}
function down(x, b, t, m, side = 1) {
  pipe(x, -0.082, b, t, 0.052, m);
  for (const z of [b + 0.314, t - 0.109]) B(x - 0.085, -0.132, z, x + 0.086, 0.021, z + 0.042, iron);
  rod(v(x, -0.087, b), v(x + 0.126 * side, -0.203, b - 0.134), 0.051, m, 7);
}
function fourLeaf(x, y, z, w, h, trim, n = 4) {
  for (let k = 1; k < n; k++)
    B(x + (k * w) / n - 0.011, y, z, x + (k * w) / n + 0.013, y + 0.048, z + h, trim);
  for (let k = 1; k < 4; k++)
    B(x, y - 0.008, z + (h * k) / 4 - 0.013, x + w, y + 0.019, z + (h * k) / 4 + 0.012, trim);
}
function scaffold(x, y, z, w, h, d, m) {
  B(x - w / 2, y, 0.08, x + w / 2, d, z, m);
  B(x - w / 2 - 0.042, y - 0.052, z - 0.089, x + w / 2 + 0.042, d, z + 0.014, concrete);
  if (h > 0) B(x - w * 0.378, y - 0.303, 0.116, x + w * 0.378, y + 0.009, h, concrete);
}

function house511(w, { path, bed, box }) {
  // The third, slender upright and the independent storm pane screen
  // just the right half of the little porch in the winter listing.
  const x = 1.563;
  opening(0, 2.981, 0.062, 3.046, x - 0.524, x + 0.524, 0.597, 2.811, cedar, umber, 1, band, 2.215, stucco);
  B(x - 0.489, 0.106, 0.596, x + 0.489, 0.184, 2.192, apple);
  B(x - 0.494, 0.062, 0.697, x + 0.494, 0.105, 0.815, brass);
  for (const q of [x - 0.223, x + 0.223]) {
    B(q - 0.174, 0.076, 0.932, q + 0.174, 0.114, 1.937, bronze);
    B(q - 0.15, 0.057, 0.962, q + 0.15, 0.095, 1.903, apple);
  }
  B(x - 0.161, 0.013, 1.901, x + 0.157, 0.111, 1.986, ink);
  fan(x, 0.045, 2.189, 0.423, 0.417, lead, true);
  arc(x, 0.031, 2.186, 0.46, 0.447, 0.039, apple, 13);
  B(x - 0.472, 0.034, 2.601, x + 0.47, 0.114, 2.797, apple);
  key(x + 0.357, 1.64);
  light(0.713, -0.21, 2.356, 0.091);
  B(0.529, -0.081, 1.581, 0.939, 0.021, 1.873, cream);
  line('511', 0.733, -0.096, 1.63, 0.351, 0.195, ink);
  B(2.238, -0.166, 1.485, 2.532, 0.009, 1.85, bronze);
  B(2.222, -0.188, 1.796, 2.546, 0.017, 1.88, dark);
  scaffold(1.49, -1.841, 0.577, 2.813, 0.361, 0.184, concrete);
  path(1.327, 1.451, 2.144);
  box(2.374, -1.862, 2.834, 0.002);
  for (const q of [0.266, 2.667]) {
    post(q, -1.739, 0.586, 2.91, 0.083, cream);
    for (const s of [-0.06, -0.018, 0.023, 0.062]) pipe(q + s, -1.833, 0.627, 2.855, 0.012, cream, 5);
    B(q - 0.041, -1.744, 1.263, q + 0.051, 0.014, 1.337, timber);
    for (let j = 0; j < 8; j++)
      B(q - 0.017, -0.174 - j * 0.19, 0.591, q + 0.018, -0.145 - j * 0.19, 1.276, green);
  }
  post(1.809, -1.739, 0.587, 2.896, 0.061, cream);
  panel(1.869, 2.621, -1.744, 0.625, 2.753, glazing());
  B(1.849, -1.771, 2.705, 2.612, -1.694, 2.775, cream);
  B(0.163, -1.911, 2.821, 2.787, 0.094, 3.042, cream);
  gable(1.464, -1.974, 3.032, 2.951, 1.355, 2.344, creamPlaster, roof, umber, false);
  opening(2.981, w, 0.067, 3.046, 3.322, 5.448, 1.113, 2.529, cedar, green, 3, stone, 2.307, stucco);
  B(3.197, -0.099, 2.532, 5.554, 0.043, 2.692, umber);
  B(3.408, 1.137, 1.129, 5.345, 1.631, 1.633, oak);
  for (const q of [3.715, 4.397, 5.05]) {
    rod(v(q - 0.294, 0.104, 1.83), v(q, 0.104, 2.452), 0.012, cream, 4);
    rod(v(q, 0.104, 2.452), v(q + 0.296, 0.104, 1.83), 0.012, cream, 4);
    rod(v(q + 0.296, 0.104, 1.83), v(q, 0.104, 1.184), 0.012, cream, 4);
    rod(v(q, 0.104, 1.184), v(q - 0.294, 0.104, 1.83), 0.012, cream, 4);
  }
  const bay = [
    [1.698, 0],
    [2.279, -0.338],
    [4.346, -0.338],
    [4.912, 0],
  ];
  panel(0, 1.698, 0, 3.046, 5.307, creamPlaster);
  panel(4.912, w, 0, 3.046, 5.307, creamPlaster);
  B(1.59, -0.359, 3.031, 4.945, 0.039, 3.119, green);
  plate(bay, 3.041, green, true);
  plate(bay, 5.284, creamPlaster);
  for (let i = 0; i < 3; i++)
    span(bay[i], bay[i + 1], (b) => {
      opening(0, b, 3.046, 5.306, 0.031, b - 0.028, 3.918, 5.204, creamPlaster, green, 1, green, 1.461);
      if (i === 1)
        for (let j = 0; j < 20; j++)
          panel(0.046, b - 0.041, 0.233, 3.969 + j * 0.06, 3.992 + j * 0.06, taupe);
      else B(0.017, 0.047, 4.587, b - 0.015, 0.111, 4.619, green);
    });
  B(1.436, -0.403, 5.271, 5.15, 0.05, 5.332, green);
  gable(3.313, -0.369, 5.312, 3.721, 1.993, 3.097, creamPlaster, roof, umber, false);
  const g = (s, t) => v(3.313 + s, -0.389, t);
  tri(g(-0.837, 6.029), g(0.837, 6.029), g(0, 7.016), lead);
  tri(v(2.476, -0.395, 6.029), v(4.15, -0.395, 6.029), v(3.313, -0.395, 7.016), glazing());
  B(3.282, -0.417, 6.022, 3.341, -0.387, 7.02, green);
  B(2.417, -0.433, 5.978, 4.202, -0.358, 6.053, green);
  B(-0.191, -0.326, 5.218, w + 0.182, 10.595, 5.323, umber);
  hip(-0.186, -0.321, w + 0.173, 10.582, 5.296, 7.238, 2.293, shingles);
  B(5.582, 0.884, 5.443, 6.058, 1.71, 7.352, cedar);
  B(5.538, 0.82, 7.3, 6.123, 1.77, 7.43, band);
  down(0.093, 0.427, 5.277, bronze);
  B(2.571, -2.718, 0.088, 7.931, -0.121, 0.284, soil);
  for (const q of [2.579, 4.711, 6.815, 7.913]) B(q - 0.042, -2.65, 0.086, q + 0.043, -2.531, 0.667, oak);
  for (const z of [0.25, 0.474]) B(2.531, -2.707, z, 7.973, -2.641, z + 0.145, oak);
  box(2.539, -2.587, 7.886, -0.099);
  for (const [a, b, k, r, h] of [
    [2.934, -1.886, species.Lily, 1.09, 0.798],
    [3.634, -1.059, species.Yew, 1.31, 1.751],
    [4.045, -2.157, species.Hydrangea, 1.38, 0.829],
    [5.254, -1.354, species.Spirea, 1.992, 1.567],
    [6.451, -1.834, species.Box, 1.38, 1.559],
    [7.363, -1.344, species.Yew, 1.252, 1.67],
  ])
    bed(a, b, k, r, h, 0.266);
  setts(-0.041, 2.541, -3.315, -1.659, 0.286, 0.489, band);
  B(6.733, -3.444, 0.082, 9.365, 11.288, 0.143, tar);
}
function returningLights(w, h, m, centres, trim, low) {
  B(0, -0.026, 3.02, w, 0.063, 3.14, m);
  let l = 0;
  for (const [j, x] of centres.entries()) {
    const r = j === centres.length - 1 ? w : (x + centres[j + 1]) * 0.5;
    const d = Math.min(0.574, (x - l) * 0.787, (r - x) * 0.787);
    if (!low) opening(l, r, 0.07, 3.08, x - d, x + d, 1.233, 2.58, m, trim, 2, stone, 1.157);
    else panel(l, r, 0, 0.064, 3.08, m);
    opening(l, r, 3.08, h, x - d, x + d, 3.75, h - 0.34, m, trim, 1, band, 1.152);
    B(x - d, 0.057, 4.22, x + d, 0.126, 4.26, trim);
    l = r;
  }
}

function crossRailing(a, b) {
  span(a, b, (w) => {
    for (const x of [0.022, w - 0.022]) B(x - 0.023, -0.027, 0.52, x + 0.023, 0.023, 1.476, ink);
    for (const z of [0.565, 1.429]) B(0, -0.032, z, w, 0.033, z + 0.048, ink);
    const mid = v(w * 0.5, 0, 1.011);
    ring(w * 0.5, -0.024, 1.011, 0.093, 0.093, ink, 0.017, 13);
    for (const x of [0.071, w - 0.071])
      for (const z of [0.611, 1.431]) {
        const p = v(x, 0, z);
        rod(p, mid.add(p.sub(mid).unit().scale(0.083)), 0.013, ink, 4);
      }
  });
}
function pair507(w, { path, box, bed }) {
  // Property CA C2352997 shows the small pediment and flat-roofed
  // porch of 507, already asymmetrical with 509. The later doorway and
  // privacy screen at 509 and black glazing at 507 follow C12550104
  // and C8077896 on either side.
  opening(0, 2.472, 0.072, 3.327, 0.851, 1.945, 0.539, 2.725, taupe, ink, 1, band, 2.199, green);
  head(1.401, -0.066, 2.708, 0.574, 0.186, taupe);
  B(0.916, 0.066, 0.578, 1.862, 0.138, 1.087, ink);
  fourLeaf(0.91, 0.05, 1.066, 0.962, 1.567, ink, 3);
  key(1.809, 1.566);
  light(0.492, -0.119, 2.063, 0.122);
  B(0.257, -0.182, 1.459, 0.716, 0.017, 1.778, ink);
  B(0.241, -0.211, 1.743, 0.735, 0.024, 1.827, iron);
  B(2.042, -0.064, 1.923, 2.471, 0.021, 2.135, ink);
  line('507', 2.248, -0.077, 1.962, 0.344, 0.126, stone);
  opening(2.472, 6.318, 0.074, 3.327, 2.965, 5.417, 1.199, 2.605, taupe, dark, 2, stone, 2.221, stucco);
  B(2.986, 0.047, 1.906, 5.416, 0.111, 1.972, dark);
  for (let j = 0; j < 12; j++) panel(3.02, 5.387, 0.257, 1.247 + j * 0.106, 1.33 + j * 0.106, creamPlaster);
  scaffold(2.383, -1.814, 0.519, 4.198, 0.344, 0.115, concrete);
  path(1.397, 1.47, 2.119);
  box(2.313, -1.82, 4.479, 0.004);
  B(0.217, -2.127, 2.936, 4.654, 0.084, 3.139, green);
  B(0.161, -2.175, 3.111, 4.705, 0.113, 3.177, taupe);
  B(0.147, -2.197, 3.168, 4.74, 0.112, 3.218, green);
  for (const x of [0.508, 4.306]) {
    post(x, -1.654, 0.498, 2.955, 0.132, green);
    crossRailing([x, -1.641], [x, -0.069]);
  }
  crossRailing([2.226, -1.673], [4.29, -1.673]);
  for (const i of [0, 1]) {
    const q = i ? 9.446 : 2.753;
    const a = i ? 6.318 : 0,
      b = i ? w : 6.318;
    panel(a, q - 1.607, 0, 3.327, 5.163, taupe);
    panel(q + 1.607, b, 0, 3.327, 5.163, taupe);
    opening(
      q - 1.607,
      q + 1.607,
      3.327,
      5.503,
      q - 1.237,
      q + 1.237,
      3.712,
      5.017,
      taupe,
      ink,
      i ? 2 : 3,
      green,
      1.862,
    );
    for (const u of [q - 1.23, q + 1.23]) B(u - 0.062, -0.073, 3.659, u + 0.062, 0.02, 5.088, green);
    B(q - 1.294, -0.067, 5.015, q + 1.294, 0.031, 5.131, green);
    if (i) {
      const at = (j, y, z) =>
        v(q + 1.612 * Math.cos((j * Math.PI) / 14), y, z + 0.383 * Math.sin((j * Math.PI) / 14));
      for (let j = 0; j < 14; j++) {
        tri(v(q, 0, 5.491), at(j, 0, 5.491), at(j + 1, 0, 5.491), taupe);
        quad(
          at(j, -0.16, 5.469),
          at(j, 2.254, 5.469),
          at(j + 1, 2.254, 5.469),
          at(j + 1, -0.16, 5.469),
          shingles,
        );
        quad(
          at(j, -0.16, 5.469),
          at(j + 1, -0.16, 5.469),
          at(j + 1, -0.16, 5.371),
          at(j, -0.16, 5.371),
          iron,
        );
      }
      B(q - 1.617, 0.002, 5.053, q + 1.617, 2.174, 5.522, taupe);
      for (const s of [-1, 1])
        B(q + s * 1.603 - 0.031, -0.113, 5.097, q + s * 1.603 + 0.032, 2.114, 5.512, green);
    } else {
      B(q - 1.65, -0.041, 5.468, q + 1.65, 2.691, 5.53, taupe);
      gable(q, -0.011, 5.51, 3.381, 0.771, 2.951, taupe, shingles, green, false);
      B(q - 1.238, 0.051, 4.511, q + 1.23, 0.119, 4.546, dark);
      panel(q - 0.322, q + 0.318, 0.216, 3.835, 4.941, cream);
    }
  }
  B(-0.167, 0.024, 5.077, w + 0.173, 10.24, 5.167, green);
  hip(-0.21, 0.024, w + 0.208, 10.235, 5.153, 7.604, 3.042, shingles);
  for (const [a, b] of [
    [-0.197, 1.177],
    [4.34, 7.851],
    [11.028, w + 0.158],
  ])
    B(a, -0.238, 5.041, b, 0.161, 5.175, iron);
  B(6.046, 1.945, 5.926, 6.607, 2.561, 7.601, umber);
  B(5.979, 1.886, 7.577, 6.652, 2.618, 7.712, band);
  down(0.132, 0.424, 5.077, cream);
  down(6.328, 0.464, 5.146, dark, -1);
  opening(6.318, 10.087, 0.088, 3.327, 6.932, 9.737, 1.243, 2.519, taupe, ink, 2, band, 2.211, puttyWall);
  B(6.952, 1.738, 1.24, 9.679, 2.121, 1.659, iron);
  B(7.346, 1.304, 1.239, 8.993, 1.621, 1.31, stone);
  B(7.646, -0.522, 0.221, 8.391, -0.033, 0.91, zinc);
  for (let j = 0; j < 11; j++) panel(7.692, 8.343, -0.528, 0.324 + j * 0.047, 0.351 + j * 0.047, lead);
  opening(10.087, w, 0.089, 3.327, 10.638, 11.692, 0.646, 2.855, taupe, ink, 1, iron, 2.007, lead);
  B(10.709, 0.058, 0.666, 11.622, 0.116, 0.928, ink);
  B(10.714, 0.091, 1.082, 11.619, 0.129, 2.701, iron);
  B(11.457, 0.009, 1.016, 11.506, 0.097, 1.981, zinc);
  B(10.865, -0.084, 2.926, 11.498, 0.015, 3.167, dark);
  line('509', 11.266, -0.095, 3.009, 0.341, 0.128, brass);
  B(10.127, -1.163, 3.263, 11.977, 0.078, 3.43, ink);
  for (const x of [10.246, 11.845]) B(x - 0.024, -1.05, 3.218, x + 0.027, 0.01, 3.287, zinc);
  // The black professional plaque is visible but its text is unresolved.
  B(9.813, -0.077, 1.969, 10.258, 0.026, 2.251, ink);
  B(9.842, -0.081, 2.071, 10.206, -0.069, 2.132, brass);
  B(10.363, -0.134, 2.183, 10.491, 0.012, 2.293, iron);
  pipe(10.427, -0.166, 2.119, 2.229, 0.05, ink);
  B(9.881, -0.503, 0.649, 10.359, -0.052, 1.626, bronze);
  B(9.84, -0.551, 1.607, 10.406, -0.021, 1.689, lead);
  for (const y of [-1.583, -0.116]) post(12.141, y, 0.644, 2.518, 0.049, ink);
  for (let j = 0; j < 13; j++) B(12.012, -1.61, 0.641 + j * 0.139, 12.111, -0.109, 0.775 + j * 0.139, oak);
  B(9.21, -1.66, 0.112, 12.162, 0.172, 0.641, timber);
  for (let j = 0; j < 12; j++) B(9.176, -1.66 + j * 0.139, 0.631, 12.17, -1.529 + j * 0.139, 0.664, oak);
  B(9.407, -1.972, 0.134, 11.918, -1.648, 0.465, oak);
  B(10.153, -2.303, 0.126, 11.783, -1.96, 0.316, concrete);
  path(11.143, 1.499, 2.303);
  box(9.241, -1.64, 10.367, -0.012);
  B(0.044, -3.019, 0.104, 4.929, -2.044, 0.224, soil);
  for (const [x, y, k, g, h] of [
    [0.664, -2.847, species.Spirea, 1.381, 0.809],
    [3.367, -2.701, species.Hydrangea, 1.476, 0.973],
    [4.695, -2.532, species.Yew, 1.481, 1.02],
    [5.091, -1.52, species.Box, 1.361, 1.04],
    [6.276, -1.419, species.Spirea, 1.623, 1.573],
  ])
    bed(x, y, k, g, h, 0.188);
  setts(7.084, w + 0.324, -2.536, -0.018, 0.344, 0.624, band);
  B(-0.381, -3.179, 0.108, 0.066, 10.361, 0.153, tar);
}
const puttyWall = new M(0x99877a, 0.0213);

function tudor503(w, { path, bed, box }) {
  // The Tudor gable sits over only the projecting half of the survey.
  // Behind it the seventies replacement at 505 retains the common hip.
  const x = 0.852;
  opening(0, 1.816, 0.088, 3.493, 0.275, 1.411, 0.531, 2.822, umber, timber, 1, stone, 2.715, puttyWall);
  B(0.297, 0.069, 0.522, 1.37, 0.135, 1.511, timber);
  B(0.384, 0.044, 0.631, 1.283, 0.082, 1.414, green);
  B(0.297, 0.054, 2.61, 1.364, 0.133, 2.731, timber);
  key(1.212, 1.602);
  light(1.612, -0.147, 2.151);
  B(-0.697, -2.158, 0.088, 2.197, 0.101, 0.496, ash);
  for (let j = 0; j < 15; j++) B(-0.683, -2.157 + j * 0.145, 0.491, 2.186, -2.021 + j * 0.145, 0.535, green);
  B(0.091, -2.47, 0.071, 1.768, -2.14, 0.324, band);
  path(x, 1.463, 2.471);
  for (const u of [-0.591, 2.068]) {
    post(u, -1.965, 0.49, 2.629, 0.142, cream);
    B(u - 0.095, -1.991, 0.5, u + 0.099, -0.048, 0.557, stone);
    B(u - 0.088, -1.991, 1.244, u + 0.089, -0.048, 1.356, cream);
    for (let j = 0; j < 9; j++)
      B(u - 0.031, -1.835 + j * 0.186, 0.542, u + 0.031, -1.771 + j * 0.186, 1.271, cream);
    B(u - 0.181, -2.129, 0.478, u + 0.184, -1.793, 1.012, band);
  }
  box(-0.668, -2.103, 0.057, 0.018);
  box(1.806, -2.106, 2.113, 0.026);
  B(-0.612, -2.031, 1.181, 0.088, -1.876, 1.269, cream);
  for (const u of [-0.393, -0.191, 0.012]) B(u - 0.047, -1.989, 0.522, u + 0.044, -1.916, 1.19, cream);
  B(-0.869, -2.321, 2.603, 2.362, 0.116, 2.702, cream);
  B(-0.892, -2.353, 2.687, 2.389, 0.161, 2.744, iron);
  hip(-0.907, -2.374, 2.399, 0.131, 2.742, 3.514, 1.191, roseSlate);
  // Large white-filled semicircle and voussoirs over the three windows.
  opening(1.816, w, 0.085, 3.481, 1.963, 3.959, 1.166, 2.306, umber, chalk, 3, band, 2.701, green);
  fan(2.961, -0.032, 2.306, 0.997, 0.932, chalk, false);
  head(2.961, -0.088, 2.31, 1.027, 0.956, cedar);
  B(1.947, -0.101, 2.273, 3.982, 0.013, 2.354, cream);
  B(2.104, 1.086, 1.168, 3.808, 1.819, 1.501, oak);
  B(2.085, 1.053, 1.484, 3.826, 1.846, 1.572, stone);
  B(2.543, 1.259, 1.577, 3.293, 1.611, 1.636, green);
  for (const [l, r, u, d, n] of [
    [0, 1.795, 1.084, 0.322, 1],
    [1.795, 4.059, 2.925, 0.664, 2],
    [4.059, w, 4.812, 0.322, 1],
  ]) {
    opening(l, r, 3.477, 4.987, u - d, u + d, 3.682, 4.801, creamPlaster, green, n, green, 1.914);
    fourLeaf(u - d + 0.043, 0.078, 3.713, 2 * d - 0.092, 1.052, cream, n * 2);
    for (const a of [u - d - 0.041, u + d + 0.041])
      B(a - 0.038, -0.066, 3.596, a + 0.038, 0.012, 4.991, green);
  }
  B(-0.012, -0.071, 4.912, w + 0.011, 0.018, 5.067, green);
  gable(2.87, -0.047, 4.996, 5.846, 2.583, 4.507, creamPlaster, roseSlate, stone, false);
  for (const u of [1.161, 2.023, 2.87, 3.718, 4.563]) {
    const h = 7.382 - Math.abs(u - 2.87) * 0.885;
    B(u - 0.074, -0.111, 4.981, u + 0.074, -0.043, h, green);
  }
  B(-1.092, -0.029, 4.715, 11.92, 9.608, 4.793, umber);
  hip(-1.101, 0.006, 11.981, 9.666, 4.79, 7.415, 4.457, roseSlate);
  B(5.12, 0.794, 4.855, 5.657, 1.28, 7.675, umber);
  B(5.064, 0.742, 7.637, 5.724, 1.335, 7.754, plum);
  pipe(5.39, 1.073, 7.716, 8.067, 0.162, cedar);
  down(w - 0.142, 0.426, 4.812, stone, -1);
  B(2.192, -3.717, 0.074, 5.892, -0.02, 0.211, soil);
  setts(-0.731, 2.26, -4.31, -2.102, 0.453, 0.669, ash);
  for (const [x, y, k, r, h] of [
    [2.524, -2.665, species.Hosta, 1.012, 0.889],
    [3.146, -2.187, species.Sedge, 1.338, 0.977],
    [4.114, -1.512, species.Hydrangea, 1.583, 1.11],
    [5.249, -1.269, species.Yew, 1.733, 1.384],
    [4.394, -2.911, species.Sedge, 1.44, 0.922],
    [3.817, -3.487, species.Hosta, 1.03, 0.879],
    [5.223, -2.911, species.Hydrangea, 1.498, 1.018],
  ])
    bed(x, y, k, r, h, 0.21);
}
function clinker505(w, { path, bed, box }) {
  // The front door is offset from the garden step. Route the path into
  // the left opening of the railing; the landing carries it to the right.
  opening(0, 3.334, 0.088, 3.471, 0.116, 2.729, 1.202, 2.58, umber, cream, 4, stone, 2.17, green);
  B(0.037, -0.303, 0.128, 2.811, 0.009, 1.16, umber);
  for (const x of [0.027, 2.725]) B(x, -0.302, 1.136, x + 0.136, 0.063, 2.714, umber);
  B(0.129, -0.099, 1.866, 2.741, 0.088, 1.918, cream);
  for (let j = 0; j < 21; j++) panel(0.14, 2.692, 0.263, 1.277 + j * 0.058, 1.323 + j * 0.058, cream);
  B(-0.096, -0.526, 2.608, 2.91, 0.084, 2.735, bronze);
  hip(-0.144, -0.557, 2.946, 0.151, 2.721, 3.144, 0.38, roseSlate);
  opening(3.334, w, 0.089, 3.466, 4.098, 5.164, 0.556, 2.593, umber, timber, 1, stone, 2.313, puttyWall);
  B(4.147, 0.014, 0.544, 5.111, 0.113, 1.068, bronze);
  B(4.113, -0.039, 1.772, 5.127, 0.096, 1.809, timber);
  for (let i = 0; i < 3; i++) {
    const u = 4.308 + i * 0.305;
    ring(u, -0.066, 1.631, 0.133, 0.159, dark, 0.014, 12);
    pipe(u, -0.037, 1.072, 1.54, 0.012, iron);
  }
  key(5.029, 1.412);
  light(3.815, -0.151, 2.193, 0.079);
  B(5.301, -0.052, 1.786, 5.591, 0.023, 1.919, cream);
  line('505', 5.446, -0.069, 1.802, 0.227, 0.093, ink);
  head(4.633, -0.063, 2.589, 0.572, 0.156, cedar);
  B(3.339, -1.163, 2.915, 5.993, 0.031, 3.029, timber);
  for (const u of [3.507, 3.757, 4.839, 5.586, 5.819])
    B(u - 0.063, -1.095, 2.776, u + 0.063, 0.039, 2.942, timber);
  B(3.308, -1.202, 3.027, 6.024, 0.066, 3.093, bronze);
  B(2.627, -1.799, 0.096, 5.93, 0.13, 0.534, band);
  B(2.624, -1.882, 0.497, 5.932, 0.113, 0.566, concrete);
  B(2.709, -2.205, 0.128, 4.154, -1.864, 0.336, concrete);
  for (const [a, b, n] of [
    [[2.73, -1.768], [2.73, -0.183], 8],
    [[4.205, -1.77], [5.784, -1.77], 7],
    [[5.787, -1.77], [5.787, -0.118], 8],
  ]) {
    span(a, b, (u) => {
      B(0, -0.04, 1.388, u, 0.039, 1.451, ink);
      for (let j = 0; j <= n; j++) {
        const x = (u * j) / n;
        B(x - 0.014, -0.016, 0.556, x + 0.014, 0.017, 1.402, iron);
      }
    });
  }
  // The centre-to-centre axis is at 3.426 on the outside and crosses
  // the full-width dry landing. Do not report a straight walk through iron.
  path(3.426, 1.395, 2.205);
  box(4.247, -1.791, 5.901, 0.032);
  opening(0, w, 3.464, 4.878, 1.33, 4.334, 3.581, 4.711, creamPlaster, cream, 5, stone, 1.991);
  for (const z of [3.622, 3.858, 4.084, 4.313, 4.548, 4.739]) {
    B(0.02, -0.041, z, 1.32, 0.019, z + 0.025, stone);
    B(4.341, -0.04, z, w, 0.032, z + 0.025, stone);
  }
  B(1.161, -0.228, 4.746, 4.536, 0.122, 4.923, bronze);
  B(1.133, -0.281, 4.9, 4.577, 1.038, 4.968, roseSlate);
  down(5.881, 0.401, 4.804, bronze);
  B(0.034, -1.874, 0.062, 2.589, -0.018, 0.215, soil);
  bed(0.551, -1.051, species.Yew, 1.248, 1.082, 0.213);
  bed(1.689, -1.161, species.Hosta, 0.987, 0.631, 0.213);
  setts(-0.227, 5.909, -3.713, -1.855, 0.264, 0.463, concrete);
}

export function davenportEast() {
  for (const [id, label] of [
    [356143, '511 Davenport'],
    [356055, '507–509 Davenport'],
    [356069, '503–505 Davenport'],
    [356132, '501 Davenport / Louf'],
  ]) {
    const [, r] = davenportLots[id];
    group('达文波特路 · ' + label);
    if (id === 356132) {
      corner501(r);
      continue;
    }
    perimeter(r, (w, i) => {
      const route = porch(r, i, id);
      if (id === 356143) {
        if (i === 3) return house511(w, route);
        returningLights(
          w,
          5.306,
          creamPlaster,
          i === 1 ? [1.703, 4.512] : [1.367, 4.243, 8.069],
          green,
          i === 2,
        );
        return;
      }
      if (id === 356055) {
        if (i === 3) return pair507(w, route);
        if (i < 2)
          return returningLights(w, 5.167, taupe, i === 0 ? [1.51, 4.321] : [2.46, 5.15], dark, false);
        // Openings only on the unjoined parts of the party passage.
        returningLights(w, 5.162, taupe, i === 2 ? [2.774, 6.688] : [2.328, 6.403, 8.434], dark, true);
        return;
      }
      if (i === 5) return tudor503(w, route);
      if (i === 6) return clinker505(w, route);
      if (i === 3 || i === 4) return panel(0, w, 0, 0.047, 4.756, umber);
      returningLights(
        w,
        4.797,
        umber,
        i === 1 ? [1.601, 3.746, 8.126, 10.515] : [2.341, 6.632],
        cream,
        i !== 1,
      );
    });
    plate(r, id === 356143 ? 5.267 : id === 356055 ? 5.121 : 4.741, shingles);
  }
}
