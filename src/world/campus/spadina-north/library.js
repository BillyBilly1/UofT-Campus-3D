import { border, species } from './gardens-detail.js';
import { connection } from './walks.js';
// West Annex Heritage Project, p.108. The low brick reading room and the
// smaller, recessed door share the earlier Bloor survey/collision footprint.
import {
  B,
  stone,
  brass,
  soil,
  rod,
  v,
  X,
  Y,
  place,
  panel,
  perimeter,
  crown,
  room,
  screen,
  roofUnit,
  inscription,
  bronze,
  white,
  iron,
  concrete,
  chalk,
  bark,
  cream,
  lead,
  navy,
  lamp,
  shelf,
  table,
} from './parts.js';

export function library(ring) {
  // Bloor ring is counterclockwise. The dim recess sits on the north end.
  const p = ring.filter(([x, y]) => x < 106 && (x < 105 || y < 756.68 || y > 759.19));
  perimeter(p, (w, i) => {
    const [x, y] = p[i],
      [u, t] = p[(i + 1) % p.length];
    if (Math.min(u, x) > 105.33) return;
    panel(0, w, 0, 0.09, 6.18, bark);
    B(-0.015, -0.112, 5.95, w + 0.015, 0.124, 6.26, cream);
  });
  crown(p, 6.23, lead, 0.093);
  place(v(105.72, 744.25), Y, () => {
    B(0, 0.01, 0.073, 11.92, 0.27, 6.04, bark);
    B(11.91, 0.007, 4.49, 15.37, 0.31, 6.2, bark);
    room(11.85, 15.44, 4.56, 5.12, cream);
    screen(11.91, 15.42, 3.64, 3, 1, bronze, 0.49, 0.276);
    B(11.88, 0.27, 3.64, 15.47, 0.56, 4.68, iron);
    B(11.74, -1.05, 3.84, 15.52, 0.48, 4.47, cream);
    inscription('SPADINA ROAD', 11.97, -1.065, 4.03, 3.27, 0.245, iron);
    B(11.17, -0.34, 0.17, 11.96, 0.34, 6.16, bark);
    B(15.36, -0.32, 0.17, 15.57, 0.56, 4.55, bark);
    B(-0.013, -0.069, 5.88, 11.96, 0.34, 6.24, chalk);
    B(11.87, -0.93, 3.8, 15.45, -0.817, 3.85, lamp);
    for (let i = 0; i < 4; i++) B(11.94, -1.02 + i * 0.344, 3.78, 15.4, -0.991 + i * 0.344, 3.827, bronze);
    shelf(11.92, 15.24, 4.09, 6, 2);
    table(14, 2.66);
    B(9.25, -3.17, 0.107, 9.92, -2.91, 2.63, navy);
    inscription('TPL', 9.31, -3.18, 2.15, 0.54, 0.24, white);
    for (let j = 0; j < 6; j++) panel(9.35, 9.8, -3.182, 1.36 + j * 0.09, 1.391 + j * 0.09, white);
    connection(357491, v(105.72, 744.25), X.scale(-1), 13.648, 3.602, -0.167, 0.183);
    for (const x of [12.174, 15.134]) {
      B(x - 0.064, -0.123, 0.128, x + 0.069, 0.213, 3.771, bronze);
      B(x - 0.127, -0.198, 0.159, x + 0.139, 0.28, 0.451, concrete);
    }
    B(11.768, -1.136, 4.427, 15.542, 0.181, 4.559, lead);
    B(11.719, -1.168, 4.459, 15.594, -1.109, 4.543, white);
    for (const x of [11.815, 15.412]) rod(v(x, -1.11, 4.553), v(x, 0.017, 4.991), 0.028, bronze, 6);
    // Book return and recessed hours at the side of the north vestibule.
    B(10.047, -0.527, 0.155, 11.093, 0.041, 1.171, lead);
    B(10.108, -0.522, 1.171, 11.063, -0.072, 1.594, navy);
    B(10.167, -0.567, 1.266, 10.967, -0.425, 1.37, iron);
    B(10.133, -0.583, 1.351, 10.998, -0.528, 1.388, brass);
    inscription('RETURNS', 10.234, -0.537, 1.422, 0.684, 0.106, cream);
    B(11.273, -0.381, 1.126, 11.807, -0.331, 1.842, bronze);
    panel(11.297, 11.782, -0.398, 1.152, 1.801, white);
    for (let k = 0; k < 6; k++) panel(11.333, 11.736, -0.401, 1.211 + 0.083 * k, 1.226 + 0.083 * k, navy);
    B(9.074, -3.348, 0.14, 10.062, -2.661, 0.277, stone);
    for (let k = 0; k < 7; k++) B(9.339, -3.193, 0.422 + k * 0.111, 9.821, -3.168, 0.456 + k * 0.111, cream);
    B(0.391, -2.284, 0.154, 8.891, -0.278, 0.194, soil);
    for (const y of [-2.362, -0.246]) B(0.349, y, 0.112, 8.932, y + 0.075, 0.292, concrete);
    border([106.512, 744.983], [106.512, 752.841], species.Yew, 0.943, 0.964, 1.182, 0.195);
    border([107.398, 745.106], [107.398, 752.723], species.Box, 0.799, 0.84, 0.866, 0.195);
    border([109.434, 747.911], [109.434, 752.543], species.Hosta, 0.616, 0.786, 0.874);
    border([107.931, 760.731], [110.244, 760.731], species.Clipped, 0.871, 0.87, 0.965);
    for (let j = 0; j < 4; j++) B(0.41 + j * 2.69, -0.056, 0.17, 0.44 + j * 2.69, 0, 5.79, bronze);
    B(0.942, -0.103, 1.825, 1.16, 0.03, 5.81, cream);
    B(1.14, -0.17, 4.526, 1.69, 0.098, 5.69, navy);
    inscription('10', 1.243, -0.182, 4.86, 0.376, 0.316, white);
  });
  // Return of the canopy into the surveyed vestibule on the north side.
  B(105.43, 756.21, 4.38, 106.59, 759.06, 4.57, lead);
  B(105.4, 758.91, 0.126, 106.55, 759.13, 4.48, bark);
  B(105.49, 756.28, 0.139, 106.51, 756.48, 4.48, bark);
  roofUnit(86.2, 750, 6.23, 2.4, 2, 0.96);
}
