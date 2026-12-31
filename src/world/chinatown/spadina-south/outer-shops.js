import {queenSales} from './queen-sales.js';
import { queenWindow } from './queen-windows.js';
import { richmondShop, districtFront } from './district-lofts.js';
import { perimeter,triangleLobby } from './merchants.js';
// Queen W extensions. Each tenant is fitted from the surveyed edge in
// edge-plan. Panel breaks and storefront depth are independent from the
// upper brick openings, including the deep Rivoli patio at 334.
import {
  B,
  v,
  face,
  quad,
  panel,
  pole,
  rod,
  letters,
  roundel,
  glass,
  cream,
  tin,
  cast,
  slate,
  iron,
  zinc,
  oak,
  daylight,
  bronze,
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
  chamber,
  flutes,
  courses,
  coping,
  rail,
  litCase,
  curved,
} from './joinery.js';
import { millWindow, stool } from './lofts.js';
import { bottles, booth, pennant, portal, orange, lemon, ruby, deep, sea, prussian } from './display.js';
import { fittings, florist } from './fittings.js';
const warm = paint(0x9a5439, 0.0215),
  navy = paint(0x1b2538),
  eggshell = paint(0xf2e5ca, 0.271),
  amber = paint(0xffb13f, -1.411);
function rivoli(w, h) {
  const n = 3,
    b = 3.916,
    top = h - 0.343;
  for (let i = 0; i < n; i++) {
    const a = (i * w) / n,
      c = ((i + 1) * w) / n,
      x = (a + c) / 2;
    millWindow(a, c, b, top, warm, iron, 2, 2 * i, 'lozenge', 0.713);
    curved(a + 0.427, c - 0.426, top - 1.262, 0.654, -0.191, 0.031, 0.209, limestone, warm, 15);
    mould(a + 0.071, a + 0.345, -0.157, 0.038, b, top, warm);
    mould(c - 0.344, c - 0.064, -0.156, 0.049, b, top, warm);
    B(x - 0.181, -0.266, top - 0.711, x + 0.181, -0.129, top - 0.303, cream);
  }
  panel(0, w, 0, top, h, warm);
  for (let x = 0.146; x < w - 0.031; x += 0.262) B(x, -0.216, h - 0.432, x + 0.126, 0.027, h - 0.217, limestone);
  coping(0, w, h, warm, chalk);
  chamber(0.135, w - 0.137, 0.159, b, 0, 4.051, oak, deep, warm, oak);
  for (let x of [0, w - 0.233]) courses(x, x + 0.241, 0.152, b, -0.118, 0.469, warm);
  portal(0.216, w - 0.217, 0.167, 3.082, 1.108, 2.772, 0.316, black, '334', 0.357);
  booth(w * 0.641, 3.098, 0.173, w * 0.652, deep, redOak);
  for (let j = 0; j < 3; j++) {
    const x = 3.669 + j * 1.794;
    B(x - 0.052, 2.187, 0.169, x + 0.049, 2.383, 0.814, iron);
    B(x - 0.491, 1.858, 0.813, x + 0.492, 2.626, 0.897, oak);
    stool(x, 1.37, 0.176, iron);
    bottles(x - 0.12, x + 0.21, 2.284, 0.896, 2, [bronze, sea], true);
  }
  mould(0, w, -0.229, 0.059, 3.079, b, prussian);
  pennant(0.103, w - 0.074, 2.744, 0.741, prussian, prussian, 1.914);
  B(0.102, -1.944, 2.514, w - 0.093, -1.886, 2.639, lemon);
  letters('THE RIVOLI', w / 2, -1.964, 2.707, 2.941, 0.126, lemon, 0, 0.009);
  const x = w / 2,
    z = 4.271;
  for (let [y, r, m] of [
    [-0.369, 1.027, black],
    [-0.389, 0.97, amber],
    [-0.407, 0.872, black],
    [-0.421, 0.818, lemon],
  ])
    roundel(x, y, z, r, m, 32, r * 2.012);
  letters('RIVOLI', x, -0.476, z + 0.04, 3.238, 0.598, black, 4, 0.046);
  for (let [x, y] of [
    [3.526, -2.057],
    [5.843, -2.029],
    [7.656, -2.084],
    [4.383, -3.953],
    [6.693, -4.208],
  ]) {
    pole(x, y, 0.152, 0.835, 0.042, black, 6);
    pole(x, y, 0.783, 0.859, 0.396, black, 11);
    for (let sign of [-1, 1]) stool(x + 0.609 * sign, y, 0.157, gunmetal);
  }
  for (let x of [3.139, 7.934]) {
    pole(x, -3.448, 0.144, 2.948, 0.049, black, 6);
    const top = v(x, -3.448, 2.967);
    const pt = (i) => v(x + 1.118 * Math.cos((i * Math.PI) / 4), -3.448 + 1.111 * Math.sin((i * Math.PI) / 4), 2.371);
    for (let i = 0; i < 8; i++) {
      quad(pt(i), pt(i + 1), top, top, eggshell);
      rod(top, pt(i), 0.011, zinc, 4);
    }
  }
  rail(2.582, w - 0.123, -5.086, 0.154, 0.927, bronze, 0.154);
  for (let x of [3.136, 5.632, 8.163]) florist(x, -4.829, 0.147, 6, true);
  for (let i = 0; i < 18; i++) {
    const p = (i) => v(0.359 + i * 0.459, -1.836, 2.469 - 0.286 * Math.sin((i * Math.PI) / 6));
    const u = p(i);
    rod(u, p(i + 1), 0.01, black, 4);
    pole(u.x, u.y, u.z - 0.085, u.z, 0.042, daylight, 6);
  }
}
// Architectural divisions. Each run is an independently observed or
// inferred proportion within the corresponding municipal frontage.
const division = {
  '136488/2': [0.371, 0.697, 1],
  '137036/2': [0.378, 0.615, 1],
  '141432/6': [0.657, 1],
  '141422/3': [0.226, 0.487, 0.763, 1],
  '137103/5': [0.514, 1],
  '137083/1': [0.371, 0.712, 1],
  '136468/3': [0.32, 0.576, 1],
  '140801/4': [0.436, 0.667, 1],
};
const goods = {
  MEC: 'trail',
  '375 QUEEN': 'lobby',
  147: 'lobby',
  140: 'lobby',
  388: 'lobby',
  DENTAL: 'dental',
  GARAGE: 'apparel',
  'Brandy Melville': 'apparel',
  'POP CORE': 'apparel',
  PETVIEW: 'mart',
  'LORNE’S': 'apparel',
  lululemon: 'apparel',
  Bell: 'phone',
  LUSH: 'bath',
  PSG: 'sport',
  'CLUB MONACO': 'apparel',
  SAJE: 'bath',
  'Dr. Martens': 'boot',
  'KOPS RECORDS': 'record',
  '24 MART': 'mart',
  'Ollie Quinn': 'glass',
  MINISO: 'mart',
  'REIGNING CHAMP': 'sport',
  'CIRCLE K': 'mart',
  BACKDOOR: 'apparel',
  mim: 'apparel',
  'Downtown Fabrics': 'fabric',
  'L & M TRADING': 'fabric',
  EUROFAB: 'fabric',
};
const leaf = paint(0x657c4e, -0.71);
function canopy(a, b, z, m, bead) {
  mould(a, b, -1.117, -0.043, z - 0.127, z, m);
  for (let x = a + 0.227; x < b - 0.014; x += 1.607) {
    rod(v(x, -1.066, z), v(x, -0.033, z + 0.456), 0.022, zinc, 5);
    B(x - 0.069, -0.968, z - 0.145, x + 0.067, -0.852, z - 0.101, bead);
  }
}
function outdoorGear(w, z) {
  const pine = paint(0x146441),
    a = w * 0.334,
    b = w * 0.652;
  chamber(0.12, w - 0.12, 0.16, z, 0, 4.055, cast, slate, redOak, black);
  for (let [l, r] of [
    [0, a],
    [a, b],
    [b, w],
  ]) {
    for (let x of [l, r - 0.339]) {
      mould(x, x + 0.334, -0.253, 0.534, 0.115, z, redOak);
      for (let j = 0; j < 3; j++) mould(x + 0.037 + j * 0.097, x + 0.079 + j * 0.097, -0.302, -0.244, 0.19, z, oak);
    }
    if (l === a) {
      portal(l + 0.337, r - 0.35, 0.173, z - 0.231, l + 1.711, r - 1.667, 0.462, gunmetal, '300', 0.191);
      B(l + 0.554, 3.147, 0.167, r - 0.481, 3.614, 2.887, green);
      B(l + 0.496, -2.079, 2.806, r - 0.474, 0.352, 3.016, black);
      for (let j = 0; j < 9; j++) {
        const u = l + 0.596 + 0.743 * j;
        rod(v(u, -1.976, 3.008), v(u, -0.052, z + 0.376), 0.037, tin, 5);
      }
      mould(l + 0.767, r - 0.764, -2.091, -1.852, 2.949, z + 0.207, pine);
      letters('MEC', (l + r) / 2, -2.181, 3.489, 3.776, 0.731, milk, 0, 0.076);
    } else {
      panel(l + 0.337, r - 0.339, 0.319, 0.384, z - 0.155, glass);
      mould(l + 0.337, r - 0.339, -0.141, 0.361, 0.123, 0.391, gunmetal);
      mould(l + 0.337, r - 0.339, -0.127, 0.236, z - 0.166, z, gunmetal);
      for (let i = 1; i < 5; i++) {
        const u = l + 0.335 + ((r - l - 0.672) * i) / 5;
        mould(u - 0.042, u + 0.042, 0.171, 0.376, 0.39, z, tin);
      }
      fittings(l + 0.463, r - 0.467, 'MEC', 'trail');
      B(l + 0.603, 1.237, z - 0.321, r - 0.583, 1.351, z - 0.269, daylight);
    }
  }
}
const green = paint(0x155634);
export function outerShops(key, w, top, entries, h, skin) {
  if(key==='136986/2'){
    districtFront(w,h,entries);
    return true;
  }
  if (key === '141426/1') {
    rivoli(w, h);
    return true;
  }
  if (key === '141695/1') {
    outdoorGear(w, top);
    return false;
  }
  const divisions = division[key] ?? [1];
  let l = 0;
  for (let i = 0; i < entries.length; i++) {
    const [name, color] = entries[i];
    const r = w * divisions[i],
      span = r - l,
      x = (l + r) / 2,
      kind = goods[name] || 'restaurant';
    const run = kind === 'lobby',
      face = kind === 'apparel' || kind === 'sport',
      sale = kind === 'mart',
      clinic = kind === 'dental',
      kitchen = kind === 'restaurant';
    const circle = name === 'CIRCLE K',
      lush = name === 'LUSH';
    const ink = paint(color),
      framework = run ? tin : face || lush ? black : kitchen ? redOak : clinic ? milk : gunmetal;
    const col = run ? 0.432 : face ? 0.305 : sale ? 0.181 : kitchen ? 0.273 : 0.236;
    const a = l + col,
      b = r - col;
    const left = run
      ? x - 1.021
      : name === 'Fresh'
        ? x - 1.541
        : clinic
          ? a + 0.421
          : face
            ? x - 0.74
            : i % 2
              ? b - 2.123
              : a + 0.779;
    const right = Math.min(b - 0.234, left + (run ? 2.041 : name === 'Fresh' ? 3.078 : span > 7.61 ? 1.958 : 1.192));
    const z = top - (run ? 0.526 : circle ? 1.012 : face ? 0.688 : kitchen ? 0.789 : 0.92);
    chamber(
      a,
      b,
      0.163,
      z,
      0,
      3.856,
      run ? cast : face ? oak : slate,
      kitchen ? skin : clinic ? cream : face ? slate : cast,
      skin,
      cream,
    );
    if (run) {
      courses(l, a, 0.147, top, -0.188, 0.552, limestone, cream);
      courses(b, r, 0.147, top, -0.192, 0.542, limestone, cream);
    } else if (sale || clinic) {
      for (let u of [l, b]) flutes(u, u + col, 0.147, z, -0.092, 5, framework, zinc);
    } else {
      for (let u of [l, b]) {
        mould(u, u + col, 0.0, 0.499, 0.128, z, framework);
        mould(u + 0.041, u + col - 0.042, -0.061, 0.014, 0.432, z - 0.158, face ? zinc : bronze);
        mould(u - 0.026, u + col + 0.026, -0.124, 0.065, 0.111, 0.377, limestone);
      }
    }
    portal(
      a,
      b,
      0.166,
      z,
      left,
      right,
      run ? 0.394 : kitchen ? 0.222 : 0.154,
      framework,
      run ? name.split(' ')[0] : null,
      face ? 0.193 : kitchen ? 0.493 : 0.335,
    );
    if (queenWindow(name, l, r, left, right, z, top, a, b)) {
      l = r;
      continue;
    }
    if(name==='140')triangleLobby(a,b,x,z);
    const occupied = queenSales(name,a,b,left,right,z) || richmondShop(name, l, r, left, right, z);
    for (let [p, q] of [
      [a + 0.038, left - 0.036],
      [right + 0.038, b - 0.039],
    ]) {
      if (!occupied && q - p > 0.521 && !perimeter(p, q, name, z)) fittings(p, q, name, kind);
      if (q - p > 2.487) B(p + 0.171, 1.113, z - 0.179, q - 0.18, 1.237, z - 0.113, daylight);
    }
    if (kitchen) {
      if (span > 8) {
        const u = left + 1.327;
        for (let j = 0; j < 3; j++) florist(r - 0.606 - j * 0.619, -0.459, 0.152, 5, true);
        if (name === 'Fresh') {
          for (let p of [a + 0.186, b - 0.224]) {
            mould(p - 0.182, p + 0.171, -0.271, 0.11, 0.121, z, green);
            for (let j = 0; j < 13; j++)
              rod(
                v(p, -0.327, 0.341 + j * 0.147),
                v(p + 0.164 * (j % 2 ? 1 : -1), -0.457, 0.493 + j * 0.147),
                0.068,
                leaf,
                5,
                0.029,
              );
          }
        }
      }
      // The two bearings at 489 Queen W terminate inside the door piers.
      // Keep the canopy and its folded valance below the fascia.
      const burrito=name==='Burrito Boyz';
      pennant(
        l + (burrito ? .264 : .061),
        r - (burrito ? .269 : .063),
        z - (burrito ? .315 : .207),
        burrito ? .298 : .349,
        ink,
        name === 'Caffeo' || name === 'MAMMA’S PIZZA' ? cream : ink,
        burrito ? .774 : 1.026,
      );
      if (!occupied && span > 4.336) litCase(right + 0.123, right + 0.563, -0.154, 1.052, 'MENU', framework);
    }
    if (circle) {
      mould(l, r, -0.191, 0.081, z, top, ruby);
      mould(l, r, -0.219, -0.114, z, z + 0.197, orange);
      letters('CIRCLE', x - 0.559, -0.283, z + 0.614, 4.373, 0.521, chalk, 0, 0.072);
      roundel(x + 1.411, -0.269, z + 0.55, 0.435, chalk, 25);
      letters('K', x + 1.397, -0.31, z + 0.537, 0.54, 0.592, ruby, 0, 0.039);
    } else if (lush) {
      mould(l, r, -0.198, 0.027, z, top, navy);
      letters('LUSH', x - 1.644, -0.283, z + 0.517, 2.067, 0.619, chalk, 0, 0.08);
      letters('FRESH HANDMADE', x + 0.996, -0.281, z + 0.589, 2.894, 0.222, milk, 3, 0.069);
      letters('COSMETICS', x + 0.988, -0.273, z + 0.307, 2.891, 0.213, milk, 3, 0.057);
      B(b - 0.623, -0.506, 0.128, b - 0.147, -0.049, 0.986, oak);
      for (let j = 0; j < 5; j++)
        mould(b - 0.592 + j * 0.085, b - 0.558 + j * 0.085, -0.541, -0.473, 0.183, 0.963, redOak);
      mould(b - 0.662, b - 0.09, -0.557, 0.003, 0.959, 1.054, black);
    } else {
      const rear = run ? limestone : clinic ? cream : face ? milk : ink;
      mould(l, r, -0.174, 0.096, z, top, rear);
      if(name==='Ollie Quinn'){
        // Short entrance hood. Stay below the letter baseline and within
        // this unit. No diagonal supports across the neighbouring fascia.
        const p=Math.max(a,left-.28),q=Math.min(b,right+.27);
        mould(p,q,-.464,-.043,z-.159,z-.063,framework);
        for(const u of [p+.143,q-.141]){
          B(u-.023,-.374,z-.232,u+.026,.006,z-.147,zinc);
          B(u-.066,-.424,z-.174,u+.069,-.359,z-.153,daylight);
        }
      } else if (run || clinic || name === 'Fresh')
        canopy(l + 0.113, r - 0.113, z - 0.012, framework, daylight);
      const size = Math.min(span - 0.644, run ? 3.013 : face ? 4.543 : kitchen ? 4.21 : 5.43);
      letters(
        name,
        x,
        -0.249,
        (z + top) * 0.5,
        size,
        (top - z) * (run ? 0.537 : face ? 0.454 : 0.633),
        run ? black : face || clinic ? ink : milk,
        run ? 4 : name === 'Fresh' ? 5 : kind === 'fabric' ? 2 : 0,
        0.063,
      );
      mould(l, r, -0.214, -0.029, top - 0.071, top, tin);
    }
    l = r;
  }
  return false;
}
