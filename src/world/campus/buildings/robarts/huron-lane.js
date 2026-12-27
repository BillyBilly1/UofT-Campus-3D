// Three thermally-treated ash houses. The front setback, south terrace
// and the recessed shared lane doors follow the built design (2021),
// which changed after the three schematic elevations were filed.
import { M, group, block } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { B, face } from '../../core/geometry.js';
import { panel } from '../circle-west-masonry.js';
import { Dice } from '../design.js';
import {
  iron,
  zinc,
  ivory,
  teak,
  stone,
  concrete,
  east,
  west,
  north,
  south,
  wall,
  cut,
  entry,
  edge,
  downlight,
  sign,
  intake,
  guard,
} from './huron-detail.js';

const ash = new M(0x896a53, 0.0218),
  jamb = new M(0x292a2e, 0.269);
const grey = new M(0x443f3c, 0.0218),
  board = new M(0x78604c, 0.0218);
const reveal = { trim: jamb, depth: 0.164, split: 0, sill: false, bar: 0.085 };

// A board stops at the edge of each opening. Stagger the vertical joints
// without using the scene random stream or wrapping boards over glass.
function planks(a, b, lo, hi, holes = [], seed = 366, shade = 0x746458, spacing = 0.167) {
  wall(a, b, lo, hi, ash, holes, seed);
  const d = new Dice(seed * 7727 + 99);
  for (let t = lo; t < hi - 0.021; t += spacing) {
    const z = Math.min(hi, t + spacing - 0.013);
    const split = [t, z];
    for (const f of holes) {
      if (f.z > t && f.z < z) split.push(f.z);
      if (f.low > t && f.low < z) split.push(f.low);
    }
    split.sort((u, v) => u - v);
    const colour = new M(d.tint(shade, 0.147), 0.0218);
    for (let k = 1; k < split.length; k++) {
      const l = split[k - 1],
        h = split[k];
      let from = a;
      const strip = (to) => {
        while (from < to - 0.01) {
          const end = Math.min(from + d.sample(3.726, 6.594), to);
          panel(from, end - 0.008, -0.012, l, h, colour);
          from = end;
        }
      };
      for (const f of holes.filter((f) => f.z > l && f.low < h).sort((u, v) => u.x - v.x)) {
        strip(f.x - f.r);
        from = f.x + f.r;
      }
      strip(b);
    }
  }
}

function solar(x, y, a, b, z, n, m) {
  const panel = new M(0x2f3b51, 0.423);
  const dx = (a - x) / n,
    dy = (b - y) / m;
  for (let i = 0; i < n; i++)
    for (let j = 0; j < m; j++) {
      const p = new V(x + dx * i, y + dy * j, z + 0.104),
        u = new V(dx - 0.029, 0),
        v = new V(0, dy - 0.041, 0.198);
      face(p, u, v, panel);
      face(p.add(v), u, new V(0, 0, -0.268), zinc);
      for (const t of [0.33, 0.66]) face(p.add(u.scale(t)).add(new V(0, 0, 0.008)), u.scale(0.008), v, zinc);
      for (const t of [0.25, 0.5, 0.75]) face(p.add(v.scale(t)).add(new V(0, 0, 0.009)), u, v.scale(0.005), zinc);
    }
}

function infill() {
  // Entrance is 1.6 m behind the second floor. The side fence is detached.
  east(303.24, () => {
    planks(
      316.77,
      322.89,
      -0.06,
      3.471,
      [
        entry(318.15, 1.27, 0.18, 2.64, { trim: jamb, wood: true, split: 0 }),
        cut(320.825, 3.37, 2.51, 3.298, { ...reveal, count: 3 }),
      ],
      366,
      0x986949,
    );
    sign('366', 317.151, -0.043, 1.97, 0.44, 0.189, ivory);
    B(319.606, -1.164, 0.164, 322.34, -0.013, 2.53, board);
    for (let k = 0; k < 14; k++) panel(319.616, 322.337, -1.186, 0.194 + k * 0.162, 0.34 + k * 0.162, ash);
    for (const u of [320.476, 321.421]) B(u, -1.207, 0.169, u + 0.017, -1.175, 2.482, grey);
    downlight(317.93, -0.866, 3.396, 4.1, 11);
    downlight(319.19, -0.866, 3.396, 3.4, 5);
    B(316.91, -0.496, 0.206, 317.36, -0.032, 1.18, jamb);
    intake(317.147, -0.506, 0.44, 0.305, 0.56, metalGrille);
  });
  east(304.746, () =>
    planks(
      316.771,
      322.89,
      3.412,
      7.664,
      [cut(320.353, 3.492, 4.512, 6.373, { ...reveal, count: 2, room: 2.36 })],
      367,
    ),
  );
  south(316.774, () => {
    planks(289.047, 303.24, -0.046, 3.466, [], 368);
    planks(289.047, 304.746, 3.465, 7.664, [], 369);
  });
  north(322.89, () => {
    planks(-303.24, -289.047, -0.05, 3.432, [cut(-298.25, 8.012, 2.512, 3.241, { ...reveal, count: 4 })], 370);
    planks(
      -304.746,
      -289.047,
      3.432,
      7.665,
      [
        cut(-302.826, 2.643, 4.518, 5.96, { ...reveal, count: 2, room: 1.19 }),
        cut(-291.137, 3.757, 4.47, 5.965, { ...reveal, count: 2 }),
      ],
      371,
    );
  });
  west(289.047, () =>
    planks(
      -322.89,
      -316.774,
      -0.047,
      7.664,
      [
        entry(-319.71, 4.403, 0.182, 2.857, { ...reveal, count: 3, split: 2.341 }),
        cut(-320.44, 4.213, 4.428, 5.98, { ...reveal, count: 2 }),
      ],
      372,
    ),
  );
  B(303.191, 316.78, 3.389, 304.752, 322.875, 3.468, new M(0xac744b, 0.0218));
  B(289.031, 316.768, 7.598, 304.76, 322.904, 7.709, jamb);
  // Third storey shifted north and west for a walled southeast terrace.
  east(302.01, () => planks(318.701, 322.885, 7.689, 10.451, [cut(321.416, 0.757, 8.1, 9.686, reveal)], 373));
  north(322.89, () => planks(-302.01, -289.047, 7.663, 10.453, [cut(-294.76, 0.84, 8.43, 9.902, reveal)], 374));
  south(318.701, () =>
    planks(
      289.047,
      302.01,
      7.686,
      10.453,
      [
        entry(291.86, 2.052, 7.713, 9.961, { ...reveal, count: 2 }),
        entry(298.417, 2.091, 7.713, 9.961, { ...reveal, count: 2 }),
      ],
      375,
    ),
  );
  west(289.047, () => planks(-322.89, -318.701, 7.686, 10.45, [], 376));
  B(289.01, 318.66, 10.389, 302.057, 322.921, 10.53, zinc);
  B(289.04, 316.8, 7.684, 304.728, 317.003, 8.773, ash);
  B(289.039, 316.8, 7.7, 289.231, 318.77, 8.771, ash);
  B(304.55, 316.79, 7.697, 304.74, 322.884, 8.769, ash);
  B(301.98, 322.692, 7.688, 304.741, 322.89, 8.767, ash);
  for (let i = 0; i < 6; i++) B(304.665, 316.793, 7.727 + i * 0.173, 304.76, 322.89, 7.879 + i * 0.173, board);
  solar(289.49, 318.92, 301.72, 322.55, 10.53, 8, 2);
  for (const x of [293.201, 295.314]) B(x, 317.019, 7.648, x + 0.161, 318.712, 8.867, ash);
  B(293.306, 317.063, 8.737, 295.407, 318.685, 8.871, zinc);
  B(293.463, 317.191, 8.861, 295.241, 318.549, 8.908, new M(0x617582, 0.45));
  for (let i = 0; i < 11; i++) B(302.718, 317.045 + i * 0.511, 8.753, 304.72, 317.142 + i * 0.511, 8.897, board);
  // Front path, heat pump, bin screen, a sliver of garden under the
  // sidewalk maple. Its trunk is on the north side of the approach.
  B(302.43, 316.384, 0.109, 308.79, 319.409, 0.181, stone);
  B(303.25, 315.873, 0.107, 308.77, 316.683, 0.179, concrete);
  east(303.62, () => {
    B(315.88, -0.211, 0.526, 316.66, 0.237, 1.289, ivory);
    edge(316.248, -0.213, 0.908, 316.248, -0.239, 0.281, zinc, 16);
    edge(316.248, -0.233, 0.908, 316.248, -0.275, 0.071, darkHub, 8);
  });
  B(304.756, 319.432, 0.106, 308.593, 322.961, 0.17, new M(0x574539, 0.0217));
  for (let j = 0; j < 2; j++)
    edge(305.82 + j * 0.84, 319.76, 0.151, 305.82 + j * 0.84, 319.76, 0.662, 0.039, zinc, 6);
  edge(307.215, 316.763, 0.173, 307.215, 316.763, 0.191, 0.239, new M(0x583e2e, 0.301), 12);
}
const metalGrille = new M(0x85847c, 0.281),
  darkHub = new M(0x393939, 0.346);

function laneway() {
  // 368A and B. L-shaped window slots in opposed hands face the lane.
  // Both entrances open onto the shared 1.2 m passage, beneath a canopy.
  const bounds = [
    [271.17, 316.48, 279.06, 322.82, 7.27],
    [271.73, 324.06, 279.66, 330.36, 8.807],
  ];
  for (const [j, [x, y, a, b, z]] of bounds.entries()) {
    const w = j ? -b + 1.033 : -y - 1.039;
    const v = j ? w + 0.86 : w - 0.86;
    west(x, () => {
      planks(
        -b,
        -y,
        -0.067,
        z,
        [
          cut(w, 0.829, 1.546, z - 0.396, { ...reveal, grid: 3, room: 1.113 }),
          cut(v, 0.891, 1.547, 2.206, { ...reveal, room: 1.111 }),
        ],
        379 + j,
        0xa58161,
      );
      panel(w - 0.42, w + 0.42, -0.032, 2.205, 3.746, jamb);
      if (j) panel(w - 0.42, w + 0.42, -0.034, 5.83, 6.114, jamb);
      sign(j ? '368B' : '368A', j ? -b + 5.872 : -y - 5.881, -0.043, 2.297, 0.432, 0.177, ivory);
      B(-b - 0.023, -0.059, z - 0.02, -y + 0.023, 0.097, z + 0.054, zinc);
    });
    east(a, () => {
      planks(
        y,
        b,
        -0.041,
        z,
        [
          entry(y + 3.134, 3.336, 0.18, 2.765, { ...reveal, count: 3, room: 2.1 }),
          cut(y + 1.831, 1.012, 3.519, 5.802, { ...reveal, split: 4.631 }),
          cut(y + 3.686, 1.012, 3.519, 5.802, { ...reveal, split: 4.631 }),
        ],
        381 + j,
        0x95755b,
      );
    });
    const door = entry(x + 2.128, 1.266, 0.18, 2.58, { trim: iron });
    south(y, () =>
      planks(x, a, -0.029, z, j ? [door] : [cut(x + 2.642, 1.894, 0.932, 2.762, reveal)], 383 + j, 0x906b4f),
    );
    north(b, () =>
      planks(
        -a,
        -x,
        -0.064,
        z,
        j ? [cut(-a + 1.521, 1.341, 0.833, 2.749, reveal)] : [{ ...door, x: -door.x }],
        385 + j,
      ),
    );
    B(x - 0.015, y - 0.04, z - 0.1, a + 0.048, b + 0.025, z + 0.043, zinc);
    if (j === 0) solar(x + 0.361, y + 0.422, a - 0.262, b - 0.201, z + 0.052, 5, 4);
    else {
      B(272.855, 324.698, z, 279.541, 329.476, 10.443, ash);
      west(272.84, () => cutRoofSlot(-326.307, 9.42));
      B(272.799, 324.67, 10.411, 279.582, 329.503, 10.536, zinc);
      solar(273.062, 324.89, 279.401, 329.373, 10.54, 5, 3);
    }
    // Separate ash storage lockers on the lane side.
    const u = j ? y + 1.107 : b - 3.123;
    B(x - 0.644, u, 0.14, x + 0.031, u + 1.991, 1.651, board);
    B(x - 0.73, u - 0.052, 1.641, x + 0.093, u + 2.03, 1.724, zinc);
    for (let k = 0; k < 9; k++) B(x - 0.667, u, 0.191 + k * 0.159, x - 0.635, u + 1.989, 0.337 + k * 0.159, ash);
    B(x - 0.68, u + 0.975, 0.175, x - 0.652, u + 0.997, 1.663, iron);
  }
  B(271.241, 322.808, 3.014, 279.044, 324.08, 3.27, jamb);
  B(270.31, 322.73, 0.093, 281.38, 324.17, 0.174, concrete);
  for (const x of [273.764, 277.63]) downlight(x, 323.426, 3.014, 3.73, 6);
  // Grey entrance strip and the actual fenced rear garden.
  B(280.109, 316.934, 0.129, 288.791, 322.768, 0.169, new M(0x6a7947, 0.0217));
  for (const y of [316.238, 330.249]) {
    B(279.071, y, 0.155, 288.938, y + 0.097, 1.864, teak);
    for (let j = 0; j < 10; j++) B(279.081, y - 0.024, 0.19 + j * 0.163, 288.93, y + 0.123, 0.341 + j * 0.163, ash);
  }
}
function cutRoofSlot(u, z) {
  B(u - 0.516, -0.039, z, u + 0.516, 0.039, z + 0.281, jamb);
  panel(u - 0.47, u + 0.47, -0.041, z + 0.036, z + 0.237, new M(0x63767e, 0.38));
}

function nurseryYard() {
  const red = new M(0xa33a2f, 0.193),
    sand = new M(0x99826b, 0.0218);
  const clay = new M(0xbba599, 0.0214);
  // Side entrance and play fence north of 366. Keep the approach to
  // the red door open on the north side of the sign.
  B(295.347, 323.083, 0.118, 307.819, 328.462, 0.178, new M(0x8b745a, 0.0217));
  for (const y of [323.137, 328.43]) {
    B(295.31, y, 0.159, 307.76, y + 0.079, 1.811, board);
    for (let x = 295.51; x < 307.73; x += 0.171) B(x, y - 0.01, 0.203, x + 0.158, y + 0.102, 1.857, ash);
    B(295.276, y - 0.048, 1.832, 307.821, y + 0.151, 1.912, teak);
  }
  B(295.263, 323.139, 0.139, 295.371, 328.471, 1.874, ash);
  east(307.731, () => {
    B(323.154, 0, 0.169, 328.508, 0.113, 1.845, sand);
    for (let z = 0.237; z < 1.793; z += 0.23) panel(323.227, 327.293, -0.019, z, z + 0.211, ash);
    B(327.12, -0.046, 0.167, 328.527, 0.096, 1.69, red);
    B(323.076, -0.05, 1.831, 328.55, 0.176, 1.936, teak);
    edge(324.432, -0.042, 1.16, 324.432, -0.069, 0.219, zinc, 20);
    edge(324.432, -0.068, 1.16, 324.432, -0.078, 0.184, new M(0xc8b595, 0.377), 20);
  });
  east(308.43, () => {
    for (const x of [326.788, 328.216]) {
      edge(x, 0, 0.154, x, 0, 2.243, 0.043, iron);
      edge(x, 0, 0.161, x, 0, 0.241, 0.167, zinc, 12);
    }
    B(326.823, -0.038, 0.576, 328.183, 0.038, 2.167, ivory);
    B(326.826, -0.047, 1.818, 328.192, -0.021, 1.851, jamb);
    sign('UNIVERSITY OF', 327.502, -0.055, 2.074, 0.731, 0.052, jamb);
    sign('TORONTO', 327.502, -0.055, 1.943, 0.762, 0.105, jamb);
    sign('CAMPUS COMMUNITY', 327.513, -0.056, 1.455, 1.152, 0.078, jamb);
    sign('CO OP DAY CARE', 327.513, -0.055, 1.299, 0.966, 0.079, jamb);
    sign('370 HURON STREET', 327.513, -0.054, 0.673, 0.955, 0.071, jamb);
  });
  B(296.718, 324.203, 0.157, 300.49, 327.21, 0.379, clay);
  for (const y of [324.15, 327.21]) B(296.621, y, 0.17, 300.63, y + 0.143, 0.46, teak);
  for (const x of [296.621, 300.497]) B(x, 324.294, 0.17, x + 0.143, 327.21, 0.46, teak);
  for (const x of [302.726, 304.44])
    for (const y of [324.63, 326.22]) B(x - 0.06, y - 0.06, 0.17, x + 0.06, y + 0.06, 1.95, board);
  for (const s of [-1, 1]) {
    const p = new V(303.58, 324.42, 2.501);
    const slope = new V(1.18 * s, 0, -0.662),
      span = new V(0, 2.04);
    if (s > 0) face(p, slope, span, teak);
    else face(p, span, slope, teak);
  }
  B(302.633, 324.57, 0.177, 304.519, 326.31, 0.294, sand);
  block(295.39, 323.243, 307.519, 328.37);
}

// The aerial view shows the nursery running west of the street
// play fence to a small store and a second enclosed lane-side court.
function yardReturn() {
  const turf = new M(0x576343, 0.0217),
    paver = new M(0x998f81, 0.0214);
  B(283.926, 323.145, 0.121, 295.287, 329.947, 0.179, paver);
  B(283.956, 323.146, 0.121, 295.311, 323.263, 1.751, teak);
  B(283.837, 323.181, 0.11, 283.971, 329.563, 1.798, board);
  B(283.98, 323.291, 0.141, 286.635, 325.159, 2.044, ash);
  B(283.819, 323.124, 1.987, 286.763, 325.315, 2.178, zinc);
  north(325.16, () => {
    B(-286.423, -0.056, 0.18, -284.773, 0.023, 1.932, teak);
    B(-285.589, -0.079, 0.18, -285.524, 0.006, 1.933, jamb);
    for (const u of [-285.726, -285.393]) B(u, -0.167, 1.024, u + 0.051, -0.044, 1.259, zinc);
  });
  B(271.627, 330.578, 0.09, 284.698, 337.936, 0.173, turf);
  for (const y of [330.624, 337.938]) {
    B(271.613, y, 0.123, 284.736, y + 0.093, 1.756, board);
    B(271.562, y - 0.026, 1.703, 284.875, y + 0.124, 1.826, teak);
  }
  west(271.689, () => guard(-337.97, -330.652, 0, 0.174, 1.583, jamb, 0.115));
  east(284.697, () => guard(335.527, 337.968, 0, 0.177, 1.482, jamb, 0.145));
  B(277.782, 331.535, 0.148, 282.546, 335.792, 0.418, board);
  for (let i = 0; i < 22; i++) B(277.774, 331.535 + i * 0.193, 0.415, 282.554, 331.709 + i * 0.193, 0.458, ash);
  for (const x of [278.164, 282.204]) for (const y of [331.715, 335.534]) edge(x, y, 0.45, x, y, 2.568, 0.05, zinc);
  B(277.929, 331.541, 2.53, 282.396, 335.759, 2.632, new M(0x354a50, 0.211));
  block(277.771, 331.536, 282.561, 335.796);
}

export function ashHouses() {
  group('366 and 368 Huron / stepped ash infill, twin laneway houses and nursery garden');
  infill();
  laneway();
  nurseryYard();
  yardReturn();
}
