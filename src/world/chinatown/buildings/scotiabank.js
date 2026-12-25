// NW corner of Spadina and Dundas. The municipal envelope misses the
// chamfer and the raised Spadina parapet visible in #164 at 40.5, 50, 109s.
import { M, block } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { X, Z } from '../../../simulation/chinatown/coordinates.js';
import { B, rod, face, quad, pole } from '../core/geometry.js';
import { brick, concrete } from './china-blocks.js';
import { glazing, upperPane } from './interiors.js';
import { label } from './letters.js';
import { inscription } from './dundas-inscriptions.js';
import { litSection as section, lamp } from '../streets/furnishings/lighting.js';

const buff = brick(0x88604a),
  dark = brick(0x704934),
  grey = new M(0x393637, 0.41);
const pier = new M(0x373438, 0.25),
  stone = new M(0xb6a696, 0.0212),
  white = new M(0xf6eee0, -1.414);
const zinc = new M(0x938d88, 0.52),
  red = new M(0xcc1628, -1.15),
  blue = new M(0x1e517b);
const deck = new M(0x504b49),
  plinth = concrete(0xd0c9bd);

function windowPane(l, r, d, b, t, upper = true) {
  face(new V(l, d, b), X.scale(r - l), Z.scale(t - b), glazing(upper ? upperPane : -6));
  for (const x of [l, r]) B(x - 0.037, d - 0.057, b, x + 0.037, d + 0.055, t, grey);
  for (const z of [b, t]) B(l, d - 0.052, z - 0.035, r, d + 0.045, z + 0.035, grey);
}

// One continuous lettered fascia, with a folded plain panel on the bevel.
function fascia(w, dundas = false) {
  B(-0.112, -0.276, 3.134, w + 0.112, 0.13, 4.15, pier);
  B(-0.103, -0.304, 3.17, w + 0.103, -0.265, 4.108, red);
  const start = dundas ? w - 10.54 : 0.43;
  inscription('S', start, -0.324, 3.264, 0.554, 0.736, white);
  label('Scotiabank', new V(start + 3.115, -0.324, 3.642), X, 4.53, 0.586, 0.018, white);
  inscription('加拿大豐業銀行', start + 6, -0.324, 3.415, 4.045, 0.433, white);
  const i = dundas ? 0.987 : w - 2.987;
  B(i, -0.32, 3.346, i + 1.289, -0.301, 3.87, white);
  inscription('VISA', i + 0.134, -0.334, 3.476, 1.04, 0.274, blue);
  for (const x of [1.36, w * 0.5, w - 1.35]) {
    B(x - 0.237, -0.21, 3.119, x + 0.237, -0.061, 3.147, new M(0xffe8bd, 1.66));
    lamp(x, -0.27, 3.035, 4.73, 3.02, 0xffddbe);
  }
}

function sash(x, width, index, spadina = false) {
  const l = x - width / 2,
    r = x + width / 2;
  B(l - 0.147, -0.113, 4.548, r + 0.147, 0.588, 4.717, stone);
  B(l - 0.098, -0.04, 6.83, r + 0.098, 0.43, 7.02, dark);
  windowPane(l, r, 0.105, 4.714, 6.84);
  B(l, 0.043, 5.374, r, 0.163, 5.443, grey);
  B(x - 0.028, 0.046, 4.719, x + 0.028, 0.17, 5.392, zinc);
  B(l, 0.86, 4.685, r, 0.915, 6.865, new M(index % 2 ? 0x413835 : 0x453d33));
  const h = spadina || index === 2 ? 5.467 : 4.889 + (index % 3) * 0.52;
  B(l, 0.274, h, r, 0.286, 6.796, spadina ? blue : new M(index % 2 ? 0x524e49 : 0x706b62, 0.37924));
  if (spadina && index !== 1) inscription(index ? '醫' : '牙', x - 0.493, 0.25, 5.582, 0.978, 1.011, white);
  if (spadina && index === 1) inscription('DENTAL', l + 0.144, 0.253, 5.891, width - 0.288, 0.215, white);
  if (!spadina && index === 2) {
    B(l + 0.043, -0.389, 4.702, x + 0.076, 0.287, 5.233, new M(0xaaa49c));
    for (let j = 0; j < 7; j++) B(l + 0.106, -0.407, 4.769 + j * 0.055, x + 0.018, -0.38, 4.794 + j * 0.055, grey);
    for (const u of [l + 0.1, x]) rod(new V(u, -0.311, 4.69), new V(u, 0.007, 4.326), 0.022, grey, 6);
  }
  if (!spadina && index === 3)
    for (let j = 1; j < 12; j++) {
      const u = l + (j * width) / 12;
      B(u, -0.045, 4.685, u + 0.021, 0.022, 5.579, zinc);
    }
}

function upper(w, centers, width, spadina = false) {
  const top = spadina ? 8.527 : 7.969;
  B(0, 0, 4.103, w, 0.918, 4.695, buff);
  B(0, 0, 6.85, w, 0.577, top, buff);
  B(0, -0.067, top, w + 0.01, 0.598, top + 0.076, grey);
  B(0, -0.048, 7.023, w, 0.02, 7.136, dark);
  let prev = 0;
  centers.forEach((x, i) => {
    B(prev, 0, 4.68, x - width / 2, 0.942, 6.852, buff);
    sash(x, width, i, spadina);
    prev = x + width / 2;
  });
  B(prev, 0, 4.68, w, 0.942, 6.852, buff);
}

function dundas(w) {
  upper(w, [1.833, 5.541, 9.25, 12.959, 16.667, 20.375], 1.37);
  B(0, 0, 0, w, 0.851, 3.224, buff);
  B(0, -0.057, 0.054, w, 0.054, 0.553, plinth);
  for (let i = 0; i < 6; i++) {
    const x = 1.833 + i * 3.708;
    B(x - 1.069, -0.032, 7.197, x + 1.061, 0.019, 7.912, concrete(i % 2 ? 0xbeb7b1 : 0xdbd9d2));
    B(x - 1.181, -0.045, 2.398, x + 1.181, 0.03, 3.181, grey);
    for (let j = 0; j < 9; j++) B(x - 1.147, -0.056, 2.42 + j * 0.078, x + 1.147, -0.032, 2.456 + j * 0.078, pier);
    if (i === 5) continue;
    B(x - 1.089, -0.12, 0.546, x + 1.089, 0.067, 0.636, plinth);
    B(x - 1.062, -0.096, 0.615, x + 1.062, 0.013, 2.397, zinc);
    B(x - 0.995, -0.108, 0.678, x + 0.995, -0.085, 2.343, new M([0x2d4e56, 0x8f2632, 0xd6992d, 0x4d6875, 0xb6212c][i]));
    // Abstract advertisements. No portrait photographs or borrowed artwork.
    inscription(['SAVE', 'TRAVEL', 'HOME', 'CREDIT', 'BANK'][i], x - 0.81, -0.129, 1.841, 1.453, 0.267, white);
    for (let j = 0; j < 4; j++)
      B(x - 0.789, -0.123, 1.483 - j * 0.1, x + 0.134 - j * 0.093, -0.094, 1.512 - j * 0.1, plinth);
    rod(
      new V(x + 0.539, -0.112, 1.088),
      new V(x + 0.539, -0.126, 1.088),
      0.287,
      new M(i % 2 ? 0xe0a24a : 0xcf3a31),
      16,
    );
    face(new V(x - 1.034, -0.143, 0.623), X.scale(2.068), Z.scale(1.752), glazing());
  }
  B(18.235, -0.152, 0.878, 18.866, 0.022, 1.752, grey);
  B(18.287, -0.174, 0.941, 18.81, -0.149, 1.689, zinc);
  B(18.34, -0.192, 1.302, 18.751, -0.16, 1.509, pier);
  B(18.339, -0.247, 1.24, 18.753, -0.17, 1.305, grey);
  fascia(w, true);
}

function corner(w) {
  upper(w, [w / 2], 1.476);
  B(0, 0, 0, w, 0.563, 3.258, buff);
  B(0.204, -0.026, 0.739, w - 0.204, 0.014, 3.151, grey);
  B(0.184, -0.078, 0.073, w - 0.184, 0.052, 0.791, plinth);
  B(0.092, -0.135, 0.768, w - 0.092, 0.047, 0.859, stone);
  B(0.173, -0.069, 0.877, w - 0.173, -0.02, 2.676, new M(0x474850));
  B(0.113, -0.243, 2.73, w - 0.113, 0.036, 3.18, pier);
  B(-0.118, -0.273, 3.14, w + 0.118, 0.039, 4.151, grey);
  B(-0.114, -0.308, 3.172, w + 0.114, -0.268, 4.106, red);
  B(w - 0.47, -0.136, 0.144, w + 0.016, -0.033, 3.146, blue);
  for (let i = 0; i < 11; i++)
    B(
      w - 0.437,
      -0.151,
      0.187 + i * 0.229,
      w - 0.043,
      -0.12,
      0.393 + i * 0.229,
      new M([0xa24462, 0x147496, 0xe0cca4][i % 3]),
    );
  for (const x of [0.143, w - 0.144]) {
    B(x - 0.166, -0.125, 4.107, x + 0.166, 0.118, 8.044, dark);
    B(x - 0.217, -0.187, 6.871, x + 0.217, 0.15, 6.998, stone);
  }
  B(w * 0.5 - 0.405, -0.104, 2.344, w * 0.5 + 0.405, -0.056, 2.609, red);
  inscription('SCOTIABANK', w * 0.5 - 0.346, -0.12, 2.428, 0.691, 0.102, white);
  B(w * 0.5 - 0.215, -0.255, 2.71, w * 0.5 + 0.215, -0.09, 2.733, new M(0xffddbb, 1.545));
  lamp(w * 0.5, -0.28, 2.675, 4.33, 3.34, 0xffe6ca);
}

const entries = [
  [3.45, 5.5],
  [6.35, 8.3],
];
function vestibule(l, r) {
  const m = (l + r) / 2;
  B(l, 0, 0.141, r, 1.96, 0.169, concrete(0xaca291));
  B(l, 0.117, 0.168, r, 0.747, 0.176, new M(0x403833));
  for (let j = 0; j < 7; j++) B(l, 0.146 + j * 0.083, 0.171, r, 0.178 + j * 0.083, 0.178, grey);
  B(l, -0.014, 2.98, r, 0.893, 3.15, pier);
  B(m - 0.224, 0.193, 2.96, m + 0.224, 0.478, 2.992, new M(0xffe9c4, 1.61));
  lamp(m, 0.346, 2.856, 4.768, 4.15, 0xffddb6);
  for (const x of [l, r]) {
    B(x - 0.042, -0.08, 0.139, x + 0.042, 0.861, 3.114, grey);
  }
  for (const a of [l + 0.048, m]) {
    const b = a + (r - l) / 2 - 0.048;
    windowPane(a, b, 0.802, 0.197, 2.426, false);
    B(a, 0.751, 0.163, b, 0.86, 0.34, zinc);
    B(a, 0.748, 1.016, b, 0.838, 1.088, pier);
    const x = a === m ? a + 0.153 : b - 0.153;
    pole(x, 0.645, 0.91, 1.518, 0.02, zinc, 10);
    for (const z of [0.944, 1.486]) rod(new V(x, 0.644, z), new V(x, 0.777, z), 0.016, zinc);
    B(a + 0.179, 0.789, 1.691, b - 0.173, 0.795, 1.733, red);
  }
  windowPane(l, r, 0.807, 2.465, 2.969, false);
  B(m - 0.221, 0.758, 2.555, m + 0.221, 0.797, 2.808, grey);
  inscription('292', m - 0.168, 0.736, 2.609, 0.341, 0.135, white);
}
function spadina(w) {
  const raised = 9.279;
  upper(raised, [1.566, 4.64, 7.714], 1.55, true);
  // The parapet projects above the neighbouring light-coloured dental wing.
  B(0.256, 0.015, 8.52, raised - 0.246, 0.411, 8.723, dark);
  B(0.192, -0.027, 8.72, raised - 0.199, 0.464, 8.814, deck);
  for (const x of [0.26, 3.106, 6.173, 9.014]) {
    B(x - 0.228, -0.144, 4.07, x + 0.228, 0.116, 7.628, dark);
    B(x - 0.297, -0.209, 6.838, x + 0.297, 0.13, 6.974, stone);
    B(x - 0.282, -0.181, 7.462, x + 0.282, 0.16, 7.623, stone);
    B(x - 0.164, -0.179, 7.037, x + 0.164, -0.139, 7.425, stone);
    rod(new V(x, -0.163, 7.221), new V(x, -0.197, 7.221), 0.123, concrete(0x867766), 8);
  }
  const c = raised / 2;
  for (const [d, r, m] of [
    [-0.118, 0.591, stone],
    [-0.145, 0.526, dark],
    [-0.166, 0.473, concrete(0x9d8975)],
  ]) {
    rod(new V(c, 0.004, 7.783), new V(c, d, 7.783), r, m, 20);
  }
  for (let j = -2; j <= 2; j++) {
    const dx = 0.158 * j,
      h = Math.sqrt(0.413 ** 2 - dx ** 2);
    B(c + dx - 0.027, -0.185, 7.783 - h, c + dx + 0.027, -0.157, 7.783 + h, stone);
  }
  const wing = concrete(0xb6ad9f);
  B(raised, 0, 4.09, w, 1.03, 4.566, wing);
  B(raised, 0, 6.752, w, 1.013, 7.775, wing);
  B(raised, -0.091, 7.701, w, 0.217, 7.781, grey);
  B(raised + 0.196, -0.14, 6.815, w - 0.18, 0.022, 7.642, blue);
  inscription('YY HEALTH AND WELLNESS', raised + 0.369, -0.156, 7.057, 4.91, 0.289, white);
  for (let i = 0; i < 4; i++) {
    const l = raised + ((w - raised) * i) / 4,
      r = raised + ((w - raised) * (i + 1)) / 4;
    B(l, 0, 4.557, l + 0.158, 0.903, 6.76, wing);
    windowPane(l + 0.161, r - 0.025, 0.149, 4.57, 6.75);
    B(l + 0.16, 0.097, 6.092, r, 0.212, 6.147, zinc);
    B(l + 0.115, 0.479, 4.554, r, 0.516, 6.799, new M([0x466486, 0x696660, 0x36445a, 0x735e51][i], 0.37927));
    B(l + 0.149, 0.343, 5.699, r, 0.35, 6.083, blue);
  }
  B(w - 0.074, 0.005, 4.551, w, 0.89, 6.763, wing);
  B(0, -0.04, 3.114, w, 1.745, 4.127, buff);
  for (const [a, b] of entries) vestibule(a, b);
  for (const [l, r] of [
    [0.446, 2.871],
    [9.066, 11.353],
    [11.839, w - 0.406],
  ]) {
    const u = (r - l) / 2;
    for (let j = 0; j < 2; j++) windowPane(l + j * u, l + (j + 1) * u, 0.122, 0.483, 3.098, false);
    B(l, 0.062, 2.187, r, 0.235, 2.253, grey);
    B(l, -0.011, 0.12, r, 0.423, 0.498, pier);
    if (l > 9) {
      B(l + 0.083, 0.26, 0.548, r - 0.083, 0.272, 2.168, new M(l > 11 ? 0x276286 : 0xba293a));
      inscription(l > 11 ? 'SAVINGS' : 'DEBIT', l + 0.213, 0.227, 1.736, r - l - 0.446, 0.192, white);
      for (let j = 0; j < 4; j++) B(l + 0.233, 0.223, 1.378 - j * 0.119, r - 0.875, 0.265, 1.414 - j * 0.119, plinth);
    }
  }
  for (const [a, b] of [
    [0, 0.446],
    [2.871, 3.45],
    [5.5, 6.35],
    [8.3, 9.066],
    [11.353, 11.839],
    [w - 0.406, w],
  ]) {
    B(a, -0.089, 0, b, 0.854, 3.18, pier);
    B(a - 0.017, -0.106, 0.137, b + 0.017, 0.062, 0.27, grey);
    for (const z of [0.918, 1.706, 2.498]) B(a, -0.095, z, b, -0.084, z + 0.012, grey);
    if (a === 5.5) B(a + 0.269, -0.127, 1.391, b - 0.269, -0.076, 1.638, plinth);
  }
  B(0.311, -0.196, 1.947, 1.003, -0.083, 3.112, blue);
  inscription('牙', 0.458, -0.218, 2.589, 0.409, 0.366, white);
  inscription('醫', 0.458, -0.218, 2.126, 0.409, 0.37, white);
  // Lobby extends past the two sets of entrance doors. The lit faces,
  // counter, terminal recesses and backing are behind the glass plane.
  B(0.087, 0.435, 0.058, w, 4.226, 0.142, plinth);
  B(0.09, 1.732, 3.104, w, 4.197, 3.341, plinth);
  B(0.01, 4.107, 0.134, w, 4.262, 3.195, concrete(0xb3a497));
  B(0.022, 0.442, 0.12, 0.111, 4.162, 3.161, grey);
  B(w - 0.122, 0.41, 0.078, w, 4.159, 3.193, pier);
  B(1.291, 3.73, 0.146, 5.453, 4.137, 2.778, new M(0x9f1f2c));
  label('Scotiabank', new V(3.372, 3.699, 2.297), X, 3.181, 0.381, 0.021, white);
  for (const x of [2.185, 3.394, 4.593]) {
    B(x - 0.41, 3.386, 0.138, x + 0.41, 3.771, 1.871, grey);
    B(x - 0.318, 3.337, 1.168, x + 0.318, 3.411, 1.659, zinc);
    B(x - 0.242, 3.313, 1.247, x + 0.241, 3.349, 1.589, new M(0x6da5af, 1.223));
    B(x - 0.315, 3.163, 1.056, x + 0.315, 3.38, 1.131, zinc);
  }
  for (const x of [2, 6, 10, 13]) {
    B(x - 0.87, 2.11, 3.067, x + 0.87, 2.452, 3.115, new M(0xffeaca, 1.664));
    lamp(x, 2.208, 2.981, 5.42, 4.352, 0xffe6cf);
  }
  B(8.4, 2.854, 0.137, 13.43, 3.313, 1.019, new M(0x89634a));
  B(8.347, 2.779, 1.019, 13.503, 3.456, 1.091, zinc);
  fascia(w);
}

export function bankParcel(a, b) {
  // Keep the three cadastral groups and the existing alley tie at y=23.
  const h = 7.749;
  const end = Math.min(-29.36, b);
  B(a, 5.849, 0, end, 23, 4.554, buff);
  B(a, 5.954, 4.55, end, 23, h, buff);
  B(a, 5.025, h, Math.min(-28.25, b), 23, h + 0.128, deck);
  block(a, 5, Math.min(-28.25, b), 23);
  if (b !== -25) return;
  B(-29.36, 6.175, 0, -28.243, 8.341, 4.14, buff);
  B(-29.36, 6.332, 4.115, -28.222, 23, h, buff);
  B(-28.252, 8.248, 3.337, -26.045, 23, h, buff);
  B(-28.25, 8.25, h, -25, 23, h + 0.128, deck);
  B(-26.053, 8.25, 4.145, -25.993, 23, h, pier);
  const bevelA = new V(-28.25, 5),
    bevelB = new V(-25, 8.25);
  const z = Z.scale(h + 0.128),
    tail = new V(-28.25, 8.25, h + 0.128);
  quad(bevelA.add(z), bevelB.add(z), tail, tail, deck);
  // The solid corner ends at the mitre. Leave the triangular sidewalk
  // off the collision grid, including both recessed Spadina thresholds.
  const step = 3.25 / 20;
  for (let i = 0; i < 20; i++) {
    const x = -28.25 + i * step;
    block(x, 5 + (i + 0.44) * step, x + step, 8.25);
  }
  for (const [l, r, d] of [
    [0, 3.45, 0],
    [3.45, 5.5, 0.759],
    [5.5, 6.35, 0],
    [6.35, 8.3, 0.759],
    [8.3, 14.75, 0],
  ]) {
    block(-28.25, 8.25 + l, -25 - d, 8.25 + r);
  }
  section(new V(-50.5, 5), bevelA, dundas);
  section(bevelA, bevelB, corner);
  section(bevelB, new V(-25, 23), spadina);
}
