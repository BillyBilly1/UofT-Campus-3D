import {
  B,
  M,
  X,
  Y,
  v,
  place,
  group,
  rod,
  panel,
  quad,
  tri,
  lights,
  opening,
  arch,
  rail,
  rect,
  perimeter,
  plate,
  label,
  ash,
  brass,
  iron,
  stone,
  lead,
  cream,
  chalk,
  lamp,
  bronze,
  zinc,
  concrete,
  fern,
  red,
  emitter,
  pair,
} from '../axis-north/fabric.js';
import { vitrine, glowing, black } from '../bloor-mink/fittings.js';
import { station, abut } from './plan.js';
import { rise } from '../../../../simulation/campus/yonge-profile.js';
const sand = new M(0xc3ad8e, 0.0212),
  shell = new M(0xcdc2ac, 0.0216),
  joint = new M(0x887964, 0.0212);
const oxide = new M(0x48746d, 0.396),
  rim = new M(0x74958a, 0.387),
  marble = new M(0xccbaa1, 0.0216);
const out = (x, z, r, a, y) => v(x + r * Math.sin(a), y, z + r * Math.cos(a));
function circle(x, z, r, y, diam, m, n = 24) {
  for (let j = 0; j < n; j++)
    rod(out(x, z, r, (j * Math.PI * 2) / n, y), out(x, z, r, ((j + 1) * Math.PI * 2) / n, y), diam, m, 5);
}
function clock(x) {
  const z = 33.22;
  rod(v(x, 0.04, z), v(x, -0.061, z), 1.32, joint, 48);
  rod(v(x, -0.061, z), v(x, -0.087, z), 1.2, glowing, 48);
  circle(x, z, 1.214, -0.133, 0.063, iron, 48);
  circle(x, z, 0.823, -0.136, 0.027, bronze, 36);
  for (let i = 0; i < 60; i++) {
    const a = (i * Math.PI) / 30;
    rod(out(x, z, i % 5 ? 1.106 : 0.862, a, -0.146), out(x, z, 1.17, a, -0.146), i % 5 ? 0.012 : 0.031, black, 4);
    if (!(i % 5))
      for (const d of pair)
        rod(out(x, z, 0.89, a + d * 0.079, -0.138), out(x, z, 1.13, a + d * 0.079, -0.138), 0.017, bronze, 5);
  }
  for (const k of [-0.97, 1.047])
    rod(out(x, z, -0.19, k, -0.19), out(x, z, k < 0 ? 0.708 : 1.06, k, -0.19), k < 0 ? 0.061 : 0.045, iron, 7, 0.026);
  rod(v(x, -0.14, z), v(x, -0.26, z), 0.106, brass, 10);
}
function tower() {
  const x = 1575.59,
    y = 1862.66;
  // Shaft, column loggia, clock box and copper cap are structurally separate.
  for (const [r, z, h, m] of [
    [3.76, -0.43, 1.7, joint],
    [3.67, 1.7, 20.96, shell],
    [3.34, 20.96, 22.08, cream],
    [2.68, 22.08, 27.34, joint],
    [3.26, 27.34, 28.58, sand],
    [2.71, 28.58, 30.13, shell],
    [2.53, 30.13, 35.87, cream],
    [2.81, 35.87, 36.33, oxide],
  ]) {
    B(x - r, y - r, z, x + r, y + r, h, m);
  }
  for (const [r, z, d, m] of [
    [3.84, 1.65, 0.23, sand],
    [3.84, 20.83, 0.32, cream],
    [3.76, 21.31, 0.17, joint],
    [3.59, 21.74, 0.33, cream],
    [3.66, 27.29, 0.18, joint],
    [3.92, 27.46, 0.27, cream],
    [3.87, 27.95, 0.19, rim],
    [3.94, 28.42, 0.21, oxide],
    [2.85, 29.87, 0.32, sand],
    [2.77, 35.64, 0.17, cream],
  ]) {
    B(x - r, y - r, z, x + r, y + r, z + d, m);
  }
  for (const dir of [X, Y, X.scale(-1), Y.scale(-1)])
    place(v(x, y), dir, () => {
      for (const d of pair) {
        B(2.97 * d - 0.412, -3.825, 1.81, 2.97 * d + 0.412, -3.629, 20.95, marble);
        for (let z = 2.37; z < 20.64; z += 0.704) panel(2.97 * d - 0.42, 2.97 * d + 0.42, -3.829, z, z + 0.012, joint);
        B(d * 1.67 - 0.066, -3.695, 1.83, d * 1.67 + 0.066, -3.63, 20.86, sand);
        B(d * 2.08 - 0.21, -2.661, 30.16, d * 2.08 + 0.21, -2.42, 35.75, shell);
      }
      for (const z of [5.27, 10.36, 15.45]) {
        panel(-0.173, 0.173, -3.702, z, z + 1.23, black);
        for (const d of pair) B(d * 0.21 - 0.052, -3.769, z - 0.07, d * 0.21 + 0.052, -3.66, z + 1.29, sand);
        B(-0.31, -3.822, z - 0.064, 0.31, -3.631, z + 0.023, cream);
      }
      for (const u of [-2.97, -0.99, 0.99, 2.97]) {
        B(u - 0.45, -3.43, 22.06, u + 0.45, -2.72, 27.29, shell);
        for (const z of [22.11, 26.82, 27.06]) B(u - 0.55, -3.58, z, u + 0.55, -2.66, z + 0.19, cream);
        for (const a of [-0.22, 0, 0.22]) rod(v(u + a, -3.45, 22.38), v(u + a, -3.45, 26.81), 0.039, sand, 7);
      }
      for (let u = -3.55; u < 3.6; u += 0.45) B(u - 0.086, -3.81, 27.759, u + 0.086, -3.21, 28.022, joint);
      for (const d of pair) B(d * 2.92 - 0.37, -3.4, 28.5, d * 2.92 + 0.37, -2.61, 29.4, sand);
      rail(-2.56, 2.56, -3.09, 28.61, 0.84, oxide);
      place(v(0, -2.54), X, () => clock(0));
      const cap = v(0, 0, 42.28);
      tri(v(-2.78, -2.78, 36.25), v(2.78, -2.78, 36.25), cap, oxide);
      for (let j = 0; j < 9; j++) rod(v(-2.78 + j * 0.695, -2.79, 36.25), cap, 0.036, rim, 6);
    });
  rod(v(x, y, 41.87), v(x, y, 43.18), 0.099, brass, 9, 0.031);
  rod(v(x, y, 42.45), v(x, y, 42.78), 0.188, rim, 10);
}
function garland(x, z) {
  circle(x, z, 0.64, -0.434, 0.09, sand);
  circle(x, z, 0.51, -0.44, 0.045, cream);
  for (let j = 0; j < 18; j++) {
    const a = (j * Math.PI) / 9;
    rod(out(x, z, 0.62, a, -0.456), out(x, z, 0.8, a + 0.14, -0.492), 0.081, marble, 6, 0.016);
  }
  for (const d of pair) rod(v(x, -0.461, z + 0.64), v(x + d * 0.56, -0.45, z + 1.02), 0.066, marble, 5, 0.128);
}
const amber = new M(0x8b5122, 0.343),
  burgundy = new M(0x4d2127, 0.346),
  bottleGreen = new M(0x193f2d, 0.384);
function wineRack(x, y, w, shelves, seed) {
  B(x, y - 0.13, 0.18, x + w, y + 0.37, 0.48, bronze);
  B(x, y + 0.31, 0.46, x + w, y + 0.39, 0.49 + shelves * 0.42, iron);
  for (const a of [x, x + w]) B(a - 0.039, y - 0.084, 0.48, a + 0.041, y + 0.36, 0.53 + shelves * 0.42, bronze);
  for (let j = 0; j < shelves; j++) {
    const z = 0.51 + j * 0.42;
    B(x, y - 0.13, z - 0.056, x + w, y + 0.32, z, bronze);
    B(x, y - 0.143, z - 0.058, x + w, y - 0.106, z - 0.024, brass);
    for (let k = 0; k < Math.floor(w / 0.158); k++) {
      const xx = x + 0.092 + k * 0.158,
        h = 0.21 + 0.016 * ((k + seed + j) % 3),
        a = Math.floor(k / 3) + j + seed;
      const m = [amber, bottleGreen, burgundy, fern, amber][a % 5];
      rod(v(xx, y + 0.035, z), v(xx, y + 0.035, z + h), 0.054, m, 6);
      rod(v(xx, y + 0.035, z + h), v(xx, y + 0.035, z + h + 0.038), 0.054, m, 6, 0.024);
      rod(v(xx, y + 0.035, z + h + 0.038), v(xx, y + 0.035, z + h + 0.124), 0.023, m, 5);
      rod(v(xx, y + 0.035, z + h + 0.105), v(xx, y + 0.035, z + h + 0.151), 0.025, a % 2 ? brass : red, 5);
      panel(xx - 0.046, xx + 0.046, y - 0.023, z + 0.052, z + 0.14, a % 3 ? cream : joint);
      if (k % 3 === 1) B(xx - 0.072, y - 0.163, z - 0.117, xx + 0.075, y - 0.143, z - 0.019, chalk);
    }
  }
}
function liquor() {
  group('北多伦多车站 · LCBO Summerhill and clock tower');
  place(v(0, 0, rise(1842)), X, () => {
    tower();
    const ring = station.slice();
    perimeter(ring, (w, i) => {
      if (i === 2) return;
      if (w < 3) {
        B(0, 0, -1.24, w, 0.18, 7.47, shell);
        return;
      }
      const bays = Math.max(1, Math.round(w / 3.71));
      for (let j = 0; j < bays; j++) {
        const a = (j * w) / bays,
          b = a + w / bays;
        B(a, 0, -1.07, b, 0.73, 0.94, joint);
        B(a, 0, 0.94, a + 0.44, 0.87, 4.34, marble);
        B(b - 0.44, 0, 0.94, b, 0.87, 4.34, marble);
        lights(a + 0.44, b - 0.44, 0.94, 4.34, 3, bronze);
      }
      B(0, -0.029, 4.34, w, 0.85, 7.37, shell);
      for (const z of [4.48, 5.61, 6.55, 7.3]) B(-0.06, -0.24, z, w + 0.06, 0.69, z + 0.16, cream);
      if (i === 10 || i === 3 || i === 4 || i === 0) {
        B(-0.11, -2.12, 4.17, w + 0.11, 0.23, 4.45, bronze);
        for (let u = 0.48; u < w; u += 2.42) rod(v(u, -2, 4.29), v(u, 0.063, 6.14), 0.032, lead, 7);
      }
    });
    plate(station, 7.37, ash);
    const hall = rect(1582.91, 1842.24, 1606.48, 1864.46);
    perimeter(hall, (w, i) => {
      if (i) {
        B(0, 0, 7.36, w, 0.43, 15.39, shell);
        for (let j = 0; j < 5; j++)
          B((j * (w - 0.67)) / 4, -0.164, 7.35, (j * (w - 0.67)) / 4 + 0.67, 0.12, 14.81, marble);
      } else {
        const dx = w / 3;
        for (let j = 0; j < 3; j++) {
          const a = j * dx,
            b = a + dx,
            x = a + dx * 0.5,
            r = 1.84;
          vitrine(a + 0.44, b - 0.44, 4.29, 4, j === 1 ? [1, 2] : -1, bronze, 6.47, marble);
          // Full-height returns close every reveal, including behind the
          // outer stone pilasters where single-sided planes used to leak.
          for (const u of [a + 0.44, b - 0.44]) B(u - 0.055, 0.18, 0.17, u + 0.055, 6.83, 4.31, sand);
          B(a + 0.32, 6.632, 0.12, b - 0.32, 6.84, 4.34, joint);
          B(a + 0.29, 0.09, 4.104, b - 0.29, 6.83, 4.264, cream);
          if (j === 1) {
            wineRack(a + 0.71, 3.63, 1.31, 4, 4);
            wineRack(b - 2.02, 3.63, 1.31, 4, 2);
          } else {
            wineRack(a + 0.75, 1.33, 2.59, 3, j);
            wineRack(b - 3.27, 1.88, 2.46, 3, j + 3);
            wineRack(a + 0.93, 4.92, 5.94, 5, j + 4);
          }
          for (const y of [1.22, 3.39, 5.57]) B(a + 1.02, y, 3.96, b - 1.02, y + 0.11, 4.131, lamp);
          emitter(v(x, 1.41, 3.42), 6.77, 65, 0xffdda2, 2);
          B(a, -0.073, 4.27, b, 0.8, 4.54, joint);
          B(a, -0.01, 4.54, x - r, 0.31, 14.24, shell);
          B(x + r, -0.01, 4.54, b, 0.31, 14.24, shell);
          opening(x, 0, 4.54, 11.37, r * 2, 14.24, shell, sand, true, 4, j);
          arch(x, -0.127, 9.53, r + 0.216, 0.095, 0.079, cream, 24);
          for (const k of pair)
            B(x + k * (r + 0.224) - 0.09, -0.176, 4.43, x + k * (r + 0.224) + 0.09, 0.1, 9.55, cream);
          B(x - 0.19, -0.248, 11.33, x + 0.19, 0.038, 11.93, cream);
          for (const z of [11.98, 12.41, 12.86]) panel(a, b, -0.038, z, z + 0.019, joint);
        }
        for (let j = 0; j <= 3; j++) {
          const x = 0.68 + (j * (w - 1.36)) / 3;
          B(x - 0.71, -0.37, 0.19, x + 0.71, 0.23, 12.37, marble);
          for (let z = 0.67; z < 12.32; z += 0.644) panel(x - 0.71, x + 0.71, -0.378, z, z + 0.018, joint);
          B(x - 0.88, -0.503, 0.07, x + 0.88, 0.39, 0.86, sand);
          for (const z of [4.18, 4.73, 11.98, 12.23]) B(x - 0.846, -0.48, z, x + 0.846, 0.13, z + 0.117, cream);
          garland(x, 10.53);
        }
        B(-6.1, -2.36, 3.95, w + 6.12, 0.09, 4.21, bronze);
        B(-6.21, -2.46, 4.19, w + 6.21, -2.22, 4.34, rim);
        for (let j = -2; j < 11; j++) {
          const x = (j * dx) / 3 + 0.11;
          B(x - 0.073, -2.31, 3.83, x + 0.073, 0.039, 4.14, iron);
          if (j % 3 === 0) rod(v(x, -2.27, 4.28), v(x, -0.24, 7.29), 0.031, bronze, 6);
          B(x - 0.119, -1.38, 3.794, x + 0.119, -1.12, 3.84, lamp);
        }
        for (const t of [-1, 1]) label('LCBO', w / 2, -2.477 + t * 0.032, 4.41, 4.18, 1.14, t > 0 ? bronze : glowing);
        emitter(v(w / 2, -1.1, 3.69), 8.7, 77, 0xffcb82, 2);
      }
      for (const [z, r, d, m] of [
        [12.67, 0.19, 0.19, sand],
        [13.22, 0.351, 0.24, cream],
        [13.66, 0.54, 0.19, joint],
        [13.84, 0.676, 0.224, shell],
        [14.03, 0.708, 0.099, rim],
        [15.25, 0.19, 0.145, cream],
      ])
        B(-r, -r, z, w + r, 0.16, z + d, m);
      for (let j = 0.12; j < w; j += 0.459) B(j - 0.081, -0.52, 13.41, j + 0.083, 0.094, 13.72, sand);
      for (let j = 0; j <= 3; j++) {
        const x = 0.74 + (j * (w - 1.48)) / 3;
        B(x - 0.91, -0.096, 14.18, x + 0.91, 0.49, 15.54, shell);
        B(x - 1, -0.211, 15.5, x + 1, 0.59, 15.67, cream);
      }
    });
    plate(hall, 15.39, lead);
    rod(v(1594.71, 1842.97, 15.35), v(1594.71, 1842.97, 21.98), 0.057, zinc, 9, 0.032);
    for (const [a, b, m] of [
      [0, 0.44, red],
      [0.44, 1.49, chalk],
      [1.49, 1.94, red],
    ])
      quad(
        v(1594.71 + a, 1842.97, 20.73),
        v(1594.71 + b, 1842.91, 20.61),
        v(1594.71 + b, 1842.91, 21.77),
        v(1594.71 + a, 1842.97, 21.89),
        m,
      );
    for (const x of [1575.74, 1584.16, 1592.58, 1601]) {
      rod(v(x, 1838.45, 0.19), v(x, 1838.45, 0.77), 0.48, shell, 12, 0.638);
      rod(v(x, 1838.45, 0.78), v(x, 1838.45, 1.02), 0.57, fern, 12, 0.44);
    }
  });
}
function crossing() {
  group('北多伦多铁路桥 · North Toronto Subdivision');
  const base = rise(1885),
    d = v(1, 0.282).unit();
  place(v(1549.06, 1884.92, base), d, () => {
    B(-112, -15.39, 5.08, 112, 16.61, 5.81, joint);
    B(-112, -14.96, 5.81, 112, 16.31, 6.04, lead);
    for (const t of [-2.29, 1.27]) {
      for (let x = -110; x < 110; x += 0.72) B(x, t - 1.25, 6.043, x + 0.236, t + 1.25, 6.19, bronze);
      for (const s of pair) {
        B(-111, t + 0.717 * s - 0.078, 6.19, 111, t + 0.717 * s + 0.078, 6.22, iron);
        B(-111, t + 0.717 * s - 0.031, 6.22, 111, t + 0.717 * s + 0.031, 6.35, lead);
        B(-111, t + 0.717 * s - 0.047, 6.35, 111, t + 0.717 * s + 0.047, 6.39, zinc);
      }
    }
    for (const t of [-15.36, 16.61]) {
      B(-110, t - 0.17, 4.8, 110, t + 0.174, 6.24, concrete);
      rail(-110, 110, t, 6.24, 1.08, iron);
      for (let x = -18.6; x < 19.1; x += 1.21) {
        B(x, t - 0.328, 4.71, x + 0.38, t + 0.374, 5.84, joint);
        B(x - 0.03, t - 0.352, 5.71, x + 0.43, t + 0.399, 6.03, stone);
      }
    }
    for (let y = -14.9; y < 16; y += 1.27) {
      B(-19, y, 4.67, 19, y + 0.16, 5.18, bronze);
      B(-19, y - 0.096, 4.62, 19, y + 0.261, 4.71, iron);
    }
    for (const x of [-8.78, 8.78])
      for (let j = -3; j <= 3; j++) {
        const q = x + j * 1.347;
        B(q - 0.16, j * 4.36 - 0.42, 4.47, q + 0.16, j * 4.36 + 0.42, 4.58, iron);
        B(q - 0.115, j * 4.36 - 0.37, 4.43, q + 0.115, j * 4.36 + 0.37, 4.47, lamp);
        if (!(j % 2)) emitter(v(q, j * 4.36, 4.31), 6.57, 39, 0xffda9f, 2);
      }
  });
  for (const [a, b] of [
    [1442, 1537.81],
    [1560.86, 1571.37],
    [1612.25, 1657],
  ]) {
    perimeter(abut(a, b), (w, i) =>
      place(v(0, 0, base), X, () => {
        B(0, 0, -1.11, w, 0.61, 5.47, concrete);
        const pitch = i % 2 ? 1.46 : 2.33;
        for (let j = 0; j < 11; j++)
          for (let x = -(j % 2) * pitch * 0.5; x < w; x += pitch) {
            const l = Math.max(0, x),
              r = Math.min(w, x + pitch);
            if (r - l > 0.05)
              B(
                l,
                -0.155,
                j * 0.471,
                r - 0.016,
                0.1,
                j * 0.471 + 0.456,
                (j + Math.round(x / pitch)) % 3 ? shell : stone,
              );
          }
        B(0, -0.27, 4.65, w, 0.47, 5.08, sand);
        for (let j = 0.13; j < w; j += 5.37) B(j, -0.25, -0.48, j + 0.61, 0.076, 4.78, joint);
      }),
    );
  }
  B(1571.39, 1884, base - 1, 1612.23, 1910.69, base + 5.77, concrete);
  B(1562.55, 1894.8, base - 0.52, 1571.41, 1910.65, base + 5.54, marble);
}
export function railway() {
  liquor();
  crossing();
}
