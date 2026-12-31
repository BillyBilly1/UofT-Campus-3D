// King-Spadina heritage survey, Toronto 2017, backgroundfile-108566,
// PDF pp.29–43. The street elevations are individually set out below.
// Depths of the interiors and the contents of the studios are inferred.
import {
  B,
  v,
  quad,
  panel,
  roofPanel,
  pole,
  rod,
  letters,
  roundel,
  section,
  windowGlass,
  glass,
  cast,
  cream,
  iron,
  slate,
  tin,
  zinc,
  oak,
  daylight,
} from './kit.js';
import {
  paint,
  black,
  brass,
  milk,
  chalk,
  gunmetal,
  limestone,
  redOak,
  mould,
  chamber,
  surround,
  curved,
  springDoor,
  sill,
  rail,
  coping,
  scupper,
  courses,
  litCase,
} from './joinery.js';
import { desk, stool, ventilator } from './lofts.js';
import { florist } from './fittings.js';
import { richmondFlights } from './richmond-plan.js';
const tan = paint(0xad8559, 0.0215),
  red = paint(0x98503d, 0.0215),
  coal = paint(0x543a33, 0.0215),
  river = paint(0x854033, 0.0215),
  castRed = paint(0x693a2e, 0.0215),
  chalkBrick = paint(0x8c7c69, 0.0215),
  ivory = paint(0xd3c8ad, 0.0214),
  bush = paint(0x455a48),
  pearl = paint(0xbab6ae, 0.0214),
  mortar = paint(0x978a79, 0.0214),
  concrete = paint(0x777574, 0.0214),
  blue = paint(0x324253),
  cyan = paint(0x55809a),
  white = paint(0xf2eee3),
  shingle = paint(0x575451, 0.144),
  dusk = paint(0x9f957e, 0.0213),
  rust = paint(0xbb6637, 0.0215);

// A recessed masonry aperture. The soffit follows the arch, as does
// the light behind the row of voussoirs. The glazed leaf remains flat.
function arch(l, r, z, rise, t, mat, stone, y = -0.121, deep = 0.182) {
  const main = (r - l) / 2,
    x = l + main;
  const p = (a, d, rim) => v(x - (main + rim) * Math.cos(a), d, z + (rise + rim) * Math.sin(a));
  const n = 19;
  for (let j = 0; j < n; j++) {
    const a = (j * Math.PI) / n,
      b = ((j + 1) * Math.PI) / n,
      u = p(a, 0, 0),
      q = p(b, 0, 0),
      front = y - (j === 9 ? 0.064 : 0);
    quad(u, q, v(q.x, 0, t), v(u.x, 0, t), mat);
    quad(p(a, front, 0), p(a, deep, 0), p(b, deep, 0), p(b, front, 0), stone);
    quad(p(a, front, 0), p(b, front, 0), p(b, front, 0.159), p(a, front, 0.159), stone);
    quad(p(a, front, 0.159), p(b, front, 0.159), p(b, 0.01, 0.159), p(a, 0.01, 0.159), stone);
    quad(
      p(a, front - 0.006, 0),
      p(a + 0.012, front - 0.006, 0),
      p(a + 0.012, front - 0.006, 0.161),
      p(a, front - 0.006, 0.161),
      mortar,
    );
  }
}
function pane(l, r, b, t, s, e, c, frame, n, cols, kind, pad = 0.317, cap = limestone, archRise = 0) {
  const a = l + pad,
    d = r - pad,
    x = (a + d) * 0.5;
  panel(l, a, 0, b, t, c);
  panel(d, r, 0, b, t, c);
  panel(a, d, 0, b, s, c);
  if (archRise) arch(a, d, e, archRise, t, c, c, -0.068, 0.179);
  else panel(a, d, 0, e, t, c);
  const h = e + archRise,
    depth = kind ? 2.866 : 1.52;
  chamber(a, d, s, h, 0, depth, oak, kind ? pearl : mortar, kind ? ivory : chalkBrick, cast);
  panel(a, d, 0.173, s, h, windowGlass);
  surround(a + 0.032, d - 0.032, s + 0.035, h - 0.039, 0.082, 0.211, frame, 0.049);
  for (let j = 1; j < n; j++) {
    const m = a + ((d - a) * j) / n;
    mould(m - 0.026, m + 0.026, 0.105, 0.204, s, h, frame);
  }
  for (let j = 1; j < cols; j++) {
    const z = s + ((h - s) * j) / cols;
    mould(a, d, 0.113, 0.197, z - 0.017, z + 0.017, frame);
  }
  sill(a, d, s, cap);
  if (!archRise) mould(a - 0.088, d + 0.089, -0.043, 0.031, e, e + 0.114, cap);
  if (kind === 'sign') {
    B(a + 0.088, 0.954, s, d - 0.11, 1.512, s + 0.351, iron);
    panel(a + 0.101, d - 0.122, 0.824, s + 0.369, h - 0.112, white);
    mould(a + 0.066, d - 0.09, 0.766, 0.851, h - 0.199, h - 0.15, gunmetal);
  } else if (kind === 'workshop') {
    desk(x, 1.126, s, (d - a) * 0.689, 'tailor');
    for (let j = 0; j < 4; j++) {
      const u = a + 0.17 + j * 0.147;
      pole(u, 1.997, s, s + 1.214 + j * 0.106, 0.067, [rust, cyan, ivory, river][j], 6);
    }
  } else if (kind === 'linen') {
    panel(a + 0.015, d - 0.017, 0.57, s + 0.05, h - 0.044, ivory);
    for (let q = a + 0.084; q < d - 0.071; q += 0.187) panel(q, q + 0.019, 0.556, s + 0.061, h - 0.061, pearl);
  } else if (kind === 'archive') {
    desk(x, 1.087, s, Math.min(1.603, d - a - 0.095), 'archive');
    stool(x, 2.13, s, blue);
    mould(a + 0.098, d - 0.101, 0.848, 0.983, h - 0.141, h - 0.105, daylight);
  } else if (kind === 'fern') {
    florist(x, 1.08, s, 5);
    B(a + 0.149, 1.913, s, d - 0.157, 2.442, s + 0.294, bush);
  } else if (kind === 'roll') {
    for (const q of [-0.31, -0.087, 0.181, 0.401]) pole(x + q, 1.432, s, s + 1.015 + q * 0.77, 0.092, cream, 7);
    B(x - 0.515, 1.33, s, x + 0.537, 1.563, s + 0.402, redOak);
  } else if (kind === 'stair') {
    for (let j = 0; j < 6; j++)
      B(a + 0.081, 0.357 + j * 0.305, s, d - 0.072, 0.681 + j * 0.305, s + 0.124 + j * 0.122, concrete);
    rod(v(a + 0.118, 0.39, s + 1.074), v(a + 0.118, 2.15, s + 1.82), 0.036, iron, 7);
  } else if (kind === 'media') {
    desk(x, 1.081, s, 1.624, 'studio');
    stool(x - 0.146, 2.043, s, black);
    B(a + 0.082, 2.158, s + 0.62, d - 0.076, 2.488, s + 0.687, oak);
    for (let u = a + 0.119; u < d - 0.216; u += 0.216) B(u, 2.233, s + 0.694, u + 0.192, 2.413, s + 0.932, slate);
  } else {
    const shade = n === 2 ? 0.43 : 0.283;
    panel(a, d, 0.395, h - (h - s) * shade, h, ivory);
    mould(a, d, 0.368, 0.406, h - (h - s) * shade - 0.022, h - (h - s) * shade + 0.016, tin);
    B(a + 0.061, 0.814, s, d - 0.068, 1.328, s + 0.25, slate);
  }
}
function hall(l, r, b, t, x, width, sign, wall, frame, cap, rise = 0, dual = true, doorDepth = 0.171) {
  const a = x - width / 2,
    d = x + width / 2,
    e = Math.min(b + 2.854, t - 0.233 - rise);
  panel(l, a, 0, 0, t, wall);
  panel(d, r, 0, 0, t, wall);
  panel(a, d, 0, 0, b, cap);
  if (rise) arch(a, d, e, rise, t, wall, cap, -0.184, 0.209);
  else panel(a, d, 0, e, t, wall);
  chamber(a, d, b, e + rise, 0, 3.284, concrete, wall, pearl, ivory);
  springDoor(a + 0.018, d - 0.018, doorDepth, b, e, frame, sign, dual);
  if (rise) panel(a, d, doorDepth, e, e + rise, glass);
  for (const q of [a, d]) mould(q - 0.058, q + 0.058, -0.125, 0.112, b, e + 0.045, cap);
  B(a, -0.124, b - 0.071, d, 0.226, b + 0.004, concrete);
  B(a + 0.114, 2.66, b, d - 0.103, 3.224, b + 0.71, redOak);
  mould(a + 0.184, d - 0.171, 1.039, 1.596, e + rise - 0.163, e + rise - 0.128, daylight);
}
function steelReturn(w, h, rows, bays, wall, light, frame = iron) {
  const dz = h / rows;
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < bays; i++) {
      const l = (w * i) / bays,
        r = (w * (i + 1)) / bays,
        b = j * dz,
        t = (j + 1) * dz;
      pane(
        l,
        r,
        b,
        t,
        b + dz * (j ? 0.231 : 0.318),
        t - 0.528,
        wall,
        frame,
        r - l > 2.864 ? 3 : 2,
        2,
        j ? null : i === 0 ? 'roll' : 'linen',
        Math.min((r - l) * 0.202, 0.39),
        light,
      );
    }
  coping(0, w, h, wall, light);
}
// 457, three storeys, raised transom, rusticated insert and a centre
// stair light running through both upper floors. No roller shutter.
function factory457(w, h) {
  const mid = w * 0.5,
    l = mid - 1.778,
    r = mid + 1.778;
  for (const [a, b, blind] of [
    [0, l, 'linen'],
    [r, w, 'sign'],
  ]) {
    pane(a, b, 0, 2.976, 0.509, 2.481, red, iron, 3, 4, blind, 0.582, pearl);
    pane(a, b, 2.976, 6.057, 3.418, 5.579, red, iron, 3, 4, 'media', 0.582, pearl);
    pane(a, b, 6.057, h, 6.616, 8.699, red, iron, 3, 4, null, 0.582, pearl);
    for (const z of [0.509, 3.418, 6.616]) {
      surround(
        a + 0.565,
        b - 0.562,
        z - 0.018,
        z === 0.509 ? 2.496 : z === 3.418 ? 5.601 : 8.713,
        -0.077,
        0.026,
        pearl,
        0.056,
      );
      const x = (a + b) / 2;
      mould(x - 0.557, x + 0.572, 0.059, 0.132, z + 0.093, z + 0.687, iron);
      panel(x - 0.493, x + 0.488, 0.044, z + 0.164, z + 0.615, blue);
    }
  }
  hall(l, r, 0.198, 3.668, mid, 2.171, '457', mortar, iron, ivory);
  for (const a of [l, r - 0.612]) {
    for (let j = 0; j < 20; j++) {
      const z = 0.136 + j * 0.174;
      mould(a, a + 0.612, -0.256 - (j % 3) * 0.011, -0.012, z, z + 0.161, [mortar, limestone, ivory, cast][j % 4]);
      const cut = j % 2 ? 0.184 : 0.421;
      panel(a + cut, a + cut + 0.013, -0.281, z, z + 0.159, concrete);
    }
    mould(a - 0.064, a + 0.673, -0.327, 0.017, 3.591, 3.741, limestone);
  }
  for (const q of [l + 0.339, r - 0.329]) {
    pole(q, -0.361, 2.216, 2.472, 0.069, daylight, 6);
    for (const z of [2.194, 2.469]) pole(q, -0.361, z, z + 0.048, 0.108, iron, 7);
  }
  B(l - 0.047, -0.31, 3.648, r + 0.05, 0.062, 3.786, ivory);
  mould(l + 0.19, l + 0.519, -0.323, -0.249, 1.209, 1.364, ivory);
  letters('457', l + 0.354, -0.333, 1.293, 0.236, 0.109, black);
  pane(l, r, 3.668, h, 4.134, 8.646, river, iron, 2, 7, 'stair', 1.138, pearl);
  surround(l + 1.116, r - 1.112, 4.124, 8.669, -0.076, 0.036, ivory, 0.064);
  B(l, -0.084, h - 0.148, r, 0.396, h + 0.337, red);
  B(l - 0.053, -0.17, h + 0.307, r + 0.058, 0.464, h + 0.399, cast);
  for (const [a, b] of [
    [0, l - 0.013],
    [r + 0.013, w],
  ])
    mould(a, b, -0.095, 0.08, h - 0.078, h + 0.057, tin);
  // Equipment on the sash, lettering behind the glass and the
  // individual street rings are discernible on the 2017 street photo.
  for (const x of [l * 0.5, (r + w) * 0.5]) {
    for (const z of [0.616, 3.55, 6.763]) {
      mould(x - 0.514, x + 0.517, -0.169, 0.092, z, z + 0.478, gunmetal);
      for (let j = 1; j < 8; j++) mould(x - 0.464, x + 0.464, -0.18, -0.147, z + j * 0.053, z + j * 0.053 + 0.021, tin);
    }
  }
  letters('MEDIA', l - 0.947, 0.123, 1.797, 0.914, 0.247, black, 0, 0.013);
  for (const x of [0.471, 1.923, 3.261, 4.322]) {
    pole(x, -0.911, 0.138, 0.961, 0.027, tin, 6);
    const p = (t) => v(x + 0.279 * Math.cos(t), -0.911, 0.599 + 0.283 * Math.sin(t));
    for (let j = 0; j < 15; j++) rod(p((j * 2 * Math.PI) / 15), p(((j + 1) * 2 * Math.PI) / 15), 0.019, tin, 5);
  }
  scupper(r + 0.12, -0.101, h, slate);
}
// 372. Three windows on each side at grade. Both middle bays are
// occupied by the stone frontispiece; above it the eight bays continue.
function printing372(w, h) {
  const pitch = w / 8,
    l = 3 * pitch,
    r = 5 * pitch,
    x = w / 2,
    cap = 4.326;
  for (let i = 0; i < 8; i++) {
    const a = pitch * i,
      b = a + pitch;
    if (i < 3 || i >= 5) {
      pane(a, b, 0, 1.234, 0.298, 1.001, mortar, iron, 2, 2, 'linen', 0.608, mortar);
      pane(
        a,
        b,
        1.234,
        cap,
        1.671,
        3.65,
        red,
        black,
        2,
        2,
        ['archive', 'roll', 'fern', '', '', 'media', 'workshop', 'archive'][i],
        0.514,
        red,
      );
      for (const k of [-0.041, 0.053])
        mould(a + pitch * 0.5 + k, a + pitch * 0.5 + k + 0.068, -0.067, 0.024, 3.933, 4.174, castRed);
    }
    for (let j = 0; j < 3; j++) {
      const high = j === 2,
        b0 = [cap, 7.642, 10.926][j],
        top = [7.642, 10.926, h][j];
      pane(
        a,
        b,
        b0,
        top,
        b0 + 0.469,
        top - (high ? 0.714 : 0.725),
        red,
        iron,
        2,
        3,
        j === 0 && i === 1 ? 'archive' : null,
        0.69,
        limestone,
        high ? 0 : 0.22,
      );
      if (!high) {
        for (let q = 0; q < 4; q++)
          mould(a + 0.14 + q * 0.118, a + 0.222 + q * 0.118, -0.084, 0.044, top - 0.378, top - 0.089, castRed);
      } else mould(a + 0.418, b - 0.412, -0.089, 0.039, top - 0.716, top - 0.591, castRed);
    }
  }
  const bottom = 0.144 + 3 * 0.161;
  const a = x - 1.2795,
    d = x + 1.2795;
  panel(l, a, 0, 0, cap, pearl);
  panel(d, r, 0, 0, cap, pearl);
  chamber(a, d, 0.144, 3.971, 0, 4.382, cast, redOak, pearl, ivory);
  arch(a, d, 2.758, 1.213, cap, pearl, limestone, -0.317, 1.22);
  springDoor(a + 0.048, d - 0.048, 1.216, bottom, 3.203, black, '372', true);
  panel(a, d, 1.216, 3.203, 3.973, windowGlass);
  for (let i = 0; i < 3; i++) {
    const y = -0.279 + i * 0.33,
      z = 0.144 + (i + 1) * 0.161;
    B(a, y, 0.134, d, i === 2 ? 1.291 : y + 0.329, z, cast);
  }
  for (const q of [a, d]) {
    mould(q - 0.196, q + 0.014, -0.329, 0.027, 0.145, 2.813, mortar);
    mould(q - 0.204, q + 0.124, -0.298, 1.182, 2.496, 2.642, limestone);
  }
  B(x - 1.051, 3.379, bottom, x + 0.923, 4.048, bottom + 0.673, oak);
  B(x - 0.391, 2.473, 3.786, x + 0.396, 3.147, 3.858, daylight);
  B(x - 0.061, -0.393, 3.811, x + 0.062, 0.031, 4.371, cast);
  for (const q of [l + 0.125, r - 0.386]) mould(q, q + 0.271, -0.221, 0.031, 0.177, cap, concrete);
  for (let j = 0; j < 6; j++) {
    const m = l + 0.328 + (j * (r - l - 0.646)) / 6;
    if (m + 0.018 < a || m > d) panel(m, m + 0.018, -0.007, 0.198, 1.915, limestone);
  }
  for (const [z, h0, c] of [
    [cap - 0.064, 0.149, ivory],
    [10.836, 0.157, river],
    [13.992, 0.085, castRed],
    [14.217, 0.105, red],
  ])
    mould(0, w, -0.147, 0.034, z, z + h0, c);
  for (let a = 0.086; a < w - 0.12; a += 0.251) mould(a, a + 0.124, -0.107, 0.045, h - 0.456, h - 0.231, river);
  B(0, -0.145, h - 0.067, w, 0.166, h + 0.038, slate);
  for (const q of [x - 0.665, x + 0.665]) rod(v(q, -0.037, 4.821), v(q, -0.393, 4.372), 0.034, iron, 6);
  // CBRE leasing photograph, March 2022. The board is oval,
  // flush above the arch with a raised blue line separating the words.
  const oval = (theta, y) => v(x + 1.124 * Math.cos(theta), y, 4.447 + 0.531 * Math.sin(theta));
  for (let i = 0; i < 32; i++) {
    const a = (i * Math.PI) / 16,
      b = ((i + 1) * Math.PI) / 16;
    quad(oval(a, -0.407), oval(a, -0.236), oval(b, -0.236), oval(b, -0.407), cast);
  }
  roundel(x, -0.408, 4.447, 0.531, white, 32, 1.124);
  letters('OUTDOOR', x, -0.425, 4.554, 1.548, 0.261, cyan, 0, 0.017);
  mould(x - 0.798, x + 0.8, -0.441, -0.418, 4.384, 4.407, blue);
  letters('O U T F I T S', x, -0.438, 4.235, 1.374, 0.116, river, 0, 0.009);
}
function loom460(w, h) {
  const pitch = w / 7;
  for (let i = 0; i < 7; i++) {
    const a = i * pitch,
      r = a + pitch,
      x = (a + r) / 2;
    if (i === 3) {
      hall(a, r, 0.189, 3.38, x, 1.867, '460', concrete, iron, slate, 0.622);
      for (let m = 0; m < 3; m++) {
        const l = a + (pitch * m) / 3;
        pane(l, l + pitch / 3, 3.38, 4.975, 3.808, 4.539, concrete, black, 1, 2, null, 0.387, limestone);
      }
    } else if (i === 2) {
      hall(a, r, 0.171, 2.923, x, 1.989, '470', concrete, tin, pearl);
      for(const p of [x-1.313,x+1.313]){
        mould(p-.109,p+.107,-.176,.011,1.919,2.27,iron);
        panel(p-.081,p+.082,-.181,1.958,2.231,daylight);
      }
      pane(a, r, 2.923, 4.975, 3.163, 4.712, concrete, iron, 3, 2, 'fern', 0.361, cast);
    } else {
      pane(a, r, 0, 2.116, 0.374, 1.993, concrete, iron, i < 2 ? 2 : 3, 2, i < 2 ? 'linen' : 'media', 0.532, gunmetal);
      pane(a, r, 2.116, 4.975, 2.561, 4.458, concrete, iron, 3, 2, null, 0.442, cast);
    }
    for (let j = 0; j < 5; j++) {
      const b = 4.975 + (j * (h - 4.975)) / 5,
        t = 4.975 + ((j + 1) * (h - 4.975)) / 5;
      pane(
        a,
        r,
        b,
        t,
        b + 0.547,
        t - 0.598,
        tan,
        iron,
        3,
        j === 4 ? 3 : 2,
        j === 0 && i === 4 ? 'archive' : null,
        0.446,
        tan,
      );
      if(j||i!==4){
        const div=['0110010','0011011','1001001','0101100','1001101'][j][i]==='1';
        const p=div?a+pitch*(i===3?.55:.34):r-pitch*(i===5?.48:.319);
        B(p-.044,.738,b+.549,p+.047,1.519,t-.599,div?rust:cast);
        // Cased openings in the factory plan stay intact. Views through
        // the lower transoms end on separate desks and tall wall racks.
        if((i===0||i===6)&&j<3){
          const u=div?p+.169:a+.579;
          B(u,.691,b+.547,u+.514,1.194,t-1.068,i===0?redOak:blue);
          for(let z=b+.738;z<t-1.35;z+=.367){
            B(u+.031,.659,z,u+.479,.703,z+.273,i===6?slate:ivory);
            panel(u+.107,u+.354,.655,z+.109,z+.139,brass);
          }
        }else if((i===2||i===3||i===5)&&j<3){
          const q=div?r-1.09:a+1.083;
          B(q-.508,.791,b+.547,q+.518,1.311,b+.921,j===0?oak:coal);
          B(q-.536,.76,b+.902,q+.546,1.349,b+.957,ivory);
          B(q-.085,1.168,b+.951,q+.064,1.284,b+1.324,iron);
          B(q-.344,1.107,b+1.206,q+.332,1.269,b+1.556,slate);
        }
        if(div){
          panel(p+.054,r-.501,1.496,b+.913,t-.863,j===3?river:ivory);
        }else if(i===1||i===3||i===5){
          panel(a+.471,p-.059,.497,t-.598-(t-b-1.146)*[.74,.28,.422,.63,.16][j],t-.6,j===1?blue:pearl);
        }
      }
      if (i === 0 || i === 6)
        for (const u of [a + 0.314, r - 0.314]) {
          mould(u - 0.086, u + 0.086, -0.072, 0.007, t - 0.612, t - 0.431, ivory);
          mould(u - 0.071, u + 0.071, -0.064, 0.011, b + 0.442, b + 0.537, limestone);
        }
    }
    const c = v(x, -0.083, h - 0.363);
    quad(v(x - 0.137, c.y, c.z), v(x, c.y, c.z - 0.132), v(x + 0.137, c.y, c.z), v(x, c.y, c.z + 0.132), ivory);
  }
  for (let x = 0.063; x < w; x += 0.312) mould(x, x + 0.114, -0.104, 0.036, h - 0.258, h - 0.087, chalkBrick);
  mould(0, w, -0.135, 0.027, 4.969, 5.128, cast);
  coping(0, w, h, tan, limestone);
}
function eastMill(k, w, h) {
  if (k === 7) {
    for (let i = 0; i < 5; i++) {
      const a = (w * i) / 5,
        b = a + w / 5;
      if (i === 2) hall(a, b, 0.204, 4.158, (a + b) / 2, 1.19, '370', river, black, limestone, 0, false);
      else
        pane(
          a,
          b,
          0,
          4.158,
          0.592,
          3.283,
          river,
          iron,
          2,
          3,
          ['archive', 'fern', '', 'roll', 'media'][i],
          0.526,
          ivory,
        );
    }
  } else if (k === 9) {
    hall(0, w, 0.198, 4.158, w * 0.49, 1.994, '364', river, black, limestone);
    for (const x of [0.435, w - 0.839]) {
      mould(x, x + 0.385, -0.219, 0.012, 0.136, 3.694, limestone);
      mould(x - 0.124, x + 0.502, -0.322, 0.044, 3.58, 3.76, ivory);
    }
    mould(0.107, w - 0.111, -0.367, 0.024, 3.767, 3.987, limestone);
  } else if (k === 6 || k === 3) {
    steelReturn(w, h, 5, k === 6 ? 10 : 5, river, ivory);
    return;
  } else {
    panel(0, w, 0, 0, h, river);
    return;
  }
  const n = k === 7 ? 5 : 1;
  for (let j = 0; j < 4; j++)
    for (let i = 0; i < n; i++) {
      const b = 4.158 + ((h - 4.158) * j) / 4,
        t = 4.158 + ((h - 4.158) * (j + 1)) / 4;
      const a = (w * i) / n,
        r = (w * (i + 1)) / n;
      pane(a, r, b, t, b + 0.577, t - 0.623, river, iron, 2, 2, null, n === 5 ? 0.513 : 0.897, ivory);
      mould(a, a + 0.133, -0.055, 0.03, b, t, red);
    }
  for (let i = 0; i < 5; i++) mould(0, w, -0.104, 0.021, 4.107 + i * 3.383, 4.227 + i * 3.383, limestone);
  for (const x of [0, w - 0.525]) B(x, -0.146, h - 0.388, x + 0.525, 0.419, h + 0.211, ivory);
}
function steps(f, c) {
  const left = f.x - f.w / 2,
    right = f.x + f.w / 2;
  for (let i = 0; i < f.n; i++) {
    const y = -f.run + i * f.tread,
      z = 0.144 + (i + 1) * f.rise;
    B(left, y, z - f.rise - 0.009, right, i === f.n - 1 ? 0.081 : y + f.tread + 0.002, z, c);
    B(left - 0.019, y - 0.018, z - 0.044, right + 0.021, y + 0.048, z, c === milk ? cream : oak);
  }
  for (const x of [left + 0.048, right - 0.048]) {
    for (let j = 0; j < f.n; j++) {
      const y = -f.run + j * f.tread + 0.082,
        z = 0.144 + (j + 1) * f.rise;
      pole(x, y, 0.137, z + 0.911, j === 0 ? 0.046 : 0.025, c, 6);
    }
    rod(v(x, -f.run + 0.079, 0.144 + f.rise + 0.924), v(x, -f.pad + 0.078, f.z + 0.924), 0.038, c, 6);
    rod(v(x, -f.pad + 0.078, f.z + 0.924), v(x, -0.021, f.z + 0.924), 0.039, c, 6);
    for (const z of [f.z - 0.045, f.z + 0.424]) B(x - 0.039, -f.pad + 0.066, z, x + 0.042, 0.024, z + 0.051, c);
  }
}
function row474(w, h) {
  for (const [j, f] of richmondFlights.entries()) {
    const a = (w * j) / 3,
      b = (w * (j + 1)) / 3,
      m = f.x - 1.131,
      t = 4.879;
    pane(a, m, 0, 1.417, 0.414, 1.196, river, iron, 2, 2, 'linen', 0.414, limestone);
    pane(
      a,
      m,
      1.417,
      t,
      1.824,
      3.711,
      red,
      j ? iron : blue,
      2,
      3,
      j === 2 ? 'fern' : j === 0 ? 'shade' : 'archive',
      0.412,
      limestone,
      0.786,
    );
    hall(m, b, f.z, t, f.x, 1.303, f.no, red, iron, river, 0.586, false);
    steps(f, j === 2 ? milk : iron);
    const light = f.x - 0.902;
    mould(light - 0.091, light + 0.093, -0.133, 0.016, 2.679, 2.947, gunmetal);
    roundel(light, -0.156, 2.828, 0.068, daylight, 10);
    mould(light - 0.119, light + 0.124, -0.155, 0.02, 2.351, 2.536, j === 2 ? milk : brass);
    letters(String(f.no), light, -0.164, 2.435, 0.199, 0.098, black);
    if (j === 0) {
      for (const [q, d] of [
        [a + 0.893, -2.914],
        [f.x - 1.243, -3.037],
        [f.x + 1.103, -3.226],
      ]) {
        rod(v(q, d, 0.141), v(q, d, 0.417), 0.173, black, 8, 0.261);
        florist(q, d, 0.405, 5);
      }
      for (let n = 0; n < 14; n++) {
        const p = (t) => v(f.x - 0.736 * Math.cos(t), -0.109 - 0.688 * Math.sin(t), 4.033 + 0.457 * Math.sin(t));
        const u = (n * Math.PI) / 14,
          v1 = ((n + 1) * Math.PI) / 14;
        const l = p(u),
          r = p(v1);
        quad(l, r, v(r.x, -0.054, r.z), v(l.x, -0.054, l.z), black);
      }
    }
    mould(a, b, -0.115, 0.018, 4.586, 4.705, castRed);
    // Polygonal oriel over the arch, with real side glazing and a dark sill.
    const pts = [v(a + 0.266, 0), v(a + 0.952, -0.367), v(b - 1.025, -0.367), v(b - 0.215, 0)];
    panel(a, b, 0, t, t + 0.422, red);
    panel(a, b, 0, 7.249, 7.942, red);
    panel(a, a + 0.266, 0, t, 7.943, red);
    panel(b - 0.215, b, 0, t, 7.943, red);
    chamber(a + 0.266, b - 0.215, t + 0.412, 7.249, 0, 1.846, oak, cast, red, cream);
    for (let i = 0; i < 3; i++)
      section(pts[i], pts[i + 1], (u) => {
        const col = j === 1 ? river : iron;
        panel(0, u, 0.024, t + 0.415, 7.249, windowGlass);
        surround(0.042, u - 0.042, t + 0.477, 7.186, -0.047, 0.063, col, 0.059);
        if (i === 1)
          for (const q of [0.209, 0.804]) mould(u * q - 0.067, u * q + 0.067, -0.107, 0.111, t + 0.414, 7.247, red);
        mould(0, u, -0.052, 0.028, 6.908, 6.959, col);
        B(0, -0.087, t + 0.293, u, 0.422, t + 0.413, limestone);
        B(0, -0.093, 7.246, u, 0.419, 7.4, limestone);
      });
    B(a + 0.338, 0.667, t + 0.399, b - 0.362, 1.149, t + 0.666, redOak);
    const C = (a + b) / 2,
      ridge = v(C, 0.369, h + 0.126),
      rear = v(C, 3.824, h + 0.111);
    const u = C - 0.733,
      q = C + 0.733;
    // Front gable has real reveal walls and a sixteen-inch stone sill.
    pane(u, q, 7.941, h, 8.117, 9.223, red, iron, 2, 2, 'linen', 0.117, limestone);
    panel(a, u, 0, 7.941, h, shingle);
    panel(q, b, 0, 7.941, h, shingle);
    const left = v(a + 0.089, -0.196, 7.829),
      right = v(b - 0.089, -0.196, 7.829);
    const breakZ = 9.297;
    const lo = v(u, -0.108, breakZ),
      hi = v(q, -0.108, breakZ);
    quad(left, v(u, -0.105, 7.831), lo, lo, red);
    quad(v(q, -0.105, 7.831), right, hi, hi, red);
    quad(lo, hi, ridge, ridge, red);
    for (const x of [u, q]) mould(x - 0.033, x + 0.032, -0.116, 0.025, 7.928, breakZ, red);
    mould(u, q, -0.109, 0.022, 9.223, breakZ, red);
    quad(left, ridge, rear, v(a, 3.824, 7.94), shingle);
    quad(ridge, right, v(b, 3.824, 7.94), rear, shingle);
    for (const p of [left, right]) rod(p, ridge, 0.109, slate, 5);

    B(b - 0.517, 4.71, h - 0.125, b - 0.004, 5.226, h + 0.964, red);
    B(b - 0.598, 4.665, h + 0.949, b + 0.035, 5.288, h + 1.061, cast);
    scupper(a + 0.182, -0.226, 7.807, iron);
  }
}
export function richmondHeritage(id, k, w, h) {
  if (id === 136497) {
    if (k === 3) factory457(w, h);
    else steelReturn(w, h, 3, k === 1 ? 3 : 6, red, limestone);
  } else if (id === 137003) {
    if (k === 1) printing372(w, h);
    else if (k === 3) steelReturn(w, h, 4, 6, coal, red);
    else {
      const left = k === 0,
        n = 10,
        start = left ? 0 : 7.515,
        end = left ? w - 8.176 : w;
      panel(0, start, 0, 0, h, red);
      panel(end, w, 0, 0, h, red);
      for (let j = 0; j < 4; j++)
        for (let i = 0; i < n; i++) {
          const a = start + ((end - start) * i) / n,
            b = start + ((end - start) * (i + 1)) / n;
          pane(
            a,
            b,
            (j * h) / 4,
            ((j + 1) * h) / 4,
            (j * h) / 4 + 0.782,
            ((j + 1) * h) / 4 - 0.727,
            coal,
            black,
            3,
            2,
            j ? null : i === 0 ? 'archive' : 'linen',
            0.683,
            red,
            0.193,
          );
        }
      for (const q of [start + 0.215, end - 0.145]) scupper(q, -0.174, h - 0.128, iron);
      const u = left ? start - 0.432 : end + 0.432;
      B(u - 0.218, -0.173, h - 0.247, u + 0.227, 0.914, h + 1.32, castRed);
    }
  } else if (id === 136466) {
    if (k === 1) loom460(w, h);
    else if (w > 3.28) steelReturn(w, h, 6, Math.max(1, Math.round(w / 3.718)), tan, tan);
    else panel(0, w, 0, 0, h, tan);
  } else if (id === 137121) eastMill(k, w, h);
  else if (id === 136613) {
    if (k === 1) row474(w, h);
    else if (w > 3.24) steelReturn(w, h, 3, Math.ceil(w / 4.221), red, cast);
    else panel(0, w, 0, 0, h, red);
  } else return false;
  return true;
}
