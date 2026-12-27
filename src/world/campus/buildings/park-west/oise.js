// Kenneth R. Cooper, 252 Bloor St W. The local survey had retained only
// the mechanical block, 360519. Restore 360515, 360517 and 360518 from
// the Toronto 2025 PolygonZ survey. Wall lines follow the outer ribs,
// grouped by their measured joints (6.09 m along the side of the podium).
import {
  B,
  M,
  ash,
  pale,
  metal,
  rod,
  v,
  quad,
  plate,
  segment,
  shift,
  place,
  letters,
  reveal,
  emitter,
  lamp,
  pair,
} from '../park-east/common.js';
import { oiseMain, oiseRamp, stairTop, approach } from '../../../../simulation/campus/park-west.js';
import { shrubs } from './music-yard.js';
import { glazing } from '../interiors.js';

const sand = new M(0xa89b85, 0.0214),
  shade = new M(0x736859, 0.0214),
  timber = new M(0x7d513b, 0.0218),
  white = new M(0xcfcabf, 0.0214),
  winter = new M(0xb9b4ad, 0.0214),
  seam = new M(0x685d53, 0.24),
  glass = glazing(-7),
  brick = new M(0x965443, 0.0215),
  blaze = new M(0xa53c2a, 0.39),
  clad = new M(0x675f59, 0.41),
  silt = new M(0x958775, 0.0214),
  screen = new M(0x444445, 0.27);
const entrance = segment([600.97, 642.97], [568.2, 642.47]);
const podium = [
  [548.41, 753.95],
  [572.92, 754.35],
  [587.67, 753.35],
  [588.4, 710.97],
  [599.99, 711.03],
  [600.97, 642.97],
  [568.2, 642.47],
  [568.44, 704.44],
  [567.24, 708.39],
  [549.05, 708.14],
];
const upper = [
  [587.68, 752.71],
  [588.4, 710.97],
  [595.64, 710.93],
  [596.47, 649.27],
  [572.49, 648.96],
  [571.82, 709.72],
  [564.13, 710.59],
  [563.52, 752.11],
];
const bayCount = [7, 0, 10, 3, 10, 0, 7, 3];
const podiumZ = 19.5,
  lintel = 5.27,
  top = 49.4;
function ribs(f, a, b, z, h, d, count) {
  const pitch = (b - a) / count;
  for (let k = 0; k < count; k++) {
    const x = a + k * pitch;
    f.panel(x, x + pitch * 0.296, z, h, d, shade);
  }
}
// Each upper window sits inside a four-facet cast surround. Corners are
// mitred to the common rib between pairs. Side lights face the window
// across the fold. Avoid duplicating the back walls of adjoining rooms.
function folded(f, l, r, z, h) {
  const sill = z + 0.991,
    head = h - 0.435,
    w = r - l;
  const wing = Math.min(w * 0.231, 0.652),
    l1 = l + wing,
    r1 = r - wing;
  const p = (x, t) => f.at(x, t, -0.517);
  const front = (x, t) => f.at(x, t, -0.037);
  quad(front(r, z), front(l, z), p(l1, sill), p(r1, sill), white);
  quad(front(l, h), front(r, h), p(r1, head), p(l1, head), winter);
  quad(front(l, z), front(l, h), p(l1, head), p(l1, sill), winter);
  quad(front(r, h), front(r, z), p(r1, sill), p(r1, head), white);
  f.panel(l1, r1, sill, head, -0.521, glass);
  f.panel(l1 - 0.173, r1 + 0.173, sill - 0.041, head + 0.096, -1.517, screen);
  f.panel(l1, l1 + 0.046, sill, head, -0.51, metal);
  f.panel(r1 - 0.044, r1, sill, head, -0.51, metal);
  f.panel(l1, r1, sill, sill + 0.067, -0.498, metal);
  // A separate return closes the bay behind the glass at oblique angles.
  const z0 = p(l1, sill),
    z1 = p(r1, sill),
    z2 = p(r1, head),
    z3 = p(l1, head),
    q = f.n.scale(-1.004);
  for (const [a, b] of [
    [z0, z1],
    [z1, z2],
    [z2, z3],
    [z3, z0],
  ])
    quad(a, b, b.add(q), a.add(q), seam);
}
function towerSide(f, n) {
  const w = f.width,
    k = w / n;
  for (let i = 0; i < n; i++) {
    const a = i * k,
      b = a + k,
      c = (a + b) / 2;
    f.ledge(a + 0.024, a + 0.602, podiumZ, top, -0.626, 0.024, white);
    f.ledge(a + 0.05, a + 0.139, podiumZ, top, -0.061, 0.082, winter);
    f.ledge(b - 0.513, b - 0.027, podiumZ, top, -0.573, -0.03, white);
    f.panel(a, a + 0.031, podiumZ, top, -0.262, seam);
    f.panel(b - 0.038, b, podiumZ, top, -0.262, seam);
    f.ledge(c - 0.067, c + 0.081, podiumZ, top - 0.829, -0.363, 0.031, winter);
    f.ledge(a + 0.588, b - 0.502, top - 0.926, top, -1.021, 0.114, white);
    f.panel(a + 0.589, b - 0.502, podiumZ, top - 0.926, -1.542, screen);
    for (let j = 0; j < 8; j++) {
      const z = podiumZ + ((top - 0.926 - podiumZ) * j) / 8,
        h = podiumZ + ((top - 0.926 - podiumZ) * (j + 1)) / 8;
      folded(f, a + 0.589, c - 0.058, z, h);
      folded(f, c + 0.067, b - 0.504, z, h);
    }
  }
}
function lowerSide(f, n) {
  const w = f.width;
  for (let i = 0; i < n; i++) {
    const a = (w * i) / n,
      b = (w * (i + 1)) / n;
    f.ledge(a + 0.278, b - 0.311, lintel, podiumZ, -1.251, 0, sand);
    f.panel(a, b, lintel, podiumZ, -1.24, seam);
    if (n > 3) ribs(f, a + 0.305, b - 0.318, lintel, podiumZ, 0.01, 19);
    for (const z of [10.15, 15.009]) f.panel(a + 0.272, b - 0.309, z, z + 0.039, 0.013, shade);
  }
  const g = shift(f, -1.593);
  g.panel(0, w, -0.171, lintel, 0, brick);
  for (let j = 0; j < n; j++)
    f.ledge((w * (j + 0.5)) / n - 0.312, (w * (j + 0.5)) / n + 0.312, -0.121, lintel + 0.052, -1.685, -0.984, silt);
}
function stairs(x, u, y) {
  const p = oiseMain,
    h = stairTop(p);
  for (let i = 0; i < p.count; i++) {
    const a = y - i * p.tread,
      t = h - i * p.rise;
    B(x, a - p.tread, 0.067, u, a, t, brick);
    B(x, a - p.tread - 0.021, t - 0.059, u, a - p.tread + 0.103, t + 0.006, pale);
  }
  B(x, y - 0.006, 0.053, u, 644.004, h, brick);
}
function podiumSteps() {
  const h = stairTop(oiseMain),
    q = oiseRamp;
  stairs(569.16, 572.814, 642.329);
  stairs(oiseMain.x - oiseMain.half, oiseMain.x + oiseMain.half, oiseMain.y);
  stairs(596.02, 599.758, 642.993);
  for (const [x, u, t] of [
    [568.23, 569.15, 641.178],
    [572.821, 574.312, 641.125],
    [582.906, 584.821, 641.265],
    [593.833, 596.02, 641.429],
    [599.757, 600.993, 641.315],
  ]) {
    const y = x > 582 && x < 590 ? q.y : 644.061;
    B(x, t, 0.086, u, y, 1.143, sand);
    B(x - 0.027, t - 0.034, 1.111, u + 0.031, y + 0.006, 1.205, pale);
    B(x + 0.133, t + 0.117, 1.19, u - 0.135, y - 0.11, 1.214, seam);
  }
  const a = v(q.x, q.y, approach),
    b = v(q.end, q.y, h),
    d = v(0, q.north - q.y);
  quad(a, b, b.add(d), a.add(d), ash);
  B(q.end, q.y, 0.056, 584.823, q.north, h, brick);
  B(568.239, q.north, 0.032, 600.971, 648.013, h, brick);
  B(576.176, 641.974, 0.043, 582.933, q.y, 0.689, sand);
  B(574.323, q.north - 0.068, 0.098, 582.507, q.north, h + 0.162, ash);
  for (const depth of [0, q.north - q.y - 0.011]) {
    const p = a.add(v(depth > 0.5 ? 0 : 1.829, depth, 0.967)),
      r = b.add(v(0, depth, 0.967));
    const u = depth > 0.5 ? 0.84 : 0.863;
    rod(p, p.add(r.sub(p).scale(u)), 0.034, metal, 6);
    for (let i = 0; i <= 6; i++) {
      const t = p.add(r.sub(p).scale((i * u) / 6));
      rod(t, t.sub(v(0, 0, 0.994)), 0.027, metal, 5);
    }
  }
  for (const x of [583.872, 594.836]) {
    for (let i = 0; i < 4; i++) {
      const a = v(x, 641.834, 1.197 + i * 0.801),
        b = v(x, 641.822, 2.164 + i * 0.779);
      rod(a, b, 0.639 - i * 0.092, new M(i % 2 ? 0x4a632f : 0x395333, 0.0217), 7, 0.285 - i * 0.065);
    }
  }
  // City circle-and-post stands separate the sidewalk from the curb.
  for (const x of [571.801, 578.912, 588.344, 590.257, 592.529, 597.223]) {
    const y = 638.173 + (x - 571.8) * 0.016;
    rod(v(x, y, 0.11), v(x, y, 1.21), 0.041, metal, 6);
    const p = (i) => v(x + 0.294 * Math.cos((i * Math.PI) / 6), y, 0.783 + 0.294 * Math.sin((i * Math.PI) / 6));
    for (let i = 0; i < 12; i++) rod(p(i), p(i + 1), 0.022, metal, 5);
  }
}
function mainDoor() {
  const f = entrance,
    h = stairTop(oiseMain);
  // On Bloor the first and last of the five ribbed concrete panels are
  // narrower. The gaps remain open to the recessed dark construction joint.
  const ends = [0, 5.181, 12.692, 20.034, 27.658, f.width];
  for (let i = 0; i < 5; i++) {
    const a = ends[i] + (i === 0 ? 0 : 0.323),
      b = ends[i + 1] - (i === 4 ? 0 : 0.312);
    f.ledge(a, b, lintel, podiumZ, -1.274, 0.026, sand);
    f.panel(ends[i], ends[i + 1], lintel, podiumZ, -1.253, shade);
    ribs(f, a + 0.032, b - 0.025, lintel, podiumZ, 0.037, Math.round((b - a) / 0.094));
    for (const z of [10.116, 14.893]) f.panel(a, b, z, z + 0.052, 0.048, seam);
    if (i === 4) {
      const ochre = new M(0xd96a45, 0.36);
      for (const [u, t] of [
        [0, 0.09],
        [0, 0.166],
        [0, 0.232],
        [0.049, 0.239],
        [-0.049, 0.24],
        [0.078, 0.241],
        [-0.078, 0.241],
      ])
        letters(f, 'OISE', (a + b) * 0.5 + u, 5.991, 4.047, 1.272, t, t < 0.22 ? clad : ochre);
    }
    for (let j = 0; j < 12; j++) {
      const x = a + 0.143 + ((b - a - 0.29) * j) / 11;
      rod(
        f.at(x, podiumZ - 0.014, -0.092),
        f.at(x + (x - 16) * 0.009, podiumZ + 1.513 - 0.268 * Math.cos(x * 0.31), -0.445),
        0.081,
        blaze,
        5,
      );
    }
  }
  f.ledge(0, f.width, lintel, lintel + 0.318, -4.964, 0.025, pale);
  B(567.79, 641.811, 0.452, 568.933, 642.227, 4.198, clad);
  for (const [j, t] of [...'OISE'].entries()) letters(f, t, 32.604, 3.171 - j * 0.601, 0.464, 0.49, 0.854, pale);
  B(558.634, 642.093, 0.049, 568.21, 647.921, 0.173, ash);
  B(564.726, 648.227, 0.132, 568.421, 697.711, 1.113, brick);
  for (const [a, b, h] of [
    [0.43, 10.92, 1.49],
    [10.94, 18.76, 2.12],
    [19.51, 25.51, 1.36],
    [25.728, 37.281, 2.41],
    [39.142, 47.394, 1.794],
  ])
    place(v(566.603, 648.414), v(0, 1), () => shrubs(a, b, 0.213, 0.968, h));
  for (const y of [648.24, 658.27, 665.33, 674.37, 687.18, 694.669])
    B(564.011, y, 0.193, 564.199, y + 0.133, 2.518, screen);
  for (const h of [1.337, 2.421]) B(564.038, 648.289, h, 564.128, 694.711, h + 0.043, screen);
  for (let y = 648.301; y < 694.68; y += 0.184) B(564.051, y, 0.103, 564.083, y + 0.032, 2.479, screen);
  const g = segment([600.724, 647.357], [568.419, 647.357]);
  for (const x of [1.237, 5.139, 12.712, 20.055, 27.647, 31.572]) {
    for (const [d, b] of [
      [x === 20.055 || x === 12.712 ? -1.726 : 0.106, 0.337],
      [-3.757, 0.625],
    ]) {
      f.ledge(x - b, x + b, 0.043, lintel, -0.781 + d, d, sand);
      ribs(f, x - b, x + b, 0.067, lintel, d + 0.016, Math.round((2 * b) / 0.104));
    }
  }
  g.panel(0, 4.444, -0.192, lintel, 0, brick);
  g.panel(27.381, g.width, -0.192, lintel, 0, brick);
  for (const [a, b, door] of [
    [4.435, 12.096, false],
    [12.096, 19.443, true],
    [19.443, 27.381, false],
  ]) {
    reveal(g, a, b, h, lintel, {
      frame: metal,
      plane: -0.192,
      glass: glazing(-6),
      depth: 3.764,
      divisions: door ? 6 : 4,
      transom: 0.741,
      blind: false,
      sill: false,
    });
    g.ledge(a, b, 3.112, 3.469, -0.18, -0.016, clad);
    if (!door) g.ledge(a, b, h, 0.998, -0.199, -0.056, brick);
    else
      for (const x of [a + 0.919, (a + b) / 2, b - 0.922])
        for (const s of pair)
          rod(g.at(x + s * 0.131, 1.344, 0.051), g.at(x + s * 0.131, 1.965, 0.051), 0.037, pale, 6);
    emitter(g.at((a + b) / 2, 4.468, 1.662), 4.748, 2.455, 0xffe5c5, 4);
  }
  letters(g, '252 BLOOR STREET WEST', 23.247, 3.208, 4.113, 0.178, 0.014, pale);
  letters(g, 'ONTARIO INSTITUTE FOR STUDIES IN EDUCATION', 15.734, 3.204, 5.962, 0.171, 0.017, pale);
  for (const x of [3.72, 8.997, 16.31, 23.35, 29.87]) f.ledge(x - 0.54, x + 0.54, 5.138, 5.249, -2.778, -2.408, lamp);
  for (const x of [568.611, 600.466]) B(x, 642.907, 0.114, x + 0.181, 647.459, lintel, sand);
}
export function oise(f, z, h) {
  const w = f.width;
  // The core emerges beside and above the main slab. Its windowless
  // returns also face the TTC bus loop. No rows of apartment windows.
  const outside = f.o.x > 594.1 || f.at(w, 0).x > 594.1;
  const sill = outside ? podiumZ : top;
  f.panel(0, w, sill, h, 0, winter);
  if (w > 0.876) {
    const n = Math.ceil(w / 0.861);
    for (let j = 0; j < n; j++) {
      const x = (w * (j + 0.5)) / n;
      f.panel(x - 0.018, x + 0.018, sill, h, 0.014, shade);
    }
    if (w > 3.2) f.ledge(0.56, w - 0.56, top + 0.766, h - 0.633, -0.143, 0.043, clad);
  }
  f.ledge(0, w, h - 0.126, h + 0.073, -0.183, 0.147, screen);
}
export function oiseBuilding() {
  mainDoor();
  podiumSteps();
  for (let i = 0; i < podium.length; i++) {
    if (i === 5) continue;
    const a = podium[i],
      b = podium[(i + 1) % podium.length],
      f = segment(a, b);
    if (i === 4 || i === 6) {
      lowerSide(f, i === 4 ? 11 : 10);
      continue;
    }
    if (i === 2) {
      f.panel(0, f.width, -0.166, podiumZ, 0, sand);
      for (let j = 0; j < 7; j++) f.ledge(j * 5.826, j * 5.826 + 0.471, 0.06, podiumZ, -0.15, 0.169, winter);
      continue;
    }
    if (f.width > 8) lowerSide(f, Math.max(2, Math.round(f.width / 6.13)));
    else f.panel(0, f.width, -0.161, podiumZ, 0, sand);
  }
  plate(podium, podiumZ, silt);
  plate(podium, lintel, ash, true);
  for (let i = 0; i < upper.length; i++) {
    const f = segment(upper[i], upper[(i + 1) % upper.length]);
    if (!bayCount[i]) f.panel(0, f.width, podiumZ, top, 0, winter);
    else if (i === 2) {
      const g = shift(f, 0, 12.938, f.width);
      towerSide(g, 8);
      f.panel(0, 12.938, podiumZ, top, -0.578, screen);
    } else towerSide(f, bayCount[i]);
  }
  plate(upper, top, white);
  for (const [x, y, u, t] of [
    [574.08, 685.191, 592.875, 685.791],
    [588.992, 669.072, 595.468, 669.501],
  ]) {
    B(x, y, 49.411, u, t, 49.623, winter);
  }
  for (let j = 0; j < 3; j++) {
    const y = 700.962 + j * 3.109;
    B(589.989, y, 54.449, 593.83, y + 2.412, 54.781, metal);
    rod(v(591.861, y + 1.271, 54.737), v(591.861, y + 1.271, 55.236), 1.004, silt, 10, 0.784);
  }
  B(568.239, 651.461, 0.009, 600.883, 651.913, lintel, brick);
  B(550.568, 710.221, 0.027, 586.109, 752.695, lintel, shade);
  B(570.69, 652.146, 0.073, 596.781, 712.13, lintel, shade);
  B(601.139, 652.873, 0.053, 603.572, 699.773, 0.742, brick);
  B(603.223, 652.848, 0.617, 603.631, 699.784, 0.922, ash);
  place(v(602.124, 652.898), v(0, 1), () => {
    for (const [a, b, h] of [
      [0.35, 9.086, 1.241],
      [11.61, 19.865, 1.792],
      [20.843, 26.358, 1.514],
      [27.368, 31.392, 2.814],
      [33.499, 46.093, 1.549],
    ])
      shrubs(a, b, 0, 0.718, h);
  });
}
