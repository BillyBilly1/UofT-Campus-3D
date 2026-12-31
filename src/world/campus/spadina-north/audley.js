// Audley Court, 68 Kendal Avenue. Plan from 2025 Massing #357501, AVG_HEIGHT
// 10.05 m. Centre light, paired oculi, three levels of open bays and porch
// cornice after the 1912 drawings and 2021 photographs (Toronto, 2022,
// backgroundfile-222526.pdf, pp. 30–33). Back walls/floors are estimates.
import { audley as p } from './plan.js';
import {
  B,
  v,
  Z,
  quad,
  tri,
  span,
  perimeter,
  plate,
  panel,
  inscription,
  glazing,
  rod,
  archCourse,
  cream,
  band,
  sill,
  stone,
  plum,
  shingles,
  timber,
  lead,
  iron,
  white,
  lamp,
  lights,
} from './parts.js';
import { connection } from './walks.js';
import { fanlight, pairDoors } from './joinery.js';
import { shrub, species } from './gardens-detail.js';
const cornice = 10.126;
const levels = [0.173, 1.937, 4.563, 7.237, cornice];
function rail(w, z) {
  const n = Math.ceil(w / 0.129);
  for (const h of [0.115, 0.899]) B(-0.014, -0.049, z + h, w + 0.013, 0.047, z + h + 0.069, cream);
  for (let i = 0; i < n; i++) {
    const x = ((i + 0.5) * w) / n;
    panel(x - 0.026, x + 0.026, -0.011, z + 0.148, z + 0.916, white);
    panel(x - 0.044, x + 0.044, -0.014, z + 0.301, z + 0.532, cream);
  }
}
function openBays(w, i) {
  const exposed = i === 10 || i === 11 || i === 12 || i === 16 || i === 17 || i === 18;
  for (let j = 1; j <= 4; j++) {
    const z = levels[j];
    B(-0.041, -0.135, z - 0.222, w + 0.053, 0.114, z - 0.072, band);
    B(-0.081, -0.212, z - 0.081, w + 0.079, 0.118, z + 0.026, cream);
    if (j === 4) {
      B(-0.138, -0.318, z + 0.029, w + 0.104, 0.192, z + 0.145, sill);
      B(-0.14, -0.334, z + 0.143, w + 0.119, 0.194, z + 0.271, plum);
      B(-0.136, -0.376, z + 0.27, w + 0.149, 0.162, z + 0.327, lead);
      continue;
    }
    rail(w, z);
    if (exposed) {
      B(-0.069, -0.061, z + 0.017, 0.07, 0.086, levels[j + 1] - 0.144, cream);
      for (const h of [z + 0.04, levels[j + 1] - 0.371]) B(-0.114, -0.113, h, 0.114, 0.113, h + 0.163, white);
    }
  }
  if (exposed) {
    B(-0.144, -0.109, 0.097, 0.141, 0.162, 1.782, plum);
    B(-0.164, -0.121, 1.57, 0.168, 0.184, 1.731, sill);
  }
}
function circle(x, z, left, right) {
  const sample = (j, r, y) => v(x + r * Math.cos((j * Math.PI) / 8), y, z + r * Math.sin((j * Math.PI) / 8));
  for (let j = 0; j < 16; j++) {
    const at = (k, r) => sample(j + k, r, -0.191);
    const bound = (n) => {
      const t = (n * Math.PI) / 8,
        c = Math.cos(t),
        s = Math.sin(t),
        m = Math.max(Math.abs(c), Math.abs(s));
      return v(x + ((c > 0 ? right - x : x - left) * c) / m, 0, z + (0.511 * s) / m);
    };
    quad(bound(j), bound(j + 1), sample(j + 1, 0.416, 0), sample(j, 0.416, 0), plum);
    quad(at(0, 0.319), at(0, 0.461), at(1, 0.461), at(1, 0.319), cream);
    quad(at(0, 0.319), at(1, 0.319), sample(j + 1, 0.319, 0.131), sample(j, 0.319, 0.131), band);
    tri(sample(j, 0.321, 0.126), sample(j + 1, 0.321, 0.126), v(x, 0.126, z), glazing(-8));
    quad(at(1, 0.46), at(0, 0.46), sample(j, 0.46, 0.061), sample(j + 1, 0.46, 0.061), stone);
  }
  for (const d of [-1, 1])
    B(x - 0.106, -0.23, z + d * 0.484 - 0.119, x + 0.106, 0.079, z + d * 0.484 + 0.119, sill);
}
function vestibule(w) {
  const x = w * 0.5,
    r = 0.913;
  panel(0, x - r, 0, 0.102, cornice, plum);
  panel(x + r, w, 0, 0.102, cornice, plum);
  panel(x - r, x + r, 0, 0.098, 0.21, stone);
  pairDoors(x, r * 2, 0.198, 2.059, 0.264, white, cream);
  fanlight(x, r, 2.257, 0.816, 4.644, plum, cream, 0.22, 7);
  archCourse(x, -0.066, 2.257, r + 0.024, 0.853, 0.137, cream, 13);
  for (const k of [-1, 1]) {
    const a = x + k * 1.084;
    B(a - 0.118, -0.216, 0.133, a + 0.118, 0.092, 3.337, sill);
    for (const z of [0.144, 2.112, 3.221]) B(a - 0.168, -0.272, z, a + 0.168, 0.068, z + 0.162, cream);
  }
  B(0.045, -0.296, 3.203, w - 0.045, 0.087, 3.488, cream);
  const a = v(-0.023, -0.296, 3.476),
    b = v(w + 0.023, -0.296, 3.476),
    apex = v(x, -0.296, 4.057);
  tri(a, b, apex, sill);
  for (const u of [a, b]) rod(u, apex, 0.073, cream, 4);
  inscription('AUDLEY', x - 0.377, -0.308, 3.504, 0.754, 0.115, timber);
  inscription('COURT', x - 0.299, -0.309, 3.373, 0.598, 0.115, timber);
  for (const side of [-1, 1]) {
    const a = x + 0.453 * side;
    panel(side < 0 ? x - r : x, a - 0.291, 0, 4.644, 6.627, plum);
    panel(a + 0.291, side < 0 ? x : x + r, 0, 4.644, 6.627, plum);
    lights(a - 0.291, a + 0.291, 4.644, 6.627, 1, cream);
    panel(a - 0.304, a + 0.304, 0.008, 5.619, 5.683, cream);
    B(a - 0.362, -0.16, 4.527, a + 0.362, 0.019, 4.644, sill);
    circle(a, 8.462, side < 0 ? x - r : x, side < 0 ? x : x + r);
  }

  panel(x - r, x + r, 0, 6.627, 7.951, plum);
  panel(x - r, x + r, 0, 8.973, cornice, plum);
  panel(x - r, x + r, 1.37, 7.826, 9.19, timber);
  B(-0.089, -0.277, cornice - 0.481, w + 0.116, 0.138, cornice - 0.271, band);
  B(-0.129, -0.484, cornice - 0.26, w + 0.143, 0.043, cornice - 0.181, cream);
  B(0.347, -0.21, 0.119, w - 0.347, 0.288, 0.206, stone);
  const a0 = v(...p[14]),
    u = v(...p[15])
      .sub(a0)
      .unit();
  connection(357501, a0, Z.cross(u), x, 1.827, 0.145, 0.186);
}
function sideWall(w) {
  if (w < 3.9) return panel(0, w, 0, 0.114, cornice, plum);
  const n = Math.max(1, Math.floor(w / 3.31)),
    dx = w / n;
  for (let j = 0; j < n; j++) {
    const x = (j + 0.5) * dx;
    panel(j * dx, x - 0.508, 0, 0.11, cornice, plum);
    panel(x + 0.508, (j + 1) * dx, 0, 0.11, cornice, plum);
    for (let k = 0; k < 4; k++) {
      const b = levels[k],
        t = levels[k + 1],
        lo = b + (k ? 0.557 : 0.374),
        hi = t - 0.357;
      panel(x - 0.508, x + 0.508, 0, b, lo, plum);
      panel(x - 0.508, x + 0.508, 0, hi, t, plum);
      lights(x - 0.508, x + 0.508, lo, hi, 1, cream);
      panel(x - 0.509, x + 0.509, 0.015, (lo + hi) * 0.5, (lo + hi) * 0.5 + 0.047, cream);
      panel(x - 0.575, x + 0.575, -0.073, lo - 0.115, lo, sill);
    }
  }
}
function deck(start, last) {
  const base = p.slice(start, last + 1);
  for (const z of levels.slice(1)) {
    plate(base, z + 0.019, sill);
    plate(base, z - 0.147, stone);
  }
  span(p[start], p[last], (w) => {
    for (let j = 0; j < 4; j++) {
      const b = levels[j],
        t = levels[j + 1];
      const x = w * 0.5;
      panel(0, 0.441, 0, b, t, plum);
      panel(w - 0.441, w, 0, b, t, plum);
      panel(0.441, w - 0.441, 0, b, b + 0.196, plum);
      panel(0.441, w - 0.441, 0, t - 0.38, t, plum);
      lights(0.441, w - 0.441, b + 0.196, t - 0.38, 3, cream);
      panel(0.441, w - 0.441, 0.019, t - 0.776, t - 0.723, cream);
      B(x - 0.106, -0.911, t - 0.244, x + 0.106, -0.691, t - 0.128, lamp);
    }
  });
}
export function audleyCourt() {
  perimeter(p, (w, i) => {
    if (i === 14) return vestibule(w);
    if (i >= 9 && i <= 18) return openBays(w, i);
    sideWall(w);
    B(-0.016, -0.121, cornice - 0.201, w + 0.017, 0.083, cornice - 0.038, band);
    B(-0.042, -0.186, cornice - 0.042, w + 0.038, 0.136, cornice + 0.082, lead);
  });
  deck(9, 14);
  deck(15, 19);
  plate(p, cornice, shingles);
  for (const [x, y] of [
    [-87.15, 1347.41],
    [-87.09, 1351.22],
    [-85.027, 1345.426],
    [-85.119, 1353.281],
  ])
    shrub(x, y, species.Yew, 1.04, 1.378, 0.147);
}
