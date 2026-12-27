// East face of the chapter house and its south door are in different
// takes. The basement lights are the five blocks of a T, not sash windows.
import { M, block, group } from '../../../../engine/geometry/context.js';
import { B } from '../../core/geometry.js';
import { panel, stroke } from '../circle-west-masonry.js';
import {
  iron,
  zinc,
  ivory,
  sill,
  concrete,
  stone,
  teak,
  slate,
  warm,
  east,
  south,
  north,
  west,
  wall,
  cut,
  entry,
  edge,
  flue,
  sign,
  intake,
  bed,
  downlight,
} from './huron-detail.js';

const brick = new M(0x764236, 0.0215),
  smut = new M(0x57322e, 0.0215);
const lime = new M(0xd4cfbc, 0.0214),
  lawn = new M(0x677945, 0.0217);

function tBlocks(x, lit) {
  const milk = new M(lit ? 0xf2c094 : 0x9b978b, lit ? -1.32 : 0.249);
  for (const [i, j] of [
    [0, 0],
    [0, 1],
    [-1, 2],
    [0, 2],
    [1, 2],
  ]) {
    const a = x + 0.231 * i,
      z = 1.008 + j * 0.231;
    B(a - 0.115, -0.018, z, a + 0.115, 0.123, z + 0.229, stone);
    B(a - 0.105, -0.031, z + 0.011, a + 0.105, 0.003, z + 0.22, new M(0xc6c4b5, -6));
    panel(a - 0.096, a + 0.096, -0.02, z + 0.02, z + 0.211, milk);
    panel(a - 0.082, a - 0.067, -0.035, z + 0.043, z + 0.195, lime);
  }
}

function longHall() {
  const centres = [248.52, 250.797, 253.074, 255.351, 257.628];
  east(303.9, () => {
    const openings = [];
    for (const [i, x] of centres.entries()) {
      openings.push(cut(x, 1.523, 2.287, 4.718, { trim: ivory, split: 0, count: 2, room: 2.34, use: 'office' }));
      openings.push(cut(x, 0.231, 1.008, 1.47, { empty: true }), cut(x, 0.693, 1.47, 1.701, { empty: true }));
      tBlocks(x, i !== 0);
      // The upper hall curtains hang inside, several metres behind the bars.
      if (i > 0) {
        B(x - 0.734, 2.074, 2.02, x + 0.734, 2.111, 4.738, new M(0xceb89c, -1.32));
        B(x - 0.516, 0.715, 4.724, x + 0.516, 1.052, 4.801, warm);
      }
    }
    wall(246.41, 259.76, -0.048, 6.925, brick, openings, 350);
    B(246.423, -0.061, 0.14, 259.748, 0.022, 0.438, concrete);
    B(247.431, -0.133, 2.204, 258.731, 0.012, 2.281, lime);
    for (let z = 0.56; z < 2.16; z += 0.129) {
      let lo = 246.45;
      for (const x of centres) {
        const w = z < 1.001 || z > 1.71 ? 0 : z < 1.469 ? 0.123 : 0.356;
        panel(lo, x - w, -0.011, z, z + 0.018, smut);
        lo = x + w;
      }
      panel(lo, 259.73, -0.011, z, z + 0.018, smut);
    }
    sign('SIGMA CHI', 253.074, -0.057, 5.351, 4.907, 0.416, lime);
    B(246.304, -0.412, 6.742, 259.857, 0.18, 6.981, lime);
    B(246.287, -0.462, 6.951, 259.918, 0.22, 7.056, iron);
    for (let y = 246.704; y < 259.8; y += 0.779) B(y - 0.033, -0.349, 6.703, y + 0.03, 0.021, 6.774, smut);
  });
  south(246.41, () => {
    wall(
      292.41,
      303.9,
      -0.048,
      6.942,
      brick,
      [
        cut(297.976, 4.375, 0.159, 3.682, { empty: true }),
        cut(297.265, 1.762, 4.593, 5.967, { count: 2, split: 5.687 }),
        cut(300.922, 1.83, 4.601, 5.975, { count: 2, split: 5.646 }),
      ],
      351,
    );
    for (const x of [295.799, 300.154]) B(x - 0.096, -0.023, 0.131, x + 0.096, 1.895, 3.706, brick);
    B(295.752, -0.03, 3.668, 300.191, 1.931, 3.877, lime);
    B(295.779, -2.108, 0.076, 300.235, 2.004, 0.175, concrete);
    B(295.966, -0.082, 0.139, 296.198, 0.228, 3.69, brick);
    wall(
      295.889,
      300.095,
      0.125,
      3.684,
      smut,
      [
        cut(296.674, 1.071, 0.548, 3.309, { trim: iron, split: 2.584 }),
        entry(298.156, 1.632, 0.179, 3.309, { trim: iron, count: 2, split: 2.584 }),
        cut(299.51, 0.833, 0.548, 3.309, { trim: iron, split: 2.584 }),
      ],
      352,
      1.884,
    );
    sign('350', 300.786, -0.043, 2.145, 0.71, 0.232, lime);
    intake(302.197, -0.018, 0.596, 1.14, 0.794, smut);
    downlight(297.929, 0.723, 3.675, 4.9, 10);
    edge(302.295, -0.131, 3.507, 302.295, -0.319, 3.507, 0.148, zinc, 10);
    B(292.306, -0.087, 6.908, 303.923, 0.073, 7.021, iron);
  });
  north(260.17, () =>
    wall(
      -302.02,
      -292.248,
      -0.047,
      6.933,
      brick,
      [
        cut(-300.21, 1.418, 4.744, 6.057, { trim: ivory, count: 2 }),
        cut(-297.524, 1.418, 4.744, 6.057, { trim: ivory, count: 2 }),
        cut(-294.693, 1.793, 2.342, 5.071, { trim: zinc, count: 2, grid: 4 }),
        cut(-298.829, 2.946, 0.831, 1.748, { trim: zinc, count: 3, split: 0 }),
      ],
      353,
    ),
  );
  east(302.02, () => wall(259.76, 260.17, -0.067, 6.951, brick));
  north(259.76, () => wall(-303.9, -302.02, -0.065, 6.939, brick));
  west(292.37, () => wall(-260.17, -246.31, -0.067, 6.94, brick));
  B(292.297, 246.322, 6.887, 304.04, 259.804, 7.019, slate);
  B(292.238, 259.78, 6.879, 302.08, 260.192, 7.021, zinc);
  B(292.702, 244.229, -0.066, 295.561, 246.426, 7.137, brick);
  B(292.571, 244.091, 7.122, 295.693, 246.447, 7.216, zinc);
  south(244.211, () => intake(293.712, 0, 1.962, 1.317, 0.61));
  for (const x of [292.827, 295.394]) edge(x, 244.102, 0.387, x, 244.102, 7.117, 0.058, zinc);
  B(300.489, 246.415, 0.069, 308.409, 259.749, 0.171, lawn);
  B(308.338, 246.397, 0.143, 308.449, 259.83, 0.213, stone);
  B(292.667, 242.54, 0.09, 308.51, 246.315, 0.177, concrete);
  for (const y of [242.759, 245.927]) edge(307.737, y, 0.154, 307.737, y, 1.094, 0.101, new M(0xd8a141, 0.226), 8);
}

function chapterAnnex() {
  // Offset north and south returns and a lower roof over the lane wing.
  const upper = (x) => cut(x, 1.351, 4.532, 5.861, { trim: ivory, count: 2, split: 5.495 });
  south(248.615, () =>
    wall(
      279.172,
      292.391,
      -0.048,
      6.452,
      brick,
      [
        ...[280.927, 283.437, 285.943, 288.452, 290.967].map(upper),
        cut(281.277, 1.783, 1.357, 2.979, { trim: ivory, count: 2 }),
        cut(284.85, 1.783, 1.357, 2.979, { trim: ivory, count: 2 }),
        entry(287.334, 1.06, 0.179, 2.45, { trim: teak, wood: true }),
        cut(290.184, 2.635, 1.465, 2.98, { trim: ivory, count: 3 }),
      ],
      355,
    ),
  );
  north(257.56, () =>
    wall(
      -292.389,
      -279.164,
      -0.048,
      6.451,
      brick,
      [
        ...[-290.591, -288.076, -285.562, -283.051, -280.54].map(upper),
        ...[-290.379, -287.417, -284.452, -281.486].map((x) => cut(x, 1.752, 1.088, 2.528, { count: 2 })),
      ],
      356,
    ),
  );
  west(279.164, () => {
    wall(
      -257.563,
      -248.608,
      -0.051,
      6.45,
      brick,
      [
        entry(-253.432, 1.622, 0.162, 2.473, { count: 2, trim: teak }),
        cut(-250.76, 1.762, 1.343, 3.044, { count: 2 }),
        upper(-255.874),
        upper(-253.293),
        upper(-250.753),
      ],
      357,
    );
    intake(-256.209, -0.021, 0.832, 1.167, 1.093);
    B(-254.618, -1.327, 2.638, -252.216, 0.044, 2.777, sill);
    for (const u of [-254.397, -252.427]) edge(u, -1.131, 2.725, u, -0.047, 3.517, 0.017, zinc);
    downlight(-253.432, -0.693, 2.638, 3.29, 4);
  });
  B(279.037, 248.514, 6.394, 292.421, 257.73, 6.534, slate);
  for (const y of [248.579, 257.604]) B(279.084, y - 0.067, 6.383, 292.42, y + 0.067, 6.612, zinc);
  flue(289.741, 255.964, 6.317, 7.71, brick);
  B(281.407, 250.072, 6.427, 284.11, 251.382, 7.273, zinc);
  south(250.064, () => intake(282.754, -0.014, 6.589, 2.361, 0.489));
}

export function sigmaChi() {
  group('350 Huron / Sigma Chi, T lights, recessed south entrance and chapter wing');
  longHall();
  chapterAnnex();
}

// The mesh is a pair of diagonal strips. Do not mask the trellises and
// plants behind a solid painted rectangle.
function fence(a, b) {
  const bottom = 0.211,
    top = 2.044;
  const n = Math.ceil((b - a) / 2.574);
  for (let j = 0; j <= n; ++j) {
    const x = a + (j * (b - a)) / n;
    edge(x, 0, 0.167, x, 0, top + 0.068, 0.041, zinc);
  }
  for (const z of [bottom, top]) edge(a, 0, z, b, 0, z, 0.03, zinc);
  for (const dir of [1, -1]) {
    for (let x = a - 1.32; x < b; x += 0.185) {
      const x0 = Math.max(a, x),
        x1 = Math.min(b, x + 1.293);
      if (x1 - x0 < 0.048) continue;
      const at = (u) => (dir === 1 ? bottom : top) + ((u - x) * (top - bottom) * dir) / 1.293;
      stroke(x0, -dir * 0.004, at(x0), x1, at(x1), 0.008, zinc);
    }
  }
}

function growBox(x, y, w, h, seed) {
  const stain = new M(seed & 1 ? 0x9a8062 : 0x82684d, 0.0218);
  bed(x + 0.058, y + 0.062, x + w - 0.058, y + h - 0.062, 0.42, 0.429, seed);
  for (const a of [x, x + w]) B(a - 0.039, y - 0.056, 0.17, a + 0.039, y + h + 0.058, 0.485, stain);
  for (const b of [y, y + h]) B(x + 0.031, b - 0.038, 0.17, x + w - 0.031, b + 0.038, 0.485, stain);
  for (const a of [x + 0.102, x + w - 0.102])
    for (const b of [y + 0.093, y + h - 0.093]) B(a - 0.044, b - 0.045, 0.141, a + 0.044, b + 0.045, 0.529, teak);
  block(x, y, x + w, y + h);
  if (seed % 3 !== 1) return;
  const v = y + 0.33;
  for (let j = 0; j <= 3; j++) {
    const u = x + 0.216 + ((w - 0.432) * j) / 3;
    edge(u, v, 0.389, u - 0.063, v + 0.33, 1.84, 0.025, stain);
    edge(u, v + 0.667, 0.398, u - 0.063, v + 0.33, 1.84, 0.025, stain);
  }
  edge(x + 0.023, v + 0.334, 1.754, x + w - 0.09, v + 0.334, 1.754, 0.021, teak);
}
function gardenShed() {
  // Footprint of the small service shed on the south side of the plot.
  const timber = new M(0x8b7660, 0.0218);
  north(277.827, () =>
    wall(
      -278.194,
      -272.133,
      -0.061,
      2.341,
      timber,
      [
        cut(-276.999, 1.241, 1.138, 1.956, { count: 2, trim: teak, split: 0, room: 0.824 }),
        entry(-274.469, 1.795, 0.17, 2.218, { trim: teak, count: 2, wood: true }),
      ],
      960,
    ),
  );
  B(272.133, 269.674, -0.037, 278.194, 276.217, 2.204, timber);
  for (const x of [272.133, 278.194]) B(x, 276.149, -0.036, x + 0.064, 277.827, 2.341, timber);
  B(271.959, 269.539, 2.198, 278.391, 278.002, 2.368, slate);
  for (let x = 272.041; x < 278.39; x += 0.475) B(x, 269.522, 2.367, x + 0.024, 277.998, 2.392, zinc);
}

export function communityGarden() {
  group('Huron and Glen Morris / community garden, shed, trellises and mesh gate');
  gardenShed();
  B(270.552, 278.336, 0.085, 308.275, 290.622, 0.173, lawn);
  north(290.321, () => fence(-300.391, -271.818));
  south(278.591, () => fence(271.803, 300.383));
  west(271.801, () => fence(-290.324, -278.577));
  east(300.36, () => {
    fence(278.556, 282.97);
    fence(284.534, 290.344);
    B(286.663, -0.11, 1.354, 287.152, -0.029, 1.704, ivory);
    sign('GARDEN', 286.916, -0.117, 1.524, 0.436, 0.079, iron);
  });
  // One open east gate and a single path down the garden.
  south(284.548, () => fence(298.788, 300.344));
  B(272.418, 282.98, 0.169, 301.516, 284.505, 0.181, new M(0x96826a, 0.0217));
  for (const [i, x] of [273.14, 278.257, 283.397, 288.655, 293.79].entries()) {
    growBox(x, 279.758, 3.886, 1.384, 2 * i + 1);
    growBox(x, 285.278, 3.347, 1.219, 2 * i + 2);
  }
  bed(300.861, 277.043, 306.376, 278.218, 0.261, 0.984, 89);
  edge(306.743, 279.859, 0.14, 306.743, 279.859, 1.936, 0.026, zinc);
  east(306.743, () => {
    B(279.661, -0.044, 1.496, 280.07, 0.045, 1.927, ivory);
    for (const z of [1.722, 1.776, 1.831]) panel(279.715, 280.013, -0.054, z, z + 0.025, iron);
    edge(279.848, -0.052, 1.607, 279.848, -0.065, 1.607, 0.058, new M(0x9b4135, 0.25), 8);
  });
}
