// 78 Queen's Park, library pavilion. The return on the ravine side is
// planted. Locations of drains, cap shadows and membrane seams follow
// the Toronto 2025 ortho, registered to the western and southern fins.
import {
  B,
  M,
  v,
  pole,
  rod,
  segment,
  plate,
  rectangle,
  aluminium,
  zinc,
  metal,
  pair,
} from '../park-east/common.js';
import { sedum } from '../robarts/sedum.js';

const membrane = new M(0xcfcac1, 0.367),
  join = new M(0xb3afa6, 0.375),
  coping = new M(0xb1aba0, 0.0216),
  stone = new M(0x948873, 0.0213),
  sleeve = new M(0x787873, 0.398),
  dark = new M(0x303133, 0.391),
  lead = new M(0x897c70, 0.442);
const low = 12.581,
  high = 16.285;
function upstand(a, b, z, depth) {
  const f = segment(a, b),
    w = f.width;
  f.ledge(-0.012, w + 0.012, z - 0.035, z + depth, -0.142, 0.058, coping);
  f.ledge(-0.025, w + 0.025, z + depth - 0.035, z + depth + 0.046, -0.166, 0.094, aluminium);
  f.ledge(0, w, z - 0.01, z + 0.064, -0.268, -0.095, sleeve);
  for (let i = 1; i < w / 2.16; i++) {
    const k = (i * w) / Math.ceil(w / 2.16);
    f.ledge(k - 0.014, k + 0.014, z + depth - 0.052, z + depth + 0.05, -0.174, 0.103, lead);
  }
}
function exhaust(x, y, z, r, h) {
  pole(x, y, z - 0.012, z + 0.071, r * 1.63, sleeve, 12);
  rod(v(x, y, z + 0.069), v(x, y, z + 0.191), r * 1.31, lead, 12, r);
  pole(x, y, z + 0.183, z + h - 0.135, r, aluminium, 12);
  pole(x, y, z + h - 0.14, z + h - 0.055, r * 1.09, dark, 12);
  for (const t of [-0.133, -0.086]) pole(x, y, z + h + t, z + h + t + 0.016, r * 1.152, aluminium, 12);
  rod(v(x, y, z + h - 0.06), v(x, y, z + h + 0.024), r * 1.313, zinc, 12, r * 0.765);
}
function catchment(x, y, z) {
  B(x - 0.321, y - 0.321, z - 0.018, x + 0.321, y + 0.321, z + 0.102, stone);
  B(x - 0.289, y - 0.289, z + 0.101, x + 0.289, y + 0.289, z + 0.123, dark);
  for (let i = -3; i <= 3; i++)
    B(x + i * 0.074 - 0.016, y - 0.291, z + 0.119, x + i * 0.074 + 0.016, y + 0.291, z + 0.15, aluminium);
}
function walkway(a, b, y, z) {
  const n = Math.ceil((b - a) / 0.715);
  for (let i = 0; i < n; i++) {
    const x = a + ((b - a) * i) / n;
    B(x, y, z - 0.003, x + (b - a) / n - 0.014, y + 0.727, z + 0.057, coping);
  }
}
export function libraryDeck() {
  const main = [
    [807.01, 294.1],
    [806.94, 337.49],
    [816.817, 337.53],
    [816.857, 335.44],
    [853.252, 335.673],
    [853.201, 337.651],
    [856.27, 337.662],
    [856.265, 340.176],
    [866.463, 340.208],
    [861.221, 331.079],
    [861.534, 331.031],
    [846.715, 310.903],
    [830.746, 310.839],
    [830.829, 294.153],
  ];
  plate(main, low, membrane);
  for (let i = 0; i < main.length; i++)
    upstand(main[i], main[(i + 1) % main.length], low, [0, 1, 12, 13].includes(i) ? 0.297 : 0.163);
  // The drainage slots and four square access covers break up the two
  // long planting runs. Keep the inner stone margin clear of the stacks.
  const beds = [
    [807.18, 294.283, 816.549, 337.39],
    [816.58, 294.301, 830.552, 303.746],
  ];
  const covers = [
    [811.61, 329.693],
    [811.73, 317.023],
    [811.78, 304.609],
    [823.398, 298.923],
  ];
  for (const [x, y, u, t] of beds)
    sedum(rectangle(x, y, u, t), low + 0.012, 0.329, (a, b, r) =>
      covers.some(([x, y]) => Math.abs(a - x) < 0.462 + r && Math.abs(b - y) < 0.462 + r),
    );
  for (const [x, y] of covers) catchment(x, y, low + 0.157);
  for (const [a, b] of [
    [
      [816.64, 337.42],
      [816.723, 303.881],
    ],
    [
      [816.721, 303.881],
      [830.656, 303.862],
    ],
  ])
    upstand(a, b, low, 0.25);
  for (let y = 305.179; y < 335.4; y += 1.711) {
    const end = y < 310.88 ? 830.474 : Math.min(860.94, 846.65 + (y - 310.9) * 0.731);
    const inside = y > 316.05 && y < 330.12;
    B(816.815, y, low - 0.007, inside ? 820.24 : end, y + 0.024, low + 0.009, join);
    if (inside && end > 849.68) B(849.681, y, low - 0.007, end, y + 0.024, low + 0.009, join);
  }
  for (const [x, y, r, h] of [
    [828.18, 334.007, 0.311, 0.932],
    [830.055, 334.04, 0.206, 0.618],
    [831.62, 334.068, 0.177, 0.647],
    [834.78, 334.099, 0.347, 0.974],
    [842.314, 334.05, 0.183, 0.69],
    [829.869, 309.01, 0.289, 0.798],
    [829.905, 307.661, 0.31, 0.795],
    [819.12, 312.88, 0.15, 0.574],
  ])
    exhaust(x, y, low, r, h);
  walkway(832.63, 850.33, 332.26, low);
  B(834.982, 331.433, low, 836.28, 332.158, low + 0.132, metal);
  for (let i = 0; i < 6; i++)
    B(835.011 + i * 0.207, 331.443, low + 0.121, 835.173 + i * 0.207, 332.121, low + 0.219, zinc);
  // The two parts of the plant enclosure share their southern wall,
  // while the smaller west cover sits a little higher.
  B(820.497, 316.396, 16.24, 849.435, 329.793, high, membrane);
  B(820.519, 316.4, high, 825.113, 329.752, high + 0.347, sleeve);
  B(820.492, 316.387, high + 0.342, 825.132, 329.791, high + 0.411, membrane);
  for (let y = 317.604; y < 329.61; y += 1.409) {
    B(825.108, y, high - 0.006, 849.438, y + 0.035, high + 0.014, join);
    B(820.527, y, high + 0.401, 825.119, y + 0.035, high + 0.422, join);
  }
  for (const s of pair) {
    const x = s < 0 ? 825.173 : 849.368;
    B(x - 0.046, 316.428, high, x + 0.052, 329.762, high + 0.144, aluminium);
  }
  for (const y of [316.428, 329.729]) B(825.139, y - 0.057, high, 849.397, y + 0.066, high + 0.113, aluminium);
  for (const y of [318.352, 320.086]) exhaust(843.41, y, high, 0.163, 0.514);
  B(822.237, 323.89, high + 0.407, 823.447, 325.259, high + 0.586, sleeve);
  B(822.182, 323.849, high + 0.581, 823.536, 325.31, high + 0.668, zinc);
  for (const x of [822.381, 823.307]) B(x - 0.046, 325.138, high + 0.648, x + 0.046, 325.237, high + 0.728, dark);
  // Small east trunk and two offset elbows crossing to the Flavelle link.
  B(851.287, 328.07, low, 859.1, 330.735, low + 1.15, sleeve);
  B(851.218, 328.016, low + 1.134, 859.147, 330.787, low + 1.21, membrane);
  for (const s of pair) {
    const x = 855.876 + s * 1.375,
      dx = s * 1.742,
      z = low + 0.964;
    for (const [a, b] of [
      [
        [x, 330.65],
        [x, 332.65],
      ],
      [
        [x, 332.65],
        [x + dx, 334.264],
      ],
      [
        [x + dx, 334.264],
        [x + dx, 337.25],
      ],
    ]) {
      const f = segment(a, b);
      f.ledge(-0.185, f.width + 0.184, z - 0.349, z + 0.309, -0.405, 0.405, aluminium);
      f.ledge(f.width * 0.52 - 0.032, f.width * 0.52 + 0.031, z - 0.374, z + 0.339, -0.426, 0.426, lead);
      f.ledge(f.width * 0.52 - 0.096, f.width * 0.52 + 0.101, low - 0.005, z - 0.326, -0.506, 0.509, sleeve);
    }
  }
}
