// 374 Dupont, service side. Signet confirms L shaped parking and overhead
// doors. These are vehicle shutters, not new pedestrian entrances. Their
// count and spacing and the fit-out behind the upper lights are inferred.
import {
  B,
  M,
  v,
  panel,
  rod,
  glass,
  lead,
  iron,
  bronze,
  brass,
  cream,
  zinc,
  stone,
  oak,
  ink,
  ash,
  glow,
  paint,
  side,
  pipe,
  ellipse,
  line,
  grille,
} from '../spadina-link/detail.js';
const mortar = new M(0xbfb5a1, 0.0214),
  sheet = new M(0x918f87, 0.431),
  reveal = new M(0x716d66, 0.0214),
  rim = new M(0x383736, 0.413),
  shelf = new M(0x70513a, 0.0218),
  dark = new M(0x393c40, 0.37913);
function shutter(a, b) {
  // Recessed aluminium guides, insulated leaves and one row of narrow
  // lights. Ceiling, floor and solid head jamb close the loading bay.
  for (const u of [a, b]) {
    B(u - 0.062, -0.049, 0.094, u + 0.061, 2.371, 3.819, rim);
    B(u - 0.094, -0.081, 0.116, u + 0.097, 0.021, 0.789, ash);
  }
  B(a, -0.016, 0.076, b, 2.395, 0.196, ash);
  B(a, 0.137, 3.651, b, 2.397, 3.76, lead);
  panel(a, b, 2.341, 0.175, 3.679, dark);
  B(a - 0.173, -0.103, 3.649, b + 0.17, 0.319, 3.883, stone);
  B(a + 0.014, 0.137, 0.191, b - 0.015, 0.261, 0.268, rim);
  for (let i = 0; i < 7; i++) {
    const z = 0.259 + i * 0.485;
    if (i === 3) {
      const count = Math.round((b - a) / 0.89);
      for (let j = 0; j < count; j++) {
        const l = a + ((b - a) * j) / count,
          r = a + ((b - a) * (j + 1)) / count;
        B(l, 0.132, z, r, 0.215, z + 0.088, sheet);
        B(l, 0.132, z + 0.402, r, 0.215, z + 0.472, sheet);
        B(l, 0.132, z + 0.083, l + 0.1, 0.228, z + 0.419, sheet);
        B(r - 0.103, 0.132, z + 0.083, r, 0.243, z + 0.419, sheet);
        panel(l + 0.082, r - 0.078, 0.18, z + 0.078, z + 0.415, glass);
        panel(l + 0.103, r - 0.099, 0.192, z + 0.116, z + 0.383, rim);
        panel(l + 0.116, r - 0.116, 0.186, z + 0.317, z + 0.344, zinc);
      }
    } else {
      B(a, 0.133, z, b, 0.229, z + 0.476, sheet);
      for (const dz of [0.107, 0.209, 0.311]) panel(a, b, 0.128, z + dz, z + dz + 0.014, reveal);
    }
    panel(a, b, 0.204, z + 0.473, z + 0.487, lead);
  }
  B(a - 0.033, -0.137, 3.906, b + 0.071, 0.065, 4.014, lead);
  B(a - 0.021, -0.287, 3.972, b + 0.052, 0.079, 4.051, zinc);
}
function lamp(u, h) {
  B(u - 0.146, -0.174, h, u + 0.147, 0.066, h + 0.161, rim);
  B(u - 0.118, -0.193, h + 0.018, u + 0.118, -0.168, h + 0.093, glow);
}
function joint(u, h) {
  panel(u - 0.018, u + 0.018, -0.015, 0.259, h - 0.113, reveal);
  B(u - 0.071, -0.063, 0.436, u + 0.046, 0.029, h - 0.222, mortar);
}
export function studioYard(i, w, h, opening, stucco) {
  if (i === 1) {
    const left = 1.203,
      mid = 5.362,
      a = 6.631,
      b = 10.783,
      t = 4.417;
    panel(0, left, 0, 0.083, t, stucco);
    panel(mid, a, 0, 0.083, t, stucco);
    panel(b, w, 0, 0.083, t, stucco);
    panel(left, mid, 0, 3.709, t, stucco);
    panel(a, b, 0, 3.709, t, stucco);
    shutter(left, mid);
    shutter(a, b);
    for (const [l, r] of [
      [0, left],
      [mid, a],
      [b, w],
    ])
      B(l, -0.071, 0.1, r, 0.119, 0.449, ash);
    B(5.741, -0.128, 1.061, 6.104, 0.031, 1.796, lead);
    B(5.773, -0.149, 1.113, 6.075, -0.099, 1.742, sheet);
    for (const u of [5.842, 5.986]) ellipse(u, -0.153, 1.385, 0.059, 0.059, ink, 8);
    pipe(5.969, -0.069, 1.698, 4.137, 0.024, zinc, 5);
    for (const x of [0.644, 6.026, 11.242]) lamp(x, 3.663);
    B(11.602, -0.079, 1.072, 13.649, 0.038, 2.617, lead);
    grille(11.696, 13.537, -0.096, 1.166, 2.546, iron);
    const grid = [0, 4.872, 9.704, w];
    for (let j = 0; j < 3; j++) {
      const x = grid[j],
        u = grid[j + 1];
      opening(x, u, t, h, x + 0.514, u - 0.509, 5.892, 7.683, stucco, iron, 3, stone, 1.894);
      B(x + 0.442, -0.144, 7.668, u - 0.439, 0.124, 7.783, mortar);
      for (let k = 0; k < 6; k++)
        panel(x + 0.534, u - 0.526, 0.418, 7.619 - 0.127 * k, 7.702 - 0.127 * k, cream);
      joint(x + 0.192, h);
    }
    B(0, -0.099, 4.305, w, 0.063, 4.452, mortar);
    return true;
  }
  if (i === 2 || i === 4) {
    panel(0, w, 0, 0.071, 4.261, stucco);
    B(0, -0.05, 0.076, w, 0.062, 0.527, ash);
    B(0, -0.072, 4.146, w, 0.116, 4.271, mortar);
    const x = i === 2 ? 2.747 : 5.495;
    opening(0, w, 4.261, h, x - 1.713, x + 1.756, 5.739, 7.816, stucco, iron, 3, stone, 2.387);
    B(x - 1.808, -0.147, 7.814, x + 1.86, 0.147, 7.931, mortar);
    for (const u of [x - 1.944, x + 1.985]) joint(u, h);
    for (const pos of [0.299, w - 0.168]) {
      pipe(pos, -0.108, 0.293, h - 0.128, 0.059, zinc, 6);
      for (let j = 0; j < 5; j++)
        B(pos - 0.086, -0.187, 0.752 + j * 1.782, pos + 0.078, 0.038, 0.804 + j * 1.782, lead);
    }
    if (i === 2) {
      for (const u of [5.857, 7.779]) {
        B(u - 0.736, -0.121, 0.686, u + 0.736, 0.051, 2.141, sheet);
        B(u - 0.693, -0.14, 0.732, u + 0.693, -0.111, 2.087, mortar);
        B(u - 0.037, -0.151, 0.727, u + 0.037, -0.119, 2.08, iron);
        B(u + 0.092, -0.177, 1.079, u + 0.141, -0.148, 1.464, lead);
        pipe(u - 0.297, -0.095, 2.068, 4.126, 0.022, zinc);
        pipe(u + 0.353, -0.095, 0.136, 0.727, 0.036, iron);
      }
      lamp(6.786, 3.242);
    } else {
      grille(0.81, 2.634, -0.042, 2.861, 3.746, lead);
      for (const q of [3.429, 3.887]) pipe(q, -0.104, 0.196, 4.217, 0.047, sheet, 6);
    }
    return true;
  }
  if (i === 7 || i === 11 || i === 0) {
    panel(0, w, 0, 0.069, h, stucco);
    B(0, -0.062, 0.101, w, 0.136, 0.483, ash);
    B(0, -0.068, 4.144, w, 0.147, 4.286, mortar);
    const n = Math.max(1, Math.floor(w / 3.466));
    for (let j = 0; j < n; j++) {
      const a = ((j + 0.5) * w) / n;
      grille(a - 0.67, a + 0.67, -0.059, 6.16, 6.96, iron);
      B(a - 0.739, -0.141, 6.941, a + 0.739, 0.104, 7.09, mortar);
      joint((j * w) / n + 0.163, h);
    }
    return true;
  }
  return false;
}
// The six townhouses share one construction system. Furnish the openings
// behind the glazing. The entry doors and service recesses are in dupont-towns.
function pendant(x, z, h, y, m) {
  pipe(x, y, z + 0.022, h, 0.012, iron, 5);
  rod(v(x, y, z), v(x, y, z + 0.233), 0.171, m, 8, 0.107);
  rod(v(x, y, z - 0.01), v(x, y, z + 0.016), 0.129, glow, 8);
}
function bookcase(l, b, y, z, m) {
  B(l, y + 0.29, z, b, y + 0.36, z + 1.498, m);
  for (const t of [l, b - 0.062]) B(t, y, z, t + 0.061, y + 0.31, z + 1.5, m);
  for (let j = 0; j <= 4; j++) B(l, y, z + j * 0.362, b, y + 0.292, z + j * 0.362 + 0.049, m);
}
function drape(x, n, y, z, t, m) {
  for (let j = 0; j < n; j++) {
    const u = x + j * 0.078;
    B(u, y + 0.029, z, u + 0.058, y + 0.061, t, m);
    panel(u + 0.052, u + 0.081, y + 0.041, z, t, stone);
  }
}
export function insideTowns(no, x, l, b, w) {
  const c = (l + b) / 2;
  // Upper rooms are individual interiors, never randomized material
  // variations on the common slate brick and top lights.
  if (no === 353) {
    for (const u of [c - 0.557, c + 0.319]) pendant(u, 2.104, 2.948, 1.218, brass);
    B(l + 0.329, 0.701, 0.451, c + 0.631, 1.329, 1.112, cream);
    B(l + 0.286, 0.66, 1.109, c + 0.683, 1.407, 1.19, stone);
    B(b - 0.66, 1.079, 0.472, b - 0.101, 2.533, 2.697, sheet);
    B(b - 0.478, 1.063, 1.216, b - 0.421, 1.087, 2.494, iron);
    B(b - 0.657, 1.055, 1.326, b - 0.115, 1.074, 1.372, lead);
    bookcase(l + 0.092, l + 1.524, 1.529, 3.497, shelf);
    B(3.145, 0.818, 3.466, w - 0.503, 1.473, 4.228, oak);
    B(3.078, 0.757, 4.217, w - 0.441, 1.532, 4.298, cream);
    drape(l + 0.076, 8, 0.47, 6.241, 8.372, stone);
  } else if (no === 355) {
    drape(l + 0.144, 6, 0.431, 0.516, 2.871, cream);
    drape(b - 0.524, 5, 0.417, 0.517, 2.863, cream);
    B(0.57, 1.032, 3.517, w - 0.839, 1.686, 4.192, lead);
    B(0.581, 1.519, 4.162, w - 0.86, 1.826, 4.754, ash);
    pendant(1.538, 4.763, 5.766, 0.794, cream);
    drape(w - 1.171, 8, 0.628, 6.263, 8.35, stone);
  } else if (no === 357) {
    bookcase(l + 0.161, l + 1.237, 2.73, 1.235, shelf);
    B(x + 0.361, 0.601, 0.299, x + 0.562, 1.772, 0.686, oak);
    B(x + 0.318, 0.552, 0.657, x + 0.581, 1.809, 0.722, cream);
    drape(0.531, 10, 0.377, 3.469, 5.697, stone);
    drape(w - 1.194, 9, 0.394, 3.469, 5.697, stone);
    B(0.74, 0.755, 6.254, 2.273, 1.735, 6.63, shelf);
  } else if (no === 359) {
    drape(b - 0.659, 7, 0.498, 0.491, 2.899, cream);
    for (const u of [c - 0.296, c + 0.524]) B(u, 0.742, 0.522, u + 0.034, 1.577, 0.966, bronze);
    B(c - 0.316, 0.69, 0.947, c + 0.596, 1.63, 1.011, oak);
    bookcase(w - 1.462, w - 0.493, 1.44, 3.51, iron);
    B(0.568, 1.89, 3.899, 2.314, 1.937, 5.369, cream);
    panel(0.728, 2.143, 1.887, 4.107, 5.099, paint.spruce);
    pendant(w / 2, 7.571, 8.39, 1.453, brass);
  } else if (no === 361) {
    for (const [u, d, t, m] of [
      [l + 0.276, 0.319, 2.185, oak],
      [l + 0.659, 0.091, 1.981, paint.spruce],
      [b - 0.627, 0.239, 2.371, stone],
    ]) {
      B(u, 2.932, 1.799, u + d, 3.213, t, m);
    }
    pendant(c, 2.109, 2.946, 1.228, iron);
    drape(0.632, 7, 0.767, 3.52, 5.746, cream);
    drape(0.656, 8, 0.622, 6.249, 8.372, stone);
    bookcase(w - 1.631, w - 0.526, 1.637, 6.25, shelf);
  } else if (no === 363) {
    panel(l + 0.529, b - 0.464, 3.259, 1.567, 2.416, cream);
    panel(l + 0.609, b - 0.547, 3.251, 1.642, 2.324, paint.indigo);
    B(0.49, 0.703, 3.47, 2.641, 1.537, 4.207, shelf);
    B(0.472, 0.671, 4.187, 2.696, 1.594, 4.276, cream);
    drape(w - 1.408, 11, 0.488, 3.474, 5.756, cream);
    drape(w - 1.396, 11, 0.498, 6.245, 8.345, cream);
  }
}
