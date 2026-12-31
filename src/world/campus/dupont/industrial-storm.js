// 365–369 Dupont. ASI West Annex Phase II report, PDF page 83.
// The Burn Room address instructions put its pair of frosted leaves on
// the lane, behind the furniture shop. Interior arrangement is inferred.
import {
  B,
  M,
  v,
  X,
  place,
  panel,
  side,
  under,
  rod,
  line,
  pipe,
  iron,
  ink,
  lead,
  zinc,
  cream,
  lamp,
  stone,
  brass,
  oak,
  bronze,
} from '../spadina-link/detail.js';
import { concrete, timber } from '../spadina-north/parts.js';
const blue = new M(0x3d4651, 0.0215),
  black = new M(0x28262a, 0.411),
  enamel = new M(0x7b8b96, 0.378),
  paint = new M(0x555c66, 0.0214),
  plaster = new M(0xc6beae, 0.0214),
  felt = new M(0x79685a, 0.79);
function light(x, y, h) {
  pipe(x, y, h, 2.674, 0.01, iron, 5);
  rod(v(x, y, h), v(x, y, h + 0.197), 0.183, brass, 10, 0.079);
  rod(v(x, y, h - 0.007), v(x, y, h + 0.006), 0.142, lamp, 8);
}
function couch(x, y) {
  for (const p of [x - 0.791, x + 0.791]) B(p - 0.023, y, 0.334, p + 0.033, y + 0.781, 0.579, ink);
  B(x - 0.965, y + 0.022, 0.452, x + 0.965, y + 0.874, 0.71, felt);
  B(x - 0.954, y + 0.693, 0.681, x + 0.954, y + 0.887, 1.208, felt);
  for (const p of [x - 0.958, x + 0.806]) B(p, y + 0.031, 0.663, p + 0.145, y + 0.713, 1.016, felt);
  for (const p of [x - 0.778, x + 0.013]) B(p, y - 0.011, 0.699, p + 0.753, y + 0.737, 0.838, plaster);
}
function display(open, a, b, l, r, n, m, depth = 2.555) {
  open(a, b, 0.067, 2.957, l, r, 0.331, 2.685, blue, black, n, lead, depth, m);
  B(l, 0.018, 2.126, r, 0.155, 2.192, black);
  B(l, -0.064, 0.236, r, 0.061, 0.311, lead);
  B(l + 0.045, 0.271, 2.623, r - 0.097, 0.399, 2.671, lead);
}
function doors(open, a, b, x, width, name, pair = false, etched = false) {
  const l = x - width / 2,
    r = x + width / 2;
  open(a, b, 0.031, 2.957, l, r, 0.176, 2.662, blue, black, pair ? 2 : 1, stone, 1.955, lead);
  B(l, 0.007, 2.211, r, 0.151, 2.273, black);
  B(l, -0.092, 0.078, r, 0.266, 0.182, stone);
  B(l, 0.011, 0.187, r, 0.161, 0.332, black);
  for (const p of pair ? [x - 0.139, x + 0.139] : [r - 0.159]) {
    pipe(p, -0.053, 0.973, 1.487, 0.019, brass, 6);
    for (const z of [0.999, 1.463]) B(p - 0.014, -0.069, z, p + 0.016, 0.149, z + 0.026, brass);
  }
  if (etched) {
    panel(l + 0.044, r - 0.043, 0.169, 0.321, 2.192, enamel);
    line('BURN ROOM', x - 0.366, 0.137, 1.727, 0.711, 0.084, cream);
    B(a + 0.082, -0.053, 1.167, a + 0.226, 0.031, 1.342, zinc);
  } else {
    line(name, x, 0.125, 2.331, 0.383, 0.152, cream, 1, 0.007);
    if (pair) {
      line('INDUSTRIAL', x - 0.419, 0.121, 1.762, 0.646, 0.083, cream);
      line('STORM', x - 0.419, 0.121, 1.641, 0.421, 0.083, cream);
    }
  }
}
function highWindow(open, a, b, l, r, h, n, wall = blue) {
  open(a, b, 2.957, h, l, r, 3.674, 5.362, wall, black, n, lead, 1.203, paint);
  B(l, 0.008, 4.777, r, 0.171, 4.834, black);
  B(l - 0.095, -0.098, 3.562, r + 0.095, 0.05, 3.694, black);
  panel(l + 0.034, r - 0.034, 0.635, 5.1, 5.329, plaster);
  for (let j = 0; j < n; j++) {
    const u = l + ((r - l) * (j + 0.5)) / n;
    panel(u - 0.363, u + 0.373, 1.164, 3.723, 4.32, oak);
    B(u + 0.153, 0.892, 3.679, u + 0.244, 1.124, 4.136, stone);
  }
}
function lane(open, w, h) {
  for (const [a, b] of [
    [0, 1.697],
    [1.697, 4.977],
    [4.977, w],
  ]) {
    if (a === 0) panel(0, b, 0, 2.957, h, paint);
    else highWindow(open, a, b, a + 0.758, b - 0.586, h, 2, paint);
  }
  panel(0, 2.973, 0, 0.046, 2.957, paint);
  B(0.722, -0.089, 0.192, 1.801, 0.035, 2.511, lead);
  panel(0.788, 1.741, -0.097, 0.269, 2.438, paint);
  B(1.571, -0.147, 1.047, 1.656, -0.042, 1.117, zinc);
  B(2.427, -0.211, 1.08, 2.864, 0.029, 1.802, ashGrey);
  pipe(2.63, -0.092, 0.129, 5.992, 0.042, iron);
  panel(2.973, 5.193, 0, 0.046, 2.957, paint);
  B(3.521, -0.082, 0.155, 4.674, 0.055, 2.446, enamel);
  for (let j = 0; j < 12; j++) panel(3.543, 4.655, -0.089, 0.178 + j * 0.185, 0.19 + j * 0.185, lead);
  doors(open, 5.193, w, 6.76, 1.735, '', true, true);
  B(5.684, -0.317, 2.693, 7.788, 0.112, 2.831, black);
  B(6.426, -0.216, 2.633, 7.012, -0.039, 2.696, lamp);
  B(8.034, -0.087, 0.126, 8.532, 0.061, 0.739, iron);
  pipe(8.302, -0.052, 0.172, 3.23, 0.036, ink);
  B(-0.069, -0.094, h - 0.129, w + 0.029, 0.069, h + 0.03, lead);
}
const ashGrey = new M(0x888b8c, 0.419);
export function industrialElevation(open, w, i, h) {
  if (i === 1) {
    lane(open, w, h);
    return;
  }
  if (i !== 0) {
    if (w < 5.18) panel(0, w, 0, 0.036, h, paint);
    else open(0, w, 0.036, h, 1.219, w - 0.848, 3.262, 4.836, paint, iron, 4, stone, 0.862);
    return;
  }
  highWindow(open, 0, 7.779, 2.437, 5.612, h, 3);
  highWindow(open, 7.779, 15.732, 9.362, 12.612, h, 4);
  highWindow(open, 15.732, w, 16.785, 20.124, h, 3);
  B(-0.05, -0.158, h - 0.119, w + 0.082, 0.125, h + 0.027, lead);
  B(0.017, -0.286, 2.857, w - 0.015, 0.086, 2.965, black);
  B(0.046, -0.329, 2.872, w - 0.044, -0.277, 2.918, zinc);
  // At the street the high blue brick dies into a recessed showroom.
  // The outer bays are flush. The soffit and reveals return to the glass.
  doors(open, 0, 2.114, 1.161, 1.166, '365');
  side(2.114, 0, 0.529, 0.164, 2.951, blue);
  side(20.847, 0, 0.529, 0.164, 2.951, blue, true);
  under(2.114, 20.847, 0, 0.529, 2.933, black, true);
  under(2.114, 20.847, 0, 0.552, 0.164, stone);
  place(v(0, 0.513, 0), X, () => {
    display(open, 2.114, 9.326, 2.201, 9.137, 4, paint, 3.033);
    doors(open, 9.326, 12.427, 10.981, 1.891, '367', true);
    display(open, 12.427, 17.552, 12.604, 17.451, 2, plaster, 3.617);
    display(open, 17.552, 20.847, 17.602, 20.771, 2, paint);
    couch(4.364, 0.92);
    light(4.389, 1.151, 2.091);
    for (const x of [6.584, 8.23]) {
      B(x - 0.592, 0.897, 0.34, x + 0.621, 1.292, 1.334, timber);
      for (let k = 0; k < 3; k++) {
        const p = x - 0.561 + k * 0.391;
        B(p, 0.85, 0.377, p + 0.359, 0.922, 1.297, oak);
        B(p + 0.159, 0.829, 1.136, p + 0.205, 0.902, 1.161, brass);
      }
      light(x, 0.73, 2.222);
    }
    couch(14.861, 1.498);
    B(13.878, 0.529, 0.341, 15.869, 1.206, 0.491, ink);
    B(13.775, 0.458, 0.485, 15.973, 1.216, 0.682, concrete);
    for (const x of [14.114, 15.419]) light(x, 1.241, 2.027);
    for (const x of [18.331, 19.936]) {
      B(x - 0.093, 0.863, 0.381, x + 0.108, 1.228, 0.981, oak);
      B(x - 0.39, 0.714, 0.326, x + 0.389, 1.369, 0.421, ink);
    }
    B(17.885, 0.617, 0.945, 20.322, 1.593, 1.031, oak);
    light(19.142, 1.084, 2.024);
  });
  for (const x of [2.109, 9.341, 12.468, 17.566, 20.836]) {
    B(x - 0.081, -0.025, 0.118, x + 0.079, 0.593, 2.935, blue);
    B(x - 0.098, -0.059, 0.112, x + 0.098, 0.573, 0.372, black);
  }
  display(open, 20.847, 23.041, 21.134, 22.775, 1, plaster);
  panel(21.36, 22.56, 0.567, 0.857, 2.342, timber);
  panel(21.45, 22.47, 0.558, 0.948, 2.241, stone);
  panel(21.58, 22.38, 0.537, 1.521, 2.154, lead);
  doors(open, 23.041, w, 23.743, 1.043, '369');
  B(24.351, -0.117, 1.118, 24.577, 0.047, 1.474, lead);
  B(24.414, -0.144, 1.301, 24.522, -0.109, 1.354, lamp);
  pipe(w - 0.201, -0.349, 0.131, 0.976, 0.068, new M(0xd8a53d, 0.317), 7);
}
