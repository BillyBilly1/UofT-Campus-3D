// Verandas either side of Huron immediately north of Sussex. The west
// frontage and its yard extensions are one ring in the 2025 massing data.
import { parishPair, parishYardsGround } from '../quad/west/huron-parish-pair.js';
import { galleryPair, galleryYard } from '../quad/west/huron-gallery.js';
import { terraceStreet, terraceGround } from '../quad/west/huron-terrace.js';
import { block } from '../../../../engine/geometry/context.js';
import {
  B,
  V,
  M,
  group,
  quad,
  line,
  turn,
  place,
  stroke,
  skin,
  panel,
  opening,
  door,
  wall,
  stairs,
  porchLight,
  lead,
  coal,
  ivory,
  red,
  slate,
  leaf,
  trim,
  stone,
  concrete,
  plinth,
  arch,
  roof,
  chimney,
  gable,
  downpipe,
  backWing,
  border,
  railing,
  oak,
  oriel,
} from './sussex-detail.js';

const rose = red(0x9d5341),
  clay = red(0x85382c),
  wine = red(0x773632),
  umber = red(0x65332b);
const cedar = new M(0xba6f3e, 0.0218),
  black = new M(0x2c292b, 0.213);
const grey = new M(0x6a6a68, 0.186),
  chalk = new M(0xdadad5, 0.163),
  navy = new M(0x333c42, 0.191);

function column(x, y, base, h, paint, plinth = false) {
  const foot = plinth ? 1.887 : base;
  if (plinth) {
    B(x - 0.199, y - 0.185, 0.142, x + 0.199, y + 0.193, foot, clay);
    B(x - 0.244, y - 0.214, foot - 0.086, x + 0.244, y + 0.222, foot + 0.033, trim);
  }
  line(x, y, foot, x, y, h, 0.098, paint, 9, 0.076);
  for (const [z, r, l] of [
    [foot, 0.163, 0.088],
    [foot + 0.092, 0.124, 0.051],
    [h - 0.246, 0.102, 0.047],
    [h - 0.111, 0.154, 0.112],
  ])
    line(x, y, z, x, y, z + l, r, paint, 8);
}

function veranda(a, b, y, h, paint) {
  B(a, y, 0.947, b, y + 0.121, 1.039, paint);
  B(a - 0.13, y - 0.173, h, b + 0.136, 0.193, h + 0.177, paint);
  B(a - 0.161, y - 0.21, h + 0.173, b + 0.17, 0.186, h + 0.238, slate);
  B(a - 0.147, y - 0.214, h + 0.032, b + 0.144, y - 0.125, h + 0.111, paint);
}

// Three curved spandrels on short timber columns. The front projects
// past both neighbours, carried back on a fourth arch over the stair.
function roundPorch() {
  const ends = [
    [428.574, -1.738],
    [430.139, -1.829],
    [431.121, -2.053],
    [432.227, -1.968],
    [432.942, -1.28],
  ];
  const apex = new V(431.193, 0.003, 4.702);
  for (let j = 0; j < ends.length - 1; j++) {
    const [a, b] = ends[j],
      [c, d] = ends[j + 1];
    const right = new V(c - a, d - b),
      u = new V(a, b, 4.093),
      v = new V(c, d, 4.093),
      w = right.len();
    quad(u, v, apex, apex, slate);
    line(a, b, 4.092, c, d, 4.092, 0.063, ivory);
    place(new V(a, b), right.unit(), () => {
      const rise = j ? 0.405 : 0.582;
      const hole = opening(0.5 * w, w - 0.18, 2.902, 3.247, 1, { rise });
      skin(0, w, 2.902, 4.053, ivory, [hole], 0.012);
      arch(0.5 * w, -0.079, 3.247, w * 0.5 - 0.09, rise, 0.083, 0.147, chalk, false, 13, ivory);
      B(0, -0.121, 3.978, w, 0.061, 4.067, chalk);
      if (j > 0) {
        B(0, -0.108, 0.125, w, 0.17, 1.003, trim);
        railing(0, -0.038, 1.021, w, -0.038, 1.021, chalk, 0.756, 0.155, 0.023);
        for (const f of [0.4, 0.6]) {
          stroke(w * f, -0.017, 3.835, w * (f < 0.5 ? 0.23 : 0.77), 3.921, 0.039, grey, 0.029);
          stroke(w * f, -0.018, 3.835, w * 0.499, 3.814, 0.034, grey, 0.039);
        }
      }
    });
    if (j) {
      const center = new V(431.18, 0.062, 1.019);
      quad(new V(a, b, 1.019), new V(c, d, 1.019), center, center, concrete);
    }
  }
  for (const [x, y] of ends) column(x, y, 0.964, 3.28, chalk);
  // Upper edge of the return behind the round bay.
  const t = new V(428.574, -0.074, 4.157),
    p = new V(428.574, -1.738, 4.093);
  const q = new V(432.942, -1.28, 4.093),
    r = new V(432.94, -0.073, 4.134);
  quad(t, p, apex, apex, slate);
  quad(q, r, apex, apex, slate);
  porchLight(429.476, -0.87, 3.984, 2.66);
}

function verandas() {
  // Dark projecting balcony and the narrow pair of floor-to-ceiling
  // windows distinguish the southernmost building in the row.
  wall(416.967, 420.225, 0.23, -0.107, 7.466, umber, [
    door(419.26, 0.973, 1.14, black, { rise: 0.191 }),
    opening(417.864, 1.069, 1.613, 3.589, 1, { frame: black }),
    door(418.992, 4.178, 1.183, black, { rise: 0.203 }),
  ]);
  wall(420.225, 423.431, -0.627, -0.168, 7.467, clay, [
    opening(421.176, 0.758, 1.334, 3.651, 1, { frame: coal, head: umber }),
    opening(422.426, 0.781, 1.334, 3.651, 1, { frame: coal, head: umber }),
    opening(421.176, 0.721, 4.378, 6.913, 1, { frame: coal, head: umber }),
    opening(422.426, 0.727, 4.378, 6.913, 1, { frame: coal, head: umber }),
  ]);
  B(420.226, -0.623, 0.121, 420.348, 0.269, 7.462, clay);
  B(423.318, -0.621, 0.079, 423.431, 0.259, 7.462, clay);
  B(420.134, -0.769, 3.963, 423.524, -0.572, 4.164, lead);
  veranda(417.047, 420.194, -1.535, 3.945, black);
  for (const x of [417.168, 420.113]) column(x, -1.451, 0.205, 3.981, black);
  railing(417.08, -1.598, 4.164, 420.159, -1.598, 4.164, black, 0.954, 0.132);
  railing(417.149, -1.577, 4.164, 417.149, 0.184, 4.164, black, 0.954, 0.132);
  porchLight(418.412, -0.011, 3.357);
  gable(421.826, -0.646, 7.416, 1.698, 2.504, 5.265, umber, black, 1);
  for (let j = 0; j < 9; j++) {
    const u = 420.27 + 0.376 * j;
    B(u - 0.063, -0.811, 7.057, u + 0.061, -0.609, 7.435, black);
  }

  // Rectangular upper windows and recessed sash above the white porch.
  wall(423.431, 428.349, -0.048, -0.126, 7.474, wine, [
    door(424.42, 0.973, 1.188, black),
    opening(426.642, 2.103, 1.655, 3.627, 2, { frame: ivory, lights: true }),
    opening(424.438, 0.918, 4.854, 6.713),
    opening(426.624, 1.984, 4.726, 6.739, 2),
  ]);
  veranda(423.543, 428.264, -1.362, 3.986, ivory);
  column(423.608, -1.274, 0.93, 4.015, ivory);
  column(425.343, -1.292, 0.93, 4.015, ivory);
  column(428.071, -1.306, 0.93, 4.015, ivory, true);
  porchLight(424.428, -0.447, 3.909, 2.13);

  wall(428.349, 433.074, -0.239, -0.123, 7.472, clay, [
    door(429.45, 0.973, 1.067, oak, { rise: 0.184 }),
    opening(431.604, 1.693, 1.691, 3.548, 2, { rise: 0.194, frame: oak }),
    opening(429.496, 0.791, 4.659, 6.686),
    opening(431.036, 0.874, 4.767, 6.613),
    opening(432.209, 0.812, 4.765, 6.621),
  ]);
  roundPorch();
  B(428.335, -0.241, 0.121, 428.465, 0.088, 7.47, clay);
  B(432.956, -0.24, 0.114, 433.089, 0.157, 7.47, clay);
  gable(431.201, -0.269, 7.416, 1.787, 2.63, 5.508, clay, ivory, 1);

  wall(433.074, 439.41, 0, -0.155, 7.472, clay, [
    door(438.11, 0.973, 1.211, black, { rise: 0.245 }),
    opening(435.249, 2.354, 1.571, 3.58, 2, { frame: ivory, lights: true, split: 0.73 }),
    opening(434.725, 0.931, 4.753, 6.616),
    opening(435.908, 0.931, 4.752, 6.616),
    opening(438.079, 1.123, 4.831, 6.355, 1, { rise: 0.26, head: clay }),
  ]);
  veranda(433.158, 439.181, -1.401, 4.011, chalk);
  column(433.331, -1.309, 0.98, 4.036, chalk, true);
  column(438.994, -1.309, 0.98, 4.036, chalk, true);
  gable(435.327, -0.044, 7.42, 2.199, 2.944, 5.201, clay, ivory, 1);
  porchLight(437.423, -0.197, 3.561, 3.25);

  // New cedar columns, glazed upper guard and side stair.
  wall(439.41, 445.089, 0.08, -0.162, 7.47, rose, [
    door(443.92, 0.968, 1.111, black, { clear: true }),
    opening(441.45, 2.417, 1.261, 3.719, 2, { frame: black, split: 0.66 }),
    door(443.99, 4.151, 1.273, black, { clear: true }),
    opening(441.365, 2.268, 4.674, 6.658, 2, { frame: black }),
  ]);
  veranda(439.523, 444.983, -1.277, 3.937, cedar);
  for (const x of [439.637, 443.018, 444.824]) {
    B(x - 0.103, -1.371, 0.33, x + 0.103, -1.129, 3.945, cedar);
    B(x - 0.179, -1.4, 0.156, x + 0.177, -1.087, 0.773, stone);
  }
  panel(439.671, 444.893, -1.396, 4.173, 5.109, new M(0x87a5ae, -6));
  for (const x of [439.606, 440.938, 442.27, 443.602, 444.932])
    B(x - 0.025, -1.44, 4.135, x + 0.025, -1.371, 5.109, coal);
  line(439.58, -1.423, 5.119, 444.98, -1.423, 5.119, 0.035, coal);
  B(439.371, -0.077, 0.031, 439.502, 0.097, 7.462, clay);
  for (const x of [420.216, 423.473, 428.339, 433.12, 439.398, 445.016])
    downpipe(x, x <= 423.474 ? -0.646 : -0.21, 7.45);
}

export function sussexVerandas() {
  group('Huron west / black balcony, curved white arcade and cedar veranda');
  turn(305.41, 0, 1, () => {
    verandas();
    roof(416.96, 445.158, 0.122, 10.694, 7.467, 10.637, clay, 1.88);
    B(420.182, -0.786, 7.334, 423.486, 0.51, 7.498, lead);
    B(428.327, -0.362, 7.286, 433.097, 0.276, 7.486, ivory);
    for (const x of [418.177, 427.096, 434.066, 442.994]) chimney(x, 5.414, 8.376, 11.093, x > 430 ? rose : wine);
    turn(416.969, 10.717, 3, () =>
      wall(0, 10.487, 0, -0.158, 7.465, umber, [
        opening(1.81, 0.863, 1.47, 3.287),
        opening(2.731, 0.867, 4.841, 6.513),
        opening(6.833, 0.759, 4.848, 6.535),
      ]),
    );
    turn(445.093, 0.08, 1, () =>
      wall(0, 10.623, 0, -0.131, 7.464, wine, [
        opening(4.431, 0.948, 4.797, 6.61),
        opening(8.303, 0.758, 4.848, 6.619),
      ]),
    );
    B(416.97, 10.578, -0.085, 445.08, 10.689, 7.454, umber);
    B(414.536, 9.28, -0.122, 416.972, 15.077, 5.753, wine);
    B(414.471, 9.235, 5.693, 417.061, 15.181, 5.859, lead);
    B(416.138, 4.151, -0.108, 416.973, 6.964, 3.229, clay);
    B(416.047, 4.067, 3.229, 416.982, 7.066, 3.345, lead);
    backWing(417.129, 421.946, 10.636, 22.016, 5.732, umber, 391, lead);
    backWing(421.953, 427.124, 10.651, 14.879, 6.186, wine, 392);
    backWing(428.464, 432.725, 10.684, 14.247, 3.884, clay, 394);
    backWing(435.256, 439.594, 10.665, 17.467, 6.129, clay, 396);
    backWing(441.541, 445.511, 10.661, 22.173, 5.683, wine, 398, lead);
    B(445.51, 10.368, 0.119, 446.408, 14.791, 3.449, wine);
    B(445.406, 10.319, 3.452, 446.476, 14.876, 3.557, lead);

    border(414.177, -3.964, 4.206, 2.03, 411, 1.29);
    border(420.069, -3.785, 3.34, 2.458, 412, 1.464);
    border(425.39, -3.747, 3.114, 2.181, 414, 1.1);
    border(430.311, -3.614, 6.832, 1.386, 416, 1.32);
    border(439.056, -3.649, 2.728, 1.863, 418, 1.24);
  });
  stairs('balcony', black, lead, 1.28);
  stairs('square', ivory, trim, 1.29);
  stairs('bow', oak, concrete, 1.055);
  stairs('timber', ivory, trim, 1.098);
  stairs('ochre', coal, concrete, 1.339);
}

function wheelie(x, y, paint) {
  B(x - 0.236, y - 0.219, 0.241, x + 0.236, y + 0.226, 1.021, paint);
  B(x - 0.272, y - 0.248, 0.974, x + 0.271, y + 0.259, 1.09, paint);
  B(x - 0.197, y - 0.212, 1.092, x + 0.203, y + 0.202, 1.128, paint);
  B(x - 0.083, y - 0.257, 1.029, x + 0.094, y - 0.238, 1.058, grey);
  for (const s of [-1, 1]) line(x + s * 0.202, y + 0.168, 0.237, x + s * 0.272, y + 0.168, 0.237, 0.101, coal, 9);
}

export function sussexArches() {
  group('Huron west / tall segmental fanlights and dark timber transom');
  turn(304.756, 446.741, 1, () => {
    terraceStreet();
    terraceGround();
    for (const [j, x] of [3.25, 3.868, 4.489, 5.107, 5.73].entries()) wheelie(x, -0.483, j === 1 ? navy : black);
    for (const [j, x] of [-1.741, -1.121, -0.511].entries()) wheelie(x, -3.362, j === 0 ? leaf : coal);
  });
  block(304.974, 449.75, 305.511, 452.712);
  block(307.843, 444.769, 308.348, 446.465);
  stairs('transom', grey, stone, 1.857);
}

// Huron east, north of the small parking court. Each pair shares one
// broad gable, with the front doors at opposite ends. Local x runs south.
function shingle(x, y, z, w, h, paint, drop = 0.164) {
  B(x, y, z, x + w, y + 0.074, z + h, paint);
  const steps = Math.floor(h / drop);
  for (let i = 1; i < steps; i++) {
    const top = z + (i * h) / steps;
    B(x, y - 0.028, top - 0.023, x + w, y + 0.004, top + 0.006, paint);
  }
}

function southPair() {
  wall(0, 6.388, 0, -0.058, 7.194, umber, [
    door(1.269, 0.953, 1.106, oak),
    opening(4.564, 2.262, 1.571, 3.594, 2, { frame: navy }),
    opening(1.586, 1.472, 4.861, 6.372, 2, { frame: black }),
    opening(4.68, 1.646, 4.892, 6.4, 2),
  ]);
  wall(6.388, 12.947, 0, -0.138, 7.206, clay, [
    door(11.461, 0.953, 1.076, oak, { rise: 0.246 }),
    opening(8.269, 2.267, 1.528, 3.595, 2, { frame: ivory }),
    door(9.231, 4.146, 1.108, black),
    opening(11.451, 1.377, 4.831, 6.708, 2),
  ]);
  veranda(0.089, 6.397, -2.227, 3.923, black);
  veranda(6.412, 12.798, -2.231, 3.91, ivory);
  for (const x of [0.313, 2.211, 6.173]) {
    B(x - 0.088, -2.281, 0.124, x + 0.088, -2.052, 3.932, black);
    B(x - 0.193, -2.311, 0.124, x + 0.181, -1.988, 1.464, umber);
  }
  for (const x of [6.642, 10.456, 12.548]) {
    B(x - 0.077, -2.275, 0.169, x + 0.077, -2.114, 3.963, ivory);
    B(x - 0.159, -2.338, 0.032, x + 0.151, -2.046, 1.591, clay);
    B(x - 0.17, -2.36, 1.506, x + 0.191, -2.035, 1.594, trim);
    column(x, -2.206, 4.109, 7.042, ivory);
  }
  porchLight(11.418, -1.648, 3.865, 3.86);
  porchLight(1.871, -0.231, 3.437, 2.51);

  // One upper veranda was enclosed in dark siding while the adjacent
  // balcony is still open. Two small dormers flank the large pink gable.
  wall(0.127, 6.39, -2.186, 4.108, 7.068, navy, [
    opening(1.652, 2.124, 4.689, 6.716, 2, { frame: black, split: 0.768 }),
    opening(4.788, 2.101, 4.691, 6.713, 2, { frame: black, split: 0.77 }),
  ]);
  for (let j = 0; j < 4; j++)
    shingle([0.127, 2.787, 3.431, 5.906][j], -2.252, 4.158, [0.376, 0.633, 0.24, 0.459][j], 2.857, navy);
  for (let j = 0; j < 3; j++) B(0.11, -2.226, 4.164 + j * 0.155, 6.37, -2.176, 4.197 + j * 0.155, black);
  turn(0.127, 0.034, 3, () =>
    wall(0, 2.222, 0, 4.142, 7.155, navy, [opening(1.213, 1.253, 4.895, 6.55, 2, { frame: coal })]),
  );
  B(6.269, -2.186, 4.128, 6.408, 0.05, 7.129, navy);
  railing(6.427, -2.286, 4.134, 12.713, -2.286, 4.134, chalk, 0.892, 0.131, 0.024);
  railing(12.713, -2.286, 4.134, 12.713, 0, 4.134, chalk, 0.892, 0.131, 0.024, true);
  B(0.01, -2.427, 6.991, 12.921, 0.224, 7.218, lead);
  B(-0.036, -2.454, 7.167, 12.962, 0.346, 7.295, black);
  galleryPair();
  border(2.334, -4.348, 7.905, 1.643, 371, 1.326);
}

function northPair() {
  parishPair(column, veranda);
  border(3.115, -4.04, 8.294, 2.019, 381, 1.424);
}

export function sussexHuronEast() {
  group('Huron east / paired gables, enclosed veranda and upper gallery');
  turn(332.85, 445.35, 3, southPair);
  galleryYard();
  parishYardsGround();
  turn(333.18, 461.098, 3, northPair);
  stairs('balconyEast', black, stone, 1.243);
  stairs('porchEast', ivory, concrete, 1.241);
  stairs('churchSide', ivory, trim, 1.569);
  stairs('gableEast', ivory, concrete, 1.571);
}
