// Lindy Frum and Howard Sokolowski Plaza. KPMB's 2006 section plus the
// later forecourt photograph supplied by ROM for the 2025 member exchange.
import {
  M,
  B,
  v,
  Z,
  quad,
  rod,
  tri,
  segment,
  letters,
  ash,
  light,
  pale,
  metal,
  zinc,
  bronze,
  lamp,
  emitter,
  pair,
} from '../park-east/common.js';
import { plaza as p, plazaMid as mid, plazaTop as top, approach, turnInside } from '../../../../simulation/campus/park-west.js';
import { shrubs } from './music-yard.js';
const limestone = new M(0xb7ada3, 0.0216),
  bed = new M(0x53463c, 0.0217),
  basalt = new M(0x464344, 0.0212),
  gold = new M(0xd2aa74, 0.337),
  red = new M(0xa31c29, 0.284),
  clay = new M(0xbb6f4c, 0.0212),
  grey = new M(0x877e83, 0.343),
  white = new M(0xcfcebe, 0.344);
function stoneDeck(x, y, u, t, z) {
  B(x, y, 0.066, u, t, z, limestone);
  const n = Math.ceil((u - x) / 1.32);
  for (let i = 0; i < n; i++) {
    const a = x + ((u - x) * i) / n,
      b = x + ((u - x) * (i + 1)) / n;
    B(a + 0.006, y + 0.008, z - 0.012, b - 0.009, t - 0.01, z + 0.012, pale);
  }
}
function stairs(q, z, y, t) {
  for (let i = 0; i < q.count; i++) {
    const x = q.x + i * q.tread,
      h = z + (i + 1) * q.rise;
    B(x, y, 0.082, x + q.tread, t, h - 0.046, ash);
    B(x - 0.012, y, h - 0.047, x + q.tread, t, h, light);
  }
}
function approachSlope() {
  const x = p.rampStart,
    u = p.rampEnd,
    y = p.rampY;
  const a = v(x, y - 1.125, approach),
    b = v(u, y - 1.125, top),
    v1 = v(0, p.turnStart - a.y);
  quad(a, b, b.add(v1), a.add(v1), light);
  B(x, y - 1.349, 0.035, 973.481, y - 1.125, 1.822, ash);
  B(x, y - 1.369, 1.82, 973.481, y - 1.104, 1.891, light);
  for (const q of [a, a.add(v1)]) {
    const s = q.y < y ? 1 : -1;
    const m = q.add(v(0, s * 0.052, 0.904)),
      n = m.add(b.sub(a));
    rod(m, n, 0.03, zinc, 7);
    for (let i = 0; i <= 11; i++) {
      const h = m.add(n.sub(m).scale(i / 11));
      rod(h.sub(Z.scale(0.917)), h, 0.024, zinc, 6);
    }
  }
  stoneDeck(u, y - 1.125, p.deckEast, p.turnStart, top);
  // The last 1.36 m of the turn follows the slope on its inside edge.
  const stop = v(p.turnX, p.turnStart, turnInside);
  quad(stop, v(u, p.turnStart, top), v(u, p.turnEnd, top), v(p.turnX, p.turnEnd, top), light);
  stoneDeck(p.turnX, p.turnEnd, p.deckEast, p.south, top);
  stoneDeck(u, p.turnStart, p.deckEast, p.turnEnd, top);
}
function terraces() {
  stairs(p.lower, approach, p.south, p.north);
  const foot = p.lower.x + p.lower.count * p.lower.tread;
  stoneDeck(foot, p.south, p.upper.x, p.north, mid);
  stairs(p.upper, mid, p.south, p.north);
  const upper = p.upper.x + p.upper.count * p.upper.tread;
  stoneDeck(upper, p.south, 974.823, p.north, top);
  stoneDeck(970.097, p.north, 977.923, 547.713, top);
  stoneDeck(964.592, p.north, 970.097, 547.735, top);
  for (const y of [530.21, 537.118]) {
    const l = v(963.121, y, mid + 0.913),
      r = v(964.891, y, top + 0.913);
    rod(l, r, 0.031, zinc, 7);
    for (const e of [l, r]) rod(e.sub(Z.scale(0.946)), e, 0.024, zinc, 6);
  }
  // The sign walls and planters are staggered in depth. The shadow
  // joints below the coping remain readable from the far sidewalk.
  B(957.513, p.north, 0.061, p.upper.x, 549.996, 1.059, ash);
  B(957.506, 537.209, 1.057, p.upper.x, 550.019, 1.076, bed);
  B(957.462, 537.209, 0.062, 958.32, 545.121, 1.116, basalt);
  B(957.421, 537.176, 1.104, 958.344, 545.138, 1.249, light);
  B(958.294, 537.209, 0.086, 963.592, 537.547, 1.143, limestone);
  B(962.871, 537.179, 1.106, 964.655, 547.649, 1.752, ash);
  B(962.829, 537.132, 1.723, 964.679, 547.702, 1.879, light);
  B(958.089, 545.167, 1.048, 964.65, 550.167, 1.233, bed);
  for (const [y, l, r, h] of [
    [537.89, 958.54, 962.244, 0.417],
    [540.43, 958.56, 962.49, 0.631],
    [542.17, 958.488, 962.158, 0.572],
    [544.68, 958.384, 961.71, 0.778],
    [547.31, 959.218, 963.781, 0.893],
    [548.887, 958.42, 963.123, 0.734],
  ])
    shrubs(l, r, y, 1.136, h);
  const north = segment([957.449, 537.29], [957.449, 544.817]);
  letters(north, 'GARDINER MUSEUM', north.width * 0.51, 0.567, 5.107, 0.309, 0.017, pale);
  const south = segment([954.301, 525.911], [954.301, p.south]);
  B(p.planterWest, p.turnStart, 0.077, p.turnX, p.south, 1.024, basalt);
  B(954.492, 525.927, 1.024, 969.291, p.south - 0.197, 1.047, bed);
  B(966.683, 525.807, 1.025, 969.569, p.south, 1.379, ash);
  B(966.578, 525.811, 1.371, 969.617, 530.137, 1.457, pale);
  for (const [a, b] of [
    [954.99, 957.64],
    [959.965, 966.014],
  ])
    for (const y of [526.688, 528.362, 529.34]) shrubs(a, b, y, 1.054, 0.361);
  for (const [i, line] of ['Lindy Frum and', 'Howard Sokolowski', 'Plaza'].entries()) {
    const width = 0.115 * line.length;
    letters(south, line.toUpperCase(), 0.28 + width * 0.5, 0.754 - i * 0.197, width, 0.148, 0.027, gold);
  }
  // Empty sheltered cafe, red canopies and recessed lamp guides.
  for (const y of [538.45, 541.49]) {
    parasol(970.029, y, top, 1.754, red);
    diningSet(970.85, y, top);
  }
  for (const y of [527.136, 538.92, 543.696]) {
    const x = y < 532 ? 955.883 : 959.611;
    rod(v(x, y, 1.107), v(x, y, 1.256), 0.043, metal, 6);
    rod(v(x, y, 1.255), v(x + 0.074, y, 1.384), 0.061, lamp, 6);
  }
  approachSlope();
}
export function parasol(x, y, z, r, m) {
  const top = z + 2.639;
  rod(v(x, y, z), v(x, y, top + 0.074), 0.033, bronze, 7);
  const point = (i) => v(x + r * Math.cos(i * Math.PI * 0.25), y + r * Math.sin(i * Math.PI * 0.25), top - 0.449);
  for (let i = 0; i < 8; i++) {
    const a = point(i),
      b = point(i + 1),
      u = v(x, y, top);
    tri(a, b, u, m);
    tri(u.sub(Z.scale(0.027)), b.sub(Z.scale(0.026)), a.sub(Z.scale(0.026)), m);
    quad(a, b, b.sub(Z.scale(0.082)), a.sub(Z.scale(0.082)), m);
    rod(u.sub(Z.scale(0.037)), a.sub(Z.scale(0.033)), 0.017, zinc, 5);
  }
}
export function diningSet(x, y, z) {
  rod(v(x, y, z), v(x, y, z + 0.756), 0.06, metal, 7);
  rod(v(x, y, z + 0.716), v(x, y, z + 0.783), 0.504, light, 12);
  for (const s of pair) {
    const a = x + s * 0.843;
    B(a - 0.225, y - 0.216, z + 0.403, a + 0.224, y + 0.217, z + 0.455, metal);
    B(a + s * 0.206 - 0.023, y - 0.218, z + 0.44, a + s * 0.206 + 0.023, y + 0.214, z + 0.801, metal);
    for (const u of pair)
      for (const t of pair)
        rod(v(a + 0.174 * u, y + 0.164 * t, z), v(a + 0.174 * u, y + 0.164 * t, z + 0.422), 0.017, zinc, 5);
  }
}
// Three simplified civic art volumes locate the plaza. Colour bands and
// evolving elliptic sections indicate glazed ceramic without tracing decals.
function porcelain(x, y, profile, sections, m, shape = () => 0) {
  for (let i = 1; i < profile.length; i++) {
    const point = (j, k) => {
      const [z, a, b] = profile[k],
        t = (j * Math.PI * 2) / sections;
      const c = Math.cos(t),
        s = Math.sin(t);
      return v(x + a * c + shape(z, c, s), y + b * s, z);
    };
    for (let j = 0; j < sections; j++) quad(point(j, i - 1), point(j + 1, i - 1), point(j + 1, i), point(j, i), m);
  }
}
function ceramicArt() {
  const x = 958.796,
    y = 527.964;
  for (const s of pair)
    for (const t of pair)
      B(
        x + s * 0.643 - 0.061,
        y + t * 0.736 - 0.061,
        1.032,
        x + s * 0.643 + 0.061,
        y + t * 0.736 + 0.061,
        1.873,
        zinc,
      );
  B(x - 0.773, y - 0.855, 1.871, x + 0.773, y + 0.851, 1.986, metal);
  const head = [
    [1.981, 0.686, 0.729],
    [2.094, 0.738, 0.813],
    [2.427, 0.802, 0.949],
    [2.711, 0.839, 1.016],
    [3.119, 0.88, 1.084],
    [3.782, 0.868, 1.058],
    [4.047, 0.764, 0.939],
    [4.264, 0.524, 0.687],
    [4.376, 0.189, 0.293],
    [4.418, 0.009, 0.009],
  ];
  const profile = (z, c, s) => {
    if (c > -0.46) return 0;
    const pressure = (a, b) => Math.exp(-a * a - b * b);
    return (
      -0.291 * pressure((z - 2.729) / 0.24, s / 0.183) -
      0.134 * pressure((z - 2.412) / 0.126, s / 0.356) +
      0.149 * pressure((z - 3.106) / 0.208, (Math.abs(s) - 0.414) / 0.236)
    );
  };
  porcelain(x, y, head, 23, grey, profile);
  for (let z = 2.082; z < 4.31; z += 0.109) {
    const at = (h) => {
      const k = head.findIndex((a) => a[0] > h),
        a = head[k - 1],
        b = head[k],
        t = (h - a[0]) / (b[0] - a[0]);
      return [h, a[1] + t * (b[1] - a[1]) + 0.023, a[2] + t * (b[2] - a[2]) + 0.023];
    };
    porcelain(x, y, [at(z), at(z + 0.041)], 23, white, profile);
  }
  const cx = 955.712,
    cy = 546.886;
  B(cx - 0.691, cy - 0.935, 0.138, cx + 0.69, cy + 0.932, 0.474, basalt);
  for (const t of pair) rod(v(cx, cy + t * 0.147, 0.462), v(cx, cy + t * 0.147, 1.381), 0.061, gold, 7);
  porcelain(
    cx,
    cy,
    [
      [1.329, 0.254, 0.282],
      [1.457, 0.522, 0.543],
      [1.837, 0.671, 0.702],
      [2.141, 0.601, 0.661],
      [2.582, 0.288, 0.316],
      [3.144, 0.241, 0.284],
      [3.549, 0.346, 0.401],
      [3.615, 0.302, 0.323],
    ],
    16,
    white,
  );
  rod(v(968.436, 536.349, top), v(968.436, 536.349, 2.446), 0.047, metal, 7);
  porcelain(
    968.436,
    536.349,
    [
      [2.411, 0.143, 0.154],
      [2.629, 0.352, 0.419],
      [2.984, 0.514, 0.586],
      [3.252, 0.436, 0.467],
      [3.334, 0.287, 0.341],
      [3.438, 0.483, 0.505],
      [3.663, 0.491, 0.532],
    ],
    13,
    clay,
  );
}
export function gardinerPlaza() {
  terraces();
  ceramicArt();
  emitter(v(969.88, 533.34, 4.613), 5.051, 12.47, 0xffdab1, 2);
}
