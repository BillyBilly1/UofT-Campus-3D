// North end of Brunswick. The eastern red-brick house has an enclosed
// upper porch; the buff semi has a pair of angled bays under one gable.
// See north10/refs16.json for photographs and the limits of each view.
import {
  B,
  M,
  X,
  v,
  span,
  place,
  plate,
  panel,
  rod,
  pipe,
  side,
  under,
  iron,
  ink,
  lead,
  oak,
  brass,
  cream,
  lamp,
  zinc,
  stone,
  line,
} from '../spadina-link/detail.js';
import {
  gable,
  shingles,
  timber,
  russet,
  archCourse,
  concrete,
  chalk,
  soil,
} from '../spadina-north/parts.js';
import { shrub, species } from '../spadina-north/gardens-detail.js';

const bayBlue = new M(0x5e7784, 0.329),
  slateBlue = new M(0x364357, 0.345),
  charcoal = new M(0x282e32, 0.397),
  pumpkin = new M(0xac5d3e, 0.0218),
  buffBrick = new M(0xcab381, 0.0215),
  brick = new M(0x984735, 0.0215),
  merlot = new M(0x813f34, 0.0215),
  eastShingle = new M(0x597f77, 0.0218);
const white = new M(0xebe6d9, 0.311),
  ivory = new M(0xd3cdb9, 0.0218);

function basePost(x, y, z, high, m) {
  B(x - 0.093, y - 0.093, z, x + 0.093, y + 0.093, high, m);
  B(x - 0.151, y - 0.149, z, x + 0.151, y + 0.151, z + 0.941, m);
  B(x - 0.164, y - 0.162, z + 0.876, x + 0.164, y + 0.163, z + 0.985, m);
  B(x - 0.138, y - 0.139, high - 0.112, x + 0.138, y + 0.139, high + 0.007, m);
  for (const u of [x - 0.119, x + 0.097]) B(u, y - 0.166, z + 0.127, u + 0.022, y - 0.143, z + 0.767, m);
  B(x - 0.109, y - 0.164, z + 0.741, x + 0.116, y - 0.141, z + 0.781, m);
}
// The same diagonal profile is cut through the front wall on each storey.
// Each pane has its own sill, floor, soffit and near/far returns, including
// the two narrow oblique sashes often seen from the intersection.
function bay(open, x, r, d, s, t, z, h, clad, frame, shade, div = 1) {
  const points = [
    [x - r, 0],
    [x - 0.49 * r, -d],
    [x + 0.49 * r, -d],
    [x + r, 0],
  ];
  plate(points, s, clad, true);
  plate(points, t, clad);
  for (let j = 0; j < 3; j++)
    span(points[j], points[j + 1], (w) => {
      open(0, w, s, t, 0.071, w - 0.071, z, h, clad, frame, j === 1 ? div : 1, frame, 0.768, ivory);
      B(-0.031, -0.036, s, w + 0.031, 0.094, s + 0.105, clad);
      B(-0.037, -0.046, t - 0.113, w + 0.041, 0.065, t, clad);
      B(-0.054, -0.043, s, 0.066, 0.161, t, clad);
      if (j === 2) B(w - 0.064, -0.029, s, w + 0.056, 0.161, t, clad);
      if (shade) {
        panel(0.09, w - 0.09, 0.368, h - shade, h - 0.051, ivory);
        for (let k = 0; k < 4; k++)
          panel(0.091, w - 0.089, 0.337, h - shade + 0.056 * k, h - shade + 0.056 * k + 0.016, stone);
      }
    });
}
function frontDoor(open, a, b, x, base, t, wall, m, no) {
  const l = x - 0.518,
    u = x + 0.518,
    top = base + 2.293;
  open(a, b, 0.074, t, l, u, base, top, wall, m, 1, m, 1.37, lead);
  B(l, 0.023, base, u, 0.161, base + 0.704, m);
  B(l + 0.087, 0.011, base + 0.083, u - 0.078, 0.029, base + 0.628, timber);
  for (const p of [l + 0.124, u - 0.177]) B(p, -0.002, base + 0.156, p + 0.061, 0.048, base + 0.517, m);
  B(l, 0.031, top - 0.427, u, 0.158, top - 0.384, m);
  B(l + 0.111, 0.008, base + 0.795, l + 0.149, 0.147, base + 1.159, brass);
  B(l - 0.173, -0.11, base + 1.548, l - 0.039, 0.029, base + 1.892, lead);
  panel(l - 0.141, l - 0.067, -0.117, base + 1.617, base + 1.831, lamp);
  archCourse(x, 0.005, top - 0.011, 0.554, 0.094, 0.123, wall);
  const q = x > 3 ? u + 0.102 : l - 0.469;
  B(q - 0.02, -0.018, base + 1.267, q + 0.416, 0.022, base + 1.447, ivory);
  line(no, q + 0.194, -0.026, base + 1.293, 0.338, 0.123, ink, 1, 0.008);
}
function rail(l, r, y, z, m) {
  for (let x = l + 0.066; x < r; x += 0.146) B(x - 0.017, y - 0.018, z, x + 0.017, y + 0.019, z + 0.917, m);
  B(l, y - 0.047, z + 0.862, r, y + 0.047, z + 0.941, m);
  B(l, y - 0.028, z + 0.078, r, y + 0.026, z + 0.151, m);
}
function woodFlight(x, width, y, h, n, m, runner = false) {
  const l = x - width * 0.5,
    b = x + width * 0.5;
  const rise = (h - 0.165) / n;
  for (let j = 0; j < n; j++) {
    const d = y - (j + 1) * 0.303,
      z = h - j * rise;
    B(l, d, 0.118, b, d + 0.305, z, pumpkin);
    B(l - 0.026, d - 0.032, z - 0.042, b + 0.029, d + 0.287, z + 0.006, timber);
    if (runner) {
      B(x - 0.288, d - 0.039, z - 0.047, x + 0.288, d + 0.273, z + 0.011, charcoal);
      panel(x - 0.282, x + 0.282, d - 0.004, z - rise, z - 0.039, charcoal);
    }
  }
  for (const p of [l, b]) {
    const d = y - n * 0.303;
    B(p - 0.087, d - 0.034, 0.136, p + 0.087, d + 0.114, 0.973, m);
    B(p - 0.106, d - 0.058, 0.928, p + 0.106, d + 0.132, 1.004, m);
    rod(v(p, d, 0.986), v(p, y, h + 0.875), 0.051, m, 4);
    for (let j = 0; j < n; j++)
      B(
        p - 0.022,
        y - (j + 0.554) * 0.303,
        h - j * rise,
        p + 0.021,
        y - (j + 0.414) * 0.303,
        h + 0.874 - j * rise,
        m,
      );
  }
}
function dormer(open, l, b, y, z, h, m) {
  place(v(0, y, 0), X, () => {
    open(l, b, z, h, l + 0.185, b - 0.188, z + 0.237, h - 0.193, m, white, 2, m, 1.394, cream);
    side(l, 0, 2.715, z, h, m, true);
    side(b, 0, 2.715, z, h, m);
    B(l, 2.698, z, b, 2.712, h, m);
    under(l, b, 0, 2.71, z, m, true);
    B(l - 0.155, -0.194, h - 0.05, b + 0.154, 2.918, h + 0.099, shingles);
    B(l - 0.079, -0.166, z + 0.112, b + 0.063, 0.032, z + 0.25, m);
  });
}
function east529(open, w, h) {
  const x = 4.192,
    deck = 1.245;
  panel(0, 0.634, 0, 0.069, 4.047, brick);
  panel(3.04, 3.392, 0, 0.074, 4.047, brick);
  panel(0.634, 3.04, 0, 0.057, deck, brick);
  bay(open, 1.837, 1.203, 0.534, deck, 4.047, 1.866, 3.639, charcoal, charcoal, 0.299);
  frontDoor(open, 3.392, w, x, deck, 4.047, brick, timber, '529');
  B(0.018, -1.708, 0.117, w - 0.161, 0.038, deck, slateBlue);
  B(0.001, -1.772, deck - 0.092, w - 0.089, 0.043, deck + 0.037, lead);
  woodFlight(x, 1.545, -1.713, deck, 6, slateBlue, true);
  for (const p of [0.237, 3.385, 5.025]) basePost(p, -1.569, deck, 4.131, slateBlue);
  rail(0.247, 3.352, -1.584, deck, slateBlue);
  B(0.023, -1.779, 4.024, w - 0.083, 0.211, 4.195, slateBlue);
  // The cedar interior of the upper glazed balcony is visible through
  // five square lights under a pronounced blue-grey horizontal skirt.
  side(0.054, -1.684, 0, 4.127, h, slateBlue, true);
  side(w - 0.084, -1.684, 0, 4.127, h, slateBlue);
  place(v(0, -1.684, 0), X, () => {
    open(
      0.054,
      w - 0.084,
      4.127,
      h,
      0.345,
      w - 0.381,
      5.413,
      6.358,
      slateBlue,
      slateBlue,
      5,
      slateBlue,
      1.942,
      timber,
    );
    for (let j = 0; j < 8; j++)
      B(0.055, -0.017, 4.164 + j * 0.148, w - 0.084, 0.014, 4.185 + j * 0.148, slateBlue);
    B(0.232, -0.141, 6.452, w - 0.224, 0.033, 6.507, lead);
    B(1.322, 0.581, 5.416, 1.793, 1.172, 5.533, cream);
    pipe(1.045, 0.747, 5.217, 5.743, 0.047, timber);
    for (const u of [0.693, 1.075, 1.392])
      rod(v(1.042, 0.747, 5.526), v(u, 0.713, 5.927), 0.061, eastShingle, 5, 0.022);
    B(3.207, 1.742, 5.435, 4.728, 1.921, 6.283, timber);
    for (const z of [5.511, 5.883, 6.231]) B(3.211, 1.538, z, 4.732, 1.827, z + 0.052, oak);
  });
  B(-0.086, -1.967, h - 0.108, w + 0.097, 0.316, h + 0.047, slateBlue);
  dormer(open, 1.384, 3.802, -0.824, h + 0.055, 8.723, slateBlue);
  B(-0.123, -2.574, 0.139, 3.026, -1.866, 0.487, slateBlue);
  B(-0.055, -2.543, 0.471, 2.986, -1.874, 0.498, soil);
  for (const y of [1517.412, 1516.727, 1515.995, 1515.351])
    shrub(-155.693, y, species.Box, 0.682, 1.074, 0.494);
}
function eastPair(open, w, h) {
  const floor = 1.028,
    top = 4.576;
  // The aisle-side doors sit at the outer ends, not together in the
  // middle of the two bay stacks. Both upper sash pairs face the street.
  for (const [l, x, r, no, col, frame] of [
    [0, 1.013, 1.914, '533', iron, ivory],
    [w - 1.952, w - 0.993, w, '531', timber, bayBlue],
  ]) {
    frontDoor(open, l, r, x, floor, top, buffBrick, col, no);
    panel(l, r, 0, top, h, buffBrick);
    woodFlight(x, 1.321, -1.647, floor, 5, frame);
  }
  for (const [a, b, col, trim] of [
    [1.914, 4.663, slateBlue, ivory],
    [5.015, w - 1.952, bayBlue, white],
  ]) {
    const c = (a + b) / 2,
      r = (b - a) / 2;
    panel(a, b, 0, 0.066, floor, buffBrick);
    bay(open, c, r, 0.607, floor, top, 1.476, 4.034, col, trim, 0.43);
    bay(open, c, r, 0.634, top, h, 4.874, h - 0.343, col, trim, 0.183);
  }
  panel(4.663, 5.015, 0, 0.071, h, buffBrick);
  B(-0.064, -1.633, 0.089, w + 0.056, 0.113, floor, bayBlue);
  B(-0.109, -1.717, floor - 0.047, w + 0.117, 0.018, floor + 0.038, ivory);
  for (const p of [0.243, 1.757, 4.903, w - 1.735, w - 0.192])
    basePost(p, -1.481, floor, 4.224, p < 4 ? slateBlue : bayBlue);
  rail(1.817, 4.892, -1.487, floor, slateBlue);
  rail(4.927, w - 1.821, -1.487, floor, bayBlue);
  B(-0.178, -1.852, 4.197, w + 0.187, 0.142, 4.356, ivory);
  B(-0.164, -1.94, 4.354, w + 0.175, 0.144, 4.493, eastShingle);
  for (let u = 0.054; u < w; u += 0.207) B(u, -1.881, 4.106, u + 0.062, -1.783, 4.233, cream);
  B(-0.209, -0.807, h - 0.189, w + 0.193, 0.379, h + 0.023, ivory);
  gable(w * 0.5, -0.752, h, 7.318, 3.227, 4.766, eastShingle, shingles, white, true);
  pipe(w - 0.137, -0.114, 0.276, h - 0.062, 0.043, ivory);
}
function west534(open, w, h) {
  const floor = 0.986;
  frontDoor(open, 0, 1.949, 0.961, floor, 3.807, merlot, oak, '534');
  open(1.949, w, 0.08, 3.807, 2.451, 5.977, 1.238, 3.529, merlot, ivory, 3, stone, 1.712, cream);
  B(0, -1.563, 0.108, 6.31, 0.081, floor, timber);
  woodFlight(0.966, 1.309, -1.541, floor, 5, timber);
  for (const x of [0.189, 1.744, 6.124]) basePost(x, -1.372, floor, 3.582, timber);
  rail(1.717, 6.079, -1.398, floor, timber);
  B(-0.174, -1.801, 3.52, 6.426, 0.181, 3.721, ivory);
  B(-0.196, -1.825, 3.716, 6.455, 0.213, 3.822, shingles);
  open(0, 3.512, 3.807, h, 0.671, 2.829, 4.122, 6.447, merlot, white, 2, stone, 1.263, cream);
  for (let k = 0; k < 9; k++)
    for (const [l, b] of [
      [0.133, 0.662],
      [2.834, 3.216],
    ])
      panel(l, b, -0.013, 3.857 + 0.305 * k, 4.134 + 0.305 * k, ivory);
  // Side lights are only half the height of the central sash beneath
  // the segmental brick opening on the northern half of this elevation.
  open(3.512, 5.014, 3.807, h, 4.199, 4.922, 5.417, 6.361, merlot, white, 1, ivory, 0.837, lead);
  open(5.014, 6.151, 3.807, h, 5.047, 6.142, 4.193, 6.361, merlot, white, 1, ivory, 1.422, lead);
  open(6.151, w, 3.807, h, 6.214, 6.905, 5.417, 6.361, merlot, white, 1, ivory, 0.812, lead);
  archCourse(5.55, 0.016, 6.36, 1.445, 0.186, 0.107, ivory, 15);
  B(5.062, 0.057, 5.397, 6.124, 0.141, 5.458, white);
  B(-0.152, -0.293, h - 0.166, w + 0.171, 0.169, h, white);
  gable(w * 0.504, -0.278, h, w + 0.164, 2.07, 3.44, charcoal, shingles, ivory, true);
  pipe(w - 0.086, -0.092, 0.127, h, 0.036, cream);
}
function westPair(open, w, h) {
  // 532 marketing description confirms a broad bay and a private roof
  // terrace towards the west. The other half and colour scheme are inferred.
  const floor = 0.915;
  for (const [l, b, x, no] of [
    [0, 1.936, 1.046, '530'],
    [w - 1.942, w, w - 1.056, '532'],
  ]) {
    frontDoor(open, l, b, x, floor, 3.916, brick, timber, no);
    panel(l, b, 0, 3.916, h, brick);
    B(x - 0.827, -1.152, 0.082, x + 0.813, 0.052, floor, stone);
    woodFlight(x, 1.359, -1.169, floor, 4, iron);
    gable(x, -1.338, 3.587, 1.927, 0.715, 1.548, brick, shingles, cream, false);
  }
  const a = w / 2;
  open(1.936, a, 0.046, 3.916, 2.247, a - 0.532, 1.218, 3.289, brick, white, 2, stone, 1.555, lead);
  open(1.936, a, 3.916, h, 2.43, a - 0.693, 4.576, h - 0.626, brick, ivory, 2, stone, 1.149, stone);
  for (const z of [2.518, 5.379]) B(2.372, 0.036, z, a - 0.582, 0.171, z + 0.051, ivory);
  panel(a, w - 1.942, 0, 0.069, floor, brick);
  panel(a, a + 0.302, 0, floor, h, brick);
  const x = (a + 0.302 + w - 1.942) / 2,
    r = (w - 1.942 - a - 0.302) / 2;
  bay(open, x, r, 0.474, floor, 3.916, 1.393, 3.504, ivory, white, 0.449);
  bay(open, x, r, 0.577, 3.916, h, 4.407, h - 0.405, ivory, white, 0.227);
  B(-0.125, -0.789, h - 0.108, w + 0.123, 0.081, h + 0.032, lead);
  gable(w * 0.38, -0.537, h, 4.964, 2.098, 3.624, brick, shingles, ivory, true);
  dormer(open, w - 3.802, w - 1.353, -0.045, h + 0.022, h + 1.719, bayBlue);
}
export const brunswickFaces = { 359996: east529, 357647: eastPair, 357974: west534, 357774: westPair };

export function dupontBay(open, a, b, f, dy, l, u, z, t, wall) {
  const x = (l + u) / 2,
    r = (u - l) * 0.596;
  panel(a, x - r, 0, f, f + dy, wall);
  panel(x + r, b, 0, f, f + dy, wall);
  bay(open, x, r, 0.374, f, f + dy, z, t, ivory, white, 0.348);
}
