// Grange Avenue. The fruit displays, red scalloped cloth and elevated
// sign are based on Kai Wei photos. The Pho / hotpot rooms occupy two
// vertically distinct levels above the city outline, with a shared stair.
import {
  B,
  v,
  quad,
  panel,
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
  zinc,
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
  surround,
  chamber,
  courses,
  coping,
  utility,
  scupper,
  springDoor,
  litCase,
  nozzle,
} from './joinery.js';
import { millWindow, ventilator, stool } from './lofts.js';
import {
  bevel,
  bottles,
  booth,
  showcase,
  bowls,
  pennant,
  portal,
  orange,
  lemon,
  ruby,
  deep,
  sea,
  prussian,
  kiwi,
  sage,
  grape,
} from './display.js';
const brown = paint(0x835741, 0.0215),
  raspberry = paint(0xa0353f),
  cement = paint(0x978d7c, 0.0214),
  pearl = paint(0xf2eddb),
  gold = paint(0xffc547, -1.413),
  teal = paint(0x147379),
  ivory = paint(0xead2a2),
  marble = paint(0x463c3b, 0.0214);
const cartons = [paint(0xd2ab79), paint(0xb5a893), paint(0x438491), paint(0xdfad34), paint(0x406c51), paint(0xda6942)];
function dryGoods(l, r, y, z, count, hue) {
  const d = (r - l) / count;
  for (let i = 0; i < count; i++) {
    const a = l + i * d,
      b = a + d,
      x = (a + b) * 0.5;
    for (let j = 0; j < 3; j++) {
      const h = z + j * 0.235,
        material = cartons[(i + j + hue) % 6];
      B(a + 0.014, y, h, b - 0.014, y + 0.479, h + 0.218, material);
      mould(a + 0.007, b - 0.008, y - 0.016, y + 0.024, h + 0.178, h + 0.216, material);
      panel(x - 0.073, x + 0.072, y - 0.021, h + 0.109, h + 0.152, black);
      panel(a + 0.041, a + 0.142, y - 0.022, h + 0.058, h + 0.128, milk);
    }
  }
}
function marketFruit(l, r, y, kind) {
  const palette = [ruby, kiwi, orange, lemon, sage, grape];
  const n = Math.max(2, Math.round((r - l) / 0.872)),
    dx = (r - l) / n;
  dryGoods(l, r, y, 0.165, n, kind);
  for (let i = 0; i < n; i++) {
    const a = l + dx * i,
      b = a + dx,
      x = (a + b) / 2;
    const m = palette[(i + kind) % 6];
    B(a + 0.023, y - 0.063, 0.851, b - 0.039, y + 0.659, 0.94, oak);
    quad(
      v(a + 0.042, y - 0.063, 0.94),
      v(b - 0.041, y - 0.063, 0.94),
      v(b - 0.041, y + 0.63, 1.211),
      v(a + 0.042, y + 0.63, 1.211),
      cartons[i % 3],
    );
    for (let u of [a + 0.038, b - 0.061])
      rod(v(u, y - 0.062, 0.975), v(u, y + 0.616, 1.228), 0.042, cartons[(2 * i) % 6], 4);
    B(a + 0.014, y - 0.091, 0.892, b - 0.017, y - 0.05, 1.009, cartons[(kind + i) % 6]);
    for (let p = 0; p < 3; p++) {
      const j = i === 0 && kind % 2 === 0 ? 2 : 3;
      for (let s = 0; s < j; s++) {
        const u = a + (dx * (s + 0.561)) / j,
          q = y + 0.051 + p * 0.209,
          z = 0.985 + 0.088 * p;
        if (m === sage || m === kiwi) {
          rod(v(u, q, z), v(u + 0.024, q + 0.183, z + 0.182), 0.059, pearl, 5, 0.084);
          rod(v(u + 0.026, q + 0.128, z + 0.125), v(u + 0.046, q + 0.214, z + 0.276), 0.086, m, 6, 0.104);
        } else bevel(u, q, z, 0.094, 0.162, m, 5);
      }
    }
    B(x - 0.097, y - 0.112, 0.951, x + 0.096, y - 0.089, 1.078, chalk);
    if (i % 2 === 0) letters(['1.99', '2.49', '3.99'][kind % 3], x, y - 0.12, 1.02, 0.163, 0.052, black, 0);
  }
}
function kaiWei(k, w, h) {
  const main = k === 2,
    south = k === 3;
  if (!main && !south) return false;
  const top = 4.39;
  const count = main ? 6 : 7;
  for (let i = 0; i < count; i++) {
    const a = (w * i) / count,
      b = (w * (i + 1)) / count,
      x = (a + b) / 2;
    mould(a, a + 0.381, -0.071, 0.532, 0.126, top, brown);
    mould(b - 0.373, b, -0.086, 0.481, 0.126, top, brown);
    const l = a + 0.369,
      r = b - 0.357;
    const door = main ? i === 2 : i === 1;
    if (south && i >= 4) {
      chamber(l, r, 0.156, top, 0, 1.632, cast, slate, cement, slate);
      for (let j = 0; j < 22; j++)
        mould(l + 0.072, r - 0.067, 0.411, 0.452, 0.186 + j * 0.133, 0.302 + j * 0.133, gunmetal);
      mould(l, r, -0.078, 0.237, 3.102, top, brown);
      ventilator(x, -0.178, 3.317, 1.723, 0.217);
      utility(b - 0.237, -0.224, 0.835);
      for (let u of [l - 0.038, r + 0.072]) {
        pole(u, -0.362, 0.146, 1.114, 0.087, lemon, 8);
        pole(u, -0.362, 0.94, 1.027, 0.091, black, 8);
      }
    } else {
      chamber(l, r, 0.158, top, 0, 4.263, slate, cement, brown, cast);
      if (door) {
        portal(l, r, 0.161, 3.329, x - 1.022, x + 1.019, 0.244, bronze, '253');
        B(x - 1.171, -0.072, 2.869, x + 1.169, 0.203, 3.28, deep);
        letters('KAI WEI', x, -0.081, 3.078, 1.608, 0.219, milk, 3);
        B(x - 0.974, 3.221, 0.161, x + 0.974, 4.132, 2.593, slate);
        for (let u of [x - 0.822, x + 0.786]) pole(u, 1.917, 0.157, 1.102, 0.047, tin, 6);
      } else {
        panel(l, r, 0.257, 0.441, 3.313, glass);
        surround(l + 0.041, r - 0.048, 0.451, 3.293, 0.161, 0.293, bronze, 0.044);
        mould(l, r, -0.075, 0.302, 0.107, 0.471, cement);
        mould(x - 0.056, x + 0.059, 0.146, 0.308, 0.457, 3.32, bronze);
        mould(l, r, 0.118, 0.298, 2.392, 2.46, bronze);
        if (i === 0 || i === 4 || (south && i === 2)) {
          mould(l + 0.171, r - 0.168, 0.299, 0.428, 1.244, 2.639, pearl);
          letters('華隆超級市場', x, 0.274, 2.361, r - l - 0.763, 0.262, ruby);
          letters('KAI WEI SUPERMARKET', x, 0.268, 2.012, r - l - 0.909, 0.134, prussian);
          for (let j = 0; j < 4; j++) {
            panel(l + 0.422, r - 0.554, 0.271, 1.397 + j * 0.117, 1.446 + j * 0.117, j % 2 ? blue : ruby);
          }
        }
        marketFruit(l + 0.151, r - 0.141, -1.044, main ? i : 5 - i);
        dryGoods(l + 0.064, r - 0.04, 2.044, 0.157, 5, 4 - i + count);
        dryGoods(l + 0.064, r - 0.04, 2.061, 0.855, 5, count + i);
        B(l + 0.113, 3.221, 0.174, r - 0.18, 4.167, 2.741, redOak);
        for (let j = 0; j < 4; j++)
          mould(l + 0.123, r - 0.224, 3.047, 3.326, 0.654 + j * 0.588, 0.702 + j * 0.588, oak);
      }
      B(l + 0.102, 1.171, 3.219, r - 0.105, 1.332, 3.293, daylight);
      mould(l, r, -0.021, 0.294, 3.314, top, brown);
      pennant(a + 0.073, b - 0.072, 2.719, 0.823, raspberry, raspberry, 1.872);
      if (i % 2 === 1) lamp(x, -0.293, 2.898, 3.613, 2.15, 0xffd19d);
    }
    for (let j = 0; j < 3; j++) {
      const dz = (h - top - 0.309) / 3,
        z = top + j * dz;
      millWindow(a, b, z, z + dz, brown, gunmetal, 3, 2 * i + 5 * j, 'loft');
    }
    mould(a + 0.031, a + 0.382, -0.083, 0.038, top, h - 0.241, brown);
    mould(b - 0.306, b - 0.022, -0.093, 0.038, top, h - 0.232, brown);
  }
  panel(0, w, 0, h - 0.321, h, brown);
  coping(0, w, h, brown, limestone);
  mould(0, w, -0.183, 0.077, top - 0.25, top - 0.173, limestone);
  const l = main ? 3.05 : 1.36,
    r = main ? w - 2.493 : w * 0.547,
    s = main ? 7.594 : 7.373,
    t = s + (main ? 1.691 : 1.341),
    z = (s + t) * 0.5;
  for (let x of [l + 0.416, r - 0.473, (l + r) * 0.5]) {
    B(x - 0.084, -0.324, s - 0.173, x + 0.086, 0.044, t + 0.182, zinc);
    rod(v(x, -0.507, s + 0.087), v(x, -0.057, s - 0.603), 0.036, iron, 5);
  }
  B(l, -0.477, s, r, -0.133, t, bronze);
  mould(l + 0.027, r - 0.034, -0.524, -0.445, s + 0.073, t - 0.065, pearl);
  surround(l + 0.154, r - 0.158, s + 0.131, t - 0.128, -0.557, -0.521, ruby, 0.017);
  const dx = r - l;
  letters('華隆超級市場', l + dx * 0.458, -0.607, z, dx * 0.627, (t - s) * 0.723, ruby, 3, 0.083);
  letters('K W', l + dx * 0.089, -0.589, z - 0.326, dx * 0.102, 0.361, sea, 0, 0.023);
  for (let i = 0; i < 9; i++) {
    const a = l + dx * 0.089,
      d = (i - 4) * 0.33;
    const p = v(a, -0.602, z - 0.069),
      q = v(a + Math.sin(d - 0.16) * 0.373, -0.602, z - 0.069 + Math.cos(d - 0.16) * 0.384),
      b = v(a + Math.sin(d) * 0.571, -0.602, z - 0.069 + Math.cos(d) * 0.671);
    quad(p, b, q, q, ruby);
  }
  letters('KAI WEI SUPERMARKET', r - dx * 0.129, -0.578, z + 0.347, dx * 0.221, 0.203, black, 0);
  letters('416-977-8597', r - dx * 0.128, -0.586, z, dx * 0.196, 0.306, ruby, 0);
  letters('253-259 SPADINA AVE.', r - dx * 0.132, -0.579, z - 0.324, dx * 0.212, 0.161, black, 0);
  scupper(w - 0.149, -0.148, h);
  return true;
}
const blue = paint(0x236398);
function pho(k, w, h) {
  if (k === 7 || k === 9 || k === 0) {
    const tile = paint(0xbe8469, 0.0214);
    const n = k === 9 ? 6 : k === 7 ? 1 : 3;
    for (let i = 0; i < n; i++) {
      const l = (w * i) / n,
        r = (w * (i + 1)) / n,
        x = (l + r) / 2;
      if (k === 9 && i < 2) {
        chamber(l, r, 0.15, 3.096, 0, 1.884, cast, black, grey, slate);
        mould(l, l + 0.416, -0.018, 0.649, 0.147, 3.137, tile);
        mould(r - 0.437, r, -0.018, 0.639, 0.138, 3.147, tile);
        if (!i) {
          springDoor(x - 0.598, x + 0.598, 0.557, 0.159, 2.702, slate, '254');
          for (let [a, b] of [
            [l + 0.406, x - 0.611],
            [x + 0.611, r - 0.413],
          ])
            panel(a, b, 0.562, 0.153, 2.781, grey);
          mould(l + 0.399, r - 0.406, 0.416, 0.608, 2.688, 3.166, grey);
          litCase(x + 0.674, x + 1.241, -0.191, 1.189, '254');
        } else
          for (let s = 0.18; s < 3.097; s += 0.164) mould(l + 0.432, r - 0.42, 0.269, 0.33, s, s + 0.149, gunmetal);
        panel(l, r, 0, 3.097, h, tile);
        ventilator(x, -0.166, 3.571, 2.263, 0.182);
      } else {
        millWindow(l, r, 0.14, 2.457, tile, black, 3, 2 * i + 3, 'school');
        millWindow(l, r, 2.457, h - 0.233, tile, tin, 2, i + 9, 'ocho');
        if (k === 9 && i === 3) {
          for (let u of [x - 0.712, x + 0.641]) {
            B(u - 0.344, -0.429, 1.381, u + 0.343, 0.026, 4.969, zinc);
            B(u - 0.361, -0.433, 4.943, u + 0.373, 0.047, h + 0.734, tin);
            for (let z = 1.823; z < h; z += 0.743) B(u - 0.392, -0.463, z, u + 0.393, 0.01, z + 0.043, slate);
            pole(u, -0.207, h + 0.631, h + 1.129, 0.267, iron, 8);
            pole(u, -0.207, h + 1.124, h + 1.224, 0.323, tin, 9);
          }
        }
      }
      mould(l, l + 0.121, -0.111, 0.109, 0.12, h - 0.064, grey);
      mould(l, r, -0.123, 0.061, 0.116, 0.331, grey);
      mould(l, r, -0.107, 0.076, 2.354, 2.497, tile);
      for (let j = 0; j < 8; j++) panel(l + 0.096, r - 0.064, -0.116, 2.423 + j * 0.022, 2.427 + j * 0.022, cement);
    }
    if (k === 7) {
      B(0.032, -0.241, 4.434, w - 0.081, 0.009, 5.411, teal);
      letters('PHO XE LUA', w / 2, -0.276, 4.922, w - 0.54, 0.417, pearl, 3, 0.031);
      mould(0, w, -0.269, 0.051, 4.417, 4.463, tin);
    } else {
      scupper(w - 0.106, -0.216, h);
      utility(w - 0.638, -0.258, 0.863);
      nozzle(0.522, -0.419, 0.762);
    }
    coping(0, w, h, tile, gunmetal);
    return true;
  }
  if (k !== 6) return false;
  const l = 0.347,
    r = w * 0.696,
    mid = (l + r) / 2,
    end = w - 0.289;
  const beam = 2.837;
  for (const x of [0, r, w - 0.317]) courses(x, x + 0.313, 0.141, h, -0.146, 0.557, marble, grey);
  chamber(l, r, 0.156, beam, 0, 4.914, slate, deep, marble, iron);
  portal(l, r, 0.158, beam, l + 1.144, l + 2.454, 0.163, black, '254');
  for (let i = 0; i < 2; i++) {
    const x = l + 3.817 + 2.241 * i,
      y = i === 0 ? 1.861 : 2.109;
    booth(x, y + 0.66, 0.16, 1.991, deep, redOak);
    pole(x, y, 0.179, 0.894, 0.111, bronze, 8);
    pole(x, y, 0.882, 0.966, 0.766, redOak, 15);
    pole(x, y, 0.963, 1.009, 0.322, black, 12);
    pole(x, y, 1.005, 1.203, 0.264, tin, 14);
    pole(x, y, 1.199, 1.213, 0.227, ruby, 12);
    for (let s of [-1, 1]) {
      bowls(x + 0.528 * s, y - 0.109, 0.972);
      pole(x + 0.422 * s, y + 0.377, 0.969, 1.087, 0.063, milk, 7);
    }
    pole(x, y, 2.306, beam, 0.107, bronze, 8);
    rod(v(x, y, 2.001), v(x, y, 2.337), 0.348, brass, 12, 0.137);
    pole(x, y, 1.983, 2.011, 0.313, daylight, 8);
  }
  for (let u = l + 0.216; u < r; u += 0.356) mould(u, u + 0.029, 4.792, 4.906, 0.246, 2.743, brass);
  litCase(l + 0.161, l + 0.915, -0.169, 0.893, 'HOTPOT', ruby);
  B(l, -0.239, 2.593, r, 0.103, 3.567, black);
  mould(l + 0.043, r - 0.036, -0.284, -0.233, 2.653, 3.519, ruby);
  letters('刘一手火锅', l + (r - l) * 0.341, -0.351, 3.129, (r - l) * 0.517, 0.576, pearl, 0, 0.066);
  letters('LIUYISHOU', l + (r - l) * 0.798, -0.346, 3.231, (r - l) * 0.315, 0.264, pearl, 0, 0.041);
  letters('HOTPOT', l + (r - l) * 0.802, -0.347, 2.909, (r - l) * 0.292, 0.195, pearl, 3, 0.039);
  const start = r + 0.328;
  chamber(start, end, 0.163, 3.224, 0, 5.119, cream, cast, limestone, chalk);
  springDoor(start + 0.067, end - 0.078, 0.603, 0.163, 3.191, brass, '254', true);
  for (let i = 0; i < 12; i++) {
    const y = 1.139 + i * 0.283;
    B(start + 0.098, y, 0.159, end - 0.071, y + 0.29, 0.301 + 0.208 * i, zinc);
    B(start + 0.094, y - 0.033, 0.295 + 0.208 * i, end - 0.07, y + 0.304, 0.324 + 0.208 * i, tin);
  }
  for (let x of [start + 0.13, end - 0.142]) rod(v(x, 0.921, 1.214), v(x, 4.487, 3.603), 0.039, brass, 6);
  mould(start, end, -0.304, 0.093, 3.223, h, teal);
  mould(start + 0.138, start + 1.121, -0.341, -0.282, 3.238, h, orange);
  roundel((start + end) / 2, -0.357, 4.414, 0.527, pearl, 22, 0.963);
  letters('XE LUA', (start + end) / 2, -0.396, 4.398, 1.436, 0.296, ruby, 4, 0.036);
  letters('VIETNAMESE CUISINE', (start + end) / 2, -0.376, 5.155, 2.204, 0.147, gold, 1, 0.021);
  letters('越南粉', (start + end) / 2, -0.393, 3.635, 1.897, 0.327, gold, 0, 0.063);
  for (let j = 0; j < 9; j++) {
    const x = end - 0.131,
      z = 3.358 + j * 0.223;
    rod(v(x - 0.117, -0.377, z), v(x + 0.041, -0.377, z + 0.102), 0.019, ivory, 4);
    rod(v(x + 0.041, -0.377, z + 0.102), v(x - 0.117, -0.377, z + 0.192), 0.019, ivory, 4);
  }
  const x = end - 0.079;
  for (let s of [-1, 1]) {
    const a = x + s * 0.114;
    section(v(a, s === 1 ? -1.477 : -0.103), v(a, s === 1 ? -0.103 : -1.477), (len) => {
      roundel(len / 2, -0.019, 3.411, 0.629, teal, 25);
      roundel(len / 2, -0.034, 3.411, 0.583, pearl, 25);
      letters('火車頭', len / 2, -0.054, 3.611, 0.87, 0.218, ruby, 0);
      letters('PHO XE LUA', len / 2, -0.054, 3.241, 0.94, 0.129, ruby, 1);
    });
  }
  B(x - 0.057, -1.422, 4.034, x + 0.047, 0.103, 4.123, iron);
  chamber(l, r, 3.553, h - 0.158, 0, 3.147, redOak, grey, brown, cast);
  panel(l, r, 0.187, 3.558, h - 0.147, windowGlass);
  for (let j = 0; j <= 6; j++) {
    const x = l + ((r - l) * j) / 6;
    mould(x - 0.031, x + 0.036, 0.095, 0.213, 3.539, h - 0.15, black);
    if (j === 6) break;
    const u = x + 0.481;
    B(u - 0.399, 1.278, 3.71, u + 0.424, 1.698, 3.789, oak);
    bowls(u, 1.446, 3.794);
    pole(u, 1.372, 4.666, h - 0.163, 0.022, brass, 5);
    bevel(u, 1.372, 4.384, 0.166, 0.363, orange, 8);
  }
  coping(0, w, h, gunmetal, tin, 0.219);
  lamp(mid, -0.012, 2.491, 4.813, 2.311, 0xffce8f);
  return true;
}
const grey = paint(0x847977, 0.0214);
function island(w, h) {
  const lobby = w * 0.212,
    bakery = w * 0.642,
    top = 3.996;
  const speck = paint(0x483d38, 0.0213),
    biscuit = paint(0xe5bd8c, 0.0213);
  for (let [l, r, m] of [
    [0, lobby, bronze],
    [lobby, bakery, biscuit],
    [bakery, w, speck],
  ]) {
    const x = (l + r) / 2;
    mould(l, l + 0.184, -0.097, 0.37, 0.117, top, m);
    mould(r - 0.184, r, -0.098, 0.391, 0.117, top, m);
    chamber(l + 0.185, r - 0.183, 0.155, top, 0, 4.864, oak, m === speck ? bronze : m, m, cream);
    if (!l) {
      const a = l + 0.66,
        b = r - 0.731;
      springDoor(a, b, 1.179, 0.17, 2.982, brass, '246', true);
      courses(l + 0.171, a, 0.134, 2.986, -0.139, 0.581, speck);
      courses(b, r - 0.184, 0.134, 2.986, -0.136, 0.59, speck);
      B(a - 0.247, 0.134, 0.131, b + 0.249, 1.319, 0.186, cement);
      for (let j = 0; j < 6; j++) {
        const y = 2.08 + j * 0.302;
        B(a, y, 0.156, b, y + 0.299, 0.277 + j * 0.156, grey);
        mould(a, b, y - 0.022, y + 0.017, 0.222 + j * 0.156, 0.289 + j * 0.156, tin);
      }
      mould(l, r, -0.214, 0.236, 2.973, top, speck);
      letters('246', x, -0.282, 3.534, 1.391, 0.475, brass, 4, 0.066);
      litCase(b + 0.066, b + 0.449, -0.214, 1.139, '246');
    } else if (l === lobby) {
      portal(l + 0.194, r - 0.193, 0.156, 2.925, l + 1.125, l + 2.343, 0.273, brass, '248', 0.333);
      const back = paint(0xf7af5f, 0.0214);
      B(l + 0.211, 4.371, 0.163, r - 0.304, 4.841, 2.89, back);
      B(l + 2.744, 1.344, 0.162, r - 0.457, 1.976, 0.574, redOak);
      showcase(l + 2.714, r - 0.406, 1.312, 0.611, 3, 12, 'bun');
      showcase(l + 0.231, r - 0.264, 3.304, 0.679, 3, 13, 'bun');
      for (let u of [x - 0.921, x + 0.698, x + 2.831]) {
        pole(u, 1.721, 2.317, 2.919, 0.016, black, 5);
        rod(v(u, 1.721, 2.164), v(u, 1.721, 2.319), 0.18, milk, 8, 0.071);
        pole(u, 1.721, 2.148, 2.173, 0.136, daylight, 8);
      }
      mould(l, r, -0.271, 0.022, 2.924, top, biscuit);
      mould(l + 0.056, r - 0.047, -0.294, -0.253, 2.947, 3.024, redOak);
      letters('香島中西點心', x, -0.343, 3.671, r - l - 0.664, 0.413, redOak, 0, 0.071);
      letters('HONG KONG ISLAND', x, -0.342, 3.242, r - l - 1.851, 0.211, deep, 3, 0.051);
      roundel(r - 1.061, 0.197, 1.909, 0.445, chalk, 17);
      letters('BUN', r - 1.064, 0.177, 1.931, 0.472, 0.155, redOak, 4);
      lamp(x, 0.622, 2.616, 4.386, 3.719, 0xffde95);
    } else {
      portal(l + 0.219, r - 0.221, 0.153, 2.818, l + 0.774, l + 2.106, 0.339, tin, '252', 0.569);
      mould(l + 0.017, l + 0.249, -0.206, 0.147, 0.146, 2.824, speck);
      mould(r - 0.258, r - 0.014, -0.218, 0.133, 0.146, 2.824, speck);
      booth(x + 0.907, 3.647, 0.17, r - l - 2.849, deep, bronze);
      for (let i = 0; i < 2; i++) {
        const u = l + 3.164 + i * 1.816;
        B(u - 0.049, 2.487, 0.155, u + 0.047, 2.576, 0.84, iron);
        B(u - 0.648, 2.099, 0.799, u + 0.644, 2.941, 0.883, redOak);
        bowls(u - 0.237, 2.408, 0.886, 2);
        bottles(u + 0.317, u + 0.557, 2.669, 0.887, 2, [ruby, black]);
        stool(u, 1.509, 0.153, walnut);
        pole(u, 2.572, 2.139, 2.886, 0.018, iron, 5);
        bevel(u, 2.572, 1.892, 0.189, 0.338, ruby);
      }
      litCase(l + 0.207, l + 0.697, -0.233, 1.123, 'BUN', ruby);
      mould(l, r, -0.265, 0.074, 2.815, top, ruby);
      surround(l + 0.056, r - 0.06, 2.868, top - 0.059, -0.316, -0.251, milk, 0.014);
      letters('Bún SAIGON', x + 0.674, -0.367, 3.481, r - l - 2.391, 0.59, pearl, 4, 0.091);
      letters('VIETNAMESE RESTAURANT', x + 0.32, -0.369, 3.006, r - l - 2.117, 0.149, pearl, 3, 0.039);
      for (let i = 0; i < 2; i++)
        letters('西貢'[i], l + 0.437, -0.349, 3.712 - i * 0.574, 0.469, 0.407, pearl, 1, 0.067);
      roundel(l + 1.242, -0.331, 3.492, 0.356, pearl, 16);
      roundel(l + 1.243, -0.353, 3.495, 0.282, deep, 15);
      letters('252', l + 1.245, -0.369, 3.514, 0.397, 0.153, ivory, 0);
    }
    for (let j = 0; j < 2; j++) {
      const dz = (h - top - 0.163) / 2,
        z = top + j * dz,
        cols = l ? 3 : 2;
      for (let i = 0; i < cols; i++)
        millWindow(
          l + ((r - l) * i) / cols,
          l + ((r - l) * (i + 1)) / cols,
          z,
          z + dz,
          l === lobby ? brown : l ? paint(0x864a38, 0.0215) : grey,
          l ? gunmetal : tin,
          2,
          i + 3 * j,
          'ocho',
          j === 1 ? 0.137 : 0,
        );
    }
    panel(l, r, 0, h - 0.175, h, brown);
    mould(l, l + 0.179, -0.161, 0.122, top, h + 0.112, brown);
    coping(l, r, h, l === lobby ? limestone : l ? brown : speck, cream);
  }
}
const walnut = paint(0x59402e, 0.0218);
function manning(k, w, h) {
  if (k !== 1 && k !== 2) return false;
  const front = k === 2,
    base = 4.143,
    n = front ? 4 : 14;
  const skin = paint(0xb7aa96, 0.0214);
  for (let i = 0; i < n; i++) {
    const l = (w * i) / n,
      r = l + w / n,
      x = (l + r) * 0.5;
    const entrance = (front && (i === 1 || i === 3)) || (!front && i === 2);
    const a = l + 0.425,
      b = r - 0.419;
    courses(l, a, 0.12, base, -0.178, 0.596, skin, limestone);
    courses(b, r, 0.117, base, -0.17, 0.596, skin, limestone);
    chamber(a, b, 0.159, 3.219, 0, 3.8, cast, grey, skin, pearl);
    if (entrance) {
      springDoor(a + 0.173, b - 0.164, 0.592, 0.155, 3.086, tin, '260', true);
      for (let u of [a, b - 0.166]) mould(u, u + 0.167, 0.128, 0.744, 0.156, 3.217, gunmetal);
      for (let u of [x - 0.7, x + 0.644]) mould(u - 0.54, u + 0.54, 3.611, 3.732, 0.186, 2.411, bronze);
      litCase(l + 0.046, a - 0.027, -0.254, 1.217, front ? '260' : 'HOURS');
      mould(a, b, 0.253, 0.691, 3.065, 3.267, iron);
    } else if (front || i > 8) {
      panel(a, b, 0.26, 0.393, 3.219, glass);
      surround(a + 0.033, b - 0.035, 0.415, 3.183, 0.202, 0.302, tin, 0.036);
      mould(a, b, -0.087, 0.283, 0.122, 0.404, cement);
      mould(x - 0.031, x + 0.031, 0.191, 0.309, 0.416, 3.185, tin);
      for (let j = 0; j < 4; j++) {
        const z = 0.471 + j * 0.451;
        B(a + 0.117, 1.16, z, b - 0.12, 1.586, z + 0.032, chalk);
        for (let s = 0; s < 8; s++) {
          const u = a + ((b - a) * (s + 0.5)) / 8,
            m = s % 3 === 0 ? sea : j % 2 ? blue : ruby;
          B(u - 0.096, 1.316, z + 0.033, u + 0.102, 1.546, z + 0.346, pearl);
          panel(u - 0.096, u + 0.102, 1.302, z + 0.216, z + 0.317, m);
        }
      }
      B(a + 0.102, 2.771, 0.171, b - 0.103, 3.511, 1.116, oak);
      B(a + 0.042, 0.691, 2.918, b - 0.053, 1.017, 3.039, daylight);
    } else {
      courses(a, b, 0.161, 3.228, -0.034, 0.582, skin, cream);
      if (i === 1 || i === 3 || i === 7) ventilator(x, -0.148, 2.279, 2.027, 0.171);
      if (i === 5 || i === 0) utility(x, -0.203, 1.042);
    }
    mould(l, r, -0.093, 0.096, 3.187, base, skin);
    for (let j = 0; j < 5; j++) {
      const dz = (h - base - 0.254) / 5,
        z = base + j * dz;
      const s = z + 0.691,
        t = z + dz - 0.587;
      mould(l, r, -0.071, 0.019, z, s, skin);
      mould(l, r, -0.071, 0.019, t, z + dz, skin);
      chamber(l, r, s, t, 0, 2.558, cast, paint(0x53626b, 0.3792), skin, slate);
      panel(l, r, 0.242, s, t, windowGlass);
      for (let u of [l, x]) mould(u - 0.023, u + 0.024, 0.163, 0.265, s, t, bronze);
      mould(l, r, -0.097, 0.256, s, s + 0.071, tin);
      const drop = [0.146, 0.571, 0.202, 0.857][(j + i * 3) % 4];
      panel(l + 0.045, r - 0.041, 0.546, t - drop, t, pearl);
      mould(l + 0.667, r - 0.673, 1.447, 1.822, s, s + 0.201, walnut);
      if ((i + j) % 2 === 0) panel(l + 0.773, r - 0.742, 1.871, t - 0.271, t - 0.204, daylight);
    }
  }
  if (front) {
    B(0.018, -0.329, 3.192, w * 0.726, 0.049, 4.283, ruby);
    letters('萬寧藥房', w * 0.172, -0.416, 3.757, w * 0.311, 0.641, chalk, 0, 0.079);
    letters('TORONTO MANNING', w * 0.528, -0.397, 3.953, w * 0.331, 0.284, pearl, 0, 0.062);
    letters('DRUG MART', w * 0.528, -0.407, 3.509, w * 0.337, 0.343, pearl, 0, 0.071);
    letters('260', w * 0.866, -0.178, 3.829, 1.081, 0.413, black, 4, 0.083);
    letters('SPADINA', w * 0.866, -0.163, 3.427, 1.779, 0.199, black, 1, 0.061);
    lamp(w * 0.347, -0.211, 3.057, 5.033, 3.272, 0xd9f5ff);
  } else {
    scupper(w - 0.146, -0.264, h);
    nozzle(w - 0.295, -0.397, 0.961);
    B(w - 5.692, -0.326, 3.202, w - 0.442, 0.022, 4.034, ruby);
    letters('DRUG MART', w - 3.071, -0.372, 3.609, 4.523, 0.448, pearl, 3, 0.039);
  }
  panel(0, w, 0, h - 0.269, h, skin);
  coping(0, w, h, skin, tin);
  return true;
}
export function grange(id, k, w, h) {
  if (id === 140838) return manning(k, w, h);
  if (id === 140700) return pho(k, w, h);
  if (id === 141134) return kaiWei(k, w, h);
  if (id === 140683 && k === 4) {
    island(w, h);
    return true;
  }
  return false;
}
