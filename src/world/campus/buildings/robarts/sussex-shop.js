// 386 and 388 Huron share one municipal outline. Preserve the recessed
// glazing around the shop door, and the change to the red house at its side.
import { block } from '../../../../engine/geometry/context.js';
import {
  B,
  V,
  M,
  group,
  skin,
  quad,
  line,
  turn,
  place,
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
  lightbulb,
  oak,
  inscription,
  emitter,
} from './sussex-detail.js';

const peach = red(0x854333),
  chestnut = red(0x783b2d),
  clay = red(0x743028);
const white = red(0xe9e5df),
  sill = new M(0x585454, 0.0212),
  lacquer = new M(0x1f1c1f, 0.23);
const brass = new M(0xba9b64, 0.46),
  honey = new M(0xffdb93, -1.37);

function storefront(a, b, n) {
  const axis = new V(b[0] - a[0], b[1] - a[1]);
  place(new V(a[0], a[1]), axis.unit(), () => {
    const w = axis.len();
    B(0, 0, -0.052, w, 0.331, 0.469, concrete);
    B(-0.035, -0.053, 0.469, w + 0.034, 0.193, 0.648, lacquer);
    B(-0.048, -0.082, 0.617, w + 0.04, 0.312, 0.68, lead);

    panel(0, w, 0.006, 0.655, 3.329, new M(0xe8dba8, -6));
    for (let j = 0; j <= n; j++) {
      const x = (w * j) / n,
        r = j === 0 || j === n ? 0.028 : 0.012;
      B(x - r, -0.031, 0.641, x + r, 0.034, 3.345, lacquer);
    }
    for (const z of [1.317, 1.988, 2.652]) B(0, -0.025, z - 0.014, w, 0.028, z + 0.014, coal);
  });
}

function shopRooms() {
  // One visible room continues around the corner. The frames and books sit
  // behind both display fronts, not on opaque cards applied to the glass.
  const paper = new M(0xf0dcb5, -1.2),
    amber = new M(0xa96531, 0.0218);
  const colours = [0x7d5140, 0xc8a26a, 0x735535, 0x446555, 0x9e3833, 0x795225, 0x474e5c];
  B(0.119, 0.497, 0.109, 5.753, 5.121, 0.287, oak);
  B(0.02, 0.09, 3.328, 5.887, 5.165, 3.451, paper);
  B(0, 4.567, 0.225, 5.89, 4.682, 3.37, honey);
  B(5.781, 1.192, 0.225, 5.863, 4.676, 3.335, paper);
  B(0.101, 0.426, 0.224, 2.148, 3.252, 0.694, amber);
  B(0.572, -0.183, 0.254, 1.618, 0.532, 0.694, amber);
  B(1.562, 0.198, 0.254, 2.021, 0.532, 0.694, amber);
  B(3.883, 0.279, 0.241, 5.802, 1.156, 0.694, amber);
  B(4.219, -0.18, 0.241, 5.391, 0.39, 0.694, amber);
  B(0.294, 3.674, 0.29, 2.311, 4.492, 2.62, oak);
  for (let i = 0; i < 5; i++) {
    const h = 0.493 + i * 0.426;
    B(0.279, 3.395, h, 2.373, 3.679, h + 0.048, amber);
    for (let j = 0; j < 9; j++) {
      const x = 0.335 + 0.211 * j;
      B(
        x,
        3.462 + 0.016 * (j % 3),
        h + 0.053,
        x + 0.179,
        3.65,
        h + 0.271 + ((j * 13 + i * 3) % 7) * 0.019,
        new M(colours[(i * 7 + j * 3) % 7], -0.98),
      );
    }
  }
  for (const [x, y, w, h] of [
    [4.28, 0.183, 0.46, 0.56],
    [4.939, 0.216, 0.621, 0.779],
    [0.514, 0.311, 0.517, 0.713],
    [1.054, 0.241, 0.388, 0.455],
    [1.655, 0.223, 0.413, 0.607],
  ]) {
    B(x - w / 2, y, 0.698, x + w / 2, y + 0.125, 0.693 + h, oak);
    B(x - w / 2 + 0.028, y - 0.018, 0.726, x + w / 2 - 0.028, y, 0.665 + h, paper);
    panel(x - w * 0.35, x + w * 0.35, y - 0.021, 0.809, 0.59 + h, new M(colours[Math.round(x * 7) % 7], -1.35));
    panel(x - w * 0.254, x + w * 0.244, y - 0.025, 0.857, 0.544 + h, honey);
  }
  for (let i = 0; i < 9; i++) {
    const x = 0.389 + (i % 4) * 0.167,
      y = 1.022 + i * 0.206,
      h = 0.877 + (i % 3) * 0.101;
    line(x, y, 0.691, x, y, h, 0.079, trim, 8, 0.149);
    line(x, y, h, x, y, h + 0.055, 0.119, brass, 8, 0.048);
  }
  B(3.083, 2.114, 0.285, 5.344, 2.928, 1.181, oak);
  B(3.037, 2.073, 1.174, 5.397, 2.977, 1.244, trim);
  for (let i = 0; i < 5; i++) {
    const x = 3.401 + i * 0.459,
      h = 1.279 + (i % 3) * 0.166;
    B(x - 0.183, 2.179, 1.243, x + 0.183, 2.681, h, new M(colours[(i + 1) % 7], -0.99));
  }
  for (const [x, y] of [
    [1.525, 0.515],
    [4.676, 0.562],
    [0.626, 2.323],
    [3.833, 3.548],
  ]) {
    line(x, y, 3.286, x, y, 3.323, 0.12, lightbulb, 12);
    emitter(new V(x, y, 2.991), 3.55, 5.82, 0xffc368);
  }
}

function fanlight() {
  // Door frame set back behind the two chamfered display bays.
  const x = 2.945;
  B(2.075, 0.21, 0.061, 3.812, 0.908, 0.252, stone);
  B(2.09, 0.259, 0.251, 3.797, 0.425, 2.417, lacquer);
  for (const s of [-1, 1]) {
    const u = x + s * 0.543;
    panel(u - 0.112, u + 0.112, 0.253, 0.324, 2.334, new M(0xddd198, -6));
    B(u - 0.107, 0.264, 0.34, u + 0.106, 0.362, 2.334, honey);
    for (const y of [0.694, 1.416, 2.025]) B(u - 0.116, 0.227, y, u + 0.116, 0.269, y + 0.051, coal);
    B(x + s * 0.788, 0.22, 0.271, x + s * 0.874, 0.442, 3.337, lacquer);
    for (const z of [0.434, 1.024, 1.664]) {
      const c = x + s * 0.217;
      B(c - 0.178, 0.232, z, c + 0.179, 0.261, z + 0.451, coal);
      B(c - 0.144, 0.203, z + 0.027, c + 0.144, 0.243, z + 0.423, lacquer);
    }
  }
  B(x - 0.343, 0.179, 1.473, x - 0.101, 0.209, 1.831, ivory);
  for (const z of [0.97, 1.15]) line(x - 0.384, 0.173, z, x - 0.384, 0.229, z, 0.038, brass, 7);
  line(x - 0.384, 0.164, 0.934, x - 0.384, 0.164, 1.183, 0.021, brass);
  B(2.098, 0.23, 2.377, 3.783, 0.38, 2.466, coal);
  arch(x, 0.225, 2.464, 0.735, 0.741, 0.139, 0.145, lacquer, false, 18, coal);
  for (let i = 0; i < 18; i++) {
    const t = (i * Math.PI) / 18;
    const a = new V(x + 0.74 * Math.cos(t), 0.253, 2.464 + 0.743 * Math.sin(t));
    const b = new V(x + 0.74 * Math.cos(t + Math.PI / 18), 0.253, 2.464 + 0.743 * Math.sin(t + Math.PI / 18));
    const c = new V(x, 0.253, 2.464);
    quad(c, a, b, b, new M(0xffdf87, -6));
    if (i % 4 === 1) line(c.x, 0.222, c.z, a.x, 0.222, a.z, 0.014, lacquer, 5);
  }
  B(2.07, 0.55, 2.397, 3.835, 0.621, 3.344, honey);
  skin(2.089, 3.812, 2.463, 3.344, lacquer, [opening(x, 1.472, 2.463, 2.464, 1, { rise: 0.741 })], 0.241);
  B(-0.126, -0.319, 3.314, 5.984, 0.513, 3.797, lacquer);
  B(-0.206, -0.379, 3.748, 6.062, 0.583, 3.866, coal);
  B(-0.181, -0.364, 3.309, 6.012, 0.528, 3.383, coal);
  B(-0.126, 0.499, 3.314, 0.235, 3.79, 3.797, lacquer);
  B(-0.206, 0.563, 3.748, 0.267, 3.854, 3.866, coal);
  B(5.722, 0.482, 3.314, 5.993, 1.406, 3.801, lacquer);
  inscription('CHELSEA SHOP', 1.765, -0.338, 3.482, 2.356, 0.166, brass);
}

function pots() {
  for (const x of [1.871, 4.052]) {
    line(x, -0.637, 0.174, x, -0.637, 0.574, 0.181, coal, 10, 0.257);
    line(x, -0.637, 0.573, x, -0.637, 0.613, 0.261, lacquer, 10);
    for (let j = 0; j < 15; j++) {
      const v = j * 2.4,
        dx = Math.sin(v),
        dy = Math.cos(v),
        w = 0.205 + (j % 4) * 0.059;
      const a = new V(x, -0.637, 0.587);
      const b = new V(x + dx * w * 0.528, -0.637 + dy * w * 0.528, 0.838 + (j % 3) * 0.066);
      const c = new V(x + dx * w, -0.637 + dy * w, 0.742 + (j % 5) * 0.044);
      const r = new V(-dy * 0.072, dx * 0.072);
      quad(a, b.sub(r), c, b.add(r), j % 2 ? new M(0x77844c, -0.658) : new M(0x777336, -0.73));
    }
  }
}

function upperStore(w, centres) {
  const windows = [];
  for (let [i, x] of centres.entries()) {
    for (const [low, h] of [
      [3.992, 6.216],
      [7.049, 9.096],
    ]) {
      windows.push(
        opening(x, 0.91, low, h, 1, {
          frame: lacquer,
          depth: 0.129,
          bar: 0.09,
          sill: sill,
          split: 0.592,
          room: 1.239,
        }),
      );
      for (const s of [-1, 1]) B(x + s * 0.467, -0.026, low, x + s * 0.528, 0.12, h, lacquer);
      B(x - 0.631, -0.059, low - 0.11, x + 0.631, 0.068, low, lead);
      if (low < 5) B(x - 0.83, -0.062, h + 0.351, x + 0.83, 0.055, h + 0.432, white);
    }
  }
  wall(0, w, 0, 3.539, 9.838, white, windows, 386);
  B(-0.153, -0.186, 9.689, w + 0.153, 0.241, 9.897, lacquer);
  B(-0.31, -0.328, 9.863, w + 0.31, 0.274, 10.005, coal);
  const n = Math.round(w / 2.51);
  for (let j = 0; j < n; j++) {
    const x = 0.54 + (j * (w - 1.08)) / Math.max(1, n - 1);
    for (let s of [-1, 1]) {
      const u = x + s * 0.141;
      B(u - 0.05, -0.095, 9.389, u + 0.05, 0.034, 9.736, lacquer);
      B(u - 0.055, -0.199, 9.581, u + 0.055, -0.08, 9.716, coal);
    }
  }
}

export function sussexChelsea() {
  group('386 Huron Street / Chelsea Shop corner display and adjoining red house');
  // Shop proper, three storeys in the footage. The massing record averages
  // the shop, lower yard extension and house into a single 8.02 m prism.
  turn(306.27, 397.022, 1, () => {
    const profile = [
      [0, 3.672],
      [0, 0.448],
      [0.575, -0.213],
      [1.644, -0.213],
      [2.132, 0.255],
    ];
    const other = [
      [3.758, 0.255],
      [4.202, -0.21],
      [5.438, -0.21],
      [5.87, 0.406],
      [5.87, 1.241],
    ];
    for (let i = 0; i < 4; i++) {
      storefront(profile[i], profile[i + 1], [6, 2, 2, 1][i]);
      storefront(other[i], other[i + 1], [1, 2, 1, 1][i]);
    }
    shopRooms();
    fanlight();
    pots();
    upperStore(5.87, [1.746, 4.193]);
    B(0, 3.64, -0.167, 0.157, 9.187, 3.625, white);
    B(5.763, 1.209, -0.174, 5.865, 9.182, 3.634, white);
    B(0.003, 9.025, -0.122, 5.86, 9.187, 9.83, white);
    B(-0.16, -0.208, 9.842, 6.028, 9.277, 9.986, lead);
    roof(0.021, 5.849, 0.011, 9.183, 9.986, 10.413, white, 2.628, pitch);
    chimney(5.27, 6.817, 9.1, 10.974, peach);
    B(-0.41, -3.056, 0.071, 8.523, 0.571, 0.176, new M(0xbaa797, 0.0213));
    B(-3.42, -2.871, 0.078, -0.402, 6.923, 0.178, concrete);
  });
  for (const y of [398.893, 401.074]) block(306.71, y - 0.19, 307.03, y + 0.19);
  turn(297.083, 397.023, 0, () => upperStore(9.187, [1.437, 4.678, 7.681]));
  turn(306.27, 402.893, 2, () => upperStore(9.187, [3.478, 7.351]));
  turn(297.066, 397.108, 1, () => backWing(0, 5.747, 0, 9.672, 5.986, white, 386, coal, true));
  wall(
    287.401,
    297.088,
    397.1,
    -0.109,
    5.912,
    white,
    [
      opening(289.199, 1.42, 1.047, 2.599, 2, { frame: coal }),
      opening(289.218, 1.019, 3.632, 5.254, 1, { frame: coal }),
      opening(293.211, 1.021, 3.632, 5.254, 1, { frame: coal }),
    ],
    39,
  );
  B(291.586, 402.633, 0.061, 297.064, 407.165, 4.363, peach);
  B(291.523, 402.768, 4.364, 297.187, 407.21, 4.495, lead);
  backWing(297.971, 302.421, 402.794, 405.097, 3.48, white, 382, lead);

  // The neighbouring stoop is under a three-sided glazed enclosure.
  turn(303.22, 406.707, 1, () => {
    wall(0, 3.432, 0, -0.164, 7.09, clay, [
      door(1.323, 1.108, 1.262, lacquer, { rise: 0.342 }),
      opening(2.682, 0.612, 1.771, 3.127, 1, { frame: lead }),
    ]);
    wall(3.432, 6.781, -1.347, -0.115, 7.291, chestnut, [
      opening(5.065, 1.514, 1.805, 3.592, 2, { frame: lead, head: trim }),
      opening(5.071, 1.412, 4.754, 6.524, 2, { rise: 0.183, head: trim }),
    ]);
    B(3.431, -1.342, 0.105, 3.565, 0.08, 7.223, chestnut);
    B(0, -1.721, 3.992, 3.51, 0.266, 4.178, lacquer);
    for (const x of [0.189, 2.533, 3.267]) {
      B(x - 0.198, -1.682, 0.109, x + 0.198, -1.256, 2.116, clay);
      B(x - 0.232, -1.718, 2.019, x + 0.232, -1.214, 2.172, trim);
      for (const s of [-1, 1]) line(x + s * 0.095, -1.495, 2.161, x + s * 0.095, -1.495, 4.02, 0.061, ivory, 8);
    }
    porchLight(0.422, -1.746, 2.57);
    porchLight(2.536, -1.768, 2.504);
    const patina = new M(0x637673, 0.296);
    wall(0, 3.425, -1.525, 4.158, 7.106, patina, [
      opening(1.708, 2.837, 4.628, 6.828, 3, { split: 0.739, frame: lead }),
    ]);
    turn(0.011, 0.01, 3, () =>
      wall(0, 1.534, 0, 4.155, 7.104, patina, [opening(0.736, 1.122, 4.637, 6.817, 1, { frame: lead })]),
    );
    B(-0.144, -1.734, 7.043, 3.642, 0.328, 7.212, lead);
    for (let i = 0; i < 12; i++) B(i * 0.276, -1.594, 4.189, i * 0.276 + 0.041, -1.492, 4.557, patina);
    gable(5.088, -1.357, 7.146, 1.711, 2.316, 4.763, chestnut, ivory, 1);
    roof(0, 6.781, -1.346, 11.51, 7.167, 9.678, chestnut, 1.601);
    B(0.017, -0.059, 0.025, 0.153, 11.562, 7.146, chestnut);
    B(6.644, -1.345, 0.035, 6.781, 11.561, 7.237, chestnut);
    B(0, 11.443, 0.093, 6.774, 11.561, 7.217, chestnut);
    backWing(0.356, 5.662, 11.5, 20.579, 5.951, chestnut, 388);
    chimney(6.204, 4.755, 7.216, 9.936, clay);
    border(2.628, -5.321, 4.029, 3.537, 388);
  });
  stairs('arch', coal, concrete, 2.157);
}

const pitch = new M(0x37363b, 0.19);
export function sussexWest() {
  group('Sussex Avenue / detached gable west of the Chelsea Shop');
  // The outlying L-shaped footprint is measured. Joinery, colour and
  // porch depth are an interpretation, the footage sees it through trees.
  orielWest();
  wall(275.351, 277.939, 398.473, -0.168, 7.384, chestnut, [
    door(276.34, 1.078, 1.121, leaf, { rise: 0.153 }),
    opening(276.52, 1.137, 4.924, 6.694, 1, { rise: 0.164 }),
  ]);
  gable(273.289, 396.866, 7.281, 2.13, 2.851, 5.549, chestnut, ivory, 1);
  roof(271.154, 277.949, 398.468, 406.738, 7.285, 10.057, chestnut, 1.84);
  B(275.276, 397.102, 3.819, 278.014, 398.555, 3.997, ivory);
  B(275.229, 397.046, 3.997, 278.031, 398.565, 4.063, slate);
  for (const x of [275.442, 277.515]) line(x, 397.203, 0.148, x, 397.203, 3.853, 0.084, ivory, 8);
  porchLight(276.342, 397.773, 3.781, 2.81);
  stairs('west', ivory, stone, 2.753);
  border(271.189, 394.93, 3.923, 1.686, 27);
  turn(271.154, 406.731, 3, () => {
    wall(0, 8.25, 0, -0.118, 7.28, chestnut, [
      opening(2.552, 1.078, 1.476, 3.315),
      opening(6.244, 0.833, 5.071, 6.571),
    ]);
    downpipe(0.14, 0, 7.186);
  });
  turn(277.939, 398.474, 1, () => {
    wall(0, 8.257, 0, -0.133, 7.276, chestnut, [
      opening(1.077, 0.782, 1.83, 3.547),
      opening(2.539, 0.926, 4.842, 6.61),
    ]);
    backWing(2.454, 8.257, 0.014, 3.216, 5.727, peach, 287);
  });
  turn(277.939, 406.733, 2, () =>
    wall(0, 6.784, 0, -0.132, 7.276, peach, [
      door(1.277, 0.234, 1.114, lead),
      opening(4.31, 1.893, 1.045, 2.85, 2),
      opening(2.515, 1.307, 4.851, 6.554),
    ]),
  );
  chimney(272.743, 402.624, 8.128, 10.544, peach);
}

function orielWest() {
  wall(271.15, 275.351, 396.892, -0.183, 7.337, chestnut, [
    opening(273.277, 2.27, 1.676, 3.643, 3, { rise: 0.201, head: peach }),
    opening(272.572, 0.993, 4.817, 6.674),
    opening(273.903, 0.993, 4.817, 6.674),
  ]);
  plinth(271.15, 275.351, 396.891, 1.06);
  for (const x of [271.15, 275.259]) B(x, 396.89, 0.027, x + 0.09, 398.503, 7.302, chestnut);
  B(271.03, 396.754, 7.172, 275.531, 398.614, 7.358, lead);
}
