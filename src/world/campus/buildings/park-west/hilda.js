// St Hilda's, 44 Devonshire Place. The main eaves and the flat top of
// the mansard occupy separate survey rings. The west dining room has
// its own lower garden roof. Do not stack the overlapping 1938 footprints.
import {
  M,
  B,
  v,
  rod,
  quad,
  tri,
  place,
  pair,
  metal,
  light,
  ash,
  pale,
  segment,
  shift,
  plate,
  letters,
  reveal,
  lamp,
  emitter,
} from '../park-east/common.js';
import { archBand, chimney } from '../park-east/heritage.js';
import { hildaDoor, stairTop } from '../../../../simulation/campus/park-west.js';
import { shrubs } from './music-yard.js';
const brick = new M(0x8a463a, 0.0215),
  header = new M(0x994b38, 0.0215),
  ashlar = new M(0xbcb19d, 0.0216),
  slate = new M(0x555558, 0.0219),
  oxide = new M(0x6c9383, 0.28),
  iron = new M(0x252629, 0.28),
  trim = new M(0xe4dbca, 0.0214),
  oak = new M(0x6b391d, 0.0218),
  walnut = new M(0x49291d, 0.0218),
  eave = 9.233,
  apex = 12.482,
  top = stairTop(hildaDoor);
function opening(f, x, r, lo, hi, a, b, z, h, arc = false, jamb = false, depth = 1.349) {
  const l = x - r,
    u = x + r,
    head = hi + (arc ? r : 0);
  f.panel(a, l, z, h, 0, brick);
  f.panel(u, b, z, h, 0, brick);
  f.panel(l, u, z, lo, 0, brick);
  f.panel(l, u, head, h, 0, brick);
  reveal(f, l, u, lo, head, { frame: trim, divisions: 1, depth, plane: -0.148, transom: 0.514 });
  for (const d of [-1, 1]) f.panel(x + (r * d) / 3 - 0.015, x + (r * d) / 3 + 0.015, lo, hi, -0.119, trim);
  for (let j = 1; j < 5; j++)
    if (j !== 2) f.panel(l, u, lo + ((hi - lo) * j) / 5, lo + ((hi - lo) * j) / 5 + 0.03, -0.107, trim);
  f.ledge(l - 0.123, u + 0.123, lo - 0.141, lo - 0.051, -0.063, 0.152, ashlar);
  if (arc) {
    f.ledge(l - 0.138, u + 0.138, hi - 0.094, hi + 0.045, -0.031, 0.082, light);
    archBand(f, x, hi, r, 0.119, 0.08, light);
    for (let i = 1; i < 8; i++) {
      const t = (i * Math.PI) / 8;
      rod(f.at(x, hi, -0.067), f.at(x + r * Math.cos(t), hi + r * Math.sin(t), -0.066), 0.017, trim, 4);
    }
    f.ledge(x - 0.098, x + 0.098, head - 0.043, head + 0.301, -0.055, 0.124, light);
  } else if (hi > 2) f.ledge(x - 0.097, x + 0.097, hi - 0.024, hi + 0.268, -0.043, 0.054, ashlar);
  if (jamb)
    for (const s of pair)
      f.ledge(x + s * (r + 0.066) - 0.078, x + s * (r + 0.066) + 0.078, lo - 0.092, hi, -0.041, 0.087, light);
}
function attic(f, x, z, w) {
  // The dormer caps are nearly flat, with copper drips. The sides meet
  // the slate incline at different depths at the sill and at the head.
  const q = shift(f, -0.397),
    a = x - w / 2,
    b = x + w / 2;
  opening(q, x, w * 0.419, z + 0.15, z + 1.512, a, b, z, z + 1.641, false, true, 0.723);
  for (const u of [a, b]) q.ledge(u - 0.069, u + 0.069, z, z + 1.617, -1.437, 0.031, trim);
  q.ledge(a - 0.112, b + 0.112, z + 1.586, z + 1.714, -1.591, 0.084, trim);
  q.ledge(a - 0.152, b + 0.152, z + 1.693, z + 1.752, -1.667, 0.12, oxide);
}
function segmental(f, x, z, rise, w, d, m, fill) {
  const p = (i, h) => f.at(x + w * Math.cos((i * Math.PI) / 16), z + rise * Math.sin((i * Math.PI) / 16), h);
  for (let i = 0; i < 16; i++) {
    if (fill) tri(f.at(x, z, d), p(i + 1, d), p(i, d), fill);
    quad(p(i, d), p(i + 1, d), p(i + 1, -1.54), p(i, -1.54), m);
    rod(p(i, d), p(i + 1, d), 0.096, m, 6);
  }
}
function portico(f) {
  const x = f.width / 2,
    w = f.width;
  f.panel(0, x - 1.08, -0.153, 5.376, 0, header);
  f.panel(x + 1.08, w, -0.153, 5.376, 0, header);
  f.ledge(x - 1.081, x + 1.081, top, 3.691, -0.413, -0.272, walnut);
  f.ledge(x - 1.123, x + 1.123, 3.688, 5.397, -0.412, 0.009, header);
  for (const d of pair) {
    const a = x + d * 0.507,
      b = x + d * 1.342;
    f.ledge(a - 0.489, a + 0.489, top + 0.01, 3.707, -0.304, -0.191, oak);
    for (const [z, t] of [
      [0.913, 1.355],
      [1.478, 2.381],
      [2.498, 3.322],
      [3.419, 3.619],
    ]) {
      f.ledge(a - 0.394, a + 0.394, z, t, -0.224, -0.15, walnut);
      f.ledge(a - 0.339, a + 0.339, z + 0.052, t - 0.046, -0.174, -0.124, oak);
    }
    f.ledge(x + d * 1.181 - 0.139, x + d * 1.181 + 0.139, top - 0.031, 3.811, -0.321, 0.127, light);
    const upright = (z) => f.at(b, z, 0.976);
    for (const [z, t, r, k] of [
      [top, 0.971, 0.307, 0.307],
      [0.969, 1.062, 0.287, 0.245],
      [1.052, 3.981, 0.241, 0.199],
      [3.973, 4.11, 0.244, 0.285],
      [4.082, 4.209, 0.296, 0.321],
    ])
      rod(upright(z), upright(t), r, light, 14, k);
    f.ledge(b - 0.33, b + 0.33, 4.19, 4.432, 0.634, 1.304, ashlar);
    f.ledge(b - 0.37, b + 0.37, 4.421, 4.516, 0.594, 1.339, pale);
    const s = x + d * 2.126;
    f.ledge(s - 0.099, s + 0.099, 2.053, 2.866, -0.012, 0.164, iron);
    const body = (z) => f.at(s, z, 0.162);
    for (const [z, t, r, k, m] of [
      [2.023, 2.142, 0.046, 0.16, iron],
      [2.141, 2.772, 0.119, 0.119, lamp],
      [2.771, 2.902, 0.152, 0.043, iron],
    ])
      rod(body(z), body(t), r, m, 9, k);
    for (const side of pair)
      rod(f.at(s + 0.108 * side, 2.126, 0.231), f.at(s + 0.108 * side, 2.804, 0.231), 0.024, iron, 6);
    for (const z of [2.149, 2.795]) rod(body(z - 0.029), body(z + 0.031), 0.146, iron, 9);
  }
  f.ledge(x - 1.354, x + 1.354, 3.69, 4.178, -0.28, 0.174, light);
  f.ledge(x - 0.141, x + 0.141, 3.609, 4.241, 0.073, 0.235, pale);
  for (let i = -3; i <= 3; i++) f.line(x + i * 0.325, 3.721, x + i * 0.372, 4.166, 0.179, 0.016, ash);
  f.ledge(0, w, 4.215, 4.591, -0.121, 0.204, ashlar);
  f.ledge(0, w, 4.589, 4.694, -0.121, 0.258, light);
  f.ledge(0, w, 4.694, 4.755, -0.132, 0.293, oxide);
  segmental(f, x, 4.612, 0.809, 1.632, 0.29, light, ashlar);
  segmental(f, x, 4.612, 0.897, 1.704, 1.394, oxide);
  segmental(f, x, 4.569, 0.818, 1.634, 1.374, pale);
  rod(f.at(x, 5.347, 0.872), f.at(x, 4.858, 0.872), 0.023, iron, 6);
  rod(f.at(x, 4.629, 0.872), f.at(x, 4.945, 0.872), 0.107, lamp, 5, 0.181);
  rod(f.at(x, 4.929, 0.872), f.at(x, 5.039, 0.872), 0.223, iron, 5, 0.039);
  emitter(f.at(x, 4.793, 0.915), 6, 17, 0xffd39b, 3);
  for (const d of pair) {
    const a = x + d * 1.346;
    opening(f, a, 0.419, 5.647, 7.444, d < 0 ? 0 : x + 0.612, d < 0 ? x - 0.612 : w, 5.376, 8.967, false, true);
  }
  opening(f, x, 0.58, 5.647, 7.697, x - 0.612, x + 0.612, 5.376, 8.967, true, true);
  f.ledge(x - 1.997, x + 1.997, 5.38, 5.581, -0.197, 0.256, light);
  for (const d of pair)
    for (let j = 0; j < 13; j++) {
      const a = x + d * 2.554,
        z = 5.598 + j * 0.218;
      f.ledge(a - 0.166, a + 0.166, z, z + 0.132, -0.18, 0.053, header);
    }
  f.ledge(0, w, 8.728, 9.116, -0.249, 0.37, light);
  f.ledge(0, w, 9.098, 9.197, -0.387, 0.477, oxide);
  const g = shift(f, -0.253);
  opening(g, x, 0.548, 9.651, 11.142, x - 1.813, x + 1.813, 9.171, 11.615, false, true);
  for (const d of pair) g.ledge(x + d * 1.79 - 0.079, x + d * 1.79 + 0.079, 9.177, 11.625, -2.354, 0.02, header);
  for (const s of pair) {
    // S-shaped red brick shoulders either side of the arched attic.
    const p = (i) => g.at(x + s * (1.737 + 0.073 * i), 10.814 - 0.79 * Math.sin((i * Math.PI) / 20), 0.057);
    for (let i = 0; i < 10; i++) {
      const a = p(i),
        b = p(i + 1);
      const l = v(a.x, a.y, 9.127),
        r = v(b.x, b.y, 9.127);
      if (s > 0) quad(r, l, a, b, header);
      else quad(l, r, b, a, header);
      rod(a, b, 0.081, oxide, 6);
    }
    g.ledge(x + s * 2.328 - 0.116, x + s * 2.328 + 0.116, 9.156, 9.991, -1.064, 0.037, header);
  }
  segmental(g, x, 11.59, 0.857, 1.824, 0.029, light, header);
  segmental(g, x, 11.683, 0.928, 1.897, 0.087, oxide);
}
export function hilda(f, z, h, p, id) {
  if (id !== 138539 || h < 10) return;
  const w = f.width,
    x = f.o.x,
    y = f.o.y;
  const garden = x < 550 && y > 386 && y < 400.5;
  const east = f.n.x > 0.94,
    south = y < 363 && x > 550,
    entry = east && x > 565 && x < 566 && y > 395 && y < 397;
  const wing = east && x > 566 && y > 376 && w > 10;
  const n = wing ? 3 : Math.max(1, Math.round(w / (south ? 3.17 : 3.06)));
  const t = garden ? 6.503 : south ? 8.857 : eave;
  if (entry) return portico(f);
  const lower = (a, b, c, r) => opening(f, c, r, 0.546, 1.73, a, b, -0.169, 2.169);
  if (w < 2.703) f.panel(0, w, -0.169, t, 0, brick);
  else
    for (let i = 0; i < n; i++) {
      const c = wing ? w / 2 + (i - 1) * 3.356 : (w * (i + 0.5)) / n;
      const a = wing && i ? c - 1.678 : (w * i) / n,
        b = wing && i < 2 ? c + 1.678 : (w * (i + 1)) / n;
      const r = Math.min(0.548, (b - a) * 0.24);
      lower(a, b, c, r * 0.937);
      if (wing) {
        opening(f, c, 0.56, 2.774, 4.794, a, b, 2.169, 6.104, true, true);
        f.panel(a, b, 6.104, t, 0, brick);
      } else {
        opening(f, c, r, 2.78, 4.687, a, b, 2.169, garden ? t : 5.487);
        if (!garden) opening(f, c, r, 6.069, 7.922, a, b, 5.487, t);
      }
      if (!garden && w > 4.4 && c > (east ? 1.16 : 1.765) && c < w - (east ? 1.16 : 1.765))
        attic(f, c, t + 0.427, 1.34);
    }
  f.ledge(0, w, 1.884, 2.063, -0.069, 0.166, ashlar);
  f.ledge(0, w, 2.061, 2.119, -0.058, 0.197, pale);
  f.ledge(0, w, t - 0.472, t - 0.301, -0.05, 0.182, light);
  f.ledge(-0.059, w + 0.059, t - 0.312, t - 0.13, -0.072, 0.316, light);
  f.ledge(-0.166, w + 0.166, t - 0.141, t + 0.015, -0.081, 0.398, ashlar);
  f.ledge(-0.154, w + 0.154, t - 0.017, t + 0.061, -0.046, 0.414, oxide);
  if (east && x > 564)
    for (let a = 0.118; a < w - 0.08; a += 0.447)
      f.ledge(a - 0.056, a + 0.056, t - 0.41, t - 0.25, 0.156, 0.267, pale);
  if (wing)
    for (const a of [0.17, w - 0.17])
      for (let k = 0; k < 18; k++)
        f.ledge(a - 0.171, a + 0.171, 2.16 + k * 0.36, 2.326 + k * 0.36, -0.063, 0.093, header);
}
function slope(ring, cap, z, h) {
  for (let i = 0; i < ring.length; i++) {
    const j = (i + 1) % ring.length;
    const a = v(...ring[i], z),
      b = v(...ring[j], z),
      u = v(...cap[i], h),
      t = v(...cap[j], h);
    quad(b, a, u, t, slate);
    rod(a, u, 0.048, oxide, 5);
    rod(u, t, 0.091, oxide, 6);
  }
  plate(cap, h, new M(0xbcb8ae, 0.0214));
}
export function hildaRoof() {
  slope(
    [
      [535.83, 451.11],
      [548.93, 451.14],
      [549.16, 421.38],
      [566.59, 421.42],
      [566.63, 407.64],
      [564.71, 407.63],
      [564.64, 378.73],
      [568.26, 378.73],
      [568.29, 365.52],
      [532.28, 365.43],
      [532.25, 378.57],
      [551.38, 378.62],
      [551.79, 408.72],
      [535.94, 408.44],
    ],
    [
      [537.65, 448.87],
      [546.24, 448.92],
      [546.66, 419.18],
      [564.29, 419.35],
      [564.28, 410.76],
      [562, 410.46],
      [562.31, 376.52],
      [565.87, 376.5],
      [565.91, 367.96],
      [534.17, 367.83],
      [534.4, 376.5],
      [553.31, 376.8],
      [553.37, 410.65],
      [537.99, 410.47],
    ],
    eave,
    apex,
  );
  slope(
    [
      [551.71, 362.36],
      [566.57, 361.97],
      [566.63, 337.14],
      [551.77, 337.11],
    ],
    [
      [553.81, 362.3],
      [563.72, 361.96],
      [563.85, 337.14],
      [554.03, 337.11],
    ],
    8.857,
    11.45,
  );
  B(553.42, 361.98, 8.764, 561.35, 368.87, 11.338, brick);
  B(552.931, 361.935, 11.323, 561.468, 368.911, 11.494, oxide);
  B(532.296, 363.346, 8.848, 537.598, 365.633, 9.293, slate);
  B(548.809, 444.01, 8.847, 550.134, 447.224, 9.37, oxide);
  chimney(564.344, 378.634, 8.711, 13.158, brick, 3, true, 'octagon');
  B(534.115, 386.974, 6.341, 538.552, 399.703, 6.503, ash);
  B(538.477, 388.254, 6.341, 551.825, 398.977, 6.503, new M(0x75724f, 0.0217));
  for (const y of [388.58, 398.639]) shrubs(539.239, 550.848, y, 6.482, 0.419);
  for (const [x, y, u, t] of [
    [540.811, 406.413, 544.442, 409.622],
    [549.641, 385.227, 552.651, 388.873],
  ]) {
    B(x, y, 9.084, u, t, 11.529, brick);
    B(x - 0.169, y - 0.178, 11.474, u + 0.176, t + 0.129, 11.662, oxide);
  }
  const s = hildaDoor;
  for (let i = 0; i < s.count; i++) {
    const t = top - s.rise * i,
      a = s.x + (i ? s.depth + i * s.tread : 0),
      b = s.x + s.depth + (i + 1) * s.tread;
    B(a, s.y - s.half, 0.103, b, s.y + s.half, t, ashlar);
    B(b - 0.084, s.y - s.half, t - 0.053, b + 0.018, s.y + s.half, t + 0.005, light);
  }
  for (const d of pair) {
    const rail = (t) =>
      v(
        s.x + 1.014 + t * 2.024,
        s.y + d * (1.352 + t * 0.783),
        top + 0.877 - 0.521 * t + 0.067 * Math.sin(t * Math.PI),
      );
    for (let i = 0; i < 11; i++) {
      const a = rail(i / 10);
      rod(v(a.x, a.y, a.z - 0.995), a, 0.021, iron, 5);
      if (i) rod(rail((i - 1) / 10), a, 0.029, iron, 6);
    }
    place(v(565.21, s.y + d * 3.11), v(0, d), () => shrubs(0, 8.41, 0, 0.137, 0.837));
  }
  plate(
    [
      [565.651, 390.68],
      [568.495, 390.665],
      [569.66, 389.702],
      [570.632, 386.427],
      [573.561, 378.122],
      [576.021, 377.109],
      [576.217, 379.733],
      [573.349, 388.224],
      [572.911, 393.069],
      [574.84, 402.484],
      [576.721, 405.943],
      [575.421, 407.504],
      [572.946, 405.558],
      [569.627, 397.691],
      [568.292, 395.737],
      [565.654, 395.747],
    ],
    0.17,
    new M(0x7e7972, 0.0222),
  );
  plate(
    [
      [565.981, 390.479],
      [568.677, 390.48],
      [570.431, 385.461],
      [573.61, 378.173],
      [576.412, 377.892],
      [573.036, 388.119],
      [573.412, 396.042],
      [576.186, 406.246],
      [574.313, 406.866],
      [569.184, 396.177],
      [566.357, 395.938],
    ],
    0.172,
    new M(0x787570, 0.0214),
  );
  B(572.61, 392.016, 0.08, 577.191, 394.36, 0.176, ash);
  const board = segment([574.011, 389.513], [574.007, 387.144]);
  for (const x of [0.052, 2.327]) board.ledge(x - 0.057, x + 0.057, 0.164, 1.916, -0.132, 0.058, iron);
  board.ledge(0.104, 2.27, 0.582, 1.906, -0.079, 0.032, iron);
  board.panel(0.158, 2.204, 0.666, 1.823, 0.049, light);
  letters(board, 'ST HILDAS', 1.183, 1.118, 1.716, 0.282, 0.062, metal);
  board.panel(0.504, 0.524, 1.352, 1.421, 0.089, metal);
  letters(board, '44 DEVONSHIRE', 1.184, 0.836, 1.593, 0.108, 0.063, metal);
}
