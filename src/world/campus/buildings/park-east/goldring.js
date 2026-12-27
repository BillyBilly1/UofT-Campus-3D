// Wymilwood (1952) and Goldring (2013). The south entrance, a narrow
// glass slot east of the retained brick chimney, is offset by a full
// building wing from the original survey midpoint. The two generations
// also have different eaves. The 2024 ortho shows the fold continuing
// over the west dining room and a smaller return north of the setback.
import {
  M,
  B,
  v,
  Z,
  rod,
  pole,
  tri,
  quad,
  metal,
  ash,
  light,
  bronze,
  pale,
  reveal,
  letters,
  plate,
  lamp,
} from './common.js';
import { glass } from '../victoria/stone.js';
import { objects, ObjectValue } from '../../../../simulation/campus/trail-grade.js';
import { Budding, Plane, Linden } from '../../landscape/tree-sites.js';
import { block } from '../../../../engine/geometry/context.js';
const buff = new M(0xd1c4af, 0.0216),
  granite = new M(0x988879, 0.0216),
  grey = new M(0xb1aa9e, 0.0214),
  zinc = new M(0x564946, 0.37),
  top = new M(0x8a685f, 0.34),
  oak = new M(0x644334, 0.31),
  red = new M(0x864532, 0.0215),
  wood = new M(0xb27a49, 0.223),
  floor = new M(0x8d8073, 0.0222),
  render = new M(0xdad6c0, 0.0214),
  soil = new M(0x584234, 0.0218),
  turf = new M(0x6a7a36, 0.0217);

function veneer(f, a, b, z, h, width = 1.673, pitch = 1.32) {
  if (b - a < 0.041 || h - z < 0.033) return;
  f.panel(a, b, z, h, -0.018, granite);
  const n = Math.max(1, Math.round((b - a) / width)),
    rows = Math.max(1, Math.round((h - z) / pitch));
  for (let i = 0; i < n; i++)
    for (let j = 0; j < rows; j++) {
      const x = a + ((b - a) * i) / n,
        y = z + ((h - z) * j) / rows;
      f.panel(x + 0.009, x + (b - a) / n - 0.009, y + 0.007, y + (h - z) / rows - 0.008, 0.011, buff);
    }
}
function curtain(f, a, b, z, h, n, plane = -0.12, depth = 2.6, frame = bronze) {
  reveal(f, a, b, z, h, { divisions: n, frame, plane, depth, tint: 0x655b51, blind: false, sill: false });
  for (let j = 0; j <= n; j++) {
    const x = a + ((b - a) * j) / n;
    f.ledge(x - 0.032, x + 0.032, z, h, plane - 0.031, plane + 0.094, frame);
  }
  f.ledge(a, b, z, z + 0.069, plane - 0.032, plane + 0.093, frame);
}
function splitStone(f, x, z, h) {
  if (h - z < 0.074) return;
  f.ledge(x - 0.106, x + 0.104, z, h, -0.033, 0.045, ash);
  for (let i = 0; i < 9; i++) {
    const a = z + ((h - z) * i) / 9,
      b = z + ((h - z) * (i + 1)) / 9;
    const l = f.at(x - 0.088, a, 0.054),
      r = f.at(x + 0.09, a, 0.055);
    const p = f.at(x - 0.093, b, 0.058),
      q = f.at(x + 0.089, b, 0.059),
      m = f.at(x, 0.5 * (a + b), 0.127);
    tri(r, l, m, light);
    tri(l, p, m, grey);
    tri(p, q, m, granite);
    tri(q, r, m, ash);
  }
}
function boxWindow(f, a, b, z, h, sill, head, wide = false, dressed = true) {
  const width = b - a,
    x = (a + b) / 2,
    r = width * (wide ? 0.246 : 0.197);
  veneer(f, a, x - r, z, h);
  veneer(f, x + r, b, z, h);
  veneer(f, x - r, x + r, z, sill);
  veneer(f, x - r, x + r, head, h);
  reveal(f, x - r, x + r, sill, head, { plane: -0.223, depth: 2.63, transom: 0.776, sill: false });
  f.ledge(x - r - 0.056, x + r + 0.056, sill - 0.064, sill, -0.262, 0.023, metal);
  if (dressed) {
    splitStone(f, x + r - 0.085, z, sill);
    splitStone(f, x + r - 0.085, head, h);
  }
}
function offices(f, z, h, n, street = false, corner = false) {
  const w = f.width,
    d = w / n;
  curtain(f, 0, w, 0.193, 3.084, n * 2, street ? -0.467 : -0.171, 3.618);
  f.panel(0, w, z, 0.193, 0, grey);
  if (street) {
    for (const u of [0.213, d * 2.096, w - 0.268]) f.ledge(u - 0.161, u + 0.155, 0.036, 3.114, -0.601, 0.05, buff);
    f.ledge(0, w, 3.064, 3.217, -0.671, 0.012, grey);
  }
  for (let k = 0; k < 2; k++) {
    const floor = k ? 6.696 : 3.134,
      high = k ? h : 6.696;
    const lo = k ? 7.214 : 3.981,
      hi = k ? 9.459 : 6.05;
    if (street && k === 0) {
      const a = w - 2 * d;
      veneer(f, a, w, floor, lo);
      veneer(f, a, w, hi, high);
      curtain(f, a, w, lo, hi, 4);
      f.ledge(a, w, hi - 0.498, hi - 0.421, -0.19, -0.018, zinc);
      splitStone(f, w - d * 0.52, 3.152, lo);
    }
    if (corner && k === 1) {
      veneer(f, w - 2 * d, w, floor, lo);
      veneer(f, w - 2 * d, w, hi, high);
      curtain(f, w - 2 * d, w, lo, hi, 4);
    }
    for (let j = 0; j < ((street && k === 0) || (corner && k === 1) ? n - 2 : n); j++)
      boxWindow(f, j * d, (j + 1) * d, floor, high, lo, hi, k === 1);
  }
  f.ledge(-0.044, w + 0.044, h - 0.094, h + 0.009, -0.149, 0.102, zinc);
}
function atrium(f, z, h, front) {
  const w = f.width;
  if (front) {
    f.panel(0, w, z, 0.171, 0, grey);
    curtain(f, 0, w, 0.171, 2.863, 9, -0.364, 5.638, grey);
    f.ledge(0, w, 2.773, 3.161, -0.81, 2.761, buff);
    f.ledge(0, w - 0.113, 2.716, 2.784, -0.683, 2.704, wood);
    f.ledge(0, w, 2.821, 3.446, 2.697, 2.792, render);
    letters(f, 'GOLDRING STUDENT CENTRE', w * 0.542, 3.108, 5.654, 0.217, 2.828, metal);
    for (const u of [2.849, 3.146]) rod(f.at(u, 1.053, -0.193), f.at(u, 1.717, -0.193), 0.028, metal, 7);
    for (const u of [w - 1.819, w - 2.314]) rod(f.at(u, 0.201, 2.143), f.at(u, 2.724, 2.143), 0.052, grey, 8);
  } else {
    f.panel(0, w, z, 0.186, 0, ash);
    curtain(f, 0, w, 0.186, 3.164, Math.max(2, Math.round(w / 1.07)), -0.363, 2.464, oak);
    f.ledge(-0.19, w + 0.266, 2.924, 3.254, -0.447, 1.78, buff);
    for (const u of [0.18, w - 0.18]) f.ledge(u - 0.143, u + 0.142, 0.184, 3.062, -0.426, 0.057, wood);
  }
  curtain(f, 0, w, 3.161, h - 0.056, Math.max(3, Math.round(w / 1.028)), -0.149, front ? 6.151 : 3.802, metal);
  for (const y of [3.978, 6.629, 7.33, h - 0.631]) f.ledge(0, w, y, y + 0.079, -0.193, -0.026, metal);
  f.ledge(-0.052, w + 0.057, h - 0.111, h + 0.099, -0.194, 0.064, zinc);
  if (front) {
    // Open stair flight and gallery behind the two-storey glass.
    for (let j = 0; j < 17; j++) {
      const x = 7.967 - j * 0.311,
        t = 3.452 + j * 0.178;
      f.ledge(x - 0.316, x, t - 0.157, t, -2.726, -1.361, light);
      if (j % 4 === 0) rod(f.at(x, t, -1.334), f.at(x, t + 0.949, -1.334), 0.033, metal, 5);
    }
    rod(f.at(7.967, 4.401, -1.334), f.at(2.682, 7.436, -1.334), 0.04, bronze, 6);
    f.ledge(0, 2.922, 6.325, 6.475, -5.372, -1.091, grey);
    f.ledge(0, w, 3.118, 3.337, -4.915, -0.531, ash);
    for (const u of [1.291, 2.451, 4.39, 5.624, 6.884]) {
      f.ledge(u - 0.071, u + 0.075, 4.777, 5.811, -2.916, -2.748, lamp);
      rod(f.at(u, 5.805, -2.816), f.at(u, 6.681, -2.816), 0.016, metal, 5);
    }
  }
}
function original(f, z, n) {
  // Brown steel transoms and brick blades are in front of the original
  // two floors. Keep this lower eave below the newer stone and glass slot.
  const w = f.width,
    p = w / n;
  for (let i = 0; i < n; i++) {
    const a = p * i,
      b = a + p;
    f.panel(a, b, z, 0.446, 0, ash);
    curtain(f, a + 0.173, b - 0.173, 0.446, 2.614, 2, -0.474, 3.347, oak);
    f.ledge(a + 0.158, b - 0.16, 2.614, 3.833, -0.627, -0.213, render);
    curtain(f, a + 0.173, b - 0.173, 3.833, 6.817, 3, -0.597, 3.462, oak);
    f.ledge(a + 0.139, b - 0.139, 6.313, 6.407, -0.683, -0.517, bronze);
    f.ledge(a - 0.168, a + 0.179, z, 6.949, -0.754, 0.328, red);
    f.ledge(a - 0.158, a + 0.169, 6.734, 6.899, -0.581, 1.453, grey);
    f.ledge(a - 0.182, a + 0.193, 6.482, 6.711, 0.211, 0.464, buff);
  }
  f.ledge(w - 0.184, w + 0.097, z, 6.947, -0.754, 0.293, red);
  f.ledge(-0.126, w + 0.095, 6.821, 7.133, -0.896, 1.511, zinc);
  f.ledge(-0.126, w + 0.095, 6.835, 6.892, -0.671, 1.481, wood);
}
function zigzag(f, z, n, reach, wall = false) {
  const w = f.width,
    spring = 6.067,
    peak = 6.927;
  const p = w / n;
  for (let i = 0; i < n; i++) {
    const a = i * p,
      b = (i + 1) * p,
      m = (a + b) / 2;
    f.panel(a, b, z, 0.729, 0, grey);
    curtain(f, a + 0.093, b - 0.091, 0.729, 1.783, 2, -0.064, 1.635, ash);
    // The recessed dining wing sits on split block. Only the three
    // projecting bays at the garden end retain the exposed red brick.
    if (wall) {
      veneer(f, a, b, 1.782, 2.976, 0.437, 0.196);
      f.ledge(a, b, 1.771, 1.835, -0.072, 0.076, ash);
    } else {
      f.ledge(a, b, 1.782, 2.976, -0.111, 0.053, new M(0x6e422f, 0.0215));
      f.ledge(a, b, 1.767, 1.829, -0.168, 0.086, ash);
    }
    f.ledge(a - 0.117, a + 0.109, z, spring, -0.161, 0.201, pale);
    const closed = wall && i === 0;
    if (closed) {
      f.panel(a, b, 2.974, spring, 0, render);
      f.wedge(a, b, spring - 0.01, peak, 0, render);
      for (let j = 1; j <= 4; j++)
        for (let k = 1; k < 4; k++)
          f.panel(a + (p * j) / 5 - 0.064, a + (p * j) / 5 + 0.063, 3.118 + k * 0.627, 3.289 + k * 0.627, 0.026, zinc);
    } else {
      curtain(f, a + 0.092, b - 0.092, 2.974, spring, 1, -0.164, 3.779, oak);
      f.wedge(a + 0.091, b - 0.092, spring - 0.017, peak, -0.163, glass);
      f.wedge(a, b, spring - 0.035, peak, -2.317, zinc);
      const u = a + p * 0.675;
      f.ledge(u - 0.048, u + 0.048, 2.969, peak - 0.347, -0.193, -0.046, oak);
      f.ledge(u, b, 3.574, 3.653, -0.194, -0.05, oak);
    }
    for (const [l, r, y, t] of [
      [a, m, spring, peak],
      [m, b, peak, spring],
    ]) {
      // Both outer folded sheet and cream soffit. Every edge is closed
      // so the approach from the garden cannot see sky in an end bay.
      const at = (x, s, d) => f.at(x, s, d);
      const q = [at(r, t, 0.716), at(l, y, 0.716), at(l, y, -reach), at(r, t, -reach)];
      quad(...q, grey);
      quad(
        ...q
          .slice()
          .reverse()
          .map((v) => v.sub(Z.scale(0.152))),
        render,
      );
      quad(q[1], q[0], q[0].sub(Z.scale(0.239)), q[1].sub(Z.scale(0.239)), zinc);
      rod(f.at(l, y - 0.143, -0.071), f.at(r, t - 0.143, -0.071), 0.057, oak, 5);
    }
  }
  f.ledge(w - 0.117, w + 0.109, z, spring, -0.17, 0.196, pale);
}
function gardenWall(f, z, h) {
  const w = f.width;
  veneer(f, 0, w, z, 1.108, 1.817, 0.356);
  curtain(f, 0, w, 1.108, 3.819, 10, -0.171, 3.538);
  f.ledge(0, w, 3.732, 3.874, -0.262, 0.121, zinc);
  // Five deep single lights puncture horizontal stone courses.
  for (let j = 0; j < 5; j++) {
    const a = (w * j) / 5,
      b = (w * (j + 1)) / 5,
      x = (a + b) / 2,
      r = 0.673;
    veneer(f, a, x - r, 3.862, 8.566, 2.077, 0.418);
    veneer(f, x + r, b, 3.862, 8.566, 2.077, 0.418);
    veneer(f, x - r, x + r, 3.862, 5.106, 2.074, 0.418);
    veneer(f, x - r, x + r, 7.293, 8.566, 2.074, 0.418);
    reveal(f, x - r, x + r, 5.106, 7.293, { plane: -0.346, depth: 2.93, blind: false, frame: oak });
    f.ledge(x - r - 0.053, x - r + 0.078, 5.101, 7.291, -0.419, 0.012, wood);
  }
  f.ledge(-0.061, w + 0.038, 8.544, 8.684, -0.124, 0.064, buff);
}
function garden() {
  // Nested right-angle garden paths, low stair walls, pin lights and a
  // strip of trees face the retained folding windows. The main promenade
  // stays level with the game terrain to keep the established route open.
  B(1024.34, 489.396, 0.058, 1059.352, 514.163, 0.171, floor);
  B(1028.253, 495.282, 0.163, 1048.856, 512.941, 0.201, turf);
  for (let j = 0; j < 4; j++) {
    const x = 1034.286 + j * 4.276,
      y = 499.721 + j * 4.317;
    B(1028.288, y - 0.986, 0.197, x, y, 0.209, grey);
    B(x - 1.031, 495.288, 0.201, x + 0.003, y - 0.982, 0.209, grey);
  }
  B(1027.981, 494.81, 0.121, 1049.331, 495.22, 0.476, light);
  B(1027.778, 492.885, 0.124, 1028.177, 495.219, 0.512, light);
  B(1048.996, 495.184, 0.119, 1049.381, 500.671, 0.486, light);
  for (const [x, y] of [
    [1027.997, 513.72],
    [1032.446, 513.724],
    [1036.956, 513.73],
    [1041.452, 513.735],
    [1045.951, 513.739],
    [1051.261, 513.746],
    [1051.257, 501.329],
    [1051.252, 497.123],
  ]) {
    pole(x, y, 0.13, 0.655, 0.098, metal, 8);
    pole(x, y, 0.655, 0.796, 0.094, lamp, 8);
    pole(x, y, 0.797, 0.82, 0.103, metal, 8);
    block(x - 0.084, y - 0.087, x + 0.086, y + 0.087);
  }
  for (const [x, y, h] of [
    [1029.23, 497.299, 3.566],
    [1031.38, 501.505, 3.911],
    [1030.258, 505.811, 3.709],
    [1034.938, 506.421, 4.328],
    [1035.43, 502.146, 3.442],
    [1039.183, 505.587, 4.378],
    [1043.736, 506.027, 4.422],
    [1043.683, 501.861, 3.368],
    [1043.907, 497.439, 3.851],
  ])
    objects.push(new ObjectValue(1, x, y, 0.197, 0, x > 1036 ? Plane : Linden, h * 1.465));
  // Sloping dark plaques among the tulips, below each commemorative tree.
  for (const [x, y] of [
    [1029.706, 497.187],
    [1031.842, 501.414],
    [1039.694, 505.438],
    [1044.228, 505.899],
    [1044.391, 497.331],
  ]) {
    for (const q of [-0.147, 0.147]) rod(v(x + q, y, 0.207), v(x + q, y, 0.576), 0.014, metal, 5);
    const at = (u, t, d = 0) => v(x + u, y + t, 0.566 + t * 0.779 + d);
    quad(at(-0.223, -0.128), at(0.223, -0.128), at(0.223, 0.131), at(-0.223, 0.131), metal);
    for (const t of [-0.071, -0.027, 0.022, 0.084]) {
      const r = t > 0.08 ? 0.093 : 0.182;
      quad(at(-r, t, 0.004), at(r, t, 0.004), at(r, t + 0.009, 0.004), at(-r, t + 0.009, 0.004), ash);
    }
  }
  // Original Wymilwood dining room has a lower stone-clad return facing
  // the lawn. A service door, not another glass gable, occupies its end.
  B(1024.576, 490.132, 0.069, 1026.481, 496.213, 2.526, ash);
  for (let j = 0; j < 10; j++) B(1026.467, 490.178, 0.269 + j * 0.224, 1026.507, 496.203, 0.276 + j * 0.224, grey);
  B(1026.489, 493.933, 0.219, 1026.522, 495.875, 2.331, metal);
  for (const y of [494.016, 494.957]) B(1026.522, y, 0.359, 1026.546, y + 0.83, 2.222, bronze);
  B(1026.53, 494.881, 0.933, 1026.589, 494.923, 1.381, ash);
  B(1024.565, 490.111, 2.515, 1026.589, 496.258, 2.661, light);
}
function roofAndWalk() {
  const cap = (poly, z, m) => plate(poly, z, m);
  cap(
    [
      [1012.44, 477.331],
      [1009.812, 476.262],
      [1011.947, 469.046],
      [1024.211, 473.162],
      [1023.751, 474.532],
      [1050.566, 474.963],
      [1050.711, 488.937],
      [1012.443, 489.192],
    ],
    7.083,
    top,
  );
  cap(
    [
      [1030.051, 488.278],
      [1049.733, 488.487],
      [1049.668, 492.467],
      [1030.021, 492.221],
    ],
    8.599,
    grey,
  );
  B(1030.723, 488.831, 8.594, 1049.101, 491.947, 8.732, turf);
  B(1050.307, 475.568, 10.221, 1059.699, 492.284, 10.371, zinc);
  B(1049.508, 475.259, 10.25, 1050.352, 488.863, 10.374, zinc);
  B(1049.691, 488.69, 10.264, 1053.813, 489.128, 10.367, zinc);
  B(1053.738, 489.115, 10.24, 1054.045, 492.167, 10.361, zinc);
  B(1049.495, 475.354, 6.911, 1050.145, 488.736, 10.32, red);
  B(1030.012, 487.913, 7.066, 1049.699, 488.572, 8.622, buff);
  B(1059.352, 468.623, 10.27, 1072.927, 499.616, 10.373, grey);
  B(1059.91, 469.131, 10.36, 1072.342, 499.028, 10.471, new M(0x7b7167, 0.372));
  B(1058.672, 484.827, 10.23, 1067.722, 494.766, 10.728, turf);
  // The slim exposed brick stack separates the two lobbies.
  B(1049.254, 473.912, 0.04, 1050.62, 477.345, 11.047, red);
  B(1049.214, 473.859, 11.014, 1050.683, 477.393, 11.216, zinc);
  B(1017.131, 499.267, 6.785, 1019.144, 503.729, 7.844, grey);
  B(1017.523, 501.766, 7.811, 1021.042, 502.763, 8.196, ash);
  B(1016.16, 496.274, 6.882, 1019.882, 497.65, 7.776, grey);
  B(1018.256, 498.458, 6.727, 1018.96, 499.378, 7.621, zinc);
  B(1012.019, 514.378, 6.801, 1023.1, 519.11, 7.058, top);
  // Paving reaches from the actual offset doors to Charles Street.
  B(1044.573, 466.419, 0.078, 1059.573, 475.551, 0.183, grey);
  B(1023.784, 466.508, 0.073, 1044.675, 474.966, 0.178, ash);
  for (let i = 0; i < 9; i++) {
    const x = 1044.883 + i * 1.683;
    B(x, 466.431, 0.182, x + 0.018, 475.519, 0.186, ash);
  }
  B(1059.41, 468.61, 0.052, 1059.69, 475.169, 0.195, ash);
  B(1059.184, 466.431, 0.106, 1073.142, 468.638, 0.191, grey);
  B(1053.159, 467.816, 0.18, 1053.755, 472.962, 0.575, light);
  B(1059.831, 467.658, 0.117, 1072.654, 468.666, 0.554, buff);
  B(1059.927, 467.768, 0.541, 1072.548, 468.562, 0.608, soil);
  B(1042.539, 468.25, 0.072, 1045.362, 470.322, 0.598, ash);
  B(1042.649, 468.361, 0.578, 1045.221, 470.246, 0.637, soil);
  objects.push(new ObjectValue(1, 1044.012, 469.273, 0.632, 0, Budding, 5.284));
  for (let x = 1032.84; x < 1041.88; x += 1.761) {
    for (const y of [469.583, 470.629]) rod(v(x, y, 0.176), v(x, y, 1.03), 0.037, metal, 6);
    rod(v(x, 469.583, 1.03), v(x, 470.629, 1.03), 0.037, metal, 6);
  }
  garden();
}
export function studentCentre(f, z, h) {
  const w = f.width,
    x = f.o.x,
    y = f.o.y;
  // These edges are also present under 139293. Annesley owns the taller
  // rear elevation above the two shared east dormitories.
  if (y > 519.01 && x < 1023.06 && f.at(w, 0).y > 519.01) return;
  if (f.n.y < -0.934) {
    if (w > 23) {
      original(f, z, 7);
      return roofAndWalk();
    }
    if (x > 1060) return offices(f, z, h, 6, true);
    if (x > 1056) return atrium(f, z, h, true);
    if (x > 1026) return veneer(f, 0, w, z, 6.31, 0.834, 0.32);
    if (x > 1011 && w > 10) return original(f, z, 3);
    if (y > 514) return veneer(f, 0, w, z, h, 1.163, 0.627);
    return veneer(f, 0, w, z, 7.074);
  }
  if (f.n.y > 0.932) {
    if (x > 1058) return offices(f, z, h, 5, false, true);
    if (x > 1049) return atrium(f, z, h, false);
    if (x > 1029.9 && w > 18) return gardenWall(f, z, h);
    if (x > 1022 && w > 5.31 && y > 515) return veneer(f, 0, w, z, 6.923, 0.987, 0.397);
    if (y > 485) {
      veneer(f, 0, w, z, 2.413, 1.136, 0.316);
      curtain(f, 0, w, 2.413, 6.708, Math.ceil(w / 1.281), -0.128, 1.534, oak);
      return f.ledge(0, w, 6.61, 7.096, -0.426, 0.548, zinc);
    }
  }
  if (f.n.x > 0.92) {
    if (x > 1071) {
      return offices(f, z, h, 11);
    }
    if (x > 1048) {
      return veneer(f, 0, w, z, 8.649, 1.951, 0.383);
    }
    if (x > 1027 && w > 8) return zigzag(f, z, 3, 16.051, false);
    if (w > 16) return zigzag(f, z, 5, 12.224, true);
  }
  if (f.n.x < -0.912) {
    if (x > 1058) {
      return offices(f, z, h, 3);
    }
    if (x > 1049) {
      return atrium(f, z, h, false);
    }
    if (x > 1029) {
      veneer(f, 0, w, z, 1.113);
      curtain(f, 0, w, 1.113, 3.813, 2);
      return veneer(f, 0, w, 3.813, 8.612, 1.946, 0.413);
    }
    if (w > 21) {
      original(f, z, 7);
      return;
    }
    if (w > 9) return original(f, z, 3);
  }
  veneer(f, 0, w, z, y > 519 ? 7.049 : 7.086, 1.312, 0.411);
}
