import {shrubLine} from './border-leaves.js';
// Odd-numbered houses back *onto* the lane. Separate lot measurements for
// both sides of the row. The hip and gable locations follow aerial coverage.
// The timber joinery is informed by 73 D'Arcy, not a surveyed elevation.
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
  iron,
  zinc,
  tin,
  cast,
  daylight,
  slate,
  oak,
} from './kit.js';
import {
  paint,
  black,
  brass,
  chalk,
  redOak,
  terracotta,
  limestone,
  mould,
  chamber,
  surround,
  sill,
  rail,
  curved,
  flutes,
  scupper,
} from './joinery.js';
import { florist } from './fittings.js';
const lawn = paint(0x7d894f, 0.0217),
  soot = paint(0x51463e, 0.0213),
  porcelain = paint(0xf0e8d6, 0.0214),
  gravel = paint(0x8c8578, 0.0213),
  asphalt = paint(0x676765, 0.0213),
  mulch = paint(0x644c35, 0.0217),
  eaves = paint(0x494540, 0.144),
  bay = paint(0x5d2528),
  clay = paint(0x924834, 0.0215),
  runner = paint(0x8b6744, 0.0218),
  buff = paint(0xb49066, 0.0215),
  plaster = paint(0xd0baa3, 0.0214),
  rust = paint(0x99473e, 0.0215),
  leaf = paint(0x234d44),
  fleet = paint(0x3f5463),
  tile = paint(0x79594f, 0.142),
  ash = paint(0xb8b0a2, 0.0214);
export function inset(l, r, b, t, s, c, wall, frame, finish, div = 1, trim = limestone) {
  const x = (l + r) / 2,
    a = l + (r - l) * 0.137,
    d = r - (r - l) * 0.137;
  panel(l, a, 0, b, t, wall);
  panel(d, r, 0, b, t, wall);
  panel(a, d, 0, b, s, wall);
  panel(a, d, 0, c, t, wall);
  chamber(a, d, s, c, 0, 1.937, runner, paint(0x715f51), plaster, porcelain);
  panel(a, d, 0.166, s, c, windowGlass);
  surround(a + 0.036, d - 0.036, s + 0.036, c - 0.036, 0.064, 0.192, frame, 0.042);
  const high = finish === 'desk' || finish === 'tea' || finish === 'sink' ? c - 0.411 : (s + c) * 0.5;
  mould(a, d, 0.096, 0.196, high - 0.025, high + 0.027, frame);
  for (let j = 1; j < div; j++) {
    const p = a + ((d - a) * j) / div;
    mould(p - 0.034, p + 0.034, 0.063, 0.176, s, c, frame);
  }
  sill(a, d, s, trim);
  mould(a - 0.049, d + 0.048, -0.076, 0.007, c, c + 0.123, trim);
  if (finish === 'curtain') {
    for (const [u, p] of [
      [a + 0.021, a + (d - a) * 0.191],
      [d - (d - a) * 0.217, d - 0.019],
    ])
      flutes(u, p, s, c, 0.398, 5, cream, cast);
    panel(a, d, 0.416, c - 0.185, c, cream);
    B(a + 0.061, 1.044, s, d - 0.04, 1.581, s + 0.248, redOak);
    panel(a + 0.107, d - 0.083, 1.036, s + 0.038, s + 0.211, runner);
  } else if (finish === 'blind' || finish === 'shade') {
    const drop = finish === 'shade' ? 0.47 : 0.79;
    const z = c - (c - s) * drop;
    panel(a, d, 0.414, z, c, finish === 'shade' ? cream : cast);
    for (let h = z; h < c - 0.036; h += 0.099) panel(a, d, 0.406, h, h + 0.018, finish === 'shade' ? cast : porcelain);
    for (const p of [a + 0.07, d - 0.07]) pole(p, 0.394, z, c, 0.007, soot, 4);
  } else if (finish === 'tea') {
    B(a + 0.026, 1.052, s, d - 0.026, 1.594, s + 0.423, leaf);
    B(a + 0.079, 0.981, s + 0.087, d - 0.081, 1.371, s + 0.192, paint(0x73817b));
    pole(x, 0.723, s, s + 0.044, 0.357, oak, 9);
    pole(x - 0.099, 0.762, s + 0.044, s + 0.231, 0.084, chalk, 7);
    pole(x + 0.163, 0.704, s + 0.044, s + 0.14, 0.066, cast, 7);
    pole(x + 0.171, 0.687, c - 0.577, c, 0.013, oak, 5);
    rod(v(x + 0.171, 0.687, c - 0.61), v(x + 0.171, 0.687, c - 0.425), 0.211, cream, 7, 0.085);
  } else if (finish === 'desk') {
    B(a + 0.03, 0.678, s, d - 0.036, 1.35, s + 0.069, oak);
    B(x - 0.292, 1.094, s + 0.173, x + 0.292, 1.179, s + 0.538, iron);
    B(x - 0.054, 1.11, s + 0.044, x + 0.057, 1.152, s + 0.196, tin);
    B(x - 0.153, 1.61, s + 0.324, x + 0.135, 1.702, s + 0.762, fleet);
    for (const p of [a + 0.079, a + 0.16, a + 0.229]) B(p, 0.844, s + 0.063, p + 0.067, 1.034, s + 0.337, redOak);
  } else if (finish === 'sink') {
    B(a + 0.023, 0.714, s, d - 0.024, 1.256, s + 0.152, oak);
    B(x - 0.273, 0.741, s + 0.152, x + 0.334, 1.188, s + 0.178, zinc);
    pole(x, 0.93, s + 0.166, s + 0.456, 0.026, tin, 6);
    rod(v(x, 0.93, s + 0.448), v(x + 0.203, 0.93, s + 0.456), 0.027, tin, 6);
    pole(x + 0.203, 0.93, s + 0.393, s + 0.465, 0.028, tin, 6);
    panel(a, d, 0.493, c - 0.239, c, leaf);
  } else if (finish === 'fern') {
    florist(x, 0.675, s + 0.01, 4);
    panel(a, d, 0.874, c - 0.35, c, cast);
  } else {
    // Partly screened service window.
    panel(a, d, 0.477, s + 0.031, c - 0.029, ash);
    for (let p = a + 0.089; p < d; p += 0.164) panel(p, p + 0.036, 0.46, s + 0.042, c - 0.04, cream);
  }
}
export function door(l, r, h, wall, colour, num, b = 0.222, fan = false) {
  const x = (l + r) * 0.5,
    a = x - 0.538,
    d = x + 0.538,
    t = b + 2.346;
  panel(l, a, 0, 0, h, wall);
  panel(d, r, 0, 0, h, wall);
  panel(a, d, 0, 0, b, limestone);
  panel(a, d, 0, t, h, wall);
  chamber(a, d, b, t, 0, 1.966, redOak, plaster, wall, cream);
  panel(a, d, 0.199, b, t, glass);
  surround(a + 0.045, d - 0.045, b + 0.046, t - 0.044, 0.094, 0.228, colour, 0.058);
  mould(a + 0.034, d - 0.034, 0.135, 0.242, b + 0.053, b + 0.784, colour);
  for (const q of [x - 0.2, x + 0.2]) {
    surround(q - 0.156, q + 0.155, b + 0.212, b + 0.681, 0.091, 0.147, colour, 0.024);
    panel(q - 0.123, q + 0.121, 0.129, b + 0.235, b + 0.656, soot);
  }
  mould(a, d, 0.109, 0.224, b + 2.01, b + 2.099, colour);
  if (fan) {
    curved(a - 0.085, d + 0.08, t - 0.006, 0.194, -0.148, 0.012, 0.108, limestone, wall, 11);
    for (const p of [a + 0.23, d - 0.23]) rod(v(x, 0.124, b + 2.073), v(p, 0.122, t - 0.036), 0.016, colour, 5);
  } else mould(a - 0.108, d + 0.109, -0.113, 0.039, t, t + 0.149, cast);
  if (num) {
    mould(x - 0.221, x + 0.221, 0.081, 0.133, b + 2.106, t - 0.031, black);
    letters(String(num), x, 0.067, b + 2.205, 0.267, 0.136, porcelain, 0, 0.008);
    mould(a - 0.196, a - 0.061, -0.066, 0.024, b + 1.026, b + 1.286, brass);
    roundel(a - 0.131, -0.074, b + 1.239, 0.024, iron, 7);
  }
  mould(a - 0.059, d + 0.061, -0.124, 0.214, b - 0.084, b + 0.01, cast);
  const wood = num && [79, 83, 87, 97, 101, 105].includes(num);
  if (wood) {
    mould(a + 0.036, d - 0.036, 0.144, 0.212, b + 0.781, b + 2.024, colour);
    panel(x - 0.223, x + 0.224, 0.134, b + 1.123, b + 1.833, black);
    surround(x - 0.233, x + 0.233, b + 1.116, b + 1.843, 0.093, 0.161, colour, 0.034);
    panel(x - 0.194, x + 0.196, 0.131, b + 1.168, b + 1.786, paint(0x6c7574, 0.371));
    mould(x - 0.165, x + 0.163, 0.065, 0.159, b + 0.827, b + 0.918, brass);
  } else {
    for (const p of [x - 0.158, x + 0.158]) mould(p - 0.012, p + 0.012, 0.104, 0.184, b + 0.746, b + 2.031, colour);
    for (const z of [b + 1.191, b + 1.611]) mould(a + 0.041, d - 0.042, 0.114, 0.182, z, z + 0.032, colour);
    flutes(a + 0.044, d - 0.046, b + 0.814, b + 1.964, 0.603, 9, cream, ash);
  }
  pole(d - 0.124, 0.046, b + 0.822, b + 1.121, 0.021, brass, 7);
  for (const q of [0.878, 1.071]) rod(v(d - 0.124, 0.042, b + q), v(d - 0.124, 0.189, b + q), 0.019, brass, 5);
  B(a + 0.09, 1.438, b, d - 0.127, 1.952, b + 0.122, oak);
  pole(x, 1.041, t - 0.32, t, 0.014, black, 5);
  pole(x, 1.041, t - 0.433, t - 0.308, 0.109, daylight, 7);
}
export function peak(l, r, h, wall, slope, trim) {
  const x = (l + r) * 0.5,
    H = h + Math.min((r - l) * 0.51, 1.93);
  const a = v(l, -0.095, h - 0.102),
    b = v(r, -0.095, h - 0.102),
    c = v(x, -0.095, H),
    ridge = v(x, 4.119, H - 0.162);
  quad(a, b, c, c, wall);
  quad(a, c, ridge, v(l, 4.119, h), slope);
  quad(c, b, v(r, 4.119, h), ridge, slope);
  quad(v(l, 4.119, h), ridge, v(r, 4.119, h), v(r, 4.119, h), wall);
  for (const p of [a, b]) {
    rod(p, c, 0.097, trim, 5);
    rod(v(p.x, -0.106, h + 0.08), v(x, -0.106, H + 0.161), 0.054, slate, 5);
    B(p.x - 0.104, -0.152, h - 0.309, p.x + 0.103, 0.068, h + 0.023, trim);
  }
  const z = h + 0.191,
    T = h + (H - h) * 0.478;
  mould(x - 0.249, x + 0.249, -0.179, 0.048, z, T, iron);
  for (let a = z + 0.041; a < T - 0.039; a += 0.067) mould(x - 0.228, x + 0.228, -0.202, -0.143, a, a + 0.026, zinc);
  surround(x - 0.274, x + 0.274, z, T, -0.214, 0.033, trim, 0.041);
}
export function post(x, y, wall, trim, top) {
  B(x - 0.171, y - 0.156, 0.139, x + 0.171, y + 0.148, 0.911, wall);
  B(x - 0.196, y - 0.179, 0.897, x + 0.196, y + 0.173, 0.993, cream);
  rod(v(x, y, 0.994), v(x, y, top), 0.105, trim, 8, 0.074);
  for (const z of [1.02, 1.147, top - 0.177, top - 0.094]) pole(x, y, z, z + 0.054, 0.122, trim, 8);
  B(x - 0.151, y - 0.147, top - 0.057, x + 0.151, y + 0.155, top + 0.064, trim);
}
function frontWalk(w, d, doors, finish) {
  const sky = finish === oak ? gravel : lawn;
  B(0.002, -d, 0.047, w - 0.003, 0.049, 0.129, sky);
  for (const x of doors) {
    const l = Math.max(0, x - 0.773),
      r = Math.min(w, x + 0.773);
    B(l, -d, 0.074, r, 0.026, 0.136, finish);
    for (let y = -d + 0.09; y < -0.327; y += 0.796) roofPanel(l, r, y, y + 0.017, 0.14, slate);
    for (const p of [l + 0.03, r - 0.078]) roofPanel(p, p + 0.047, -d, -0.091, 0.142, limestone);
  }
}
function porch(l, r, x, cut, wall, trim, projection, upper) {
  const a = l + 0.139,
    b = r - 0.139,
    z = 3.012,
    p = -projection;
  B(l, p - 0.136, 0.075, r, 0.066, 0.228, ash);
  for (let u = l + 0.082; u < r; u += 0.198) roofPanel(u - 0.026, u - 0.009, p + 0.013, -0.023, 0.232, limestone);
  B(l, p - 0.237, z, r, 0.023, z + 0.159, trim);
  B(l - 0.066, p - 0.299, z + 0.151, r + 0.059, 0.067, z + 0.213, eaves);
  for (const x of [a, cut, b]) post(x, p + 0.131, wall, trim, z);
  for (let u = l + 0.126; u < r - 0.067; u += 0.149)
    mould(u - 0.034, u + 0.031, p - 0.261, p - 0.213, z + 0.026, z + 0.129, porcelain);
  const L = x < cut ? cut + 0.133 : a + 0.136,
    R = x < cut ? b - 0.136 : cut - 0.137;
  rail(L, R, p + 0.158, 0.228, 0.781, trim, 0.148);
  for (const u of [L, R]) rod(v(u, p + 0.14, 0.981), v(u, -0.026, 0.981), 0.039, trim, 5);
  if (upper) rail(a, b, p + 0.032, z + 0.222, 0.913, iron);
  B(x - 0.764, p - 0.399, 0.117, x + 0.764, p - 0.051, 0.184, cast);
}
function frontage(l, r, h, num, axis, wall, trim, form, room) {
  const x = l + axis,
    left = x < (l + r) / 2,
    cut = left ? l + axis * 2 : r - (r - x) * 2,
    d = left ? l : cut,
    e = left ? cut : r,
    a = left ? cut : l,
    c = left ? r : cut,
    T = Math.min(3.479, h * 0.43),
    upper = h > 9 ? h - 2.48 : h;
  const light = trim === black ? cast : porcelain;
  door(d, e, T, wall, trim, num, 0.227, form === 'arch' || form === 'hip');
  inset(a, c, 0, T, 0.749, T - 0.495, wall, form === 'rail' ? trim : light, room, form === 'porch' ? 1 : 2);
  if (form === 'rail' || form === 'porch')
    porch(l, r, x, cut, wall, form === 'rail' ? black : light, 1.44, form === 'rail');
  else if (form === 'shed') {
    mould(l + 0.147, r - 0.14, -0.824, 0.06, 2.781, 2.933, trim);
    for (const p of [l + 0.23, r - 0.231]) rod(v(p, -0.723, 2.86), v(p, -0.076, 3.161), 0.026, iron, 5);
  } else {
    for (const p of [d + 0.129, e - 0.133]) {
      mould(p - 0.063, p + 0.062, -0.097, 0.029, 1.668, 1.999, trim);
      mould(p - 0.046, p + 0.046, -0.137, -0.086, 1.737, 1.942, daylight);
    }
    if (form === 'hip') {
      B(a + 0.189, -0.323, 0.132, c - 0.237, 0.064, 0.511, wall);
      mould(a + 0.151, c - 0.196, -0.379, 0.056, 0.497, 0.567, trim);
      for (const q of [a + 0.616, c - 0.638]) florist(q, -0.209, 0.567, 3);
    }
  }
  inset(
    a,
    c,
    T,
    upper,
    T + (form === 'rail' ? 0.214 : 0.741),
    upper - 0.716,
    wall,
    trim,
    room === 'desk' ? 'blind' : 'curtain',
    form === 'rail' ? 2 : 1,
  );
  inset(d, e, T, upper, T + 1.088, upper - 0.648, wall, trim, form === 'arch' ? 'fern' : 'shade');
  if (upper < h)
    inset(l, r, upper, h, upper + 0.579, h - 0.441, wall, porcelain, form === 'rail' ? 'shade' : 'fern', 3);
  mould(l, r, -0.216, 0.056, h - 0.192, h - 0.073, trim);
  if (form === 'hip') {
    const b = v(l, -0.076, h),
      c = v(r, -0.076, h),
      u = v((l + r) * 0.5, 2.694, h + 1.627);
    quad(b, c, u, u, tile);
    quad(b, u, v(l, 5.39, h), v(l, 5.39, h), tile);
    quad(c, v(r, 5.39, h), u, u, tile);
    quad(v(r, 5.39, h), v(l, 5.39, h), u, u, tile);
  } else if (form === 'flat' || form === 'shed') {
    mould(l, r, -0.141, 0.024, h - 0.522, h - 0.237, wall);
    mould(l, r, -0.247, 0.114, h - 0.154, h + 0.063, slate);
    if (form === 'shed')
      for (let u = l + 0.126; u < r; u += 0.192) mould(u - 0.044, u + 0.043, -0.118, 0.007, h - 0.449, h - 0.256, trim);
  } else {
    peak(a, c, h, wall, tile, light);
    mould(d, e, -0.141, 0.036, h - 0.413, h - 0.237, wall);
    if (form === 'arch') curved(d + 0.182, e - 0.184, upper - 0.672, 0.225, -0.117, -0.009, 0.12, wall, cast, 11);
  }
  const p = left ? l + 0.105 : r - 0.11;
  scupper(p, -0.118, h - 0.204, trim);
  if (num === 85 || num === 93 || num === 101) {
    B(p - 0.096, 0.655, h - 0.19, p + 0.376, 1.248, h + 0.95, wall);
    B(p - 0.123, 0.601, h + 0.911, p + 0.403, 1.311, h + 1.032, ash);
    pole(p + 0.143, 0.845, h + 1.027, h + 1.29, 0.118, terracotta, 6);
  }
}
function darcyOdd(id, i, w, h) {
  if (id === 141298) {
    if (i === 52) {
      door(0, 1.912, 3.341, rust, bay, 77, 0.221, true);
      inset(1.912, w, 0, 3.341, 1.012, 2.847, rust, chalk, 'fern');
      inset(0, w, 3.341, h, 4.296, 6.293, rust, chalk, 'curtain', 2);
      mould(0.016, w - 0.019, -1.079, 0.056, 3.037, 3.213, chalk);
      for (const p of [0.207, w - 0.226]) post(p, -0.912, rust, porcelain, 3.037);
      frontWalk(w, 6.337, [0.956], limestone);
    } else if (i === 54) {
      inset(0, w, 0, 3.557, 0.612, 2.913, rust, black, 'tea', 3);
      inset(0, w, 3.557, h, 4.102, 6.451, rust, black, 'blind', 2);
      rail(0.144, w - 0.129, -0.575, 0.282, 0.821, iron);
      B(0.012, -0.711, 0.164, w - 0.029, 0.042, 0.314, ash);
      peak(0, w, h, rust, tile, cream);
      frontWalk(w, 5.106, [], limestone);
    } else if (i === 57) {
      // Stepped 79–83 terrace and its two different porch depths.
      frontage(0, 4.722, h, 79, 0.912, clay, black, 'rail', 'desk');
      frontage(4.722, 9.601, h, 81, 3.966, rust, leaf, 'porch', 'curtain');
      frontage(9.601, w, h, 83, 1.028, rust, bay, 'arch', 'fern');
      frontWalk(w, 6.436, [0.912, 8.688, 10.629], cast);
      for (const x of [2.191, 6.012, 13.782]) B(x - 0.402, -4.571, 0.127, x + 0.423, -2.381, 0.221, mulch);
      B(9.438, -5.821, 0.124, 9.61, -1.521, 0.571, rust);
      B(9.392, -5.887, 0.57, 9.659, -1.499, 0.649, cream);
    } else if (i === 59) {
      frontage(0, 4.496, h, 85, 3.552, plaster, leaf, 'flat', 'tea');
      frontage(4.496, 9.224, h, 87, 3.828, plaster, fleet, 'shed', 'shade');
      frontage(9.224, w, h, 89, 0.991, plaster, black, 'flat', 'curtain');
      frontWalk(w, 2.947, [3.552, 8.324, 10.215], limestone);
      for (let x of [1.25, 6.061, 12.74]) {
        mould(x - 0.545, x + 0.534, -0.226, 0.021, 0.249, 0.525, runner);
        for (const p of [x - 0.237, x + 0.23]) florist(p, -0.117, 0.526, 3, true);
      }
    } else if (i === 62) {
      frontage(0, 5.264, h, 91, 4.308, buff, leaf, 'hip', 'sink');
      frontage(5.264, w, h, 93, 1.031, rust, chalk, 'hip', 'desk');
      frontWalk(w, 5.764, [4.308, 6.295], cast);
      B(5.195, -4.088, 0.132, 5.327, -0.181, 0.441, clay);
    } else return false;
  } else if (id === 141055 && i === 2) {
    frontage(0, 5.116, h, 99, 0.932, plaster, black, 'hip', 'shade');
    frontage(5.116, w, h, 101, 3.844, clay, fleet, 'porch', 'tea');
    frontWalk(w, 5.837, [0.932, 8.96], ash);
    B(4.871, -5.089, 0.07, 5.256, -0.239, 0.379, clay);
    B(4.836, -5.125, 0.356, 5.28, -0.196, 0.428, ash);
    rail(1.991, 4.738, -4.836, 0.137, 0.656, iron);
  } else if (id === 141295 && i === 13) {
    frontage(0, 5.958, h, 95, 4.902, rust, bay, 'porch', 'tea');
    frontage(5.958, w, h, 97, 0.998, rust, leaf, 'hip', 'curtain');
    frontWalk(w, 8.71, [4.902, 6.956], cast);
    for (const x of [1.987, 9.824]) {
      B(x - 0.714, -5.466, 0.131, x + 0.747, -3.123, 0.224, mulch);
      B(x - 0.812, -5.586, 0.145, x + 0.81, -5.42, 0.392, clay);
    }
  } else if (id === 141046 && i === 13) {
    frontage(0, 5.274, h, 103, 1.005, clay, chalk, 'arch', 'desk');
    frontage(5.274, w, h, 105, 4.414, clay, leaf, 'hip', 'blind');
    frontWalk(w, 6.014, [1.005, 9.688], ash);
  } else return false;
  return true;
}
// The 141055/7 datum (178.16,80.95) is parallel to the street and its
// opposite lane. Keep the lane continuous past the two projecting yards.
function backLane() {
  const patch = (x, y, r, s, z, m) => B(x - 178.16, y - 80.95, 0.004, r - 178.16, s - 80.95, z, m);
  const line = (x, y, r, s, z, m) => roofPanel(x - 178.16, r - 178.16, y - 80.95, s - 80.95, z, m);
  // The broad tar box used to cross the Huron inlet and the concrete
  // blocks. EOR 43561 now belongs to the rendered laneway in access.js.
  patch(180.09, 55.35, 192.24, 82.34, 0.029, gravel);
  patch(187.5, 82.24, 190.592, 102.584, 0.036, asphalt);
  patch(160.497, 69.001, 180.135, 82.815, 0.031, lawn);
  patch(163.515, 74.897, 187.868, 82.154, 0.035, gravel);
  patch(180.817, 54.83, 187.457, 79.273, 0.036, ash);
  patch(192.195, 55.406, 203.567, 69.724, 0.031, soot);
  patch(201.012, 69.444, 203.918, 83.682, 0.032, asphalt);
  patch(203.354, 55.451, 213.897, 77.836, 0.036, gravel);
  patch(213.852, 55.35, 227.773, 71.71, 0.039, lawn);
  patch(227.674, 55.445, 238.655, 74.742, 0.034, gravel);
  patch(238.545, 55.381, 250.031, 71.978, 0.036, ash);
  // Centre line is an expansion joint, not a traffic stripe.
  for(let x=169.076;x<249.221;x+=3.227){
    const y=49.976;
    line(x,y,x+.028,51.891,.12,soot);
    line(x,51.937,x+.028,53.562,.12,soot);
  }
  line(168.531,51.891,250.812,51.937,.12,soot);
  for (let y = 56.681; y < 79.39; y += 3.153) line(180.93, y, 187.27, y + 0.038, 0.042, slate);
  for (const x of [181.087, 187.163]) line(x, 55.684, x + 0.078, 78.413, 0.046, cast);
  for (const x of [
    192.642, 195.396, 198.122, 200.821, 206.831, 209.734, 212.337, 228.651, 231.294, 233.991, 236.731, 242.91, 245.58,
    248.31,
  ]) {
    line(x, 55.863, x + 0.061, 61.193, 0.048, cream);
    // Individual wheel stops between the marked bays. Seat them in
    // the asphalt and give each stop a bevelled top and anchor caps.
    if(x>=192.642&&x<=200.821){
      const u=x-178.16;
      B(u+.437,-20.319,.023,u+2.112,-20.168,.136,cast);
      B(u+.457,-20.304,.134,u+2.092,-20.183,.16,limestone);
      for(const p of [u+.556,u+1.993])pole(p,-20.244,.156,.164,.017,zinc,7);
    }else patch(x + 0.437, 60.631, x + 2.112, 60.782, 0.16, cast);
  }
  for (const [x, y, r, s] of [
    [163.92, 75.37, 169.97, 76.6],
    [175.627, 76.51, 176.913, 80.139],
    [190.86, 63.08, 191.792, 69.566],
    [194.26, 62.354, 201.472, 68.251],
    [208.146, 64.117, 209.158, 74.38],
    [216.017, 58.345, 221.81, 63.839],
    [224.33, 62.16, 226.87, 68.762],
    [230.885, 62.823, 232.42, 69.046],
    [236.179, 66.181, 237.821, 71.327],
    [246.003, 62.482, 249.402, 65.129],
  ]) {
    patch(x - 0.094, y - 0.094, r + 0.094, s + 0.094, 0.11, runner);
    patch(x, y, r, s, 0.124, mulch);
    if(x===194.26||x===190.86)continue;
    for (const q of [x + 0.314, r - 0.325]) {
      const dx = q - 178.16,
        dy = (y + s) * 0.5 - 80.95;
      for (const offset of [-0.254, 0.141, 0.491])
        rod(v(dx, dy + offset, 0.121), v(dx + 0.121, dy + offset - 0.113, 0.638), 0.298, lawn, 7, 0.179);
    }
  }
  for (const x of [183.716, 207.308, 238.388]) {
    line(x, 50.013, x + 0.734, 50.479, 0.121, iron);
    for (let q = 0; q < 8; q++) line(x + 0.061 + q * 0.089, 50.032, x + 0.097 + q * 0.089, 50.464, 0.127, zinc);
  }
  // Return at 141295/6. Keep the existing tree and both beds. The
  // lane-side strip to the east gives access around the larger bed.
  patch(201.576,62.199,202.886,69.641,.116,ash);
  patch(194.02,68.363,201.575,69.649,.118,ash);
  for(let n=0;n<7;n++){
    const y=62.233+n*1.056, x=194.062+n*1.069;
    line(201.606,y,202.851,y+1.024,.122,limestone);
    line(x,68.39,x+1.04,69.612,.124,cast);
  }
  for(const x of [194.256,201.364])patch(x,62.371,x+.113,68.241,.168,runner);
  // Detail the existing bed, front drain and narrow edge parallel to
  // the parking stops. All edging stays below the surrounding kerb.
  for(const y of [62.354,68.116])patch(194.369,y,201.364,y+.098,.162,runner);
  for(const x of [194.839,197.679,199.732]){
    patch(x,62.404,x+.063,62.466,.17,zinc);
    patch(x,68.076,x+.063,68.144,.173,zinc);
  }
  line(194.382,62.019,201.356,62.171,.055,iron);
  for(let x=194.419;x<201.259;x+=.128)line(x,62.03,x+.039,62.162,.062,zinc);
  line(192.376,62.184,194.106,62.251,.054,limestone);
  line(192.376,62.211,192.441,68.139,.058,limestone);
  for(const [x,y,rx,ry] of [[196.05,66.683,.733,.231],[198.32,64.249,.63,.452],[200.02,66.547,.261,.341]]){
    line(x-rx,y-ry,x+rx,y+ry,.131,gravel);
    line(x-rx+.033,y-ry+.039,x+rx-.027,y+ry-.031,.135,ash);
  }
  // Short planting drifts under the tree canopies, separated by
  // maintenance stones, with the driving aisle kept clear on the west.
  for(const [x,y,w,h] of [[194.86,67.609,1.755,.43],[196.917,67.522,.754,.582],
      [199.028,67.541,1.926,.432],[200.607,65.167,.491,.599],[200.448,63.378,.694,.396],
      [198.756,62.873,1.334,.273],[194.887,62.842,1.257,.266],[194.738,63.388,.857,.361],
      [195.116,65.786,1.491,.51],[196.431,65.428,.937,.398],[196.01,64.979,.74,.265],
      [191.041,64.428,.582,.422],[191.085,65.369,.456,.318],[191.053,67.708,.472,.559]])
    shrubLine(x-178.16,x+w-178.16,y-80.95,.124,h,h>.51);
  for(const [u,y,w,d] of [[196.39,63.479,.518,.603],[196.917,64.114,.681,.449],
      [197.626,65.137,.617,.41],[198.13,65.628,.552,.396],[198.653,66.243,.683,.426]]){
    line(u,y,u+w,y+d,.13,slate);
    line(u+.018,y+.022,u+w-.023,y+d-.029,.136,cast);
  }
  // The maintenance path joins the drain end, then turns around the
  // existing tree to the cross walk. No extra gate onto the lane.
  for(const [a,b,c,d] of [[195.878,62.492,196.337,62.92],[196.093,62.986,196.594,63.405],
      [197.254,64.666,197.768,65.049],[199.408,66.667,199.864,67.089],
      [199.762,67.169,200.221,67.621],[200.024,67.688,200.529,68.093]]){
    line(a,b,c,d,.132,ash);line(a+.016,b+.022,c-.018,d-.027,.137,limestone);
  }
  for(const [a,b,c,h] of [[194.587,64.312,195.867,.612],[195.414,65.081,195.784,.485],
      [195.174,67.192,196.427,.572],[197.237,63.124,198.651,.474],
      [199.011,63.784,200.237,.633],[198.783,64.723,200.096,.42],
      [199.351,65.712,200.375,.551],[196.789,66.867,198.268,.494]])
    shrubLine(a-178.16,c-178.16,b-80.95,.124,h,h>.55);
  for(const [a,b] of [[201.602,63.392],[201.602,67.113],[194.251,68.395]]){
    line(a,b,a+.495,b+.204,.127,iron);
    for(let s=.031;s<.47;s+=.067)line(a+s,b+.024,a+s+.032,b+.191,.13,zinc);
  }
  // Separate aprons behind the laundry, slot kitchen and shared passage.
  // Grates are flush and lie outside the porch stair landings.
  for(const [x,r,y,t,m] of [[176.994,179.598,74.026,80.756,ash],[183.057,186.21,75.229,80.985,limestone],
      [204.03,207.81,64.162,76.138,ash],[214.24,217.148,65.914,71.023,gravel],
      [219.936,222.211,64.947,71.251,ash],[232.831,235.852,66.179,73.985,limestone],
      [239.103,242.029,62.755,70.411,asphalt],[244.688,245.83,66.094,70.972,runner]]){
    line(x,y,r,t,.054,m);
    for(let s=y+.813;s<t;s+=1.226)line(x,s,r,s+.031,.057,soot);
    line(x+.092,y+.148,r-.096,y+.397,.062,iron);
    for(let q=x+.133;q<r-.153;q+=.111)line(q,y+.159,q+.036,y+.386,.067,zinc);
    for(const q of [x+.089,r-.154])line(q,y+.408,q+.061,t,.06,cast);
  }
  // Cross drains below the two parking courts. Follow their actual
  // widths, leaving the apron at 89 clear of the narrow kitchen leg.
  for(const [l,r,y] of [[181.142,186.932,69.461],[192.48,201.06,56.094],
      [204.145,213.69,61.57],[228.213,237.781,62.261],[242.516,249.885,61.346]]){
    line(l,y-.237,r,y+.237,.068,runner);
    line(l,y-.125,r,y+.125,.071,iron);
    for(let u=l+.064;u<r-.072;u+=.144)line(u,y-.114,u+.044,y+.116,.075,zinc);
    for(let u=l+.697;u<r-.161;u+=1.388)line(u,y-.232,u+.026,y+.237,.076,soot);
  }
  for(const [l,r,y,t] of [[178.224,180.501,79.56,80.896],[184.11,185.994,78.91,81.011],
      [209.117,211.616,71.039,77.178],[224.007,226.952,63.001,70.897],[230.01,232.816,69.4,74.251]]){
    line(l,y,r,t,.072,limestone);
    for(let q=y+.294;q<t-.042;q+=.456)line(l,q,r,q+.028,.079,slate);
    for(const x of [l+.044,(l+r)*.5,r-.051])line(x,y,x+.021,t,.081,slate);
  }
  // Timber separators lie well away from the door axes.
  for (const [x, y, s] of [
    [174.593, 76.942, 80.211],
    [182.161, 74.473, 79.921],
    [208.501, 70.3, 76.376],
    [218.694, 65.2, 70.5],
    [227.981, 60.4, 71.3],
    [233.74, 66.86, 73.684],
    [243.836, 64.366, 70.81],
  ]) {
    patch(x - 0.065, y, x + 0.066, s, 0.189, cast);
    for (const y1 of [y + 0.03, s - 0.03]) patch(x - 0.049, y1 - 0.054, x + 0.049, y1 + 0.054, 1.046, redOak);
    for (let z = 0.223; z < 1.04; z += 0.114) B(x - 178.18, y - 80.95, z, x - 178.141, s - 80.95, z + 0.094, runner);
  }
}
function kitchenWing(i, w, h) {
  // Layout follows the nine separate rear projections, not a row of
  // front gables. 87 has the narrow leg, 89 the laundry roof.
  const record = {
    4: [0.849, 4.316, rust, leaf, 'sink', 'pergola'],
    6: [2.649, 3.982, buff, chalk, 'curtain', 'steps'],
    15: [0.907, 4.052, soot, porcelain, 'shade', 'laundry'],
    21: [1.27, 2.612, plaster, fleet, null, 'slot'],
    25: [2.954, 3.073, plaster, fleet, 'sink', 'shed'],
    31: [0.766, 4.382, clay, black, 'tea', 'trellis'],
    35: [2.982, 3.442, clay, chalk, 'fern', 'yard'],
    38: [0.962, 2.194, buff, leaf, 'curtain', 'shed'],
    43: [2.801, 3.817, rust, chalk, 'desk', 'balcony'],
  }[i];
  if (!record) return false;
  const [x, range, wall, frame, room, form] = record,
    left = x < w * 0.5,
    cut = room ? (left ? x * 2 : 2 * x - w) : w,
    d = left || !room ? 0 : cut,
    e = left || !room ? cut : w,
    a = left ? cut : 0,
    c = left ? w : cut;
  door(d, e, 3.346, wall, frame, '', 0.188);
  if (room)
    inset(a, c, 0, 3.346, room === 'sink' ? 1.106 : 0.784, 2.688, wall, frame, room, form === 'balcony' ? 1 : 2);
  if (form === 'slot') {
    inset(0, w, 3.346, h, 4.824, 6.216, wall, frame, 'shade');
    for (let z = 0.364; z < h - 0.438; z += 0.278)
      for (const [p, q] of [
        [0, 0.379],
        [w - 0.432, w],
      ])
        panel(p, q, -0.009, z, z + 0.032, cream);
    mould(0.379, w - 0.432, -0.55, 0.032, 2.741, 2.829, slate);
  } else if (form === 'laundry' || form === 'pergola' || form === 'balcony') {
    inset(0, w * 0.421, 3.346, h, 4.236, 6.491, wall, frame, form === 'balcony' ? 'desk' : 'fern');
    inset(w * 0.421, w, 3.346, h, form === 'balcony' ? 3.693 : 4.177, 6.384, wall, frame, 'blind', 2);
  } else {
    inset(
      0,
      w,
      3.346,
      h,
      form === 'yard' ? 4.909 : 4.137,
      6.31,
      wall,
      frame,
      form === 'steps' ? 'fern' : form === 'shed' ? 'shade' : 'curtain',
      form === 'yard' ? 3 : 2,
    );
  }
  B(0.021, -range, 0.018, w - 0.039, 0.069, 0.059, form === 'trellis' || form === 'laundry' ? runner : ash);
  for (let y = -range + 0.202; y < -0.217; y += form === 'trellis' ? 0.214 : 0.754)
    roofPanel(0.026, w - 0.044, y, y + 0.017, 0.064, soot);
  B(x - 0.744, -0.784, 0.041, x + 0.744, 0.051, 0.109, cast);
  B(x - 0.639, -0.449, 0.094, x + 0.639, 0.054, 0.179, limestone);
  if (form === 'shed') {
    mould(x - 0.786, x + 0.771, -0.943, 0.032, 2.716, 2.846, frame);
    for (const p of [x - 0.698, x + 0.701]) rod(v(p, -0.866, 2.754), v(p, -0.073, 3.123), 0.024, iron, 6);
    if (i === 25) B(a + 0.11, -0.529, 0.054, c - 0.189, -0.013, 0.531, oak);
  } else if (form === 'balcony') {
    mould(0.031, w - 0.041, -1.223, 0.027, 3.221, 3.398, iron);
    rail(0.12, w - 0.142, -1.141, 3.411, 0.954, black);
    for (const u of [0.142, w - 0.148])
      for (const z of [3.493, 4.359]) rod(v(u, -1.153, z), v(u, -0.015, z), 0.033, iron, 6);
  } else if (form === 'laundry') {
    B(0, -1.328, 2.778, w, 0.05, 2.894, porcelain);
    for (const p of [0.147, w - 0.147]) B(p - 0.056, -1.245, 0.061, p + 0.056, -1.143, 2.809, chalk);
    mould(a + 0.127, c - 0.132, -0.304, 0.033, 1.104, 1.184, runner);
    for (const p of [a + 0.266, c - 0.261]) pole(p, -0.127, 1.198, 1.441, 0.079, chalk, 7);
  } else if (form === 'pergola' || form === 'trellis') {
    const z = form === 'trellis' ? 2.811 : 2.551,
      low = form === 'trellis' ? a + 0.076 : 0.105,
      end = form === 'trellis' ? c - 0.171 : w - 0.11;
    for (const p of [low, end]) B(p - 0.048, -1.671, 0.01, p + 0.048, -1.574, z, runner);
    B(low - 0.11, -1.699, z - 0.055, end + 0.106, -1.558, z + 0.077, oak);
    for (let p = low; p <= end; p += 0.314) B(p - 0.028, -1.859, z + 0.07, p + 0.038, 0.029, z + 0.17, runner);
    if (form === 'trellis') for (let y = -1.515; y < -0.122; y += 0.134) pole(end, y, 0.072, z, 0.024, redOak, 4);
  } else if (form === 'yard') {
    mould(0.081, 1.784, -0.192, 0.007, 0.104, 0.361, oak);
    for (const p of [0.422, 1.33]) florist(p, -0.214, 0.361, 5);
  } else if (form === 'steps') {
    B(0.07, -1.12, 0.052, 1.337, -0.566, 0.66, slate);
    for (let z = 0.173; z < 0.622; z += 0.082) mould(0.126, 1.271, -1.178, -1.112, z, z + 0.037, zinc);
  }
  const down = left ? w - 0.166 : 0.175;
  scupper(down, -0.146, h - 0.061, frame);
  mould(0, w, -0.169, 0.049, h - 0.19, h + 0.032, slate);
  if (i === 15 || i === 25 || i === 6) {
    for (const x of [0.166, w - 0.166]) B(x - 0.093, 0.092, h - 0.121, x + 0.089, 1.58, h + 0.268, ash);
    B(0.012, 0.096, h + 0.005, w - 0.011, 1.713, h + 0.131, form === 'laundry' ? porcelain : zinc);
  }
  return true;
}
function rearBedroom(i, w, h) {
  const l = i === 7;
  door(0, w, 3.398, l ? buff : rust, l ? leaf : iron, '', 0.191);
  inset(0, w, 3.398, 6.616, 4.199, 5.983, l ? buff : rust, l ? leaf : porcelain, l ? 'blind' : 'curtain', l ? 2 : 1);
  inset(0, w, 6.616, h, 7.689, 8.899, l ? buff : rust, l ? leaf : porcelain, l ? 'shade' : 'fern');
  B(0.016, -(l ? 3.22 : 2.782), 0.029, w - 0.022, 0.171, 0.058, ash);
  for (let i = 0; i < 2; i++) B(0.156, -0.761 + 0.297 * i, 0.052, w - 0.159, 0.116, 0.107 + 0.062 * i, cast);
  if (l) {
    mould(0.006, w - 0.013, -0.613, 0.044, 2.782, 2.979, leaf);
    for (const p of [0.183, w - 0.175]) {
      rod(v(p, -0.588, 2.841), v(p, -0.113, 3.17), 0.033, iron, 5);
      pole(p, -0.127, 1.643, 1.946, 0.059, black, 6);
      pole(p, -0.127, 1.711, 1.904, 0.069, daylight, 6);
    }
    backLane();
  } else {
    B(0.029, -0.245, 0.064, 0.298, 0.059, 1.12, clay);
    mould(0.006, 0.312, -0.274, 0.051, 1.106, 1.174, limestone);
    scupper(w - 0.128, -0.187, h, zinc);
  }
  mould(0.014, w - 0.013, -0.168, 0.032, h - 0.193, h + 0.037, ash);
}
function huron85(w, h) {
  const wall=rust,trim=bay,T=3.886,x=1.053;
  door(0, 2.106, T, wall, trim, 85, 0.23, true);
  inset(2.106, w, 0, T, 0.714, 2.995, wall, black, 'tea', 3);
  B(2.483,.948,1.604,2.984,1.269,1.673,oak);
  B(2.483,.948,2.049,2.984,1.269,2.113,oak);
  B(2.483,1.22,1.609,2.984,1.939,2.234,black);
  for(const [n,m] of [rust,cream,leaf,bay,cream].entries()){
    const p=2.524+n*.081;
    B(p,.982,1.67,p+.077,1.222,1.938-(n%3)*.037,m);
  }
  porch(0, w, x, 2.106, wall, chalk, 1.734, true);
  inset(0,2.106,T,7.972,T+.724,7.245,wall,black,'curtain');
  inset(2.106,w,T,7.972,T+.574,7.248,wall,black,'fern',2);
  mould(.014,w-.013,-.147,.059,T-.121,T+.037,porcelain);
  const attic=paint(0x48474a,.271);
  for(let j=0;j<3;j++){
    inset(w*j/3,w*(j+1)/3,7.972,h,8.891,h-.705,attic,porcelain,['shade','desk','blind'][j]);
  }
  for(const z of [7.873,8.094,h-.187])mould(.014,w-.013,-.267,.059,z,z+.097,attic);
  for (const p of [0.149, w - 0.149]) mould(p - 0.111, p + 0.111, -0.169, 0.011, 0.133, 7.891, clay);
  frontWalk(w, 9.441, [x], cast);
  rail(2.131, w - 0.229, -7.014, 0.141, 0.616, iron, 0.173);
  mould(0, w, -0.224, 0.031, h - 0.229, h - 0.049, trim);
  mould(0, w, -0.278, 0.084, h - 0.054, h + 0.043, ash);
}
export function darcyCourt(id, i, w, h) {
  if (darcyOdd(id, i, w, h)) return true;
  if (id === 141298) return kitchenWing(i, w, h);
  if (id === 141055 && (i === 7 || i === 12)) rearBedroom(i, w, h);
  else if (id === 141678 && i === 3) huron85(w,h);
  else return false;
  return true;
}
// The unaddressed outbuilding adjoins the back yard of 52 Beverley.
// This apron is perpendicular to the north workshop wall, not Beverley.
export function machineCourt() {
  B(-0.619, -19.634, 0.003, 16.561, 21.877, 0.033, gravel);
  B(10.89, -19.634, 0.024, 16.487, 21.877, 0.041, ash);
  B(-0.368, -3.937, 0.027, 10.944, -0.031, 0.043, soot);
  for (let y = -19.5; y < 21.87; y += 2.791) roofPanel(10.932, 16.491, y, y + 0.024, 0.046, slate);
  for (const x of [11.154, 16.117]) roofPanel(x, x + 0.073, -19.601, 21.837, 0.049, cast);
  for (const y of [-7.074, -4.517, -0.584, 5.802, 8.421, 11.106, 13.724, 16.368, 19.078])
    roofPanel(5.09, 10.754, y, y + 0.068, 0.052, cream);
  for (const y of [-5.77, 6.919, 9.662, 15.11]) B(5.224, y - 0.81, 0.038, 5.376, y + 0.802, 0.172, cast);
  B(5.227, 0.409, 0.027, 10.684, 4.683, 0.102, runner);
  B(5.359, 0.553, 0.086, 10.548, 4.557, 0.116, mulch);
  for (const y of [0.772, 1.724, 3.408, 4.266]) {
    rod(v(6.064, y, 0.098), v(6.161, y + 0.163, 0.827), 0.519, lawn, 7, 0.318);
    rod(v(7.076, y, 0.098), v(7.006, y - 0.131, 0.688), 0.417, leaf, 7, 0.264);
  }
  for (const y of [-5.661, 5.217]) {
    for (const x of [0.238, 2.937, 5.38]) B(x - 0.058, y - 0.066, 0.027, x + 0.058, y + 0.066, 1.442, runner);
    for (const z of [0.273, 1.263]) B(0.182, y - 0.039, z, 5.511, y + 0.039, z + 0.119, oak);
    for (let x = 0.258; x < 5.432; x += 0.193) B(x, y + 0.027, 0.161, x + 0.151, y + 0.082, 1.404, runner);
  }
  B(8.433, -8.88, 0.163, 10.182, -7.56, 1.126, leaf);
  B(8.404, -8.901, 1.098, 10.244, -7.498, 1.256, iron);
  for (const x of [8.612, 10.043]) for (const y of [-8.71, -7.752]) pole(x, y, 0.031, 0.211, 0.087, iron, 5);
  for (const p of [13.572, 14.066, 14.57]) {
    B(p - 0.186, 1.121, 0.034, p + 0.186, 1.806, 0.051, black);
    for (let q = 1.148; q < 1.772; q += 0.083) roofPanel(p - 0.169, p + 0.169, q, q + 0.028, 0.054, zinc);
  }
}
