// The bend opposite 68A Walmer. Toronto Massing, OSM and the 2025
// orthophoto define 8, 10, 10A, 10B and 12. View towards the first two
// is C5124837; C13541748 shows both 12's street and north elevations.
// Front detailing at 10A/B and the unseen return walls is inferred.
import {
  B,
  v,
  M,
  Z,
  tri,
  perimeter,
  plate,
  panel,
  rod,
  span,
  pipe,
  ring,
  arc,
  quad,
  line,
  hip,
  glazing,
  lamp,
  ink,
  cream,
  iron,
  zinc,
  lead,
  stone,
  brass,
  oak,
  ash,
  bronze,
} from '../spadina-link/detail.js';
import {
  gable,
  chimney,
  band,
  concrete,
  timber,
  soil,
  moss,
  shingles,
  chalk,
  ochre,
  bark,
  sill,
  russet,
  roofBrown,
  buff,
  gravel,
} from './parts.js';
import { shrub, species, border } from './gardens-detail.js';
import { opening } from '../dupont/brunswick-corner.js';
import { porch, light, setts } from '../dupont/davenport-office.js';
import { block } from '../../../engine/geometry/context.js';
import { doorPaths } from './walks.js';
const hop = new M(0x896c53, 0.0215),
  brindle = new M(0x926845, 0.0215),
  almond = new M(0xc9b99e, 0.0212),
  port = new M(0x552d26, 0.0218),
  rust = new M(0x9b5442, 0.0213),
  pebble = new M(0x878683, 0.0213),
  tile = new M(0x924935, 0.0213),
  grey = new M(0x8c8780, 0.0213);
function pathWithTurn(i, r, id, q, tx, w, d) {
  const u = v(...r[(i + 1) % r.length])
      .sub(v(...r[i]))
      .unit(),
    k = Z.cross(u);
  const entry = v(...r[i]).add(u.scale(q));
  // The first leg ends on the private transverse walkway. Continue to
  // the Kendal sidewalk in the courtyard geometry, with no diagonal cut.
  doorPaths.push({ id, bend: 0, entry, k, width: w, yStart: tx - 0.007, road: 'Kendal Ave N', d });
  B(q - w * 0.5, -d - 0.063, 0.07, q + w * 0.5, -tx + 0.064, 0.176, concrete);
  porch(r, i, id).box(q - w * 0.431, -tx + 0.073, q + w * 0.431, 0);
}
function pull(x, z, m) {
  B(x - 0.074, -0.042, z - 0.076, x + 0.064, 0.062, z + 0.072, m);
  B(x - 0.019, -0.088, z - 0.133, x + 0.019, 0.044, z + 0.045, m);
}
function eightDoor(w, r) {
  const x = 1.043;
  opening(0, w, 0.081, 3.891, 0.401, 1.716, 1.119, 3.311, hop, port, 1, stone, 2.139, almond);
  for (let j = 0; j < 9; j++) B(0.472 + j * 0.13, 0.046, 1.111, 0.594 + j * 0.13, 0.149, 3.252, port);
  B(0.841, 0.029, 2.236, 1.285, 0.091, 3.021, iron);
  panel(0.877, 1.251, 0.022, 2.27, 2.988, glazing());
  for (const a of [0.928, 1.052, 1.182]) B(a - 0.013, 0.013, 2.269, a + 0.014, 0.037, 2.989, bronze);
  for (const z of [2.379, 2.588, 2.793]) B(0.88, 0.007, z, 1.254, 0.033, z + 0.013, brass);
  pull(1.428, 2.053, brass);
  arc(1.058, -0.102, 3.305, 0.704, 0.171, 0.073, band, 11);
  for (const a of [0.421, 0.732, 1.051, 1.362, 1.678])
    B(a - 0.06, -0.081, 3.414, a + 0.078, 0.031, 3.687, stone);
  B(1.807, -0.081, 2.557, 2.051, 0.011, 2.77, port);
  line('8', 1.932, -0.091, 2.591, 0.139, 0.146, chalk);
  // Irregular stone piers hold dark wrought iron crooks with lanterns.
  for (const u of [0.013, 2.118]) {
    B(u - 0.219, -1.551, 0.074, u + 0.219, -1.138, 2.323, hop);
    for (let j = 0; j < 8; j++) {
      B(
        u - 0.233,
        -1.571,
        0.291 + j * 0.231,
        u + 0.231,
        -1.132,
        0.51 + j * 0.231,
        [pebble, buff, band, brindle, sill, bark, stone, grey][j],
      );
    }
    B(u - 0.286, -1.625, 2.267, u + 0.287, -1.081, 2.381, stone);
    pipe(u, -1.355, 2.378, 2.757, 0.021, iron);
    arc(u, -1.347, 2.758, 0.133, 0.139, 0.022, iron, 9, 0, Math.PI);
    light(u, -1.365, 2.391, 0.129);
  }
  for (let j = 0; j < 6; j++) B(0.211, -1.053 - j * 0.277, 0.086, 1.913, 0.119, 1.126 - 0.161 * j, band);
  for (const s of [1.868]) {
    pipe(s, -2.339, 0.14, 1.266, 0.026, ink);
    rod(v(s, -2.333, 1.265), v(s, -1.016, 2.024), 0.032, ink, 6);
  }
  porch(r, 1, 357960).path(x, 1.632, 2.437);
  opening(0, w, 3.874, 6.731, 0.447, 1.837, 4.708, 6.107, almond, port, 2, band, 2.091, pebble);
  for (const l of [0.254, 1.946]) B(l, -0.044, 3.887, l + 0.083, 0.022, 6.689, timber);
  B(-0.012, -0.052, 4.202, w, 0.027, 4.284, timber);
}
function ashlar(a, b, y, z, h) {
  // Three different course heights are visible either side of the
  // window. The larger quoins turn the full depth at the corner.
  for (const [lo, hi, m] of [
    [0.103, 0.353, hop],
    [0.359, 0.681, band],
    [0.689, 0.896, pebble],
    [0.903, 1.277, brindle],
    [1.285, 1.607, hop],
    [1.615, 1.826, buff],
    [1.834, 2.159, pebble],
    [2.165, 2.47, band],
    [2.477, 2.923, hop],
    [2.931, 3.11, band],
    [3.12, 3.413, brindle],
    [3.42, 3.804, band],
  ]) {
    if (lo >= h || hi <= z) continue;
    panel(a, b, y, Math.max(lo, z), Math.min(hi, h), m);
  }
}
function eightWide(w) {
  opening(0, w, 0.071, 3.875, 0.929, 3.761, 1.369, 3.043, hop, port, 4, band, 2.781, almond);
  ashlar(0, 0.936, -0.009, 0.081, 3.829);
  ashlar(3.741, w, -0.009, 0.081, 3.844);
  ashlar(0.937, 3.739, -0.009, 0.121, 1.227);
  ashlar(0.937, 3.739, -0.009, 3.241, 3.801);
  for (let j = 0; j < 11; j++) {
    const x = 0.844 + j * 0.272;
    B(x, -0.098, 3.051, x + 0.261, 0.021, 3.301, j === 5 ? stone : band);
  }
  B(0.929, 0.063, 2.442, 3.758, 0.111, 2.493, port);
  for (let i = 0; i < 4; i++)
    for (let k = 0; k < 2; k++) {
      const x = 1.152 + i * 0.685 + k * 0.294;
      for (const z of [1.697, 2.101, 2.729]) ring(x, 0.073, z, 0.123, 0.17, port, 0.018, 10);
    }
  B(1.092, 1.618, 1.364, 3.514, 2.211, 1.811, timber);
  B(1.573, 1.267, 1.341, 2.962, 1.74, 1.517, stone);
  opening(0, w, 3.866, 6.668, 1.089, 3.388, 4.701, 6.212, almond, port, 3, band, 1.944, pebble);
  B(1.127, 0.04, 5.669, 3.397, 0.095, 5.702, port);
  for (const x of [0.401, 1.017, 3.403, 4.201]) {
    B(x - 0.041, -0.091, 3.886, x + 0.041, 0.023, 6.688, timber);
  }
  for (const z of [3.839, 4.291, 6.324, 6.571]) B(-0.036, -0.111, z, w + 0.03, 0.027, z + 0.096, port);
  for (let j = 0; j < 19; j++) B(0.321 + j * 0.222, -0.097, 6.386, 0.354 + j * 0.222, -0.024, 6.594, timber);
  gable(2.357, -0.043, 6.649, 4.902, 2.445, 4.391, almond, shingles, port, false);
  for (const x of [0.839, 1.545, 2.357, 3.149, 3.856]) {
    const h = 8.966 - Math.abs(x - 2.357) * 1.011;
    B(x - 0.042, -0.126, 6.653, x + 0.042, -0.041, h, timber);
  }
  B(0.856, -0.119, 7.421, 3.859, -0.041, 7.502, port);
  B(-0.19, 0.031, 6.577, 7.486, 15.357, 6.747, stone);
  hip(-0.179, 0.082, 7.473, 15.345, 6.737, 8.994, 3.387, shingles);
  chimney(6.192, 4.723, 6.951, 9.081, 0.581, russet);
}
function tenDoor(w, r) {
  const x = 5.311;
  opening(0, 3.616, 0.08, 3.711, 0.601, 3.154, 1.013, 2.917, brindle, cream, 3, stone, 2.819, almond);
  for (const z of [1.484, 1.836, 2.184, 2.543]) B(0.64, 0.042, z, 3.102, 0.094, z + 0.033, cream);
  B(0.769, 1.118, 1.017, 2.831, 1.653, 1.408, oak);
  opening(3.616, w, 0.077, 3.711, 4.652, 5.996, 0.833, 3.033, brindle, moss, 2, band, 2.46, timber);
  B(4.717, 0.067, 0.819, 5.919, 0.134, 1.604, moss);
  B(4.707, 0.034, 2.638, 5.932, 0.136, 2.715, moss);
  pull(5.456, 1.793, brass);
  line('10', 6.363, -0.092, 2.088, 0.27, 0.192, cream);
  light(6.355, -0.107, 2.629, 0.103);
  B(0.349, -1.701, 3.003, 6.754, 0.012, 3.301, cream);
  B(0.272, -1.77, 3.297, 6.864, 0.071, 3.394, lead);
  hip(0.291, -1.77, 6.848, 0.059, 3.378, 3.839, 0.986, shingles);
  B(0.414, -1.784, 0.123, 6.689, 0.071, 0.808, band);
  for (const u of [0.599, 3.644, 6.529]) {
    B(u - 0.099, -1.594, 0.811, u + 0.094, -1.398, 3.102, cream);
    B(u - 0.142, -1.634, 2.831, u + 0.147, -1.358, 3.081, chalk);
  }
  for (let j = 0; j < 17; j++) B(0.763 + j * 0.174, -1.533, 0.814, 0.803 + j * 0.174, -1.482, 1.663, cream);
  B(0.467, -1.581, 1.597, 3.799, -1.451, 1.685, chalk);
  for (let j = 0; j < 4; j++) B(4.441, -1.996 - j * 0.309, 0.11, 6.168, -1.643, 0.819 - j * 0.157, concrete);
  pathWithTurn(7, r, 1346697731, x, 2.923, 1.678, 5.198);
  opening(0, 2.612, 3.704, 6.244, 0.988, 1.943, 4.086, 5.57, brindle, cream, 1, stone, 2.073);
  B(1, 0.061, 4.809, 1.932, 0.119, 4.862, cream);
  panel(2.612, 4.536, 0, 3.704, 6.251, brindle);
  const u = 3.536;
  for (let j = 0; j < 8; j++) {
    const a = (j * Math.PI) / 4,
      b = a + Math.PI / 4;
    const at = (q, r, d) => v(u + r * Math.cos(q + Math.PI / 8), d, 5.069 + r * Math.sin(q + Math.PI / 8));
    quad(at(a, 0.407, -0.072), at(b, 0.407, -0.072), at(b, 0.309, -0.072), at(a, 0.309, -0.072), cream);
    quad(v(u, -0.061, 5.069), at(a, 0.317, -0.061), at(b, 0.317, -0.061), v(u, -0.061, 5.069), glazing());
  }
  B(u - 0.013, -0.093, 4.748, u + 0.014, -0.061, 5.384, cream);
  B(3.201, -0.086, 5.066, 3.876, -0.057, 5.091, cream);
  opening(4.536, w, 3.706, 6.261, 5.064, 6.582, 4.053, 5.544, brindle, chalk, 2, stone, 1.836);
  B(-0.361, -0.319, 6.147, w + 0.344, 14.739, 6.288, cream);
  hip(-0.349, -0.283, w + 0.317, 14.713, 6.271, 8.435, 3.883, shingles);
  opening(2.429, 5.019, 6.386, 7.838, 2.791, 4.714, 6.621, 7.584, lead, cream, 2, band, 2.468);
  for (const u of [2.423, 5.01]) B(u - 0.034, -0.052, 6.221, u + 0.046, 3.707, 7.855, lead);
  B(2.407, -0.026, 6.223, 5.048, 0.066, 6.484, lead);
  gable(3.736, -0.043, 7.804, 2.714, 0.67, 3.852, lead, shingles, chalk, false);
  // Short dormer viewed from both private alleys. Close the underside
  // of the front flashing with a real 39 mm return and mitred end.
  for (const sign of [-1, 1]) {
    const peak = v(3.736, -0.274, 8.474),
      edge = peak.add(v(sign * 1.485, 0, -0.67 * (1 + 0.256 / 2.714))),
      inside = v(0, 0.039, 0),
      drop = v(0, 0.039, -0.064);
    const [a, b] = sign === 1 ? [edge, peak] : [peak, edge];
    quad(a.add(inside), a.add(drop), b.add(drop), b.add(inside), timber);
    if (sign === 1) tri(edge, edge.add(drop), edge.add(inside), timber);
    else tri(edge, edge.add(inside), edge.add(drop), timber);
  }
  chimney(1.123, 3.733, 6.592, 8.731, 0.593, russet);
}

function privateWindows(w, h, m, trim, levels) {
  // Only the exposed bands in each narrow side yard take visible rooms.
  const n = Math.max(1, Math.floor((w + 0.561) / 3.873));
  for (let j = 0; j < n; j++) {
    const a = (w * j) / n,
      b = (w * (j + 1)) / n,
      c = (a + b) * 0.5;
    for (let f = 0; f < levels; f++) {
      const z = (f * h) / levels,
        t = ((f + 1) * h) / levels,
        d = Math.min(0.675, (w * 0.331) / n);
      opening(
        a,
        b,
        z - 0.004,
        t + 0.008,
        c - d,
        c + d,
        z + 0.947,
        t - 0.367,
        m,
        trim,
        d > 0.54 ? 2 : 1,
        sill,
        1.498,
      );
      B(c - d + 0.059, 0.077, t - 1.102, c + d - 0.059, 0.137, t - 1.056, trim);
      if (f > 0) panel(c - d + 0.073, c + d - 0.073, 0.283, t - 1.109, t - 0.387, almond);
    }
  }
}
// The low, light-coloured paired roofs have distinct hips and cross
// gables. City ortho gives the projections, not the door or paint colours.
function westGable(x, y, z, w, rise, depth, m) {
  B(x - w * 0.5, y, z - 0.573, x + w * 0.5, y + depth, z, m);
  gable(x, y, z - 0.024, w, rise, depth, m, grey, cream, false);
  B(x - 0.323, y - 0.061, z + 0.036, x + 0.323, y + 0.056, z + 0.476, lead);
  for (let j = 0; j < 5; j++)
    B(x - 0.35, y - 0.104, z + 0.098 + j * 0.078, x + 0.353, y - 0.044, z + 0.121 + j * 0.078, chalk);
}
function tenA(w, r) {
  const x = 5.944;
  opening(0, 4.037, 0.074, 3.326, 0.6, 3.151, 1.113, 2.865, bark, cream, 3, stone, 2.853, almond);
  B(0.415, -0.293, 1.019, 3.357, 0.031, 1.176, sill);
  B(0.693, 0.032, 2.272, 3.069, 0.113, 2.314, chalk);
  for (const q of [0.72, 1.584, 2.379])
    for (let j = 0; j < 6; j++) panel(q, q + 0.653, 0.238, 2.492 + j * 0.049, 2.518 + j * 0.049, stone);
  B(0.728, 1.086, 1.161, 2.868, 1.588, 1.561, timber);
  B(0.691, 1.053, 1.53, 2.974, 1.659, 1.627, band);
  opening(4.037, w, 0.069, 3.326, x - 0.716, x + 0.729, 0.792, 2.938, bark, cream, 1, band, 2.713, grey);
  B(x - 0.554, 0.054, 0.805, x + 0.544, 0.098, 1.697, port);
  for (const a of [x - 0.489, x + 0.434]) B(a, 0.034, 1.398, a + 0.069, 0.126, 2.653, port);
  B(x - 0.48, 0.034, 2.521, x + 0.48, 0.116, 2.601, port);
  pull(x + 0.349, 1.616, brass);
  light(x - 1.027, -0.13, 2.181);
  B(6.819, -0.079, 1.916, 7.334, 0.002, 2.119, lead);
  line('10A', 7.079, -0.089, 1.95, 0.406, 0.119, chalk);
  for (let j = 0; j < 4; j++)
    B(x - 1.074, -0.89 - j * 0.286, 0.072, x + 1.041, 0.098, 0.806 - 0.164 * j, band);
  pathWithTurn(7, r, 357968, x, 1.748, 1.635, 6.243);
  for (const u of [4.91, 6.997]) {
    B(u - 0.086, -0.789, 0.743, u + 0.089, -0.622, 3.031, chalk);
    B(u - 0.164, -0.879, 0.115, u + 0.141, -0.567, 1.35, bark);
    B(u - 0.187, -0.912, 1.331, u + 0.162, -0.523, 1.419, sill);
  }
  B(4.694, -1.082, 2.969, 7.298, 0.124, 3.086, cream);
  hip(4.632, -1.152, 7.351, 0.129, 3.076, 3.666, 0.694, grey);
  opening(0, 3.88, 3.309, 5.984, 0.643, 3.129, 3.898, 5.379, almond, chalk, 3, band, 1.992);
  opening(3.88, w, 3.309, 5.984, 4.862, 6.938, 3.979, 5.441, almond, chalk, 2, band, 1.679);
  B(0, -0.138, 3.29, w, 0.077, 3.499, chalk);
  for (const u of [0.093, 3.827, w - 0.183]) B(u - 0.059, -0.064, 3.46, u + 0.067, 0.014, 5.823, cream);
  B(-0.073, -0.261, 5.812, w + 0.217, 14.496, 6.019, cream);
  hip(-0.049, -0.234, w + 0.205, 14.467, 5.99, 7.856, 3.426, grey);
  westGable(2.081, -0.149, 6.109, 3.612, 1.564, 4.076, almond);
  westGable(5.876, -0.051, 6.021, 2.855, 1.292, 3.941, almond);
  for (const u of [1.026, 5.762]) B(u, 5.412, 7.088, u + 0.572, 6.534, 7.414, zinc);
}
function tenB(w, r) {
  const x = 1.569;
  opening(0, w, 0.082, 3.117, 0.683, 2.398, 0.693, 2.819, russet, moss, 2, stone, 2.081, almond);
  B(0.732, 0.052, 0.691, 2.343, 0.113, 1.481, moss);
  for (const u of [1.451, 1.631]) pull(u, 1.626, brass);
  for (const q of [0.364, 2.748]) light(q, -0.141, 2.038, 0.088);
  B(2.619, -0.119, 1.512, 3.106, 0.018, 1.765, iron);
  line('10B', 2.855, -0.128, 1.562, 0.338, 0.137, cream);
  B(0.282, -1.536, 0.084, 2.971, 0.15, 0.696, concrete);
  for (let j = 0; j < 2; j++) B(0.377, -1.847 - j * 0.307, 0.088, 2.769, -1.517, 0.528 - 0.168 * j, band);
  for (const q of [0.457, 2.871]) {
    B(q - 0.101, -1.273, 0.686, q + 0.107, -1.054, 2.927, cream);
    B(q - 0.147, -1.316, 0.691, q + 0.151, -1.009, 1.268, sill);
  }
  B(0.034, -1.492, 2.913, 3.251, 0.043, 3.039, cream);
  hip(0.011, -1.528, 3.295, 0.096, 3.026, 3.657, 0.889, grey);
  opening(0, w, 3.103, 5.891, 0.817, 2.512, 3.744, 5.223, russet, cream, 2, band, 1.357);
  B(0.818, 0.068, 4.482, 2.509, 0.111, 4.526, chalk);
  porch(r, 6, 357947).path(x, 1.913, 2.154);
  B(-0.457, -0.939, 5.724, 7.636, 14.822, 5.931, cream);
  hip(-0.421, -0.903, 7.617, 14.798, 5.919, 7.756, 3.727, grey);
  westGable(1.701, -0.19, 5.98, 3.2, 1.54, 4.337, almond);
  westGable(5.267, -0.938, 6.038, 3.777, 1.62, 4.256, cream);
  chimney(6.237, 8.772, 6.445, 7.849, 0.42, russet);
}
function projectingWindow(w) {
  for (const [f, t, z, h] of [
    [0.071, 3.116, 0.991, 2.638],
    [3.113, 5.892, 3.667, 5.202],
  ]) {
    opening(0, w, f, t, 0.361, w - 0.361, z, h, russet, chalk, 3, band, 2.088, almond);
    B(0.402, 0.079, h - 0.475, w - 0.379, 0.139, h - 0.429, chalk);
    B(0.288, -0.129, h + 0.005, w - 0.287, 0.027, h + 0.144, sill);
    for (const u of [0.391, w - 1.073]) panel(u, u + 0.612, 0.241, z + 0.099, h - 0.143, stone);
  }
}
function apartmentLights(a, b, z, t, count) {
  const x = (a + b) * 0.5,
    d = count === 3 ? 1.466 : count === 2 ? 1.129 : 0.524;
  const lo = z < 0.137 ? 0.486 : z + 0.398,
    hi = t - 0.337;
  opening(a, b, z, t, x - d, x + d, lo, hi, hop, chalk, count, sill, 1.515, pebble);
  B(x - d, 0.061, hi - 0.613, x + d, 0.117, hi - 0.566, chalk);
  for (const q of [x - d - 0.066, x + d + 0.063]) {
    B(q - 0.094, -0.059, hi, q + 0.094, 0.012, hi + 0.208, sill);
    B(q - 0.059, -0.024, lo, q + 0.067, 0.024, hi, rust);
  }
  B(x - d, -0.042, hi, x + d, 0.021, hi + 0.184, rust);
  for (let j = 1; j < count * 4; j++) {
    const q = x - d + (j * (d * 2)) / (count * 4);
    panel(q - 0.009, q + 0.009, -0.046, hi, hi + 0.175, hop);
  }
  if (z < 0.2) panel(x - d + 0.073, x + d - 0.079, 0.309, lo + 0.088, hi - 0.086, grey);
}
function twelveSide(w, r, front) {
  // Apartment 12 has a garden elevation towards the street, not a
  // centred entrance. The actual door is down the north garden path.
  const bays = front
    ? [0, 1.933, 5.767, 8.036, 10.414, 13.895, 17.021, 20.141, 23.913, w]
    : [0, 3.812, 7.44, 10.953, 15.226, 19.462, 23.906, w];
  for (let j = 0; j + 1 < bays.length; j++) {
    const a = bays[j],
      b = bays[j + 1];
    for (let k = 0; k < 3; k++) {
      const z = [0.066, 2.337, 5.093][k],
        t = [2.35, 5.108, 7.893][k];
      if (!k && front && j === 4) {
        const x = 12.083;
        opening(a, b, z, t, 11.221, 12.97, 0.227, 2.262, hop, darkMetal, 2, sill, 2.849, almond);
        B(11.291, 0.032, 0.232, 12.908, 0.123, 0.753, port);
        B(11.273, 0.041, 1.909, 12.927, 0.121, 1.956, port);
        pull(11.951, 1.192, brass);
        pull(12.199, 1.192, brass);
        pathWithTurn(5, r, 357498, x, 0.024, 1.855, 2.222);
        B(10.803, -1.566, 2.285, 13.387, 0.104, 2.392, cream);
        hip(10.787, -1.617, 13.449, 0.102, 2.378, 2.98, 0.811, tile);
        for (const u of [10.921, 13.249]) {
          pipe(u, -1.419, 0.127, 2.302, 0.038, ink);
          light(u, -0.103, 1.714, 0.081);
        }
        B(10.629, -0.077, 1.052, 11.034, 0.031, 1.332, darkMetal);
        line('12', 10.832, -0.086, 1.12, 0.288, 0.157, chalk);
      } else apartmentLights(a, b, z, t, b - a < 2.5 ? 1 : 2);
    }
  }
}
const darkMetal = new M(0x332f29, 0.462);
function twelveFront(w) {
  for (const [z, t] of [
    [0.064, 2.352],
    [2.339, 5.106],
    [5.095, 7.883],
  ]) {
    apartmentLights(0, 5.511, z, t, 3);
    apartmentLights(5.511, w, z, t, 3);
  }
  B(0, -0.078, 0.115, w, 0.027, 0.411, sill);
  for (const x of [0.205, w - 0.19]) {
    pipe(x, -0.097, 0.192, 7.831, 0.043, chalk);
    rod(v(x, -0.092, 7.615), v(x, -0.763, 7.856), 0.052, chalk, 6);
  }
  B(-1.298, -0.794, 7.694, w + 0.817, 28.01, 7.889, cream);
  hip(-1.274, -0.771, w + 0.796, 27.986, 7.876, 8.846, 5.076, tile);
  B(w - 0.207, 0.509, 7.892, w + 0.207, 1.13, 9.426, brindle);
  B(w - 0.269, 0.437, 9.36, w + 0.281, 1.203, 9.502, sill);
  pipe(w - 0.028, 0.803, 9.446, 9.673, 0.14, ink);
}

function slats(a, b, z, h, m) {
  span(a, b, (w) => {
    for (const u of [z + 0.146, h - 0.117]) B(0, -0.041, u, w, 0.046, u + 0.071, oak);
    const n = Math.max(1, Math.ceil(w / 1.911));
    for (let i = 0; i <= n; i++) {
      const x = (w * i) / n;
      B(x - 0.051, -0.052, 0.123, x + 0.051, 0.052, h + 0.072, timber);
      B(x - 0.064, -0.066, h + 0.052, x + 0.064, 0.067, h + 0.111, band);
    }
    for (let x = 0.04; x < w - 0.093; x += 0.151) B(x, -0.079, z, Math.min(x + 0.131, w), -0.028, h, m);
  });
  if (Math.abs(b[0] - a[0]) < 0.15 || Math.abs(b[1] - a[1]) < 0.15)
    block(a[0] - 0.036, a[1] - 0.036, b[0] + 0.037, b[1] + 0.036);
}
function backyard() {
  // The side lane at no. 8 is also the entrance to a two-car garage.
  // Both the apron and the old pavers wrap the measured footprint.
  B(-59.839, 1038.033, 0.098, -53.397, 1043.284, 0.159, concrete);
  B(-59.803, 1032.061, 0.106, -53.412, 1038.105, 2.625, brindle);
  B(-59.961, 1031.941, 2.607, -53.303, 1038.224, 2.712, lead);
  B(-59.919, 1031.969, 2.711, -53.337, 1038.197, 2.779, pebble);
  block(-59.775, 1032.078, -53.509, 1038.154);
  span([-53.41, 1038.105], [-59.803, 1038.105], () => {
    for (const x of [1.622, 4.739]) {
      B(x - 1.422, -0.102, 0.126, x + 1.419, 0.033, 2.457, cream);
      for (let j = 0; j < 6; j++)
        B(x - 1.341, -0.142, 0.183 + j * 0.36, x + 1.344, -0.096, 0.521 + j * 0.36, grey);
      for (const u of [x - 1.207, x - 0.541, x + 0.116, x + 0.751])
        B(u, -0.158, 2.034, u + 0.523, -0.142, 2.254, lead);
      B(x - 0.133, -0.187, 1.132, x + 0.132, -0.136, 1.176, ink);
    }
  });
  // Rear yard pool and narrow, light coping are visible between 66 and
  // 68 in the orthophoto. Recess the water below the raised apron.
  B(-55.912, 1018.594, 0.073, -45.447, 1024.681, 0.173, band);
  B(-55.388, 1019.454, 0.172, -46.345, 1024.092, 0.191, new M(0x3d8b9d, 0.426));
  for (const [a, b, r, t] of [
    [-55.667, 1019.164, -46.117, 1019.504],
    [-55.651, 1024.064, -46.133, 1024.386],
    [-55.621, 1019.501, -55.306, 1024.064],
    [-46.377, 1019.501, -46.092, 1024.064],
  ])
    B(a, b, 0.133, r, t, 0.243, sill);
  for (const x of [-48.136, -47.529]) {
    pipe(x, 1019.214, 0.145, 0.829, 0.024, iron);
    pipe(x, 1019.842, 0.191, 0.829, 0.024, iron);
    rod(v(x, 1019.218, 0.819), v(x, 1019.839, 0.821), 0.026, iron, 6);
  }
  block(-55.293, 1019.502, -46.365, 1024.039);
  slats([-56.66, 1017.731], [-56.661, 1025.686], 0.194, 1.655, timber);
  slats([-56.661, 1025.686], [-42.918, 1025.705], 0.223, 1.576, oak);
  slats([-55.161, 1017.71], [-43.81, 1017.71], 0.192, 1.548, timber);
  slats([-53.281, 1033.822], [-42.773, 1033.875], 0.158, 1.47, timber);
  slats([-52.308, 1041.463], [-43.365, 1041.532], 0.223, 1.296, oak);
  setts(-52.661, -47.683, 1033.921, 1039.487, 0.512, 0.553, band);
  B(-52.578, 1039.468, 0.128, -42.957, 1040.067, 0.161, concrete);
  border([-52.086, 1040.659], [-43.437, 1040.657], species.Yew, 1.12, 1.343, 1.681, 0.179);
  border([-42.775, 1042.086], [-30.043, 1042.373], species.Box, 1.14, 1.032, 0.74, 0.175);
  // The very narrow kerb strip alongside 68A is left clear. The hedge
  // stops before the oblique return to the Walmer porch.
  B(-42.963, 1041.39, 0.099, -29.13, 1042.83, 0.177, soil);
  for (const [x, y, k, r, h] of [
    [-46.588, 1038.542, species.Hydrangea, 1.368, 1.27],
    [-44.797, 1038.26, species.Spirea, 1.959, 1.627],
    [-50.152, 1034.61, species.Hosta, 1.199, 0.688],
    [-47.241, 1035.613, species.Box, 1.388, 1.021],
    [-55.836, 1028.675, species.Yew, 1.653, 1.644],
    [-56.649, 1023.387, species.Lily, 1.552, 1.317],
    [-62.216, 1040.869, species.Yew, 1.475, 1.524],
    [-61.271, 1041.611, species.Box, 1.423, 1.039],
    [-60.321, 1040.732, species.Hydrangea, 1.186, 1.089],
  ])
    shrub(x, y, k, r, h, 0.181);
}
function bendGarden() {
  // Sidewalk apron at 8/10 and the walk leading to 10A. The latter
  // meets the outside of the elbow, not the asphalt to the north.
  B(-76.013, 1043.014, 0.097, -65.074, 1044.757, 0.166, concrete);
  B(-76.904, 1043.033, 0.129, -75.114, 1051.747, 0.172, concrete);
  B(-76.928, 1051.632, 0.104, -74.838, 1053.974, 0.166, concrete);
  B(-76.851, 1053.921, 0.101, -75.882, 1056.238, 0.16, concrete);
  for (let j = 0; j < 6; j++) {
    const x = -75.202 + j * 1.406;
    B(x, 1043.006, 0.169, x + 0.016, 1044.754, 0.175, band);
  }
  B(-75.593, 1045.086, 0.087, -72.613, 1048.947, 0.171, soil);
  shrub(-74.231, 1046.413, species.Box, 1.941, 1.167, 0.17);
  shrub(-73.368, 1047.607, species.Sedge, 1.227, 0.881, 0.172);
  for (const q of [-76.065, -75.267]) B(q, 1044.882, 0.182, q + 0.017, 1051.685, 0.189, band);
  border([-69.858, 1040.849], [-71.815, 1040.821], species.Yew, 0.869, 0.99, 1.402);
  border([-76.333, 1041.012], [-76.321, 1042.388], species.Sedge, 0.72, 0.85, 0.914);
  border([-81.543, 1042.361], [-81.528, 1046.718], species.Hydrangea, 1.079, 1.126, 0.931);
  // The private walkway from the north door of 12 reaches the public
  // sidewalk at the lawn's edge, parallel to the iron garden rail.
  B(-95.254, 1075.122, 0.075, -75.886, 1076.932, 0.168, concrete);
  for (let j = 0; j < 13; j++)
    B(-94.676 + j * 1.414, 1075.117, 0.168, -94.652 + j * 1.414, 1076.915, 0.172, grey);
  for (const y of [1074.739, 1077.378]) {
    for (const z of [0.211, 0.853]) B(-91.137, y - 0.027, z, -77.821, y + 0.036, z + 0.042, ink);
    for (let i = 0; i < 72; i++) pipe(-91.118 + i * 0.187, y, 0.121, 0.907, 0.014, iron, 4);
    block(-91.121, y - 0.04, -77.789, y + 0.04);
  }
  border([-81.731, 1062.692], [-81.82, 1073.181], species.Lily, 0.808, 1.011, 0.827);
  border([-92.752, 1077.965], [-77.451, 1077.936], species.Box, 1.179, 1.591, 1.205);
  shrub(-80.733, 1074.342, species.Box, 1.53, 1.531);
  border([-81.232, 1056.928], [-81.271, 1059.672], species.Hydrangea, 0.947, 1.218, 1.141);
  B(-82.474, 1050.078, 0.089, -76.346, 1052.398, 0.165, band);
  slats([-97.947, 1040.976], [-80.988, 1041.026], 0.149, 1.287, timber);
  slats([-98.121, 1061.11], [-82.004, 1061.041], 0.142, 1.159, oak);
  slats([-97.937, 1041.018], [-97.972, 1061.103], 0.142, 1.593, oak);
  B(-107.446, 1048.405, 0.118, -100.936, 1054.519, 2.725, russet);
  hip(-107.529, 1048.28, -100.822, 1054.595, 2.721, 3.528, 2.746, roofBrown);
  block(-107.437, 1048.434, -100.981, 1054.481);
}
export function kendalBuildings([id, h, label, normal, r]) {
  const eight = id === 357960,
    ten = id === 1346697731,
    a = id === 357968,
    b = id === 357947,
    twelve = id === 357498;
  const eave = eight ? 6.708 : ten ? 6.255 : a ? 5.99 : b ? 5.888 : 7.881;
  perimeter(r, (w, i) => {
    if (eight && i === 1) return eightDoor(w, r);
    if (eight && i === 9) return eightWide(w);
    if (ten && i === 7) return tenDoor(w, r);
    if (a && i === 7) return tenA(w, r);
    if (b && i === 6) return tenB(w, r);
    if (b && i === 8) return projectingWindow(w);
    if (twelve && i === 4) return twelveFront(w);
    if (twelve && (i === 2 || i === 5)) return twelveSide(w, r, i === 5);
    const m = eight ? russet : ten ? brindle : a ? bark : b ? russet : hop;
    if (w < 2.361) return panel(0, w, 0, 0.067, eave, m);
    privateWindows(w, eave, m, eight ? port : cream, twelve ? 3 : 2);
  });
  plate(r, eave - 0.065, shingles);
  if (eight) backyard();
  if (a) bendGarden();
}
