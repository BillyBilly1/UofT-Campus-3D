// Street elevation of the retained Victorian house, 2 Sussex Avenue.
// The projecting upper bay sits *over* the masonry and basement wall.
import { block } from '../../../../engine/geometry/context.js';
import {
  B,
  V,
  M,
  group,
  turn,
  place,
  line,
  quad,
  panel,
  opening,
  door,
  wall,
  stairs,
  arch,
  roof,
  gable,
  chimney,
  downpipe,
  stroke,
  inscription,
  red,
  coal,
  oak,
  stone,
  concrete,
  border,
  porchLight,
  Dice,
  glass,
} from './sussex-detail.js';
import { hedge } from '../circle-west-masonry.js';

const terracotta = red(0xb45d3d),
  brick = red(0x9a4b31),
  darkBrick = red(0x804334);
const green = new M(0x285244, 0.191),
  fir = new M(0x284239, 0.224),
  copper = new M(0x437061, 0.368);
const pewter = new M(0x6d7268, 0.241);
const openingFrame = { frame: green, bar: 0.091, sill: stone, split: 0.597 };

function stoneBase(a, b, y, seed) {
  const rng = new Dice(seed);
  B(a, y - 0.036, -0.123, b, y + 0.119, 1.336, darkBrick);
  for (let j = 0; j < 4; j++) {
    const z = 0.179 + j * 0.274;
    let x = a;
    while (x < b - 0.048) {
      const end = Math.min(x + rng.sample(0.597, 1.162), b);
      B(
        x + 0.008,
        y - rng.sample(0.074, 0.119),
        z,
        end - 0.007,
        y - 0.025,
        z + 0.263,
        new M(rng.pick([0x85726a, 0xaa8a74, 0x806b5d, 0x967866, 0x865f4a]), 0.0216),
      );
      x = end;
    }
  }
  B(a - 0.03, y - 0.164, 1.218, b + 0.03, y + 0.03, 1.398, stone);
  B(a, y - 0.061, 1.407, b, y + 0.069, 1.485, darkBrick);
}

function cornice(a, b, y, z) {
  B(a - 0.016, y - 0.158, z, b + 0.018, y + 0.083, z + 0.141, green);
  B(a - 0.033, y - 0.201, z + 0.132, b + 0.036, y + 0.148, z + 0.206, fir);
  B(a - 0.071, y - 0.335, z + 0.314, b + 0.068, y + 0.143, z + 0.41, green);
  B(a - 0.093, y - 0.409, z + 0.392, b + 0.081, y + 0.069, z + 0.447, copper);
  let n = Math.max(3, Math.round((b - a) / 0.158));
  for (let i = 0; i < n; i++) {
    const x = a + ((b - a) * (i + 0.5)) / n;
    B(x - 0.045, y - 0.264, z + 0.201, x + 0.045, y + 0.032, z + 0.328, fir);
  }
}

function archedRecess() {
  const x = 397.76,
    y = 398.824;
  wall(395.651, 400.291, y, -0.114, 7.825, brick, [
    opening(x, 1.949, 1.42, 3.716, 1, { rise: 0.89, void: true }),
    opening(x, 1.373, 5.209, 7.011, 1, { rise: 0.194, ...openingFrame, head: terracotta }),
  ]);
  arch(x, y - 0.082, 3.716, 0.977, 0.895, 0.201, 1.308, terracotta, false, 18, darkBrick);
  arch(x, y - 0.142, 3.716, 1.186, 1.102, 0.059, 0.236, darkBrick, false, 19, terracotta);
  for (const s of [-1, 1]) {
    B(x + s * 0.981, y - 0.063, 0.133, x + s * 1.162, 399.964, 3.733, terracotta);
    B(x + s * 0.947, y - 0.121, 3.549, x + s * 1.29, y + 0.091, 3.704, darkBrick);
    B(x + s * 1.195, y - 0.071, 3.566, x + s * 2.075, y + 0.032, 3.647, terracotta);
    B(x + s * 1.401, y - 0.086, 3.711, x + s * 2.126, y + 0.064, 3.759, darkBrick);
    B(x + s * 1.907, y - 0.158, 0.152, x + s * 2.081, y + 0.091, 7.404, terracotta);
  }
  wall(396.733, 398.778, 399.952, 1.399, 4.68, darkBrick, [
    door(397.76, 1.442, 1.408, oak, { rise: 0.251, inlay: green, cols: 2 }),
  ]);
  B(396.765, 398.853, 4.576, 398.795, 399.997, 4.789, darkBrick);
  porchLight(397.76, 399.583, 4.388, 3.861);
  for (const side of [-1, 1]) {
    const a = side < 0 ? 395.641 : 398.945,
      b = side < 0 ? 396.581 : 400.293;
    stoneBase(a, b, y, 391 + side);
  }
  cornice(395.625, 400.336, y, 7.388);
  downpipe(395.72, y - 0.179, 7.451);
}

function upperBay() {
  // Splayed lights and green-painted tongue-and-groove aprons.
  const profile = [
    [400.288, 397.942],
    [401.543, 397.186],
    [404.12, 397.186],
    [405.677, 397.945],
  ];
  for (let i = 0; i < 3; i++) {
    const [x, y] = profile[i],
      [u, v] = profile[i + 1],
      axis = new V(u - x, v - y),
      w = axis.len();
    place(new V(x, y), axis.unit(), () => {
      wall(
        0,
        w,
        0,
        4.348,
        7.617,
        green,
        [
          opening(w * 0.5, w - 0.394, 4.991, 7.167, i === 1 ? 2 : 1, {
            frame: fir,
            bar: 0.093,
            split: 0.613,
            sill: green,
            room: 1.246,
          }),
        ],
        127 + i,
      );
      B(0, -0.103, 4.369, w, 0.138, 4.504, fir);
      B(0, -0.139, 4.457, w, 0.079, 4.531, copper);
      B(-0.038, -0.111, 4.89, w + 0.038, 0.138, 5.019, fir);
      B(-0.041, -0.101, 7.145, w + 0.041, 0.077, 7.281, fir);
      for (let x = 0.051; x < w; x += 0.066) B(x, -0.061, 4.518, x + 0.028, -0.017, 4.897, copper);
      for (const x of [0.058, w - 0.057]) {
        B(x - 0.067, -0.111, 4.533, x + 0.067, 0.061, 7.384, fir);
        B(x - 0.031, -0.155, 4.897, x + 0.031, -0.089, 7.137, green);
      }
      cornice(0, w, 0, 7.337);
    });
  }
  for (const z of [4.367, 7.721]) {
    const q = profile.map(([x, y]) => new V(x, y, z));
    quad(...q, z > 5 ? copper : fir);
  }
  for (const x of [401.511, 404.166]) {
    B(x - 0.123, 397.206, 4.174, x + 0.126, 397.964, 4.404, fir);
    line(x, 397.812, 3.884, x, 397.337, 4.27, 0.083, green, 7);
  }
}

function broadGable() {
  const x = 402.817;
  gable(x, 397.429, 7.718, 3.012, 2.534, 8.313, green, copper);
  for (let j = 0; j < 47; j++) {
    const u = x + (j - 23) * 0.117,
      h = 10.144 - Math.abs(u - x) * 0.843;
    if (h > 7.816) B(u - 0.014, 397.391, 7.742, u + 0.015, 397.421, h, fir);
    if (j % 2 === 0) B(u - 0.068, 397.201, h - 0.143, u + 0.066, 397.375, h + 0.061, fir);
  }
  for (const s of [-1, 1]) {
    stroke(x + 3.008 * s, 397.187, 7.666, x, 10.327, 0.192, fir, 0.217);
    stroke(x + 3.078 * s, 397.111, 7.747, x, 10.418, 0.086, copper, 0.313);
  }
  B(x - 1.054, 397.277, 7.947, x + 1.056, 397.422, 9.187, fir);
  B(x - 0.965, 397.246, 8.061, x + 0.957, 397.298, 9.087, oak);
  panel(x - 0.893, x + 0.894, 397.231, 8.125, 9.027, glass);
  B(x - 0.039, 397.216, 8.104, x + 0.036, 397.276, 9.068, green);
  B(x - 1.056, 397.146, 7.965, x + 1.074, 397.291, 8.063, copper);
}

function heritageSign() {
  const ink = new M(0x303948, 0.259),
    cool = new M(0xeeeae4, 0.233);
  turn(402.277, 395.589, 0, () => {
    for (const s of [-1, 1]) {
      const x = s * 1.086;
      line(x, 0, 0.119, x, 0, 3.161, 0.047, fir, 9);
      line(x, 0, 0.159, x, 0, 0.282, 0.119, pewter, 9);
      B(x - 0.166, -0.149, 0.087, x + 0.165, 0.168, 0.189, concrete);
    }
    B(-1.06, -0.059, 0.711, 1.06, 0.049, 3.021, fir);
    for (const [bottom, top] of [
      [0.762, 1.058],
      [1.111, 2.53],
      [2.583, 2.98],
    ])
      B(-1.023, -0.076, bottom, 1.026, 0.069, top, cool);
    inscription('UNIVERSITY OF', -0.423, -0.092, 2.804, 1.061, 0.072, ink);
    inscription('TORONTO', -0.464, -0.092, 2.629, 1.121, 0.146, ink);
    inscription('INNIS COLLEGE', -0.64, -0.102, 1.768, 1.341, 0.105, ink);
    inscription('2 SUSSEX AVENUE', -0.72, -0.092, 0.831, 1.438, 0.108, ink);
    // Muted shield silhouette at the size of the campus sign.
    quad(
      new V(-0.713, -0.092, 2.873),
      new V(-0.54, -0.092, 2.873),
      new V(-0.562, -0.092, 2.713),
      new V(-0.697, -0.092, 2.713),
      ink,
    );
    const tip = new V(-0.628, -0.092, 2.657);
    quad(new V(-0.697, -0.092, 2.713), new V(-0.562, -0.092, 2.713), tip, tip, ink);
    B(-0.65, -0.101, 2.708, -0.615, -0.092, 2.869, cool);
  });
  block(401.107, 395.504, 403.447, 395.708);
}

export function sussexInnisHouse() {
  group('Innis College / retained brick house and green timber bay on Sussex');
  wall(392.413, 395.652, 398.821, -0.118, 7.873, brick, [
    opening(394.229, 1.474, 1.793, 3.77, 1, { ...openingFrame, rise: 0.21, head: terracotta }),
    opening(394.238, 1.349, 4.962, 6.968, 1, { ...openingFrame, rise: 0.162, head: terracotta }),
  ]);
  stoneBase(392.399, 395.652, 398.824, 593);
  cornice(392.378, 395.697, 398.815, 7.413);
  archedRecess();
  wall(400.291, 405.707, 397.937, -0.113, 7.758, terracotta, [
    opening(401.954, 1.147, 1.699, 3.939, 1, openingFrame),
    opening(403.663, 1.137, 1.699, 3.939, 1, openingFrame),
    opening(402.982, 5.239, 4.398, 7.599, 1, { void: true }),
  ]);
  stoneBase(400.293, 405.723, 397.926, 894);
  B(400.288, 397.947, 0.046, 400.411, 398.838, 7.68, brick);
  upperBay();
  broadGable();
  B(400.131, 397.226, 7.615, 405.821, 399.298, 7.759, fir);
  turn(392.397, 414.631, 3, () => {
    const windows = [];
    for (const [i, x] of [1.624, 5.631, 8.367, 12.997].entries()) {
      windows.push(
        opening(x, 1.183, 1.765, 3.821, 1, { ...openingFrame, rise: 0.146, head: brick }),
        opening(x, i === 3 ? 1.533 : 1.318, 4.941, 6.923, 1, { ...openingFrame, rise: 0.194, head: brick }),
      );
    }
    wall(0, 15.816, 0, -0.161, 7.745, brick, windows);
    stoneBase(0, 15.816, 0, 411);
    cornice(0.027, 15.783, 0.019, 7.409);
    downpipe(5.013, -0.066, 7.454);
    downpipe(15.047, -0.062, 7.481);
  });
  turn(405.707, 397.932, 1, () => {
    wall(0, 16.686, 0, -0.145, 7.742, brick, [
      opening(3.265, 1.289, 1.848, 3.822, 1, openingFrame),
      opening(3.318, 1.138, 4.957, 6.968, 1, openingFrame),
      opening(10.863, 1.51, 4.981, 6.979, 2, openingFrame),
    ]);
    stoneBase(0.013, 4.834, 0, 507);
    cornice(0, 5.35, 0, 7.379);
  });
  roof(392.408, 405.694, 398.786, 414.586, 7.776, 11.233, brick, 2.403);
  B(392.363, 414.458, -0.159, 405.707, 414.638, 7.78, brick);
  chimney(393.583, 403.784, 8.388, 10.319, brick);
  chimney(404.436, 406.16, 8.136, 11.812, terracotta);
  stairs('vestry', coal, stone, 1.497);
  border(392.366, 394.473, 4.061, 3.932, 522, 1.662);
  border(399.297, 394.476, 5.813, 3.052, 523, 0.981);
  hedge(393.133, 396.414, 397.491, 5077, 0.833, 0.165);
  heritageSign();
}
