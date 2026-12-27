import {
  B,
  M,
  X,
  v,
  place,
  group,
  rod,
  panel,
  quad,
  lights,
  room,
  perimeter,
  plate,
  grille,
  label,
  oak,
  ash,
  brass,
  iron,
  stone,
  lead,
  cream,
  slate,
  chalk,
  ink,
  lamp,
  bronze,
  clay,
  glazing,
  zinc,
  teal,
  linen,
  red,
  pewter,
  emitter,
  terrace,
  plant,
} from '../axis-north/fabric.js';
import { vitrine, glowing } from '../bloor-mink/fittings.js';
import { library as plan } from './plan.js';
import { rise } from '../../../../simulation/campus/yonge-profile.js';
const brick = new M(0xad583f, 0.0215),
  chamfer = new M(0x9a4936, 0.0215),
  veil = new M(0x295746, -8),
  canada = new M(0xe8e4d8, 0.41);
function bay(w, n) {
  const u = w / n;
  for (let i = 0; i < n; i++) {
    const x = u * (i + 0.5);
    B(x - 0.199, -0.038, 3.69, x + 0.199, 0.16, 13.05, brick);
    B(x - 0.243, -0.12, 5.33, x + 0.243, 0.16, 10.23, chamfer);
    lights(i * u + 0.214, (i + 1) * u - 0.214, 5.54, 9.82, 1, bronze, 0.023, 2.36);
    B(x - 0.249, -0.217, 5.37, x + 0.249, 0.137, 5.52, bronze);
    B(x - 0.251, -0.193, 9.83, x + 0.251, 0.113, 10.04, chamfer);
  }
}
function ranges(w, start, end, n, m = brick) {
  B(0, 0, 3.81, w, 0.39, 5.49, m);
  B(0, 0, 5.49, start, 0.39, 10.02, m);
  B(end, 0, 5.49, w, 0.39, 10.02, m);
  const dx = (end - start) / n;
  for (let i = 0; i < n; i++) {
    const a = start + i * dx;
    B(a, 0, 5.49, a + dx - 0.93, 0.41, 10.02, m);
    lights(a + dx - 0.93, a + dx, 5.49, 10.02, 1, bronze, 0.063, 1.9);
    B(a + dx - 1.07, -0.127, 5.32, a + dx + 0.13, 0.037, 5.51, bronze);
    for (const x of [a + dx - 0.967, a + dx + 0.038]) B(x - 0.051, -0.067, 5.44, x + 0.051, 0.31, 10.14, clay);
  }
  B(0, 0, 10.02, w, 0.45, 11.82, m);
  for (const z of [4.19, 10.52, 11.73]) B(-0.03, -0.079, z, w + 0.03, 0.32, z + 0.083, chamfer);
  for (const x of [2.4, w - 2.4]) rod(v(x, 0, 9.31), v(x, -0.257, 9.31), 0.162, glowing, 10);
}
function screens() {
  group('参考图书馆施工架 · Asquith and Yonge, March 2026');
  for (const [y, t, x, green] of [
    [720.06, 740.92, 1562.18, false],
    [778.7, 804.3, 1562.58, false],
    [804.3, 836.3, 1562.61, true],
  ]) {
    const n = Math.ceil((t - y) / 2.39),
      step = (t - y) / n,
      ply = new M(0xc2a57c, 0.0218);
    for (let j = 0; j <= n; j++) {
      const a = y + j * step,
        b = a + step,
        z = rise(a);
      for (const d of [x, x + 2.22]) {
        B(d - 0.168, a - 0.179, z + 0.19, d + 0.167, a + 0.178, z + 0.268, iron);
        rod(v(d, a, z + 0.195), v(d, a, z + 4.78), 0.042, zinc, 7);
        for (const u of [0.47, 1.02, 2.73, 3.21]) rod(v(d, a, z + u), v(d, a, z + u + 0.083), 0.078, pewter, 6);
        if (j < n) {
          for (const u of [0.619, 1.128, 2.89, 3.51, 4.34]) rod(v(d, a, z + u), v(d, b, rise(b) + u), 0.032, zinc, 6);
          if (!(j % 4)) rod(v(d, a, z + 0.26), v(d, b, rise(b) + 2.83), 0.033, iron, 6);
        }
      }
      if (j < n) {
        B(x - 0.061, a, z + 2.969, x + 2.29, b, z + 3.03, ply);
        for (let k = 0; k < 5; k++)
          B(x - 0.1, a + 0.14 + k * 0.421, z + 2.87, x + 2.34, a + 0.197 + k * 0.421, z + 2.969, lead);
        if (green || a < 741) {
          const mat = green ? veil : a < 723 ? ink : ply,
            dx = x + 2.26;
          quad(v(dx, b, rise(b) + 0.19), v(dx, a, z + 0.19), v(dx, a, z + 3.03), v(dx, b, rise(b) + 3.03), mat);
          if (a < 740) {
            for (const u of [a, b - 0.09]) B(dx - 0.071, u, z + 0.19, dx + 0.11, u + 0.081, z + 3.03, oak);
            if (j === 1 || j === 8)
              place(v(dx - 0.022, b - 0.31, z), v(0, -1), () => {
                for (let k = 0; k < 3; k++) {
                  const h = 0.56 + k * 0.62;
                  B(0, -0.026, h, 1.01, 0.015, h + 0.59, chalk);
                  if (j === 1) {
                    label('NO JETS', 0.51, -0.042, h + 0.25, 0.94, 0.185, teal);
                    label('T.O.', 0.51, -0.042, h + 0.058, 0.52, 0.164, ink);
                  } else {
                    for (let r = 0; r < 8; r++)
                      B(
                        0.08,
                        -0.038,
                        h + 0.06 + 0.053 * r,
                        0.91 - (r % 3) * 0.115,
                        -0.028,
                        h + 0.077 + 0.053 * r,
                        lead,
                      );
                  }
                }
              });
          }
          if (green)
            for (let k = 0; k < 14; k++)
              rod(
                v(dx - 0.008, a, z + 0.412 + 0.175 * k),
                v(dx - 0.008, b, rise(b) + 0.412 + 0.175 * k),
                0.007,
                teal,
                3,
              );
        }
      }
      rod(v(x, a, z + 2.8), v(x + 2.22, a, z + 2.8), 0.052, zinc, 6);
      for (const u of [0.41, 1.19]) rod(v(x + u, a, z + 3.46), v(x + u + 0.38, a, z + 2.86), 0.036, zinc, 5);
      if (j % 3 === 0)
        for (let k = 0; k < 12; k++)
          rod(v(x, a, z + 0.79 + 0.099 * k), v(x, a, z + 0.89 + 0.099 * k), 0.049, k % 2 ? ink : brass, 7);
    }
  }
}
function glassWall(w, n, z, h, depth, m) {
  const d = w / n;
  panel(0.02, w - 0.02, depth, z, h, slate);
  panel(0, w, 0.18, z, h, glazing(-7));
  for (let i = 0; i <= n; i++) {
    const x = d * i;
    B(x - 0.047, -0.074, z, x + 0.047, 0.35, h, m);
    B(x - 0.025, -0.087, z + 0.24, x + 0.026, -0.051, h - 0.24, chalk);
    if (i < n) {
      B(x + 0.17, 1.09, h - 0.16, x + d - 0.17, 1.25, h - 0.1, lamp);
      if (i % 3 === 0) B(x - 0.21, depth - 0.79, z + 0.18, x + d + 0.15, depth - 0.23, z + 0.99, oak);
    }
  }
  B(-0.058, -0.084, z, w + 0.058, 0.31, z + 0.114, m);
  B(-0.058, -0.078, h - 0.143, w + 0.058, 0.4, h, m);
}
function corner() {
  // Clear south-west reading loft retained above the open entrance.
  const cube = [
    [1565.34, 758.68],
    [1577.27, 758.85],
    [1577.27, 770.09],
    [1565.34, 770.09],
  ];
  perimeter(cube, (w, i) => {
    if (i !== 0 && i !== 3) return;
    vitrine(0, w, 3.776, 6, i === 3 ? [0, 1] : [3, 4], zinc, 6.8, linen, 0.188, 0.324, 3);
    B(0, -0.173, 3.77, w, 0.64, 5.55, canada);
    for (let j = 0; j <= 4; j++) {
      const a = (w * j) / 4;
      B(a - 0.119, -0.246, 3.73, a + 0.119, 0.48, 15.52, pewter);
      B(a - 0.053, -0.291, 3.74, a + 0.053, -0.021, 15.53, chalk);
      if (j === 4) break;
      for (let f = 0; f < 3; f++) {
        const z = 5.53 + f * 3.24;
        glassWallAt(a + 0.1, w / 4 - 0.2, z, z + 3.23);
        B(a + 0.29, 1.52, z + 0.61, a + w / 4 - 0.24, 2.39, z + 0.747, oak);
        for (const x of [a + 0.32, a + 1.47]) B(x, 1.77, z + 0.047, x + 0.08, 2.25, z + 0.611, zinc);
        for (const x of [a + 0.5, a + 1.67]) B(x, 1.17, z + 0.19, x + 0.41, 1.54, z + 0.51, f === 1 ? teal : red);
      }
    }
    B(-0.3, -0.31, 15.39, w + 0.3, 0.44, 15.68, canada);
    if (i === 3) {
      label('TORONTO REFERENCE LIBRARY', w / 2, -0.337, 4.27, w - 0.51, 0.388, ink);
      emitter(v(w * 0.53, 0.35, 3.24), 7.56, 69, 0xffebd9, 2);
    }
  });
  plate(cube, 15.59, ash);
}
function glassWallAt(x, w, z, h) {
  place(v(x, 0.09), X, () => glassWall(w, 1, z, h, 5.88, canada));
}
function rangeBlock(ring, z, h, n) {
  perimeter(ring, (w, i) => {
    if (i === 0) {
      glassWall(w, n, z, h, 6.4, iron);
      for (let j = 0; j < n; j += 2) {
        const x = (j * w) / n;
        rod(v(x, -0.14, z + 0.17), v(x + w / n, -0.14, z + 0.73), 0.024, iron, 5);
        rod(v(x + w / n, -0.14, z + 0.73), v(x + (2 * w) / n, -0.14, z + 0.17), 0.024, iron, 5);
      }
    } else {
      B(0, 0.009, z, w, 0.39, h, brick);
      B(-0.07, -0.023, h - 0.47, w + 0.07, 0.13, h - 0.39, chamfer);
    }
  });
  terrace(ring, h, ash);
}
export function library() {
  group('多伦多参考图书馆 · Toronto Reference Library, 789 Yonge');
  perimeter(plan, (w, i) => {
    if (i === 8 || i === 9) return;
    if (i === 7) {
      room(0, 19.31, 3.87, '', 'market', lead, null, 9, 2);
      room(19.32, 42.21, 3.87, '', 'desk', stone, null, 11, 5);
      room(42.22, 58.08, 3.87, "BALZAC'S", 'coffee', bronze, ink, 7, 4, cream);
      vitrine(58.09, w, 3.82, 5, [0, 1], zinc, 6.3, linen);
      for (let a = 1.31; a < w; a += 6.34) rod(v(a, -1.22, 0.08), v(a, -1.22, 3.93), 0.343, linen, 14);
      B(0, -2.06, 3.8, w, 0.76, 4.19, pewter);
      B(0.08, -2.09, 4.15, w - 0.07, 0.69, 4.36, cream);
      for (let j = 0.43; j < w; j += 1.56) B(j, -1.67, 3.736, j + 0.124, -1.54, 3.811, lamp);
      label('789 YONGE STREET', w - 9.8, -2.149, 3.95, 5.4, 0.224, ink);
      ranges(w, 8.24, w - 6.47, 23);
    } else if (i === 0) {
      place(v(11.92, 0), X, () => {
        const r = w - 11.92;
        vitrine(0, r, 3.81, Math.round(r / 2.3), [13, 14], iron, 4.62, lead);
        ranges(r, 3.17, 30.86, 11);
        for (let x = 1.94; x < r; x += 7.42) rod(v(x, -1.37, -0.19), v(x, -1.37, 3.82), 0.351, linen, 14);
      });
    } else {
      B(0, 0, -0.22, w, 0.44, 11.82, brick);
      if (w > 20) for (let l = 2; l < w - 4; l += 6.13) grille(l, l + 2.22, -0.27, 1.21, 3.43, iron);
    }
  });
  plate(plan, 11.82, lead);
  for (const [a, b, z, h, n] of [
    [1569.4, 790.1, 11.82, 16.97, 14],
    [1573.87, 795.94, 16.97, 22.61, 16],
    [1573.98, 802.63, 22.61, 27.33, 18],
    [1578.69, 807.42, 27.33, 31.14, 20],
  ]) {
    rangeBlock(
      [
        [a, b],
        [a + b - 767.11, 767.11],
        [1640, 767.11],
        [1640, 799.15],
        [1601.96, 835.91],
        [a, 835.85],
      ],
      z,
      h,
      n,
    );
  }
  const top = [
    [1578.73, 808.23],
    [1619.42, 767.61],
    [1640.15, 767.61],
    [1640.15, 790.23],
    [1596.71, 833.17],
    [1578.73, 833.17],
  ];
  perimeter(top, (w, i) => {
    B(0, 0, 31.06, w, 0.34, 36.49, linen);
    if (i % 3 === 0) grille(4.03, w - 4.36, -0.284, 32.31, 36.32, bronze);
  });
  terrace(top, 36.5, pewter);
  plant(1604.64, 790.6, 36.54, 9, 6.16, 1.44);
  corner();
  screens();
}
