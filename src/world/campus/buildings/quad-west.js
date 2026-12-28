// The northwest end of 15 King's College Circle. ERA view 5 is from the
// lawn. Between the alumni office and the former dining room, the pitched
// lower range has three dormers cutting into the south eave.
import { openPot, headers } from './flues.js';
import { M, block } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { X } from '../../../simulation/campus/coordinates.js';
import { B, rod, quad } from '../core/geometry.js';
import { place, hedge } from './design.js';
import { tri } from './botany.js';
import { quarryHip, finial } from './trail-stone.js';
import {
  arch,
  windowBay,
  roofStrip,
  stripes,
  lead,
  salt,
  honey,
  cream,
  stone,
  iron,
  shadow,
  slate,
} from './circle-north-stone.js';
import { courtWall as wall, courtSide as side, crossGable } from './quad-east.js';
const v = (x, y, z = 0) => new V(x, y, z);
const oak = new M(0x5e3922, 0.0218),
  ash = new M(0xa69a82, 0.0216),
  pewter = new M(0x696971, 0.23);
const pair = [-1, 1];
function stack(x, y, base, high, width, depth, pots) {
  const left = x - width * 0.5,
    right = x + width * 0.5;
  B(left, y - depth * 0.5, base, right, y + depth * 0.5, high, ash);
  for (const z of [high - 1.859, high - 0.494, high - 0.173]) {
    B(left - 0.13, y - depth * 0.5 - 0.13, z, right + 0.13, y + depth * 0.5 + 0.13, z + 0.137, salt);
  }
  headers(x, y, high - 0.313, width / 2, depth / 2, honey, 0.118);
  B(left - 0.082, y - depth / 2 - 0.079, high - 0.054, right + 0.082, y + depth / 2 + 0.079, high + 0.023, lead);
  for (let i = 0; i < pots; i++) {
    const q = left + (width * (0.5 + i)) / pots;
    openPot(q, y, high + 0.017, 0.346, 0.181, 0.23, shadow, honey);
  }
}
function sillLine(w, h) {
  B(-0.039, -0.17, h - 0.139, w + 0.048, 0.071, h + 0.037, salt);
  B(-0.046, -0.107, h - 0.224, w + 0.053, 0.069, h - 0.092, shadow);
}
function woodenDoor(x, z, h, r, cap = 0.636) {
  B(x - r, 0.069, z, x + r, 0.183, h + cap, shadow);
  for (let k = 0; k < 12; k++) {
    const u = x - r + (2 * r * k) / 12;
    B(u + 0.005, -0.073, z, u + r / 6 - 0.004, 0.105, h, oak);
  }
  for (const sign of pair) {
    const q = x + sign * (r + 0.133);
    B(q - 0.148, -0.176, z, q + 0.126, 0.109, h, honey);
    B(q - 0.223, -0.213, h - 0.244, q + 0.224, 0.127, h - 0.072, salt);
  }
  arch(x, -0.18, h, r, cap, 0.259, 0.328, honey, 13);
  arch(x, -0.204, h, r + 0.266, cap + 0.266, 0.108, 0.347, salt, 13);
  rod(v(x + r * 0.351, -0.103, z + 1.092), v(x + r * 0.351, -0.103, z + 1.471), 0.036, iron, 6);
  B(x - r - 0.362, -0.677, 0.042, x + r + 0.362, 0.062, 0.19, ash);
}
function alumni() {
  // Bissell House looks onto the lawn. The south face has two lower
  // openings and a narrow, slightly taller central light in the gable.
  side([562.2, 76.83], [572.04, 76.871], (w) => {
    wall(
      w,
      [
        [2.733, 1.15, 3.051, 0.587, 0.493, 'grid'],
        [6.853, 1.15, 3.051, 0.587, 0.493, 'grid'],
        [2.62, 5.028, 6.83, 0.327, 0.333],
        [4.831, 4.726, 7.503, 0.61, 0.626, 'grand'],
        [7.042, 5.028, 6.83, 0.327, 0.332],
      ],
      76412,
      8.652,
      false,
      0x887969,
    );
    sillLine(w, 0.71);
    B(1.77, -0.141, 4.481, 7.911, 0.061, 4.72, lintel);
    crossGable(4.86, w + 0.28, 8.63, 13.872, 12.254, ash);
    for (const x of [0.127, w - 0.146]) rod(v(x, -0.13, 0.2), v(x, -0.13, 8.53), 0.067, lead, 7);
  });
  side([572.04, 76.871], [581.2, 76.93], (w) => {
    const centres = [1.437, 4.359, 7.195];
    wall(
      w,
      [
        ...centres.map((x) => [x, 1.098, 3.118, 0.636, 0.396, 'grid']),
        ...centres.map((x) => [x, 5.146, 6.822, 0.607, 0.518, 'grid']),
      ],
      76413,
      7.783,
      false,
      0x988570,
    );
    for (const x of centres) {
      const l = v(x - 0.947, -0.398, 7.011),
        u = v(x + 0.947, -0.398, 7.011),
        c = v(x, -0.398, 8.83);
      B(x - 0.903, -0.234, 6.594, x + 0.903, 0.875, 7.054, honey);
      tri(l, u, c, ash);
      // End each pitch in the roof behind. Coplanar, opposed slates
      // formerly left a z-fighting triangle on the west cheek.
      const t = v(x, 2.072, 8.83);
      for (const a of [l, u]) {
        const b = a.add(v(0, 2.47, 0));
        if (a === l) quad(a, c, t, b, slate);
        else quad(a, b, t, c, slate);
        const apron = a.add(v(0, 0, -0.105));
        if (a === l) quad(apron, a, b, b.add(v(0, 0, -0.105)), lead);
        else quad(apron, b.add(v(0, 0, -0.105)), b, a, lead);
        rod(a, c, 0.08, lead, 7);
        rod(a.add(v(0, -0.024, -0.152)), c.add(v(0, -0.024, -0.152)), 0.053, cream, 6);
      }
      rod(c, t, 0.059, lead, 7);
      B(x - 0.967, -0.436, 6.917, x + 0.967, -0.147, 7.037, salt);
      B(x - 0.901, -0.419, 6.837, x + 0.901, -0.161, 6.927, ash);
    }
    sillLine(w, 0.71);
  });
  // The swept eave returns around the west porch with diagonal brackets.
  side([561.52, 88.52], [562.2, 76.83], (w) => {
    const holes = [
      [2.86, 0.131, 2.728, 0.837, 0.394, 'door'],
      [6.38, 1.111, 3.014, 0.69, 0.38, 'grid'],
      [9.142, 1.111, 3.014, 0.683, 0.371, 'grid'],
    ];
    wall(w, holes, 76414, 8.732, false, 0x85745e);
    woodenDoor(2.86, 0.134, 2.728, 0.837, 0.394);
    stripes(
      v(-0.328, -1.893, 3.548),
      v(w + 0.348, -1.893, 3.548),
      v(w + 0.348, 1.517, 7.014),
      v(-0.328, 1.517, 7.014),
      21,
      false,
    );
    B(-0.34, -2.043, 3.378, w + 0.39, -1.783, 3.588, cream);
    for (const x of [0.428, 4.693, 8.193, w - 0.45]) {
      B(x - 0.105, -1.752, 0.117, x + 0.106, -1.525, 3.62, honey);
      rod(v(x, -1.621, 2.38), v(x, -0.179, 4.822), 0.125, cream, 4);
      for (const d of pair) rod(v(x, -1.61, 2.412), v(x + 1.152 * d, -1.61, 3.502), 0.089, cream, 4);
    }
  });
  // Rear grouping and the blank service turn follow the aerial eaves.
  side([582.25, 93.7], [563.99, 93.92], (w) => {
    const holes = [];
    for (const x of [2.172, 4.396, 10.116, 12.229, 15.731]) {
      holes.push([x, 1.291, 3.496, 0.599, 0.429, 'grid'], [x, 5.469, 7.366, 0.556, 0.366, 'grid']);
    }
    holes.push([7.093, 0.156, 2.684, 0.842, 0.557, 'door']);
    wall(w, holes, 76421, 9.107, false, 0x8a7964);
    woodenDoor(7.093, 0.156, 2.684, 0.842, 0.557);
    sillLine(w, 0.792);
    B(-0.177, -0.238, 8.852, w + 0.188, 0.03, 9.128, salt);
  });
  for (const [a, b, high] of [
    [[563.99, 93.92], [563.96, 88.5], 9.094],
    [[563.96, 88.5], [561.52, 88.52], 8.762],
    [[582.22, 87.12], [582.25, 93.7], 9.179],
    [[581.2, 76.93], [581.39, 73.86], 7.714],
    [[581.39, 73.86], [586.38, 73.08], 7.881],
  ])
    side(a, b, (w) =>
      wall(
        w,
        w > 3.5
          ? [
              [w * 0.5, 1.44, 3.386, 0.653, 0.416, 'grid'],
              [w * 0.5, 5.003, 6.516, 0.541, 0.413, 'grid'],
            ]
          : [],
        76547,
        high,
        false,
        0x897761,
      ),
    );
  quarryHip(573.109, 89.159, 19.167, 10.837, 9.143, 13.676, 4.596, slate);
  quarryHip(576.63, 81.856, 11.459, 10.452, 7.754, 12.283, 4.684, slate);
  B(561.341, 83.196, 7.279, 566.119, 89.321, 8.844, lead);
  B(581.271, 73.668, 7.53, 587.016, 81.122, 7.871, pewter);
  stack(563.92, 80.311, 7.514, 15.753, 1.431, 1.028, 2);
  stack(571.668, 80.348, 7.617, 16.066, 1.512, 1.122, 2);
  stack(575.934, 93.349, 8.842, 14.51, 1.649, 1.013, 3);
  // South garden walk and a trimmed hedge below the bracketed eave.
  B(561.284, 74.135, 0.06, 581.622, 76.249, 0.155, ash);
  B(560.902, 76.059, 0.053, 562.637, 88.74, 0.151, ash);
  hedge(v(560.312, 77.52, 0.148), v(560.312, 86.725, 0.148), 1.14, 0.733, 0x506530, 17);
  for (const [x, y] of [
    [562.599, 76.413],
    [566.145, 76.365],
    [568.271, 76.362],
    [573.928, 76.29],
    [576.924, 76.474],
  ]) {
    hedge(v(x - 0.746, y, 0.168), v(x + 0.746, y, 0.168), 0.683, 0.463, 0x657739, 6);
  }
  block(559.564, 76.905, 560.869, 87.433);
}
const lintel = new M(0x706555, 0.0216);
function refectory() {
  // A high smoke stack rises in front of the west gable. The small rear
  // belfry is open on both sides, with a bell hanging above the passage.
  side([586.93, 86.97], [586.354, 73.064], (w) => {
    wall(
      w,
      [
        [4.931, 8.437, 10.978, 0.563, 0.52, 'grid'],
        [9.661, 7.625, 10.357, 0.631, 0.645, 'grid'],
      ],
      98421,
      14.068,
      false,
      0x897462,
    );
    crossGable(w / 2, w + 0.396, 14.04, 20.781, 9.032, ash);
    for (const x of [1.863, w - 1.853]) {
      B(x - 0.226, -0.284, 7.645, x + 0.227, 0.263, 14.388, honey);
      B(x - 0.268, -0.374, 13.949, x + 0.289, 0.239, 14.317, cream);
    }
  });
  stack(586.406, 80.236, 7.867, 22.665, 1.287, 2.002, 3);
  for (const y of [79.672, 80.233, 80.794]) B(585.66, y - 0.071, 20.4, 585.793, y + 0.086, 22.333, shadow);
  side([586.35, 73.08], [590.012, 73.023], (w) => {
    wall(
      w,
      [
        [1.614, 2.438, 4.491, 0.601, 0.37, 'grid'],
        [1.623, 8.38, 10.767, 0.594, 0.512, 'grid'],
      ],
      87445,
      14.19,
      true,
      0x89745f,
    );
  });
  side([606.397, 85.838], [586.783, 87.012], (w) => {
    const holes = [1.998, 5.138, 8.278, 11.418, 14.558, 17.698].map((x) => [x, 6.254, 10.987, 0.836, 0.828, 'grand']);
    for (const x of [2.096, 5.198, 11.168, 14.397, 17.691]) holes.push([x, 1.47, 3.451, 0.579, 0.531, 'grid']);
    wall(w, holes, 76314, 14.207, true, 0x887665);
    sillLine(w, 0.784);
    sillLine(w, 5.779);
    for (const x of [3.603, 6.763, 9.874, 13.018, 16.117]) {
      B(x - 0.269, -0.314, 0.134, x + 0.265, 0.072, 12.371, stone);
      B(x - 0.37, -0.532, 0.079, x + 0.37, -0.112, 3.178, lintel);
      B(x - 0.372, -0.591, 3.172, x + 0.371, -0.092, 3.428, cream);
      B(x - 0.302, -0.39, 12.213, x + 0.302, 0.075, 12.473, salt);
    }
  });
  side([606.112, 72.66], [606.397, 85.838], (w) => {
    wall(
      w,
      [
        [3.117, 1.107, 3.338, 0.591, 0.442, 'grid'],
        [5.311, 1.153, 3.382, 0.602, 0.382, 'grid'],
        [8.418, 0.182, 2.893, 0.879, 0.601, 'door'],
        [5.339, 7.754, 11.177, 0.691, 0.775, 'grand'],
        [7.343, 7.583, 11.398, 0.719, 0.821, 'grand'],
        [9.343, 7.756, 11.136, 0.684, 0.731, 'grand'],
      ],
      78147,
      14.135,
      false,
      0x827369,
    );
    woodenDoor(8.418, 0.166, 2.894, 0.879, 0.601);
    crossGable(w * 0.5, w + 0.186, 14.104, 20.781, 10.939, ash);
  });
  roofStrip(586.65, 606.361, 72.629, 87.103, 14.206, 20.805, false);
  place(v(591.645, 74.061), X, () => {
    B(-1.137, -1, 14.043, 1.131, 1.314, 20.41, ash);
    for (const s of pair) B(s * 0.963 - 0.219, -0.783, 19.924, s * 0.963 + 0.221, 0.622, 22.504, salt);
    arch(0, -0.786, 22.348, 0.74, 0.827, 0.444, 1.411, honey, 13);
    B(-1.207, -0.803, 23.435, 1.213, 0.821, 23.691, salt);
    crossGable(0, 2.89, 23.614, 25.256, 1.414, ash);
    rod(v(0, -0.062, 21.373), v(0, -0.062, 22.428), 0.536, iron, 9, 0.227);
    rod(v(0, -0.062, 22.391), v(0, -0.062, 23.545), 0.076, iron, 6);
    finial(0, 0.15, 25.119, 1.052);
  });
  // The lightwell joining the refectory and the Laidlaw wing is a narrow
  // slot, not a second arcade. Fit the stone lining inside the west reveal.
  side([610.35, 87.17], [610.54, 65.19], (w) => {
    const holes = [];
    for (const x of [1.911, 5.604, 9.293, 13.003, 16.713, 20.327]) {
      holes.push(
        [x, 1.144, 3.371, 0.61, 0.287, 'grid'],
        [x, 5.973, 7.668, 0.634, 0.187, 'grid'],
        [x, 10.112, 11.924, 0.631, 0.147, 'grid'],
      );
    }
    wall(w, holes, 71143, 14.185, true, 0xbca77f);
    sillLine(w, 4.583);
  });
  side([606.01, 17.54], [605.97, 28.16], (w) => {
    const holes = [];
    for (const x of [2.186, 5.336, 8.487]) {
      holes.push(
        [x, 1.074, 3.177, 0.671, 0.606, 'grid'],
        [x, 5.834, 7.999, 0.697, 0.54, 'grid'],
        [x, 10.731, 12.149, 0.592, 0.371, 'grid'],
      );
    }
    wall(w, holes, 77416, 14.214, true, 0x96876f);
    sillLine(w, 4.788);
  });
  // Recessed walls tying the three different eave heights together.
  for (const [a, b, h] of [
    [[586.923, 86.97], [582.22, 87.12], 13.561],
    [[605.97, 28.16], [604.06, 28.17], 14.209],
    [[604, 72.66], [606.12, 72.65], 14.221],
    [[590.13, 60.64], [592.04, 60.52], 14.187],
    [[683.93, 51.8], [682.2, 51.77], 13.486],
  ])
    side(a, b, (w) => {
      const link = w > 4.5;
      const holes = link
        ? [
            [w * 0.485, 0.159, 2.658, 0.912, 0.557, 'door'],
            [w * 0.48, 5.016, 7.493, 0.668, 0.597, 'grid'],
            [w * 0.481, 9.714, 11.257, 0.653, 0.409, 'grid'],
          ]
        : [];
      wall(w, holes, 77613, h, false, 0x7d6e60);
      if (link) {
        woodenDoor(w * 0.485, 0.159, 2.658, 0.912, 0.557);
        B(-0.1, -0.161, 13.459, w + 0.124, 5.849, 13.645, lead);
      }
      rod(v(0.378, -0.15, 0.193), v(0.378, -0.15, h), 0.073, lead, 6);
    });
}
export function westCollege() {
  alumni();
  refectory();
  // Return of the former kitchen adjacent to Croft. The other faces are
  // provided by westReturn and the original octagonal chapter house.
  side([578.37, 11.54], [578.45, 6.98], (w) => {
    wall(
      w,
      [
        [1.287, 1.429, 3.639, 0.514, 0.521, 'grid'],
        [1.287, 5.176, 6.818, 0.497, 0.402, 'grid'],
      ],
      76731,
      7.633,
      false,
      0x85755f,
    );
    sillLine(w, 4.04);
  });
}
