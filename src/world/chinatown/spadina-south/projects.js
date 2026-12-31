import { M, group } from '../../../engine/geometry/context.js';
import { workSites } from './plan.js';
import {
  B,
  panel,
  pole,
  rod,
  quad,
  section,
  v,
  Z,
  iron,
  cream,
  bronze,
  red,
  tin,
  cast,
  zinc,
  letters,
  daylight,
  slate,
} from './kit.js';
const orange = new M(0xe07632, 0.26),
  warning = new M(0xf6b83d, 0.22),
  blue = new M(0x206886, 0.213),
  navy = new M(0x223549, 0.22),
  crane = new M(0xd68a37, 0.292),
  rust = new M(0x8c5340, 0.33),
  sand = new M(0x97806a, 0.0213);
function hoarding(ring, mode) {
  for (let i = 0; i < ring.length; i++) {
    const a = v(...ring[i]),
      b = v(...ring[(i + 1) % ring.length]);
    // Construction parcels are clockwise on the map.
    section(b, a, (w) => {
      const n = Math.ceil(w / 2.4),
        step = w / n;
      const main = (i === 0 && mode === 'south') || (mode === 'north' && i === ring.length - 1);
      const high = mode === 'lot' ? 2.05 : main ? 3.38 : 2.72;
      for (let k = 0; k < n; k++) {
        const l = step * k,
          r = l + step;
        const colour =
          mode === 'north' || mode === 'south'
            ? [blue, blue, navy, navy, tin][Math.floor(k / 2) % 5]
            : mode === 'lot'
              ? zinc
              : slate;
        B(l, -0.032, 0.135, r, 0.094, high, colour);
        B(l - 0.031, -0.067, 0.143, l + 0.043, 0.124, high + 0.12, iron);
        B(l + 0.102, -0.112, 0.117, r - 0.093, 0.133, 0.39, cast);
        if (k % 4 === 0) B(l + 0.14, -0.116, 0.21, l + 0.314, -0.103, 0.342, orange);
        if (main) {
          if (k % 5 === 0) {
            panel(l + 0.113, r - 0.101, -0.052, 1.021, 2.217, cream);
            letters('Ontario Line', l + step / 2, -0.071, 1.79, step - 0.42, 0.273, navy, 0);
            letters('Chinatown Station', l + step / 2, -0.071, 1.413, step - 0.39, 0.117, blue);
          } else {
            // Coloured geometric panels stand in for unlicensed temporary murals.
            for (let j = 0; j < 3; j++) {
              const z = 0.57 + j * 0.236;
              quad(
                v(l, -0.049, z),
                v(r, -0.049, z + 0.458),
                v(r, -0.049, z + 0.59),
                v(l, -0.049, z + 0.134),
                [orange, cream, blue][j],
              );
            }
          }
          B(l, -0.42, high, r, 0.23, high + 0.097, slate);
          B(l + 0.28, -0.357, high - 0.077, r - 0.28, -0.241, high, daylight);
        } else if (k === 1 || k === n - 2) {
          panel(l + 0.31, r - 0.28, -0.061, 1.148, 1.967, cream);
          panel(l + 0.35, r - 0.32, -0.079, 1.619, 1.902, red);
          letters('DANGER', l + step / 2, -0.094, 1.761, Math.max(0.58, step - 0.83), 0.156, cream, 0);
          for (let j = 0; j < 3; j++) panel(l + 0.45, r - 0.48, -0.071, 1.251 + j * 0.106, 1.291 + j * 0.106, slate);
        }
      }
      B(0.01, -0.052, high - 0.14, w - 0.01, 0.127, high, zinc);
    });
  }
}
function latticeCrane(x, y, h, length) {
  const pts = [
    [-0.813, -0.813],
    [0.813, -0.813],
    [0.813, 0.813],
    [-0.813, 0.813],
  ].map(([u, t]) => v(x + u, y + t, 0));
  B(x - 1.89, y - 1.89, 0.126, x + 1.89, y + 1.89, 1.24, cast);
  for (let i = 0; i < 4; i++) {
    const a = pts[i],
      b = pts[(i + 1) % 4];
    rod(a, a.add(Z.scale(h)), 0.103, crane, 5);
    for (let j = 0; j < h - 1; j += 2) {
      const p = a.add(Z.scale(j)),
        q = b.add(Z.scale(j));
      rod(p, q, 0.058, crane, 4);
      rod(p, q.add(Z.scale(2)), 0.052, crane, 4);
      if (j % 4 === 2) rod(q, p.add(Z.scale(2)), 0.042, crane, 4);
    }
  }
  B(x - 1.4, y - 1.45, h - 1, x + 1.4, y + 1.53, h + 0.29, iron);
  pole(x, y, h + 0.02, h + 0.73, 1.13, crane, 12);
  B(x + 1.1, y - 0.82, h - 0.36, x + 2.397, y + 1.16, h + 1.83, new M(0x405e68, 0.414));
  B(x + 1.06, y - 0.87, h + 1.83, x + 2.439, y + 1.21, h + 1.962, cream);
  const rail = (u, d, z) => v(x + u, y + d, h + z);
  for (const d of [-0.68, 0.68]) {
    rod(rail(-9, d, 1), rail(length, d, 1), 0.081, crane, 5);
    rod(rail(0, d, 1), rail(-1, d, 6.7), 0.128, crane, 5);
    rod(rail(-1, d, 6.7), rail(length * 0.8, d, 1.07), 0.037, iron, 4);
    rod(rail(-1, d, 6.7), rail(-8.4, d, 1.07), 0.043, iron, 4);
    for (let i = -9; i < length; i += 1.5) {
      rod(rail(i, d, 1), rail(i + 0.75, 0, 2.2), 0.059, crane, 4);
      rod(rail(i + 0.75, 0, 2.2), rail(i + 1.5, d, 1), 0.059, crane, 4);
    }
  }
  rod(rail(-9, 0, 2.2), rail(length, 0, 2.2), 0.107, crane, 4);
  for (let j = 0; j < 5; j++) B(x - 9 + j * 0.55, y - 1, h - 1.475, x - 8.49 + j * 0.55, y + 1, h + 1.05, cast);
  for (const d of [-0.13, 0.13]) rod(rail(15, d, 0.978), rail(15, d, -6.31), 0.02, iron, 4);
  B(x + 14.75, y - 0.26, h - 6.75, x + 15.25, y + 0.26, h - 6.29, warning);
}
function struts(x, y, w, d) {
  B(x, y, 0.145, x + w, y + d, 0.173, tar);
  for (let u = 0; u < w; u += 3.21) B(x + u, y, 0.177, x + u + 0.132, y + d, 0.313, iron);
  for (let t = 0; t < d; t += 3.4) B(x, y + t, 0.179, x + w, y + t + 0.149, 0.32, slate);
  for (let s of [0, w - 0.25]) {
    B(x + s, y, 0.18, x + s + 0.249, y + d, 2.14, cast);
    for (let t = 0; t < d - 0.16; t += 1.84) B(x + s - 0.034, y + t, 0.14, x + s + 0.275, y + t + 0.142, 2.34, rust);
  }
  for (let t = 0; t < d - 1; t += 5.24) {
    B(x, y + t, 2.08, x + w, y + t + 0.276, 2.77, rust);
    B(x, y + t - 0.186, 2.688, x + w, y + t + 0.46, 2.804, bronze);
  }
}
const tar = new M(0x373533, 0.0213);
function compound(x, y, w, d, turn) {
  B(x, y, 0.17, x + w, y + d, 2.884, turn ? blue : cream);
  B(x - 0.05, y - 0.061, 2.88, x + w + 0.043, y + d + 0.08, 3.049, zinc);
  for (let i = 0; i < w; i += 0.184) {
    B(x + i, y - 0.027, 0.2, x + i + 0.04, y + 0.01, 2.868, turn ? navy : tin);
  }
  for (let p = 0.53; p < w - 1; p += 2.32) B(x + p, y - 0.054, 1.23, x + p + 1.065, y, 2.28, new M(0x345068, 0.39));
}
export function works() {
  group('安大略线华埠站北侧工地 · Ontario Line Chinatown north headwall');
  hoarding(workSites[0], 'north');
  struts(17.21, -468, 12.7, 44.5);
  compound(18.57, -421.17, 9.91, 3.24, false);
  for (const y of [-469.03, -451.02, -422.67]) {
    pole(16.28, y, 0.155, 8.23, 0.093, slate, 8);
    B(15.84, y - 0.37, 8.01, 16.33, y + 0.39, 8.62, iron);
    B(15.819, y - 0.327, 8.097, 15.844, y + 0.333, 8.55, daylight);
  }
  group('安大略线华埠站南侧工地 · Ontario Line Chinatown south shaft');
  hoarding(workSites[1], 'south');
  struts(-63.24, -529.7, 33.67, 23.26);
  for (const x of [-73.88, -70.44]) compound(x, -525.31, 3.18, 11.61, true);
  latticeCrane(-68, -510, 20, 27);
  group('士巴丹拿184号酒店施工楼层 · 184 Spadina hotel construction');
  hoarding(workSites[2], 'hotel');
  for (let k = 0; k < 3; k++) {
    const z = 0.16 + k * 3.36;
    B(-83.12, -405.61, z, -27.43, -385.73, z + 0.226, cast);
    for (let x = -81.35; x < -28; x += 5.93)
      for (let y of [-405.21, -396.12, -386.3]) {
        B(x, y, z, x + 0.477, y + 0.532, z + 3.41, cast);
        if (k === 2) for (let p of [0.084, 0.348]) pole(x + p, y + 0.16, z + 3.396, z + 4.42, 0.023, rust, 5);
      }
    if (k === 0) continue;
    for (const y of [-405.4, -386]) {
      for (let x = -82.07; x < -27; x += 2.63) pole(x, y, z, z + 1.41, 0.038, warning, 4);
      for (let z0 of [0.57, 1.37]) rod(v(-82.08, y, z + z0), v(-27.42, y, z + z0), 0.036, orange, 5);
    }
  }
  B(-56.26, -399.73, 0.19, -48.04, -391.16, 13.232, cast);
  B(-55.73, -399.26, 13.23, -48.43, -391.64, 13.32, iron);
  latticeCrane(-76.06, -394.51, 31, 39);
  group('士巴丹拿170号与卡梅伦街施工场 · 170 Spadina and Cameron work yard');
  hoarding(workSites[3], 'lot');
  B(-83.12, -452.37, 0.144, -24.8, -428.12, 0.162, sand);
  compound(-68, -451.11, 9.28, 3.34, false);
  compound(-48, -431.68, 9.6, 3.21, true);
  for (let k = 0; k < 8; k++)
    for (let u = 0; u < 4; u++)
      rod(v(-58, -447.24 + k * 0.373, 0.35 + u * 0.343), v(-45, -447.24 + k * 0.373, 0.35 + u * 0.343), 0.167, iron, 6);
}
