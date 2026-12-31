import {pharmacyWalk} from '../bloor-central/pharmacy-walk.js';
// One Bedford. Survey 360348–361, KPMB, ERA and photographs of the
// completed court. Floor bands on the lighter north wing are inferred.
import { block } from '../../../../engine/geometry/context.js';
import { hedge } from '../design.js';
import {
  M,
  B,
  X,
  Y,
  v,
  rod,
  place,
  perimeter,
  rect,
  crown,
  plate,
  lights,
  group,
  door,
  curtain,
  inscription,
  glazing,
  ash,
  bronze,
  pale,
  stone,
  iron,
  zinc,
  cream,
  lead,
  panel,
  span,
  emitter,
  pavement,
} from './parts.js';
const buff = new M(0xa88963, 0.0215),
  limestone = new M(0xcebeac, 0.0216),
  rail = new M(0x839b9c, -6),
  glassBlue = new M(0x638081, 0.35);
function terrace(a, b, z, d) {
  B(a, -d, z, b, 0.13, z + 0.166, pale);
  panel(a, b, -d + 0.044, z + 0.174, z + 1.17, rail);
  B(a, -d, z + 1.14, b, -d + 0.085, z + 1.193, zinc);
  for (const x of [a, b]) {
    B(x - 0.033, -d, z + 0.13, x + 0.033, -d + 0.091, z + 1.18, zinc);
    B(x - 0.028, -d, z + 1.146, x + 0.028, 0.04, z + 1.19, zinc);
  }
}
// Three over two windows on the retained two-storey office facade.
// Narrow stone parapet parcels and the metal lattice above are separate.
function office() {
  const width = 7.98,
    mid = 3.99;
  for (const k of [0, 1]) {
    const z = k ? 4.59 : 0.17,
      h = k ? 8.16 : 4.59;
    for (const x of [1.61, mid, 6.37]) {
      const r = k ? 0.476 : x === mid ? 0.81 : 0.557;
      const a = x === 1.61 ? 0 : x - 1.19,
        b = x === 6.37 ? width : x + 1.19;
      B(a, -0.042, z, x - r, 0.467, h, buff);
      B(x + r, -0.042, z, b, 0.467, h, buff);
      const lo = k ? 5.11 : x === mid ? 0.35 : 1.18,
        hi = k ? 6.79 : x === mid ? 3.32 : 3.39;
      B(x - r, -0.042, z, x + r, 0.39, lo, buff);
      B(x - r, -0.042, hi, x + r, 0.46, h, buff);
      lights(x - r, x + r, lo, hi, 3, bronze, 0.059, 0.35);
      for (let j = 1; j < 5; j++) {
        const t = lo + ((hi - lo) * j) / 5;
        B(x - r, 0.065, t, x + r, 0.13, t + 0.031, bronze);
      }
      B(x - r - 0.12, -0.13, lo - 0.086, x + r + 0.12, 0.19, lo, stone);
      B(x - r - 0.1, -0.101, hi, x + r + 0.1, 0.17, hi + 0.192, cream);
      for (const t of [x - r - 0.12, x + r]) B(t, -0.096, lo, t + 0.12, 0.089, hi, stone);
    }
  }
  for (const x of [0, 7.77]) {
    B(x - 0.04, -0.12, 0.18, x + 0.24, 0.39, 8.84, buff);
    rod(v(x + 0.1, -0.176, 0.41), v(x + 0.1, -0.176, 7.84), 0.069, bronze, 7);
  }
  B(0.02, -0.38, 7.69, 7.96, 0.4, 7.88, pale);
  B(0.18, -0.23, 7.88, 7.8, 0.28, 8.06, cream);
  for (let j = 0; j < 11; j++) {
    const x = 0.21 + j * 0.687;
    for (const t of [0, 0.64]) rod(v(x, -0.087, 8.06 + t), v(x + 0.685, -0.087, 8.7 - t), 0.029, pale, 4);
    B(x - 0.025, -0.11, 8.05, x + 0.025, -0.064, 8.74, pale);
  }
  B(0.13, -0.16, 8.689, 7.88, 0.05, 8.78, pale);
  for (const t of [-1, 1]) {
    const x = mid + t * 0.979;
    B(x - 0.226, -0.37, 0.21, x + 0.226, 0.11, 3.98, pale);
    for (const z of [0.27, 3.51]) B(x - 0.276, -0.46, z, x + 0.276, 0.12, z + 0.21, cream);
  }
  B(2.72, -0.448, 3.72, 5.24, 0.03, 4.11, pale);
  B(2.62, -0.604, 4.06, 5.34, 0.14, 4.21, pale);
  B(2.62, -0.65, 0.12, 5.34, 0.19, 0.35, stone);
}
function forecourt() {
  pavement(671.44, 659.94, 692.16, 683.91, 0.181);
  // Open walk between the planted edge and the louvred screens.
  const grey = new M(0x555958, 0.36);
  for (let i = 0; i < 7; i++) {
    const x = 674.8 + 2.65 * i;
    B(x - 0.094, 664.72, 3.57, x + 0.093, 670.46, 3.82, grey);
    B(x - 0.078, 664.85, 0.19, x + 0.076, 665.02, 3.66, grey);
    if (i < 6)
      for (let j = 0; j < 25; j++) {
        const h = 0.28 + j * 0.129;
        B(x + 0.088, 664.852, h, x + 2.56, 665.004, h + 0.082, zinc);
      }
  }
  B(674.73, 664.81, 3.78, 691.94, 670.45, 3.85, glazing(-7));
  for (const y of [665.07, 667.53, 670.13]) B(674.58, y, 3.46, 692.02, y + 0.173, 3.72, grey);
  place(v(674.63, 670.41), Y.scale(-1), () => {
    B(0, 0, 3.41, 5.63, 0.21, 3.79, iron);
    inscription('ONE BEDFORD', 1.42, -0.016, 3.51, 2.84, 0.14, pale);
  });
  for (const y of [662, 673.56, 679.59]) {
    const a = y === 679.59 ? 687.22 : 676.37;
    B(a, y - 0.81, 0.15, 690.56, y + 0.87, 0.39, stone);
    hedge(v(a + 0.14, y, 0.39), v(690.35, y, 0.39), 1.32, 0.74, 0x446136, 6);
    block(a, y - 0.78, 690.56, y + 0.78);
  }
  place(v(677.47, 683.32), X, office);
  block(677.45, 683.17, 685.46, 684.13);
  block(674.71, 664.82, 691.91, 665.03);
  emitter(v(690.67, 667.97, 3.48), 4.56, 68, 0xffdeab);
}
function podium(plan, h, n) {
  perimeter(plan, (w, i) => {
    const m = Math.ceil(w / 5.4);
    const shop = i === 0 || i === 3;
    // The Bloor glazing returns around the two corners. A full-depth
    // closure on each side used to mask the end of the shop window.
    if (plan[0][1] < 642 && (i === 1 || i === 3)) {
      const cut = 3.03, start = i === 1 ? cut : 0, end = i === 3 ? w - cut : w;
      curtain(start, end, 0.34, 0.11, 5.04, m * 2 - 1, 1, shop ? [1, m * 2 - 3] : [], 2.69);
      const x = i === 1 ? 0 : end;
      panel(x, x + cut, 0.382, 0.114, 5.027, glazing(-6));
      for (const t of [0.123, 2.689, 4.193, 4.909])
        B(x, 0.247, t, x + cut, 0.463, t + 0.105, bronze);
      B(x + cut / 2 - 0.061, 0.223, 0.118, x + cut / 2 + 0.061, 0.469, 5.038, bronze);
    } else curtain(0, w, 0.34, 0.11, 5.04, m * 2, 1, shop ? [1, m * 2 - 2] : [], 2.69);
    for (let j = 0; j < m; j++) {
      const a = (j * w) / m,
        b = ((j + 1) * w) / m;
      B(a - 0.068, -0.051, 0.1, a + 0.664, 0.87, h, limestone);
      for (let k = 0; k < n; k++) {
        const z = 5.04 + ((h - 5.04) * k) / n,
          t = 5.04 + ((h - 5.04) * (k + 1)) / n;
        lights(a + 0.661, b, z, t, 3, zinc, 0.13);
        B(a + 0.65, 0.059, z, b, 0.44, z + 0.39, glassBlue);
        if (k === 0 || k === n - 1) B(a, -0.103, z, b, 0.5, z + 0.47, limestone);
        if ((i === 3 && j === 1) || (i === 0 && j === m - 1 && k >= 2)) terrace(a + 0.69, b - 0.077, z, 1.1);
      }
    }
    B(w - 0.46, -0.05, 0.11, w + 0.077, 0.58, h, limestone);
  });
  crown(plan, h, limestone, 0.64);
}
function shaft() {
  const p = rect(692.43, 644.56, 712.55, 674.22);
  perimeter(p, (w, i) => {
    const front = i === 0,
      flank = i % 2 === 1;
    for (let j = 0; j < 27; j++) {
      const z = 16.75 + j * 3.049;
      if (j < 4 && i === 2) continue;
      lights(0, w, z, z + 3.049, Math.round(w / 1.497), zinc, 0.02, 1.71);
      panel(0, w, -0.01, z, w > 23 ? z + 0.61 : z + 0.39, glassBlue);
      if (front) {
        terrace(0.19, 6.31, z, 1.42);
        terrace(w - 6.2, w - 0.15, z, 1.42);
        if (j < 25) {
          B(6.25, -3.25, z, 13.95, 0.11, z + 0.27, stone);
          lights(6.34, 13.84, z + 0.27, z + 3.049, 5, zinc, -3.09, 1.86);
          for (const x of [6.3, 13.91]) {
            B(x - 0.058, -3.17, z, x + 0.058, 0.16, z + 3.049, glazing(-7));
            B(x - 0.061, -3.23, z, x + 0.061, -3.1, z + 3.049, zinc);
          }
        }
      } else if (flank) {
        terrace(0, 8.72, z, 1.62);
        terrace(18.39, w, z, 1.61);
      } else terrace(0.51, w - 0.75, z, 1.38);
    }
    for (const x of flank ? [8.66, 15.15, 17.76] : [0.24, w - 0.74])
      B(x - 0.15, -0.28, 16.72, x + (flank ? 1.15 : 0.61), 0.49, 102.78, limestone);
  });
  crown(p, 99.08, glassBlue);
  const rim = rect(691.86, 644.56, 712.55, 674.24);
  perimeter(rim, (w, i) => {
    curtain(0, w, 1.34, 99.02, 102.8, Math.ceil(w / 1.68), 1);
    B(-0.06, -0.14, 102.25, w + 0.06, 1.63, 102.86, limestone);
  });
  plate(rim, 102.79, stone, true);
  plate(rect(691.12, 643.51, 714.02, 675.44), 102.87, zinc);
  for (const [y, t, h] of [
    [644.56, 659.84, 108.25],
    [659.84, 674.22, 109.95],
  ]) {
    const q = rect(692.42, y, 712.51, t);
    perimeter(q, (w) => {
      panel(0, w, 0, 102.79, h, zinc);
      for (let i = 0; i < 11; i++) B(0, -0.054, 102.99 + i * 0.436, w, 0.11, 103.13 + i * 0.436, iron);
    });
    crown(q, h - 0.05, zinc);
  }
}
export function bedford() {
  group('贝德福德一号 · One Bedford / office facade, garden and projecting bay');
  pavement(675.86, 636.81, 735.67, 641.48);
  pharmacyWalk();
  // The EOR 6415 walk now ends at this podium and the open garden.
  podium(rect(675.87, 641.44, 716.81, 659.96), 16.76, 3);
  podium(rect(716.81, 641.39, 735.35, 660.06), 28.31, 7);
  podium(rect(675.9, 683.91, 690.1, 697.45), 22.35, 5);
  podium(rect(690.1, 683.94, 734.96, 700.35), 28.32, 7);
  podium(rect(717.69, 660.06, 735.14, 683.94), 7.25, 1);
  podium(rect(693.84, 681.09, 712.58, 691.71), 34.3, 9);
  const q = rect(693.82, 674.22, 712.57, 681.11);
  perimeter(q, (w, i) => {
    if (!i) return;
    for (let k = 0; k < 20; k++) {
      const z = 34.29 + k * 3.102;
      lights(0, w, z, z + 3.102, Math.ceil(w / 1.62), zinc, 0.061);
      B(0, -0.046, z, w, 0.32, z + 0.451, glassBlue);
      if (i === 2) terrace(0.31, w - 0.27, z, 1.29);
    }
    curtain(0, w, 0, 0.13, 34.3, Math.ceil(w / 1.62), 10);
  });
  crown(q, 96.35, stone);
  // The west and east returns below the tower have different heights.
  for (const [x, y, r, t, h] of [
    [675.85, 652.1, 692.33, 659.93, 22.34],
    [675.91, 691.81, 690.1, 700.3, 16.75],
    [712.57, 651.09, 717.69, 667.88, 96.35],
  ]) {
    const plan = rect(x, y, r, t);
    perimeter(plan, (w, i) => {
      const base = h < 17 ? 0.1 : h < 23 ? 16.75 : 7.25;
      if (h > 90 && i === 3) return;
      curtain(0, w, 0, base, h, Math.ceil(w / 1.82), Math.round((h - base) / 3.14), [], 1.23);
    });
    crown(plan, h, stone);
  }
  plate(rect(692.42, 659.96, 716.82, 674.23), 16.75, ash);
  span([692.42, 674.23], [692.42, 659.96], (w) => {
    curtain(0, w, 0, 0.17, 16.75, 8, 5, [2, 3], 3.8);
    for (let j = 0; j < 4; j++) terrace(0, 6.21, 4.31 + j * 3.09, 1.58);
  });
  span([716.82, 644.55], [716.82, 659.96], (w) => curtain(0, w, 0, 0.15, 16.75, 9, 5));
  span([716.81, 659.96], [716.81, 674.23], (w) => curtain(0, w, 0, 0.15, 16.75, 8, 5));
  shaft();
  forecourt();
  for (const b of [
    [675.89, 641.45, 735.27, 659.94],
    [675.89, 683.94, 734.86, 697.47],
    [692.44, 659.94, 735.11, 674.2],
    [693.83, 674.19, 712.57, 684.02],
    [717.68, 673.21, 734.98, 685.59],
    [690.08, 696.81, 734.78, 700.33],
  ])
    block(...b);
}
