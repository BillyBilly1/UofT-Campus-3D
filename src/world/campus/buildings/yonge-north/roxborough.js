// 1027 Yonge. Front proportions from CB Metropolitan, p.2. Three
// existing commercial levels + three residential levels (Buttcon).
// Local x runs north to south. Keep the municipal footprint. Section,
// unit depths, setbacks, residential bays and plant are estimates.
import {
  B,
  X,
  Y,
  M,
  v,
  rod,
  quad,
  panel,
  pane,
  place,
  perimeter,
  rect,
  glazing,
  plant,
  rail,
  grille,
  lamp,
  cream,
  chalk,
  stone,
  lead,
  iron,
  ink,
  pewter,
  brass,
  zinc,
  oak,
  emitter,
  label as run,
} from '../axis-north/fabric.js';
import { glowing } from '../bloor-mink/fittings.js';
import { lettering } from '../yonge-letters.js';
import { rise } from '../../../../simulation/campus/yonge-profile.js';
import { frame } from './interiors.js';
const label = lettering(run, false);
const redLight = new M(0xff3745, 1.692);
const caulk = new M(0x242c34, 0.47),
  porcelain = new M(0xbdb8b6, 0.35);
const mullion = new M(0x719194, 0.47);
const bronze = new M(0x755340, 0.38);
const glass = () => glazing(-7);
function curtain(w, y, b, t, n, north) {
  const rows = north ? [b, 8.94, 12.43, 16.69] : [b, 6.31, 9.42, t];
  for (let j = 0; j < n; j++) {
    const a = (j * w) / n,
      c = ((j + 1) * w) / n;
    for (let k = 0; k < 3; k++) {
      const l = rows[k],
        u = rows[k + 1];
      panel(a, c, y, l, u, glass());
      B(a - 0.011, y - 0.014, l, a + 0.011, y + 0.062, u, caulk);
      B(a, y - 0.017, l, c, y + 0.041, l + 0.025, caulk);
      if (north && k === 2 && [1, 4].includes(j)) {
        const x = a + 0.057,
          r = c - 0.057;
        quad(
          v(x, y - 0.31, l + 1.08),
          v(r, y - 0.31, l + 1.08),
          v(r, y - 0.024, u - 0.67),
          v(x, y - 0.024, u - 0.67),
          glass(),
        );
        for (const q of [x, r]) rod(v(q, y - 0.31, l + 1.08), v(q, y - 0.024, u - 0.67), 0.029, iron, 5);
        B(x, y - 0.34, l + 1.05, r, y - 0.27, l + 1.11, ink);
      }
    }
  }
  B(0, y - 0.026, t - 0.081, w, y + 0.132, t + 0.043, iron);
  B(w - 0.017, y - 0.02, b, w + 0.017, y + 0.04, t, caulk);
}
// Two levels of pharmacy and consulting space behind the continuous
// outer glass. The bays project from the piers at their two sides.
function lantern(a, r, b, north) {
  const w = r - a,
    y = north ? -0.76 : -0.57,
    t = north ? 16.69 : 12.76;
  place(v(a, 0, 0), X, () => {
    B(0, y, b - 0.32, w, 7.16, b, iron);
    curtain(w, y, b, t, north ? 5 : 4, north);
    for (const x of [0, w]) {
      quad(v(x, y, b), v(x, 1.36, b), v(x, 1.36, t), v(x, y, t), glass());
      B(x - 0.024, 1.22, b, x + 0.024, 1.39, t, ink);
    }
    B(0.01, 6.95, b, w - 0.01, 7.26, t, lead);
    const floors = north ? [b, 8.94, 12.43, t] : [b, 7.86, t];
    for (let k = 1; k < floors.length; k++) {
      const z = floors[k - 1],
        u = floors[k];
      B(0, y + 0.13, u - 0.18, w, 7.31, u, stone);
      // Stagger the floor plates' visible uses. Each bay has separate
      // furniture, shadows, luminaires and window treatments. The actual
      // fit-out is not surveyed.
      if (k === 1 && a === 12.89) {
        for (const x of [1.28, 4.52, 6.26]) {
          const t = x === 1.28 ? 2.26 : 4.07;
          B(x - 0.78, t, z, x + 0.78, t + 0.81, z + 1.467, cream);
          for (let l = 0; l < 4; l++) {
            const h = z + 0.211 + l * 0.319;
            B(x - 0.781, t - 0.146, h, x + 0.781, t + 0.017, h + 0.036, pewter);
            for (let i = 0; i < 8; i++) {
              const q = x - 0.725 + i * 0.183;
              B(
                q,
                t - 0.116,
                h + 0.036,
                q + 0.143,
                t + 0.022,
                h + 0.176 + (i % 3) * 0.035,
                [mullion, chalk, bronze, ink][(i + 2 * l) % 4],
              );
            }
          }
        }
        for (let j = 0; j < 3; j++)
          B(0.56, 1.26 + 1.42 * j, u - 0.273, w - 0.674, 1.341 + 1.42 * j, u - 0.178, lamp);
        for (let j = 0; j < 2; j++) {
          const x = 3.56 + j * 3.19;
          B(x, 1.82, z, x + 0.72, 2.59, z + 0.969, porcelain);
          B(x - 0.036, 1.78, z + 0.97, x + 0.763, 2.62, z + 1.041, iron);
          for (let i = 0; i < 4; i++)
            rod(
              v(x + 0.11 + i * 0.164, 1.995, z + 1.04),
              v(x + 0.11 + i * 0.164, 1.995, z + 1.219 + 0.062 * (i % 2)),
              0.063,
              i % 2 ? bronze : mullion,
              8,
            );
        }
      } else if (k === 1 && a === 22.71) {
        B(1.51, 2.71, z, w - 1.14, 3.74, z + 0.993, ink);
        B(1.44, 2.65, z + 0.991, w - 1.07, 3.83, z + 1.114, porcelain);
        B(1.57, 2.685, z + 0.346, w - 1.18, 2.728, z + 0.41, lamp);
        for (let j = 0; j < 3; j++) {
          const x = 2.28 + j * 1.91;
          B(x - 0.121, 3, z + 1.108, x + 0.121, 3.19, z + 1.364, iron);
          B(x - 0.318, 3, z + 1.292, x + 0.318, 3.069, z + 1.683, lead);
          rod(v(x, 2.462, u - 0.197), v(x, 2.462, z + 2.566), 0.017, brass, 5);
          rod(v(x, 2.462, z + 2.326), v(x, 2.462, z + 2.594), 0.203, lamp, 9, 0.118);
        }
        for (let j = 0; j < 25; j++) B(4.6 + j * 0.127, 5.771, z, 4.653 + j * 0.127, 5.927, u - 0.184, oak);
        B(0.661, 5.84, z + 0.513, 3.91, 6.021, z + 2.782, mullion);
      } else if (k === 1 && !north) {
        // South bay above ramp. Piers, partial shades and a bench.
        for (let j = 0; j < 3; j++)
          B(
            (j * w) / 4 + 0.02,
            0.038,
            u - 1.18 - (j === 1 ? 1.042 : 0.3),
            ((j + 1) * w) / 4 - 0.021,
            0.105,
            u - 0.221,
            porcelain,
          );
        for (const x of [1.177, w - 1.176]) {
          B(x - 0.22, 3, z, x + 0.22, 3.512, u - 0.177, stone);
          B(x - 0.52, 1.439, z, x + 0.52, 2.128, z + 0.743, bronze);
          for (let i = 0; i < 6; i++)
            rod(
              v(x, 1.7, z + 0.74),
              v(x + 0.358 * Math.cos(i), 1.77 + 0.31 * Math.sin(i), z + 1.31 + 0.17 * (i % 3)),
              0.1,
              new M(0x597157, 0.29),
              6,
              0.042,
            );
        }
        B(2.48, 3.158, z, w - 2.48, 3.8, z + 0.55, oak);
        B(2.5, 3.67, z + 0.54, w - 2.5, 3.83, z + 1.12, lead);
        B(1.25, 2.813, u - 0.256, w - 1.25, 2.926, u - 0.178, lamp);
      } else {
        const count = north ? k + 1 : a < 20 ? 2 : a < 30 ? 4 : 3;
        const offset = north ? 2 + k * 0.625 : a < 20 ? 3.94 : a < 30 ? 2.311 : 4.4;
        for (let j = 0; j < count; j++) {
          const q = ((j + 0.5) * w) / count;
          B(q - 0.037, 0.713, u - 0.257, q + 0.037, 4.268, u - 0.179, lamp);
          if (j % 2 === 0 && k > 1)
            B(
              (j * w) / count + 0.068,
              0.134,
              u - 0.582 - (j + k) * 0.19,
              ((j + 1) * w) / count - 0.041,
              0.177,
              u - 0.211,
              pewter,
            );
          B(q - 0.685, offset, z + 0.74, q + 0.685, offset + 0.668, z + 0.816, north ? oak : chalk);
          for (const dx of [-0.513, 0.513])
            B(q + dx - 0.032, offset + 0.035, z, q + dx + 0.032, offset + 0.611, z + 0.746, iron);
          B(q - 0.31, offset + 0.757, z, q + 0.31, offset + 1.01, z + 0.96, north ? bronze : ink);
          if (k === 2 && j % 2 === 0) {
            B(q - 0.041, offset + 0.439, z + 0.815, q + 0.041, offset + 0.482, z + 1.072, ink);
            B(q - 0.297, offset + 0.421, z + 1.027, q + 0.297, offset + 0.499, z + 1.373, lead);
          }
        }
        if (!north && a > 30)
          for (const x of [2.11, 4.04, 5.97]) B(x, 1.337, z, x + 0.081, 5.992, u - 0.183, porcelain);
      }
    }
  });
}
function base(w, d, b) {
  B(0, 0, -2, w, d, b - 0.62, stone);
  const baseRoof = 12.76;
  for (const [l, r, i] of [
    [0, 11.68, 0],
    [12.89, 21.33, 1],
    [22.71, 31.04, 2],
    [32.38, w, 3],
  ]) {
    const h = [b + 4.83, b + 3.06, b + 2.89, b + 2.81][i];
    lantern(l, r, h, i === 0);
  }
  for (const [l, r] of [
    [11.68, 12.89],
    [21.33, 22.71],
    [31.04, 32.38],
  ]) {
    B(l, 0.31, -1, r, 7, baseRoof, lead);
    for (let i = 0; i < 6; i++) B(l, 0.268, i * 2.13, r, 0.36, i * 2.13 + 2.107, porcelain);
  }
  for (const [l, r, key, offset, height, n, e] of [
    [0, 11.68, 'MINERAL', 2.82, 4.51, 6, 1],
    [12.89, 21.33, 'SHOPPERS DRUG MART', 0.71, 2.74, 5, 0],
    [22.71, 31.04, 'OWL HEARING', 0.67, 2.57, 5, 4],
  ]) {
    const x = (l + r) / 2,
      z = b + height;
    const lifted = key === 'MINERAL' ? 0.951 : 0;
    place(v(l, offset, b + lifted), X, () =>
      frame(
        r - l,
        height - lifted,
        1027,
        key,
        key === 'MINERAL' ? 'diner' : key === 'OWL HEARING' ? 'care' : 'market',
        ink,
        n,
        e,
        '',
      ),
    );
    emitter(v(x, offset + 1.21, z - 0.98), 6, 38, key === 'MINERAL' ? 0xffc98a : 0xeffcff, 2);
    B(l, -0.608, z, r, offset + 0.04, z + 0.318, caulk);
    if (key === 'MINERAL') {
      for (let j = 0; j < 36; j++)
        B(0.05 + j * 0.323, -0.59, z - 0.045, 0.343 + j * 0.323, offset, z, bronze);
      for (let j = 0; j < 7; j++) B(0.86 + j * 1.6, 0.536, z - 0.064, 1.02 + j * 1.6, 0.702, z - 0.033, lamp);
      B(0.58, 1.734, b - 0.19, 11.09, 7.844, b + 1.142, stone);
      for (let j = 0; j < 4; j++) {
        const y = 0.303 + j * 0.362,
          h = b + 0.75 + j * 0.131;
        B(0.62, y, b - 0.31, 4.18, y + 0.375, h, stone);
        B(0.62, y - 0.015, h - 0.034, 4.18, y + 0.075, h + 0.012, pewter);
      }
      B(4.18, 0.212, b - 0.441, 11.12, 1.753, b + 1.14, stone);
      B(4.151, 0.16, b + 1.126, 11.12, 0.511, b + 1.184, cream);
      for (let j = 0; j < 6; j++)
        B(4.22 + j * 1.101, 0.191, b + 0.397, 5.302 + j * 1.101, 0.229, b + 1.112, porcelain);
      for (const x of [0.83, 4.091]) {
        rod(v(x, 0.36, b + 1.648), v(x, 1.746, b + 2.039), 0.031, iron, 7);
        for (const y of [0.381, 1.711])
          rod(v(x, y, b + 0.682), v(x, y, b + 1.648 + (y - 0.36) * 0.283), 0.024, zinc, 6);
      }
      B(0, 0.02, -1, 0.67, 2.87, z, lead);
      B(10.88, 0.14, -1, 11.68, 2.87, z, lead);
      label('MINERAL', 6.3, 2.699, z - 0.55, 2.953, 0.269, brass, 0.098);
      label('1027', 0.32, -0.001, b + 2.26, 0.571, 0.175, glowing);
    } else {
      label(key, x, -0.645, z + 0.058, r - l - 0.66, 0.2065, key === 'OWL HEARING' ? glowing : redLight);
      for (const a of [l, r - 0.177]) B(a, -0.16, b - 0.94, a + 0.177, 0.789, z, iron);
    }
  }
  // The ramp is visible as far as the first shutter.
  const z = b + 2.488;
  B(32.38, -0.58, z, w, 8, z + 0.318, ink);
  B(32.38, 0.31, -1, 32.64, 8, z, lead);
  B(w - 0.31, 0.03, -1, w, 8, z, concreteWall);
  // Only model the entry apron before the closed shutter. A buried
  // ramp here would intersect the existing continuous Yonge subgrade.
  grille(32.64, w - 0.31, 7.66, b + 0.08, z, iron);
  for (const x of [32.64, w - 0.66]) {
    const pt = (dx, t, h) => v(x + dx, t, b + 0.193 - 0.011 * (t - 0.666) + h);
    quad(pt(0, 0.666, 0), pt(0.346, 0.666, 0), pt(0.346, 0.666, 0.157), pt(0, 0.666, 0.157), stone);
    quad(pt(0, 0.666, 0.157), pt(0.346, 0.666, 0.157), pt(0.346, 7.68, 0.157), pt(0, 7.68, 0.157), stone);
    for (const dx of [0, 0.346])
      quad(pt(dx, 0.666, 0), pt(dx, 7.68, 0), pt(dx, 7.68, 0.157), pt(dx, 0.666, 0.157), stone);
  }
  for (let j = 0; j < 13; j++) {
    const u = 33.116 + 0.548 * j;
    B(u, 6.356, b + 0.133, u + 0.531, 6.548, b + 0.145, iron);
    for (let k = 0; k < 6; k++)
      B(u + 0.081 * k + 0.027, 6.363, b + 0.145, u + 0.081 * k + 0.052, 6.544, b + 0.15, zinc);
  }
  for (let j = 0; j < 4; j++) {
    B(33.4, 1.31 * j + 0.47, z - 0.05, w - 0.84, 1.31 * j + 0.521, z, lamp);
  }
}
const concreteWall = new M(0x777579, 0.0214);
export function roxborough(w, d, mid, north) {
  const b = rise(north - 21) - mid + 0.026;
  base(w, d, b);
  // Continuous stone floor follows the three retail thresholds.
  for (const [lo, hi] of [
    [0, 32.38],
    [32.38, w],
  ])
    for (let i = 0; i < 32; i++) {
      const x = lo + ((hi - lo) * i) / 32,
        r = lo + ((hi - lo) * (i + 1)) / 32;
      const z = (u) => rise(north - u) - mid + 0.187;
      quad(v(x, -0.025, z(x)), v(r, -0.025, z(r)), v(r, 0.666, b + 0.193), v(x, 0.666, b + 0.193), stone);
      if (!lo) B(x, 0.66, b - 0.63, r, 8, b + 0.19, stone);
      else
        quad(
          v(x, 0.666, b + 0.193),
          v(r, 0.666, b + 0.193),
          v(r, 7.717, b + 0.11544),
          v(x, 7.717, b + 0.11544),
          concreteWall,
        );
    }
  perimeter(rect(0, 0, w, d), (s, i) => {
    if (!i) return;
    const n = Math.round(s / 5.72);
    for (let k = 0; k < n; k++) {
      const a = (k * s) / n,
        r = ((k + 1) * s) / n;
      B(a, 0.002, -1, r, 0.34, 3.36, lead);
      if (i === 2 && k % 2) grille(a + 0.48, r - 0.48, -0.17, 0.368, 3.019, iron);
      if (i === 3 && k === n - 1) B(a, 0.014, 12.61, r, 0.37, 16.67, lead);
      for (let l = 0; l < 2; l++) {
        const z = 3.36 + 4.7 * l;
        pane(a, r, z, z + 4.42, 4, iron, 0, k, 2, 0);
        B(a, -0.035, z + 4.42, r, 0.37, z + 4.71, porcelain);
      }
    }
  });
  B(0, 0, 12.55, w, d, 12.76, iron);
  // Three stepped residential terraces, recessed loggias on the top level.
  for (let j = 0; j < 3; j++) {
    const z = 12.76 + j * 3.47,
      q = j === 0 ? 1.93 : 4.12,
      a = j === 0 ? 11.68 : 3.44,
      r = w - 2.81 - j * 0.79;
    const left = j === 0 ? 11.68 : 3.44;
    B(a + 1.5, q + 3, z, r - 1.5, d - 3, z + 3.47, lead);
    if (!j) B(0, 7.27, z, 11.7, d - 1.44, z + 3.47, lead);
    const outline = rect(left, q, r, d - 1.44);
    perimeter(outline, (s, i) => {
      const n = Math.ceil(s / 5.67);
      for (let k = 0; k < n; k++) {
        const l = (k * s) / n,
          h = ((k + 1) * s) / n;
        const recess = !i && j === 2 && (k === 1 || k === n - 2);
        const y = recess ? 1.113 : 0;
        B(l, -0.06, z, h, 1.31, z + 0.152, iron);
        pane(l + 0.033, h - 0.033, z + 0.152, z + 3.107, 3, ink, y, k + 2 * j, 1.235, 0);
        B(l, -0.07, z + 0.155, l + 0.077, 1.24, z + 3.19, caulk);
        if (!i && j !== 2 && (j ? k === 1 || k === n - 2 : k === 2)) {
          B(l + 0.31, -0.71, z + 0.03, l + 1.3, -0.33, z + 0.517, bronze);
          for (let t = 0; t < 4; t++)
            rod(
              v(l + 0.471 + t * 0.194, -0.51, z + 0.506),
              v(l + 0.501 + t * 0.194, -0.5, z + 0.916 + t * 0.076),
              0.164,
              new M(0x526d46, 0.023),
              7,
              0.101,
            );
        }
      }
      B(0, -0.39, z + 3.12, s, 0.28, z + 3.47, porcelain);
      B(0, -0.418, z + 3.433, s, 0.311, z + 3.49, ink);
    });
    B(a - 0.26, q - 0.36, z + 3.11, r + 0.28, d - 1.21, z + 3.47, porcelain);
    if (j === 1) B(a, 2.16, z - 0.18, r, 4.11, z, stone);
    if (j === 2) B(a, q - 0.32, z - 0.17, r, q, z, stone);
    rail(a, r, q - (j === 2 ? 0.28 : 1.753), z, 1.072, zinc, true);
    if (j === 2) B(a, q - 1.04, z + 3.41, r, q - 0.34, z + 3.57, iron);
  }
  B(2.49, 2.76, 16.48, 12.63, 9.87, 16.69, lead);
  rail(2.58, 11.92, 2.91, 16.69, 1.068, zinc, true);
  plant(11, 15, 23.17, 10, 5.3, 2.31, lead);
  plant(23, 19, 23.17, 5.1, 7, 1.84);
  for (let k = 0; k < 4; k++) B(7.2, 10.42 + k * 0.45, 23.17, 30.18, 10.72 + k * 0.45, 23.34, zinc);
}
