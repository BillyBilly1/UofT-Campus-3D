// ASI West Annex Phase II photographs, printed pp. 123–128. The changes
// of plane correspond to the 2025 building rings. Hidden side openings
// and the carving above the lintels have been reconstructed by eye.
import {
  B,
  v,
  Y,
  rod,
  panel,
  quad,
  place,
  glazing,
  archCourse,
  cream,
  white,
  timber,
  russet,
  band,
  sill,
  iron,
  bronze,
  lead,
  slate,
  stone,
} from './parts.js';
import { hood, bracket } from './joinery.js';
import { border, species, slabWalk } from './gardens-detail.js';
import { railing } from './verandah.js';
import { block } from '../../../engine/geometry/context.js';

function sprott(h) {
  // Shallow arcaded first floor in the middle of the two projections.
  place(v(16.522, 802.206), Y.scale(-1), () => {
    const top = h * 0.553;
    B(2.548, -1.496, top - 0.179, 5.186, 0.053, top, russet);
    B(2.518, -1.542, top - 0.079, 5.177, 0.078, top + 0.022, sill);
    for (const x of [2.669, 5.037]) {
      B(x - 0.11, -1.455, 0.112, x + 0.108, -1.203, top, russet);
      B(x - 0.154, -1.498, 0.16, x + 0.134, -1.169, 0.683, stone);
      B(x - 0.147, -1.493, top - 0.884, x + 0.139, -1.17, top - 0.778, band);
      B(x - 0.062, -1.448, top, x + 0.062, -1.319, h - 0.49, cream);
      for (const z of [top + 0.09, h - 0.618]) B(x - 0.102, -1.488, z, x + 0.114, -1.276, z + 0.177, sill);
      block(17.61, 802.104 - x, 18.046, 802.32 - x);
    }
    hood(
      3.853,
      -1.151,
      top - 0.823,
      1.082,
      0.481,
      [
        [0, -0.01],
        [0.004, 0.332, russet],
        [0.237, 0.332, russet],
        [0.249, -0.071, band],
      ],
      19,
    );
    railing(2.674, 5.033, -1.384, top + 0.033, cream);
    B(2.461, -1.712, h - 0.553, 5.302, 0.09, h - 0.354, bronze);
    for (let j = 0; j < 9; j++) bracket(2.573 + 0.316 * j, -1.331, h - 0.563, 0.095, 0.274, timber);
    for (const f of [5.73, 6.91, 8.09]) {
      B(f - 0.116, -0.089, 0.139, f + 0.117, 0.038, 5.104, russet);
      B(f - 0.158, -0.144, 4.976, f + 0.18, 0.061, 5.149, cream);
    }
  });
}
function alliance(h) {
  place(v(105.01, 873.34), v(-0.22, 10.75).unit(), () => {
    // Dressed vertical stonework, narrow leaded stair light and head.
    for (const x of [6.817, 8.162]) {
      B(x - 0.113, -0.154, 0.18, x + 0.113, 0.117, h - 0.313, russet);
      for (const z of [0.604, h * 0.495, h - 0.286]) B(x - 0.156, -0.19, z, x + 0.151, 0.12, z + 0.184, sill);
    }
    const x = 7.496,
      z = 2.377;
    rod(v(x, 0.014, z), v(x, -0.083, z), 0.684, band, 24);
    rod(v(x, -0.071, z), v(x, -0.112, z), 0.571, bronze, 24);
    rod(v(x, -0.106, z), v(x, -0.146, z), 0.481, glazing(-7), 24);
    for (const j of [-2, -1, 0, 1, 2]) {
      const d = Math.sqrt(0.484 ** 2 - (j * 0.153) ** 2);
      B(x + j * 0.153 - 0.013, -0.161, z - d, x + j * 0.153 + 0.013, -0.139, z + d, cream);
      B(x - d, -0.162, z + j * 0.153 - 0.013, x + d, -0.14, z + j * 0.153 + 0.013, cream);
    }
    archCourse(x, -0.107, z, 0.623, 0.648, 0.166, sill, 15);
    B(6.598, -0.22, z - 0.781, 8.399, 0.109, z - 0.666, sill);
    B(1.518, -1.713, 3.947, 6.186, 0.042, 4.082, bronze);
    for (const x of [1.612, 6.091]) rod(v(x, -1.571, 4.048), v(x, 0.028, 4.797), 0.027, lead, 5);
    for (let j = 0; j < 8; j++) B(1.582 + 0.573 * j, -1.717, 3.883, 1.61 + 0.573 * j, 0.022, 3.948, iron);
    for (const t of [0.398, 0.616]) B(0.058, -0.186, h - t, 10.651, 0.048, h - t + 0.105, russet);
  });
  // The north face overlooks Lowther. A compact pediment sits between
  // the corner tower and the lower addition with its glass parapet.
  place(v(99.22, 885.76), v(-9.4, -0.18).unit(), () => {
    for (const z of [0.592, 5.01, h - 0.17]) B(0, -0.113, z, 9.397, 0.031, z + 0.091, band);
    for (const x of [0.073, 9.261]) {
      B(x - 0.112, -0.189, 0.097, x + 0.108, 0.067, h + 0.081, russet);
      for (let j = 0; j < 8; j++)
        B(x - 0.128, -0.206, j * 1.162 + 0.627, x + 0.123, -0.119, j * 1.162 + 0.712, stone);
    }
  });
  border([106.91, 874.091], [106.91, 875.51], species.Yew, 0.711, 0.961, 1.291);
  border([107.761, 881.808], [107.789, 884.123], species.Hosta, 0.42, 0.862, 0.871);
  slabWalk(99.838, 885.013, 105.972, 887.001, 'x');
}
function taddle(h) {
  // 37/39. The photographed upper canted bay does not descend to grade.
  // Ground level is a pair of arched lights in a banded brownstone panel.
  place(v(135.47, 833.99), Y.scale(-1), () => {
    const z = (h + 0.694) * 0.5;
    for (const u of [0.198, 2.816, 5.418]) {
      B(u - 0.129, -0.092, 0.116, u + 0.131, 0.017, z, band);
      for (let i = 0; i < 10; i++)
        panel(u - 0.146, u + 0.146, -0.109, 0.359 + i * 0.483, 0.474 + i * 0.483, sill);
    }
    for (const x of [1.146, 4.477]) {
      bracket(x, -0.431, z + 0.971, 0.162, 0.439, bronze);
      rod(v(x, -0.013, z + 0.337), v(x, -0.861, z + 0.986), 0.089, bronze, 5);
    }
    B(0.427, -1.012, z + 0.893, 5.182, 0.022, z + 1.069, bronze);
    B(0.53, -1.053, z + 1.044, 5.098, 0.111, z + 1.151, timber);
    for (let i = 0; i < 12; i++)
      B(0.572 + i * 0.392, -1.059, z + 0.726, 0.649 + i * 0.392, -0.887, z + 0.918, timber);
  });
  place(v(135.89, 837.45), Y.scale(-1), () => {
    B(0.512, -0.143, 3.489, 2.953, 0.035, 3.672, white);
    for (const s of [-1, 1]) {
      const x = 1.741 + 0.994 * s;
      for (const low of [0.584, 3.287]) B(x - 0.204, -0.254, low, x + 0.204, 0.076, low + 0.193, white);
      rod(v(1.741, -0.222, 3.924), v(1.741 + s * 1.308, -0.222, 3.593), 0.098, white, 4);
    }
  });
  border([133.976, 829.797], [134.124, 833.557], species.Box, 0.613, 0.787, 0.923);
  border([133.936, 837.384], [134.018, 840.011], species.Box, 0.596, 0.771, 0.933);
}
function interval(h) {
  place(v(139.19, 1382.61), Y.scale(-1), () => {
    const top = h * 0.484;
    // The lean-to extends across the first bay and over the first entrance.
    B(0.108, -1.39, top - 0.256, 6.081, 0.12, top - 0.081, cream);
    quad(
      v(0.094, -1.561, top - 0.079),
      v(6.105, -1.561, top - 0.079),
      v(6.105, 0.023, top + 0.717),
      v(0.094, 0.023, top + 0.717),
      slate,
    );
    B(0.088, -1.572, top - 0.162, 6.113, -1.487, top - 0.031, stone);
    for (let j = 0; j < 17; j++) {
      const x = 0.103 + j * 0.374;
      rod(v(x, -1.558, top - 0.068), v(x, 0.015, top + 0.729), 0.019, lead, 4);
    }
    for (const u of [0.249, 3.11, 5.959]) {
      B(u - 0.079, -1.369, 0.097, u + 0.079, -1.219, top - 0.137, white);
      B(u - 0.124, -1.443, 0.096, u + 0.124, -1.161, 1.441, russet);
      B(u - 0.141, -1.463, 1.426, u + 0.141, -1.105, 1.547, sill);
      bracket(u, -1.17, top - 0.283, 0.159, 0.234, white);
    }
    B(0.235, -1.374, 0.145, 3.104, -1.237, 1.067, russet);
    B(0.172, -1.414, 1.045, 3.166, -1.167, 1.135, stone);
  });
  border([136.944, 1379.749], [136.943, 1382.309], species.Hydrangea, 0.799, 0.916, 0.97);
  border([135.918, 1368.728], [136.194, 1371.06], species.Spirea, 0.926, 0.947, 1.09);
}
export const institutions = { 357542: sprott, 359911: alliance, 360177: taddle, 357045: interval };
