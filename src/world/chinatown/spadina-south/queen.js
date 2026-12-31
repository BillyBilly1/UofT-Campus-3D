import { gourmand } from './gourmand.js';
// Queen West. The two street elevations of a corner are continuous at
// the measured mitre. Clockwise positions of every sign and corner detail
// follow the CCW outline when seen from the public pavement.
import {
  B,
  v,
  quad,
  panel,
  roofPanel,
  pole,
  rod,
  letters,
  roundel,
  glass,
  windowGlass,
  cream,
  tin,
  cast,
  slate,
  iron,
  oak,
  daylight,
  bronze,
  section,
  lamp,
} from './kit.js';
import {
  paint,
  chalk,
  limestone,
  gunmetal,
  brass,
  black,
  milk,
  redOak,
  mould,
  sill,
  surround,
  chamber,
  flutes,
  courses,
  coping,
  utility,
  scupper,
  springDoor,
  litCase,
  nozzle,
  curved,
} from './joinery.js';
import { millWindow, ventilator, stool, factoryBay } from './lofts.js';
import { bevel, bottles, booth, showcase, portal, orange, lemon, ruby, deep, sea, prussian, sage } from './display.js';
import { fittings, florist } from './fittings.js';
import { shops } from './retail.js';
import { apartment } from './centre.js';
const ox = paint(0x8b4134, 0.0215),
  penny = paint(0x914736, 0.0215),
  red = paint(0xad2629),
  ink = paint(0x262320),
  milkstone = paint(0xc7bbad, 0.0214),
  sand = paint(0xbda17e, 0.0214),
  charcoal = paint(0x343236, 0.0215),
  chestnut = paint(0x603b29, 0.0218),
  peat = paint(0x64402d, 0.0215);
const evergreen = paint(0x254134, 0.359),
  bronzed = paint(0x6a4730, 0.441),
  ash = paint(0x91796b, 0.0214),
  amber = paint(0xffcf40, -1.423),
  gilt = paint(0xfad28c, -1.417);
const blackTile = paint(0x232631, 0.0215),
  stone = paint(0xc3b295, 0.0214);
function golden(x, y, z, s) {
  for (let side of [-1, 1]) {
    const point = (q, r, d) =>
      v(
        x + s * (side * 0.191 + r * Math.cos((q * Math.PI) / 20)),
        y + d,
        z + s * (-0.358 + 0.713 * Math.sin((q * Math.PI) / 20)),
      );
    for (let j = 0; j < 20; j++) {
      const a = point(j, 0.246, 0),
        b = point(j + 1, 0.246, 0),
        c = point(j + 1, 0.151, 0),
        d = point(j, 0.151, 0);
      quad(a, b, c, d, amber);
      quad(a, point(j, 0.246, 0.094), point(j + 1, 0.246, 0.094), b, lemon);
      quad(d, c, point(j + 1, 0.151, 0.094), point(j, 0.151, 0.094), lemon);
    }
  }
}
function dinerWindow(a, b, x, lower, h, door) {
  const l = a + 0.173,
    r = b - 0.178;
  chamber(l, r, lower, h, 0, 3.553, oak, peat, ash, slate);
  mould(a, l, -0.131, 0.094, lower, h, ink);
  mould(r, b, -0.138, 0.098, lower, h, ink);
  if (door) {
    portal(l, r, lower, h, x - 0.928, x + 0.926, 0.341, black, '160', 0.473);
    B(x - 0.584, 2.31, lower + 0.073, x + 0.563, 2.623, lower + 1.941, black);
    panel(x - 0.518, x + 0.531, 2.296, lower + 0.526, lower + 1.863, daylight);
    for (let i = 0; i < 2; i++)
      for (let j = 0; j < 3; j++) {
        const u = x - 0.241 + 0.478 * i,
          z = lower + 0.78 + j * 0.413;
        roundel(u, 2.288, z, 0.113, [orange, ruby, sage][j], 10);
        panel(u - 0.157, u + 0.136, 2.284, z - 0.159, z - 0.126, ink);
      }
  } else {
    const s = lower + 0.364;
    panel(l, r, 0.214, s, h, lower > 1 ? windowGlass : glass);
    surround(l + 0.038, r - 0.041, s + 0.029, h - 0.042, 0.131, 0.27, gunmetal, 0.046);
    mould(l, r, -0.132, 0.259, lower, s, peat);
    mould(l, r, 0.112, 0.273, h - 0.359, h - 0.314, ink);
    mould(x - 0.037, x + 0.038, 0.116, 0.256, s, h, ink);
    booth(x, 2.369, lower + 0.016, r - l - 0.151, red, redOak);
    B(x - 0.04, 1.359, lower + 0.016, x + 0.046, 1.613, lower + 0.749, tin);
    B(x - 0.681, 1.202, lower + 0.709, x + 0.676, 1.977, lower + 0.818, milk);
    for (let i of [-1, 1]) {
      rod(v(x + i * 0.414, 1.537, lower + 0.822), v(x + i * 0.414, 1.537, lower + 0.995), 0.052, red, 7, 0.076);
      pole(x + i * 0.414, 1.537, lower + 0.989, lower + 1.012, 0.081, cream, 7);
    }
    B(x - 0.166, 1.353, lower + 0.823, x + 0.148, 1.577, lower + 0.967, lemon);
    if (r - l > 1.858) stool(x + 0.173, 0.924, lower, ink);
    pole(x, 1.821, h - 0.408, h, 0.017, black, 5);
    rod(v(x, 1.821, h - 0.581), v(x, 1.821, h - 0.397), 0.167, daylight, 9, 0.082);
  }
}
import {arcadeBounds} from '../../../simulation/spadina-arcade.js';
import {spadinaArcade} from './spadina-arcade.js';
function mcd(k, w, h, run) {
  if (k !== 3 && k !== 4) return false;
  const q = k === 3;
  const left = 0,
    right = q ? w : w * run[0][0];
  const n = q ? 4 : 3;
  for (let i = 0; i < n; i++) {
    const l = (right * i) / n,
      r = (right * (i + 1)) / n,
      x = (l + r) / 2;
    dinerWindow(l, r, x, 0.16, 3.177, q ? i === 1 : i === 2);
    dinerWindow(l, r, x, 4.484, 7.083, false);
    if (i === 0 || i === n - 1) {
      for (let u of [l + 0.032, r - 0.314]) {
        B(u, -0.274, 0.151, u + 0.284, 0.096, 4.328, chestnut);
        flutes(u, u + 0.281, 0.416, 3.022, -0.284, 5, chestnut, peat);
        B(u - 0.027, -0.298, 0.167, u + 0.306, 0.098, 0.392, cast);
      }
    }
  }
  mould(left, right, -0.399, 0.061, 3.133, 4.114, gunmetal);
  mould(left, right, -0.467, 0.022, 3.039, 3.162, red);
  mould(left, right, -0.352, 0.082, 4.111, 4.497, chalk);
  mould(left, right, -0.451, 0.068, 7.054, 7.498, chalk);
  mould(left, right, -0.31, 0.11, 7.498, h, gunmetal);
  for (let u = 0.237; u < right; u += 1.147) panel(u, u + 0.026, -0.315, 7.523, h, tin);
  letters(
    'McDonald’s',
    right * (q ? 0.612 : 0.49),
    -0.508,
    3.634,
    Math.min(7.38, right * 0.649),
    0.623,
    milk,
    0,
    0.106,
  );
  for (let u of [q ? 1.561 : right - 1.042]) {
    mould(u - 0.708, u + 0.711, -0.506, -0.226, 3.017, 4.329, red);
    golden(u, -0.619, 3.706, 1.085);
  }
  const x = q ? right - 1.593 : 1.593;
  if (!q) {
    B(-0.516, -0.511, 7.472, 0.124, 0.073, 10.03, red);
    B(-0.561, -0.561, 10.019, 0.153, 0.093, 10.144, slate);
    B(-0.396, -0.393, 3.167, 0.131, 0.094, 4.114, gunmetal);
    B(-0.446, -0.452, 7.056, 0.099, 0.05, 7.49, chalk);
    B(-0.348, -0.347, 4.112, 0.101, 0.087, 4.484, chalk);
  }
  B(x - 1.653, -0.516, 7.472, x + 1.657, 0.112, 10.03, red);
  B(x - 1.711, -0.562, 10.019, x + 1.708, 0.137, 10.143, slate);
  golden(x, -0.61, 8.797, 1.791);
  for (let z of [3.293, 6.911])
    B(q ? right - 0.251 : -0.248, -0.261, z - 0.133, q ? right + 0.231 : 0.217, 0.241, z + 0.051, tin);
  lamp(right * 0.615, -0.323, 2.971, 4.232, 3.911, 0xffd388);
  if (!q) {
    B(0,-1.27,.002,right,.061,.138,cast);
    spadinaArcade();
    let l=right;
    for(let j=1;j<arcadeBounds.length;j++){
      const r=arcadeBounds[j];
      const bays = j === 1 ? 2 : j === 2 ? 3 : 2;
      for (let i = 0; i < bays; i++)
        millWindow(
          l + (i * (r - l)) / bays,
          l + ((i + 1) * (r - l)) / bays,
          4.076,
          h - 0.32,
          j === 1 ? ash : j === 2 ? ox : peat,
          gunmetal,
          j === 2 ? 1 : 2,
          i + j,
          'ocho',
          j === 2 ? 0.259 : 0,
        );
      panel(l, r, 0, h - 0.338, h, peat);
      coping(l, r, h, j === 1 ? ash : peat, j === 2 ? limestone : tin);
      l = r;
    }
  }
  return true;
}
function ant(x, y, z, size, angle) {
  // Painted white-metal insects carried on standoffs. Separate segments
  // and six jointed legs retain the shadow silhouette at grazing angles.
  const p = (dx, dz, out = 0) =>
    v(
      x + size * (dx * Math.cos(angle) - dz * Math.sin(angle)),
      y - out,
      z + size * (dx * Math.sin(angle) + dz * Math.cos(angle)),
    );
  for (let [a, b, r] of [
    [-0.611, -0.168, 0.159],
    [-0.136, 0.14, 0.117],
    [0.169, 0.355, 0.131],
  ]) {
    rod(p(a, 0), p((a + b) / 2, 0), r * size * 0.47, milk, 8, r * size);
    rod(p((a + b) / 2, 0), p(b, 0), r * size, milk, 8, r * size * 0.351);
  }
  for (let j of [-1, 0, 1])
    for (let side of [-1, 1]) {
      const a = p(j * 0.106, 0),
        b = p(j * 0.297, side * 0.192, 0.121),
        c = p(j * 0.411 - 0.093, side * 0.374, -0.107);
      rod(a, b, 0.023 * size, milk, 5);
      rod(b, c, 0.018 * size, cream, 5);
      if (j === 1) rod(p(0.357, 0.062 * side), p(0.627, 0.236 * side), 0.014 * size, milk, 4);
    }
  rod(p(0, 0), p(0, 0, -0.28), 0.057, iron, 5);
}
function cameronHouse(k, w, h, run) {
  if (k !== 1 && k !== 2) return false;
  const main = k === 1,
    deli = main ? w * run[0][0] : 0,
    b = 4.051;
  if (main) {
    section(v(0, 0), v(deli, 0), (s) => shops(s, b, [[1, ...run[0].slice(1)]], 140800, ox));
    const x = (deli + w) / 2,
      a = deli + 0.141,
      r = w - 0.144;
    chamber(a, r, 0.152, 3.524, 0, 4.327, oak, deep, ox, black);
    mould(deli, a, -0.093, 0.374, 0.119, b, gunmetal);
    mould(r, w, -0.096, 0.382, 0.121, b, gunmetal);
    mould(a, x - 1.012, -0.029, 0.077, 0.135, 3.523, teal);
    mould(x + 1.071, w - 1.553, -0.031, 0.078, 0.132, 3.523, teal);
    mould(x - 1.017, x + 1.079, -0.027, 0.081, 0.151, 0.786, deep);
    mould(x - 1.017, x + 1.071, -0.032, 0.086, 2.451, 3.531, teal);
    panel(x - 1.012, x + 1.071, 0.127, 0.785, 2.457, glass);
    surround(x - 1.008, x + 1.067, 0.781, 2.456, 0.062, 0.169, ink, 0.064);
    mould(x - 0.044, x + 0.041, 0.074, 0.179, 0.792, 2.451, ink);
    booth(x, 2.431, 0.167, 2.314, deep, bronze);
    B(x - 0.812, 1.624, 0.177, x + 0.832, 2.073, 0.93, chestnut);
    bottles(x - 0.421, x + 0.648, 1.775, 0.926, 4, [bronze, sea, prussian], true);
    springDoor(w - 1.575, r, 0.379, 0.17, 2.632, deep, '408');
    mould(w - 1.579, r, -0.103, 0.393, 2.629, 3.516, teal);
    // Curtain folds and a brass horn form an original non-figurative mural.
    flutes(a, x - 1.029, 0.207, 3.449, -0.073, 11, deep, paint(0x934338));
    const u = deli + 1.223;
    rod(v(u - 0.741, -0.163, 0.844), v(u + 0.544, -0.184, 2.685), 0.097, brass, 8, 0.376);
    for (let t of [0.687, 0.872, 1.028]) B(u - 0.312, -0.304, t + 0.084, u + 0.732, -0.132, t + 0.233, brass);
    B(deli, -0.327, 3.435, w, 0.061, b, black);
    letters('CAMERON HOUSE', x, -0.401, 3.764, r - a - 0.173, 0.403, gilt, 0, 0.071);
    lamp(x + 0.133, -0.18, 3.341, 3.993, 3.737, 0xffd692);
  } else {
    const n = 5;
    for (let i = 0; i < n; i++) {
      const a = (w * i) / n,
        r = (w * (i + 1)) / n,
        x = (a + r) / 2;
      if (i === 1 || i === 4) {
        chamber(a + 0.286, r - 0.282, 0.159, 3.324, 0, 3.319, slate, bronze, ox, black);
        for (let u of [a, r - 0.287]) courses(u, u + 0.293, 0.144, b, -0.161, 0.317, ox);
        springDoor(a + 0.32, r - 0.321, 0.663, 0.178, 3.228, black, i === 1 ? '408' : '', true);
        B(a + 0.249, -0.473, 0.142, r - 0.225, 0.711, 0.221, cast);
        mould(a + 0.243, r - 0.238, -0.387, 0.027, 3.22, b, black);
        if (i === 1) letters('CAMERON', x, -0.452, 3.613, r - a - 0.622, 0.27, gilt, 0, 0.056);
        B(x - 1.038, 2.671, 0.156, x + 1.024, 3.221, 2.571, deep);
        litCase(a + 0.085, a + 0.577, -0.182, 1.079, 'LIVE');
      } else if (i === 2) {
        panel(a, r, 0, 0.119, b, teal);
        for (let j = 0; j < 9; j++) {
          const u = a + 0.311 + j * 0.339,
            z = 0.798 + (j % 3) * 0.218;
          rod(v(u, -0.103, 0.144), v(u, -0.103, z), 0.049, brass, 6);
          roundel(u, -0.137, z, 0.151, gilt, 12, 0.107);
        }
        for (let u of [a + 0.923, r - 0.971]) litCase(u - 0.511, u + 0.513, -0.158, 1.587, 'LIVE MUSIC');
      } else millWindow(a, r, 0.113, b, ox, iron, 2, i, 'lozenge', 0.181);
    }
    scupper(w - 0.187, -0.203, h);
    nozzle(w - 0.482, -0.368, 0.776);
  }
  const n = main ? 4 : 6;
  for (let i = 0; i < n; i++) {
    const a = (i * w) / n,
      r = ((i + 1) * w) / n,
      x = (a + r) / 2;
    for (let j = 0; j < 3; j++) {
      const dz = (h - b - 0.622) / 3,
        z = b + dz * j;
      const skin = main && i < 2 ? ox : warm;
      millWindow(a + 0.316, r - 0.31, z, z + dz, skin, black, 1, i + 3 * j, 'lozenge', 0.223);
      panel(a, a + 0.317, 0, z, z + dz, skin);
      panel(r - 0.311, r, 0, z, z + dz, skin);
      const top = z + dz - 0.48;
      const d = (r - a) * 0.297;
      mould(x - 0.119, x + 0.117, -0.204, 0.036, top - 0.062, top + 0.183, sand);
      mould(a, r, -0.055, 0.022, z + 0.097, z + 0.192, stone);
      if (i === n - 1 || i === 0) courses(i ? r - 0.304 : a, i ? r : a + 0.304, z, z + dz, -0.129, 0.266, stone, warm);
    }
    panel(a, r, 0, h - 0.631, h, warm);
  }
  for (let [x, z, s, a] of main
    ? [
        [w - 0.873, 10.957, 0.886, 0.82],
        [deli + 0.484, 6.773, 0.721, -0.776],
        [deli + 2.283, 8.121, 1.511, -0.723],
        [w - 0.477, 6.657, 0.782, 0.629],
      ]
    : [
        [1.095, 6.156, 1.093, 0.762],
        [2.806, 9.513, 0.816, 0.123],
        [7.277, 10.751, 1.186, -0.858],
        [9.794, 7.204, 1.343, -0.927],
        [12.844, 5.061, 0.953, 0.492],
        [13.964, 6.841, 0.776, 0.787],
      ])
    ant(x, -0.389, z, s, a);
  coping(0, w, h, ink, warm);
  mould(0, w, -0.248, 0.04, b - 0.05, b + 0.117, ink);
  return true;
}
const teal = paint(0x15434a),
  warm = paint(0xa26d4c, 0.0215);
function horseshoe(w, h, run) {
  const a = w * run[0][0],
    b = w * run[1][0],
    x = (a + b) / 2,
    top = 3.798;
  for (let [l, r, i] of [
    [0, a, 0],
    [b, w, 2],
  ])
    section(v(l, 0), v(r, 0), (s) => shops(s, top, [[1, ...run[i].slice(1)]], 141423, warm));
  chamber(a + 0.16, b - 0.167, 0.157, 3.101, 0, 4.422, chestnut, deep, ink, slate);
  for (let u of [a, b - 0.172]) courses(u, u + 0.174, 0.126, top, -0.114, 0.412, ash);
  const radius = 1.531;
  springDoor(x - radius, x + radius, 0.207, 0.157, 3.137, ink, '', true);
  for (let d of [-1, 1]) {
    const u = x + d * 0.121;
    pole(u, -0.098, 0.372, 2.744, 0.031, brass, 6);
    for (let h of [0.821, 2.048]) rod(v(u, -0.106, h), v(u, 0.194, h), 0.019, brass, 6);
    const l = d > 0 ? x + radius : a + 0.163,
      r = d > 0 ? b - 0.177 : x - radius;
    panel(l, r, 0.181, 0.145, 3.12, glass);
    mould(l, r, -0.152, 0.212, 0.139, 0.687, black);
    surround(l + 0.043, r - 0.044, 0.682, 3.081, 0.067, 0.199, black, 0.047);
    for (let i = 0; i < 2; i++) {
      const v0 = (l + r) / 2 - 0.481 + i * 0.961,
        z = i === 1 ? 0.966 : 1.411;
      B(v0 - 0.396, 0.089, z, v0 + 0.392, 0.216, z + 1.094, i ? deep : ink);
      letters(i ? 'MUSIC' : 'LIVE', v0, 0.064, z + 0.863, 0.641, 0.147, i ? cream : amber, 0);
      roundel(v0, 0.052, z + 0.516, 0.176, i ? brass : milk, 12);
      for (let j = 0; j < 2; j++)
        panel(v0 - 0.241, v0 + 0.237, 0.036, z + 0.111 + j * 0.101, z + 0.147 + j * 0.093, cream);
    }
    stool((l + r) / 2, 1.864, 0.158, black);
  }
  B(a + 0.167, 3.309, 0.157, b - 0.169, 4.266, 1.101, deep);
  B(a + 0.145, 3.213, 1.087, b - 0.141, 4.266, 1.226, oak);
  bottles(a + 0.261, b - 0.219, 3.541, 1.226, 15, [bronze, sea, deep, prussian], true);
  mould(a, b, -0.307, 0.016, 3.009, top, ink);
  letters('HORSESHOE TAVERN', x, -0.387, 3.437, b - a - 0.504, 0.486, gilt, 4, 0.077);
  mould(a, b, -0.451, 0.024, 3.018, 3.112, black);
  for (let i = 0; i < 29; i++) roundel(a + 0.107 + ((b - a - 0.214) * i) / 28, -0.461, 3.063, 0.024, daylight, 7);
  lamp(x, -0.318, 2.927, 4.267, 3.319, 0xffd6a7);
  for (let i = 0; i < 6; i++)
    millWindow(
      (w * i) / 6,
      (w * (i + 1)) / 6,
      top,
      h - 0.355,
      i === 0 ? ox : i === 5 ? charcoal : peat,
      gunmetal,
      i === 1 ? 1 : 2,
      2 * i + 1,
      'ocho',
      i % 2 ? 0.117 : 0,
    );
  panel(0, w, 0, h - 0.369, h, peat);
  coping(0, w, h, ink, stone);
  utility(a - 0.23, -0.337, 0.731);
}
function finial(x, y, z, s) {
  pole(x, y, z, z + 0.147 * s, 0.192 * s, evergreen, 8);
  rod(v(x, y, z + 0.139 * s), v(x, y, z + 0.431 * s), 0.129 * s, evergreen, 8, 0.075 * s);
  bevel(x, y, z + 0.401 * s, 0.113 * s, 0.234 * s, brass, 8);
  pole(x, y, z + 0.618 * s, z + 0.879 * s, 0.027 * s, evergreen, 6);
}
function oddfellows(l, r, h, reverse) {
  const w = r - l,
    n = reverse ? 4 : 5;
  const base = 3.944;
  const crown = 11.461;
  for (let j = 0; j < n; j++) {
    const a = l + (j * w) / n,
      b = l + ((j + 1) * w) / n,
      x = (a + b) / 2;
    const corner = j === (reverse ? n - 1 : 0);
    for (let f = 0; f < 2; f++) {
      const dz = (crown - base - 0.624) / 2,
        z = base + dz * f,
        t = z + dz;
      const p = x - (corner ? 0.833 : 0.673),
        q = x + (corner ? 0.833 : 0.673);
      const s = z + 0.489,
        head = t - 0.371;
      panel(a, b, 0, z, s, penny);
      panel(a, p, 0, s, head, penny);
      panel(q, b, 0, s, head, penny);
      panel(a, b, 0, head, t, penny);
      chamber(p, q, s, head, 0, 1.569, oak, paint(0x504643, 0.3794), ox, slate);
      panel(p, q, 0.213, s, head, windowGlass);
      const mat = corner ? evergreen : gunmetal;
      surround(p + 0.04, q - 0.04, s + 0.041, head - 0.031, 0.107, 0.26, mat, 0.052);
      mould(p, q, 0.071, 0.211, head - 0.543, head - 0.481, mat);
      mould(x - 0.046, x + 0.043, 0.081, 0.229, s, head, mat);
      // 163 Spadina, first storey over the entrance. Two separate bays
      // contain the jewellery counters and the work light. Keep both
      // window openings and do not put display cases on the pavement.
      if (!reverse && f === 0 && j >= n - 2) {
        B(p+.064,.588,s+.003,q-.064,1.377,s+.355,black);
        B(p+.044,.559,s+.342,q-.044,1.414,s+.395,brass);
        if (j === n-1) {
          panel(p+.07,q-.07,.613,s+.396,s+1.022,glass);
          for(const a of [p+.083,q-.083])pole(a,.611,s+.387,s+1.053,.017,brass,6);
          B(p+.063,.587,s+1.017,q-.059,1.365,s+1.054,brass);
          for(const [c,m]of [[x-.297,chalk],[x+.275,iron]]){
            rod(v(c,1.052,s+.396),v(c,1.052,s+.837),.194,m,9,.119);
            for(const d of [-1,1])rod(v(c+d*.145,1.01,s+.794),v(c,.847,s+.561),.011,brass,5);
            roundel(c,.834,s+.55,.035,milk,7);
          }
        }else{
          roundel(x+.1,1.498,s+1.094,.424,brass,16);
          roundel(x+.1,1.486,s+1.094,.394,tin,16);
          for(const u of [p+.119,q-.121])B(u-.028,1.451,s+.534,u+.028,1.566,s+1.739,daylight);
          pole(x-.226,.833,s+.391,s+.722,.025,brass,6);
          rod(v(x-.226,.833,s+.718),v(x-.226,.833,s+.944),.147,cream,9,.087);
        }
      }
      if (corner) {
        for (let u of [p - 0.108, q + 0.105]) {
          mould(u - 0.097, u + 0.098, -0.179, 0.067, s - 0.076, head, mat);
          flutes(u - 0.089, u + 0.091, s + 0.069, head - 0.127, -0.191, 3, evergreen, bronze);
          mould(u - 0.141, u + 0.144, -0.242, 0.089, head - 0.173, head - 0.031, mat);
        }
        const apex = v(x, -0.262, head + 0.49),
          left = v(p - 0.317, -0.262, head),
          right = v(q + 0.317, -0.262, head);
        quad(left, right, apex, apex, evergreen);
        rod(left, apex, 0.075, evergreen, 4);
        rod(apex, right, 0.075, evergreen, 4);
        mould(p - 0.313, q + 0.307, -0.265, 0.067, head - 0.06, head + 0.067, mat);
        roundel(x, -0.31, head + 0.216, 0.089, bronze, 10);
      } else curved(p - 0.091, q + 0.099, head - 0.106, 0.133, -0.091, 0.11, 0.167, ox, redOak, 11);
      sill(p - 0.093, q + 0.097, s, mat, 0.184);
      panel(p + 0.031, p + 0.163, 0.561, s, head, cream);
      B(x - 0.437, 0.969, s, x + 0.42, 1.383, s + 0.263, walnut);
      if ((j + f) % 3 === 1) B(x - 0.273, 0.891, s + 0.267, x + 0.269, 1.105, s + 0.546, milk);
      if (f === 1) {
        mould(a, b, -0.171, 0.113, z - 0.041, z + 0.097, ox);
        for (let u = a + 0.046; u < b - 0.067; u += 0.181) panel(u, u + 0.071, -0.113, z + 0.116, z + 0.213, limestone);
      }
    }
    panel(a, b, 0, crown - 0.631, crown, penny);
    for (let u = a + 0.069; u < b - 0.063; u += 0.257)
      mould(u, u + 0.139, -0.234, 0.01, crown - 0.571, crown - 0.342, evergreen);
    const u = reverse ? b - 0.13 : a + 0.13;
    for (let z of [crown - 0.918, crown - 0.746, crown - 0.565, crown - 0.389])
      mould(u - 0.113, u + 0.119, -0.32, 0.071, z, z + 0.142, evergreen);
    if (corner) for (let q of [a + 0.182, b - 0.181]) finial(q, 0.165, crown + 0.181, 0.98);
  }
  coping(l, r, crown, evergreen, bronzed);
  if (!reverse) {
    const depth = 16.497;
    roofPanel(l, r, 0.035, depth, crown, slate);
    section(v(r, 0), v(r, depth), (s) => panel(0, s, 0, h, crown, ox));
    section(v(r, depth), v(l, depth), (s) => panel(0, s, 0, h, crown, penny));
    const cx = 1.712,
      cy = 1.729;
    const metal = paint(0x527567, 0.493);
    B(0.043, 0.043, crown - 0.112, 3.466, 3.479, crown + 0.293, evergreen);
    B(-0.082, -0.082, crown + 0.237, 3.595, 3.589, crown + 0.327, black);
    for (let u of [0.192, 3.312])
      for (let q of [0.191, 3.321]) {
        B(u - 0.191, q - 0.162, crown + 0.281, u + 0.189, q + 0.149, crown + 0.824, ox);
        B(u - 0.252, q - 0.211, crown + 0.786, u + 0.245, q + 0.207, crown + 0.883, evergreen);
        finial(u, q, crown + 0.873, 0.89);
      }
    const at = (i, r, z) => v(cx + r * Math.cos((i * Math.PI) / 6), cy + r * Math.sin((i * Math.PI) / 6), crown + z);
    const steps = [
      [1.709, 0.329],
      [1.581, 0.803],
      [1.171, 1.481],
      [0.726, 2.172],
      [0.401, 2.93],
      [0.181, 3.817],
    ];
    for (let i = 0; i < 12; i++)
      for (let j = 0; j < 5; j++) {
        const a = at(i, ...steps[j]),
          b = at(i + 1, ...steps[j]),
          c = at(i + 1, ...steps[j + 1]),
          d = at(i, ...steps[j + 1]);
        quad(a, b, c, d, metal);
        rod(a, d, 0.03, evergreen, 4);
      }
    finial(cx, cy, crown + 3.767, 1.416);
    for (let x of [6.664, 10.317]) {
      B(x, 10.981, crown, x + 0.673, 11.754, crown + 1.763, ox);
      B(x - 0.072, 10.919, crown + 1.729, x + 0.747, 11.804, crown + 1.856, limestone);
      for (let u of [x + 0.157, x + 0.514]) pole(u, 11.438, crown + 1.847, crown + 2.167, 0.119, bronzed, 8);
    }
  }
}
const walnut = paint(0x684934, 0.0218);
function tim(l, r, reverse) {
  const x = (l + r) / 2;
  const a = l + 0.318,
    b = r - 0.317,
    door = reverse ? b - 2.134 : a + 0.461;
  chamber(a, b, 0.158, 3.101, 0, 4.58, oak, chestnut, ox, slate);
  portal(a, b, 0.164, 3.09, door, door + 1.692, 0.253, ink, '441', 0.52);
  for (let u of [l, b]) {
    courses(u, u + 0.319, 0.127, 3.891, -0.181, 0.336, sand, cream);
    mould(u - 0.106, u + 0.417, -0.245, 0.08, 2.788, 3.114, ash);
  }
  const u = reverse ? a + 0.31 : door + 2.109,
    p = reverse ? door - 0.241 : b - 0.273;
  if (reverse) {
    const end=p-1.497;
    B(u,1.203,.158,end,1.973,.656,chestnut);
    // Low pastry trays, the top tray returned to the coffee station.
    panel(u,end,1.127,.65,1.391,glass);
    for(const p of [u,end])B(p-.018,1.113,.641,p+.019,1.753,1.414,tin);
    for(const h of [.656,.983,1.382]){
      B(u,1.131,h,end,1.784,h+.024,tin);
      if(h>1.31)continue;
      const count=h>.8?6:8;
      for(let k=0;k<count;k++){
        const x=u+(end-u)*(k+.5)/count;
        B(x-.18,1.185,h+.024,x+.18,1.619,h+.048,cream);
        if(k===3&&count===8)continue;
        if(k<2&&count===6){
          for(const x0 of [x-.086,x+.082]){
            rod(v(x0,1.308,h+.048),v(x0,1.308,h+.152),.061,oak,7,.076);
            pole(x0,1.308,h+.151,h+.196,.078,chestnut,8);
          }
        }else if(k>4){
          B(x-.15,1.222,h+.048,x+.147,1.495,h+.129,chestnut);
          B(x-.148,1.219,h+.129,x+.145,1.499,h+.152,cream);
        }else{
          pole(x,1.352,h+.048,h+.141,.133,oak,10);
          pole(x,1.352,h+.139,h+.164,.116,k===2?cream:chestnut,10);
          pole(x,1.352,h+.162,h+.166,.041,walnut,6);
        }
      }
    }
    B(u+.043,1.199,1.355,end-.038,1.278,1.382,daylight);
    B(end+.043,1.312,.158,p,1.957,1.023,oak);
    B(end+.02,1.227,1.003,p+.017,2.01,1.092,cream);
    B(p-1.231,1.487,1.091,p-1.058,1.701,1.447,iron);
    B(p-1.411,1.381,1.266,p-.862,1.509,1.652,black);
    panel(p-1.364,p-.917,1.37,1.296,1.617,slate);
    for(const [d,h,m] of [[.632,1.374,ruby],[.389,1.431,cream],[.154,1.317,chestnut]]){
      pole(p-d,1.512,1.092,h,.081,m,8);
      pole(p-d,1.512,h,h+.024,.087,milk,8);
    }
    B(u,3.051,.158,p,3.877,1.162,black);
    const q=u+.374;
    B(q,3.087,1.159,q+1.082,3.697,1.794,tin);
    for(const z of [1.268,1.533]){
      panel(q+.076,q+1.007,3.071,z,z+.192,charcoal);
      B(q+.095,3.013,z+.154,q+.989,3.119,z+.19,bronze);
    }
    B(q+1.442,3.128,1.161,q+2.427,3.718,1.609,chestnut);
    for(const d of [1.63,2.201]){
      pole(q+d,3.362,1.609,1.981,.142,black,8);
      pole(q+d,3.362,1.971,2.019,.146,tin,8);
      pole(q+d,3.056,1.176,1.328,.079,ruby,8);
    }
    for(const d of [2.974,3.424]){
      pole(q+d,3.403,1.162,1.729,.183,tin,10);
      pole(q+d,3.403,1.718,1.795,.198,black,10);
      B(q+d-.029,3.137,1.309,q+d+.031,3.287,1.386,iron);
    }
    B(u+.071,2.661,2.139,p-.054,2.936,2.817,walnut);
    for(const [l,r,m] of [[u+.147,q+1.193,cream],[q+1.291,q+2.853,ruby],[q+2.952,p-.144,cream]]){
      panel(l,r,2.654,2.204,2.754,m);
      for(let i=0;i<3;i++)panel(l+.1,r-.161-.123*i,2.648,2.276+.112*i,2.291+.112*i,m===ruby?cream:charcoal);
    }
    for(const x of [u+.173,p-.141])B(x-.031,2.726,2.812,x+.028,2.793,3.101,iron);
    B(u+.106,2.59,2.801,p-.121,2.68,2.852,daylight);
  } else {
    booth((u + p) / 2, 3.312, 0.151, p - u, deep, walnut);
    for (let j = 0; j < 4; j++) {
      const q = u + ((p - u) * (j + 0.5)) / 4;
      pole(q, 2.372, 0.158, 0.869, 0.057, tin, 6);
      pole(q, 2.372, 0.847, 0.921, 0.482, oak, 11);
      stool(q, 1.52, 0.164, redOak);
      pole(q, 2.264, 0.918, 1.091, 0.076, ruby, 8);
      pole(q, 2.264, 1.091, 1.121, 0.083, milk, 8);
      rod(v(q, 2.372, 2.261), v(q, 2.372, 2.561), 0.184, brass, 8, 0.062);
      pole(q, 2.372, 2.556, 3.113, 0.018, ink, 5);
    }
  }
  mould(l, r, -0.289, 0.042, 3.041, 3.944, ink);
  mould(l, r, -0.338, 0.027, 3.071, 3.151, evergreen);
  letters('Tim Hortons', x, -0.368, 3.483, r - l - 1.843, 0.493, paint(0xe03c35, -1.41), 5, 0.076);
  mould(l, r, -0.371, 0.043, 3.864, 3.971, evergreen);
  lamp(x, -0.219, 2.983, 4.638, 3.637, 0xffdeae);
}
function aloette(l, r, top) {
  const sections = [0, 0.167, 0.343, 0.519, 0.653, 0.837, 1];
  for (let i = 0; i < sections.length - 1; i++) {
    const a = l + (r - l) * sections[i],
      b = l + (r - l) * sections[i + 1],
      x = (a + b) / 2;
    const left = a + 0.246,
      right = b - 0.236;
    const door = i === 3 || i === 5;
    const s = door ? 0.17 : 0.754;
    chamber(left, right, s, 3.141, 0, 3.619, chestnut, i === 5 ? black : bronze, charcoal, slate);
    mould(a, left, -0.152, 0.272, 0.139, top, blackTile);
    mould(right, b, -0.151, 0.278, 0.134, top, blackTile);
    mould(left, right, -0.15, 0.134, 3.124, top, blackTile);
    if (door) {
      springDoor(left + 0.049, right - 0.051, 0.491, s, 3.117, ink, '163');
      B(left + 0.097, -0.42, 0.14, right - 0.092, 0.672, 0.179, slate);
      for (let j = 0; j < 6; j++)
        B(left + 0.036, 1.411 + 0.301 * j, 0.154, right - 0.021, 1.742 + 0.301 * j, 0.264 + 0.146 * j, ink);
      if (i === 5) litCase(left - 0.496, left - 0.012, -0.232, 1.194, 'ALO', brass);
    } else {
      mould(left, right, -0.149, 0.136, 0.136, s, blackTile);
      panel(left, right, 0.213, s, 3.131, glass);
      surround(left + 0.044, right - 0.046, s + 0.043, 3.082, 0.11, 0.254, black, 0.049);
      mould(left, right, 0.073, 0.278, 2.764, 2.808, black);
      booth(x, 2.261, s, right - left - 0.114, deep, brass);
      B(x - 0.473, 1.246, s + 0.183, x + 0.467, 1.949, s + 0.255, milk);
      for (let p of [x - 0.23, x + 0.227]) {
        pole(p, 1.671, s + 0.256, s + 0.276, 0.152, cream, 10);
        pole(p + 0.164, 1.466, s + 0.263, s + 0.42, 0.039, tin, 6);
      }
      pole(x, 1.477, 2.419, 3.184, 0.011, brass, 5);
      bevel(x, 1.477, 2.249, 0.137, 0.226, daylight, 8);
    }
  }
  const x = r - 0.307;
  for (let u of [l + 0.116, r - 0.826]) mould(u, u + 0.143, -0.245, 0.012, 0.125, top, blackTile);
  B(x - 0.939, -0.547, 2.714, x + 0.151, -0.114, 3.013, chalk);
  letters('aloette', x - 0.392, -0.563, 2.857, 0.853, 0.131, black, 5, 0.013);
  section(v(x + 0.156, -0.547), v(x + 0.156, -0.119), (s) =>
    letters('aloette', s * 0.5, -0.014, 2.865, 0.361, 0.084, black, 5, 0.012),
  );
  nozzle(x - 0.066, -0.448, 0.571);
}
function timCorner(k, w, h, run) {
  const side = k === 7;
  if (!side && k !== 0) return false;
  const b = side ? w * 0.45 : w * 0.35;
  if (side) {
    section(v(0, 0), v(b, 0), (s) => shops(s, 3.943, [[1, ...run[0].slice(1)]], 137000, ox));
    tim(b, w, true);
    oddfellows(0, w, h, true);
  } else {
    tim(0, b, false);
    section(v(b, 0), v(w * 0.52, 0), (s) => shops(s, 3.944, [[1, ...run[1].slice(1)]], 137000, penny));
    oddfellows(0, w * 0.52, h, false);
    aloette(w * 0.52, w, 3.944);
    for (let j = 0; j < 5; j++)
      millWindow(w * (0.52 + j * 0.096), w * (0.616 + j * 0.096), 3.944, h - 0.253, penny, iron, 2, j, 'ocho', 0.179);
    panel(w * 0.52, w, 0, h - 0.276, h, penny);
    coping(w * 0.52, w, h, ox, black);
  }
  return true;
}
function morgan(k, w, h, run, exposure) {
  const front = k === 3,
    turn = k === 4;
  if (!front && !turn && k !== 6 && k !== 1) return false;
  const n = front ? 5 : turn ? 4 : k === 6 ? 8 : 11;
  const base = 4.667;
  if (front) {
    const edge = w * run[0][0];
    section(v(0, 0), v(edge, 0), (s) => shops(s, base, [[1, ...run[0].slice(1)]], 136444, stone));
    gourmand(edge, w, base);
  }
  for (let i = 0; i < n; i++) {
    const a = (i * w) / n,
      b = ((i + 1) * w) / n,
      x = (a + b) / 2;
    const blocked = exposure((i + 0.5) / n);
    if (!front) {
      if (turn && i === 1) {
        chamber(a + 0.196, b - 0.207, 0.159, 3.779, 0, 4.314, cream, granite, pewter, limestone);
        portal(a + 0.194, b - 0.206, 0.161, 3.776, x - 1.144, x + 1.141, 0.728, tin, '152');
        for (let u of [a, b - 0.211]) courses(u, u + 0.202, 0.121, base, -0.164, 0.587, sand);
        mould(a + 0.183, b - 0.189, -0.716, 0.029, 3.463, base, stone);
        letters('152', x, -0.773, 3.988, 1.273, 0.406, ink, 4, 0.045);
        B(a + 0.633, 3.328, 0.141, b - 0.619, 4.211, 1.254, redOak);
        for (let u of [a + 0.524, b - 0.517]) florist(u, 1.434, 0.157, 6, true);
      } else if (turn && i === 0) factoryBay(a, b, 0.15, base, stone, 'coffee', i, '', 0);
      else if (blocked > base) panel(a, b, 0, 0.147, base, stone);
      else {
        // The last south grille meets the chamfer beside the east
        // lobby. A shallower plenum keeps it out of the first lobby bay.
        const depth = k === 1 && i === n - 1 ? 1.381 : 2.137;
        chamber(a + 0.312, b - 0.317, 0.134, 3.26, 0, depth, cast, slate, stone, tin);
        for (let x of [a, b - 0.317]) courses(x, x + 0.318, 0.109, base, -0.163, 0.56, stone);
        for (let j = 0; j < 17; j++)
          mould(a + 0.311, b - 0.311, 0.317, 0.427, 0.171 + j * 0.184, 0.331 + j * 0.184, gunmetal);
        mould(a + 0.304, b - 0.309, -0.109, 0.121, 3.256, base, stone);
        ventilator(x, -0.244, 3.641, 2.181, 0.221, tin);
      }
    }
    const rise = (h - base - 0.353) / 10;
    // The balcony fronts at the diagonal southeast mitre end outside
    // the occupied floor. Return the cheek to the metal balustrade at
    // both ends. Otherwise a shallow sightline crosses two rail panes,
    // missing the wall entirely.
    if ((front&&i===0)||(k===1&&i===n-1)) {
      const p=front?a+.012:b-.012;
      for(let j=0;j<10;j++){
        const z=base+j*rise;
        B(p-.041,-.228,z-.076,p+.041,.209,z+1.334,ink);
        B(p-.052,-.238,z+1.259,p+.052,.221,z+1.345,stone);
      }
    }
    for (let j = 0; j < 10; j++) {
      const z = base + rise * j;
      if (blocked > z + rise - 0.377) panel(a, b, 0, z, z + rise, stone);
      else apartment(a, b, z, z + rise, j + 2 * i, i === 0 || i === n - 1 || (j > 7 && i === 2), 0, stone, ink);
      if (j === 0 || j === 6 || j === 9) mould(a, b, -0.265, 0.018, z - 0.103, z + 0.131, cream);
    }
    mould(a + 0.128, a + 0.352, -0.219, 0.053, base, h - 0.291, stone);
  }
  panel(0, w, 0, h - 0.372, h, stone);
  coping(0, w, h, stone, cream);
  return true;
}
const granite = paint(0x806858, 0.0214),
  pewter = paint(0x67747b, 0.31);
export function queen(id, k, w, h, run, exposure) {
  if (id === 140793) return mcd(k, w, h, run);
  if (id === 137000) return timCorner(k, w, h, run);
  if (id === 140800) return cameronHouse(k, w, h, run);
  if (id === 141423 && k === 1) {
    horseshoe(w, h, run);
    return true;
  }
  if (id === 136444) return morgan(k, w, h, run, exposure);
  return false;
}
