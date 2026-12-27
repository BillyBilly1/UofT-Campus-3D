// Street returns, masonry and rooftop details. All coordinates local to
// their measured lots. Rear doors are closed. Side windows are recessed.
import {
  B,
  M,
  v,
  Y,
  Z,
  X,
  place,
  face,
  panel,
  rod,
  quad,
  lights,
  glazing,
  iron,
  stone,
  slate,
  pewter,
  zinc,
  ash,
  cream,
  clay,
  linen,
  ink,
  brass,
  lead,
  bronze,
  oak,
  wine,
  concrete,
  grille,
  label,
  plant,
  rail,
  lamp,
} from '../axis-north/fabric.js';
import { black, snow, cobalt, glowing, ruby, smoke } from '../bloor-mink/fittings.js';
const head = new M(0x92755a, 0.0216),
  sand = new M(0xb89b76, 0.0216),
  tuck = new M(0x652e23, 0.0215),
  verde = new M(0x466059, 0.0215),
  redbrick = new M(0xaf4a33, 0.0215),
  redLight = new M(0xfd2663, 1.82);
function stonework(c, w, q, t, mat, base) {
  B(c - w - 0.144, -0.152, q - 0.151, c + w + 0.144, 0.163, q - 0.041, mat);
  B(c - w - 0.139, -0.098, q - 0.227, c + w + 0.139, 0.127, q - 0.154, base);
  B(c - w - 0.133, -0.113, t + 0.042, c + w + 0.133, 0.108, t + 0.171, mat);
  for (let j = 0; j < 9; j++) {
    const u = c + (j - 4) * w * 0.211,
      d = 0.104 - 0.006 * (j % 2);
    B(u - 0.091, -d, t + 0.169, u + 0.09, 0.042, t + 0.241, base);
  }
}
function archBrick(c, w, q, t, m) {
  const pos = (a, r, y) => v(c + r * Math.cos(a), y, t - w + r * Math.sin(a));
  for (let k = 0; k < 13; k++) {
    const a = (k * Math.PI) / 13 + 0.006,
      b = ((k + 1) * Math.PI) / 13 - 0.006,
      r = w + (k === 6 ? 0.229 : 0.163);
    quad(pos(a, w, -0.186), pos(a, r, -0.184), pos(b, r, -0.184), pos(b, w, -0.186), k === 6 ? m : redbrick);
    quad(pos(a, r, -0.184), pos(a, r, 0.022), pos(b, r, 0.022), pos(b, r, -0.184), tuck);
    quad(pos(a, w, -0.186), pos(b, w, -0.186), pos(b, w, 0.022), pos(a, w, 0.022), clay);
  }
  for (let s of [-1, 1])
    B(c + s * (w + 0.057) - 0.071, -0.114, t - w - 0.068, c + s * (w + 0.057) + 0.071, 0.081, t - w + 0.042, m);
  B(c - w - 0.141, -0.173, q - 0.099, c + w + 0.141, 0.061, q - 0.003, m);
}
export function lintel(id, style, c, span, z, t, storey, trim) {
  const half = span * 0.5;
  if (style === 'twin' || style === 'hip') {
    if (storey || style === 'hip') archBrick(c, half, z, t, style === 'hip' ? sand : clay);
    else stonework(c, half, z, t, tuck, clay);
    for (let s of [-1, 1]) {
      B(
        c + s * (half + 0.118) - 0.037,
        -0.098,
        z - 0.014,
        c + s * (half + 0.118) + 0.037,
        0.048,
        storey ? t - half : t,
        clay,
      );
      if (style === 'twin' && storey)
        B(c + s * (half + 0.143) - 0.064, -0.078, z - 0.302, c + s * (half + 0.143) + 0.064, 0.041, z - 0.081, tuck);
    }
    return;
  }
  if (id >= 1196 && id <= 1204) {
    stonework(c, half, z, t, head, sand);
    B(c - half - 0.032, -0.115, z + 0.744, c + half + 0.041, 0.019, z + 0.788, slate);
    for (const s of [-1, 1])
      B(c + s * (half + 0.041) - 0.046, -0.071, z, c + s * (half + 0.041) + 0.046, 0.042, t + 0.104, sand);
    return;
  }
  if ([1206, 1208, 1210].includes(id)) {
    // Slightly cambered lintels above the shopfronts in the designation file.
    for (let j = 0; j < 13; j++) {
      const u = c + (j - 6) * span * 0.079,
        z = t - 0.014 + 0.119 * Math.cos((j - 6) * 0.244);
      B(u - span * 0.038, -0.136, z, u + span * 0.038, 0.06, z + 0.228, id === 1210 ? linen : verde);
    }
    for (let s of [-1, 1]) B(c + s * half - 0.046, -0.128, z, c + s * half + 0.046, 0.108, t + 0.029, trim);
  }
  if ([836, 838, 840, 842, 844, 846, 848, 850, 874, 876, 878, 1058, 1060, 1108, 1120, 1164].includes(id)) {
    if (style === 'arch' || style === 'rose' || style === 'pair') archBrick(c, half, z, t, id < 874 ? clay : cream);
    else stonework(c, half, z, t, trim, stone);
    if (id === 876 || id === 878)
      for (const s of [-1, 1]) {
        const u = c + s * (half + 0.13);
        B(u - 0.071, -0.084, z - 0.17, u + 0.071, 0.086, t + 0.266, stone);
      }
  }
  if ([1046, 1054, 1070, 1094, 1096, 1098, 1112, 1114, 1116, 1134, 1154, 1238, 1240].includes(id)) {
    const sash = id === 1112 || id === 1070 ? ink : id === 1114 ? verde : trim;
    for (const s of [-1, 1]) {
      const u = c + s * (half + 0.07);
      B(u - 0.043, -0.129, z - 0.043, u + 0.043, 0.099, t + 0.073, sash);
      B(u - 0.088, -0.174, t - 0.073, u + 0.088, 0.099, t + 0.128, sash);
    }
    B(c - half - 0.177, -0.191, z - 0.148, c + half + 0.177, 0.068, z + 0.021, sash);
    B(c - half - 0.203, -0.197, t + 0.105, c + half + 0.203, 0.059, t + 0.196, sash);
    if (id === 1098 || id === 1112 || id === 1134) {
      B(c - half - 0.104, -0.438, z - 0.166, c + half + 0.104, -0.072, z - 0.036, slate);
      rail(c - half - 0.082, c + half + 0.082, -0.392, z - 0.038, 0.709, iron);
      for (let s of [-1, 1]) B(c + s * half - 0.047, -0.39, z + 0.622, c + s * half + 0.047, 0.039, z + 0.674, iron);
    }
  }
}
// Continuous cornice lines, brick capitals and chimney flashing are laid
// over the measured run instead of scaling template roofs per entrance.
export function masonry(id, w, z, h) {
  if (id >= 1196 && id <= 1204) {
    B(-0.011, -0.157, z - 0.14, w + 0.012, 0.326, z + 0.142, head);
    B(0, -0.24, z + 0.121, w, 0.192, z + 0.224, sand);
    for (const c of [0.185, w - 0.185]) {
      B(c - 0.138, -0.181, z + 0.18, c + 0.138, 0.051, h - 0.339, sand);
      B(c - 0.161, -0.263, z + 0.227, c + 0.161, 0.114, z + 0.916, head);
      for (let i = 0; i < 4; i++)
        B(
          c - 0.174 - i * 0.023,
          -0.266 - i * 0.039,
          z + 0.9 + i * 0.083,
          c + 0.174 + i * 0.023,
          0.14,
          z + 0.977 + i * 0.083,
          sand,
        );
      const t = z + 1.225;
      const p = v(c, -0.462, t + 0.367);
      quad(v(c - 0.298, -0.446, t), v(c + 0.298, -0.446, t), p, p, head);
      for (let d of [-1, 1]) rod(v(c + 0.308 * d, -0.472, t), p, 0.039, sand, 4);
      rod(v(c, -0.453, t + 0.146), v(c, -0.479, t + 0.146), 0.061, ink, 8);
      B(c - 0.212, -0.281, h - 0.479, c + 0.212, 0.12, h + 0.218, head);
      B(c - 0.249, -0.355, h + 0.209, c + 0.249, 0.118, h + 0.281, sand);
    }
  }
  if (id === 1206 || id === 1208 || id === 1210) {
    B(0, -0.224, z - 0.067, w, 0.157, z + 0.152, iron);
    B(0, -0.299, z + 0.117, w, 0.129, z + 0.197, slate);
    for (let j = 0.082; j < w - 0.089; j += 0.183)
      B(j, -0.121, h - 0.617, j + 0.122, 0.083, h - 0.356, id === 1210 ? stone : verde);
  }
  if ([1095, 1097, '1097A', 1099].includes(id)) {
    for (const u of [0.079, w - 0.082]) {
      B(u - 0.076, -0.098, z - 0.08, u + 0.076, 0.144, h + 0.188, clay);
      B(u - 0.103, -0.156, z - 0.048, u + 0.103, 0.186, z + 0.279, tuck);
      B(u - 0.117, -0.203, h - 0.553, u + 0.117, 0.123, h - 0.299, redbrick);
    }
    for (const t of [h - 0.63, h - 0.533, z + 0.224]) {
      B(0, -0.134, t, w, 0.038, t + 0.062, tuck);
    }
    for (let j = 0.218; j < w - 0.19; j += 0.229) {
      B(j, -0.189, h - 0.742, j + 0.117, 0.062, h - 0.61, clay);
      B(j - 0.049, -0.205, h - 0.893, j + 0.047, 0.054, h - 0.746, redbrick);
    }
  }
  if (id >= 909 && id <= 927 && id % 2) {
    for (const c of [0.151, w - 0.149]) B(c - 0.126, -0.16, z - 0.037, c + 0.126, 0.095, h - 0.247, cream);
    for (const t of [z + 0.021, h - 4.473, h - 1.025]) B(0, -0.126, t, w, 0.082, t + 0.098, stone);
  }
  if ([1070, 1096, 1098, 1104, 1110, 1112, 1114, 1116].includes(id)) {
    const m = id === 1112 || id === 1070 ? ink : id === 1114 ? verde : id === 1098 ? bronze : linen;
    for (let u of [0.105, w - 0.111]) {
      B(u - 0.108, -0.135, z, u + 0.108, 0.066, h - 0.269, m);
      for (let i = 0; i < 4; i++)
        B(u - 0.127, -0.183 - 0.083 * i, h - 0.905 + 0.124 * i, u + 0.128, 0.037, h - 0.786 + 0.124 * i, m);
    }
    B(0, -0.253, z - 0.054, w, 0.042, z + 0.075, m);
    if (id === 1104 || id === 1112 || id === 1096) {
      for (let j = 0.157; j < w - 0.132; j += 0.371) B(j, -0.298, h - 0.454, j + 0.152, 0.011, h - 0.157, m);
      B(-0.023, -0.429, h - 0.183, w + 0.021, 0.152, h + 0.071, m);
    }
  }
}
// South return at Collier. In the March 2026 walk (52 @1569–1575), the
// corner window and set-back entry run below a green / red fascia.
export function collier(w, h) {
  const grey = new M(0x3c3a3d, 0.33),
    green = new M(0x1e423d, 0.32);
  B(0, 0.193, -0.82, w, 0.497, 0.194, stone);
  B(0, 0.029, 3.176, w, 0.288, h, linen);
  B(0, -0.037, 0.191, w, 0.097, 0.562, grey);
  B(0, -0.037, 2.839, w, 0.107, 3.444, grey);
  let u = 0;
  for (const [end, opening] of [
    [0.35, 0],
    [1.88, 1],
    [2.41, 0],
    [4.72, 1],
    [6, 0],
    [7.51, 1],
    [8.02, 0],
    [8.94, 2],
    [12.74, 0],
    [14.18, 2],
    [w, 0],
  ]) {
    if (opening === 1) {
      B(u, 0.646, 0.441, end, 0.672, 2.976, wallTone);
      for (const a of [u, end]) B(a - 0.053, -0.106, 0.531, a + 0.063, 0.683, 2.927, pewter);
      panel(u, end, -0.046, 0.55, 2.934, glazing(-7));
      B(u, -0.112, 2.328, end, 0.012, 2.386, iron);
      B(u, -0.116, 0.547, end, 0.063, 0.635, zinc);
      const c = (u + end) / 2;
      if (end === 4.72) {
        B(c - 0.028, -0.128, 0.628, c + 0.036, 0.012, 2.933, zinc);
        label('OPEN', c - 0.593, -0.145, 2.011, 0.721, 0.196, redLight, 0.084);
      }
      B(c - 0.311, 0.153, 0.747, c + 0.309, 0.207, 1.607, black);
      rod(v(c, 0.143, 1.164), v(c, 0.107, 1.164), 0.282, ruby, 16);
      rod(v(c, 0.106, 1.164), v(c, 0.093, 1.164), 0.224, head, 14);
      for (let j = 0; j < 5; j++) {
        const p = v(c + 0.135 * Math.cos(j * 1.25), 0.088, 1.164 + 0.135 * Math.sin(j * 1.25));
        rod(p, p.add(Y.scale(-0.023)), 0.041, ruby, 6);
      }
    } else if (opening === 2) {
      B(u, 0.048, 0.149, end, 0.449, 2.976, end > 10 ? wine : ink);
      B(u + 0.061, -0.027, 0.242, end - 0.063, 0.152, 2.65, end > 10 ? ruby : iron);
      B(end - 0.167, -0.104, 1.062, end - 0.126, 0.034, 1.53, brass);
      B(u - 0.056, -0.083, 2.646, end + 0.069, 0.066, 2.813, stone);
    } else B(u, -0.039, 0.392, end, 0.171, 3.172, u >= 8.94 ? linen : grey);
    u = end;
  }
  B(0.042, -0.243, 2.733, 5.533, 0.073, 3.749, ruby);
  B(0.041, -0.283, 2.738, 2.547, -0.149, 3.741, green);
  label("MAMMA'S", 1.281, -0.313, 3.032, 2.184, 0.376, glowing);
  label('PIZZA', 3.881, -0.291, 3.014, 1.761, 0.397, glowing);
  label('SINCE', 5.084, -0.298, 3.328, 0.639, 0.115, cream);
  label('1957', 5.084, -0.299, 3.071, 0.571, 0.15, cream);
  rod(v(2.64, -0.278, 3.227), v(2.64, -0.326, 3.227), 0.384, cream, 20);
  rod(v(2.64, -0.326, 3.227), v(2.64, -0.341, 3.227), 0.277, black, 16);
  for (const [a, b] of [
    [1.399, 3.914],
    [7.242, 8.515],
    [10.509, 11.68],
    [18.21, 19.87],
    [23.128, 24.741],
  ]) {
    lights(a, b, 4.102, 5.93, b - a > 2 ? 3 : 1, iron, -0.18, 0.106);
    for (let t of [4.021, 5.066, 5.936]) B(a - 0.078, -0.237, t, b + 0.066, 0.074, t + 0.078, ash);
  }
  B(1.423, -0.313, 5.012, 3.911, -0.124, 5.612, cobalt);
  label('CIMT COLLEGE', 2.658, -0.326, 5.248, 2.163, 0.213, glowing);
  label('CIMT', 2.603, -0.274, 6.137, 2.897, 0.726, cobalt, 0.145);
  rod(v(3.816, -0.121, 6.778), v(3.816, -0.272, 6.778), 0.168, ruby, 11);
  for (let i = -1; i < 6; i++) {
    const a = i * 0.397 - 0.922;
    const p = (t) => v(2.61 + 1.704 * Math.cos(t), -0.298, 6.321 + 0.531 * Math.sin(t));
    rod(p(a), p(a + 0.397), 0.041, brass, 5);
  }
  for (const x of [6.021, 8.077, 14.79, 20.939, w - 0.253]) {
    B(x - 0.127, -0.184, 0.32, x + 0.092, 0.035, h - 0.25, x < 8.4 ? grey : ash);
    B(x - 0.182, -0.198, h - 0.501, x + 0.169, 0.12, h - 0.318, stone);
  }
  B(0, -0.156, h - 0.201, w, 0.188, h + 0.038, linen);
}
const wallTone = new M(0x3e393b, 0.31);
export function priceCourt(w) {
  // The 1103A bank branch closed in 2022. Keep the suite address only.
  const c = w - 17.78;
  panel(0, w, 0, -0.83, 9.03, clay);
  quad(v(0, 0, 9.03), v(w, 0, 9.03), v(w / 2, 0, 12.47), v(w / 2, 0, 12.47), clay);
  for (let u of [0, w]) rod(v(u, -0.136, 9.049), v(w / 2, -0.136, 12.505), 0.159, ink, 4);
  for (let j = 0; j < 10; j++) {
    const u = (w * (j + 0.5)) / 10;
    const start = u < c - 1.38 || u > c + 1.38 ? 1.015 : 0;
    if (start) lights(u - 0.933, u + 0.933, start, 3.482, 2, bronze, -0.264, 0.139);
    lights(u - 0.847, u + 0.847, 5.024, 7.681, 2, ink, -0.287, 0.138);
    archBrick(u, 0.872, 5.024, 8.197, clay);
    B(u - 0.867, -0.309, 7.178, u + 0.867, 0.045, 7.693, ink);
    B(u - 0.031, -0.329, 5.018, u + 0.029, -0.146, 8.049, bronze);
  }
  for (const t of [0.154, 3.839, 4.141, 8.473]) B(0, -0.214, t, w, 0.137, t + 0.138, t > 4 ? tuck : stone);
  B(c - 1.101, -0.368, 0.207, c + 1.101, 0.031, 3.621, bronze);
  lights(c - 0.938, c + 0.938, 0.322, 2.693, 2, ink, -0.572, 0.127);
  label('1103A', c, -0.418, 2.976, 1.196, 0.248, glowing);
  B(c + 0.839, -0.441, 1.272, c + 1.241, -0.372, 1.776, brass);
  label('201', c + 1.039, -0.462, 1.44, 0.327, 0.122, ink);
  for (let x of [c - 0.116, c + 0.116]) B(x - 0.033, -0.672, 1.064, x + 0.031, -0.501, 1.743, brass);
  for (let x of [c - 0.756, c + 0.756]) rod(v(x, -0.118, 4.339), v(x, -1.341, 3.652), 0.031, iron, 6);
  B(c - 1.681, -1.501, 3.534, c + 1.686, -0.131, 3.637, slate);
}

export function roof(oid, units, W, d, h, type) {
  // The low shop lots have independent roof membranes, party walls,
  // ductwork, stacks and skylights. Keep equipment off tower footprints.
  if (['service', 'six'].includes(type)) return;
  if (oid === 359128) {
    for (let x of [1.711, W - 1.781]) {
      B(x - 0.327, 9.631, h, x + 0.362, 10.621, h + 1.862, clay);
      B(x - 0.411, 9.556, h + 1.846, x + 0.449, 10.693, h + 2.039, stone);
      for (let y of [9.794, 10.341]) rod(v(x, y, h + 2.018), v(x, y, h + 2.449), 0.148, tuck, 9);
    }
    plant(5.007, 14.179, h, 4.081, 3.787, 1.596, ash);
    return;
  }
  if (oid === 358912 || oid === 358914) {
    const offset = oid === 358912 ? 3.162 : 4.919;
    for (let j = 0; j < 3; j++) {
      const a = offset + 3.356 * j;
      B(a - 1.284, 3.956, h, a + 1.285, d - 4.427, h + 0.371, ash);
      for (let side of [-1, 1]) {
        const l = v(a + 1.272 * side, 3.891, h + 0.373),
          p = v(a, 3.891, h + 1.008);
        quad(l, l.add(Y.scale(d - 8.174)), p.add(Y.scale(d - 8.174)), p, smoke);
        for (let y = 0; y < d - 8.221; y += 1.123) rod(l.add(Y.scale(y)), p.add(Y.scale(y)), 0.047, zinc, 5);
      }
    }
    return;
  }
  if (!['row', 'corner', 'stone', 'clinic', 'jackman'].includes(type) || h > 17) {
    const w = Math.min(5.21, W * 0.316),
      depth = Math.min(4.19, d * 0.243);
    plant(W * 0.591 - w * 0.5, d * 0.47, h + 0.035, w, depth, 1.274, ash);
    return;
  }
  let last = units.at(-1)[0] - W;
  for (const [end, id, name, kind] of units) {
    const w = end - last,
      l = last - (units.at(-1)[0] - W);
    last = end;
    const m = kind === 'diner' || kind === 'coffee' ? zinc : lead;
    const food = kind === 'diner' || kind === 'coffee';
    const heritage = oid === 355200 || oid === 355435 || oid === 359448 || oid === 358945;
    const c = l + w * 0.5,
      y = d * 0.774;
    B(l + 0.084, id === 852 ? 5.207 : 0.227, h + 0.016, l + w - 0.088, d - 0.211, h + 0.043, food ? ash : slate);
    B(l - 0.021, 0.11, h + 0.026, l + 0.113, d - 0.123, h + 0.232, heritage ? clay : stone);
    B(l - 0.052, 0.122, h + 0.231, l + 0.148, d - 0.119, h + 0.295, zinc);
    if (heritage) {
      const q = l + 0.483;
      B(q - 0.262, y - 0.398, h + 0.013, q + 0.268, y + 0.446, h + 1.346, clay);
      B(q - 0.313, y - 0.456, h + 1.294, q + 0.313, y + 0.48, h + 1.406, head);
      for (let j of [-1, 1])
        rod(v(q, y + j * 0.211, h + 1.407), v(q, y + j * 0.211, h + 1.721), 0.137, tuck, 8, 0.111);
    }
    if (food) {
      plant(c - 0.783, d * 0.602, h + 0.059, 1.57, 1.29, 0.731, ash);
      const t = d * 0.8;
      B(c - 0.27, d * 0.615, h + 0.126, c + 0.27, t + 0.106, h + 0.456, zinc);
      for (let u = d * 0.676; u < t; u += 1.246) B(c - 0.318, u, h + 0.112, c + 0.317, u + 0.049, h + 0.478, iron);
      rod(v(c, t, h + 0.388), v(c, t, h + 1.186), 0.241, iron, 10);
      rod(v(c, t, h + 1.176), v(c, t, h + 1.557), 0.431, m, 12, 0.291);
      rod(v(c, t, h + 1.553), v(c, t, h + 1.609), 0.382, iron, 12);
    } else {
      const y = d * 0.323,
        r = Math.min(0.916, w * 0.249);
      B(c - r - 0.123, y - 0.12, h + 0.028, c + r + 0.117, y + 2.17, h + 0.194, zinc);
      for (let a of [-1, 1]) {
        const p = v(c + r * a, y, h + 0.194),
          q = v(c, y, h + 0.569);
        quad(p, p.add(Y.scale(2)), q.add(Y.scale(2)), q, smoke);
        for (let f of [0, 0.674, 1.334, 2]) rod(p.add(Y.scale(f)), q.add(Y.scale(f)), 0.039, zinc, 4);
        for (let f of [0, 2]) {
          const b = p.add(Y.scale(f)),
            s = q.add(Y.scale(f));
          quad(b, s, v(c, y + f, h + 0.194), v(c, y + f, h + 0.194), lead);
        }
      }
      if (w > 4) plant(c - 0.594, d * 0.668, h + 0.061, 1.183, 1.036, 0.71, kind === 'desk' ? stone : pewter);
    }
  }
}
export function rear(w, h, oid, units) {
  const start = units.at(-1)[0] - w;
  let a = start;
  for (const [end, id, key, kind] of units) {
    const width = end - a,
      l = a - start,
      c = l + Math.min(1.784, width * 0.458);
    a = end;
    const food = kind === 'coffee' || kind === 'diner',
      garage = width > 7 && kind === 'market';
    const m = food ? bronze : kind === 'desk' ? slate : lead;
    if (garage) {
      grille(c - 1.308, c + 1.311, -0.236, 0.205, 3.126, iron);
      B(c - 1.434, -0.381, 3.098, c + 1.435, 0.031, 3.446, ash);
    } else {
      B(c - 0.645, -0.128, 0.174, c + 0.647, 0.077, 2.734, stone);
      B(c - 0.557, -0.158, 0.236, c + 0.554, -0.087, 2.612, m);
      if (food) {
        B(c - 0.726, -0.794, 2.783, c + 0.826, 0.037, 2.896, ink);
        for (let s of [-1, 1]) rod(v(c + s * 0.589, -0.726, 2.793), v(c + s * 0.589, -0.126, 2.252), 0.043, zinc, 5);
        B(c - 0.29, -0.194, 1.42, c + 0.292, -0.153, 2.174, ink);
        B(c - 0.227, -0.211, 1.49, c + 0.237, -0.187, 2.112, smoke);
      } else
        for (let k = 0; k < 7; k++)
          B(c - 0.416, -0.172, 0.526 + k * 0.081, c + 0.398, -0.144, 0.564 + k * 0.081, iron);
      B(c + 0.388, -0.26, 1.091, c + 0.459, -0.118, 1.291, brass);
      B(c - 0.316, -0.229, 2.487, c + 0.309, -0.129, 2.593, lamp);
    }
    if (width < 3.627) continue;
    const x = l + width - 0.553;
    rod(v(x, -0.136, 0.387), v(x, -0.136, h + 0.11), 0.071, food ? iron : zinc, 6);
    for (let t = 0.638; t < h; t += 2.296) B(x - 0.094, -0.218, t, x + 0.094, 0.052, t + 0.083, bronze);
    B(x - 0.533, -0.22, 0.912, x - 0.126, 0.113, 1.62, ash);
    rod(v(x - 0.332, -0.212, 1.389), v(x - 0.332, -0.262, 1.389), 0.142, zinc, 9);
    rod(v(x - 0.332, -0.259, 1.389), v(x - 0.332, -0.281, 1.389), 0.101, ink, 9);
  }
}
