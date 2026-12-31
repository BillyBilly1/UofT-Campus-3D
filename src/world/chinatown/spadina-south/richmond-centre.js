import { ShapeUtils, Vector2 } from 'three';
// QRC West and the south Richmond factories. Massing IDs 137121–4
// partition one glazed tower, its glass atrium and two retained warehouses.
// The steel trees, tall crossing braces, two-storey lower curtain at
// Starwood and the pale stone entrance are measured from photographs.
// Interior partitions, furniture, cars, garden walls and the areas hidden
// by the retained brick wings are interpretations.
import { shrubLine } from './border-leaves.js';
import {
  B,
  v,
  quad,
  roofPanel,
  panel,
  pole,
  rod,
  letters,
  section,
  roundel,
  cream,
  windowGlass,
  glass,
  daylight,
  cast,
  iron,
  tin,
  zinc,
  oak,
  slate,
} from './kit.js';
import {
  paint,
  black,
  chalk,
  redOak,
  mould,
  chamber,
  springDoor,
  surround,
  litCase,
  sill,
  curved,
  scupper,
  coping,
  limestone,
  rail,
} from './joinery.js';
import { desk, stool } from './lofts.js';
import { florist } from './fittings.js';
import { group, block } from '../../../engine/geometry/context.js';
import { southParked } from '../../campus/buildings/assets.js';
const red = paint(0x8d4439, 0.0215),
  red2 = paint(0x743b37, 0.0215),
  umber = paint(0x884d38, 0.0215),
  terracotta = paint(0xb16d54, 0.0215),
  blue = paint(0x346385, 0.392),
  sky = paint(0x48647c, 0.34),
  fleet = paint(0x2a475b, 0.46),
  bracket = paint(0x273b41, 0.417),
  champagne = paint(0xe3d9bc, 0.0214),
  taper = paint(0xf7e7d6, 0.397),
  back = paint(0x526065, 0.39),
  dark = paint(0x383f46, 0.24),
  dust = paint(0x9e907d, 0.0213),
  grey = paint(0x827f7c, 0.0213),
  chip = paint(0xbcb4a9, 0.0213),
  tar = paint(0x595655, 0.0213),
  leaf = paint(0x64714f, 0.0217),
  ochre = paint(0xcca261, 0.0215),
  paper = paint(0xf8f0e5, 0.0214);

// A suspended plate-glass skin is separate from the deep enclosed floor.
// Pairs of continuous fins at the grid lines support the corner glazing.
function stack(l, r, b, h, floors, cols, tint, deepBlue = false) {
  const step = (h - b) / floors,
    p = (r - l) / cols;
  // One sealed curtain and one continuous rear wall service all offices.
  // Floor plates remain solid on both sides with an exposed edge band.
  chamber(l, r, b, h, 0.009, 2.563, slate, deepBlue ? sky : back, slate, cast);
  panel(l, r, 0.073, b, h, windowGlass);
  for (let j = 0; j < floors; j++) {
    const z = b + step * j,
      u = z + step,
      soffit = deepBlue ? 0.818 : 0.546;
    panel(l, r, 0.041, z, z + soffit, tint);
    roofPanel(l, r, 0.068, 2.577, z + soffit, grey);
    roofPanel(l, r, 2.577, 0.068, z, cast);
    mould(l, r, -0.079, 0.092, z + soffit - 0.049, z + soffit, tin);
    for (let i = 0; i < cols; i++) {
      const a = l + p * i;
      if (i > 0 && i % 2 !== 0) panel(a - 0.037, a + 0.041, 0.012, z + soffit, u, bracket);
      if ((i + Math.floor(j / 2)) % 5 === 1) {
        panel(a + 0.06, a + p - 0.077, 0.531, u - step * 0.395, u, deepBlue ? cast : chalk);
        panel(a + 0.064, a + p - 0.073, 0.522, u - step * 0.395, u - step * 0.395 + 0.019, bracket);
      } else if (i % 5 === 3) {
        const t = z + soffit;
        panel(a + 0.028, a + p - 0.036, 1.857, t, t + 0.737, deepBlue ? slate : oak);
        roofPanel(a + 0.028, a + p - 0.035, 1.856, 2.549, t + 0.739, chalk);
        panel(a + p * 0.352, a + p * 0.683, 2.234, t + 0.871, t + 1.248, iron);
      }
    }
    if (deepBlue) mould(l, r, -0.112, 0.015, z + 0.897, z + 0.935, tin);
    for (let i = 1; i < cols; i += 4) {
      roofPanel(l + p * i - 0.413, l + p * i + 0.436, 2.007, 0.981, u - 0.168, deepBlue ? cream : daylight);
    }
  }
  for (let j = 0; j <= cols; j += 2) {
    const x = l + p * j;
    mould(x - 0.035, x + 0.033, -0.084, 0.082, b, h, tint);
  }
}
function portal(l, r, t, x, num, w, frame, dual = true) {
  const a = x - w / 2,
    d = x + w / 2;
  panel(l, a, 0.118, 0.167, t, glass);
  panel(d, r, 0.118, 0.167, t, glass);
  springDoor(a, d, 0.123, 0.161, Math.min(2.873, t), frame, num, dual);
  if (t > 2.873) panel(a, d, 0.121, 2.873, t, glass);
  for (const q of [l, a, d, r]) mould(q - 0.043, q + 0.043, -0.036, 0.214, 0.142, t, frame);
  mould(l, r, -0.043, 0.16, 2.812, 2.905, frame);
  B(l, -0.134, 0.116, r, 0.138, 0.166, cast);
}
function atrium(w) {
  const roof = 21.867,
    frame = bracket,
    x = 6.716;
  // The opening between restored walls is about twenty metres. The
  // remaining bay continues behind the four-storey east warehouse.
  chamber(0, w, 0.119, roof, 0.016, 14.928, chip, slate, umber, champagne);
  for (let y = 1.526; y < 14.816; y += 1.611) roofPanel(0.017, w - 0.017, y, y + 0.021, 0.123, grey);
  for (let u = 0.524; u < w; u += 1.855) roofPanel(u, u + 0.021, 0.052, 14.882, 0.124, dust);
  // Four members meet in a single heavy cast node at half height.
  for (const [a, b] of [
    [6.619, 4.346],
    [11.625, 11.385],
  ]) {
    const p = v(a, b, 10.611);
    for (const [dx, dy] of [
      [-2.801, -1.652],
      [2.801, 1.652],
      [-2.791, 1.588],
      [2.791, -1.588],
    ]) {
      const low = v(a + dx, b + dy, 0.148),
        high = v(a - dx * 1.184, b - dy * 1.226, roof);
      rod(low, p, 0.433, taper, 10, 0.598);
      rod(p, high, 0.598, taper, 10, 0.491);
      pole(low.x, low.y, 0.136, 0.379, 0.506, cast, 10);
    }
    pole(a, b, 9.949, 11.233, 0.706, taper, 10);
  }
  for (const [a, b, z, colour] of [
    [0.215, 2.88, 2.349, redOak],
    [14.605, 18.94, 1.071, oak],
    [12.843, 17.044, 4.53, slate],
  ]) {
    const y = z > 4 ? 11.975 : 8.326;
    B(a, y, 0.133, b, y + 0.61, z, colour);
    B(a - 0.056, y - 0.106, z - 0.036, b + 0.082, y + 0.734, z + 0.086, cream);
  }
  for (let u = 12.467; u < 19.823; u += 2.29) {
    pole(u, 1.653, 0.144, 0.688, 0.332, cast, 8);
    florist(u, 1.653, 0.672, 5, true);
  }
  for (let u = 0; u < 10; u++) {
    const a = 0.113 + u * 1.987;
    B(a, 14.307, 0.188, a + 1.9, 14.568, 3.991, u === 5 ? iron : sky);
    mould(a + 0.138, a + 1.74, 14.041, 14.407, 3.738, 3.798, daylight);
  }
  // Top-hung curtain, with cable tensioners behind the external caps.
  portal(3.527, 9.903, 4.103, x, '362', 2.357, tin);
  panel(0, 3.527, 0.043, 0.156, 4.103, windowGlass);
  panel(9.903, w, 0.043, 0.156, 4.103, windowGlass);
  panel(0, w, 0.043, 4.103, roof, windowGlass);
  for (const u of [0.064, 2.042, 3.527, 6.716, 9.903, 12.451, 15.043, 17.622, w - 0.039]) {
    mould(u - 0.025, u + 0.028, -0.041, 0.142, u === 6.716 ? 4.103 : 0.141, roof, iron);
    pole(u, 0.479, u === 6.716 ? 4.103 : 0.143, roof, 0.016, tin, 5);
    for (let z = 4.104; z < roof; z += 2.468) {
      rod(v(u, 0.462, z), v(u, -0.041, z), 0.025, tin, 4);
      roundel(u, -0.068, z, 0.064, tin, 7);
    }
  }
  for (let z = 4.103; z < roof; z += 2.468) mould(0, w, -0.058, 0.091, z - 0.041, z + 0.036, bracket);
  // 2015 reference: low, white projecting canopy, address on the fascia.
  B(3.052, -2.816, 3.653, 10.307, 0.082, 3.933, paper);
  B(3.092, -2.762, 3.632, 10.269, 0.082, 3.657, slate);
  for (let u = 3.331; u < 10.167; u += 0.565) B(u, -2.717, 3.604, u + 0.034, 0.023, 3.651, cream);
  for (const u of [3.467, 9.97]) rod(v(u, -2.499, 3.929), v(u, 0.005, 5.782), 0.023, zinc, 5);
  letters('362', 4.201, -2.835, 3.779, 0.637, 0.207, iron, 0, 0.009);
  letters('RICHMOND ST W', 5.371, -2.835, 3.774, 1.516, 0.093, iron);
  for (let u = 11.183; u < 18.725; u += 1.116) {
    for (const q of [-1.924, -1.282]) pole(u, q, 0.151, 0.941, 0.024, iron, 6);
    rod(v(u, -1.924, 0.938), v(u, -1.282, 0.938), 0.025, iron, 6);
  }
}
function glassTower(k, w, h) {
  const z = 21.867;
  if (k >= 4 && k <= 10) return; // The core shares all these boundaries.
  if (k === 17) {
    const span = 20.293;
    atrium(span);
    panel(span, w, 0.028, 0, z, red2);
    mould(0, w, -0.218, 0.38, z - 0.691, z, tin);
    stack(0, w, z, h, 11, 32, sky);
    // Soffit overhang at the end of Peter Street.
    roofPanel(span, w, 2.577, -0.121, z - 0.702, champagne);
  } else if (k === 0) {
    const start = 17.119;
    panel(0, start, 0.043, 0, 15.918, red);
    chamber(start, w, 0.135, z, 0, 9.787, grey, slate, umber, paper);
    panel(start, w, 0.068, 0.144, z, windowGlass);
    for (let u = start + 0.037; u < w; u += 2.244) mould(u - 0.022, u + 0.022, -0.063, 0.076, 0.132, z, bracket);
    for (let q = 3.844; q < z; q += 2.454) mould(start, w, -0.053, 0.083, q, q + 0.051, bracket);
    const p = v(start + 6.89, 4.081, 10.774);
    for (const s of [-1, 1]) {
      rod(v(p.x + s * 2.513, 3.997, 0.206), p, 0.46, taper, 10, 0.598);
      rod(p, v(p.x + s * 3.131, 5.778, z), 0.598, taper, 10, 0.433);
    }
    B(start + 2.61, -3.197, 3.614, w - 0.771, 0.134, 3.844, paper);
    letters('134', start + 4.018, -3.219, 3.731, 0.68, 0.179, slate);
    panel(0, start, 0.059, 15.903, z, red2);
    stack(0, w, z, h, 11, 18, sky);
  } else if (k === 14) {
    panel(0, w, 0.026, 17.797, z, red2);
    stack(0, w, z, h, 11, 19, sky);
  } else if (w > 7.119) {
    panel(0, w, 0.038, 0, z, bracket);
    stack(0, w, z, h, 11, Math.ceil(w / 1.718), sky);
  } else {
    panel(0, w, 0.023, 0, h, sky);
    for (let t = z; t < h; t += 4.093) mould(0, w, -0.047, 0.038, t, t + 0.673, bracket);
  }
  mould(0, w, -0.098, 0.135, h - 0.202, h + 0.044, tin);
}
function peterMill(k, w, h) {
  if (k !== 1 && k !== 2) {
    panel(0, w, 0.015, 0, h, red2);
    return;
  }
  const bays = k === 1 ? 8 : 5,
    step = w / bays;
  // The five-bay warehouse keeps long connected loft floors behind
  // brick piers. Reveal returns are retained at every pier.
  chamber(0, w, 0.158, h, 0.008, 3.133, oak, mortar, red2, champagne);
  panel(0, w, 0.177, 0.158, h, windowGlass);
  for (let j = 0; j < 4; j++) {
    const b = j === 0 ? 0 : 4.134 + ((j - 1) * (h - 4.134)) / 3;
    const t = j === 0 ? 4.134 : 4.134 + (j * (h - 4.134)) / 3;
    const s = b + (j === 0 ? 0.173 : 0.614),
      e = t - 0.589;
    roofPanel(0, w, 0.034, 3.154, s, oak);
    roofPanel(0, w, 3.154, 0.042, e, champagne);
  }
  for (let i = 0; i < bays; i++) {
    const l = step * i,
      r = l + step,
      a = l + 0.476,
      d = r - 0.46,
      x = (l + r) / 2;
    for (let j = 0; j < 4; j++) {
      const b = j === 0 ? 0 : 4.134 + ((j - 1) * (h - 4.134)) / 3;
      const t = j === 0 ? 4.134 : 4.134 + (j * (h - 4.134)) / 3;
      const s = b + (j === 0 ? 0.173 : 0.614),
        e = t - 0.589;
      panel(l, a, 0, b, s, red);
      panel(d, r, 0, b, s, red);
      panel(l, a, 0, e, t, red);
      panel(d, r, 0, e, t, red);
      panel(a, d, 0, b, s, red);
      panel(a, d, 0, e, t, red);
      mould(l, a, -0.027, 0.664, s, e, red);
      mould(d, r, -0.027, 0.664, s, e, red);
      surround(a + 0.041, d - 0.044, s + 0.072, e - 0.054, 0.079, 0.191, bracket, 0.052);
      for (let n = 1; n < 3; n++) {
        const u = a + ((d - a) * n) / 3;
        mould(u - 0.033, u + 0.033, 0.074, 0.211, s, e, bracket);
      }
      mould(a, d, 0.083, 0.173, e - 0.567, e - 0.518, bracket);
      if (j > 0) {
        curved(a - 0.03, d + 0.032, e - 0.161, 0.249, -0.126, 0.016, 0.142, red2, red, 11);
        sill(a, d, s, slate);
        panel(a, d, 0.811, e - 0.707, e, cast);
      } else {
        if (i === 2) {
          B(a + 0.321, 1.299, 0.18, d - 0.342, 2.114, 1.164, redOak);
          B(a + 0.293, 1.229, 1.134, d - 0.31, 2.171, 1.225, tin);
        } else if (i % 2) desk(x, 1.117, 0.212, 1.523, 'studio');
        else {
          florist(x + 0.141, 1.12, 0.212, 4);
          B(a + 0.183, 1.791, 0.193, d - 0.151, 2.367, 0.577, blue);
        }
        B(x - 0.491, 0.618, 3.119, x + 0.456, 1.628, 3.176, daylight);
      }
    }
    mould(l + 0.024, l + 0.187, -0.094, 0.019, 0.173, h - 0.16, red2);
  }
  coping(0, w, h, red2, slate);
}
const mortar = paint(0xa09181, 0.0214);
function starwood(w, h) {
  const stop = 8.451,
    x = 20.223,
    split = 7.638;
  // The pale stone end frame is independent of the hung blue curtain.
  for (let j = 0; j < 5; j++) {
    const a = (j * w) / 5,
      b = ((j + 1) * w) / 5;
    chamber(a, b, 0.144, 7.712, 0.014, 4.882, chip, back, cast, paper);
    if (j === 2) {
      portal(a, b, 3.764, x, '477', 2.766, bracket);
      for (const q of [a + 0.37, b - 0.461]) B(q, 0.594, 0.178, q + 0.264, 4.217, 3.727, champagne);
      B(x - 2.074, 3.374, 0.166, x + 2.116, 4.037, 1.175, oak);
    } else {
      panel(a, b, 0.154, 0.184, 3.764, windowGlass);
      for (let u = a + 0.304; u < b; u += 1.838) mould(u - 0.023, u + 0.044, 0.075, 0.263, 0.158, 3.796, tin);
      B(a + 0.057, 2.947, 0.166, b - 0.105, 3.518, 0.835, dark);
      if (j === 0 || j === 4) {
        for (const u of [a + 1.458, a + 3.597, a + 6.006]) desk(u, 1.273, 0.162, 1.471, 'archive');
      } else {
        for (const u of [a + 1.659, a + 5.982]) florist(u, 1.782, 0.175, 5);
        B(a + 2.306, 1.701, 0.216, b - 2.191, 2.786, 0.635, blue);
      }
    }
    panel(a, b, 0.162, 4.582, 7.917, windowGlass);
    panel(a, b, 2.291, 4.682, 7.628, back);
    mould(a, b, 0.106, 0.303, 7.673, 7.899, tin);
    for (let u = a + 0.042; u < b - 0.03; u += 2.044) mould(u - 0.044, u + 0.041, 0.066, 0.238, 4.476, 7.89, tin);
  }
  mould(0, w, -0.262, 0.317, 3.715, 4.596, blue);
  letters('STARWOOD CENTRE', x, -0.287, 4.284, 3.294, 0.228, paper, 0, 0.017);
  letters('477', x, -0.289, 3.962, 0.689, 0.212, paper, 0, 0.017);
  stack(0, stop, 7.738, h, 8, 5, blue);
  stack(stop, w, 7.738, h, 8, 22, fleet, true);
  for (let i = 0; i < 3; i++) {
    const u = 0.185 + ((stop - 0.348) * i) / 2;
    B(u - 0.185, -0.287, 0.146, u + 0.181, 0.079, h, champagne);
    for (let z = 0.583; z < h - 0.203; z += 0.479) mould(u - 0.184, u + 0.18, -0.296, -0.21, z, z + 0.012, mortar);
  }
  for (let i = 0; i < 5; i++) {
    const b = 7.788 + (i * (h - 7.788)) / 4;
    B(0, -0.312, b - 0.323, stop + 0.354, 0.026, b + 0.031, champagne);
  }
  B(0.214, -0.892, h - 0.218, w - 0.319, 0.631, h + 0.016, champagne);
  for (let u = stop + 0.123; u < w; u += 2.954) rod(v(u, -0.761, h - 0.209), v(u, 0.043, h - 0.803), 0.042, iron, 6);
}
function exposed(w, h, n, m, c, d, street) {
  const pitch = w / m,
    rise = h / n;
  chamber(0, w, 0, h, 0, 2.781, grey, dust, c, chip);
  panel(0, w, 0.164, 0, h, windowGlass);
  for (let j = 0; j < n; j++) {
    const b = j * rise,
      t = (j + 1) * rise,
      s = b + rise * 0.206,
      e = t - 0.526;
    roofPanel(0, w, 0.082, 2.823, s, grey);
    roofPanel(0, w, 2.823, 0.071, e, chip);
    for (let i = 0; i < m; i++) {
      const a = i * pitch,
        r = a + pitch,
        u = a + 0.361,
        p = r - 0.362;
      panel(a, u, 0, b, s, c);
      panel(p, r, 0, b, s, c);
      panel(a, u, 0, e, t, c);
      panel(p, r, 0, e, t, c);
      panel(u, p, 0, b, s, c);
      panel(u, p, 0, e, t, c);
      const depth = street && !j ? 2.641 : 1.348;
      mould(a, u, -0.028, 0.611, s, e, c);
      mould(p, r, -0.028, 0.611, s, e, c);
      if (j === 0 && street) chamber(u, p, s, e, 0, depth, grey, dust, c, chip);
      surround(u + 0.044, p - 0.044, s + 0.046, e - 0.049, 0.076, 0.17, d, 0.048);
      const x = (a + r) / 2;
      mould(x - 0.039, x + 0.039, 0.068, 0.149, s, e, d);
      mould(u, p, 0.072, 0.181, e - 0.491, e - 0.445, d);
      sill(u, p, s, pearl);
      if (!j && street) {
        if (i % 3 === 1) desk(x, 1.129, s, 1.461, 'studio');
        else if (i % 3 === 2) florist(x, 1.055, s, 4);
        else {
          B(u + 0.294, 1.236, s, p - 0.29, 1.771, s + 0.32, redOak);
          for (const y of [0.397, 0.542, 0.694]) B(x - 0.237, 1.254, s + y, x + 0.236, 1.61, s + y + 0.119, champagne);
        }
      } else {
        panel(u, p, 0.632, e - (i % 3 === 0 ? 0.694 : 0.361), e, champagne);
        B(u + 0.031, 0.91, s, p - 0.034, 1.262, s + 0.287, slate);
      }
    }
    mould(0, w, -0.054, 0.1, b, b + 0.081, limestone);
  }
  coping(0, w, h, c, slate);
}
const pearl = paint(0xb2ae9f, 0.0214);
// Cityscape Terrace. The ground level changes from the central
// recessed 500 lobby to individually walled courts at the lofts.
// Addresses projected from One Address points along the two returns.
const creamStone = paint(0xe2d6c2, 0.0214),
  sashGreen = paint(0x35574e, 0.34),
  brownBrick = paint(0xb15a41, 0.0215);
function loft(l, r, z, t, c, style, bays = 2) {
  const a = l + 0.49,
    b = r - 0.49,
    low = z + 0.643 + Math.max(0, t - z - 3.46) * 0.34,
    high = t - 0.691;
  chamber(a, b, low, high, 0, 2.109, oak, dust, c, paper);
  panel(l, a, 0, z, t, c);
  panel(b, r, 0, z, t, c);
  panel(a, b, 0, z, low, c);
  panel(a, b, 0, high, t, c);
  panel(a, b, 0.163, low, high, windowGlass);
  surround(a + 0.046, b - 0.046, low + 0.041, high - 0.041, 0.063, 0.179, sashGreen, 0.048);
  sill(a, b, low, creamStone);
  mould(a - 0.129, b + 0.123, -0.112, 0.052, high, high + 0.118, creamStone);
  for (let j = 1; j < bays; j++) {
    const x = a + ((b - a) * j) / bays;
    mould(x - 0.033, x + 0.036, 0.085, 0.205, low, high, sashGreen);
  }
  mould(a, b, 0.083, 0.177, high - 0.467, high - 0.422, sashGreen);
  if (style === 'books') {
    B(a + 0.048, 1.13, low, b - 0.037, 1.601, low + 0.366, oak);
    for (const [dx, m, h] of [
      [0.159, slate, 0.609],
      [0.299, redOak, 0.626],
      [0.435, cream, 0.548],
      [0.583, bracket, 0.672],
    ]) {
      const u = a + dx;
      B(u, 1.162, low + 0.367, u + 0.118, 1.439, low + h, m);
    }
  } else if (style === 'lamp') {
    const x = (a + b) / 2;
    B(x - 0.489, 1.121, low, x + 0.487, 1.537, low + 0.379, bracket);
    pole(x, 1.347, low + 0.377, low + 0.911, 0.026, tin, 6);
    rod(v(x, 1.347, low + 0.844), v(x, 1.347, low + 1.131), 0.187, paper, 8, 0.097);
  } else if (style === 'fern') {
    florist((a + b) / 2, 0.918, low, 5);
  } else if (style === 'blinds') {
    const y = high - (high - low) * 0.611;
    panel(a, b, 0.413, y, high, champagne);
    for (let z = y; z < high - 0.031; z += 0.116) panel(a, b, 0.411, z, z + 0.014, dust);
  } else if (style === 'study') {
    desk((a + b) / 2, 1.063, low, 1.407, 'studio');
  } else {
    const u = (b - a) * 0.267;
    panel(a, a + u, 0.43, low, high, paper);
    panel(b - u, b, 0.431, low, high, chip);
    panel(a + u, b - u, 0.49, high - 0.227, high, champagne);
  }
}
// Photographs show the central porte-cochere set back between two
// square brick piers. This elevation lies beyond the west walk limit.
function westLobby(w, h) {
  const x = 12.61,
    a = x - 2.541,
    b = x + 2.541,
    t = 3.819;
  for (let i = 0; i < 3; i++) {
    const l = (i * a) / 3,
      r = ((i + 1) * a) / 3;
    loft(l, r, 0, t, brownBrick, ['lamp', 'fern', 'books'][i]);
    loft(l, r, t, 7.071, brownBrick, 'blinds');
  }
  panel(b, w, 0, 0, 7.071, brownBrick);
  chamber(a, b, 0.629, t, 0, 4.613, chip, brownBrick, brownBrick, chip);
  springDoor(x - 1.115, x + 1.115, 2.612, 0.636, 3.394, tin, '500', true);
  panel(a, x - 1.115, 2.618, 0.636, 3.394, windowGlass);
  panel(x + 1.115, b, 2.618, 0.636, 3.394, windowGlass);
  panel(a, b, 2.617, 3.392, t, bracket);
  B(a, -1.436, 0.139, b, 0.037, 0.639, chip);
  for (let i = 0; i < 3; i++) {
    const y = -2.407 + i * 0.325;
    B(a - 0.094, y, 0.139, b + 0.094, y + 0.33, 0.309 + i * 0.165, chip);
  }
  for (const u of [x - 0.867, b - 0.096]) {
    pole(u, -2.306, 0.306, 1.257, 0.036, sashGreen, 5);
    pole(u, -1.324, 0.609, 1.644, 0.036, sashGreen, 5);
    rod(v(u, -2.306, 1.259), v(u, -1.324, 1.647), 0.036, sashGreen, 5);
  }
  for (const u of [a + 0.229, b - 0.229]) {
    B(u - 0.264, -0.234, 0.641, u + 0.267, 0.412, 3.287, brownBrick);
    for (const z of [0.633, 3.177]) B(u - 0.326, -0.32, z, u + 0.333, 0.44, z + 0.166, creamStone);
  }
  B(a - 0.128, -0.317, 3.293, b + 0.121, 0.641, 4.302, brownBrick);
  letters('500', x, -0.345, 3.794, 0.881, 0.338, champagne, 0, 0.025);
  panel(a, x - 1.964, 0, 4.229, 7.071, brownBrick);
  panel(x + 1.964, b, 0, 4.229, 7.071, brownBrick);
  chamber(x - 1.964, x + 1.964, 4.257, 6.201, 0, 1.771, slate, bracket, red2, chip);
  panel(x - 1.964, x + 1.964, 0.14, 4.257, 6.201, windowGlass);
  curved(x - 1.964, x + 1.964, 4.361, 1.581, -0.119, 0.019, 0.271, creamStone, brownBrick, 19);
  panel(a, b, 0, 6.251, 7.071, brownBrick);
  for (let i = 0; i < 4; i++) upperLoft((w * i) / 4, (w * (i + 1)) / 4, h);
  mould(0, w, -0.191, 0.019, 4.171, 4.343, creamStone);
}
function upperLoft(l, r, h) {
  const step = (h - 7.071) / 3;
  for (let i = 0; i < 3; i++) {
    const b = 7.071 + i * step;
    loft(l, r, b, b + step, creamStone, i === 0 ? 'blinds' : 'curtain', 2);
  }
}
const westDoors = {
  3: [
    [498, 2.18, 0, 6.6, 'fern'],
    [496, 10.51, 6.6, 14.63, 'books'],
    [494, 18.11, 14.63, 32.42, 'lamp'],
  ],
  7: [
    [488, 11.41, 0, 15.22, 'curtain'],
    [486, 19.55, 15.22, 23.61, 'study'],
    [484, 27.54, 23.61, 32.62, 'books'],
    [480, 38.51, 32.62, 42.74, 'fern'],
  ],
};
function westBlock(k, w, h) {
  if (k === 1) {
    westLobby(w, h);
    return;
  }
  if (k === 5) {
    chamber(0, w, 0.18, 3.569, 0, 3.344, grey, dust, red, paper);
    portal(0, w, 3.211, 1.781, '490', 1.956, sashGreen);
    B(3.307, 1.479, 0.163, w - 0.213, 1.928, 0.973, oak);
    florist(4.529, 1.693, 0.961, 5);
    mould(0, w, -0.109, 0.018, 3.221, 3.566, brownBrick);
    loft(0, w, 3.539, 7.071, brownBrick, 'lamp', 3);
    upperLoft(0, w * 0.5, h);
    upperLoft(w * 0.5, w, h);
    B(-0.034, -0.554, 3.077, w + 0.035, 0.056, 3.261, creamStone);
    return;
  }
  if (westDoors[k]) {
    for (const [no, x, l, r, finish] of westDoors[k]) {
      const a = x - 1.16,
        b = x + 1.16,
        other = x - l > r - x;
      const u = other ? l : b,
        t = other ? a : r;
      if (u === l) panel(b, r, 0, 0, 3.503, brownBrick);
      else panel(l, a, 0, 0, 3.503, brownBrick);
      const count = Math.max(1, Math.round((t - u) / 3.83));
      for (let i = 0; i < count; i++) {
        const start = u + (i * (t - u)) / count,
          end = start + (t - u) / count;
        loft(start, end, 0, 3.503, brownBrick, i === 0 ? finish : 'blinds', end - start > 3.622 ? 3 : 2);
      }
      panel(a, x - 0.677, 0, 0, 3.503, brownBrick);
      panel(x + 0.677, b, 0, 0, 3.503, brownBrick);
      chamber(x - 0.677, x + 0.677, 0.173, 2.746, 0, 2.716, chip, brownBrick, chip, paper);
      springDoor(x - 0.673, x + 0.673, 0.123, 0.173, 2.746, sashGreen, no);
      panel(x - 0.677, x + 0.677, 0, 2.745, 3.503, brownBrick);
      B(x - 0.913, -0.693, 2.756, x + 0.908, 0.061, 2.897, creamStone);
      for (const e of [x - 0.77, x + 0.786]) rod(v(e, -0.595, 2.826), v(e, 0.014, 3.23), 0.029, sashGreen, 6);
      B(x - 1.039, -5.976, 0.127, x + 1.039, -0.017, 0.152, chip);
      const n = Math.max(2, Math.round((r - l) / 3.63));
      for (let i = 0; i < n; i++) {
        const start = l + (i * (r - l)) / n,
          end = l + ((i + 1) * (r - l)) / n;
        loft(start, end, 3.503, 7.071, brownBrick, i === 0 ? 'curtain' : 'blinds');
        upperLoft(start, end, h);
      }
      for (const z of [3.485, 6.832, h - 0.191]) mould(l, r, -0.143, 0.08, z, z + 0.151, creamStone);
      if (Math.abs(x - l) > 2.497) {
        B(l + 0.187, -2.543, 0.143, a - 0.188, -2.192, 0.687, brownBrick);
        rail(l + 0.231, a - 0.237, -2.316, 0.683, 0.552, iron);
        shrubLine(l + 0.311, a - 0.302, -1.819, 0.145, 0.827);
      }
    }
  } else if (w > 3.159) {
    const n = Math.ceil(w / 3.745);
    for (let i = 0; i < n; i++) {
      const l = (i * w) / n,
        r = l + w / n;
      for (let j = 0; j < 2; j++) loft(l, r, j * 3.5355, (j + 1) * 3.5355, brownBrick, 'blinds');
      upperLoft(l, r, h);
    }
  } else panel(0, w, 0, 0, h, brownBrick);
}
function camden(k, w, h, id) {
  const isZen = id === 136558;
  if (w < 2.893 || (isZen && [2, 4].includes(k)) || (!isZen && k === 9)) {
    panel(0, w, 0, 0, h, isZen ? concrete : creamStone);
    return;
  }
  if (isZen && k === 1) {
    stack(0, w, 0, h, 7, 14, fleet);
    for (let q = 0.838; q < w; q += 1.082) mould(q - 0.034, q + 0.035, -0.168, 0.041, 0.233, h - 0.114, bracket);
    return;
  }
  // Sylvia's pale frames are proud of the continuous corner glazing.
  const n = Math.max(1, Math.ceil(w / 3.299));
  for (let j = 0; j < 7; j++) {
    const b = (j * h) / 7,
      t = ((j + 1) * h) / 7,
      s = b + 0.422,
      e = t - 0.388;
    for (let i = 0; i < n; i++) {
      const a = (w * i) / n,
        p = (w * (i + 1)) / n,
        x = (a + p) / 2;
      const c = isZen ? concrete : champagne;
      panel(a, p, 0, b, s, c);
      panel(a, p, 0, e, t, c);
      chamber(a, p, s, e, 0.017, 1.774, oak, dust, slate, chip);
      panel(a, p, 0.105, s, e, windowGlass);
      mould(a, p, -0.067, 0.127, e - 0.591, e - 0.533, bracket);
      for (const z of [a + 0.033, x]) mould(z - 0.036, z + 0.037, -0.075, 0.119, s, e, bracket);
      panel(a, p, 0.422, e - (j === 0 ? 0.465 : 1.193), e, chip);
      if (i % 3 === 2) B(a + 0.211, 0.916, s, p - 0.199, 1.426, s + 0.517, back);
    }
    mould(0, w, -0.119, 0.018, e + 0.047, e + 0.162, red2);
  }
  if (!isZen)
    for (let i = 2; i < n - 1; i += 2) {
      const x = (w * i) / n;
      B(x - 0.198, -0.152, 0.067, x + 0.194, 0.043, h, champagne);
    }
}
export function richmondBlock(id, k, w, h) {
  if (id === 137122) glassTower(k, w, h);
  else if (id === 137123) {
    panel(0, w, 0, 67.057, h, back);
    if (w > 1.006) for (let u = 0.241; u < w; u += 1.183) mould(u - 0.026, u + 0.027, -0.053, 0.073, 67.08, h, tin);
    mould(0, w, -0.087, 0.023, h - 0.141, h + 0.011, slate);
  } else if (id === 137124) peterMill(k, w, h);
  else if (id === 136456) {
    if (k === 2) starwood(w, h);
    else if (k === 0) stack(0, w, 0, h, 10, 24, bracket);
    else exposed(w, h, 10, 7, champagne, blue, false);
  } else if (id === 136440) westBlock(k, w, h);
  else if (id === 136558 || id === 136559) camden(k, w, h, id);
  else return false;
  return true;
}
const concrete = paint(0x9b978d, 0.0214);
function hoarding(a, b, y) {
  B(a, y - 0.077, 0.14, b, y + 0.043, 2.371, blue);
  B(a, y - 0.113, 2.346, b, y + 0.084, 2.452, tin);
  for (let x = a + 0.071; x < b; x += 1.194) {
    B(x - 0.021, y - 0.104, 0.143, x + 0.024, y + 0.078, 2.368, tin);
    for (const z of [0.404, 2.138]) B(x + 0.027, y - 0.118, z, x + 0.043, y - 0.103, z + 0.024, black);
  }
  block(a, y - 0.104, b, y + 0.081);
}
export function richmondCourt() {
  group('列治文街工地与车道 · Richmond West yards / Camden');
  B(-167.836, -612.45, 0.051, -133.981, -586.931, 0.132, dust);
  // The 2025 orthophoto shows a cleared yard on the footprint of
  // 471 Richmond. The former shop is not present under the hoarding.
  hoarding(-167.719, -155.962, -587.111);
  hoarding(-149.478, -134.227, -587.111);
  for (const x of [-167.677, -134.243]) {
    B(x - 0.052, -612.267, 0.112, x + 0.055, -587.094, 2.365, blue);
    block(x - 0.052, -612.264, x + 0.054, -587.112);
  }
  for (const x of [-155.884, -149.552]) {
    pole(x, -587.158, 0.158, 2.585, 0.077, slate, 7);
    pole(x, -587.158, 2.57, 2.677, 0.104, ochre, 7);
  }
  // Retain both through openings. Timber, tie-downs and tire marks
  // are inferred site work inside the surveyed extent of the lot.
  for(const [a,b] of [[-167.659,-155.979],[-149.481,-134.315]]){
    for(let x=a;x<b;x+=1.87)B(x-.048,-612.346,.132,x+.048,-612.148,2.206,iron);
    for(let j=0;j<11;j++){
      const z=.189+.177*j;
      for(let x=a+(j%3)*1.151;x<b;x+=4.33)
        B(x===a+(j%3)*1.151?a:x,-612.214,z,Math.min(b,x+4.311),-612.134,z+.168,[oak,redOak,ochre][j%3]);
    }
    B(a,-612.302,2.134,b,-612.096,2.223,tin);
    block(a,-612.35,b,-612.091);
  }
  // The east edge of the lot is seen from 457. Join the delivery
  // opening to the storage strip; keep the through lane unobstructed.
  for(const [l,r,y,t,m] of [
    [-167.58,-161.287,-612.124,-587.203,concrete],
    [-160.953,-155.609,-606.981,-592.172,tar],
    [-149.49,-134.312,-612.107,-605.817,concrete],
    [-148.91,-134.335,-601.095,-587.23,paint(0x9a8162,.0213)]]){
    roofPanel(l,r,y,t,.137,m);
    for(let u=l+2.48;u<r-.121;u+=2.487)roofPanel(u,u+.031,y,t,.141,slate);
    for(let u=y+3.016;u<t-.123;u+=3.023)roofPanel(l,r,u,u+.037,.142,slate);
  }
  // Steel stillage with shuttering, separated from the reinforced slabs.
  block(-139.833,-600.621,-135.164,-591.232);
  for(const y of [-600.471,-597.391,-594.342,-591.366]){
    B(-139.762,y-.096,.127,-135.253,y+.096,.242,oak);
    for(const x of [-139.631,-137.598,-135.36]){
      B(x-.069,y-.066,.217,x+.064,y+.066,1.763,iron);
      B(x-.078,y-.077,1.644,x+.078,y+.077,1.803,ochre);
    }
  }
  for(const x of [-139.408,-137.384])for(let j=0;j<(x< -139?8:4);j++){
    const z=.242+j*.134;
    B(x,-600.507,z,x+1.569,-591.337,z+.092,j%2?redOak:oak);
    for(const y of [-599.833,-592.066])B(x+.033,y,z+.091,x+1.544,y+.116,z+.134,tin);
  }
  for(const x of [-154.284,-151.477]){
    for(const [y,t,dx] of [[-612.289,-604.15,.024],[-604.139,-597.85,-.028],[-597.822,-587.038,.017]]){
      roofPanel(x+dx-.151,x+dx+.207,y,t,.142,concrete);
      for(let j=y;j<t-.122;j+=.191)roofPanel(x+dx-.123,x+dx+.174,j,j+.046,.145,dust);
    }
  }
  B(-155.724,-588.011,.113,-149.758,-587.458,.154,tin);
  for(let x=-155.617;x<-149.835;x+=.104)roofPanel(x,x+.063,-587.943,-587.498,.158,iron);
  for(let j=1;j<5;j++)for(const x of [-146.21,-143.481,-141.448])
    B(x-.058,-604.861,.115+j*.193,x+.061,-602.138,.133+j*.193,oak);
  for (let j = 0; j < 5; j++)
    B(-146.834, -604.98, 0.131 + j * 0.193, -140.811, -602.083, 0.313 + j * 0.193, j % 2 ? concrete : pearl);
  block(-146.834, -604.98, -140.811, -602.083);
  for (const x of [-160.43, -158.28, -156.106]) {
    block(x-.322,-604.48,x+.32,-594.868);
    for(const y of [-603.127,-596.181]){
      B(x-.514,y-.113,.132,x+.512,y+.123,.216,oak);
      for(const dx of [-.303,.284])B(x+dx-.04,y-.106,.215,x+dx+.063,y+.113,.299,redOak);
      B(x-.316,y-.028,.208,x+.316,y+.028,.427,ochre);
      B(x+.078,y-.052,.427,x+.167,y+.059,.469,iron);
    }
    B(x - 0.172, -604.47, 0.215, x + 0.167, -594.88, 0.35, iron);
    B(x - 0.294, -604.47, 0.288, x + 0.303, -594.88, 0.413, tin);
  }
  B(-120.117, -612.63, 0.112, -103.061, -586.808, 0.139, tar);
  for (const y of [-604.097, -601.279, -598.449, -595.613, -592.821, -590.013])
    roofPanel(-120.023, -114.432, y, y + 0.083, 0.144, cream);
  for (const [x, y, c] of [
    [-117.171, -602.702, 0xd8d9d4],
    [-117.177, -597.009, 0x4b4e54],
    [-117.18, -594.248, 0x2b2931],
    [137.277, -552.112, 0x39434e],
    [137.271, -559.238, 0x8d8e87],
    [137.265, -578.442, 0xe2e0de],
  ]) {
    const yAxis = x > 0;
    const a = yAxis ? 1.048 : 2.393,
      b = yAxis ? 2.393 : 1.048;
    southParked(v(x, y, 0.146), yAxis ? Math.PI / 2 : 0, c, 54);
    block(x - a, y - b, x + a, y + b);
  }
  B(-213.454, -568.857, 0.112, -155.294, -561.883, 0.136, chip);
  for (let x = -214.252; x < -156.115; x += 2.328) roofPanel(x, x + 0.022, -568.832, -565.316, 0.142, dust);
  // Mc Dougall Lane now crosses this entire lot. Its surveyed asphalt
  // and the two trimmed court edges are emitted by paving and yards.
  B(134.009, -590.661, 0.104, 141.071, -544.539, 0.138, tar);
  B(158.916, -592.404, 0.086, 178.778, -588.833, 0.143, chip);
  for (let x = 159.211; x < 178.113; x += 1.127) roofPanel(x, x + 0.288, -592.442, -588.837, 0.146, grey);
  for (const x of [159.619, 176.184]) {
    B(x - 0.547, -591.818, 0.147, x + 0.538, -590.73, 0.722, concrete);
    B(x - 0.503, -591.774, 0.712, x + 0.489, -590.761, 0.738, dust);
    florist(x, -591.255, 0.737, 5, true);
    block(x - 0.539, -591.812, x + 0.535, -590.73);
  }
}

// The tall QRC mass has a green roof wrapped around a lower mechanical
// well. The little offset on its west edge belongs to the retained mill.
// OID 137128 is part of the roof, not an additional tower.
export function qrcTop(r, h) {
  const pit = [
    [206.62, -580.07],
    [206.47, -559.21],
    [195.91, -559.3],
    [196.06, -580.17],
  ];
  const z = 67.1,
    meadow = paint(0x827f49, 0.0217);
  const cv = (ring) => ring.map(([x, y]) => new Vector2(x, y));
  const pts = [...r, ...pit].map(([x, y]) => v(x, y, h));
  for (const [a, b, c] of ShapeUtils.triangulateShape(cv(r), [cv(pit)])) quad(pts[a], pts[b], pts[c], pts[c], meadow);
  const base = pit.map(([x, y]) => v(x, y, z));
  quad(...base, chip);
  for (let i = 0; i < 4; i++) {
    const p = base[i],
      q = base[(i + 1) % 4];
    quad(p.add(v(0, 0, h - z)), q.add(v(0, 0, h - z)), q, p, dust);
    rod(p.add(v(0, 0, h - z + 0.041)), q.add(v(0, 0, h - z + 0.041)), 0.118, cream, 4);
  }
  B(198.118, -571.53, z, 203.042, -564.479, z + 1.871, grey);
  for (const y of [-569.741, -566.587]) {
    pole(200.58, y, z + 1.869, z + 2.072, 1.49, bracket, 14);
    for (let a = 0.19; a < 6.28; a += Math.PI / 4)
      rod(v(200.58, y, z + 2.089), v(200.58 + 1.413 * Math.cos(a), y + 1.413 * Math.sin(a), z + 2.089), 0.062, cast, 4);
  }
  B(181.46, -576.062, h, 187.528, -574.891, h + 0.422, chip);
  for (let i = 0; i < 5; i++) pole(181.975 + i * 1.254, -575.593, h + 0.416, h + 0.721, 0.341, slate, 7);
}
function packageUnit(x, y, z, w, d, top) {
  B(x, y, z, x + w, y + d, top, chip);
  for (let i = 0; i < 5; i++)
    panel(
      x + 0.108,
      x + w - 0.113,
      y - 0.006,
      z + 0.113 + ((top - z - 0.21) * i) / 5,
      z + 0.113 + ((top - z - 0.21) * (i + 0.613)) / 5,
      bracket,
    );
  const r = Math.min(w, d) * 0.309;
  pole(x + w * 0.5, y + d * 0.5, top - 0.021, top + 0.116, r, iron, 9);
  pole(x + w * 0.5, y + d * 0.5, top + 0.101, top + 0.233, r * 0.39, tin, 6);
}
export function richmondRoof(id, h) {
  if (id === 137121) {
    B(142.106, -586.702, h, 155.785, -555.661, 18.57, dust);
    B(141.202, -573.132, h, 144.68, -569.17, 24.9, red2);
    B(154.59, -588.779, h, 157.72, -586.551, 21, red2);
    B(141.112, -573.197, 24.867, 144.759, -569.087, 24.92, creamStone);
    packageUnit(145.492, -564.667, 18.57, 1.921, 3.857, 19.665);
  } else if (id === 137003) {
    B(112.538, -583.715, h, 115.43, -580.817, h + 1.064, red2);
    B(130.154, -554.769, h, 133.784, -549.623, h + 0.807, red);
    for (const [x, y] of [
      [128.374, -587.767],
      [119.081, -573.314],
      [117.042, -550.705],
    ])
      pole(x, y, h, h + 0.593, 0.183, tin, 7);
  } else if (id === 136456) {
    B(-199.514, -596.793, h, -179.874, -588.261, h + 1.305, dust);
    B(-193.75, -601.784, h, -184.721, -596.128, h + 1.673, grey);
    for (const y of [-602.731, -599.922]) packageUnit(-197.652, y, h, 2.353, 2.269, h + 1.452);
    for (const x of [-191.373, -188.12, -184.998]) pole(x, -591.579, h + 1.203, h + 1.997, 0.451, slate, 7);
  } else if (id === 136466) {
    B(-142.641, -549.53, h, -137.43, -543.373, h + 1.726, dust);
    packageUnit(-141.423, -560.568, h, 4.813, 4.327, h + 1.464);
    for (const y of [-541.119, -539.076]) packageUnit(-142.31, y, h, 1.413, 1.313, h + 0.851);
  } else if (id === 136497) {
    for (const x of [-130.498, -125.885]) packageUnit(x, -605.224, h, 2.074, 1.42, h + 0.862);
    B(-133.417, -590.733, h, -131.448, -586.834, h + 1.021, red2);
  } else if (id === 136559) {
    B(-195.951, -628.931, h, -181.534, -622.732, h + 1.572, dust);
    packageUnit(-181.104, -628.827, h, 2.675, 3.43, h + 1.318);
  } else if (id === 136558) {
    for (const x of [-166.242, -164.928])
      for (const y of [-630.115, -628.624, -627.15]) packageUnit(x, y, h, 1.123, 1.179, h + 1.232);
  } else if (id === 136440) {
    for (const x of [-249.118, -240.978, -233.342, -217.324, -202.129, -194.073, -185.859, -174.936]) {
      B(x - 2.713, -557.616, h, x + 2.669, -550.684, h + 0.835, dust);
      packageUnit(x - 0.867, -556.976, h + 0.836, 1.641, 1.276, h + 1.412);
      rail(x - 2.822, x + 2.837, -559.662, h + 0.018, 0.937, bracket, 0.21);
    }
  }
}
