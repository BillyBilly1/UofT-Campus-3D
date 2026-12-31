// SQ2, 80 Vanauley Street. The 2025 municipal massing separates six
// podium pieces, the south wing and two elevator overruns. The balcony
// boxes here follow the garden elevation and NE corner photographs.
// Individual rail divisions, party walls and the south face are inferred.
import { block } from '../../../engine/geometry/context.js';
import {
  B,
  v,
  Y,
  Z,
  face,
  panel,
  roofPanel,
  glass,
  windowGlass,
  balconyGlass,
  rod,
  pole,
  letters,
  cast,
  slate,
  iron,
  zinc,
  oak,
  daylight,
} from './kit.js';
import { paint, chamber, mould, springDoor, black } from './joinery.js';
import { band } from './atkinson.js';
import { sqLobby, sqPoint } from './augusta-plan.js';
import { districtBase } from './district-lofts.js';
const umber = paint(0x514640, 0.332),
  warm = paint(0x65595a, 0.313),
  bronze = paint(0x463d3b, 0.326),
  liner = paint(0xe2e1dc, 0.0214),
  creamMetal = paint(0xf0eee9, 0.357),
  charcoal = paint(0x27272b, 0.343),
  alloy = paint(0xacaba7, 0.419),
  granite = paint(0x4b4a49, 0.0214),
  porcelain = paint(0xc9c7c2, 0.0214),
  smoke = paint(0x4e636a, 0.37917),
  room = paint(0x675950, 0.37917),
  blind = paint(0xb4c6c2, 0.374);
function boxObstruction(a, b, c, d) {
  const [x, y] = sqPoint(a, b),
    [u, w] = sqPoint(c, d);
  block(x, y, u, w);
}
function stoneSteps() {
  const { left: l, right: r, run, rise, base, tread } = sqLobby;
  const z = base + rise * 3;
  for (let i = 0; i < 3; i++) {
    const y = -run + i * tread,
      t = base + rise * (i + 1);
    B(l, y, 0.122, r, i === 2 ? 0.203 : y + tread + 0.004, t, porcelain);
    panel(l, r, y - 0.003, t - 0.048, t - 0.031, alloy);
    for (let x = l + 0.656; x < r; x += 0.819)
      roofPanel(x - 0.005, x + 0.005, y, i === 2 ? -0.039 : y + tread, t + 0.004, zinc);
  }
  for (const x of [l + 0.097, l + 2.251, r - 3.353, r - 0.097]) {
    const p = -run + 0.073,
      q = -run + tread * 2 + 0.062;
    for (const [d, lo] of [
      [p, base + rise],
      [q, z],
      [-0.408, z],
    ])
      pole(x, d, lo - 0.016, lo + 0.892, 0.021, alloy, 7);
    rod(v(x, p - 0.201, base + rise + 0.89), v(x, p, base + rise + 0.89), 0.027, alloy, 7);
    rod(v(x, p, base + rise + 0.89), v(x, q, z + 0.89), 0.027, alloy, 7);
    rod(v(x, q, z + 0.89), v(x, -0.287, z + 0.89), 0.027, alloy, 7);
    boxObstruction(x - 0.025, p - 0.201, x + 0.025, -0.284);
  }
  // The cylindrical column sits to the right of the double door.
  pole(18.963, -1.112, z, 3.569, 0.307, liner, 18);
  pole(18.963, -1.112, 1.826, 1.844, 0.312, alloy, 18);
  boxObstruction(18.711, -1.366, 19.222, -0.865);
  B(r + 0.02, -2.911, 0.125, 25.551, -0.207, 0.789, granite);
  B(r + 0.009, -2.933, 0.782, 25.582, -0.195, 0.831, slate);
  for (const u of [r + 0.686, r + 1.407, r + 2.14]) panel(u, u + 0.011, -2.916, 0.169, 0.768, zinc);
  letters('80 VANAULEY STREET', 24.202, -2.956, 0.61, 2.188, 0.149, liner, 0, 0.017);
  boxObstruction(r + 0.016, -2.92, 25.54, -0.21);
  // Alternating stone and charcoal walk as in the east portico photo.
  B(-0.1, -6.831, 0.064, 31.908, 0.058, base, porcelain);
  for (let j = 0; j < 12; j++) {
    const y = -6.816 + j * 0.55;
    roofPanel(0, 31.82, y, y + 0.011, 0.149, alloy);
    for (let i = 0; i < 29; i++) {
      const x = 6.045 + i * 0.546;
      roofPanel(x, x + 0.009, y, y + 0.547, 0.148, alloy);
      if (['100010000010', '001000100010', '000000110000'][i % 3][j] === '1')
        roofPanel(x + 0.019, x + 0.529, y + 0.024, y + 0.531, 0.152, granite);
    }
  }
  for (const u of [7.913, 23.858]) {
    pole(u, -5.576, 0.141, 0.156, 0.313, granite, 13);
    for (let i = -2; i <= 2; i++) roofPanel(u - 0.225, u + 0.225, -5.594 + i * 0.077, -5.562 + i * 0.077, 0.159, iron);
  }
}
function frosted(l, r, b, t, count, frost, depth = 2.816) {
  const step = (r - l) / count;
  panel(l, r, 0, b, b + 0.31, granite);
  panel(l, r, 0, t - 0.158, t, umber);
  chamber(l, r, b + 0.301, t - 0.15, 0, depth, porcelain, room, liner);
  panel(l, r, 0.183, b + 0.304, t - 0.147, glass);
  if (frost) panel(l, r, 0.279, b + 0.308, t - 0.859, blind);
  mould(l, r, 0.013, 0.218, t - 0.895, t - 0.848, charcoal);
  for (let j = 0; j <= count; j++) {
    const x = l + j * step;
    mould(x - 0.022, x + 0.024, 0.076, 0.211, b + 0.302, t - 0.146, charcoal);
    if (!frost && j < count) {
      const s = x + 0.22;
      if (j === 0 || j === 3) {
        B(x + 0.147, 0.797, b + 0.309, x + step - 0.119, 1.766, b + 0.675, oak);
        for (const u of [s + 0.047, s + 0.501, s + 0.579]) B(u, 0.923, b + 0.67, u + 0.049, 1.156, b + 1.036, alloy);
      } else {
        panel(x + 0.024, x + step - 0.024, 0.553, b + 1.854, t - 0.154, cast);
        mould(x + 0.027, x + step - 0.027, 0.542, 0.572, b + 1.831, b + 1.883, alloy);
      }
    }
  }
}
function entrance() {
  const { left, right, door: x, rise, base } = sqLobby,
    z = base + 3 * rise;
  const l = x - 1.077,
    r = x + 1.077;
  stoneSteps();
  panel(left, right, 0, 0, z, granite);
  panel(left, right, 0, 3.481, 3.926, umber);
  chamber(left, right, z, 3.497, 0, 4.214, granite, room, liner);
  springDoor(l, r, 0.169, z, 3.432, bronze, null, true);
  for (const [a, b] of [
    [left, l],
    [r, right],
  ]) {
    panel(a, b, 0.17, z, 3.494, glass);
    for (let p = a; p < b; p += 1.328) mould(p - 0.036, p + 0.039, 0.092, 0.219, z, 3.49, bronze);
    mould(a, b, 0.097, 0.211, 2.924, 2.978, bronze);
    mould(a, b, 0.023, 0.203, z, z + 0.228, granite);
    if (a === r) panel(a + 0.029, b - 0.036, 0.384, z + 0.261, 2.921, blind);
  }
  // A solid soffit and a chamfered white stone cheek extend out over the drop-off.
  mould(left - 0.164, right + 2.624, -2.314, 0.217, 3.469, 3.914, umber);
  roofPanel(left, right + 2.574, 0.065, -2.306, 3.462, liner);
  for (const p of [13.673, 15.894, 19.181, 21.664, 23.184]) pole(p, -1.166, 3.444, 3.469, 0.092, daylight, 8);
  for (const p of [left, left + 1.231, left + 2.455, right, right + 2.421])
    mould(p, p + 0.016, -2.341, -2.309, 3.498, 3.901, charcoal);
  B(left - 0.021, -2.155, z, left + 0.256, 0.32, 3.523, liner);
  for (const p of [1.238, 2.124, 3.012]) B(left + 0.248, -2.174, p, left + 0.265, 0.181, p + 0.016, alloy);
  B(14.83, 0.007, 1.633, 15.116, 0.164, 2.091, charcoal);
  for (let j = 0; j < 4; j++) panel(14.902, 15.047, 0.003, 1.686 + j * 0.049, 1.716 + j * 0.049, alloy);
  B(13.771, 2.482, z, 15.671, 3.283, z + 1.031, oak);
  B(13.758, 2.464, z + 1.017, 15.731, 3.334, z + 1.091, porcelain);
  B(14.417, 2.919, z + 1.091, 15.143, 2.984, z + 1.443, black);
  for (const p of [14.75, 19.278]) pole(p, 2.357, 3.349, 3.491, 0.277, daylight, 9);
  // The final 58 mm between transom and soffit is opaque bronze.
  panel(l, r, 0.148, 3.406, 3.492, bronze);
}

// Storey spans of the dark projecting frames, counted from the podium.
// Joining adjacent terraces with one floor plate leaves the underside
// continuous. The outside plates are charcoal and the inner reveal ivory.
const garden = [
  // left bay, right bay, first level, last level, projection, clear dividers
  [0, 8, 3, 4, 1.638],
  [0, 2, 6, 7, 1.428],
  [3, 4, 6, 7, 1.479],
  [5, 9, 6, 7, 1.532],
  [0, 4, 9, 10, 1.545],
  [5, 9, 9, 10, 1.535],
  [0, 2, 12, 14, 1.556],
  [4, 6, 12, 13, 1.638],
  [7, 9, 12, 14, 1.628],
];
const street = [
  [0, 9, 2, 2, 1.543],
  [1, 5, 4, 5, 1.662],
  [6, 9, 4, 5, 1.387],
  [0, 3, 7, 7, 1.667],
  [5, 9, 7, 8, 1.572],
  [0, 4, 9, 10, 1.405],
  [7, 9, 10, 10, 1.348],
  [1, 3, 12, 14, 1.504],
  [4, 6, 11, 12, 1.531],
  [6, 9, 10, 14, 1.683],
];
const north = [
  [0, 3, 6, 8, 1.641],
  [4, 6, 6, 7, 1.39],
  [1, 3, 10, 11, 1.688],
  [4, 6, 9, 11, 1.516],
  [0, 2, 12, 14, 1.526],
  [4, 6, 13, 14, 1.53],
];
const south = [
  [0, 3, 9, 10, 1.543],
  [4, 6, 9, 11, 1.51],
  [1, 3, 12, 14, 1.656],
  [4, 6, 13, 14, 1.568],
];
function glazed(a, b, bottom, top, y, finish, frame, divisions, shade, depth = 1.637) {
  chamber(a, b, bottom, top, y, y + depth, oak, finish, porcelain);
  panel(a, b, y + 0.129, bottom, top, windowGlass);
  for (let j = 0; j <= divisions; j++) {
    const x = a + ((b - a) * j) / divisions;
    panel(x - 0.024, x + 0.026, y + 0.069, bottom, top, frame);
  }
  panel(a, b, y + 0.061, bottom + 0.68, bottom + 0.706, frame);
  panel(a, b, y + 0.067, top - 0.512, top - 0.478, frame);
  if (shade) {
    const p = bottom + (top - bottom) * shade;
    panel(a + 0.083, b - 0.077, y + 0.528, p, top, shade < 0.47 ? liner : porcelain);
    panel(a + 0.074, b - 0.071, y + 0.507, p, p + 0.027, alloy);
  }
}
function terrace(a, b, z, t, depth, left, right, top, bottom, finish, shade) {
  const y = -depth;
  const p = a + 0.173,
    q = b - 0.174;
  panel(a, p, 0.008, z, t, liner);
  panel(q, b, 0.008, z, t, liner);
  panel(p, q, 0.008, z, z + 0.182, liner);
  panel(p, q, 0.008, t - 0.32, t, liner);
  glazed(p, q, z + 0.182, t - 0.318, 0.006, finish, creamMetal, b - a > 3.73 ? 3 : 2, shade);
  for (let d = t - 0.28; d < t - 0.167; d += 0.044) panel(p + 0.372, q - 0.344, -0.01, d, d + 0.018, alloy);
  mould(a, b, y, 0.053, z, z + 0.185, bottom ? bronze : liner);
  roofPanel(a, b, y, 0.073, z + 0.189, porcelain);
  if (bottom) roofPanel(a, b, 0.031, y, z - 0.005, bronze);
  if (top) {
    mould(a, b, y + 0.002, 0.024, t - 0.151, t + 0.003, bronze);
    roofPanel(a, b, 0.032, y, t - 0.156, liner);
  }
  for (const [x, border] of [
    [a, left],
    [b, right],
  ]) {
    if (border) {
      B(x - 0.064, y, z, x + 0.063, 0.131, t, bronze);
      const side = x === a ? 0.067 : -0.067;
      face(
        v(x + side, side > 0 ? y + 0.049 : 0.043, z + 0.183),
        Y.scale(side > 0 ? 0.043 - y - 0.049 : y + 0.049 - 0.043),
        Z.scale(t - z - 0.226),
        liner,
      );
    } else if (x === a) {
      B(a - 0.039, y + 0.024, z + 0.176, a + 0.036, 0.12, t, liner);
    }
  }
  const r = y + 0.124;
  panel(a + 0.057, b - 0.057, r, z + 0.211, z + 1.244, balconyGlass);
  mould(a + 0.039, b - 0.038, r - 0.027, r + 0.023, z + 1.223, z + 1.266, alloy);
  for (const u of [a + 0.157, (a + b) * 0.5, b - 0.147]) {
    panel(u - 0.014, u + 0.015, r - 0.013, z + 0.213, z + 1.245, alloy);
    mould(u - 0.053, u + 0.054, r - 0.059, r + 0.036, z + 0.17, z + 0.239, alloy);
  }
}
function tower(w, h, n, start, stop, boxes) {
  const rise = h / stop,
    pitch = w / n;
  for (let i = start; i < stop; i++) {
    const z = i * rise,
      t = (i + 1) * rise;
    for (let j = 0; j < n; j++) {
      const l = j * pitch,
        r = l + pitch;
      const box = boxes.find(([a, b, beg, end]) => j >= a && j < b && i >= beg && i <= end);
      const shade =
        (i === 5 && j === 1) || (i === 10 && j === 3) || (i === 4 && j === n - 2)
          ? 0.32
          : (i === 2 && j === 4) || (i === 7 && j === 6) || (i === 12 && j === 0)
            ? 0.672
            : 0;
      const finish = shade || ((j === 2 || j === 3) && i < 6) ? room : smoke;
      if (box) {
        terrace(l, r, z, t, box[4], j === box[0], j + 1 === box[1], i === box[3], i === box[2], finish, shade);
      } else {
        const a = l + pitch * (j === n - 1 ? 0.248 : 0.168),
          b = a + Math.min(pitch * 0.54, 1.627);
        const skin = i > 9 || j === 1 || j === 4 ? warm : umber;
        panel(l, a, 0, z, t, skin);
        panel(b, r, 0, z, t, skin);
        panel(a, b, 0, z, z + 0.138, skin);
        panel(a, b, 0, t - 0.481, t, skin);
        glazed(a, b, z + 0.136, t - 0.479, 0, finish, charcoal, 1, shade);
        panel(r - 0.018, r + 0.002, -0.003, z, t, bronze);
        panel(l, r, -0.008, t - 0.025, t - 0.009, bronze);
        for (const p of [z + 0.957, t - 0.986]) {
          panel(l, a, -0.004, p, p + 0.014, charcoal);
          panel(b, r, -0.004, p, p + 0.014, charcoal);
        }
      }
    }
  }
  mould(0, w, -0.092, 0.083, h - 0.119, h + 0.019, bronze);
}
function mainElevations(k, w, h) {
  if (k === 5) {
    const { left, right } = sqLobby;
    entrance();
    frosted(0, left, 0.122, 3.923, 9, false);
    frosted(right, 25.576, 0.124, 3.923, 2, true);
    panel(25.576, w, 0, 0.002, 6.107, bronze);
    panel(0, 25.576, 0, 3.914, 6.11, umber);
    for (let i = 0; i < 12; i++) panel(i * 2.123, i * 2.123 + 0.022, -0.012, 3.926, 6.103, charcoal);
    tower(w, h, 9, 2, 15, street);
  } else if (k === 3) {
    // The glazed cut between the two low garden strips aligns with the
    // east-west promenade through the courtyard.
    const x = 4.879;
    frosted(0, x - 1.152, 0.143, 4.046, 3, false);
    chamber(x - 1.152, x + 1.152, 0.145, 4.052, 0, 3.76, granite, room, liner);
    springDoor(x - 1.152, x + 1.152, 0.178, 0.146, 3.342, bronze, null, true);
    panel(x - 1.152, x + 1.152, 0.178, 3.298, 4.059, blind);
    frosted(x + 1.152, 8.99, 0.137, 4.048, 2, false);
    panel(0, 8.99, 0, 4.036, 6.112, umber);
    mould(x - 2.041, x + 2.294, -1.373, 0.107, 3.619, 3.856, bronze);
    for (const u of [x - 0.686, x + 0.706]) pole(u, -0.829, 3.599, 3.625, 0.092, daylight, 7);
    panel(8.99, w, 0, 0, 6.119, umber);
    tower(w, h, 9, 2, 15, garden);
  } else if (k === 1) {
    panel(0, w, 0, 0, 15.282, umber);
    tower(w, h, 6, 5, 15, north);
  } else if (k === 4) {
    panel(0, w, 0, 0, 27.49, bronze);
    tower(w, h, 6, 9, 15, south);
  } else {
    panel(0, w, 0, 0, h, warm);
    for (let z = h / 15; z <= h; z += h / 15) panel(0, w, -0.015, z - 0.042, z, bronze);
  }
}
function gardenHouses(k, w, h) {
  if (k === 3 || k === 1) {
    // One address point is recorded here, at the central common door.
    // The other openings face fenced rear patios. No extra addresses.
    const intervals = [0, 4.902, 9.717, 14.056, 18.848, w];
    for (let i = 0; i < 5; i++) {
      const l = intervals[i],
        r = intervals[i + 1],
        x = (l + r) / 2;
      if (k === 3 && i === 2) {
        panel(l, r, 0, 2.777, 3.044, liner);
        panel(l, x - 0.692, 0, 0, 2.781, liner);
        panel(x + 0.692, r, 0, 0, 2.781, bronze);
        chamber(x - 0.692, x + 0.692, 0.143, 2.789, 0, 2.43, granite, room, porcelain);
        springDoor(x - 0.692, x + 0.692, 0.172, 0.143, 2.781, bronze, 51);
        B(x - 0.864, -1.051, 2.795, x + 1.337, 0.087, 2.934, liner);
        B(x - 0.947, -2.446, 0.075, x + 0.948, 0.136, 0.159, cast);
        for (const d of [-1.578, -0.701]) roofPanel(x - 0.933, x + 0.939, d, d + 0.014, 0.165, slate);
        mould(x + 0.937, x + 1.189, -0.116, 0.023, 1.042, 1.498, charcoal);
        for (let j = 0; j < 3; j++) panel(x + 0.978, x + 1.151, -0.12, 1.109 + j * 0.081, 1.153 + j * 0.081, alloy);
      } else if (k === 1) {
        const left = i === 0 || i === 2 || i === 4;
        const a = left ? l + 0.246 : r - 1.677,
          b = a + 1.357;
        chamber(a, b, 0.154, 2.56, 0, 1.971, porcelain, smoke, liner);
        springDoor(a, b, 0.18, 0.158, 2.561, bronze);
        panel(a, b, 0, 2.557, 3.048, umber);
        if (left) panel(l, a, 0, 0, 3.05, umber);
        else panel(b, r, 0, 0, 3.05, umber);
        band(
          left ? b : l,
          left ? r : a,
          0,
          3.05,
          0.713,
          2.393,
          umber,
          2,
          ['library', 'drape', 'lamp', 'fold', 'kitchen'][i],
        );
        B(l + 0.067, -4.836, 0.079, r - 0.067, 0.12, 0.175, porcelain);
        B(l, -4.761, 0.136, l + 0.109, 0.022, 1.763, bronze);
        for (let j = 0; j < 15; j++) B(l + 0.105, -4.742, 0.248 + j * 0.105, l + 0.124, -0.089, 0.331 + j * 0.105, oak);
      } else {
        band(l, r, 0, 3.05, 0.546, 2.381, umber, 3, ['kitchen', 'library', null, 'fern', 'drape'][i]);
        mould(l + 0.088, r - 0.094, -0.19, 0.076, 2.992, 3.059, bronze);
      }
      for (let j = 1; j <= 2; j++) {
        const b = (j * h) / 3,
          t = b + h / 3;
        const margin = i === 1 || i === 4 ? 1.34 : 0.456;
        const a = l + margin,
          q = r - 0.809;
        panel(l, a, 0, b, t, umber);
        panel(q, r, 0, b, t, umber);
        const bright = (j === 1 && [0, 2, 4].includes(i)) || (j === 2 && [1, 3].includes(i));
        band(a, q, b, t, b + 0.813, t - 0.581, bright ? liner : bronze, 2, j === 1 ? 'drape' : 'shade');
        if (bright) {
          mould(a - 0.074, q + 0.076, -0.171, 0.113, b + 0.044, b + 0.791, liner);
          mould(a - 0.074, q + 0.076, -0.197, 0.081, t - 0.564, t + 0.005, liner);
          for (const p of [a - 0.102, q - 0.093]) mould(p, p + 0.226, -0.181, 0.061, b + 0.761, t - 0.522, liner);
        }
        for (const p of [l + 0.041, l + 0.387, r - 0.304]) panel(p, p + 0.013, -0.006, b, t, charcoal);
      }
    }
  } else {
    for (let j = 0; j < 3; j++) {
      const z = (j * h) / 3;
      panel(0, w * 0.57, 0, z, z + h / 3, bronze);
      band(w * 0.57, w, z, z + h / 3, z + 0.861, z + 2.059, j === 1 ? liner : umber, 3, j === 1 ? 'records' : 'blind');
    }
    for (let x = 0.31; x < w * 0.57; x += 0.453) panel(x, x + 0.015, -0.009, 0.182, h, charcoal);
  }
  mould(0, w, -0.093, 0.116, h - 0.116, h + 0.068, bronze);
}
// Ground rooms on the north wing. Furniture and floor coverings
// are inferred. The courtyard path ends at glazing, with no door.
function gardenStudy(l,r,x){
  const u=x-.582;
  B(l+.192,1.534,.425,r-.16,2.568,.44,smoke);
  for(let j=0;j<7;j++)B(l+.204,2.311+j*.033,.439,r-.173,2.326+j*.033,.444,j%3?room:bronze);
  for(const c of [u-.211,u+.211])for(const y of [1.839,2.23])
    B(c-.021,y-.024,.439,c+.026,y+.026,.861,bronze);
  B(u-.289,1.813,.852,u+.285,2.312,.929,smoke);
  for(const c of [u-.212,u+.212])rod(v(c,2.247,.89),v(c,2.357,1.482),.026,bronze,6);
  B(u-.299,2.293,1.155,u+.299,2.36,1.5,smoke);
  const q=x+.978;
  pole(q,1.332,1.145,1.168,.136,charcoal,10);
  rod(v(q,1.332,1.159),v(q+.044,1.381,1.728),.018,bronze,6);
  rod(v(q+.044,1.381,1.728),v(q-.283,1.269,1.805),.018,bronze,6);
  pole(q-.283,1.269,1.692,1.822,.083,bronze,9);
  pole(q-.283,1.269,1.68,1.696,.079,daylight,9);
  B(x+.284,2.367,.425,r-.15,2.792,1.211,warm);
  for(let j=0;j<3;j++){
    const a=x+.307+j*.543;
    B(a,2.314,.535,a+.524,2.37,1.178,oak);
    B(a+.08,2.276,1.051,a+.225,2.323,1.087,bronze);
  }
  B(x+.235,2.273,1.207,r-.092,2.793,1.269,liner);
  for(const q of [x+.572,x+1.241]){
    B(q-.203,2.703,1.251,q+.202,2.754,1.804,granite);
    panel(q-.179,q+.18,2.692,1.293,1.768,porcelain);
    panel(q-.142,q+.14,2.685,1.387,1.733,q>x+1?warm:smoke);
  }
}
function shortPodium(w, h, count, depth = 2.816, garden = false) {
  const pitch = w / count;
  for (let j = 0; j < count; j++) {
    const l = j * pitch,
      r = l + pitch;
    if(garden&&(j===1||j===2)){
      // Unconfirmed interior on the courtyard return. Keep the two
      // rooms separate, with an upper screen clear of the table.
      const x=(l+r)/2;
      panel(l,r,0,.121,.431,granite);
      panel(l,r,0,2.658,2.816,umber);
      chamber(l,r,.422,2.666,0,depth,porcelain,room,liner);
      panel(l,r,.183,.425,2.669,glass);
      for(let k=0;k<=3;k++){
        const q=l+pitch*k/3;
        mould(q-.022,q+.024,.076,.211,.423,2.67,charcoal);
      }
      mould(l,r,.013,.218,1.921,1.968,charcoal);
      if(j===2){
        // Wrap the stack ends. Previously the far uprights had no
        // shelf at the sides, leaving two rails in front of a blank wall.
        for(const q of [l+.182,x+.378]){
          B(q-.034,.551,.426,q+.041,1.042,2.517,warm);
          B(q-.037,.527,.427,q+.044,.552,2.524,bronze);
        }
        B(l+.215,1.027,.516,x+.38,1.073,2.47,room);
        B(l+.229,.553,.431,x+.387,1.032,.724,warm);
        for(let j=0;j<3;j++){
          const q=l+.265+j*.735;
          B(q,.52,.467,q+.704,.559,.71,oak);
          B(q+.277,.504,.629,q+.412,.524,.651,slate);
        }
        B(x+.907,.722,.829,r-.23,2.671,.934,smoke);
        B(r-.37,.791,.923,r-.202,2.677,1.32,smoke);
        B(x+.981,.836,.929,r-.461,1.397,1.026,blind);
        for(const z of [.743,1.206,1.733,2.254]){
          B(l+.209,.547,z,x+.416,1.053,z+.068,oak);
          const tier=Math.floor(z*4);
          for(let k=0;k<13;k++){
            const q=l+.29+k*.17;
            if((k+tier)%6===0){
              for(let i=0;i<3;i++)B(q,.657+i*.021,z+.068+i*.043,q+.153,1.016,z+.109+i*.043,[liner,smoke,oak][i]);
              continue;
            }
            const high=z+.344-.028*((k+tier)%4),y=.633+.025*(k%3);
            B(q,y,z+.068,q+.151-.018*(k%4),1.007,high,[zinc,warm,liner,bronze,oak][(k+tier)%5]);
            panel(q+.013,q+.085,y-.004,high-.087,high-.044,porcelain);
          }
        }
        B(x+.873,.646,.424,r-.212,2.797,.841,slate);
        for(let k=0;k<7;k++)panel(r-1.156+k*.154,r-1.001+k*.154,.386+k%2*.032,.939,2.617,k%2?liner:blind);
      }else{
        gardenStudy(l,r,x);
        for(const y of [.833,1.596])for(const q of [l+.437,r-.458])B(q,y,.426,q+.087,y+.086,1.072,bronze);
        B(l+.319,.746,1.061,r-.238,1.798,1.146,oak);
        B(l+.271,1.482,1.139,x-.062,1.565,1.84,slate);
        panel(l+.349,x-.154,1.474,1.242,1.774,zinc);
        for(let k=0;k<3;k++)B(x+.184+k*.134,.909,1.147,x+.309+k*.134,1.386,1.421+.081*k,[warm,liner,slate][k]);
        panel(x+.456,r-.114,.589,1.984,2.655,blind);
      }
    }else frosted(l, r, 0.121, 2.816, 3, j === 2 || depth < 1.65, depth);
    panel(l, r, 0, 2.809, 3.123, bronze);
    panel(l, r, 0, 3.12, 3.947, liner);
    glazed(
      l + 0.471,
      r - 0.558,
      3.944,
      h - 0.629,
      0.016,
      smoke,
      bronze,
      2,
      j === 1 ? 0.627 : 0.365,
      Math.min(1.637, depth),
    );
    panel(l, l + 0.471, 0, 3.947, h, liner);
    panel(r - 0.558, r, 0, 3.947, h, liner);
    panel(l + 0.471, r - 0.558, 0, h - 0.634, h, liner);
    mould(l, l + 0.236, -0.129, 0.031, 0, h, umber);
  }
  mould(0, w, -0.188, 0.056, h - 0.239, h + 0.039, bronze);
}
export function sqFacade(id, k, w, h) {
  if (id === 140753) mainElevations(k, w, h);
  else if (id === 140746) gardenHouses(k, w, h);
  else if (id === 140754 && k === 0) {
    districtBase(id, k, w, 3.05, umber);
    tower(w, h, 5, 1, 5, [
      [0, 2, 2, 2, 1.524],
      [2, 5, 3, 4, 1.466],
    ]);
  } else if (id === 140754 && k === 1) {
    shortPodium(w, 6.1, 5, 2.816, true);
    tower(w, h, 5, 2, 5, [
      [0, 2, 3, 3, 1.424],
      [3, 5, 2, 3, 1.312],
    ]);
  } else if (id === 140754 && k === 3) {
    panel(0, w, 0, 0, 9.171, umber);
    tower(w, h, 6, 3, 5, [
      [0, 3, 4, 4, 1.614],
      [5, 6, 4, 4, 1.53],
    ]);
  } else if (id === 140755 && k === 1) {
    // The angled south return of this podium is OID 140756. Its
    // windows have their own rooms extending behind this seam.
    frosted(10.713, w, 0.122, 5.276, 9, true);
    panel(0, 10.713, 0, 0, 5.29, bronze);
    panel(0, w, 0, 5.266, 6.039, umber);
    terrace(0, w * 0.161, 6.033, h, 1.368, true, false, true, true, smoke, 0.481);
    for (let i = 1; i < 6; i++)
      terrace(
        i === 1 ? w * 0.161 : (i * w) / 6,
        ((i + 1) * w) / 6,
        6.033,
        h,
        1.368,
        false,
        i === 5,
        true,
        true,
        i === 3 ? room : smoke,
        0,
      );
    B(0.397, -0.699, 0.126, 0.933, 0.038, 6.122, umber);
    pole(w - 1.279, -0.77, 0.145, 6.152, 0.307, bronze, 10);
  } else if (id === 140755 && k === 2) shortPodium(w, h, 1);
  else if (id === 140751 && k === 1) {
    panel(0, w, 0, 0, 6.119, umber);
    tower(w, h, 4, 2, 9, [
      [0, 4, 3, 4, 1.619],
      [1, 4, 6, 8, 1.518],
    ]);
  } else if (id === 140751 && k === 2) {
    panel(0, w, 0, 0, 15.219, bronze);
    tower(w, h, 5, 5, 9, [
      [0, 3, 5, 6, 1.533],
      [3, 5, 7, 8, 1.581],
    ]);
  } else if (id === 140751 && k === 3) {
    panel(0, w, 0, 0, 15.218, bronze);
    tower(w, h, 3, 5, 9, [[0, 2, 5, 6, 1.408]]);
  } else if ((id === 140750 && (k === 1 || k === 2)) || (id === 140748 && k === 1)) {
    shortPodium(w, 6.111, Math.max(2, Math.round(w / 4.103)));
    const n = w > 14 ? 4 : w > 9 ? 3 : 2;
    tower(w, h, n, 2, 5, [
      [0, n, 2, 2, 1.511],
      [0, 2, 4, 4, 1.326],
    ]);
  } else if (id === 140756 && k === 3) {
    // This splay tapers to the north where it meets the curtain wall.
    // The exposed side of the pier has decreasing jamb depths. No box
    // here extends into the neighbouring entrance bay.
    const stops = [0, 2.571, 5.422, 8.143, 10.648];
    for (let j = 0; j < 4; j++) {
      const a = stops[j],
        b = stops[j + 1];
      frosted(a, b, 0.122, 5.276, 2, true, 1.552 - b * 0.094);
    }
    panel(0, 10.648, 0, 5.269, h, bronze);
    panel(10.648, w, 0, 0, h, umber);
    for (let i = 11.128; i < w; i += 0.679) panel(i, i + 0.02, -0.004, 0.154, h, bronze);
    mould(0, w, -0.111, 0.065, h - 0.094, h + 0.017, bronze);
  } else if ((id === 140749 && k === 1) || (id === 140747 && k === 2) || (id === 140752 && k === 3)) {
    shortPodium(w, h, Math.max(1, Math.round(w / 3.877)), id === 140752 ? 1.217 : id === 140747 ? 1.385 : 2.268);
  } else if (id >= 140747 && id <= 140756) {
    panel(0, w, 0, 0, h, bronze);
    if (w > 1.67) for (let z = 2.889; z < h; z += 3.053) panel(0, w, -0.008, z, z + 0.071, warm);
  } else return false;
  return true;
}
