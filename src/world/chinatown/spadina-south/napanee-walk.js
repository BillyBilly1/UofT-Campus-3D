// Public path, maintenance apron and bin compound between the two
// Atkinson courts, interpreted from 2025 Toronto aerial imagery.
import { block } from '../../../engine/geometry/context.js';
import { B, v, quad, panel, roofPanel, rod, pole, cream, cast, zinc, tin, slate, iron, oak } from './kit.js';
import { paint } from './joinery.js';
const grain = paint(0x907358, 0.0218),
  mulch = paint(0x58412f, 0.0217),
  fern = paint(0x506637, -0.71),
  dark = paint(0x3a4a2f, -0.71),
  sun = paint(0x7b914f, -0.71),
  light = paint(0x92a05d, -0.71),
  slab = paint(0xb9ad9f, 0.0214),
  tar = paint(0x767470, 0.0213),
  rust = paint(0xc06136, 0.158),
  orange = paint(0xe99042, 0.169),
  leaf = paint(0x385a4b),
  petrol = paint(0x355371),
  stone = paint(0x89837b, 0.0214);
function cut(x, y, width, length, m) {
  roofPanel(x, x + width, y, y + length, 0.144, m);
  for (let i = 1; i < width / 1.89; i++) roofPanel(x + i * 1.899, x + i * 1.899 + 0.018, y, y + length, 0.148, stone);
  for (let i = 1; i < length / 1.926; i++) roofPanel(x, x + width, y + i * 1.931, y + i * 1.931 + 0.021, 0.149, stone);
}
function container(x, y, m, cover) {
  for (const q of [-0.677, 0.677]) for (const s of [-0.444, 0.444]) pole(x + q, y + s, 0.136, 0.348, 0.098, iron, 6);
  B(x - 0.749, y - 0.534, 0.279, x + 0.756, y + 0.539, 1.198, m);
  B(x - 0.826, y - 0.611, 1.174, x + 0.828, y + 0.624, 1.232, cover);
  B(x - 0.816, y - 0.583, 1.214, x + 0.812, y + 0.589, 1.283, m);
  for (const q of [-0.718, 0.704]) {
    B(x + q - 0.057, y - 0.566, 0.316, x + q + 0.052, y - 0.519, 1.186, m);
    B(x + q - 0.064, y + 0.489, 1.248, x + q + 0.068, y + 0.591, 1.343, iron);
  }
  B(x - 0.389, y - 0.641, 1.091, x + 0.386, y - 0.522, 1.152, iron);
  panel(x - 0.221, x + 0.237, y - 0.544, 0.648, 0.903, cream);
  for (const q of [0.706, 0.754, 0.801]) panel(x - 0.159, x + 0.102, y - 0.557, q, q + 0.019, slate);
  block(x - 0.805, y - 0.583, x + 0.819, y + 0.592);
}
export function parkStore() {
  B(-132.381, -280.768, 0.092, -103.293, -261.629, 0.132, tar);
  roofPanel(-132.379, -103.287, -276.239, -273.632, 0.141, slab);
  cut(-114.808, -272.889, 10.912, 11.967, slab);
  cut(-131.982, -273.659, 17.316, 2.768, slab);
  cut(-131.967, -262.786, 19.801, 1.617, slab);
  cut(-131.914, -271.268, 2.087, 9.538, slab);
  for (const y of [-269.927, -267.906, -265.897, -263.89]) {
    roofPanel(-114.581, -111.694, y, y + 0.218, 0.154, tar);
    for (let u = -114.471; u < -111.751; u += 0.154) roofPanel(u, u + 0.049, y + 0.021, y + 0.183, 0.159, zinc);
  }
  for (const [x, y] of [
    [-109.681, -267.976],
    [-107.725, -268.511],
    [-109.17, -264.796],
  ]) {
    container(x, y, rust, orange);
    B(x - 0.744, y - 0.539, 1.283, x + 0.721, y + 0.033, 1.453, orange);
    for (const q of [-0.483, 0, 0.469]) B(x + q - 0.043, y - 0.514, 1.44, x + q + 0.04, y - 0.041, 1.487, rust);
  }
  for (const [x, y, m] of [
    [-105.123, -270.719, leaf],
    [-106.948, -270.715, petrol],
    [-119.832, -271.594, leaf],
    [-117.949, -271.594, leaf],
    [-116.088, -271.584, leaf],
    [-129.207, -271.877, slate],
    [-127.241, -272.131, leaf],
    [-134.456, -278.448, iron],
    [-132.525, -278.448, leaf],
    [-130.536, -278.448, slate],
    [-128.611, -278.448, leaf],
    [-117.311, -278.232, iron],
    [-115.292, -278.271, petrol],
    [-113.321, -278.249, leaf],
  ]) {
    container(x, y, m, iron);
  }
  for (const p of [-111.085, -108.582, -105.679]) pole(p, -262.912, 0.138, 0.927, 0.071, paint(0xc39835), 6);
  for (const [x, r] of [
    [-133.672, -120.267],
    [-115.736, -103.199],
  ]) {
    for (const z of [0.424, 1.013]) B(x, -279.823, z, r, -279.742, z + 0.051, iron);
    for (let u = x; u < r; u += 1.874) pole(u, -279.78, 0.123, 1.102, 0.043, iron, 6);
    block(x, -279.82, r, -279.72);
  }
}
export function napaneeWalk() {
  cut(-145.028, -214.182, 19.347, 2.129, slab);
  cut(-141.949, -223.873, 2.387, 10.104, slab);
  cut(-174.978, -210.248, 2.474, 10.518, slab);
  cut(-171.567, -199.927, 2.619, 11.144, slab);
  cut(-175.536, -201.708, 7.834, 1.936, slab);
  cut(-169.213, -196.016, 8.201, 1.715, slab);
  cut(-162.263, -208.974, 1.457, 14.51, slab);
  cut(-172.612, -209.372, 22.496, 1.732, slab);
  cut(-145.913, -202.988, 20.476, 1.491, slab);
  cut(-145.973, -207.279, 1.824, 5.76, slab);
  cut(-125.628, -206.656, 2.439, 5.387, slab);
  cut(-116.181, -218.241, 2.141, 12.049, slab);
  cut(-124.526, -218.32, 10.486, 2.592, slab);
  cut(-114.078, -216.468, 10.631, 1.719, slab);
  for (const [x, y, r, t] of [
    [-115.936, -214.49, -111.081, -212.484],
    [-160.437, -207.04, -155.111, -202.817],
    [-172.363, -206.44, -165.529, -203.686],
  ]) {
    B(x, y, 0.129, r, t, 0.171, grain);
    roofPanel(x + 0.074, r - 0.077, y + 0.067, t - 0.076, 0.183, mulch);
    for (let u = x + 0.613; u < r - 0.23; u += 0.732) {
      const p = v(u, y + 0.484, 0.194);
      for (const s of [-1, 1]) {
        for (const d of [-0.121, 0.047, 0.264]) {
          const b = v(u + 0.267 * s, y + 0.548 + d, 0.63 - 0.081 * s);
          quad(p, p.add(v(0.124, d, 0.161)), b, b.add(v(0.058, -0.054, -0.148)), s > 0 ? sun : fern);
          quad(p, b.add(v(-0.078, 0.037, -0.036)), b, p.add(v(-0.093, d, 0.159)), s > 0 ? sun : dark);
        }
      }
    }
  }
  for (const [x, y, r, t] of [
    [-172.481, -207.034, -172.392, -203.529],
    [-160.627, -202.771, -155.046, -202.679],
    [-115.957, -212.416, -111.024, -212.324],
  ]) {
    B(x, y, 0.121, r, t, 0.376, stone);
    B(x - 0.04, y - 0.039, 0.358, r + 0.039, t + 0.043, 0.412, cast);
  }
  // Courtyard lighting on the path edge keeps the centre route open.
  for (const [x, y] of [
    [-139.193, -219.432],
    [-115.248, -219.842],
    [-169.87, -201.992],
  ]) {
    pole(x, y, 0.142, 0.647, 0.146, iron, 7);
    pole(x, y, 0.603, 3.553, 0.06, slate, 7);
    B(x - 0.27, y - 0.278, 3.504, x + 0.27, y + 0.272, 3.598, cream);
    B(x - 0.313, y - 0.317, 3.593, x + 0.316, y + 0.323, 3.739, iron);
    block(x - 0.134, y - 0.131, x + 0.136, y + 0.124);
  }
}
function spray(x, y, z, k) {
  const a = v(x, y, 0.207),
    tip = v(x + 0.076 * k, y + 0.073, z);
  rod(a, tip, 0.012, dark, 4, 0.006);
  for (let i = 0; i < 8; i++) {
    const angle = i * 2.4 + k;
    const branch = a.add(tip.sub(a).scale(0.28 + i * 0.086));
    const off = v(Math.cos(angle) * 0.176, Math.sin(angle) * 0.155, 0.077);
    const across = v(-off.y * 0.207, off.x * 0.207, 0.012);
    const b = branch.add(off.scale(0.52)),
      c = branch.add(off),
      l = b.sub(across),
      r = b.add(across);
    const m = i > 5 ? (k > 0 ? light : sun) : i > 1 ? fern : dark;
    quad(branch, l, c, r, m);
    quad(branch, r, c, l, m);
  }
}
export function southBed(a, b) {
  // Split 107 Vanauley's former solid extrusion into a low kerbed bed
  // with tufted sedges. Round off the corners where the common walk turns.
  const y = -281.929;
  B(a + 0.197, y - 0.304, 0.12, b - 0.196, y + 0.311, 0.186, mulch);
  for (const [x, s] of [
    [a + 0.216, -1],
    [b - 0.216, 1],
  ]) {
    pole(x, y, 0.129, 0.191, 0.28, mulch, 10);
    let last;
    for (let j = 0; j <= 7; j++) {
      const t = ((j - 3.5) * Math.PI) / 7;
      const p = v(x + s * 0.249 * Math.cos(t), y + 0.336 * Math.sin(t), 0.211);
      if (last) rod(last, p, 0.044, grain, 5);
      last = p;
    }
  }
  for (const dy of [-0.336, 0.336]) rod(v(a + 0.216, y + dy, 0.211), v(b - 0.216, y + dy, 0.211), 0.045, grain, 5);
  for (const [q, h] of [
    [0.048, 0.372],
    [0.136, 0.411],
    [0.237, 0.623],
    [0.273, 0.557],
    [0.318, 0.617],
    [0.447, 0.476],
    [0.568, 0.561],
    [0.638, 0.688],
    [0.705, 0.566],
    [0.824, 0.498],
    [0.893, 0.582],
    [0.938, 0.416],
  ]) {
    const p = a + (b - a) * q;
    if (p < a + 0.196 || p > b - 0.198) continue;
    spray(p, y - 0.149, h, 1);
    spray(p + 0.064, y + 0.123, h + 0.07, -1);
  }
  for (let x = a + 0.411; x < b - 0.371; x += 0.197) {
    for (let j = 0; j < 7; j++) {
      const t = 2.398 * j;
      const base = v(x, y - 0.061 * j + 0.154, 0.183),
        off = v(0.099 * Math.cos(t), 0.137 * Math.sin(t), 0),
        end = base.add(off).add(v(0, 0, 0.244 - 0.084 * Math.sin(t)));
      const l = base.add(v(0.023, 0.019, 0)),
        r = end.add(v(0.012, 0.007, -0.051));
      quad(base, l, r, end, j < 4 ? dark : fern);
      quad(base, end, r, l, j > 3 ? sun : fern);
    }
  }
}
