// 200–206 Dupont, MLS C14263350 (Keller Williams Portfolio, Dec 2026).
// Photo 20 establishes the whole sequence from Value Buds to Hopson
// Grace. The municipal address of 206 is on the rear addition; its
// shopfront is the left half of 358901, not on the Huron return.
import {
  B,
  M,
  v,
  quad,
  panel,
  rod,
  span,
  pipe,
  line,
  ellipse,
  ring,
  arc,
  shade,
  brass,
  lamp,
  ink,
  iron,
  ash,
  zinc,
  lead,
  oak,
  cream,
  stone,
  chalk,
  glazing,
} from '../spadina-link/detail.js';
import { archCourse, moss, timber, concrete, band } from '../spadina-north/parts.js';
import { opening } from './brunswick-corner.js';
import { framedLight } from './north-infill.js';
import { plum, stucco, limestone } from './details.js';
const olive = new M(0xc3b99e, 0.0215),
  black = new M(0x333032, 0.28),
  sun = new M(0xf0cc26, 0.203),
  petal = new M(0xe96f86, 0.24),
  rose = new M(0xbc2449, 0.23),
  leaf = new M(0x467846, 0.27),
  cobalt = new M(0x244485, 0.31),
  taupe = new M(0x817568, 0.0214),
  green = new M(0x77865b, 0.21);
function lampHook(x, y, z, m) {
  let p = v(x, y, z);
  for (let i = 0; i <= 7; i++) {
    const a = (Math.PI * i) / 7,
      q = v(x, y - 0.365 + 0.364 * Math.cos(a), z + 0.476 + Math.sin(a) * 0.379);
    rod(p, q, 0.019, iron, 5);
    p = q;
  }
  pipe(x, y - 0.729, z + 0.294, z + 0.48, 0.043, m, 7);
  pipe(x, y - 0.729, z + 0.261, z + 0.32, 0.144, m, 10);
  pipe(x, y - 0.729, z + 0.239, z + 0.267, 0.113, lamp, 9);
}
function sash(l, b, y, z, t, n, m) {
  const w = b - l;
  B(l, y, z + (t - z) * 0.635, b, y + 0.079, z + (t - z) * 0.635 + 0.046, m);
  for (let j = 1; j < n; j++) {
    const x = l + (w * j) / n;
    B(x - 0.024, y, z, x + 0.024, y + 0.067, t, m);
  }
}
function vase(x, y, z, m, flowers) {
  pipe(x, y, z, z + 0.186, 0.078, m, 7);
  pipe(x, y, z + 0.162, z + 0.241, 0.048, m, 7);
  if (!flowers) return;
  for (const [j, h] of [
    [-0.102, 0.394],
    [0, 0.477],
    [0.11, 0.41],
  ]) {
    rod(v(x, y, z + 0.231), v(x + j, y, z + h), 0.009, leaf, 4);
    ellipse(x + j, y - 0.015, z + h, 0.064, 0.059, flowers, 7);
    ellipse(x + j + 0.013, y - 0.022, z + h, 0.032, 0.035, petal, 7);
  }
}
function roseBay(h) {
  // Each leaf of the folded brick bay is built in the tangent frame
  // of the corresponding window. Open behind the side lights.
  const p = [
    [0.556, 0],
    [1.086, -0.461],
    [2.324, -0.461],
    [2.821, 0],
  ];
  for (let i = 0; i < 3; i++)
    span(p[i], p[i + 1], (w) => {
      const m = i === 1 ? 0.106 : 0.112;
      if (i === 1)
        opening(0, w, 0.073, 1.385, 0.158, w - 0.152, 0.356, 1.034, olive, cream, 2, stone, 0.683, iron);
      else panel(0, w, 0, 0.059, 1.385, olive);
      for (const [z, t, l, b] of [
        [1.385, 4.078, 1.932, 3.733],
        [4.078, h - 0.892, 4.743, 6.322],
      ]) {
        panel(0, m, 0, z, t, olive);
        panel(w - m, w, 0, z, t, olive);
        panel(m, w - m, 0, z, l, olive);
        panel(m, w - m, 0, b, t, olive);
        // Restrict returns to the external reveal. A continuous rear room
        // catches rays entering on the angled cheeks.
        panel(m, w - m, 0.072, l, b, glazing(-7));
        for (const c of [m, w - m]) B(c - 0.034, -0.031, l, c + 0.034, 0.093, b, limestone);
        for (const c of [l, l + (b - l) * 0.709, b - 0.039]) B(m, -0.019, c, w - m, 0.092, c + 0.04, band);
        B(0.01, -0.094, l - 0.118, w - 0.01, 0.061, l, stone);
        B(0.014, -0.051, b, w - 0.014, 0.125, b + 0.094, band);
      }
    });
  for (const [z, t] of [
    [1.385, 4.078],
    [4.078, h - 0.892],
  ]) {
    B(0.549, -0.463, z - 0.048, 2.824, 2.817, z + 0.023, stone);
    B(0.552, -0.464, t - 0.051, 2.824, 2.818, t + 0.013, cream);
    panel(0.548, 2.829, 2.819, z, t, stucco);
    for (const a of [0.556, 2.806]) B(a - 0.012, 0, z, a + 0.01, 2.826, t, olive);
  }
  // A-frame and three glass shelves, matching photos 2 and 3.
  for (const y of [0.114, 0.541])
    for (const x of [0.921, 2.381]) rod(v(x, y, 1.39), v(1.669, y, 3.511), 0.041, timber, 5);
  for (const [z, l, r] of [
    [1.979, 0.692, 2.62],
    [2.395, 0.724, 2.557],
    [2.825, 0.84, 2.449],
  ]) {
    B(l, 0.077, z, r, 0.653, z + 0.022, glazing(-7));
    B(l, 0.049, z, r, 0.092, z + 0.026, zinc);
  }
  vase(1.471, 0.138, 2.004, cobalt, petal);
  vase(1.869, 0.219, 2.004, cream, rose);
  vase(1.62, 0.209, 2.417, band, rose);
  vase(2.141, 0.248, 2.417, cream, null);
  B(0.719, 1.952, 1.411, 2.686, 2.401, 2.295, chalk);
  B(0.662, 1.899, 2.291, 2.76, 2.505, 2.358, stone);
  for (const a of [0.691, 1.578, 2.673]) B(a - 0.019, 2.425, 2.352, a + 0.021, 2.487, 3.963, iron);
  for (const z of [2.595, 3.017, 3.433]) {
    B(0.671, 2.378, z, 2.685, 2.694, z + 0.027, glazing(-7));
    for (const a of [1.184, 1.57, 2.101]) vase(a, 2.511, z + 0.027, cobalt, null);
  }
  B(0.742, 0.073, 4.742, 2.674, 0.267, 5.601, cream);
}
export function florist(w, h, link) {
  const z = 1.267,
    top = 3.711;
  roseBay(h);
  panel(0, 0.556, 0, 0.061, h, olive);
  panel(2.821, w, 0, 0.064, z, olive);
  panel(0.556, 2.821, 0, h - 0.892, h, olive);
  opening(2.821, w, 4.078, h, 4.589, 5.471, 4.755, 6.248, olive, band, 1, stone, 1.66);
  sash(4.598, 5.457, 0.052, 4.765, 6.261, 1, cream);
  for (const t of [5.12, 5.409, 5.711]) B(4.604, 0.035, t, 5.462, 0.128, t + 0.034, band);
  for (const [a, b, x, no] of [
    [2.821, 4.636, 3.993, '204'],
    [4.636, w, 5.532, '202'],
  ]) {
    const l = x - 0.481,
      r = x + 0.481;
    opening(a, b, z, 4.078, l, r, z, top, olive, band, 1, null, 2.446, stucco);
    archCourse(x, -0.013, top, 0.534, 0.061, 0.071, band, 8);
    B(l, 0.069, z, r, 0.141, z + 0.936, olive);
    for (const q of [x - 0.356, x + 0.026]) {
      panel(q, q + 0.326, 0.052, z + 0.154, z + 0.771, band);
      panel(q + 0.032, q + 0.294, 0.049, z + 0.189, z + 0.732, olive);
    }
    B(l, 0.029, z + 0.922, r, 0.162, z + 1.023, band);
    B(l + 0.084, -0.066, z + 0.777, l + 0.118, 0.114, z + 1.059, brass);
    if (no === '204') {
      ring(x, 0.042, z + 1.921, 0.222, 0.221, rose, 0.054, 15);
      for (const dx of [-0.152, 0.146]) ellipse(x + dx, 0.033, z + 1.77, 0.035, 0.037, petal, 6);
      B(x - 0.135, 0.044, z + 1.224, x + 0.149, 0.112, z + 1.557, chalk);
      line('204', x, -0.031, 3.837, 0.416, 0.141, ink);
    } else {
      panel(l + 0.062, r - 0.063, 0.118, z + 1.035, top - 0.072, stone);
      line('202', x, 0.064, z + 1.615, 0.237, 0.082, chalk);
    }
  }
  // Tall ornamental rose is mounted on a separate black plank.
  B(2.849, -0.097, 1.132, 3.414, 0.029, 3.837, black);
  rod(v(3.123, -0.134, 1.216), v(3.082, -0.146, 2.973), 0.019, leaf, 6);
  for (const [x, p] of [
    [2.992, 1.858],
    [3.214, 2.144],
    [3.21, 2.654],
  ])
    ellipse(x, -0.149, p, 0.146, 0.078, leaf, 8);
  for (const [r, m, y] of [
    [0.294, cream, -0.153],
    [0.267, petal, -0.159],
    [0.193, rose, -0.167],
    [0.137, petal, -0.172],
    [0.079, rose, -0.177],
  ])
    ellipse(3.084, y, 3.102, r, r * 0.952, m, 11);
  B(6.189, -0.138, 2.021, 6.463, 0.011, 2.403, lead);
  B(6.202, -0.157, 2.318, 6.454, -0.118, 2.361, stone);
  B(-0.084, -1.049, 3.986, w + 0.096, 0.059, 4.127, olive);
  B(-0.108, -1.124, 4.056, w + 0.103, -0.975, 4.693, olive);
  for (const u of [4.057, 4.657]) B(-0.119, -1.147, u, w + 0.117, -0.991, u + 0.031, stone);
  line('THE', 1.571, -1.155, 4.302, 0.667, 0.204, chalk);
  line('ROSE EMPORIUM', 4.218, -1.156, 4.194, 4.362, 0.366, chalk);
  for (const x of [0.821, 2.411, 4.166, 5.851]) lampHook(x, -1.073, 4.678, band);
  B(-0.027, -0.614, h - 0.969, w + 0.071, 0.045, h - 0.847, band);
  B(-0.026, -0.09, h - 0.175, w + 0.062, 0.051, h + 0.036, stone);
  pipe(w - 0.145, -0.883, 0.141, h - 0.856, 0.044, band, 7);
  // Two addresses use one concrete stair between two steel rails.
  B(3.105, -0.921, 0.129, w - 0.014, 0.019, z, concrete);
  for (let n = 0; n < 5; n++)
    B(3.865, -0.922 - 0.218 * (n + 1), 0.099, 5.594, -0.918 - 0.218 * n, z - 0.184 * n, stone);
  for (const [a, b, c] of [
    [3.105, 3.865, 3.865],
    [5.594, w - 0.044, 5.594],
  ]) {
    for (let x = a; x <= b; x += 0.123) B(x - 0.012, -0.923, z, x + 0.012, -0.898, z + 0.841, ink);
    B(a, -0.945, z + 0.826, b, -0.884, z + 0.867, ink);
    rod(v(c, -0.922, z + 0.85), v(c, -2.003, z - 0.913 + 0.85), 0.023, ink, 5);
    for (let n = 0; n < 6; n++)
      B(
        c - 0.013,
        -0.936 - n * 0.214,
        z - n * 0.182,
        c + 0.013,
        -0.901 - n * 0.214,
        z + 0.85 - n * 0.182,
        ink,
      );
  }
  link(4.729, 1.719, 2.012);
}
function railShop(w, h, x, m, glaze, top, trim, link) {
  const l = x - 0.568,
    r = x + 0.568;
  for (const [a, b] of [
    [0, l],
    [r, w],
  ])
    if (b - a < 0.739) panel(a, b, 0, 0.094, h, m);
    else
      opening(
        a,
        b,
        0.094,
        h,
        a + 0.197,
        b - 0.186,
        glaze,
        top,
        m,
        trim,
        Math.max(1, Math.round((b - a) / 1.63)),
        stone,
        3.277,
        stucco,
      );
  opening(l, r, 0.094, h, l + 0.015, r - 0.015, 0.17, top, m, trim, 1, null, 3.163, lead);
  B(l + 0.125, -0.043, 0.853, l + 0.165, 0.062, 1.507, trim);
  for (const t of [0.871, 1.476]) B(l + 0.129, -0.046, t, l + 0.161, 0.154, t + 0.033, trim);
  B(l, 0.066, 0.183, r, 0.168, 0.292, trim);
  B(l, -0.108, 0.128, r, 0.214, 0.194, stone);
  link(x, 1.333, 0);
}
export function cornerShop(w, h, link) {
  railShop(w, 4.061, 1.692, black, 0.804, 2.803, black, link);
  for (let x = 0.078; x < w; x += 0.148) panel(x, x + 0.011, -0.007, 2.803, 3.776, iron);
  for (const x of [0.53, 2.871, 5.024, 7.154]) lampHook(x, -0.095, 3.701, sun);
  B(0.173, -0.103, 2.958, w - 0.216, 0.038, 3.664, sun);
  line('VALUE BUDS', w * 0.5, -0.122, 3.078, 4.01, 0.422, black);
  for (const [a, b] of [
    [0.206, 0.949],
    [2.514, w - 0.242],
  ]) {
    panel(a, b, 0.117, 0.873, 2.711, sun);
    for (let x = a + 0.271; x < b - 0.223; x += 1.129)
      B(x - 0.146, 0.066, 2.285, x + 0.147, 0.128, 2.448, cream);
  }
  line('VALUE BUDS', 5.971, 0.094, 1.554, 2.597, 0.455, black);
  line('OPEN', 7.141, 0.078, 2.193, 0.504, 0.176, rose);
  B(1.223, 1.933, 0.18, 2.148, 2.543, 1.133, ink);
  B(1.18, 1.914, 1.099, 2.197, 2.595, 1.19, sun);
  for (const x of [1.356, 3.982, 6.398]) {
    const a = x === 1.356 ? 0 : x === 3.982 ? 2.692 : 5.193,
      b = x === 1.356 ? 2.692 : x === 3.982 ? 5.193 : w;
    opening(a, b, 4.061, h, x - 0.576, x + 0.576, 4.728, 6.625, cream, ash, 1, ink, 1.537);
    sash(x - 0.57, x + 0.57, 0.053, 4.748, 6.608, 1, ash);
  }
  B(0, -0.119, h - 0.204, w, 0.042, h + 0.016, stone);
  line('206', 1.701, 0.04, 2.514, 0.351, 0.112, cream);
}
export function hopson(w, h, link) {
  railShop(w, h, 5.869, taupe, 0.239, 2.744, ink, link);
  line('HOPSON GRACE', w * 0.5, -0.041, 2.971, 4.871, 0.236, cream);
  B(0, -0.073, h - 0.16, w, 0.034, h + 0.022, stone);
  for (const a of [0.731, 6.972]) {
    B(a, 0.985, 0.25, a + 3.949, 1.794, 0.982, oak);
    B(a - 0.05, 0.941, 0.963, a + 4.01, 1.845, 1.049, cream);
    for (const x of [a + 0.36, a + 1.285, a + 2.22, a + 3.18]) {
      pipe(x, 1.292, 1.044, 1.113, 0.166, cream, 10);
      pipe(x, 1.292, 1.113, 1.129, 0.156, brass, 10);
      vase(x + 0.206, 1.672, 1.041, stone, null);
    }
    for (const z of [0.641, 1.079, 1.452]) B(a, 2.849, z, a + 3.278, 3.209, z + 0.063, oak);
    for (const x of [a + 0.578, a + 3.294]) {
      pipe(x, 1.416, 2.153, 2.753, 0.017, iron, 5);
      pipe(x, 1.416, 2.091, 2.203, 0.182, lamp, 9);
    }
  }
  for (const a of [0.918, w - 2.901]) {
    B(a, -0.397, 0.131, a + 1.931, 0.003, 0.497, ink);
    for (const x of [a + 0.317, a + 0.96, a + 1.598]) pipe(x, -0.178, 0.482, 0.846, 0.225, green, 8);
  }
}
export function laundry(w, h, link) {
  railShop(w, 3.379, w - 0.748, stucco, 0.656, 2.745, iron, link);
  B(0.098, -0.171, 2.792, w - 0.088, 0.046, 3.288, cream);
  line('COIN LAUNDRY', w / 2, -0.192, 2.908, w - 0.536, 0.248, ink);
  for (let j = 0; j < 4; j++) {
    const a = 0.377 + j * 0.931;
    B(a, 0.761, 0.671, a + 0.904, 1.603, 1.551, stone);
    ellipse(a + 0.452, 0.741, 1.017, 0.241, 0.246, ink, 10);
    ring(a + 0.452, 0.735, 1.017, 0.273, 0.28, iron, 0.043, 10);
    panel(a + 0.087, a + 0.817, 0.74, 1.368, 1.472, chalk);
  }
  opening(0, w, 3.379, h, 0.763, w - 0.817, 4.247, 6.217, plum, cream, 3, stone, 1.482);
}
