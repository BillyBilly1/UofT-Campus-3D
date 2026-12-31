// 1908–12 Household Science Building. The Ionic portico faces the ROM,
// while a second colonnade stands along Bloor. The projecting wings are
// joined by three tiers of narrower, tripartite stone-framed openings.
import {
  M,
  B,
  v,
  Z,
  rod,
  quad,
  tri,
  place,
  reveal,
  bronze,
  light,
  ash,
  metal,
  aluminium,
  letters,
  plate,
  shift,
  pair,
  lamp,
  emitter,
} from '../park-east/common.js';
import { glazing } from '../interiors.js';
import { masseyDoor as stair, stairTop, approach } from '../../../../simulation/campus/park-west.js';
import { shrubs } from './music-yard.js';
const stone = new M(0xb3a691, 0.0216),
  bright = new M(0xc7bca8, 0.0216),
  trim = new M(0xd3c6ae, 0.0216),
  base = new M(0x887e71, 0.0216),
  bedding = new M(0x7b7265, 0.0216),
  iron = new M(0x393731, 0.367),
  patina = new M(0x688774, 0.351),
  soot = new M(0x504b46, 0.341),
  oak = new M(0x684630, 0.0218);
const floor = stairTop(stair);
function ion(f, x, y, t, d, r) {
  const q = (z) => f.at(x, z, d);
  const h = t - 0.687;
  const radius = r + 0.072;
  f.ledge(x - radius - 0.095, x + radius + 0.095, y, y + 0.193, d - radius - 0.103, d + radius + 0.102, bright);
  for (const [a, b, R, T, m] of [
    [y + 0.192, y + 0.267, r + 0.13, r + 0.129, trim],
    [y + 0.264, y + 0.354, r + 0.119, r + 0.073, bright],
    [y + 0.352, h, r + 0.071, r, stone],
    [h, h + 0.088, r + 0.029, r + 0.053, trim],
    [h + 0.084, h + 0.224, r + 0.078, r + 0.143, bright],
    [h + 0.223, h + 0.397, r + 0.112, r + 0.133, trim],
    [h + 0.395, h + 0.53, r + 0.146, r + 0.24, bright],
  ])
    rod(q(a), q(b), R, m, 16, T);
  for (const s of pair) {
    const a = x + s * r * 0.836;
    rod(f.at(a, h + 0.349, d - r - 0.151), f.at(a, h + 0.349, d + r + 0.162), 0.206, bright, 12);
    for (const [k, rr, m] of [
      [0.169, 0.163, bedding],
      [0.183, 0.117, trim],
      [0.197, 0.064, stone],
      [0.208, 0.033, bright],
    ])
      rod(f.at(a, h + 0.349, d + r + k - 0.023), f.at(a, h + 0.349, d + r + k), rr, m, 11);
  }
  const w = r + 0.282;
  f.ledge(x - w, x + w, t - 0.17, t, d - w, d + w, light);
}
function cornice(f, top, depth = 0.417) {
  const w = f.width;
  for (const [z, t, d, m] of [
    [-0.899, -0.723, 0.351, base],
    [-0.721, -0.461, 0.496, bright],
    [-0.461, -0.214, 0.636, stone],
    [-0.212, -0.086, 0.773, trim],
    [-0.086, 0.012, 1, bright],
    [0.012, 0.047, 1.007, bedding],
  ])
    f.ledge(-0.023, w + 0.029, top + z, top + t, -0.084, depth * d, m);
  for (let x = 0.108; x < w - 0.063; x += 0.423)
    f.ledge(x - 0.077, x + 0.077, top - 0.481, top - 0.357, 0.089, depth * 0.736, trim);
}
function pediment(f, a, b, z, rise, main = false) {
  const x = (a + b) * 0.5,
    w = b - a;
  f.wedge(a, b, z, z + rise, 0.011, stone);
  f.wedge(a + 0.51, b - 0.51, z + 0.034, z + rise - 0.293, 0.038, bedding);
  f.wedge(a + 0.711, b - 0.711, z + 0.119, z + rise - 0.357, 0.052, bright);
  for (const s of pair) {
    const l = x + s * w * 0.5;
    for (const [t, d, r, m] of [
      [-0.155, 0.149, 0.058, base],
      [0, 0.191, 0.119, trim],
      [0.131, 0.133, 0.068, patina],
    ])
      rod(f.at(l, z + t, d), f.at(x, z + rise + t, d), r, m, 6);
  }
  if (!main) return;
  // Relief and foliage use small cast solids. The lettering can be
  // resolved in the 2014 front photograph, unlike the oblique film.
  letters(f, 'DEPARTMENT OF HOUSEHOLD SCIENCE', x, z - 1.067, w - 0.961, 0.367, -0.182, base);
  rod(f.at(x, z + 0.979, 0.063), f.at(x, z + 0.98, 0.202), 0.384, stone, 12, 0.349);
  rod(f.at(x, z + 0.98, 0.198), f.at(x, z + 0.98, 0.247), 0.297, trim, 12);
  f.ledge(x - 0.371, x + 0.371, z + 0.191, z + 0.752, 0.053, 0.219, base);
  f.wedge(x - 0.351, x + 0.351, z + 0.219, z + 0.736, 0.239, bright);
  for (const s of pair) {
    f.ledge(x + 0.169 * s - 0.076, x + 0.169 * s + 0.076, z + 0.438, z + 0.828, 0.226, 0.272, bedding);
    f.ledge(x + s * 0.769 - 0.383, x + s * 0.769 + 0.383, z + 0.218, z + 0.393, 0.266, 0.332, trim);
    f.ledge(x + s * 0.748 - 0.386, x + s * 0.748 + 0.386, z + 0.214, z + 0.247, 0.24, 0.346, base);
  }
  rod(f.at(x, z + 1.228, 0.151), f.at(x, z + 1.231, 0.299), 0.154, trim, 10);
  for (let j = -1; j <= 1; j++)
    f.ledge(x + j * 0.144 - 0.037, x + j * 0.144 + 0.036, z + 1.291, z + 1.465, 0.191, 0.301, base);
  for (const s of pair)
    for (let j = 0; j < 5; j++) {
      const a = x + s * (j * 0.243 + 0.469),
        m = s < 0 ? base : stone;
      const p = f.at(a, z + 0.293, 0.09);
      rod(p, f.at(a + s * 0.366, z + 0.399, 0.139), 0.077, m, 6);
      const peak = f.at(a + s * 0.228, z + 0.836 - 0.069 * j, 0.132),
        mid = f.at(a + s * 0.154, z + 0.513, 0.24);
      tri(p, peak, mid, trim);
      tri(p, mid, peak, bright);
    }
}
function three(f, x, r, z, h, small = false) {
  const l = x - r,
    b = x + r;
  const n = small === 1 ? 1 : small ? 2 : 3;
  reveal(f, l, b, z, h, {
    frame: iron,
    plane: -0.229,
    divisions: n,
    transom: 0.728,
    tint: 0x514439,
    depth: 1.68,
    sill: false,
  });
  for (const u of [l, b]) {
    f.ledge(u - 0.084, u + 0.084, z - 0.112, h + 0.046, -0.267, 0.076, bright);
    f.ledge(u - 0.124, u + 0.124, h + 0.027, h + 0.171, -0.217, 0.117, trim);
  }
  if (n === 3)
    for (const s of pair) {
      const u = x + s * r * 0.378;
      f.ledge(u - 0.09, u + 0.09, z, h, -0.24, 0.08, bright);
      f.ledge(u - 0.132, u + 0.132, h - 0.298, h + 0.041, -0.257, 0.119, trim);
      f.ledge(u - 0.119, u + 0.119, z - 0.036, z + 0.181, -0.197, 0.103, stone);
    }
  f.ledge(l - 0.171, b + 0.181, z - 0.149, z + 0.033, -0.183, 0.178, trim);
  f.ledge(l - 0.125, b + 0.125, h + 0.03, h + 0.197, -0.123, 0.141, bright);
  if (!small) f.ledge(l - 0.229, b + 0.23, h + 0.197, h + 0.311, -0.095, 0.222, trim);
}
function course(f, l, b, start, end, mat, z, high, count, r, small = false) {
  const pitch = (b - l) / count;
  for (let i = 0; i < count; i++) {
    const a = l + i * pitch,
      x = a + 0.5 * pitch;
    f.panel(a, x - r, start, end, 0, mat);
    f.panel(x + r, a + pitch, start, end, 0, mat);
    f.panel(x - r, x + r, start, z, 0, mat);
    f.panel(x - r, x + r, high, end, 0, mat);
    three(f, x, r, z, high, small);
  }
}
function monumental(f, w, h, count, columns, attic) {
  const rear = columns ? shift(f, -0.443) : f;
  const width = w / count,
    r = count === 1 ? Math.min(1.959, width * 0.277) : Math.min(1.322, width * 0.311),
    margin = Math.min(width * 0.275, 0.865);
  rear.panel(0, w, -0.14, 0.372, 0, base);
  course(rear, 0, w, 0.372, 1.596, base, 0.522, 1.218, count, r * 0.762, true);
  course(rear, 0, w, 1.596, 5.634, stone, 2.147, 4.893, count, r);
  course(rear, 0, w, 5.634, 10.54, stone, 6.334, 9.182, count, r);
  if (attic) course(f, 0, w, 10.54, h, stone, 11.709, 13.604, count, count === 1 ? 1.896 : 0.596, count > 1);
  else course(f, 0, w, 10.54, h, stone, 11.636, 13.565, count, 0.524, true);
  for (const [z, t, d, m] of [
    [1.309, 1.54, 0.168, base],
    [1.54, 1.672, 0.318, trim],
    [5.307, 5.497, 0.104, bright],
    [5.609, 5.712, 0.166, trim],
  ])
    rear.ledge(0, w, z, t, -0.167, d, m);
  if (columns) {
    f.ledge(0, w, 1.256, 1.452, -0.482, 0.222, base);
    for (let j = 1; j < count; j++) ion(f, width * j, 1.63, 9.816, 0.045, 0.347);
    for (const q of [0, w - margin]) {
      f.ledge(q, q + margin, 1.482, 10.009, -0.465, 0.184, stone);
      f.ledge(q - 0.037, q + margin + 0.036, 9.447, 9.843, -0.161, 0.312, trim);
      f.ledge(q - 0.044, q + margin + 0.046, 1.462, 1.73, -0.161, 0.306, trim);
    }
    f.ledge(0, w, 9.819, 10.561, -0.437, 0.216, bright);
    f.ledge(0, w, 1.409, 1.635, -0.473, 0.55, bright);
    f.ledge(0, w, 9.804, 9.972, -0.443, 0.489, trim);
  } else
    for (const x of [0.432, w - 0.432]) {
      f.ledge(x - 0.284, x + 0.287, 1.704, 9.878, -0.118, 0.092, bright);
      f.ledge(x - 0.332, x + 0.331, 9.484, 9.817, -0.136, 0.186, trim);
    }
  if (count === 1) {
    for (const x of [1.112, w - 1.112]) {
      f.ledge(x - 0.228, x + 0.228, 1.62, 9.842, -0.035, 0.107, stone);
      f.ledge(x - 0.256, x + 0.256, 9.642, 9.873, 0.05, 0.156, bright);
    }
  }
  cornice(f, 10.933, columns ? 0.711 : 0.509);
  cornice(f, h, 0.436);
  f.ledge(-0.031, w + 0.029, 10.927, 11.004, 0.064, columns ? 0.728 : 0.534, patina);
  f.ledge(-0.031, w + 0.029, h - 0.061, h + 0.061, 0.061, 0.464, patina);
  for (let y = 2.031; y < 13.998; y += 0.592) {
    const t = Math.min(0.859, width * 0.5 - r - 0.168);
    if (t < 0.086) continue;
    for (const x of [0, w - t]) f.panel(x, x + t, y, y + 0.013, 0.031, base);
  }
}
function hallDoor(f, x, z, t) {
  const r = 1.123;
  reveal(f, x - r, x + r, z, t, {
    plane: -0.263,
    depth: 3.4,
    frame: oak,
    divisions: 2,
    transom: 0.789,
    sill: false,
    blind: false,
    tint: 0x604236,
  });
  for (const s of pair) {
    const u = x + s * r;
    f.ledge(u - 0.141, u + 0.141, z, t + 0.134, -0.286, 0.103, bright);
    f.ledge(u - 0.183, u + 0.183, z, z + 0.288, -0.164, 0.184, trim);
    f.ledge(x + s * 0.516 - 0.478, x + s * 0.516 + 0.478, z, z + 2.407, -0.26, -0.076, oak);
    f.ledge(x + s * 0.516 - 0.339, x + s * 0.516 + 0.339, z + 0.283, z + 1.926, -0.091, -0.035, soot);
    f.ledge(x + s * 0.516 - 0.302, x + s * 0.516 + 0.302, z + 0.339, z + 1.855, -0.073, -0.022, oak);
    rod(f.at(x + s * 0.126, z + 0.777, -0.011), f.at(x + s * 0.126, z + 1.532, -0.011), 0.026, bronze, 7);
  }
  for (let j = 0; j <= 6; j++) {
    const a = x - r + (j * (2 * r)) / 6;
    f.ledge(a - 0.031, a + 0.032, z + 2.411, t, -0.249, -0.068, iron);
  }
  f.ledge(x - r, x + r, z + 2.359, z + 2.441, -0.218, -0.058, iron);
  f.ledge(x - r - 0.286, x + r + 0.286, t + 0.022, t + 0.186, -0.095, 0.233, trim);
  f.ledge(x - r - 0.169, x + r + 0.169, t + 0.176, t + 0.389, -0.071, 0.153, stone);
  emitter(f.at(x, 4.139, 0.377), 4.281, 8.339, 0xffdcb3, 2);
}
function mainPorch(f) {
  const w = f.width,
    x = w * 0.5,
    back = shift(f, -3.665),
    z = 11.95;
  f.ledge(0, w, -0.142, floor - .197, -4.04, .171, base);
  f.ledge(0, w, floor - .197, floor, -4.04, -.814, base);
  f.ledge(-0.109, w + 0.109, floor - 0.197, floor, -0.814, 0.307, bright);
  const side = x - 1.78;
  for (const a of [0, w - side]) {
    course(back, a, a + side, floor, 5.814, stone, 2.151, 4.826, 1, 0.657, 1);
    course(back, a, a + side, 5.814, 9.783, stone, 6.518, 8.981, 1, 0.659, 1);
  }
  for (const a of [x - 1.78, x + 1.12]) back.panel(a, a + 0.66, floor, 5.814, 0, stone);
  back.panel(x - 1.121, x + 1.121, 4.512, 5.814, 0, stone);
  hallDoor(back, x, floor, 4.536);
  course(back, x - 1.779, x + 1.779, 5.814, 9.783, stone, 6.311, 8.972, 1, 0.646, 1);
  back.ledge(0, w, 5.487, 5.811, -0.088, 0.133, bright);
  for (let j = 0; j < 4; j++) ion(f, 0.893 + ((w - 1.786) * j) / 3, floor, 10.473, -0.447, 0.429);
  for (const [y, t, d, s, m] of [
    [10.46, 10.696, 0.271, 0.084, trim],
    [10.694, 11.433, 0.139, 0.103, bright],
    [11.433, 11.639, 0.244, 0.172, stone],
    [11.637, 11.822, 0.367, 0.207, trim],
    [11.822, z, 0.445, 0.274, bright],
  ]) {
    f.ledge(-s, w + s, y, t, -3.777, d, m);
  }
  back.panel(0, w, 9.782, 11.984, 0, stone);
  for (let x = 0.081; x < w; x += 0.371) f.ledge(x - 0.067, x + 0.071, 11.514, 11.681, 0.069, 0.296, trim);
  const ped = shift(f, 0.354);
  pediment(ped, -0.323, w + 0.319, z, 2.404, true);
  const peak = ped.at(x, z + 2.404),
    rear = ped.at(x, z + 2.404, -4.181);
  for (const y of [-0.323, w + 0.319]) {
    const edge = ped.at(y, z),
      r = ped.at(y, z, -4.181);
    quad(...(y < 0 ? [peak, edge, r, rear] : [edge, peak, rear, r]), patina);
    rod(edge, r, 0.077, patina, 7);
  }
  for (const a of [x - 1.661, x + 1.661]) rod(f.at(a, 10.41, -2.027), f.at(a, 10.477, -2.027), 0.131, lamp, 8);
}
function secondary(f, h) {
  const w = f.width;
  if (w < 1.75) return f.panel(0, w, -0.144, h, 0, stone);
  const n = Math.max(1, Math.round(w / 3.564)),
    r = Math.min(0.987, (w / n) * 0.282);
  f.panel(0, w, -0.14, 1.718, 0, base);
  for (const [a, b, y, t] of [
    [1.717, 5.733, 2.403, 4.617],
    [5.733, 10.618, 6.446, 8.938],
    [10.616, h, 11.718, 13.462],
  ])
    course(f, 0, w, a, b, stone, y, t, n, r, true);
  for (const y of [1.561, 10.432, h - 0.239]) f.ledge(0, w, y, y + 0.239, -0.069, 0.129, bright);
}
export function massey(f, z, h, p) {
  const w = f.width,
    x = f.o.x,
    y = f.o.y;
  if (f.n.x < -0.92 && x < 954 && w > 10) return mainPorch(f);
  if (x < 957 && y > 574.86 && y < 586.53 && Math.abs(f.n.y) > 0.97 && w > 3) return;
  if (f.n.x < -0.98 && x < 959 && w > 7) return monumental(f, w, h, w > 10 ? 5 : 1, w > 10, true);
  if (f.n.y > 0.98 && y > 608.5 && w > 6) {
    monumental(f, w, h, w > 12 ? 5 : 2, w > 12, w < 12);
    if (w < 11) pediment(shift(f, 0.171), 0.029, w - 0.042, 10.943, 1.397);
    return;
  }
  if (f.n.y < -0.98 && y < 553.5 && w > 6) {
    monumental(f, w, h, w > 13 ? 5 : 2, w > 13, w < 13);
    if (w < 11) pediment(shift(f, 0.171), 0.029, w - 0.042, 10.948, 1.404);
    return;
  }
  if (f.n.x > 0.97 && w > 15) return monumental(f, w, h, 5, false, true);
  secondary(f, h);
}
function ramp() {
  const y = 562.71,
    t = 574.677;
  const a = v(952.99, y, approach),
    b = v(955.25, y, approach),
    c = v(955.25, t, floor),
    d = v(952.99, t, floor);
  quad(a, b, c, d, bright);
  quad(a, d, v(d.x, t, 0.061), v(d.x, y, 0.061), base);
  quad(c, b, v(c.x, y, 0.061), v(c.x, t, 0.061), base);
  B(952.99, t, 0.072, 955.25, 575.833, floor, bright);
  for (const x of [953.06, 955.184]) {
    const m = v(x, y, approach + 0.925),
      n = v(x, t, floor + 0.925);
    for (const dh of [0, 0.378, 0.719]) rod(m.sub(Z.scale(dh)), n.sub(Z.scale(dh)), 0.028, light, 7);
    for (let j = 0; j <= 11; j++) {
      const q = m.add(n.sub(m).scale(j / 11));
      rod(q.sub(Z.scale(0.95)), q, 0.031, light, 7);
    }
  }
  B(953.274, 561.623, 0.066, 955.414, 562.839, 0.181, bright);
}
export function masseyRoof() {
  const p = stair,
    y = p.y;
  // The survey plate spans the recessed porch. Stop at the rear wall of
  // the pediment to expose the little copper roof and its sloping eaves.
  plate(
    [
      [957.51, 609.02],
      [967.1, 609.25],
      [967.11, 608.78],
      [982.36, 609.14],
      [982.35, 609.52],
      [990.81, 609.72],
      [991.26, 590.57],
      [986.48, 590.46],
      [986.53, 588.38],
      [976.18, 588.14],
      [976.13, 590.34],
      [968.42, 590.16],
      [968.51, 586.19],
      [973.24, 586.3],
      [973.49, 575.43],
      [970.58, 575.36],
      [970.64, 572.93],
      [968.6, 572.88],
      [968.64, 570.96],
      [983.02, 571.3],
      [983.09, 571.16],
      [983.04, 573.21],
      [986.64, 573.29],
      [986.68, 571.48],
      [990.96, 571.58],
      [991.4, 552.96],
      [983.49, 552.78],
      [983.48, 553.23],
      [967.03, 552.84],
      [967.04, 552.36],
      [958.67, 552.45],
      [958.36, 565.74],
      [956.84, 565.71],
      [956.01, 595.37],
      [957.83, 595.41],
    ],
    14.443,
    soot,
  );
  B(956.037, 574.902, 11.689, 956.689, 586.466, 14.423, bright);
  B(956.012, 574.943, 14.371, 956.697, 586.496, 14.541, patina);
  for (let i = 0; i < p.count; i++) {
    const x = p.x - i * p.tread,
      z = floor - i * p.rise;
    B(x - p.tread, y - p.half, 0.063, x, y + p.half, z - 0.053, ash);
    B(x - p.tread - 0.017, y - p.half, z - 0.053, x, y + p.half, z, bright);
  }
  const a = v(p.x - 0.079, y, floor + 0.901),
    b = v(p.x - p.count * p.tread - 0.023, y, approach + 0.901);
  for (const j of [-1.641, 1.641]) {
    const q = y + j;
    B(950.245, q - 0.172, 0.091, 952.949, q + 0.172, 1.055, base);
    B(951.547, q - 0.177, 1.046, 952.937, q + 0.177, 1.442, base);
    B(952.077, q - 0.192, 1.412, 952.897, q + 0.189, floor + 0.052, bright);
    B(950.247, q - 0.228, 1.039, 951.593, q + 0.232, 1.102, bright);
  }
  for (const j of [0]) {
    const offset = v(0, j),
      m = a.add(offset),
      n = b.add(offset);
    rod(m, n, 0.033, iron, 7);
    for (const q of [m, n]) rod(q.sub(Z.scale(0.936)), q, 0.029, iron, 6);
  }
  for (const s of pair) {
    const q = y + s * 5.198;
    B(949.843, q - 0.151, 0.067, 952.768, q + 0.15, 1.047, base);
    B(949.817, q - 0.193, 1.047, 952.791, q + 0.194, 1.193, bright);
  }
  ramp();
  B(953.491, 587.81, 0.086, 956.309, 595.579, 0.379, base);
  for (let x = 953.941; x < 956; x += 0.567) place(v(x, 588.09), v(0, 1), () => shrubs(0.16, 7.134, 0, 0.382, 0.697));
  for (let y = 562.87; y < 572.93; y += 1.438) {
    const x = 951.329;
    rod(v(x, y, 0.168), v(x, y, 1.061), 0.036, aluminium, 8);
    for (let i = 0; i < 10; i++) {
      const q = (k) => v(x, y + 0.261 * Math.cos((k * Math.PI) / 5), 0.759 + 0.261 * Math.sin((k * Math.PI) / 5));
      rod(q(i), q(i + 1), 0.019, aluminium, 6);
    }
  }
  for (const [x, y, dx, dy] of [
    [958.744, 575.331, 3.546, 9.971],
    [965.683, 555.793, 10.367, 3.976],
    [978.177, 591.578, 5.774, 2.289],
  ]) {
    B(x, y, 14.442, x + dx, y + dy, 14.745, soot);
    const n = Math.ceil(dx / 0.848);
    for (let i = 0; i < n; i++) {
      const l = x + (dx * i) / n,
        r = x + (dx * (i + 1)) / n;
      quad(v(l, y, 14.781), v(r, y, 14.781), v(r, y + dy, 14.918), v(l, y + dy, 14.918), glazing(-7));
      rod(v(l, y, 14.781), v(l, y + dy, 14.918), 0.034, aluminium, 5);
    }
  }
  for (const [x, y] of [
    [982.018, 562.247],
    [981.529, 601.318],
  ]) {
    B(x - 2.193, y - 1.663, 14.438, x + 2.193, y + 1.667, 15.017, metal);
    for (const s of pair)
      for (const t of pair)
        rod(v(x + s * 0.99, y + t * 0.772, 15.011), v(x + s * 0.99, y + t * 0.772, 15.318), 0.684, ash, 10);
  }
}
