// East-facing houses north of the El Rey patio. HCD vol. 2 pp. 102,
// 104–105. The door stoops and folded bays occupy different parts of the
// front yards. The one occupied terrace is on top of the white shop.
import {
  B,
  v,
  section,
  panel,
  roofPanel,
  pole,
  rod,
  roundel,
  letters,
  cream,
  iron,
  oak,
  zinc,
  slate,
} from './kit.js';
import { paint, redOak, milk, rail, scupper } from './joinery.js';
import { pass, light, display, green, white, stucco, warm, bay, gable } from './market-row-detail.js';
import { prussian } from './display.js';
import { florist } from './fittings.js';
import { blueHouse, whiteGable, courtyard, tibetFascia, tibetUpper, villageWindow, catwalkWindow } from './kensington-village.js';
const ochre = paint(0xb07443, 0.0218),
  red = paint(0xa73e33, 0.0215);
function guard(l, r, y, z, h, m) {
  B(l, y - 0.026, z + 0.15, r, y + 0.036, z + 0.218, m);
  B(l - 0.022, y - 0.044, z + h - 0.061, r + 0.032, y + 0.054, z + h, m);
  const n = Math.ceil((r - l) / 0.113);
  for (let j = 0; j <= n; j++) {
    const x = l + ((r - l) * j) / n;
    B(x - 0.022, y - 0.019, z + 0.212, x + 0.024, y + 0.021, z + h - 0.057, m);
  }
}
function barber(w, h) {
  blueHouse(w,h);
  const y = -2.952;
  guard(1.989, w - 0.184, y, 0.14, 0.963, ochre);
  B(2.115, y, 0.105, w - 0.236, -1.039, 0.348, redOak);
  roofPanel(2.163, w - 0.306, y + 0.059, -1.224, 0.352, slate);
  florist(2.683, -1.932, 0.345, 8, true);
  florist(w - 0.828, -2.328, 0.342, 7, false);
  for (const x of [2.054, 4.431, w - 0.237]) B(x - 0.058, y - 0.043, 0.154, x + 0.059, y + 0.061, 1.192, ochre);
  scupper(0.121, -0.124, h, zinc);
}
function village(w, h) {
  const k = 4.931;
  display(0, 2.843, 3.195, 0.618, green, white, 2, 2.561, 2.661, stucco);
  pass(2.841, k, 0, 3.194, '4', stucco, iron, 3.041);
  pass(k, 6.832, 0, 3.197, '6', ochre, redOak, 3.035);
  villageWindow(w,ochre);
  B(0.017, -0.219, 3.162, k, 0.077, 3.424, milk);
  B(k, -0.097, 3.121, w, 0.041, 3.921, ochre);
  tibetFascia(k,w,7.562);
  letters('Tibetan Village',7.572,-.193,3.419,3.659,.318,cream,1,.043);
  roundel(.576, .051, 2.257, .296, milk);
  letters('Hi',.578,.022,2.257,.361,.35,prussian,1,.019);
  const cl = 2.831;
  light(0, cl, 3.41, h, 4.173, 6.447, milk, iron, 'shade', 0, 2, 0.122);
  light(cl, k, 3.41, h, 3.815, 6.383, milk, iron, 'warm', 0, 1, 0.155);
  whiteGable(h);
  tibetUpper(k,w,h,red);
  courtyard();
  gable(6.391, w + 0.071, h, 2.19, 4.416, red, white);
  B(0.027, -1.598, 3.182, k, 0.053, 3.396, cream);
  B(0, -1.666, 3.394, k, 0.071, 3.462, slate);
  rail(0.094, k - 0.099, -1.514, 3.471, 1.021, iron, 0.127);
  B(1.994, -1.443, 3.461, 3.477, -1.081, 4.217, redOak);
  for (let i = 0; i < 10; i++) B(2.032 + i * 0.144, -1.467, 3.521, 2.159 + i * 0.144, -1.434, 4.214, oak);
  for (const x of [0.222, k - 0.169]) pole(x, -1.417, 0.15, 3.244, 0.076, cream, 8);
  for (const x of [0.579, 1.39]) florist(x, -1.136, 3.463, 5, true);
  scupper(k, -0.17, h, zinc);
}
export function kensingtonHouses(id, k, w, h) {
  if (id === 140598 && [10, 12, 14, 15, 16].includes(k)) return catwalk(w, h, k);
  if (id === 140335 && k === 8) return barber(w, h);
  if (id === 140215 && k === 6) return village(w, h);
  return false;
}

// HCD Vol. 2 p. 105. The left bay and right converted extension have
// different ground lines. No. 10 still has a cellar light below the shop.
function catwalk(w, h, k) {
  const trim = paint(0x5e4239, 0.0218),
    burnt = paint(0x96543e, 0.0215),
    gold = paint(0xfad65b);
  if (k === 10) {
    bay(0.046, w - 0.036, 0.121, 3.261, trim, stucco, 0.561);
    for (const q of [0.017, w - 0.018]) B(q - 0.04, -0.038, 0.094, q + 0.042, 0.069, 3.299, warm);
    light(0, w, 3.221, h, 3.884, 5.714, burnt, cream, 'shade', 0.127);
    gable(-0.337, w + 0.235, h, 2.553, 4.186, burnt, trim, true);
    scupper(w - 0.04, -0.117, 6.29, zinc);
  } else if (k === 14) {
    pass(0, w, 0, 3.396, '8', burnt, redOak, 3.187);
    light(0, w, 3.391, h, 3.854, 5.729, burnt, cream, 'warm', 0.119);
    B(-0.033, -0.682, 3.325, w + 0.031, 0.092, 3.456, trim);
    B(0.11, -1.163, 3.312, 0.167, 0.06, 4.179, green);
    section(v(0.112, -0.013), v(0.112, -1.162), (l) => letters('CATWALK', l / 2, -0.027, 3.743, l - 0.09, 0.143, gold));
  } else if (k === 16) {
    pass(0, 1.799, 0, 3.35, '10', cream, stucco, 3.169);
    catwalkWindow(w);
    B(-0.018, -0.178, 3.302, w + 0.01, 0.068, 4.274, paint(0x008575,.235));
    for(const z of [3.327,4.237])B(-.016,-.193,z,w+.011,-.143,z+.018,gold);
    for(const x of [.031,w-.035])B(x-.017,-.203,3.338,x+.017,-.132,4.261,trim);
    letters('URBAN CATWALK', w * 0.5, -0.245, 3.893, w - 0.392, 0.441, gold, 1, 0.044);
    letters('ENTRANCE', 1.076, -0.232, 3.514, 1.468, 0.111, cream);
    letters('10 KENSINGTON', 4.026, -0.243, 3.514, 1.892, 0.114, cream);
    B(-0.036, -0.224, 4.269, w + 0.016, 0.056, 4.378, trim);
    light(0, 1.881, 4.286, h, 4.478, 5.881, burnt, milk, 'shade');
    light(1.881, w, 4.286, h, 4.436, 5.872, burnt, milk, 'office', 0, 1, 0.284);
    gable(1.611, w + 0.091, h, 2.642, 5.017, burnt, trim, true);
    for (const q of [1.917, 4.878]) {
      B(q - 0.116, -0.149, h - 0.344, q + 0.122, 0.046, h + 0.054, trim);
      rod(v(q, -0.062, h - 0.342), v(q, -0.226, h - 0.119), 0.032, zinc, 5);
    }
  } else {
    panel(0, w, 0, 0.031, h, burnt);
    B(0.018, -0.119, 3.275, w - 0.014, 0.083, 3.4, trim);
    B(0.016, -0.128, h - 0.173, w - 0.021, 0.121, h, trim);
  }
}
