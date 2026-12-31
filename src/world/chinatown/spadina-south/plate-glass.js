import { teaEntry } from './tea-steps.js';
// The historic 241 frontage and adjoining 247 concrete shopfront have
// different slab centres. 241 retains the dentilled terra-cotta piers,
// sculpted pendants and the recessed stepped arch on its left side.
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
  black,
  milk,
  redOak,
  mould,
  surround,
  chamber,
  flutes,
  courses,
  coping,
  utility,
  springDoor,
  litCase,
  nozzle,
} from './joinery.js';
import { millWindow } from './lofts.js';
import { bottles, booth, showcase, kettle, bowls, portal, ruby, sage } from './display.js';
import { fittings, florist, skinRack } from './fittings.js';
import { shops } from './retail.js';
const terracotta = paint(0xb25a38, 0.0215),
  dressed = paint(0xba6c4e, 0.0214),
  shadow = paint(0x873e2d, 0.0214),
  lightEdge = paint(0xd58e6b, 0.0214),
  granite = paint(0x5e554f, 0.0214),
  ink = paint(0x222529, 0.28),
  ash = paint(0x827c73, 0.0214),
  green = paint(0x008141),
  pearl = paint(0xeee1d2),
  wine = paint(0x5b2c30),
  honey = paint(0xaa6535, 0.0218),
  felt = paint(0x47534d, 0.38);
function rosette(x, y, z, r) {
  for (let j = 0; j < 8; j++) {
    const t = (j * Math.PI) / 4,
      p = v(x + r * 0.663 * Math.sin(t), y, z + r * 0.668 * Math.cos(t));
    rod(v(x, y, z), p, r * 0.091, lightEdge, 5, r * 0.22);
    roundel(p.x, y - 0.043, p.z, r * 0.221, dressed, 7);
  }
  roundel(x, y - 0.058, z, r * 0.382, shadow, 12);
  roundel(x, y - 0.079, z, r * 0.217, lightEdge, 9);
}
function doorway(a, b, entry, z) {
  const x = (a + b) / 2;
  for (let i = 0; i < 5; i++) {
    const h = 0.301 + i * 0.144;
    B(a + 0.038, 0.302 * i - 0.171, 0.103, b - 0.036, 0.304 * (i + 1) - 0.123, h, granite);
    mould(a + 0.023, b - 0.017, 0.302 * i - 0.203, 0.302 * i - 0.123, h - 0.031, h + 0.019, slate);
  }
  B(a + 0.017, 1.318, 0.794, b - 0.024, 1.959, 0.898, granite);
  springDoor(a + 0.094, b - 0.092, 1.563, 0.898, z, ink, entry, false);
  for (let u of [a + 0.061, b - 0.077]) {
    rod(v(u, -0.146, 1.168), v(u, 1.343, 1.863), 0.033, iron, 6);
    for (let j = 0; j < 6; j++) pole(u, j * 0.262, 0.267 + 0.138 * j, 1.23 + 0.123 * j, 0.023, black, 5);
  }
  B(a + 0.146, 2.821, 0.822, b - 0.151, 3.881, 2.738, black);
}
function plate(w, h) {
  const n = 3,
    base = 5.178,
    top = h - 0.883;
  for (let i = 0; i < n; i++) {
    const l = (i * w) / n,
      r = ((i + 1) * w) / n,
      x = (l + r) / 2;
    const a = l + 0.738,
      b = r - 0.745;
    for (let u of [l, b]) {
      mould(u, u + 0.752, -0.131, 0.163, 0.115, 1.313, granite);
      courses(u, u + 0.75, 1.312, base - 0.282, -0.176, 0.283, dressed, lightEdge);
      mould(u - 0.019, u + 0.766, -0.217, 0.13, 1.289, 1.424, ash);
    }
    chamber(a, b, 0.161, base - 0.491, 0, 4.591, oak, terracotta, granite, slate);
    if (!i) {
      const u = l + 1.04,
        end = l + 3.097;
      mould(a, u, -0.132, 0.418, 0.14, base, granite);
      mould(end, end + 0.363, -0.109, 0.43, 0.133, base, granite);
      doorway(u, end, '241', 3.822);
      const q = (u + end) / 2;
      const arch = (i, r, d) => v(q + Math.cos((i * Math.PI) / 17) * r, d, 3.594 + Math.sin((i * Math.PI) / 17) * r);
      for (let j = 0; j < 17; j++) {
        quad(v(q, 0.177, 3.594), arch(j, 1.036, 0.177), arch(j + 1, 1.036, 0.177), arch(j + 1, 1.036, 0.177), black);
        quad(
          arch(j, 0.998, -0.19),
          arch(j, 1.236, -0.191),
          arch(j + 1, 1.236, -0.191),
          arch(j + 1, 0.998, -0.191),
          j % 2 ? dressed : terracotta,
        );
        quad(
          arch(j, 1.001, -0.193),
          arch(j + 1, 1.001, -0.193),
          arch(j + 1, 1.001, 0.171),
          arch(j, 1.001, 0.171),
          shadow,
        );
        rod(arch(j, 0.958, -0.147), arch(j + 1, 0.958, -0.147), 0.037, black, 5);
        rod(v(q, 0.116, 3.584), arch(j, 0.971, 0.119), 0.013, ink, 4);
      }
      mould(q - 0.127, q + 0.126, -0.259, 0.041, 4.56, 4.869, lightEdge);
      for (let x of [u - 0.291, end + 0.221]) litCase(x - 0.183, x + 0.193, -0.237, 1.731, '241', black);
      panel(end + 0.357, b, 0.241, 1.294, 4.446, glass);
      mould(end + 0.328, b, -0.143, 0.189, 0.134, 1.32, granite);
      mould(end + 0.314, b, 0.117, 0.251, 3.709, 3.81, ink);
      mould(end + 0.33, b, -0.107, 0.143, 4.407, base, terracotta);
      nozzle(b + 0.329, -0.406, 0.681);
    } else {
      const door = i === 2;
      if (door) {
        const u = x - 0.899,
          q = x + 0.868;
        doorway(u, q, '241', 3.464);
        for (let [l, r] of [
          [a, u],
          [q, b],
        ]) {
          panel(l, r, 0.177, 1.417, 3.556, glass);
          mould(l, r, -0.122, 0.237, 0.134, 1.426, granite);
          surround(l + 0.027, r - 0.025, 1.456, 3.448, 0.108, 0.222, ink, 0.043);
        }
        panel(a, b, 0.148, 3.489, 4.652, windowGlass);
        mould(a, b, 0.065, 0.194, 3.443, 3.553, ink);
        mould(x - 0.054, x + 0.055, 0.035, 0.194, 3.411, 4.661, ink);
        B(x - 0.687, -0.227, 3.006, x + 0.692, 0.177, 3.324, black);
        letters('Stüssy', x, -0.251, 3.182, 1.182, 0.189, pearl, 5, 0.018);
        skinRack(a + 0.134, u - 0.073, 1.097, 2.479, [milk, ink, ruby], 'blouse');
      } else {
        portal(a, b, 0.172, 4.602, a + 0.138, a + 1.683, 0.226, black, '241', 1.337);
        booth(x + 0.531, 3.379, 0.171, 2.415, wine, redOak);
        B(x + 0.161, 1.739, 0.167, x + 1.496, 2.416, 1.364, oak);
        bowls(x + 0.428, 2.104, 1.369, 2);
        bottles(x + 0.942, x + 1.316, 2.162, 1.362, 2, [bronze, ink], true);
        B(a + 0.217, -0.172, 2.268, a + 0.965, 0.124, 3.42, ink);
        letters('R', a + 0.47, -0.214, 3.073, 0.296, 0.43, milk, 4, 0.034);
        letters('D', a + 0.691, -0.209, 2.681, 0.317, 0.396, milk, 4, 0.031);
        letters('&', a + 0.471, -0.212, 2.711, 0.157, 0.173, milk, 1, 0.022);
        litCase(a - 0.451, a - 0.112, -0.303, 2.151, 'R&D');
        lamp(a + 0.511, 0.127, 3.911, 4.637, 3.772, 0xffc8a2);
      }
    }
    mould(a, b, -0.022, 0.08, base - 0.541, base, terracotta);
    for (let j = 0; j < 4; j++) {
      const dz = (top - base) / 4,
        z = base + j * dz,
        t = z + dz;
      if (!i) {
        millWindow(l, x, z, t, terracotta, ink, 1, i + j, 'lozenge');
        millWindow(x, r, z, t, terracotta, ink, 1, i + j + 2, 'lozenge');
        mould(x - 0.198, x + 0.191, -0.129, 0.128, z + 0.36, t - 0.263, terracotta);
      } else {
        millWindow(l, r, z, t, terracotta, ink, 3, i * 2 + j, 'loft');
        const u = l + 0.684,
          q = r - 0.684;
        mould(u, q, 0.108, 0.22, t - 1.122, t - 1.043, ink);
        for (let p of [u + (q - u) / 3, q - (q - u) / 3])
          mould(p - 0.061, p + 0.06, 0.083, 0.217, z + 0.619, t - 0.436, bronze);
      }
      if (j > 0) {
        mould(l + 0.427, r - 0.44, -0.097, 0.108, z - 0.18, z + 0.33, dressed);
        mould(l + 0.419, r - 0.422, -0.151, 0.116, z - 0.108, z - 0.045, shadow);
        mould(l + 0.413, r - 0.389, -0.173, 0.113, z + 0.297, z + 0.366, lightEdge);
        for (let u of i === 0 ? [x] : [x - 0.752, x + 0.754]) rosette(u, -0.158, z + 0.132, 0.138);
      }
    }
    mould(l, l + 0.389, -0.223, 0.038, base, h - 0.277, dressed);
    mould(r - 0.387, r, -0.227, 0.044, base, h - 0.279, dressed);
    panel(l, r, 0, top, h, terracotta);
    for (let u = l + 0.083; u < r; u += 0.247) mould(u, u + 0.104, -0.131, 0.012, top - 0.024, h - 0.27, shadow);
  }
  for (let i = 0; i < 4; i++) {
    const x = i === 0 ? 0.376 : i === 3 ? w - 0.368 : (i * w) / 3;
    const z = top - (top - base) * 0.25;
    mould(x - 0.279, x + 0.279, -0.317, -0.077, z - 1.074, z + 0.437, shadow);
    rosette(x, -0.366, z - 0.247, 0.286);
    for (let j = 0; j < 5; j++) roundel(x, -0.384, z - 0.608 - 0.149 * j, 0.087 - j * 0.011, lightEdge, 9);
    flutes(x - 0.271, x + 0.279, z + 0.566, top - 0.248, -0.264, 5, dressed, shadow);
    mould(x - 0.261, x + 0.276, -0.392, 0.034, top - 0.459, h - 0.184, terracotta);
    rosette(x, -0.424, top + 0.087, 0.246);
  }
  mould(0, w, -0.273, 0.073, base - 0.231, base - 0.014, dressed);
  mould(0, w, -0.339, 0.081, base - 0.031, base + 0.075, lightEdge);
  for (let i = 0; i < 28; i++) {
    const x = (w * (i + 0.531)) / 28;
    B(x - 0.082, -0.427, h - 0.583, x + 0.091, 0.031, h - 0.332, dressed);
    B(x - 0.107, -0.461, h - 0.411, x + 0.114, -0.169, h - 0.263, lightEdge);
  }
  coping(0, w, h, shadow, dressed);
}
function trust(w, h, run) {
  const base = 4.319;
  shops(w, base, run, 141455, ash);
  for (let j = 0; j < 4; j++) {
    const dz = (h - base - 0.891) / 4,
      z = base + j * dz,
      t = z + dz;
    chamber(0, w, z, t, 0, 2.481, cast, paint(0x5b676d, 0.3793), ink, ash);
    panel(0, w, 0.227, z + 0.461, t - 0.612, windowGlass);
    mould(0, w, -0.213, 0.016, t - 0.638, t, dressed);
    mould(0, w, -0.298, 0.077, z, z + 0.609, paint(0xac3f2f, 0.0214));
    mould(0, w, -0.363, 0.028, z + 0.523, z + 0.664, ox);
    for (let i = 0; i < 7; i++) {
      const x = (w * i) / 7,
        u = x + w / 7;
      mould(x - 0.036, x + 0.041, 0.107, 0.263, z + 0.509, t - 0.487, tin);
      panel(x + 0.031, u - 0.036, 0.537, t - 0.674 - [0.182, 0.537, 0.699, 0.842][(j + i) % 4], t - 0.62, cast);
      B(x + 0.205, 1.481, z + 0.483, u - 0.148, 2.041, z + 0.721, redOak);
      if ((i + j) % 3 === 1) panel(x + 0.309, u - 0.256, 1.676, t - 0.941, t - 0.827, daylight);
    }
  }
  panel(0, w, 0, h - 0.891, h, ox);
  coping(0, w, h, ox, limestone);
  for (let u of [w * 0.567, w * 0.771]) {
    B(u - 0.487, 0.748, 0.164, u + 0.469, 1.355, 1.811, green);
    panel(u - 0.313, u + 0.311, 0.734, 1.172, 1.654, black);
    panel(u - 0.255, u + 0.249, 0.718, 1.208, 1.587, paint(0x4e9983));
    mould(u - 0.242, u + 0.249, 0.507, 0.746, 0.958, 1.026, slate);
    for (let j = 0; j < 3; j++) panel(u - 0.209, u + 0.196, 0.731, 0.523 + 0.098 * j, 0.554 + 0.098 * j, chalk);
  }
}
const ox = paint(0x96422d, 0.0215);
function tea(w, h, run) {
  const stairs = teaEntry;
  const base = 4.269;
  let l = 0;
  for (let i = 0; i < run.length; i++) {
    const r = w * run[i][0],
      x = (l + r) / 2,
      a = l + 0.27,
      b = r - 0.241;
    if (!i) {
      chamber(a, b, 0.756, 3.326, 0, 4.118, oak, redOak, cream, ink);
      for (let u of [l, b]) mould(u, u + 0.271, -0.183, 0.293, 0.127, base, ash);
      portal(a, b, 0.765, 3.321, stairs.jamb, stairs.farJamb, 0.22, ink, '235', 0.824);
      for (let j = 0; j < stairs.count; j++) {
        const z = stairs.tread + j * stairs.rise,
          y = stairs.first + stairs.run * j;
        B(a - 0.231, y + stairs.lip, 0.138, b + 0.212, 0.39, z, granite);
        mould(stairs.left, stairs.right, y, y + stairs.noseDepth, z - 0.042, z + stairs.noseRise, cast);
      }
      B(a + 1.347, 1.268, 0.763, b - 0.089, 1.827, 1.566, honey);
      kettle(x + 0.256, 1.476, 1.566);
      kettle(x + 0.831, 1.491, 1.565, true);
      bottles(a + 0.164, b - 0.157, 3.376, 1.47, 7, [sage, bronze, cream]);
      for (let j = 0; j < 2; j++) florist(b - 0.24 - j * 0.436, -0.239, 0.779, 5, true);
      for (let j = 0; j < 12; j++) {
        const z = 3.116 + j * 0.103;
        B(l + 0.031, -0.354, z, r - 0.061, 0.072, z + 0.102, j % 3 ? honey : oak);
      }
      letters('ICHA', x - 0.786, -0.429, 3.877, 1.313, 0.463, ink, 3, 0.067);
      roundel(x, -0.427, 3.861, 0.053, ink, 12);
      letters('TEA', x + 0.806, -0.436, 3.872, 1.107, 0.441, ink, 3, 0.071);
      letters('一茶間', x, -0.428, 3.432, 1.413, 0.221, ink, 0, 0.069);
      for (let j = 0; j < 11; j++)
        B(r - 0.106, -2.617, 0.216 + j * 0.174, r - 0.039, 0.027, 0.372 + j * 0.174, j % 2 ? oak : honey);
      for (let u of [-2.544, -0.411]) B(r - 0.169, u, 0.149, r - 0.034, u + 0.09, 2.116, redOak);
      utility(0.144, -0.301, 0.802, 0.633);
    } else {
      const bay = run[i];
      section(v(l, 0), v(r, 0), (s) => shops(s, base, [[1, ...bay.slice(1)]], 141462, limestone));
      if (i === 2) showcase(a + 0.177, b - 0.335, 0.419, 0.721, 3, 6, 'cream');
      if (i === 3) {
        florist(a + 0.446, -1.363, 0.146, 6);
        florist(b - 0.274, -1.127, 0.139, 6);
        for (let z of [2.827, 3.088]) mould(a - 0.197, b + 0.18, -0.399, 0.03, z, z + 0.073, black);
      }
    }
    const col = [ash, ox, cream, limestone][i];
    for (let j = 0; j < 2; j++)
      for (let p = 0; p < 2; p++) {
        const dz = (h - base - 0.519) / 2,
          z = base + j * dz;
        millWindow(
          l + (p * (r - l)) / 2,
          l + ((p + 1) * (r - l)) / 2,
          z,
          z + dz,
          col,
          i === 3 ? tin : gunmetal,
          i === 2 ? 1 : 2,
          j * 3 + i + p,
          'ocho',
          i % 2 ? 0.216 : 0,
        );
      }
    panel(l, r, 0, h - 0.544, h, col);
    mould(l, l + 0.156, -0.123, 0.03, base, h + 0.093, col);
    coping(l, r, h, col, i % 2 ? cream : tin);
    l = r;
  }
}
export function plateGlass(id, k, w, h, run) {
  if (id === 141455 && k === 2) {
    plate(w, h);
    return true;
  }
  if (id === 141455 && k === 0) {
    trust(w, h, run);
    return true;
  }
  if (id === 141462 && k === 0) {
    tea(w, h, run);
    return true;
  }
  return false;
}
