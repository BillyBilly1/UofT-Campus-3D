// Huron between Sigma Chi and Glen Morris. The painted Victorian, modern
// infill, mansard nursery and the north verandas have different sections.
import { M, group } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { B, face, quad } from '../../core/geometry.js';
import { panel } from '../circle-west-masonry.js';
import {
  iron,
  zinc,
  ivory,
  sill,
  slate,
  claret,
  concrete,
  stone,
  teak,
  soot,
  brass,
  east,
  west,
  south,
  north,
  wall,
  cut,
  entry,
  sign,
  downlight,
  edge,
  intake,
  guard,
  flue,
  bed,
  coping,
} from './huron-detail.js';
import { landing, rake, pier, spindle, rails, oriel, hood, gable, dormer } from './huron-joinery.js';

const limewash = new M(0xe0dbca, 0.0215),
  tan = new M(0xac8267, 0.0215),
  red = new M(0x76372a, 0.0215);
const pitch = new M(0x363739, 0.0218),
  cream = new M(0xd2c6b1, 0.0218),
  paint = new M(0xa8aba1, 0.0218);
const charcoal = new M(0x353732, 0.271),
  cypress = new M(0x58635d, 0.0218);
const plank = new M(0x795646, 0.0218),
  pine = new M(0x603524, 0.0218);

function gutter(u, z, end = 0.384, hue = zinc) {
  edge(u, -0.109, z, u, -0.109, end, 0.05, hue, 8);
  edge(u, -0.109, end, u, -0.344, end - 0.11, 0.049, hue);
  for (let t = end + 0.27; t < z; t += 2.26) B(u - 0.073, -0.169, t, u + 0.073, 0.032, t + 0.04, hue);
}

function bin(x, y, colour) {
  B(x - 0.308, y - 0.302, 0.244, x + 0.318, y + 0.308, 1.114, colour);
  B(x - 0.339, y - 0.335, 1.104, x + 0.394, y + 0.331, 1.192, colour);
  B(x - 0.349, y - 0.153, 1.184, x - 0.218, y + 0.162, 1.233, colour);
  for (const s of [-1, 1]) edge(x - 0.258, y + 0.245 * s, 0.277, x - 0.258, y + 0.352 * s, 0.277, 0.131, iron, 10);
  east(x + 0.323, () => {
    panel(y - 0.091, y + 0.09, -0.003, 0.713, 0.884, cream);
    for (const z of [0.745, 0.804, 0.837]) panel(y - 0.064, y + 0.06, -0.008, z, z + 0.011, iron);
  });
}

function chalkVeranda() {
  const z = landing(0, paint, cream, limewash);
  east(305.55, () => {
    wall(
      261.566,
      268.39,
      -0.059,
      6.973,
      tan,
      [
        cut(263.14, 1.253, z + 0.606, 3.334, { trim: ivory, split: 2.364, rise: 0.083, arch: limewash }),
        cut(265.046, 1.253, z + 0.606, 3.334, { trim: ivory, split: 2.364, rise: 0.083, arch: limewash }),
        entry(267.025, 1.289, z, 3.379, { wood: true, trim: ivory, count: 2, rise: 0.122, split: 2.904 }),
        ...[263.118, 265.038, 266.977].map((x) =>
          cut(x, 1.137, 4.613, 6.226, { trim: ivory, split: 5.406, head: limewash }),
        ),
      ],
      354,
    );
    B(266.01, -0.164, 1.653, 266.271, -0.034, 1.935, iron);
    edge(266.044, -0.12, 2.447, 266.129, -0.298, 2.447, 0.062, brass);
    gutter(261.643, 6.978, 0.385, slate);
    B(261.473, -0.166, 6.639, 268.397, 0.043, 6.791, ivory);
    for (let u = 261.796; u < 268.38; u += 0.383) B(u, -0.183, 6.492, u + 0.113, 0.026, 6.665, ivory);
  });
  east(307.484, () => {
    for (const u of [262.007, 265.883, 268.049]) {
      pier(u, 1.928, limewash, 0.456, true);
      spindle(u, 1.928, 3.839, 0.139);
    }
    rails(262.252, 265.661, -0.041, z, 0.846, ivory, 0.183, true);
  });
  north(268.181, () => rails(-307.291, -305.53, 0, z, 0.836, ivory, 0.176));
  south(261.875, () => rails(305.528, 307.29, 0, z, 0.834, ivory, 0.174, true));
  for (let y = 261.813; y < 265.824; y += 0.163) B(307.716, y, 0.17, 307.781, y + 0.148, z - 0.17, cream);
  hood(307.999, 261.561, 268.392, 305.548, 3.92, 0.531, cream, plank, pitch);
  downlight(306.559, 266.987, 4.214, 3.81, 7);
  south(261.561, () => {
    wall(
      297.078,
      305.55,
      -0.054,
      6.981,
      tan,
      [
        cut(298.585, 1.098, 0.882, 2.792),
        cut(299.824, 0.872, 4.514, 6.165),
        cut(302.741, 1.534, 4.513, 6.167, { count: 2 }),
      ],
      3541,
    );
    intake(301.897, -0.011, 0.436, 1.26, 0.504);
    gutter(297.369, 6.562);
  });
  north(268.39, () => wall(-305.55, -297.071, -0.044, 6.981, limewash));
  west(297.071, () => wall(-268.39, -261.558, -0.047, 6.981, tan, [cut(-262.413, 1.106, 4.697, 6.209)]));
  gable(297.069, 305.55, 261.569, 268.39, 6.97, 10.377, limewash, cream, pitch, 301.337);
  dormer(305.331, 264.78, 2.537, 7.831, 9.312, 2.302, ivory, paint, true);
  flue(300.674, 262.08, 8.679, 10.99, claret);
  // Rear service rooms step in by 1.74 m on the south side.
  south(263.304, () =>
    wall(
      287.743,
      297.109,
      -0.034,
      4.956,
      tan,
      [
        cut(289.781, 1.582, 1.071, 2.531, { count: 2 }),
        cut(294.574, 1.301, 1.218, 2.523, { trim: paint }),
        cut(292.177, 2.261, 3.522, 4.514, { count: 2, trim: paint }),
      ],
      3542,
    ),
  );
  west(287.742, () =>
    wall(
      -268.371,
      -263.304,
      -0.043,
      4.951,
      tan,
      [
        entry(-264.593, 1.093, 0.183, 2.411, { wood: true, trim: cypress }),
        cut(-266.775, 1.386, 0.976, 2.509, { count: 2 }),
        cut(-265.566, 1.842, 3.337, 4.638, { count: 2 }),
      ],
      3543,
    ),
  );
  north(268.371, () => wall(-297.109, -287.742, -0.036, 4.951, limewash));
  gable(287.746, 297.089, 263.306, 268.366, 4.954, 6.457, tan, paint);
  bin(307.53, 260.803, iron);
  bin(306.503, 260.812, new M(0x34533d, 0.215));
}

function darkInfill() {
  const char = new M(0x283130, 0.216),
    olive = new M(0x343d39, 0.244);
  const ash = new M(0xccc9c3, 0.0214),
    trim = new M(0x1e2024, 0.259);
  const sea = new M(0x405e56, 0.0218);
  // The newer front sits on the old semi-detached footprint. Continuous
  // standing seams frame a low door and two three-light picture windows.
  east(306.064, () => {
    const light = { trim, count: 3, split: 0, depth: 0.132, bar: 0.071, room: 2.247 };
    wall(
      268.664,
      276.716,
      -0.048,
      6.727,
      char,
      [
        cut(271.361, 3.707, 0.344, 2.914, { ...light, split: 0.822 }),
        entry(275.22, 1.081, 0.206, 2.794, { trim, wood: true, split: 2.376 }),
        cut(271.361, 3.709, 3.865, 5.953, light),
        cut(275.258, 0.978, 4.112, 5.965, { trim, split: 0 }),
      ],
      356,
    );
    B(274.819, 0.044, 1.247, 275.631, 0.086, 2.365, ivory);
    sign('356', 275.23, 0.032, 2.048, 0.61, 0.229, iron);
    B(273.652, -0.139, 1.274, 274.135, 0.014, 1.587, iron);
    for (const u of [268.739, 269.284, 273.41, 273.974, 274.516, 275.885, 276.58])
      B(u, -0.073, 0.247, u + 0.042, 0.021, 6.786, olive);
    for (let x = 269.805; x < 273.269; x += 0.585) {
      B(x, -0.073, 2.934, x + 0.042, 0.021, 3.843, olive);
      B(x, -0.073, 5.963, x + 0.042, 0.021, 6.789, olive);
    }
    for (const z of [3.061, 3.749, 6.094]) B(268.708, -0.051, z, 276.662, 0.034, z + 0.034, trim);
    for (const u of [273.59, 276.37]) {
      B(u - 0.07, -0.12, 2.421, u + 0.071, -0.008, 2.762, trim);
      downlight(u, -0.184, 2.438, 2.8, 2);
    }
  });
  north(276.722, () => wall(-306.071, -295.795, -0.052, 6.742, ash));
  south(268.661, () => wall(295.792, 306.066, -0.026, 6.742, olive));
  west(295.792, () =>
    wall(-276.723, -268.661, -0.064, 6.75, sea, [cut(-271.471, 3.51, 5.419, 6.458, { trim, count: 3 })]),
  );
  coping(295.801, 268.665, 306.069, 276.719, 6.75, char, 0.077);
  // The green rear roof and its skylight are visible looking northwest
  // across Huron. No openings on the flat pale north return at the street.
  north(275.831, () =>
    wall(
      -295.814,
      -288.851,
      -0.06,
      4.157,
      sea,
      [cut(-293.588, 1.657, 1.337, 2.77, { trim, count: 2 }), cut(-290.416, 0.815, 1.519, 2.65, { trim })],
      3561,
    ),
  );
  west(288.851, () =>
    wall(
      -275.836,
      -268.637,
      -0.041,
      4.162,
      sea,
      [entry(-274.251, 1.114, 0.176, 2.539, { trim: char }), cut(-272.778, 0.86, 0.927, 2.428, { trim })],
      3562,
    ),
  );
  south(268.637, () => wall(288.851, 295.806, -0.037, 4.153, sea));
  gable(288.853, 295.815, 268.637, 275.836, 4.155, 5.934, sea, trim, slate, 292.983);
  const start = new V(289.787, 273.076, 4.623),
    u = new V(1.473, 0, 0.634),
    v = new V(0, 1.387);
  face(start, u, v, zinc);
  face(start.add(new V(0.092, 0.097, 0.064)), u.scale(0.865), v.scale(0.851), new M(0x6f888f, 0.45));
  B(286.041, 268.63, -0.03, 288.85, 272.161, 2.849, sea);
  B(285.938, 268.558, 2.795, 288.864, 272.244, 2.94, zinc);
  west(286.039, () => intake(-270.18, -0.019, 0.734, 1.547, 0.589));
  B(306.012, 268.59, 0.11, 308.798, 274.207, 0.181, ash);
  for (let x = 306.149; x < 308.68; x += 0.671) B(x, 268.61, 0.177, x + 0.011, 274.2, 0.187, sill);
  for (let y = 269.23; y < 274.16; y += 0.718) B(306.047, y, 0.179, 308.807, y + 0.009, 0.191, sill);
  B(306.064, 274.231, 0.121, 308.777, 276.727, 0.176, new M(0x966454, 0.0215));
  B(306.077, 274.39, 0.161, 306.281, 276.136, 0.239, sill);
  east(308.461, () => guard(268.91, 273.92, 0, 0.18, 1.026, trim, 0.202));
  north(273.927, () => guard(-308.47, -306.064, 0, 0.18, 1.026, trim, 0.221));
  north(276.793, () => {
    B(-306.081, -0.09, 0.17, -296.607, 0.037, 1.924, plank);
    for (let a = -306.05; a < -296.61; a += 0.152) B(a, -0.119, 0.189, a + 0.137, -0.062, 1.938, teak);
  });
  bin(305.586, 277.292, iron);
}

export function gardenPair() {
  group('Huron south of Glen Morris / painted brick porch and 356 metal infill');
  chalkVeranda();
  darkInfill();
}

function mansard() {
  // Cut the steep slate pitch around the two dormers so the slope never
  // obscures the recessed upper lights.
  const lo = 7.072,
    hi = 9.795;
  const front = 304.648,
    back = 293.235;
  const a = 330.827,
    b = 338.623;
  const inset = 1.076;
  const top = front - inset;
  const cheeks = [
    [332.48, 1.586],
    [336.351, 1.496],
  ];
  const e = (y, z) => new V(front - (inset * (z - lo)) / (hi - lo), y, z);
  const band = (u, v, start) => quad(e(u, start), e(v, start), e(v, hi), e(u, hi), pitch);
  let cur = a;
  for (const [u, w] of cheeks) {
    band(cur, u - w / 2, lo);
    band(u - w / 2, u + w / 2, 9.261);
    const l = 7.663;
    const x = front - (inset * (l - lo)) / (hi - lo);
    quad(e(u - w / 2, lo), e(u + w / 2, lo), e(u + w / 2, l), e(u - w / 2, l), pitch);
    dormer(x, u, w, l, 9.259, 0.717, cream, paint);
    cur = u + w / 2;
  }
  band(cur, b, lo);
  for (const y of [a, b]) {
    const bottom = new V(back, y, lo),
      crown = new V(back + inset, y, hi);
    if (y === a) quad(bottom, e(y, lo), e(y, hi), crown, pitch);
    else quad(crown, e(y, hi), e(y, lo), bottom, pitch);
    B(back - 0.027, y - 0.047, lo - 0.211, front + 0.064, y + 0.044, lo + 0.019, cream);
  }
  face(new V(back, a, lo), new V(inset, 0, hi - lo), new V(0, b - a), slate);
  B(back + inset - 0.064, a - 0.067, hi - 0.109, top + 0.081, b + 0.069, hi + 0.068, slate);
  for (const x of [back, front]) B(x - 0.061, a - 0.053, lo - 0.174, x + 0.044, b + 0.026, lo + 0.058, zinc);
  east(304.458, () => {
    B(330.734, -0.176, 6.766, 338.689, 0.207, 6.961, cream);
    for (let u = 331.019; u < 338.676; u += 0.374) B(u, -0.156, 6.591, u + 0.134, 0.13, 6.809, cream);
  });
  flue(295.593, 337.735, 8.379, 10.677, red);
  B(299.29, 332.644, 9.815, 300.482, 333.823, 10.021, zinc);
}

function nurseryWing() {
  const white = { trim: charcoal, head: stone };
  south(329.952, () =>
    wall(
      284.884,
      294.786,
      -0.051,
      5.659,
      limewash,
      [
        cut(287.015, 1.562, 0.943, 2.51, { ...white, count: 2 }),
        cut(291.025, 2.605, 0.957, 2.568, { ...white, count: 3 }),
        cut(287.044, 1.529, 3.441, 4.922, { ...white, count: 2 }),
        cut(290.369, 1.529, 3.441, 4.922, { ...white, count: 2 }),
        cut(292.975, 1.136, 3.441, 4.922, white),
      ],
      3701,
    ),
  );
  west(284.884, () => {
    wall(
      -335.562,
      -329.954,
      -0.063,
      5.664,
      limewash,
      [
        entry(-331.456, 1.075, 0.18, 2.418, { trim: red }),
        cut(-333.882, 1.733, 0.944, 2.477, { trim: charcoal, count: 2 }),
        cut(-332.374, 2.561, 3.798, 5.039, { trim: charcoal, count: 3 }),
      ],
      3702,
    );
    gutter(-335.355, 5.637);
    B(-332.172, -0.997, 2.497, -330.737, 0.089, 2.686, zinc);
  });
  north(335.562, () =>
    wall(
      -293.52,
      -284.884,
      -0.051,
      5.665,
      limewash,
      [cut(-290.539, 1.916, 1.282, 2.553, { count: 2 }), cut(-287.773, 1.422, 3.656, 4.868)],
      3703,
    ),
  );
  east(294.786, () => wall(329.952, 330.954, -0.067, 5.659, limewash));
  east(0, () => gable(329.954, 335.552, -294.793, -284.875, 5.66, 7.272, limewash, cream, slate));
  B(291.623, 335.562, 0.134, 293.523, 336.166, 5.41, limewash);
  B(291.524, 335.435, 5.364, 293.574, 336.229, 5.604, sill);
}

export function dayCare() {
  group('370 Huron / Campus Co-op Day Care, south stair, bay and slate mansard');
  const z = landing(1, plank, pine, teak);
  rake(1, pine);
  south(329.038, () => guard(302.195, 304.712, 0, z, 0.962, teak, 0.146));
  west(302.229, () => guard(-330.893, -329.049, 0, z, 0.973, teak));
  south(330.951, () => {
    const enamel = new M(0xaf2e21, 0.214);
    wall(
      293.504,
      304.368,
      -0.049,
      7.091,
      limewash,
      [
        entry(303.242, 1.216, z, 3.858, { trim: enamel, split: 3.267, wood: true, room: 0.792 }),
        cut(300.123, 1.142, 1.379, 3.221, { trim: charcoal, rise: 0.117, arch: sill }),
        cut(296.893, 1.184, 1.448, 3.31, { trim: charcoal, rise: 0.136, arch: sill }),
        cut(302.546, 1.026, 4.424, 6.251, { trim: charcoal, rise: 0.102, arch: sill, room: 1.065 }),
        cut(299.732, 1.026, 4.424, 6.251, { trim: charcoal, rise: 0.102, arch: sill }),
      ],
      370,
    );
    B(302.21, -1.709, 3.994, 304.262, 0.034, 4.092, zinc);
    for (const a of [302.269, 304.194]) edge(a, -1.592, 4.04, a, -0.056, 4.883, 0.018, iron);
    downlight(303.251, -0.656, 3.986, 5.3, 13);
    B(302.73, 0.039, 2.605, 303.765, 0.11, 2.688, enamel);
    B(303.204, 0.041, 2.67, 303.288, 0.117, 3.231, enamel);
    sign('370', 301.991, -0.033, 2.908, 0.432, 0.177, charcoal);
    gutter(295.262, 6.887);
  });
  east(304.37, () => {
    const col = charcoal;
    wall(
      330.949,
      338.517,
      -0.043,
      7.091,
      limewash,
      [
        cut(332.483, 1.176, 1.177, 3.471, { trim: col, rise: 0.141, arch: sill, room: 1.062, split: 2.391 }),
        cut(332.483, 1.137, 4.443, 6.264, { trim: col, rise: 0.139, arch: sill }),
        cut(336.169, 3.775, 0.162, 6.868, { empty: true }),
      ],
      3704,
    );
    B(330.943, -0.07, 0.069, 334.276, 0.107, 0.667, stone);
    B(330.889, -0.108, 0.616, 334.336, 0.058, 0.716, sill);
    // Paper shapes in the street-facing nursery window.
    const paper = [0xd6714b, 0xb7963a, 0x7f9544, 0x7ba8c7];
    for (const [i, x] of [332.061, 332.275, 332.469, 332.671, 332.908].entries()) {
      const h = i % 2 ? 3.204 : 3.065;
      const ink = new M(paper[i % paper.length], 0.221);
      for (const a of [0, Math.PI / 3, (Math.PI * 2) / 3]) {
        const u = new V(Math.cos(a), 0, Math.sin(a)),
          v = new V(-u.z, 0, u.x);
        face(new V(x, 0.208, h).sub(u.scale(0.089)).sub(v.scale(0.017)), u.scale(0.178), v.scale(0.034), ink);
      }
    }
    oriel(
      336.169,
      0.818,
      3.775,
      1.421,
      0.17,
      6.851,
      [
        [1.318, 3.359],
        [4.419, 6.234],
      ],
      limewash,
      charcoal,
      370,
      { rise: 0.073, hood: pitch },
    );
    gutter(338.31, 6.945);
  });
  west(293.511, () =>
    wall(
      -338.517,
      -330.951,
      -0.06,
      7.088,
      limewash,
      [cut(-337.392, 1.173, 1.31, 3.137, { trim: charcoal }), cut(-337.396, 1.143, 4.426, 6.194, { trim: charcoal })],
      3705,
    ),
  );
  north(338.517, () => wall(-304.371, -293.511, -0.061, 7.086, limewash));
  B(293.173, 330.834, 6.896, 304.619, 338.618, 7.073, cream);
  mansard();
  nurseryWing();
  B(303.361, 328.882, 0.121, 308.788, 330.911, 0.186, concrete);
  bed(305.562, 331.072, 306.864, 333.888, 0.28, 0.461, 370);
  east(307.184, () => {
    B(330.892, -0.047, 0.177, 334.174, 0.041, 1.277, plank);
    for (let i = 0; i < 6; i++) panel(330.926, 334.168, -0.059, 0.189 + i * 0.177, 0.346 + i * 0.177, teak);
    B(330.834, -0.091, 1.224, 334.257, 0.081, 1.32, pine);
  });
  north(334.127, () => guard(-307.247, -305.223, 0, 0.176, 1.057, teak));
  bed(307.294, 331.017, 308.452, 334.133, 0.208, 0.769, 371);
}

function brownPorch() {
  const z = landing(2, plank, pine, soot);
  rake(2, teak, 0.91);
  east(305.57, () => {
    wall(
      338.776,
      346.133,
      -0.058,
      7.136,
      tan,
      [
        cut(339.311, 0.671, 2.671, 3.366, { room: 0.849, split: 0 }),
        entry(340.752, 1.139, z, 3.487, { wood: true, trim: pine }),
        cut(342.462, 1.352, z + 0.562, 3.441, { trim: cream, rise: 0.066, arch: stone }),
        cut(344.107, 1.229, z + 0.562, 3.441, { trim: cream, rise: 0.066, arch: stone }),
        cut(345.487, 0.857, 1.227, 3.177, { trim: cream }),
        cut(340.738, 1.295, 4.742, 6.412, { trim: paint, head: sill }),
        cut(343.567, 2.368, 4.632, 6.512, { trim: paint, count: 2, head: sill }),
        cut(345.561, 0.826, 4.753, 6.381, { trim: paint }),
      ],
      372,
    );
    intake(345.52, -0.045, 0.442, 0.697, 0.446);
    B(339.687, -0.137, 2.322, 340.059, -0.032, 2.686, iron);
    B(338.716, -0.132, 6.839, 346.198, 0.055, 6.996, cream);
    gutter(344.883, 7.102);
  });
  east(306.901, () => {
    for (const u of [339.173, 344.479]) {
      pier(u, 1.887, red, 0.383);
      for (const t of [-0.118, 0.118]) {
        B(u + t - 0.074, -0.089, 1.866, u + t + 0.074, 0.088, 4.065, ivory);
        B(u + t - 0.093, -0.122, 3.874, u + t + 0.093, 0.132, 4.067, ivory);
      }
    }
    for (let i = 0; i < 3; i++) sign('372'[i], 339.058, -0.108, 2.684 - i * 0.204, 0.127, 0.152, iron);
    guard(340.943, 344.327, -0.048, z, 0.976, teak, 0.131);
    B(340.887, -0.201, 1.862, 344.419, 0.103, 1.982, pine);
  });
  south(339.009, () => guard(305.54, 306.932, 0, z, 0.978, teak));
  north(344.621, () => guard(-306.968, -305.534, 0, z, 0.978, teak));
  for (let j = 0; j < 5; j++) B(307.163, 341.007, 0.222 + j * 0.125, 307.191, 344.731, 0.29 + j * 0.125, pine);
  hood(307.486, 338.723, 344.928, 305.553, 4.124, 0.277, cream, cream, pitch);
  downlight(306.279, 340.679, 4.277, 5.1, 10);
  downlight(306.227, 343.153, 4.291, 3.4, 4);
  bed(307.289, 341.129, 308.36, 344.722, 0.243, 0.548, 372);
  bed(305.613, 344.911, 307.205, 346.176, 0.211, 0.526, 472);
  bin(307.795, 345.496, new M(0x3c5934, 0.213));
  south(338.777, () =>
    wall(292.568, 305.575, -0.062, 7.136, tan, [cut(297.701, 0.975, 4.489, 6.006, { trim: paint })], 3721),
  );
  north(346.134, () => wall(-305.576, -292.571, -0.061, 7.138, tan));
  west(292.574, () =>
    wall(
      -346.139,
      -338.784,
      -0.04,
      7.125,
      tan,
      [cut(-345.211, 1.013, 4.534, 6.332, { trim: cream }), cut(-339.363, 0.77, 1.271, 2.719)],
      3722,
    ),
  );
  gable(292.568, 305.57, 338.786, 346.123, 7.135, 9.93, tan, cream, pitch, 301.682);
  dormer(305.446, 342.453, 2.863, 7.926, 9.306, 2.381, cream, plank, true);
  flue(300.872, 345.332, 8.791, 10.472, red);
  south(339.96, () =>
    wall(
      286.247,
      292.58,
      -0.04,
      5.122,
      red,
      [cut(288.416, 1.486, 1.084, 2.386, { count: 2 }), cut(290.341, 1.137, 3.62, 4.64)],
      3723,
    ),
  );
  north(344.44, () =>
    wall(-292.594, -286.248, -0.052, 5.111, red, [cut(-290.43, 1.037, 1.376, 2.703, { trim: paint })], 3724),
  );
  west(286.246, () =>
    wall(
      -344.445,
      -339.964,
      -0.049,
      5.109,
      red,
      [
        entry(-342.99, 1.048, 0.177, 2.369, { wood: true, trim: teak }),
        cut(-341.357, 1.223, 0.94, 2.415),
        cut(-342.181, 1.989, 3.511, 4.674, { count: 2 }),
      ],
      3725,
    ),
  );
  coping(286.237, 339.963, 292.607, 344.438, 5.162, red, 0.167);
}

// The municipal polygon merges three frontages. The white and red bays
// flank two adjoining grey decks, with separate door and stair levels.
function twinPorches() {
  const z = landing(3, cypress, paint, soot);
  const q = landing(4, paint, sill, slate);
  const wood = new M(0x74372f, 0.0218);
  east(305.57, () => {
    wall(
      346.391,
      351.194,
      -0.056,
      7.373,
      limewash,
      [
        cut(347.625, 2.364, 0.163, 6.996, { empty: true }),
        entry(349.927, 1.229, z, 3.385, { trim: wood, wood: true, rise: 0.137, arch: limewash }),
        cut(349.974, 1.067, 4.657, 6.429, { trim: pitch, rise: 0.122, arch: sill }),
        cut(350.903, 0.369, 1.614, 3.083, { trim: pitch, room: 0.823 }),
      ],
      374,
    );
    oriel(
      347.625,
      0.868,
      2.364,
      0.978,
      0.167,
      6.971,
      [
        [1.229, 3.304],
        [4.644, 6.383],
      ],
      limewash,
      pitch,
      374,
      { rise: 0.104, hood: pitch },
    );
    B(346.335, -0.226, 6.926, 351.187, 0.077, 7.145, cream);
    for (let x = 346.59; x < 351.13; x += 0.365) B(x, -0.19, 6.799, x + 0.114, 0.034, 6.956, cream);
    wall(
      351.194,
      356.735,
      -0.048,
      7.372,
      red,
      [
        entry(352.356, 1.521, q, 3.184, { count: 2, trim: wood, wood: true, rise: 0.163, arch: sill }),
        cut(355.099, 3.067, 0.177, 6.999, { empty: true }),
        cut(352.369, 1.332, 4.496, 6.368, { trim: ivory, head: cream }),
      ],
      376,
    );
    oriel(
      355.099,
      1.197,
      3.067,
      1.352,
      0.18,
      6.976,
      [
        [1.077, 3.197],
        [4.499, 6.364],
      ],
      red,
      ivory,
      376,
      { rise: 0.094, shade: cream, hood: slate },
    );
    B(351.202, -0.19, 6.926, 356.77, 0.077, 7.145, sill);
    B(351.839, 0.066, 2.667, 352.835, 0.106, 3.184, new M(0xe8b56c, -1.32));
    sign('376', 352.337, 0.058, 2.813, 0.521, 0.142, iron);
    B(351.069, -0.169, 1.597, 351.354, -0.014, 1.914, iron);
    gutter(351.166, 6.985, 1.94, pitch);
  });
  east(307.727, () => {
    pier(351.118, 1.687, red, 0.47);
    spindle(351.01, 1.687, 3.585, 0.112);
    spindle(351.262, 1.687, 3.585, 0.108);
    B(348.591, -0.099, z, 348.741, 0.048, 1.476, cypress);
    B(348.555, -0.133, 1.442, 348.788, 0.076, 1.533, sill);
    edge(351.515, -0.109, 1.097, 351.515, -0.109, 3.647, 0.052, pitch);
    edge(351.515, -0.109, 1.098, 351.515, 0.178, 0.876, 0.052, pitch);
    edge(351.515, 0.178, 0.901, 351.515, 0.178, 0.239, 0.052, pitch);
  });
  north(351.139, () => rails(-307.564, -305.56, 0, z, 0.863, paint, 0.211));
  south(348.709, () => rails(305.57, 307.773, -0.007, z, 0.862, paint, 0.19));
  north(353.427, () => rails(-307.744, -305.607, 0, q, 0.867, cream, 0.187));
  hood(308.129, 348.448, 353.644, 305.553, 3.742, 0.596, pitch, cream, pitch);
  // Knee braces under the separate shallow door hoods.
  for (const [a, b] of [
    [349.117, 350.795],
    [351.47, 353.267],
  ]) {
    hood(306.709, a, b, 305.551, 3.532, 0.317, pitch, cream, slate);
    for (const u of [a + 0.055, b - 0.053]) edge(305.635, u, 2.726, 306.591, u, 3.519, 0.056, pitch, 5);
  }
  downlight(306.871, 349.919, 4.031, 3.1, 3);
  downlight(306.813, 352.212, 4.031, 3.2, 4);
  south(346.393, () => wall(292.581, 305.57, -0.037, 7.378, red));
  north(356.741, () => wall(-305.57, -295.853, -0.04, 7.373, red));
  north(355.628, () => wall(-295.863, -292.577, -0.041, 7.371, red));
  west(295.856, () => wall(-356.744, -355.623, -0.052, 7.375, red));
  west(292.585, () =>
    wall(
      -355.639,
      -346.39,
      -0.043,
      7.372,
      red,
      [cut(-352.521, 1.138, 5.787, 6.937, { trim: cream }), cut(-349.517, 1.516, 5.671, 6.915, { count: 2 })],
      3761,
    ),
  );
  // The back ridge stops short of the north boundary.
  gable(292.589, 305.568, 346.398, 355.638, 7.364, 10.271, red, cream, slate, 301.138);
  B(295.856, 355.609, 7.289, 305.573, 356.734, 7.514, slate);
  dormer(305.277, 347.982, 1.936, 8.126, 9.673, 2.478, cream, cypress);
  dormer(305.296, 354.131, 2.34, 8.127, 9.643, 2.527, ivory, plank, true);
  flue(299.964, 351.228, 8.813, 10.858, claret);
}

function brickPorch() {
  const z = landing(5, pine, plank, red);
  const clinker = new M(0x703a32, 0.0215);
  east(305.537, () => {
    wall(
      356.752,
      361.966,
      -0.052,
      6.941,
      clinker,
      [
        cut(357.627, 1.125, 0.968, 3.099, { trim: ivory, split: 1.984, rise: 0.067, arch: claret }),
        cut(358.987, 1.119, 0.968, 3.099, { trim: ivory, split: 1.984, rise: 0.067, arch: claret }),
        entry(360.888, 1.279, z, 3.001, { trim: pine, wood: true, split: 2.557 }),
        cut(358.116, 1.749, 4.363, 6.204, { trim: ivory, count: 2, head: sill }),
        cut(360.623, 1.188, 4.361, 6.203, { trim: ivory, head: sill }),
      ],
      378,
    );
    B(356.744, -0.199, 6.673, 361.98, 0.081, 6.937, cream);
    for (let x = 356.952; x < 361.899; x += 0.371) B(x, -0.178, 6.541, x + 0.131, 0.074, 6.707, cream);
    gutter(356.817, 6.754);
    B(359.821, -0.156, 1.53, 360.09, -0.037, 1.947, zinc);
  });
  east(307.978, () => {
    // The wide opening at the north end has one low step, a short brick
    // newel and square full-height end piers.
    for (const u of [357.059, 361.697]) B(u - 0.182, -0.196, 0.139, u + 0.182, 0.187, 3.586, clinker);
    B(359.817, -0.173, 0.147, 360.124, 0.172, 1.441, claret);
    B(359.789, -0.208, 1.389, 360.158, 0.207, 1.506, red);
    rails(357.232, 359.852, -0.077, z, 0.903, ivory, 0.234);
    B(357.192, -0.17, 0.257, 359.927, 0.125, 0.489, red);
  });
  south(357.03, () => rails(305.509, 307.846, 0, z, 0.912, ivory, 0.209));
  north(361.753, () => rails(-307.869, -305.543, 0, z, 0.899, ivory, 0.223));
  hood(308.377, 356.748, 362.049, 305.494, 3.687, 0.172, ivory, cream, slate);
  downlight(306.792, 360.809, 3.764, 4.18, 6);
  south(356.752, () => wall(295.854, 305.538, -0.058, 6.938, clinker));
  north(361.968, () => {
    wall(
      -305.537,
      -295.852,
      -0.054,
      6.935,
      clinker,
      [cut(-302.448, 1.086, 1.228, 2.874, { trim: cream }), cut(-298.739, 0.874, 4.414, 5.991, { trim: cream })],
      3781,
    );
    gutter(-304.587, 6.742);
  });
  west(295.853, () => wall(-361.971, -356.748, -0.056, 6.934, clinker));
  gable(295.858, 305.541, 356.753, 361.952, 6.935, 9.757, clinker, ivory, pitch, 301.925);
  dormer(305.244, 359.235, 2.054, 7.825, 9.133, 1.997, ivory, red, true);
  flue(300.25, 360.927, 8.084, 10.209, red);
}

function westAdditions() {
  south(346.577, () =>
    wall(
      286.527,
      292.585,
      -0.051,
      5.27,
      claret,
      [cut(289.646, 1.722, 1.48, 2.556, { count: 2 }), cut(290.766, 0.862, 3.877, 4.72)],
      3741,
    ),
  );
  north(355.628, () =>
    wall(
      -292.593,
      -286.527,
      -0.052,
      5.279,
      claret,
      [
        cut(-290.795, 1.299, 1.375, 2.881, { trim: paint }),
        cut(-288.368, 1.685, 3.788, 4.917, { count: 2, trim: paint }),
      ],
      3742,
    ),
  );
  west(286.526, () =>
    wall(
      -355.63,
      -346.578,
      -0.048,
      5.272,
      claret,
      [
        entry(-352.292, 1.173, 0.177, 2.486, { trim: cypress, wood: true }),
        cut(-354.459, 1.046, 3.577, 4.92, { trim: paint }),
        cut(-350.046, 1.871, 3.712, 4.919, { count: 2 }),
        cut(-347.537, 0.969, 3.771, 4.967),
      ],
      3743,
    ),
  );
  coping(286.522, 346.575, 292.609, 355.637, 5.284, claret, 0.117);
  B(284.638, 347.658, -0.03, 286.598, 351.404, 2.777, plank);
  west(284.628, () => {
    for (let j = 0; j < 14; j++) panel(-351.409, -347.66, -0.014, 0.22 + j * 0.18, 0.388 + j * 0.18, teak);
    intake(-349.146, -0.034, 1.201, 1.644, 0.542);
  });
  B(284.517, 347.529, 2.747, 286.588, 351.545, 2.91, zinc);
  B(284.843, 353.373, 0.112, 286.539, 355.402, 3.081, claret);
  B(284.736, 353.282, 3.063, 286.603, 355.48, 3.199, stone);
  B(285.124, 351.484, 0.11, 287.702, 353.308, 0.181, concrete);
  downlight(286.036, 352.293, 2.712, 3.57, 3);
  B(285.024, 351.399, 2.711, 286.575, 353.401, 2.864, zinc);
  south(357.594, () =>
    wall(
      286.518,
      295.866,
      -0.053,
      5.465,
      red,
      [cut(289.153, 1.177, 1.424, 2.834, { trim: cream }), cut(292.699, 1.082, 3.739, 4.988, { trim: cream })],
      3782,
    ),
  );
  north(361.965, () => wall(-295.879, -286.516, -0.049, 5.473, red));
  west(286.512, () =>
    wall(
      -361.965,
      -357.59,
      -0.054,
      5.459,
      red,
      [
        entry(-360.735, 1.064, 0.177, 2.462, { wood: true, trim: paint }),
        cut(-358.922, 1.146, 1.251, 2.686, { trim: paint }),
        cut(-359.89, 2.417, 3.737, 5.066, { trim: cream, count: 2 }),
      ],
      3783,
    ),
  );
  gable(286.512, 295.861, 357.599, 361.97, 5.46, 6.574, red, cream);
}

export function northPorches() {
  group('372 to 378 Huron / brown porch, paired bays and brick end porch');
  brownPorch();
  twinPorches();
  brickPorch();
  westAdditions();
}
