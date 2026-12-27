// Lawson Centre for Sustainability, Trinity College. OpenStreetMap way
// 1545519650 supersedes the unbuilt 2025 footprint. Use the late 2026
// RDHA, university and Doublespace photos for the finished elevations.
// Earlier elevations in City file 158494 inform heights and service faces.
import { block } from '../../../../engine/geometry/context.js';
import {
  group,
  B,
  M,
  rod,
  quad,
  v,
  Z,
  plate,
  segment,
  shift,
  letters,
  emitter,
  light,
  metal,
  ash,
  reveal,
  lamp,
  pair,
} from '../park-east/common.js';
import { glazing } from '../interiors.js';
import { lawsonDoor, stairTop } from '../../../../simulation/campus/park-west.js';
import { lawsonLandscape } from './lawson-garden.js';

const cream = new M(0xc7b195, 0.0215),
  stone = new M(0xcabca5, 0.0216),
  course = new M(0xc5aa8f, 0.0215),
  seam = new M(0xac967c, 0.0216),
  sky = new M(0x61777e, 0.346),
  zinc = new M(0x716152, 0.397),
  timber = new M(0xc29565, 0.0218),
  bronze = new M(0x52433a, 0.361),
  brass = new M(0xa49378, 0.33),
  copper = new M(0xa78e7a, 0.339),
  flooring = new M(0xc2b19e, 0.0214),
  earth = new M(0x524734, 0.0217);
const darkGlass = glazing(-6),
  eave = 15.77,
  low = 14.467,
  doorZ = stairTop(lawsonDoor),
  cap = 4.657;
const west = [
  [601.36, 417.89],
  [650.68, 417.76],
  [664.71, 417.73],
  [664.85, 407.6],
  [672.13, 407.59],
  [672.12, 410.96],
  [739.18, 410.89],
  [740.74, 410.89],
  [740.79, 412.73],
  [740.83, 414.22],
  [753.04, 414.05],
  [753.27, 396.29],
  [717.64, 396.56],
  [715.27, 396.54],
  [712.83, 396.55],
  [712.79, 393.77],
  [676.12, 394.1],
  [674.91, 394.11],
  [673.57, 394.13],
  [673.67, 367.13],
  [669.36, 367.17],
  [660.51, 367.26],
  [654.18, 367.31],
  [654.17, 401.75],
  [601.4, 401.45],
];
const side = (a, b) => segment(west[a], west[b]);
function crown(f, h) {
  const w = f.width;
  f.panel(0, w, h - 0.539, h, 0.013, course);
  for (let t = 0.098; t < w - 0.085; t += 0.17) f.panel(t, t + 0.029, h - 0.538, h - 0.011, 0.019, seam);
  f.ledge(-0.019, w + 0.02, h - 0.028, h + 0.052, -0.328, 0.05, zinc);
  f.ledge(-0.014, w + 0.02, h - 0.594, h - 0.518, -0.191, 0.027, stone);
}
const studyGlow = new M(0xb5a685, -1.184);
function splayedGlass(f, a, b, t, h, wide, suite) {
  const plane = wide ? -0.337 : -0.246;
  reveal(f, a, b, t, h, {
    plane,
    depth: 1.722,
    transom: 0,
    frame: bronze,
    blind: !!suite,
    sill: false,
    tint: wide ? 0x564c3e : 0x353d3c,
  });
  f.ledge(a - 0.047, b + 0.047, t - 0.081, t + 0.023, plane, 0.071, brass);
  f.panel(a, b, h - 0.046, h, plane + 0.006, bronze);
  // Head reveal and projecting sill. The residential lights have a
  // warm desk return and blind set well behind each single sheet.
  if (suite) {
    f.ledge(a + 0.017, b - 0.013, t + 0.236, t + 0.298, plane - 1.283, plane - 0.632, timber);
    f.panel(a + 0.034, a + 0.132, t + 0.297, h - 0.035, plane - 0.474, timber);
    if (suite === 'L' || suite === 's') {
      f.panel(a + 0.038, b - 0.038, t + 0.309, h - 0.098, plane - 1.685, studyGlow);
      f.panel(b - 0.224, b - 0.106, t + 0.304, t + 0.563, plane - 0.81, cream);
      f.panel(a + 0.157, a + 0.423, t + 0.302, t + 0.693, plane - 0.937, zinc);
    }
  }
  if (wide && !suite) {
    const w = b - a;
    f.panel(a + w * 0.689, a + w * 0.731, t, h, plane + 0.023, brass);
    f.panel(a, a + 0.031, t, h, plane + 0.081, timber);
  }
}
// Width classes taken from the two court photographs. Narrower lights
// alternate with square lights. Some have a deeper polished metal sill.
function band(f, z, h, keys, lo, hi, left = 0.264, right = 0.264, suites = false) {
  const step = (f.width - left - right) / keys.length;
  f.panel(0, left, z, h, 0, cream);
  f.panel(f.width - right, f.width, z, h, 0, cream);
  for (const [i, k] of [...keys].entries()) {
    const a = left + i * step,
      b = a + step,
      x = (a + b) / 2 + (suites ? (k === 's' ? -0.167 : k === 'W' ? 0.161 : 0) : 0);
    if (k === '-') {
      f.panel(a, b, z, h, 0, cream);
      continue;
    }
    const wide = k === 'L' || k === 'W',
      r = Math.min(step * 0.369, wide ? 0.819 : k === 'm' ? 0.602 : 0.469);
    const sill = lo + (k === 'W' ? 0.278 : k === 's' ? 0.078 : 0);
    f.panel(a, b, z, sill, 0, cream);
    f.panel(a, b, hi, h, 0, cream);
    f.panel(a, x - r, sill, hi, 0, cream);
    f.panel(x + r, b, sill, hi, 0, cream);
    splayedGlass(f, x - r, x + r, sill, hi, wide, suites ? k : null);
    if (k === 'W') f.panel(x - r, x + r, sill - 0.242, sill - 0.078, 0.008, brass);
  }
}
function residence(f, rows, h, ground = true) {
  if (ground) {
    f.ledge(0.013, f.width - 0.015, 0.139, 0.379, -0.035, 0.038, stone);
    for (let x = 0.316; x < f.width - 0.262; x += 1.313) f.panel(x, x + 0.103, 0.217, 0.254, 0.051, zinc);
  }
  const z0 = ground ? -0.165 : cap;
  const floor = ground ? [z0, 3.648, 6.871, 10.109, h] : [cap, 7.723, 10.794, h];
  for (let j = 0; j < rows.length; j++) {
    const z = floor[j],
      t = floor[j + 1];
    const lo = ground && j === 0 ? 0.804 : z + 0.539;
    band(f, z, t, rows[j], lo, lo + 1.975, 0.248, 0.241, ground);
    if (j > 0) f.panel(0, f.width, z - 0.021, z + 0.014, 0.007, seam);
  }
  crown(f, h);
}
function arcaded(f, n, z = 0.187, door = -1, deep = 1.034, open = false) {
  const w = f.width,
    k = w / n;
  for (let j = 0; j < n; j++) {
    const a = j * k,
      b = a + k,
      entry = j === door;
    const low = entry ? z : open ? 0.402 : 0.714;
    f.ledge(a, a + 0.39, -0.148, 3.537, -deep, 0.046, stone);
    f.ledge(b - 0.386, b, -0.148, 3.537, -deep, 0.053, stone);
    for (let t = 0.411; t < 3.44; t += 0.426) {
      f.panel(a, a + 0.39, t, t + 0.027, 0.057, seam);
      f.panel(b - 0.386, b, t, t + 0.027, 0.059, seam);
    }
    f.ledge(a + 0.356, b - 0.355, -0.13, low, -deep, 0.047, stone);
    f.ledge(a + 0.356, b - 0.355, low - 0.039, low + 0.013, -deep, 0.103, light);
    const g = shift(f, -deep, a + 0.341, b - 0.341);
    reveal(g, 0, g.width, low, 3.541, {
      plane: -0.046,
      frame: bronze,
      depth: open ? 4.45 : 2.314,
      glass: darkGlass,
      divisions: entry ? 2 : 1,
      transom: entry ? 0.811 : 0,
      blind: false,
      sill: false,
      tint: 0x302d29,
    });
    if (open && !entry) {
      g.panel(0.036, g.width - 0.036, 0.843, 1.056, -1.218, timber);
      g.ledge(0.142, g.width - 0.162, 2.803, 2.862, -2.619, -2.447, lamp);
      for (const x of [0.264, g.width - 0.432]) g.ledge(x, x + 0.087, low, 1.209, -1.344, -1.001, bronze);
    }
    g.ledge(0, g.width, 3.475, 3.614, -0.102, deep + 0.068, timber);
    if (entry)
      for (const s of pair)
        rod(
          g.at(g.width * 0.5 + s * 0.109, low + 0.839, 0.073),
          g.at(g.width * 0.5 + s * 0.109, low + 1.441, 0.073),
          0.026,
          brass,
          6,
        );
  }
  f.ledge(0, w, 3.513, cap, -deep - 0.169, 0.094, cream);
  f.panel(0, w, 3.667, 4.186, 0.106, stone);
  for (let i = 0.057; i < w; i += 0.159) f.panel(i, i + 0.039, 3.666, 4.188, 0.114, seam);
  f.ledge(-0.012, w + 0.014, cap - 0.127, cap + 0.028, -0.084, 0.137, brass);
}
function westAcademic() {
  const f = side(24, 0),
    w = f.width;
  // West-facing sets, expressed as measured fractions of the brick face
  // from the June 2026 postcard. The wide lights change position on each
  // floor. The eight windows above the canopy include corner study nooks.
  const rows = [
    [
      [0.047, 0.081],
      [0.102, 0.211],
      [0.237, 0.271],
      [0.298, 0.357],
      [0.39, 0.467],
      [0.503, 0.602],
      [0.643, 0.675],
      [0.711, 0.779],
    ],
    [
      [0.219, 0.327],
      [0.369, 0.405],
      [0.439, 0.475],
      [0.505, 0.579],
      [0.619, 0.653],
      [0.693, 0.799],
      [0.832, 0.862],
      [0.892, 0.964],
    ],
    [
      [0.052, 0.161],
      [0.183, 0.218],
      [0.255, 0.329],
      [0.369, 0.404],
      [0.444, 0.55],
      [0.572, 0.637],
      [0.676, 0.708],
      [0.747, 0.783],
    ],
  ];
  let z = cap;
  for (let j = 0; j < 3; j++) {
    const t = j === 2 ? eave : z + 3.157,
      lo = z + 0.294,
      hi = z + 2.467;
    f.panel(0, w, z, lo, 0, cream);
    f.panel(0, w, hi, t, 0, cream);
    let a = 0;
    for (const [r, l] of rows[j].slice().reverse()) {
      const l0 = 1 - l,
        r0 = 1 - r;
      // The camera sees the start of this Front on its right.
      f.panel(a, l0 * w, lo, hi, 0, cream);
      splayedGlass(f, l0 * w, r0 * w, lo, hi, false);
      a = r0 * w;
    }
    f.panel(a, w, lo, hi, 0, cream);
    z = t;
  }
  crown(f, eave);
  const g = shift(f, -1.831);
  const c = lawsonDoor.y - f.o.y;
  const l = c - 1.913,
    r = c + 1.913;
  g.panel(0, l, -0.164, 3.804, 0, brass);
  g.panel(r, w, -0.164, 3.804, 0, brass);
  for (const x of [l, r, r + 1.309, r + 2.83, r + 4.264, r + 5.571])
    if (x < w) g.ledge(x - 0.026, x + 0.026, doorZ, 3.84, -0.026, 0.022, zinc);
  g.panel(l, r, -0.172, doorZ, 0, brass);
  reveal(g, l, r, doorZ, 3.802, {
    plane: -0.167,
    depth: 4.28,
    divisions: 4,
    frame: bronze,
    glass: darkGlass,
    transom: 0.804,
    blind: false,
    sill: false,
  });
  for (const s of pair) rod(g.at(c + 0.137 * s, 1.722, 0.036), g.at(c + 0.137 * s, 2.253, 0.036), 0.024, zinc, 7);
  letters(g, '25', r + 4.858, 2.258, 0.328, 0.271, 0.039, metal);
  letters(g, 'ARTHUR SCACE ACADEMIC BUILDING', r + 2.129, 2.313, 4.349, 0.131, 0.041, metal);
  f.ledge(0, w, 3.772, cap, -2.089, 0.559, cream);
  f.ledge(0, w, 3.696, 3.791, -1.966, 0.578, zinc);
  for (let t = 0; t < w; t += 0.16) f.panel(t, t + 0.037, 3.851, 4.547, 0.571, seam);
  for (const x of [c - 1.496, c + 1.496, c + 4.466]) {
    f.ledge(x - 0.303, x + 0.302, 3.645, 3.744, -0.946, -0.716, lamp);
    emitter(f.at(x, 3.632, -0.846), 3.427, 2.099, 0xffeac5, 4);
  }
  // The arcade returns past the corner toward the existing GIT lobby.
  const stoneEnd = shift(f, 0, 0, 4.738);
  arcaded(stoneEnd, 2, doorZ, -1, 1.835, true);
  const lobby = segment([601.448, 393.193], [601.409, 401.454]);
  arcaded(lobby, 3, 0.181, 0, 1.639, true);
  B(601.419, 393.179, 4.44, 607.947, 401.456, 4.669, stone);
  const returnFace = segment([607.926, 393.198], [601.423, 393.198]);
  arcaded(returnFace, 2, 0.18, 0, 0.487, true);
  for (const x of [603.092, 604.971, 606.851]) B(x, 397.928, 0.17, x + 0.151, 401.445, 3.67, stone);
  B(603.961, 393.041, 0.118, 609.837, 398.674, 0.176, flooring);
  B(601.717, 396.129, 0.109, 602.826, 401.526, 0.604, stone);
  B(601.837, 396.233, 0.584, 602.674, 401.457, 0.651, earth);
  block(603.248, 393.598, 607.68, 401.565);
  B(601.36, 417.68, 0.061, 603.82, 417.89, 3.802, stone);
}
function stairCourt() {
  const p = lawsonDoor,
    h = doorZ,
    l = p.y - p.half,
    r = p.y + p.half;
  B(p.x, l, 0.038, 603.844, r, h, flooring);
  for (let j = 0; j < p.count; j++) {
    const a = p.x - p.tread * j,
      t = h - p.rise * j;
    B(a - p.tread, l, 0.068, a, r, t - 0.038, ash);
    B(a - p.tread - 0.019, l - 0.014, t - 0.046, a, r + 0.017, t, light);
  }
  for (const y of [l + 0.196, p.y - 1.114, p.y + 1.116, r - 0.203]) {
    const a = v(p.x - p.count * p.tread, y, 1.102),
      b = v(p.x, y, h + 0.926);
    rod(a, b, 0.026, brass, 7);
    rod(a, a.sub(Z.scale(0.929)), 0.027, brass, 6);
    rod(b, b.sub(Z.scale(0.928)), 0.027, brass, 6);
  }
  B(595.931, 405.886, 0.029, 599.198, 418.295, 0.173, flooring);
  B(599.209, r, 0.098, 601.568, 421.342, 0.894, stone);
  B(599.227, 397.562, 0.151, 599.687, l, 0.849, stone);
  B(597.901, r + 0.043, 0.112, 599.443, 420.978, 1.378, stone);
  const sign = segment([597.872, r + 0.068], [597.872, 421.047]);
  letters(sign, 'LAWSON CENTRE', 3.725, 0.884, 4.538, 0.326, 0.022, metal);
  letters(sign, 'FOR SUSTAINABILITY', 3.465, 0.423, 5.096, 0.311, 0.026, metal);
  for (const y of [0.271, 0.601, 0.839, 1.127]) sign.panel(0.141, sign.width - 0.01, y, y + 0.023, 0.004, seam);
  const y0 = 396.42,
    y1 = l;
  // A narrow planted ramp rises beside the skirting to the first landing.
  const a = v(599.69, y0, 0.177),
    b = v(599.69, y1, h);
  quad(a, a.add(v(1.625, 0)), b.add(v(1.625, 0)), b, light);
  quad(v(599.69, y0, 0.097), v(599.69, y1, 0.097), b, a, ash);
  B(599.7, 394.611, 0.053, 603.019, y0, 0.178, flooring);
  B(601.303, y0, 0.034, 601.407, 401.614, 0.602, stone);
}
function northSide() {
  const f = side(0, 2);
  band(f, cap, 7.835, 'LmmssLmssWmmsmWLsmmWm', 5.025, 7.091);
  band(f, 7.835, 11.112, 'LssmmWmLsmWsWsmLmssmL', 8.361, 10.315);
  band(f, 11.112, eave, 'LmmssLmssWmmsmWLsmmWm', 11.577, 13.72);
  crown(f, eave);
  f.ledge(0, 7.213, -0.063, cap, -0.376, 0.042, stone);
  f.panel(7.213, f.width, -0.162, 0.517, 0, stone);
  reveal(f, 7.213, 48.129, 0.519, 3.636, {
    frame: bronze,
    plane: -0.264,
    depth: 2.647,
    divisions: 23,
    transom: 0.774,
  });
  f.panel(48.128, f.width, 0.517, cap, 0, course);
  f.ledge(7.209, 48.146, 3.633, cap, -0.266, 0.067, cream);
  for (let i = 0; i < 8; i++) f.ledge(7.142 + i * 5.82, 7.486 + i * 5.82, 0.173, cap, -0.436, 0.093, stone);
  // Opposite side looks across the theatre roof and the shaded west lawn.
  const g = side(23, 24);
  residence(g, ['smLsmWsmmWmssmmLsL', 'msWmLsmmsWWsLsmmms', 'WLmmmsmLssWsLmsmsW'], eave, false);
  arcaded(g, 14, 0.167, 3, 0.563);
  const returns = side(2, 3);
  returns.panel(0, returns.width, -0.162, eave, 0, cream);
  crown(returns, eave);
  const b = side(3, 4);
  b.panel(0, b.width, -0.173, eave, 0, course);
  crown(b, eave);
}
function hall() {
  // The central bar steps back towards Trinity on three faces. The ground
  // arcade is framed in rough stone. The upper seminar room has a copper
  // rainscreen and a long horizontal light at the rooftop farm.
  const east = side(18, 19),
    south = side(19, 22),
    court = side(22, 23);
  arcaded(east, 10, 0.172, 7, 1.416, true);
  arcaded(south, 5, 0.171, 2);
  arcaded(court, 9, 0.17, 5, 1.517, true);
  const body = [
    [655.178, 401.749],
    [672.267, 401.726],
    [672.267, 370.223],
    [655.178, 370.223],
  ];
  const terrace = [
    [654.18, 402.056],
    [673.581, 402.11],
    [673.671, 367.132],
    [654.184, 367.307],
  ];
  plate(terrace, cap + 0.004, flooring);
  const tops = [
    [655.642, 408.123],
    [671.953, 408.124],
    [671.953, 374.578],
    [655.642, 374.578],
  ];
  for (let i = 1; i < 4; i++) {
    const f = segment(body[i], body[(i + 1) % 4]);
    const a = i === 1 ? 'sWmsmLLmLsmLLmm' : i === 3 ? 'LLmmsWmLLsLmLsL' : 'ssLmLsmWm',
      b = i === 2 ? 'sLmmsss' : i === 1 ? 'ssssssLLmLms' : 'sWsssWsWsmWs';
    band(f, cap, 7.553, a, 5.172, 6.915);
    band(f, 7.553, 10.982, b, 8.151, 9.716);
    crown(f, 10.982);
  }
  plate(body, 10.978, flooring);
  for (let i = 0; i < 4; i++) {
    const g = segment(tops[i], tops[(i + 1) % 4]),
      w = g.width;
    const left = i === 2 ? 0.992 : 4.982,
      right = w - (i === 2 ? 1.024 : 5.694);
    g.panel(0, left, 10.856, eave, 0, copper);
    g.panel(right, w, 10.859, eave, 0, copper);
    g.panel(left, right, 10.853, 11.313, 0, copper);
    g.panel(left, right, 13.644, eave, 0, copper);
    reveal(g, left, right, 11.312, 13.671, {
      frame: brass,
      plane: -0.163,
      depth: 3.61,
      divisions: Math.ceil((right - left) / 1.079),
      blind: false,
    });
    for (let t = 0.195; t < w; t += 0.493) {
      const inside = t > left && t < right;
      g.panel(t, t + 0.041, inside ? 13.634 : 10.978, eave, 0.017, zinc);
    }
    g.ledge(0, w, eave - 0.117, eave + 0.072, -0.167, 0.165, zinc);
  }
  plate(tops, eave, ash);
  for (const y of [367.301, 370.373]) {
    B(657.209, y, 4.689, 664.716, y + 0.033, 5.635, glazing(-8));
    B(657.11, y, 5.574, 664.717, y + 0.067, 5.654, zinc);
  }
  const bridge = segment([664.771, 407.601], [673.596, 407.578]);
  bridge.panel(0, bridge.width, cap, 10.964, 0, cream);
}
function residenceWing() {
  const eastGarden = side(15, 18),
    entry = side(12, 14),
    eastBlock = side(11, 12),
    eastTip = side(10, 11);
  residence(eastGarden, ['smLmssmLsmLsms', 'msLmWsmLmsWmss', 'sWmLsmLsWmsmmW', 'mLsWsmmLsmmLsm'], eave);
  residence(eastBlock, ['LsmsLmssLsmssm', 'WsmLsWmssmLmms', 'LsmsLmssLsmssm', 'LsmmWssmWsmssm'], low);
  residence(eastTip, ['Lsm-sL', 'WsL-sW', 'LmW-Ls', 'mLs-sm'], low);
  residence(side(9, 10), ['ssWm', 'mssW', 'sWss', 'Lmms'], low);
  const right = side(7, 9);
  right.panel(0, right.width, -0.125, low, 0, cream);
  crown(right, low);
  const g = side(5, 7),
    north = shift(g, 0, 0, 40.718),
    lower = shift(g, 0, 40.718, g.width);
  residence(north, ['sLmsmmLssWLmsm', 'mssWmsLmLWmssL', 'LsWLmsssLsmLsm', 'smWmsLmssLmsmm'], eave);
  residence(lower, ['sWLm-msWm', 'msWL-sWLm', 'LsWm-msmW', 'mssL-WsmW'], low);
  const back = side(4, 5);
  back.panel(0, back.width, -0.142, eave, 0, cream);
  crown(back, eave);
  const door = entry.width * 0.5;
  reveal(entry, 0.042, entry.width - 0.052, 0.165, 3.289, {
    frame: brass,
    plane: -0.418,
    glass: darkGlass,
    depth: 3.412,
    divisions: 4,
    transom: 0.802,
    blind: false,
    sill: false,
  });
  entry.ledge(0, entry.width, 3.256, 3.591, -0.389, 0.112, brass);
  for (const [z, t, k] of [
    [3.574, 6.871, 'sm'],
    [6.871, 10.109, 'ms'],
    [10.109, low, 'sm'],
  ])
    band(entry, z, t, k, z + 0.536, z + 2.519, 0.151, 0.173, true);
  crown(entry, low);
  entry.ledge(-0.077, entry.width + 0.082, 3.184, 3.386, -0.583, 0.449, zinc);
  for (const x of [0.036, entry.width - 0.198]) entry.ledge(x, x + 0.164, -0.076, 3.194, -0.508, 0.163, stone);
  for (const x of [0.917, entry.width - 0.932]) entry.ledge(x - 0.091, x + 0.109, 3.177, 3.189, -0.137, 0.082, lamp);

  for (const s of pair)
    rod(entry.at(door + 0.129 * s, 0.94, -0.247), entry.at(door + 0.129 * s, 1.461, -0.247), 0.03, zinc, 6);
  emitter(entry.at(door, 3.129, -0.091), 3.912, 2.682, 0xffe2b9, 4);
  // Shallow corner return and a raised roof over the farm, visible from
  // the lower part of the residential street.
  const ret = side(14, 15);
  ret.ledge(0, ret.width, -0.181, eave, -0.183, 0.048, stone);
  const lowerRoof = [
    [712.802, 410.943],
    [740.74, 410.89],
    [740.83, 414.22],
    [753.04, 414.05],
    [753.27, 396.29],
    [712.83, 396.55],
  ];
  const higherRoof = [
    [664.781, 407.601],
    [672.134, 407.588],
    [672.112, 410.96],
    [712.836, 410.939],
    [712.815, 393.771],
    [664.773, 394.123],
  ];
  plate(lowerRoof, low, seam);
  plate(higherRoof, eave, stone);
  B(712.484, 396.38, low - 0.113, 712.846, 410.952, eave, cream);
}
export function lawson() {
  group('Lawson Centre for Sustainability / residence, academic wing and rooftop farm');
  westAcademic();
  stairCourt();
  northSide();
  hall();
  residenceWing();
  plate(
    [
      [601.364, 417.887],
      [664.727, 417.731],
      [664.854, 401.748],
      [601.395, 401.463],
    ],
    eave,
    stone,
  );
  for (const a of [
    [603.413, 401.816, 664.502, 417.602],
    [654.477, 367.615, 673.211, 402.361],
    [673.016, 394.247, 712.659, 410.881],
    [712.862, 396.71, 753.11, 410.823],
    [740.951, 410.79, 752.846, 413.984],
  ])
    block(...a);
  lawsonLandscape();
}
