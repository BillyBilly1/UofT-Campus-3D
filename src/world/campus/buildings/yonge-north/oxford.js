import { courtDirectory } from './memphis.js';
// Oxford's 2026 brick base and recessed entrance. Survey 359133.
import {
  B,
  M,
  place,
  v,
  X,
  Y,
  rod,
  tri,
  quad,
  stone,
  cream,
  ash,
  iron,
  ink,
  zinc,
  bronze,
  clay,
  slate,
  teal,
  glazing,
  lights,
  panel,
  terrace,
  perimeter,
  lamp,
  emitter,
  label as fallback,
} from '../axis-north/fabric.js';
import { snow, glowing, ruby } from '../bloor-mink/fittings.js';
import { lettering } from '../yonge-letters.js';
const label = lettering(fallback, false),
  wall = new M(0x7d4735, 0.0215),
  terracotta = new M(0x8c5540, 0.0215),
  frost = new M(0x889b9f, 0.3791),
  dark = new M(0x132f46, 0.35),
  sea = new M(0x168392, 0.26);
function owl(x, y, z, s) {
  const q = (u, t, d = 0) => v(x + u * s, y - d * s, z + t * s);
  tri(q(-0.42, 0.92), q(0.26, 0.013), q(0.412, 0.909), snow);
  tri(q(-0.36, 0.88, 0.014), q(0.245, 0.081, 0.014), q(0.34, 0.867, 0.014), sea);
  tri(q(-0.214, 0.604, 0.027), q(0.255, 0.076, 0.027), q(0.243, 0.547, 0.027), dark);
  for (const a of [-0.138, 0.139]) {
    for (const [r, m, t] of [
      [0.172, snow, 0.035],
      [0.147, teal, 0.047],
      [0.096, snow, 0.058],
      [0.066, dark, 0.071],
    ])
      rod(q(a, 0.702, t - 0.017), q(a, 0.702, t), r * s, m, 12);
  }
  rod(q(-0.49, 0.92), q(0.414, 0.913), s * 0.022, snow, 5);
  rod(q(-0.266, 0.041), q(0.249, 0.041), s * 0.031, snow, 5);
  tri(q(-0.052, 0.615, 0.081), q(0, 0.481, 0.081), q(0.049, 0.615, 0.081), cream);
}
function masonry(x, r, z, h) {
  B(x, -0.032, z, r, 0.331, h, wall);
  for (let k = 0; z + k * 0.093 < h - 0.091; k++) {
    const a = z + k * 0.093;
    B(x, -0.042, a, r, -0.013, a + 0.085, k % 7 === 1 ? terracotta : wall);
    for (let u = x + 0.103 + (k % 3) * 0.214; u < r - 0.224; u += 1.497)
      B(u, -0.05, a + 0.002, u + 0.208, -0.034, a + 0.084, terracotta);
  }
}
function handbill(x, y, z, w, h, i) {
  B(x, y, z, x + w, y + 0.017, z + h, cream);
  // No portraits. Retain each poster's graphic zones, paper edges and
  // observed line density without inventing copy for illegible text.
  const tile = (u, t, a, b, m, d = 0.019) =>
    B(x + w * u, y - d, z + h * t, x + w * (u + a), y - d + 0.009, z + h * (t + b), m);
  const strokes = (u, t, n, step, length, m) => {
    for (let k = 0; k < n; k++) tile(u, t - step * k, length * (1 - 0.071 * ((k + 1) % 3)), 0.014, m, 0.039);
  };
  if (i === 0) {
    tile(0.036, 0.158, 0.929, 0.54, frost);
    for (let j = 0; j < 5; j++) {
      const q = 0.078 + 0.177 * j;
      const height = [0.276, 0.424, 0.356, 0.447, 0.321][j];
      tile(q, 0.167, 0.168, height, [teal, iron, ash, slate, snow][j], 0.037);
      tile(q, 0.171, 0.031, height, cream, 0.043);
    }
    tile(0.027, 0.093, 0.953, 0.064, dark, 0.04);
    strokes(0.095, 0.142, 2, 0.022, 0.697, snow);
  } else if (i === 1) {
    tile(0.04, 0.371, 0.908, 0.549, frost);
    tile(0.072, 0.41, 0.401, 0.494, dark, 0.034);
    tile(0.505, 0.51, 0.41, 0.364, sea, 0.031);
    strokes(0.075, 0.318, 6, 0.039, 0.836, ink);
  } else if (i === 2) {
    tile(0.079, 0.106, 0.805, 0.061, ruby);
    tile(0.12, 0.439, 0.354, 0.333, slate);
    tile(0.503, 0.447, 0.396, 0.372, frost);
    strokes(0.115, 0.403, 4, 0.053, 0.772, dark);
  } else if (i === 3) {
    tile(0.018, 0.034, 0.372, 0.719, stone);
    strokes(0.402, 0.632, 7, 0.072, 0.541, ink);
    tile(0.428, 0.676, 0.404, 0.034, teal);
  } else if (i === 4) {
    tile(0.04, 0.021, 0.92, 0.934, sea);
    tile(0.076, 0.342, 0.846, 0.268, dark, 0.034);
    tile(0.088, 0.366, 0.623, 0.116, ruby, 0.046);
    for (let j = 0; j < 4; j++)
      for (let k = 0; k < 2; k++) {
        const q = 0.083 + 0.205 * j,
          t = k ? 0.649 : 0.061;
        tile(q, t, 0.191, 0.249, [snow, frost, slate, cream, teal][(k + j) % 5], 0.039);
        tile(q + 0.031, t + 0.043, 0.131, 0.116, [iron, ash, dark, frost][(k * 2 + j) % 4], 0.052);
      }
    strokes(0.11, 0.562, 2, 0.036, 0.619, snow);
  } else if (i === 5) {
    tile(0.074, 0.225, 0.796, 0.524, stone);
    tile(0.333, 0.41, 0.527, 0.313, slate, 0.031);
    tile(0.089, 0.26, 0.414, 0.361, ruby, 0.043);
    strokes(0.108, 0.177, 3, 0.051, 0.795, ink);
  } else if (i === 6) {
    tile(0.072, 0.719, 0.917, 0.173, frost);
    strokes(0.108, 0.644, 8, 0.054, 0.794, iron);
    tile(0.126, 0.078, 0.591, 0.089, ruby);
  } else {
    tile(0.071, 0.151, 0.814, 0.607, dark);
    tile(0.125, 0.184, 0.623, 0.326, frost, 0.034);
    tile(0.726, 0.515, 0.217, 0.253, teal, 0.046);
    strokes(0.079, 0.112, 2, 0.053, 0.682, ink);
  }
  if (i === 0) {
    for (let [line, t, col] of [
      ['GET SKILLED', 0.927, ruby],
      ['GET TRAINED', 0.849, dark],
      ['GET HIRED', 0.754, ink],
    ])
      label(line, x + w * 0.5, y - 0.016, z + t * h, w * 0.82, h * 0.051, col);
    label('OXFORD COLLEGE', x + w * 0.5, y - 0.014, z + h * 0.017, w * 0.748, h * 0.036, dark);
  } else if ([2, 3, 5, 7].includes(i))
    label('OXFORD', x + w * 0.5, y - 0.044, z + h * 0.814, w * 0.816, h * 0.102, dark);
}
function entrance(w, corner) {
  panel(0, w, 0.12, 0.222, 4.476, glazing(-7));
  for (let t of [0, w / 2, w]) B(t - 0.038, 0.052, 0.23, t + 0.038, 0.212, 4.451, iron);
  if (!corner) return;
  B(0.027, 0.019, 2.52, w - 0.026, 0.179, 3.238, snow);
  label('OXFORD', w * 0.367, -0.023, 2.739, 1.557, 0.268, dark, 0.135);
  owl(w - 0.401, -0.034, 2.54, 0.689);
  for (let t of [0.07, w / 2, w - 0.07]) B(t - 0.065, -0.033, 0.196, t + 0.065, 0.254, 2.566, ink);
  for (let z of [0.241, 1.49, 2.386]) B(0.012, -0.031, z, w - 0.022, 0.189, z + 0.139, ink);
  for (let x of [w / 2 - 0.154, w / 2 + 0.151]) B(x - 0.024, -0.069, 0.914, x + 0.027, 0.083, 1.486, zinc);
}
function campus(w) {
  masonry(0, w, 4.447, 7.378);
  entrance(2.387, false);
  for (let [a, b] of [
    [2.385, 3.34],
    [11.973, 12.843],
    [21.641, w],
  ])
    masonry(a, b, 0.174, 4.459);
  for (let [a, b, light] of [
    [3.34, 11.973, true],
    [12.843, 21.641, false],
  ]) {
    B(a, -0.023, 0.169, b, 0.514, 0.893, stone);
    panel(a, b, 0.214, 0.878, 4.481, glazing(-7));
    B(a, 0.187, 1.012, b, 0.207, 2.081, frost);
    for (let j = 0; j <= 4; j++) {
      const u = a + (j * (b - a)) / 4;
      B(u - 0.025, 0.131, 0.851, u + 0.026, 0.283, 4.461, light ? zinc : ink);
    }
    B(a, 0.053, 4.389, b, 0.294, 4.479, iron);
    if (light) {
      for (let j = 0; j < 3; j++) handbill(a + 0.322 + j * 0.893, 0.083, 2.189, 0.742, 0.922, j + 1);
      handbill(a + 3.894, 0.073, 1.444, 1.21, 2.291, 4);
    } else for (let j = 0; j < 3; j++) handbill(a + 2.649 + j * 2.155, 0.079, 2.24, 0.867, 0.976, j + 5);
  }
  label('OXFORD COLLEGE', 11.976, -0.163, 5.456, 12.945, 1.127, glowing, 0.069);
  label('OF ARTS', 8.458, -0.139, 4.823, 2.023, 0.335, snow);
  rod(v(9.579, -0.147, 4.882), v(9.532, -0.147, 4.763), 0.027, snow, 5);
  label('BUSINESS AND TECHNOLOGY', 13.25, -0.139, 4.823, 7.051, 0.335, snow);
  owl(19.618, -0.183, 4.879, 1.946);
}
function solar(w, i) {
  const high = i === 1 || i === 2 || i === 3;
  if (i === 1) {
    masonry(0, w, 0.123, 7.38);
    handbill(w * 0.47 - 1.494, -0.112, 1.169, 3.073, 4.42, 0);
  } else if (i === 2) {
    masonry(0, w, 4.447, 7.38);
    entrance(w, true);
  } else if (i === 3) campus(w);
  else {
    B(0, 0, 0.166, w, 0.316, 7.37, wall);
    if (i === 4)
      for (let j = 0; j < 3; j++) lights(1.135 + j * 4.12, 4.651 + j * 4.12, 1.014, 4.362, 3, bronze, -0.258, 0.182);
  }
  B(0, -0.031, -1.31, w, 0.588, 0.207, stone);
  B(0, -0.089, 7.318, w, 0.09, 7.412, bronze);
}
function lunar(w) {
  B(0, 0.038, 0.178, 0.522, 0.26, 5.534, wall);
  B(3.536, 0.038, 0.178, w, 0.26, 5.534, wall);
  B(0.514, 0.038, 3.414, 3.568, 0.274, 5.534, wall);
  B(0.514, 0.038, 0.187, 3.568, 0.274, 0.909, wall);
  B(0.307, -0.032, 0.838, 3.621, 3.522, 0.907, stone);
  B(0.326, 0.112, 3.316, 3.673, 3.587, 3.433, cream);
  B(0.315, 3.459, 0.849, 3.66, 3.781, 3.449, iron);
  B(0.421, 0.163, 1.167, 0.565, 3.481, 3.424, ink);
  B(3.547, 0.132, 1.184, 3.739, 3.568, 3.429, ink);
  panel(0.506, 3.541, 0.118, 0.892, 3.424, glazing(-7));
  for (let x of [0.549, 1.274, 2.241, 3.489]) B(x - 0.043, -0.097, 0.881, x + 0.047, 0.168, 3.424, ink);
  for (let z of [0.907, 1.114, 2.892, 3.32]) B(0.506, -0.094, z, 3.552, 0.151, z + 0.094, ink);
  rod(v(2.117, -0.14, 1.761), v(2.117, -0.14, 2.175), 0.031, zinc, 7);
  B(0.31, -0.803, 3.291, 3.768, 0.289, 3.489, ink);
  B(0.458, -0.623, 3.274, 3.543, -0.541, 3.301, lamp);
  emitter(v(1.614, 0.742, 2.57), 3, 18, 0xffdc9d, 1);
  B(0.692, 2.167, 0.899, 3.272, 2.917, 1.876, bronze);
  B(0.675, 2.123, 1.829, 3.298, 2.991, 1.886, cream);
  B(1.117, 2.222, 1.884, 1.849, 2.726, 2.322, zinc);
  for (let x of [2.048, 2.387, 2.726]) {
    rod(v(x, 2.433, 1.878), v(x, 2.433, 2.039), 0.074, cream, 9, 0.094);
    rod(v(x, 2.433, 2.033), v(x, 2.433, 2.052), 0.103, ink, 9);
  }

  B(0, -0.071, 3.81, w, 0.12, 4.983, ink);
  B(w * 0.666, -0.093, 3.884, w - 0.163, 0.059, 4.916, stone);
  const moon = (t) =>
    v(w * 0.618 + Math.cos((t * Math.PI) / 12) * 0.152, -0.116, 4.512 + Math.sin((t * Math.PI) / 12) * 0.152);
  for (let i = 0; i < 24; i++) tri(v(w * 0.618, -0.116, 4.512), moon(i), moon(i + 1), snow);
  rod(v(w * 0.618 - 0.077, -0.12, 4.573), v(w * 0.618 - 0.077, -0.128, 4.573), 0.151, ink, 20);
  label('COFFEE LUNAR', w * 0.325, -0.107, 4.188, w * 0.456, 0.351, glowing);
  lights(w * 0.489, w - 0.655, 1.813, 2.893, 5, iron, -0.279, 0.191);
}
function staging(w) {
  B(0, 0.123, 0.15, w, 0.323, 5.516, wall);
  for (let j = 0; j < 3; j++) lights(0.187 + j * 5.78, 5.598 + j * 5.78, 0.775, 3.622, 3, ink, -0.196, 0.216);
  B(0.103, -2.774, 3.392, w - 0.269, -0.067, 3.583, slate);
  B(0.109, -2.81, 3.58, w - 0.283, -2.716, 4.102, ruby);
  for (let y of [-0.32, -2.69]) {
    for (let z of [2.996, 3.565, 4.27]) rod(v(0.181, y, z), v(w - 0.343, y, z), 0.031, zinc, 5);
    for (let j = 0; j <= 7; j++) {
      const x = 0.161 + (j * (w - 0.517)) / 7;
      rod(v(x, y, 0.179), v(x, y, 4.467), 0.041, zinc, 7);
      if (j < 7) {
        const b = x + (w - 0.517) / 7;
        for (let s of [0, 1]) rod(v(x, y, 1.35 + s * 2.012), v(b, y, 3.362 - s * 2.012), 0.021, zinc, 5);
      }
    }
  }
}
export function oxford(ring, south) {
  perimeter(ring, (w, i) => {
    if (south) return solar(w, i);
    B(0, 0, -1.29, w, 0.263, 0.202, stone);
    if (i === 1) return staging(w);
    if (i === 3) return lunar(w);
    B(0, 0, 0.194, w, 0.239, 5.525, wall);
  });
  terrace(ring, south ? 7.371 : 5.514, ash);
  if (!south) return courtDirectory();
  B(1531.14, 1049.641, 0.164, 1539.721, 1081.147, 0.205, stone);
  B(1531.121, 1049.671, 4.41, 1539.792, 1081.147, 4.485, cream);
  B(1531.168, 1049.673, 0.184, 1531.282, 1081.202, 4.426, ash);
  for (let y of [1054.74, 1057.124, 1059.546, 1062.437, 1065.28, 1068.256]) {
    for (let x of [1533.646, 1536.24, 1538.684]) B(x, y, 4.353, x + 0.672, y + 0.751, 4.423, lamp);
  }
  emitter(v(1538.5, 1057, 2.78), 7, 52, 0xffecd2, 2);
  B(1536.73, 1059.8, 0.221, 1538.896, 1060.406, 1.216, cream);
  B(1536.648, 1059.7, 1.181, 1539.02, 1060.547, 1.27, iron);
  B(1537.766, 1059.78, 1.274, 1537.863, 1060.394, 1.662, ink);
  for (let j = 0; j < 14; j++) {
    const y = 1063.912 + j * 0.298;
    B(1535.284, y, 0.207, 1537.733, y + 0.298, 0.36 + j * 0.181, stone);
    for (let x of [1535.36, 1537.68]) {
      if (j % 3 === 0) rod(v(x, y, 0.239 + j * 0.181), v(x, y, 1.261 + j * 0.181), 0.026, zinc, 5);
    }
  }
  for (let x of [1535.36, 1537.68]) rod(v(x, 1063.899, 1.271), v(x, 1067.81, 3.642), 0.037, zinc, 6);
}
// Recessed office block below 359120, hidden in the aerial record by 359133.
export function office(w, b, h, n) {
  const count = Math.max(3, Math.round(w / 6.21));
  const span = w / count;
  for (let j = 0; j < n; j++) {
    const a = b + ((h - b) * j) / n,
      t = b + ((h - b) * (j + 1)) / n;
    B(0, 0, a, w, 0.347, a + 0.422, wall);
    B(0, 0, t - 0.619, w, 0.351, t, wall);
    for (let i = 0; i < count; i++) {
      const x = span * i;
      B(x, 0.013, a + 0.412, x + 0.543, 0.317, t - 0.602, wall);
      lights(x + 0.535, x + span, a + 0.403, t - 0.606, 6, iron, -0.054, 0.842);
    }
  }
}
