// 66 Avenue, Yorkville Village and the current 138 Yorkville site.
// The leasing plan is used for order only. The five separate west-facing
// projections, loading bay, column strip and sawtooth terraces use massing.
import {
  B,
  M,
  X,
  Y,
  Z,
  v,
  quad,
  tri,
  span,
  place,
  rod,
  group,
  panel,
  terrace,
  plant,
  plate,
  grille,
  glazing,
  room,
  rect,
  perimeter,
  arch,
  opening,
  oriel,
  rail,
  pane,
  ash,
  iron,
  ink,
  clay,
  claret,
  bronze,
  brass,
  zinc,
  pewter,
  lead,
  stone,
  sand,
  linen,
  chalk,
  cream,
  lamp,
  emitter,
  pair,
  label,
  flowers,
  canopy,
  awning,
  fern,
  red,
  wine,
  brown,
  slate,
  oak,
  ironstone,
  ice,
  sea,
  concrete,
  curtain,
  lights,
} from './fabric.js';
import { returns } from './annex.js';
import { mall, sixtySix, sites, yorkville } from './plan.js';
const dark = new M(0x614337, 0.0215),
  pumice = new M(0x978774, 0.0212),
  amber = new M(0xffbd43, 0.34),
  window = new M(0x527579, 0.382),
  blue = new M(0x222d63, 0.36);
function spa() {
  group('劳瑟到埃尔金 · 66 Avenue Road / SpaMedica');
  perimeter(sixtySix, (w, i) => {
    if (i === 7) room(0, w, 3.823, 'SPAMEDICA', 'care', dark, ink, 5, 2, cream);
    else if (i === 13) {
      room(0, w, 3.823, '66', 'desk', dark, ink, 3, 1);
      canopy(0, w, 0, 3.54, 2.143, ink);
      for (let u of [0.323, w - 0.321]) rod(v(u, -1.971, 0.16), v(u, -1.971, 3.51), 0.066, ink);
    } else if (i === 17) {
      room(0, 8.42, 3.823, 'NOVO SPA', 'care', brown, ink, 4, 1);
      room(8.42, 16.33, 3.823, '', 'desk', dark, null, 3, 1);
      room(16.33, w, 3.823, '', 'desk', dark, null, 4, 1);
      for (let x of [0.23, 8.64, 16.55]) awning(x, x + 7.51, 0, 3.104, 0.883, ink);
    } else if (i === 19) room(0, w, 3.823, '', 'desk', dark, null, 6, 2);
    else if (i === 22) {
      grille(0, 7.12, 0.156, 0.151, 3.823, iron);
      room(7.12, w, 3.823, '', 'desk', brown, null, 4, 0);
    } else if (i === 4 || i === 9 || i === 24)
      room(0, w, 3.823, '', 'desk', dark, null, Math.ceil(w / 2.316), 2);
    else if (w > 4.38) returns(w, 0.084, 3.823, 1, dark);
    else panel(0, w, 0, 0.127, 3.823, dark);
    if (w < 2.68) {
      panel(0, w, 0, 3.823, 16.26, dark);
      return;
    }
    const count = Math.max(1, Math.round(w / 4.24));
    for (let j = 0; j < 4; j++) {
      const z = 3.823 + j * 3.109;
      const band = j === 2 ? 0.538 : 0.804;
      panel(0, w, 0, z, z + band, dark);
      for (let a = 0; a < count; a++) {
        const l = (w * a) / count,
          r = (w * (a + 1)) / count;
        pane(
          l + 0.057,
          r - 0.057,
          z + band,
          z + 3.109,
          Math.ceil((r - l) / 1.175),
          bronze,
          0,
          j + a,
          1.1,
          0.55,
        );
        B(l - 0.072, -0.159, z, l + 0.072, 0.219, z + 3.109, brown);
        if (i === 7 || i === 19) B(l + 0.11, -0.098, z + 0.084, r - 0.11, 0.083, z + band - 0.112, iron);
      }
      if (i === 5 || i === 21 || i === 4 || i === 22) {
        B(0, -1.106, z, w, 0.083, z + 0.147, dark);
        rail(0, w, -1.036, z + 0.16, 0.974, iron, true);
      }
    }
  });
  terrace(sixtySix, 16.26, bronze);
  plant(894.23, 933.58, 16.26, 11.941, 27.416, 1.47);
  plant(899.25, 968.23, 16.26, 5.897, 6.33, 1.23);
  // Sloping metal-and-glass hoods at both end terraces and the central clerestory.
  for (const [x, y, z, w, d, rise] of [
    [899, 989, 6.81, 17.38, -3.28, 2.16],
    [900, 903.7, 6.81, 16.37, 3.28, 2.16],
    [899.94, 949.9, 16.36, 14.61, -6.92, 3.41],
  ]) {
    const n = Math.ceil(w / 1.467);
    for (let i = 0; i < n; i++) {
      const l = x + (w * i) / n,
        b = x + (w * (i + 1)) / n;
      quad(v(l, y, z), v(b, y, z), v(b, y + d, z + rise), v(l, y + d, z + rise), glazing(-8));
      rod(v(l, y, z), v(l, y + d, z + rise), 0.061, pewter, 6);
      rod(v(l, y + d, z + rise), v(l, y + d, z - 0.069), 0.059, pewter, 6);
    }
    rod(v(x, y, z), v(x + w, y, z), 0.078, zinc, 7);
    rod(v(x, y + d, z + rise), v(x + w, y + d, z + rise), 0.078, zinc, 7);
  }
}
function garage(w, exit = false) {
  const m = exit ? linen : ink;
  B(0, -0.182, 3.319, w, 6.82, 4.871, m);
  for (let x of [0, w - 0.231]) B(x, -0.164, 0.104, x + 0.231, 6.843, 3.428, m);
  panel(0.213, w - 0.213, 6.686, 0.148, 3.356, ironstone);
  for (let j = 0; j < 6; j++) {
    B(0.22, 1.117 * j, 0.087, w - 0.22, 1.117 * j + 1.115, 0.184, concrete);
    B(0.61, j + 0.063, 3.273, w - 0.61, j + 0.219, 3.315, lamp);
  }
  for (let x of [0.618, w - 0.618]) {
    for (let j = 0; j < 7; j++)
      rod(v(x, 0.113, 0.172 + j * 0.157), v(x, 0.113, 0.328 + j * 0.157), 0.082, j % 2 ? ink : amber, 10);
  }
  if (exit) label('VEHICLE EXIT', w * 0.5, -0.212, 3.746, w - 0.54, 0.332, ink);
  else {
    label('PARK', w * 0.5, -0.211, 3.974, w - 0.6, 0.552, chalk);
    label('YORKVILLE VILLAGE', w * 0.5, -0.217, 3.523, w - 0.56, 0.247, pewter);
    B(w - 0.216, -0.17, 2.67, w - 0.102, 0.132, 4.859, ink);
    B(w - 0.265, -1.046, 3.936, w - 0.114, 0.064, 4.806, ink);
    place(v(w - 0.086, -0.53, 4.096), Y, () => label('P', 0, 0, 0, 0.52, 0.515));
  }
  for (let x = 0.312; x < w - 0.342; x += 0.393) B(x, -0.197, 3.312, x + 0.185, -0.178, 3.442, amber);
}
function westMall() {
  group('约克维尔村 · 77 and 87 Avenue / Whole Foods Market');
  const upper = [
    [971.3, 935.49],
    [974.44, 929.99],
    [983.29, 935.06],
    [978.23, 947.71],
    [975.71, 956.86],
    [973.88, 967.65],
    [973.2, 978.07],
    [973.68, 989.41],
    [976.23, 1004.03],
    [980.56, 1017.65],
    [984.31, 1025.92],
    [975.76, 1030.99],
    [972.3, 1024.9],
    [959.29, 1024.82],
    [959.35, 1029.82],
    ...mall.slice(5, 23),
    [951.92, 932.37],
    [953.64, 930.82],
    [957.06, 930.98],
    [959.07, 932.96],
    [959.49, 935.53],
  ];
  perimeter(mall, (w, i) => {
    if (i === 0) {
      panel(0, w, 0, 0.081, 12.2, pumice);
      return;
    }
    if (i === 8) garage(w, true);
    else if (i === 10) {
      room(0, w, 4.87, 'WHOLE FOODS MARKET', 'market', pumice, null, 7, 5, chalk, 0, 0.531);
      panel(0.28, w - 2.21, -0.047, 0.32, 1.446, new M(0x9bbdb5, 0.219));
      for (let j = 0; j < 9; j++)
        rod(
          v(0.71 + j * 0.37, -0.052, 0.51 + (j % 3) * 0.268),
          v(0.71 + j * 0.37, -0.058, 0.51 + (j % 3) * 0.268),
          0.111 + 0.039 * (j % 3),
          j % 2 ? wine : chalk,
          12,
        );
    } else if (i === 12) {
      room(0, 7.533, 4.871, '87 AVENUE ROAD', 'desk', ironstone, ink, 4, 2, chalk, 0, 0.241);
      room(7.533, w, 4.871, 'VIA CAVOUR', 'fashion', linen, null, 3, 2, ink);
      rod(v(3.67, -0.218, 4.214), v(3.67, -0.264, 4.214), 0.566, fern, 24);
      label('WHOLE', 3.67, -0.278, 4.23, 0.942, 0.154);
      label('FOODS', 3.67, -0.278, 4.027, 0.938, 0.172);
      for (let x of [8.006, w - 0.636]) flowers(x, -0.415, 1.33);
    } else if (i === 14) {
      room(0, w, 4.87, '77', 'desk', stone, null, 5, 2, ink);
      awning(0.53, w - 0.54, 0, 3.923, 2.083, ink);
      label('77', w * 0.5, -2.122, 3.727, 0.511, 0.17, chalk);
      for (let q of [0.471, w - 0.481]) flowers(q, -0.733, 1.153, fern);
    } else if (i === 16) {
      room(0, 5.92, 4.871, '', 'empty', pumice, null, 3, 1);
      grille(0.22, 5.68, -0.137, 0.286, 3.997, zinc);
      place(v(5.92, 0), X, () => garage(w - 5.92));
      flowers(5.59, -0.524, 0.908, cream);
    } else if (i === 18) {
      room(0, w, 4.871, 'SUPERNATURAL', 'care', pewter, null, 6, 4, ink);
      for (let j = 0; j < 3; j++) {
        B(4.28 + j * 0.073, 0.71, 0.414, 6.51 - j * 0.074, 1.71, 0.54 + j * 0.331, j % 2 ? linen : oak);
      }
      for (let i = 0; i < 12; i++)
        rod(
          v(2.067 + i * 0.182, 0.889, 1.222),
          v(2.067 + i * 0.182, 0.889, 1.517),
          0.078,
          i % 3 ? chalk : fern,
          6,
        );
    } else if (i === 20 || i === 23) {
      room(0, w, 4.871, i === 20 ? 'GALERIE DE BELLEFEUILLE' : '', 'art', linen, null, 4, 2, ink, 0, 0.282);
    } else if (i === 1 || i === 2) {
      returns(w, 0.108, 4.871, 1, stone, Math.round(w / 3.46), 1);
    } else {
      pane(0.047, w - 0.047, 0.239, 4.866, Math.max(1, Math.round(w / 1.88)), zinc);
      B(0, -0.033, 0.109, w, 0.143, 0.253, ironstone);
    }
    B(-0.031, -0.556, 4.863, w + 0.031, 0.492, 5.289, pewter);
    B(0, -0.363, 4.809, w, 0.028, 4.849, iron);
    returns(w, 5.284, 12.2, 2, pumice, Math.max(1, Math.round(w / 3.52)), 2);
  });
  terrace(mall, 12.2, pewter);
  perimeter(upper, (w, i) => {
    const back = i < 13;
    for (let j = 0; j < 6; j++) {
      const z = 12.2 + j * 3,
        depth = back ? 0.911 : 0.247;
      B(0, -depth, z, w, 0.116, z + 0.339, j === 0 || j === 5 ? linen : concrete);
      pane(0.051, w - 0.051, z + 0.339, z + 2.998, Math.ceil(w / 1.732), zinc, 0, i + j, 1.262, 0.631);
      if (back) rail(0, w, -0.861, z + 0.354, 0.989, zinc, true);
      else if (w > 2.31 && j % 3 === 0) B(0, -0.127, z + 0.348, w, 0.07, z + 0.84, ice);
    }
    B(-0.067, -0.231, 12.2, 0.069, 0.265, 30.2, linen);
  });
  terrace(upper, 30.2, lead);
  plant(962.2, 950.3, 30.2, 7.49, 39.74, 1.48);
  for (let j = 0; j < 3; j++) plant(986.73, 939.37 + j * 31.13, 12.2, 15.81, 7.68, 1.38);
  for (let j = 0; j < 8; j++)
    for (let i = 0; i < 5; i++) {
      const x = 1006.27 + i * 3.25,
        y = 939.38 + j * 10.16;
      B(x, y, 12.2, x + 3.16, y + 7.44, 12.438, lead);
      quad(
        v(x, y, 12.49),
        v(x + 3.16, y, 12.49),
        v(x + 3.16, y + 7.44, 13.48),
        v(x, y + 7.44, 13.48),
        window,
      );
    }
}
function fiftyFive() {
  group('约克维尔村南楼 · 55 Avenue / Equinox');
  perimeter(yorkville, (w, i) => {
    if (i === 3) {
      room(0, 8.12, 4.876, '', 'art', linen, null, 4, 2);
      room(8.12, 20.04, 4.876, 'EQUINOX', 'fashion', pewter, null, 5, 3, ink, 0, 0.561);
      room(20.04, 35.89, 4.876, '55 AVENUE ROAD', 'desk', iron, null, 7, 3, chalk);
      room(35.89, w, 4.876, '', 'empty', iron, null, 6, 2);
      B(20.63, -0.197, 4.736, 35.86, 0.297, 5.47, blue);
      B(0, -0.766, 4.87, w, 0.067, 5.328, pewter);
      B(20.63, -0.799, 4.864, 35.86, -0.681, 5.341, blue);
      B(0, -0.187, 5.382, w, 0.268, 6.789, iron);
      pane(0.15, w - 0.15, 6.789, 11.31, 24, zinc);
      for (let j = 0; j <= 12; j++)
        B((j * w) / 12 - 0.064, -0.084, 5.332, (j * w) / 12 + 0.064, 0.17, 11.3, zinc);
      for (const x of [2.02, 3.36, 4.88]) flowers(x, -0.629, 1.038, fern);
      B(3.719, -3.371, 6.671, 15.67, 0.134, 6.937, zinc);
      pane(3.801, 15.51, 6.92, 10.78, 5, pewter, -3.431, 0, 3.561);
      for (const x of [3.73, 15.6]) place(v(x, -3.401), Y, () => pane(0, 3.412, 6.921, 10.787, 2, zinc));
    } else returns(w, 0.09, 11.43, 3, concrete, Math.ceil(w / 4.181), 2);
  });
  terrace(yorkville, 11.43, lead);
  // Stepped setbacks of the former Hazelton Lanes on both sides of the court.
  for (const [base, d] of [
    [953.13, 1],
    [1040.12, -1],
  ]) {
    let z = 11.43;
    for (const [k, h] of [14, 16.92, 19.8, 22.74, 25.62, 27.38].entries()) {
      const e = base + d * 1.52 * k,
        r = base + d * (20.66 - 1.44 * k);
      const p = rect(Math.min(e, r), 875.08, Math.max(e, r), 925.36);
      perimeter(p, (w, i) => {
        returns(w, z, h, 1, stone, Math.max(1, Math.round(w / 3.56)), 2);
        if (i % 2) rail(0.03, w - 0.03, -0.622, z + 0.161, 1.04, iron, true);
      });
      terrace(p, h, pewter);
      z = h;
    }
    plant(Math.min(base + d * 10.11, base + d * 15.33), 892.28, z, 4.716, 14.97, 2.41);
  }
  for (let x = 980; x < 1013; x += 4.3)
    for (let y = 881; y < 915; y += 8.62) {
      B(x, y, 11.43, x + 4.11, y + 8.33, 11.71, ash);
      quad(
        v(x, y, 11.72),
        v(x + 4.11, y, 11.72),
        v(x + 4.11, y + 8.33, 13.215),
        v(x, y + 8.33, 13.215),
        glazing(-7),
      );
    }
}
// Clip 53 at 1373–1379. Removable wire panels with scrim banners, a
// visible mesh skirt and a narrow precast base. No developer render texture.
function yorkvilleFence(w) {
  const n = 15,
    pitch = w / n;
  B(0, -0.134, 0.13, w, 0.14, 0.325, concrete);
  for (let j = 0; j < n; j++) {
    const a = j * pitch,
      b = a + pitch,
      x = (a + b) * 0.5;
    for (const q of [a + 0.028, b - 0.028]) {
      rod(v(q, 0, 0.299), v(q, 0, 2.489), 0.027, iron, 6);
      B(q - 0.061, -0.097, 0.319, q + 0.061, 0.106, 0.364, zinc);
      for (const z of [0.547, 1.847, 2.32]) B(q - 0.041, -0.051, z, q + 0.041, 0.043, z + 0.064, zinc);
    }
    for (const z of [0.381, 2.413]) rod(v(a, 0, z), v(b, 0, z), 0.021, zinc, 6);
    for (let q = a + 0.056; q < b - 0.045; q += 0.094) panel(q, q + 0.007, -0.012, 0.382, 2.414, iron);
    for (let z = 0.43; z < 2.41; z += 0.117) panel(a + 0.03, b - 0.03, -0.015, z, z + 0.007, iron);
    if (j === 3) {
      panel(a + 0.09, x, -0.037, 1.514, 2.311, new M(0xa0c834, 0.305));
      label('GATE 1', a + 0.804, -0.052, 1.781, 1.196, 0.202, ink);
      panel(a + 0.18, x, -0.039, 0.567, 1.466, chalk);
      panel(a + 0.181, x, -0.043, 1.173, 1.464, red);
      label('DANGER', a + 0.836, -0.057, 1.253, 1.011, 0.128, chalk);
      continue;
    }
    if (j === 0 || j === 6) continue;
    panel(a + 0.061, b - 0.061, -0.023, 0.593, 2.369, j % 3 === 1 || j === 13 ? chalk : linen);
    if (j === 13) {
      label('EVERY DETAIL SPEAKS TO', x, -0.041, 1.625, 2.49, 0.138, iron);
      label('A LIFE WELL LIVED', x, -0.041, 1.287, 2.06, 0.149, iron);
      label('GREYBROOK', x, -0.041, 0.857, 1.168, 0.103, iron);
    } else if (j === 10 || j === 4) {
      label('DEVELOPED WITH INTENTION', x, -0.043, 1.547, 2.518, 0.137, iron);
      label('138 YORKVILLE', x, -0.043, 1.023, 2.13, 0.143, iron);
    } else if (j % 3 === 1) {
      label('138', x, -0.042, 1.392, 1.74, 0.511, iron);
      label('YORKVILLE', x, -0.042, 1.064, 1.348, 0.147, iron);
    } else {
      panel(a + 0.073, b - 0.073, -0.033, 0.647, 0.977, stone);
      for (let k = 0; k < 4; k++) {
        const q = a + 0.139 + 0.679 * k;
        panel(q, q + 0.61, -0.033, 0.989, 2.286, j % 2 ? stone : pumice);
        panel(q + 0.091, q + 0.552, -0.038, 1.088, 1.988, j % 2 ? linen : concrete);
      }
    }
  }
}
function works() {
  group('约克维尔一三八号施工现场 · 138 Yorkville / March 2026');
  const [x, y, u, t] = sites[4],
    p = rect(x, y, u, t);
  perimeter(p, (w, i) => {
    if (i === 3) return yorkvilleFence(w);
    for (let j = 0; j < w; j += 2.598) {
      const b = Math.min(w, j + 2.571);
      B(j, -0.081, 0.164, b, 0.085, 2.67, chalk);
      B(j - 0.029, -0.11, 0.134, j + 0.041, 0.073, 2.711, zinc);
      if (j === 0 || (j > 14 && j < 17)) label('138', j + 1.222, -0.128, 0.986, 1.92, 0.611, ink);
    }
    if (i === 0)
      for (let j = 1.529; j < w; j += 6.12) {
        const x = j;
        for (let k = 0; k < 6; k++)
          rod(
            v(x, -0.592, 0.17 + k * 0.155),
            v(x, -0.592, 0.325 + k * 0.155),
            0.255 - k * 0.012,
            k % 2 ? ink : new M(0xde6130, 0.32),
            12,
            0.243 - k * 0.012,
          );
      }
  });
  for (let j = 0; j < 2; j++) {
    const z = 0.195 + j * 4.738;
    B(x + (j ? 12 : 1.135), y + (j ? 21 : 1.41), z, u - 0.614, t - 0.527, z + 0.36, concrete);
    for (let a = x + 2; a < u - 0.61; a += 7.6)
      for (let b = y + 2; b < t - 0.526; b += 6.26) {
        if (a < x + 12 || b < y + 21) continue;
        B(a - 0.306, b - 0.313, z + 0.366, a + 0.301, b + 0.313, z + 4.742, j ? concrete : ash);
        if (j)
          for (const k of pair)
            rod(v(a + 0.17 * k, b, z + 4.741), v(a + 0.17 * k, b, z + 5.643), 0.039, brown, 5);
      }
  }
  for (let j = 2; j < 4; j++)
    B(x + 12.06, y + 3.49 + j * 10.26, 9.67, u - 5.61, y + 3.93 + j * 10.26, 9.991, oak);
  const neighbour = rect(...sites[5]);
  perimeter(neighbour, (w, i) => {
    if (i === 0) room(0, w, 4.586, '', 'empty', sand, lead, Math.ceil(w / 2), 8);
    else returns(w, 0.137, 4.586, 1, stone);
    returns(w, 4.586, 12.63, 2, sand);
  });
  terrace(neighbour, 12.63);
  for (const [p, z, h, k] of [
    [rect(1014.69, 835.25, 1064.7, 864.51), 12.63, 29.84, 5],
    [rect(1017.7, 841.84, 1057.7, 861.47), 29.84, 34.21, 1],
  ]) {
    perimeter(p, (w, i) => returns(w, z, h, k, stone, Math.ceil(w / 3.63), 1));
    terrace(p, h, lead);
  }
  plant(1023.83, 844.29, 34.21, 31.32, 12.718, 4.41);
}
export function village() {
  spa();
  westMall();
  fiftyFive();
  works();
}
