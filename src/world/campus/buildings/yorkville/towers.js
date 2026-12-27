import { oneTen } from '../bloor-mink/retail.js';
import {
  B,
  M,
  X,
  Y,
  v,
  rod,
  face,
  panel,
  glazing,
  curtain,
  pair,
  zinc,
  charcoal,
  lamp,
  cream,
  oak,
  brass,
  lead,
  ash,
  emitter,
  inscription,
  place,
  group,
  span,
} from '../bloor/detail.js';
import { boutique, ivory, marble, buff, brown, ink, aqua, gold, bright, rouge } from './windows.js';
import { paving } from './avenue.js';
import { exhibitGround, hyattFront, museumLobby } from '../bloor-central/exhibit.js';

const cool = new M(0x59636a, 0.34),
  limestone = new M(0xc0b59f, 0.0216),
  dark = new M(0x333d44, 0.34);
const shades = [0x35434a, 0x554943, 0x323939, 0x5a5549, 0x363f4a, 0x454643, 0x37414a].map(
  (c, i) => new M(c, 0.37911 + i * 0.00006),
);
function elevation(w, z, h, n, m, kind, phase) {
  const subdivisions = Math.max(1, Math.round(w / (kind === 'grid' ? 2.27 : kind === 'hotel' ? 3.26 : 3.99)));
  const bay = w / subdivisions,
    rise = (h - z) / n;
  const spandrel = kind === 'glass' ? 0.24 : kind === 'hotel' ? 1.39 : kind === 'grid' ? 0.88 : 1.17;
  const inset = kind === 'hotel' ? 0.91 : kind === 'grid' ? 0.21 : 0.135;
  for (let i = 0; i < n; i++) {
    const lo = z + i * rise,
      hi = lo + rise,
      sill = lo + spandrel;
    panel(0, w, 0, lo, sill, m);
    face(v(0, 0, sill), X.scale(w), Y.scale(1.13), ash);
    face(v(0, 0, hi), Y.scale(1.13), X.scale(w), lead);
    panel(0, w, 0.162, sill, hi, glazing(-7));
    if (kind === 'grid' || kind === 'stone') B(0, -0.192, lo + 0.03, w, 0.064, lo + 0.168, m);
    if (kind === 'balcony') {
      B(-0.48, -1.13, lo, 0.48 + w, 0.071, lo + 0.19, marble);
      panel(-0.48, w + 0.48, -1.04, lo + 0.19, lo + 1.26, glazing(-8));
      B(-0.48, -1.08, lo + 1.23, w + 0.48, -1, lo + 1.28, zinc);
    }
    for (let j = 0; j < subdivisions; j++) {
      const a = j * bay,
        b = a + bay,
        t = (i * 43 + j * 29 + phase * 19 + i * j * 7) % 59;
      panel(a, b, 1.12, sill, hi, shades[t % 7]);
      if (t % 4 === 1) panel(a, b, 0.56, hi - 0.37 - (t % 5) * 0.18, hi, ash);
      if (t % 7 === 0) B(a + 0.16, 0.49, hi - 0.152, b - 0.23, 0.62, hi - 0.085, lamp);
      if (kind === 'hotel') {
        B(a, -0.038, sill, a + inset, 0.33, hi, m);
        B(a + inset - 0.18, 0.06, sill - 0.07, b - 0.46, 0.18, sill + 0.204, limestone);
        B(b - 0.53, 0, sill, b, 0.33, hi, m);
      }
      if (kind === 'grid' && phase === 2) {
        // Exposed-aggregate Colonnade. Metal sash, upper half lights,
        // through-sills and narrow recesses between concrete ribs.
        const u = a + 0.15, t = b - 0.15, mid = (u + t) / 2;
        B(u, -0.077, sill - 0.079, t, 0.306, sill + 0.026, cool);
        B(u, -0.093, sill + 0.066, t, 0.23, sill + 0.114, dark);
        B(mid - 0.027, 0.042, sill + 0.649, mid + 0.027, 0.192, hi, cool);
        B(u, -0.031, hi - 0.106, t, 0.212, hi - 0.043, dark);
        B(a - 0.064, -0.424, lo + 0.253, a + 0.064, -0.377, hi - 0.031, ivory);
        for (const x of [u, t]) B(x - 0.021, 0.048, sill, x + 0.021, 0.211, hi, lead);
        if (j % 4 === 1 && i % 3 !== 1) {
          for (let k = 0; k < 6; k++) {
            const x = u + k * (mid - u) / 6;
            B(x, 0.384 + 0.052 * (k % 2), sill + .68, x + (mid - u) / 6, 0.489, hi - 0.227, buff);
          }
        }
      }
      if (kind !== 'grid') {
        const x = (a + b) * 0.5;
        B(x - 0.031, 0.091, sill, x + 0.031, 0.185, hi, dark);
      }
    }
    if (kind === 'grid') B(0, 0.083, sill + 0.61, w, 0.19, sill + 0.674, cool);
  }
  for (let j = 0; j <= subdivisions; j++) {
    const a = j * bay;
    B(
      a - inset * 0.5,
      kind === 'grid' ? -0.391 : -0.147,
      z,
      a + inset * 0.5,
      0.34,
      h,
      kind === 'glass' ? dark : m,
    );
    if (kind === 'balcony') B(a - 0.038, -1.042, z, a + 0.038, -0.96, h, cool);
  }
}
function tower(x, y, u, t, z, h, n, m, kind = 'stone') {
  const p = [
    [x, y],
    [u, y],
    [u, t],
    [x, t],
  ];
  p.forEach((a, i) => span(a, p[(i + 1) % 4], (w) => elevation(w, z, h, n, m, kind, i)));
  B(x - 0.08, y - 0.08, h - 0.116, u + 0.08, t + 0.08, h, ash);
  B(x + 0.84, y + 0.84, h, u - 0.82, t - 0.82, h + 0.073, lead);
  for (let i = 0; i < 3; i++) {
    const a = x + (u - x) * (0.26 + 0.15 * i);
    B(a, y + (t - y) * 0.46, h, a + 1.861, y + (t - y) * 0.46 + 2.18, h + 0.81, zinc);
    rod(
      v(a + 0.9, y + (t - y) * 0.46 + 1, h + 0.81),
      v(a + 0.9, y + (t - y) * 0.46 + 1, h + 0.886),
      0.679,
      charcoal,
      10,
    );
  }
}
function plinth(x, y, u, t, h, m, front = true, westStart = y, frontDepth = 0) {
  B(x, y, h - 0.181, u, t, h, m);
  for (const s of pair) {
    const a = s < 0 ? x : u;
    place(v(a, s < 0 ? t : y), Y.scale(s), () => {
      const w = t - (s < 0 ? westStart : y);
      const start = s < 0 ? 0 : frontDepth;
      const end = s < 0 ? w - frontDepth : w;
      curtain(start, end, 0, 0.082, h - 0.15, Math.max(2, Math.round((end - start) / 2.48)), 1, [2], 2.61);
      if (frontDepth) {
        const edge = s < 0 ? end : 0;
        B(edge, -0.044, 0.078, edge + frontDepth, 0.19, h - 0.15, m);
      }
      for (let j = 0; j < w; j += 4.52) B(j - 0.16, -0.094, 0.15, j + 0.16, 0.23, h, m);
    });
  }
  const l = front ? t : y;
  place(v(front ? u : x, l), X.scale(front ? -1 : 1), () =>
    curtain(0, u - x, 0, 0.074, h, Math.round((u - x) / 2.41), 1, [2], 2.45),
  );
}
function room(x, y, u, h, name) {
  place(v(x, y), X, () => boutique(u - x, name, h));
}
export function museumRow() {
  group('博物馆公寓与布洛尔街一百八十号 · Museum House, Exhibit and 180 Bloor West');
  plinth(808.2, 640.32, 823.02, 677.21, 6.94, buff, true, 640.32, 5.6);
  place(v(808.2, 640.32), X, museumLobby);
  tower(808.21, 640.29, 822.97, 677.19, 6.94, 55.55, 14, buff);
  tower(808.86, 645.94, 821.28, 673.83, 55.55, 67.32, 3, buff);
  tower(809.16, 651, 817.18, 669.09, 67.32, 74.22, 2, marble);
  // Four rotated glass volumes. Transparent balcony returns and the
  // double white slab edges are visible from both sides of the Crystal.
  plinth(826.98, 640.43, 856.5, 676.19, 5.11, ivory, true, 640.43, 5.51);
  place(v(826.98, 640.43), X, exhibitGround);
  tower(827.07, 676.3, 856, 699.4, 0.21, 27.59, 8, marble, 'glass');
  for (const [i, angle] of [-0.011, 0.052, -0.048, 0.019].entries()) {
    const a = [5.11, 27.59, 51.9, 72.86, 100.51];
    place(v(840.8, 659.96), v(Math.cos(angle), Math.sin(angle)), () => {
      tower(-13.71, -16.88, 13.71, 16.88, a[i], a[i + 1], i === 3 ? 9 : 7, cool, 'balcony');
      B(-14.87, -18.06, a[i], 14.87, 18.06, a[i] + 0.79, ivory);
    });
  }
  plinth(864.63, 640.08, 892, 671.7, 5.66, charcoal, true, 640.08, 4.37);
  tower(864.63, 640.08, 892, 671.7, 5.66, 51.62, 12, marble, 'glass');
  place(v(864.63, 640.08), X, () => {
    curtain(0, 27.37, 0.2, 0.083, 5.66, 12, 1, [4, 5, 6], 4.17);
    B(5.48, -1.07, 3.28, 18.64, 0.41, 3.88, dark);
    inscription('180 BLOOR WEST', 8.27, -1.1, 3.41, 7.43, 0.32, ivory);
    for (let i = 0; i < 12; i++) B(-0.12, -0.48, 5.66 + 3.83 * i, 27.49, 0, 6.49 + 3.83 * i, marble);
  });
}
export function parkHyatt() {
  group('柏悦酒店与门廊 · Park Hyatt Toronto and porte cochère');
  const clay = new M(0x9f6146, 0.0215);
  tower(896.33, 642.45, 926.65, 672.88, 7.12, 51.7, 13, clay, 'hotel');
  tower(899.78, 645.45, 925.17, 671.81, 51.7, 56.29, 1, limestone, 'hotel');
  B(902.33, 656.63, 56.29, 918.89, 668.3, 59.92, ash);
  for (const z of [7.16, 40.99, 51.44, 56.04]) B(895.94, 642.15, z, 926.94, 673.27, z + 0.28, buff);
  plinth(892.09, 640.37, 896.23, 671.19, 10.37, limestone);
  B(892.09, 640.31, 0.15, 896.33, 640.64, 10.36, limestone);
  B(896.32, 642.44, 6.77, 926.65, 673, 7.12, limestone);
  place(v(896.35, 640.43), X, hyattFront);
  place(v(926.65, 643.12), Y, () => {
    curtain(0, 29.64, 4.89, 0.112, 6.68, 13, 1, [6, 7, 8], 4);
    B(0.08, -1.47, 5.84, 29.63, 5.18, 6.88, dark);
    for (let i = 0; i < 42; i++)
      B(i * 0.71, -1.27, 5.76, i * 0.71 + 0.061, 4.85, 5.84, i % 7 === 2 ? bright : oak);
    for (const x of [0.62, 8.06, 21.98, 29.06]) {
      rod(v(x, 0.27, 0.154), v(x, 0.27, 5.85), 0.47, brown, 14);
      rod(v(x, 0.27, 0.185), v(x, 0.27, 0.57), 0.52, brass, 14);
      emitter(v(x + 0.77, 0.86, 5.43), 9.18, 71, 0xffd69a, 2);
    }
    inscription('PARK HYATT', 10.75, -1.494, 6.08, 8.69, 0.55, brass);
    for (let j = 0; j < 3; j++) B(12.76, -0.85 + j * 0.31, 0.18, 17.47, -0.6 + j * 0.31, 0.205, brass);
  });
  paving(891.9, 639.87, 928.95, 678, 0.187, lead);
  for (let x = 892; x < 928; x += 1.32)
    for (let y = 640; y < 677; y += 0.88) B(x, y, 0.185, x + 1.31, y + 0.872, 0.193, ash);
}
export function minkMile() {
  group('文艺复兴广场与北侧精品店 · Renaissance Plaza and Bloor Street boutiques');
  // Limestone ribs of 150 Bloor rise in steps to the Cumberland tower.
  tower(957, 677.53, 1008.46, 718.38, 0.32, 81.1, 22, buff);
  B(974.32, 681, 81.1, 1005.94, 715.68, 86.13, limestone);
  for (const [i, [a, b]] of [
    [640.13, 29.48],
    [643.38, 46.94],
    [647.37, 55.71],
    [651.84, 59.59],
    [656.03, 66.67],
    [660.31, 70.04],
    [664.41, 76.83],
    [669, 81.71],
  ].entries()) {
    const lo = [8.36, 29.48, 46.94, 55.71, 59.59, 66.67, 70.04, 76.83][i];
    tower(989.6, a, i ? 1008.52 : 1018.01, 677.36, lo, b, Math.max(1, Math.round((b - lo) / 3.64)), marble);
  }
  plinth(989.56, 640.13, 1018, 677.36, 8.36, ivory, true, 662.42);
  room(989.56, 640.13, 1006.3, 8.36, 'LOUIS VUITTON');
  room(1006.31, 640.13, 1018, 8.36, 'TIFFANY');
  place(v(989.48, 662.42), Y.scale(-1), () => boutique(22.32, 'LOUIS VUITTON', 8.35));
  place(v(974, 676.98), X, () => {
    curtain(0, 15.6, 0, 0.08, 6.95, 7, 1, [3, 4], 4.1);
    B(0, -2.34, 4.63, 15.6, 0.22, 5.45, ink);
    inscription('150', 6.56, -2.39, 4.78, 2.6, 0.466, bright);
  });
  plinth(1021.7, 641.57, 1039.66, 709.22, 6.36, cool);
  tower(1021.7, 641.57, 1039.66, 709.22, 6.36, 23.44, 4, cool, 'glass');
  plinth(1039.71, 641.58, 1073.96, 710.3, 5.64, buff);
  tower(1041.22, 661.49, 1069.28, 688.54, 5.64, 83.99, 21, brown, 'glass');
  tower(1043.45, 645.53, 1069.27, 661.47, 5.64, 39.27, 9, buff, 'glass');
  tower(1045.18, 651.43, 1068.96, 661.42, 39.27, 47.72, 2, cool, 'glass');
  B(1042.57, 669, 83.99, 1052.63, 681.63, 87.04, lead);
  tower(1043.25, 688.6, 1069.24, 702.38, 5.64, 39.27, 9, buff);
  room(1021.7, 641.57, 1039.66, 6.36, '144 BLOOR');
  room(1039.71, 641.58, 1048.6, 5.64, 'LAFAYETTE');
  room(1048.61, 641.58, 1057.6, 5.64, 'LUCA FALONI');
  room(1057.61, 641.58, 1073.96, 5.64, 'GUCCI');
  // Leave the subway entrance clear through the centre of 110. The
  // succeeding bays span the recessed shopfronts toward Bellair.
  tower(1074.12, 644.61, 1138.12, 694.94, 6.12, 44.86, 11, marble);
  tower(1074.32, 657.1, 1138.03, 684.42, 44.86, 61.48, 5, marble, 'balcony');
  tower(1138.74, 645.48, 1157.53, 693.5, 6.12, 55.34, 14, cool, 'glass');
  plinth(1074.12, 644.61, 1157.53, 693.64, 6.12, marble);
  room(1074.12, 644.61, 1082, 6.12, 'ALEXANDER WANG');
  oneTen();
  room(1123.24, 644.61, 1135.21, 6.12, 'SAINT LAURENT');
  room(1144.26, 644.61, 1157.53, 6.12, 'ELEVENTY');
  B(1105.43, 644.61, 3.46, 1112.07, 644.86, 6.14, marble);
  inscription('110 BLOOR', 1106.52, 644.57, 4.66, 4.32, 0.408, ink);
  B(1105.42, 652.38, 0.09, 1112.14, 652.51, 6.14, cool);
}
export function colonnade() {
  group('柱廊商场与南侧精品店 · The Colonnade and south storefronts');
  plinth(993.76, 576.3, 1028.16, 613.42, 5.88, buff, false);
  tower(993.76, 576.3, 1028.16, 613.42, 5.88, 43.06, 10, buff);
  B(1000.84, 576.52, 43.06, 1022.05, 608.03, 47.21, ash);
  B(1007.47, 587.62, 47.21, 1014.79, 601.22, 48.85, cool);
  tower(1029.78, 569.65, 1139.36, 602.56, 6.45, 18.8, 3, limestone, 'grid');
  tower(1034.45, 583.95, 1134.03, 602.52, 18.8, 40.26, 7, limestone, 'grid');
  B(1068, 584.22, 40.26, 1121.12, 602.76, 42.54, limestone);
  for (const [x, y, u, w, h] of [
    [1037.6, 592.34, 1045.14, 594.91, 44.95],
    [1046.4, 592.9, 1068.3, 597.13, 44.03],
    [1082.46, 588.83, 1090.18, 594.69, 48.81],
  ])
    B(x, y, 40.26, u, w, h, ash);
  plinth(1029.79, 569.65, 1139.36, 602.56, 6.45, buff, false);
  place(v(1139.36, 602.55), X.scale(-1), () => curtain(0, 109.58, 0, 0.078, 6.45, 41, 1, [19, 20, 21], 4.6));
  // Recessed crescent forecourt between the two retail wings.
  const stores = [
    [993.76, 1000, 613.42, '151 BLOOR', ash],
    [1000, 1008, 613.42, 'MONTBLANC', ink],
    [1008, 1016, 613.42, 'BONPOINT', cream],
    [1016, 1028.16, 613.42, 'MAX MARA', buff],
    [1034.26, 1044.39, 615.22, 'BVLGARI', brown],
    [1044.39, 1052.22, 614.52, 'MONCLER', ivory],
    [1052.22, 1059, 611.82, 'ESCADA', buff],
    [1059, 1067.8, 609.91, 'WILLIAM ASHLEY', ink],
    [1067.8, 1074.8, 609.53, 'BLACK GOAT', marble],
    [1074.8, 1087.14, 612.64, 'CARTIER', ivory],
    [1087.14, 1101.94, 615.35, 'PRADA', ink],
    [1101.94, 1115.56, 615.45, 'FERRAGAMO', marble],
    [1115.56, 1133.84, 615.55, 'DIOR', ivory],
  ];
  for (const [l, r, y, name, m] of stores) {
    const h = l < 1029 ? 5.88 : l < 1064 ? 7.72 : 6.45;
    place(v(r - 0.008, y), X.scale(-1), () => boutique(r - l - 0.008, name, h));
    if (l < 1029) continue;
    B(l, 602.51, h - 0.22, r, y, h, marble);
    for (const x of [l, r - 0.065]) B(x, 602.61, 0.15, x + 0.065, y - 3.38, h, m);
    // The stepped leases expose portions of their party walls. Carry the
    // exterior finish, shadow-joint and plinth line around the visible return.
    for (const side of pair) {
      const neighbour = stores.find((entry) => entry[side < 0 ? 1 : 0] === (side < 0 ? l : r));
      const from = Math.max(602.59, neighbour?.[2] ?? 602.59);
      if (from >= y - 0.026) continue;
      const x = side < 0 ? l - 0.046 : r - 0.012;
      B(x, from, 0.192, x + 0.061, y - 0.025, h - 0.058, m);
      B(x - 0.011, from, 0.193, x + 0.074, y - 0.022, 0.364, lead);
      for (let a = from + 0.131; a < y - 0.13; a += 0.922) {
        B(x - 0.009, a, 0.361, x + 0.07, a + 0.016, h - 0.069, ash);
      }
      for (let z = 1.158; z < h - 0.22; z += 0.838) {
        B(x - 0.007, from, z, x + 0.068, y - 0.038, z + 0.014, ash);
      }
    }
  }
  // Parking ramp at the east end, below the continuous second floor
  // between Dior and 111 Bloor. The back wall marks the simulation limit.
  B(1133.79,602.52,3.812,1140.251,616.238,4.123,marble);
  for(const x of [1133.889,1140.186]) B(x-.141,602.57,.112,x+.156,616.011,6.648,buff);
  B(1133.93,604.491,.091,1140.132,604.79,3.823,ink);
  B(1133.974,604.494,.166,1140.113,616.145,.193,zinc);
  for(let k=0;k<9;k++){
     B(1134.17,605.129+k*1.182,.192,1139.98,605.224+k*1.182,.203,ash);
     B(1134.221,604.839,.437+k*.335,1139.729,604.891,.473+k*.335,lead);
  }
  B(1133.819,616.041,3.657,1140.248,616.235,4.171,marble);
  place(v(1140.24,616.232),X.scale(-1),()=>{
     curtain(0,6.421,.236,4.181,6.226,4,1,[],2.419);
     B(.199,-.241,3.585,6.284,.112,4.214,ink);
     inscription('PUBLIC PARKING',1.128,-.263,3.749,4.261,.327,bright);
     B(-.326,-1.44,4.317,.433,.101,6.332,ink);
     inscription('P',-.17,-1.472,5.194,.47,.604,bright);
     for (const t of pair) {
       place(v(t<0?-.333:.442,t<0?-.033:-1.375),Y.scale(t),()=>{
         B(.068,-.04,4.678,1.259,.006,5.964,rouge);
         inscription('P',.272,-.071,4.86,.799,.957,bright);
       });
     }
  });
  for(const x of [1134.683,1139.286])B(x-.081,606.611,3.723,x+.086,615.624,3.817,lamp);
  paving(991, 603, 1142, 619.53, 0.185, granite);
  for (let x = 992; x <= 1141; x += 1.45) B(x, 603, 0.185, x + 0.016, 619.51, 0.188, ash);
  for (let y = 604; y < 619.5; y += 1.097) B(992, y, 0.185, 1141, y + 0.013, 0.189, ash);
  for (let i = 0; i < 19; i++) {
    const x = 1034.51 + i * 5.47;
    B(x, 604.59, 6.44, x + 0.28, 604.91, 10.491, ivory);
    B(x, 602.25, 9.96, x + 0.28, 605.01, 10.48, marble);
  }
}
const granite = new M(0xa79b8d, 0.0214);
