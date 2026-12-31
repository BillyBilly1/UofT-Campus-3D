import { group } from '../../../engine/geometry/context.js';
import {
  B,
  M,
  quad,
  face,
  pole,
  rod,
  X,
  v,
  letters,
  section,
  roofPanel,
  cast,
  cream,
  slate,
  tin,
  bronze,
  zinc,
  iron,
  windowGlass,
} from './kit.js';

const tar = new M(0x524e49, 0.15),
  gravel = new M(0xb4ac9a, 0.0213),
  earth = new M(0x685442, 0.0213),
  felt = new M(0x3c493c, 0.04),
  cedar = new M(0x936345, 0.0218),
  leaf = new M(0x688448, -0.71),
  whitestone = new M(0xd7ccbc, 0.0212);
export function bed(x, y, z, w, d) {
  B(x, y, z, x + w, y + d, z + 0.201, cedar);
  B(x + 0.071, y + 0.067, z + 0.2, x + w - 0.071, y + d - 0.067, z + 0.256, earth);
  for (let i = 0; i < Math.floor(w / 0.228); i++) {
    const u = x + 0.204 + i * 0.228;
    for (const side of [-1, 1]) {
      const c = v(u, y + d / 2, z + 0.25);
      const a = c.add(v(-0.114, side * 0.328, 0.115));
      const b = c.add(v(0.117, side * 0.304, 0.063));
      const top = c.add(v(0.057, side * 0.211, 0.293 + 0.113 * Math.cos(i * 3.175)));
      quad(c, a, top, top, leaf);
      quad(top, b, c, c, new M(i % 3 === 0 ? 0x497032 : 0x89a64f, -0.71));
    }
  }
}
function roofGlass(x, y, z, w, d, rise) {
  B(x - 0.12, y - 0.132, z - 0.018, x + w + 0.12, y + d + 0.12, z + 0.285, slate);
  B(x, y, z + 0.24, x + w, y + d, z + 0.62, cast);
  B(x + 0.053, y + 0.046, z + 0.608, x + w - 0.052, y + d - 0.057, z + 0.684, tar);
  const corner = (i, lift) =>
    v(
      x + w * [0, 1, 1, 0][i] + lift * [1, -1, -1, 1][i],
      y + d * [0, 0, 1, 1][i] + lift * [1, 1, -1, -1][i],
      z + 0.676 + (lift ? rise : 0),
    );
  for (let i = 0; i < 4; i++) {
    const a = corner(i, 0),
      b = corner((i + 1) % 4, 0),
      c = corner((i + 1) % 4, 1.51),
      e = corner(i, 1.51);
    quad(a, b, c, e, windowGlass);
    for (let j = 0; j < 7; j++) rod(a.add(b.sub(a).scale(j / 7)), e.add(c.sub(e).scale(j / 7)), 0.037, tin, 4);
    rod(a, b, 0.05, cream, 5);
    rod(c, e, 0.053, cream, 5);
  }
  quad(corner(0, 1.51), corner(1, 1.51), corner(2, 1.51), corner(3, 1.51), windowGlass);
  for (let j = 2; j < d - 1.5; j += 1.08)
    rod(v(x + 1.51, y + j, z + 0.71 + rise), v(x + w - 1.51, y + j, z + 0.71 + rise), 0.034, tin, 4);
}
export function roofWork(id, h) {
  if (id === 140869) {
    // Greenhouse, cedar boardwalk and photovoltaic strip on the Robertson.
    B(23, -287.6, h + 0.009, 59, -279.1, h + 0.119, felt);
    for (let i = 0; i < 8; i++) bed(24.7, -287.2 + i * 0.95, h + 0.11, 9.6, 0.86);
    for (let i = 0; i < 28; i++) B(34.4 + i * 0.139, -287.5, h + 0.013, 34.53 + i * 0.139, -267.1, h + 0.31, cedar);
    B(37.92, -279.27, h + 0.043, 47.4, -273.57, h + 2.118, cast);
    roofGlass(38.03, -279.18, h + 2.11, 9.21, 5.43, 1.14);
    B(27.02, -273.86, h + 0.038, 33.68, -266.43, h + 2.124, cream);
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 13; j++) {
        const x = 31.42 + j * 1.187,
          y = -262.24 + i * 1.938;
        B(x, y, h + 0.069, x + 1.164, y + 1.823, h + 0.27, tin);
        const p = v(x + 0.043, y + 0.04, h + 0.282);
        face(p, X.scale(1.079), v(0, 1.749, 0.221), new M(0x34495b, 0.53));
        face(p.add(v(0, 0.872, 0.11)), X.scale(1.076), v(0, 0.018, 0.018), zinc);
      }
    for (let k = 0; k < 4; k++) B(17.5 + 10 * k, -253.57, h - 0.03, 18.36 + 10 * k, -253.08, h + 0.353, cast);
  }
  if (id === 140689) roofGlass(-38.41, -252.7, h, 11.3, 11.63, 1.39);
  if (id === 141419) {
    B(27.2, -403.7, h, 41.61, -395.5, h + 1.323, cream);
    for (let i = 0; i < 3; i++) {
      const x = 30.02 + 3.79 * i;
      B(x - 1.42, -402.6, h + 1.302, x + 1.47, -396.8, h + 2.021, tin);
      for (let k = 0; k < 2; k++) pole(x, -401.18 + k * 2.79, h + 2.02, h + 2.154, 1.03, slate, 12);
    }
    for (let i = 0; i < 4; i++) {
      const x = 19.11 + 1.73 * i;
      B(x, -402.74, h + 0.27, x + 1.1, -387.68, h + 0.943, tin);
      B(x, -388.46, h + 0.074, x + 1.1, -387.23, h + 0.86, zinc);
    }
  }
  if (id === 140854) {
    for (let j = 0; j < 2; j++)
      for (let k = 0; k < 5; k++) {
        const x = -29.52 + j * 1.9,
          y = -358.03 - k * 2.72;
        pole(x, y, h, h + 0.921, 0.234, tin, 8);
        pole(x, y, h + 0.88, h + 0.963, 0.287, iron, 8);
        pole(x, y, h + 0.953, h + 1.066, 0.323, cream, 8);
      }
  }
}
function podium(x, y) {
  // Fan of low stone terraces and an inscribed marker in the plaza.
  const station = (i, r, t) => v(x + r * Math.cos(-2.97 + i * 0.098), y + r * Math.sin(-2.97 + i * 0.098), t);
  for (let k = 0; k < 3; k++)
    for (let i = 0; i < 22; i++) {
      const r = 4.98 - 0.47 * k,
        z = 0.297 + k * 0.15;
      quad(station(i, r, z - 0.16), station(i + 1, r, z - 0.16), station(i + 1, r, z), station(i, r, z), cast);
      quad(station(i, r, z), station(i + 1, r, z), station(i + 1, r - 0.5, z), station(i, r - 0.5, z), whitestone);
    }
  for (let i = 0; i < 22; i++)
    quad(station(i, 3.57, 0.597), station(i + 1, 3.57, 0.597), v(x, y, 0.597), v(x, y, 0.597), cast);
  for (let r of [1.24, 1.02]) pole(x, y, 0.147, r === 1.24 ? 0.32 : 0.446, r, slate, 12);
  B(x - 0.768, y - 0.733, 0.44, x + 0.764, y + 0.74, 1.51, new M(0x554939, 0.27));
  B(x - 0.822, y - 0.809, 1.499, x + 0.822, y + 0.809, 1.64, bronze);
  section(v(x + 0.765, y - 0.64), v(x + 0.765, y + 0.64), (w) => {
    B(0.039, -0.032, 0.657, w - 0.039, 0.005, 1.379, bronze);
    letters('中山廣場', w * 0.5, -0.055, 1.154, w * 0.71, 0.188, cream);
    letters('SUN YAT-SEN', w * 0.5, -0.054, 0.873, w * 0.8, 0.104, cream, 4);
  });
}
export function plaza() {
  group('华埠中心中庭广场与弧形雨棚 · Chinatown Centre court and arcades');
  B(-60.57, -207.3, -0.003, -24.53, -183.52, 0.139, gravel);
  roofPanel(-60.26, -24.57, -206.67, -184.31, 0.149, gravel);
  for (let x = -59.64; x < -24.93; x += 1.84) roofPanel(x, x + 0.027, -206.41, -184.62, 0.153, greySeam);
  for (let y = -205.83; y < -184.53; y += 1.84) roofPanel(-60.07, -24.77, y, y + 0.026, 0.154, greySeam);
  for (let y of [-205.62, -201.37, -189.56, -185.46])
    roofPanel(-60.21, -24.91, y, y + 0.189, 0.155, new M(0x927766, 0.0212));
  podium(-36.24, -190.4);
  for (let x of [-51.47, -44.15])
    for (let y of [-204.62, -186.4]) {
      bed(x, y, 0.156, 3.67, 0.85);
      for (let j = 0; j < 4; j++)
        B(
          x + 0.12,
          y + (y < -190 ? 0.99 : -0.48) + j * 0.111,
          0.551,
          x + 3.54,
          y + (y < -190 ? 1.081 : -0.389) + j * 0.111,
          0.61,
          cedar,
        );
      for (let p of [0.31, 3.24])
        B(x + p, y + (y < -190 ? 0.94 : -0.47), 0.144, x + p + 0.114, y + (y < -190 ? 1.37 : -0.05), 0.558, iron);
    }
}
const greySeam = new M(0x8d877a, 0.18);
