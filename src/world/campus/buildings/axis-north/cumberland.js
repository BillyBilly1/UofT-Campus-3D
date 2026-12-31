// Prince Arthur / Cumberland / Yorkville corners. See the principal apron
// in clip 53 at 1397–1475. The passage under the hotel is open to both ends.
import { hyattFront } from '../charles/hyatt-layout.js';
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
import { hyattColumns, cumberland as podium, plaza, sites } from './plan.js';
const basalt = new M(0x3b3533, 0.32),
  grey = new M(0x545051, 0.0212),
  matte = new M(0x282628, 0.284),
  aluminium = new M(0xb6babe, 0.42),
  darkGlass = new M(0x455461, 0.314),
  spandrel = new M(0x596f7b, 0.404),
  muted = new M(0x846f61, 0.39),
  satin = new M(0xc7b99a, 0.38);
function park() {
  group('柏悦北廊与莫顿牛排馆 · Park Hyatt / Morton’s The Steakhouse');
  const { start: y0, end: y1 } = hyattFront;
  // Field film 53 at 1466 s shows a lit cove behind the column line,
  // broad highlights on the piers and a lighter granite floor.
  const soffit = new M(0x827566, 0.38),
    pier = new M(0x766962, 0.36),
    tile = new M(0x99938b, 0.0212);
  B(922.43, y0, 4.267, 926.48, y1, 4.983, soffit);
  B(925.016, y0, 4.136, 925.107, y1, 4.271, satin);
  B(924.961, y0, 4.153, 925.021, y1, 4.248, new M(0xffdfac, 1.76));
  for (let y = y0 + 0.38; y < y1 - 0.2; y += 1.913) {
    B(923.076, y, 4.257, 924.938, y + 0.017, 4.268, muted);
    emitter(v(924.04, y, 4.079), 4.51, 31.5, 0xffecd2, 2);
  }
  B(922.84, y0, 0.102, 926.39, y1, 0.204, tile);
  for (let x = 923.139; x < 926.4; x += 0.842) B(x, y0, 0.205, x + 0.011, y1, 0.21, ash);
  for (let y = y0; y < y1; y += 1.384) B(922.998, y, 0.204, 926.38, y + 0.011, 0.211, ash);
  B(925.152, y0, 4.251, 925.211, y1, 4.269, lamp);
  for (const y of hyattColumns) {
    B(925.17, y - 0.45, 0.153, 926.24, y + 0.45, 4.429, pier);
    B(925.135, y - 0.486, 0.139, 926.282, y + 0.489, 0.377, matte);
    for (const z of [0.467, 3.127, 4.127]) B(925.162, y - 0.457, z, 926.247, y + 0.457, z + 0.009, iron);
    B(925.66, y - 0.464, 0.356, 925.678, y + 0.461, 4.26, iron);
    for (const d of pair) {
      B(925.137, y + d * 0.441 - 0.009, 0.371, 925.171, y + d * 0.441 + 0.009, 4.257, muted);
      B(925.154, y + d * 0.454 - 0.013, 0.371, 925.194, y + d * 0.454 + 0.013, 4.257, satin);
    }
    emitter(v(924.872, y + 1.32, 4.014), 7.061, 56, 0xffd7a3, 2);
  }
  place(v(hyattFront.x, y0), Y, () => {
    for (let i = 0; i < hyattColumns.length - 1; i++) {
      const a = i ? hyattColumns[i] - y0 : 0,
        b = i === hyattColumns.length - 2 ? y1 - y0 : hyattColumns[i + 1] - y0;
      if ([2, 3, 5, 7].includes(i)) {
        const k = Math.round((b - a) / 1.27);
        for (let j = 0; j < k; j++)
          B(
            a + ((b - a) * j) / k,
            0.004,
            0.145,
            a + ((b - a) * (j + 1)) / k - 0.012,
            0.14,
            4.267,
            j % 3 ? basalt : grey,
          );
        panel(a, b, 0.159, 0.114, 4.356, ink);
      } else {
        room(a, b, 4.263, '', i < 2 ? 'care' : i > 7 ? 'diner' : 'empty', matte, null, 4, 1, cream, 0, 0.31, 0, hyattFront.depth);
        if (i === 0) {
          panel(0.45, b - 0.35, -0.012, 0.45, 2.336, new M(0x83948a, 0.28));
          label('BY DR. ASARIA', b * 0.5, -0.027, 1.759, 3.07, 0.202, ink);
          label('SURGICAL STUDIO', b * 0.5, -0.033, 1.243, 2.239, 0.115, ink);
        }
      }
      for (let j = a + 0.36; j < b; j += 1.914) rod(v(j, -1.14, 4.229), v(j, -1.14, 4.267), 0.056, lamp, 8);
    }
    for (let j = 0; j < 6; j++) {
      const lo = 54.433 + j * 3.94;
      B(lo, -3.37, 4.894, lo + 0.292, -3.016, 7.71, grey);
      pane(lo + 0.21, lo + 3.86, 5.212, 7.28, 2, iron, -3.534, j, 1.134, 0.53);
    }
  });
  span([hyattFront.x, y1], [881.11, y1], (w) => {
    room(0, 6.23, 4.266, '', 'diner', basalt, null, 3, 1);
    for (let x of [2.168, 3.136, 4.085]) B(x - 0.051, -0.094, 0.179, x + 0.051, 0.34, 3.115, basalt);
    for (let z of [0.338, 2.636, 2.974]) B(2.188, -0.124, z, 4.111, 0.199, z + 0.102, satin);
    for (let x of [2.919, 3.32]) rod(v(x, -0.206, 0.862), v(x, -0.206, 1.788), 0.024, brass, 7);
    B(0.33, -0.631, 3.108, 5.778, 0.03, 4.134, ink);
    label("MORTON'S", 3.066, -0.643, 3.512, 4.86, 0.476, chalk);
    label('THE STEAKHOUSE', 3.066, -0.645, 3.247, 3.21, 0.166, cream);
    for (const x of [0.299, 5.841]) {
      B(x - 0.068, -0.13, 3.102, x + 0.068, 0.15, 3.976, brass);
      rod(v(x, -0.174, 3.329), v(x, -0.174, 3.747), 0.081, lamp, 8);
    }
    for (let i = 0; i < 6; i++) {
      const a = 6.23 + ((w - 6.23) * i) / 6,
        b = 6.23 + ((w - 6.23) * (i + 1)) / 6;
      room(a, b, 4.26, '', 'diner', basalt, null, 3, i === 4 ? 0 : -1);
      B(a - 0.137, -0.187, 0.081, a + 0.187, 0.47, 7.72, grey);
    }
    for (let i = 0; i < 7; i++) {
      const a = (w * i) / 7,
        b = (w * (i + 1)) / 7;
      panel(a, b, 0, 4.26, 4.877, basalt);
      panel(a, a + 0.318, 0, 4.877, 7.716, basalt);
      panel(b - 0.318, b, 0, 4.877, 7.716, basalt);
      pane(a + 0.318, b - 0.318, 4.877, 7.161, 3, bronze);
      panel(a + 0.318, b - 0.318, 0, 7.161, 7.716, basalt);
    }
  });
  B(922.951, 751.091, 4.969, 926.33, 751.39, 7.71, basalt);
  plant(889.162, 733.26, 51, 21.88, 11.41, 2.379, concrete);
  for (const x of [885.991, 912.41])
    for (let k = 0; k < 3; k++) B(x + k * 0.45, 738.9, 51, x + k * 0.45 + 0.278, 746.9, 51.214, iron);
}
function renaissance() {
  group('坎伯兰台地 · Renaissance Plaza / west stairs');
  // The existing Renaissance facade starts at x=957. These are the lower
  // western risers on the Avenue side, not a second tower.
  const p = rect(952.14, 701.63, 956.93, 718.37);
  perimeter(p, (w, i) => {
    if (i === 3) room(0, w, 4.96, '', 'desk', linen, null, 7, 2);
    else if (i !== 1) curtain(0, w, 0, 0.19, 4.96, 3, 1, []);
    if (i !== 1) returns(w, 4.96, 44.01, 11, linen, Math.round(w / 3.34), 1);
  });
  terrace(p, 44.01, cream);
  B(952.014, 701.69, 4.951, 956.861, 718.49, 5.383, stone);
}
function plazaTower() {
  group('约克维尔广场与画廊 · 155 Yorkville / Yorkville Plaza');
  perimeter(plaza, (w, i) => {
    if (i === 7) {
      room(0, 7.053, 4.922, '', 'empty', pewter, null, 3, 1);
      room(7.053, 15.593, 4.922, '', 'empty', aluminium, null, 4, 2);
      room(15.593, w, 4.922, '', 'empty', aluminium, null, 2, 1);
      for (let x of [0.36, 8.04, 15.96]) {
        B(x, -0.053, 0.739, x + 2.574, 0.032, 3.273, chalk);
        label('RETAIL', x + 1.29, -0.071, 2.27, 2.201, 0.417, ink);
        label('FOR LEASE', x + 1.29, -0.071, 1.421, 2.145, 0.295, ink);
        panel(x, x + 2.574, -0.073, 0.737, 1.093, red);
        panel(x, x + 2.574, -0.078, 3.271, 4.032, chalk);
        const navy = new M(0x21568a, 0.31);
        panel(x - 0.12, x + 2.64, -0.236, 5.356, 9.796, navy);
        panel(x + 0.011, x + 2.493, -0.244, 7.452, 9.671, x > 14 ? muted : spandrel);
        label('RETAIL', x + 1.278, -0.261, 6.61, 2.14, 0.304, chalk);
        label('FOR LEASE', x + 1.278, -0.261, 6.097, 2.16, 0.225, chalk);
      }
    } else if (i === 5) {
      room(0, 8.48, 4.922, 'STK', 'diner', ink, null, 4, 1, chalk, 0, 0.447);
      room(8.48, 17.5, 4.922, 'LUMAS', 'art', chalk, null, 4, 1, ink);
      room(17.5, w, 4.922, '', 'empty', linen, null, 4, 2);
      canopy(1.28, 6.44, 0, 3.751, 1.878, ink);
    } else if (i === 0 || i === 4 || i === 6 || i === 2) curtain(0, w, 0, 0.167, 4.928, 2, 1, []);
    else room(0, w, 4.925, '', 'desk', linen, null, Math.round(w / 2.161), 1);
    returns(w, 4.91, 10.396, 1, linen, Math.max(1, Math.round(w / 3.782)), 2);
    B(0, -0.091, 10.389, w, 0.214, 10.88, linen);
    B(-0.093, -0.261, 10.859, w + 0.092, 0.238, 11.26, stone);
    for (let a = 0; a < w; a += 3.696) B(a - 0.101, -0.218, 4.89, a + 0.101, 0.255, 10.427, pewter);
    const n = i % 2 === 0 ? 1 : Math.round(w / 3.13);
    for (let j = 0; j < 28; j++) {
      const z = 11.26 + (j * (90.97 - 11.26)) / 28,
        t = z + (90.97 - 11.26) / 28;
      const pitch = w / n;
      for (let k = 0; k < n; k++) {
        const a = pitch * k,
          b = pitch * (k + 1);
        panel(a, b, 0, z, z + 0.643, j % 7 === 0 ? muted : spandrel);
        pane(a + 0.047, b - 0.053, z + 0.643, t, k % 2 === 0 ? 2 : 3, aluminium, 0, j + k, 0.951, 0.744);
      }
      B(0, -0.079, z, w, 0.086, z + 0.058, pewter);
    }
    for (let i = 0; i <= n; i++) B((i * w) / n - 0.062, -0.184, 11.26, (i * w) / n + 0.062, 0.218, 90.97, aluminium);
  });
  terrace(plaza, 90.97, pewter);
  const top = rect(959.79, 783.33, 980.96, 808.08);
  perimeter(top, (w) => {
    grille(0, w, 0, 90.97, 97.68, pewter);
    B(-0.065, -0.13, 90.96, 0.066, 0.182, 97.679, ice);
  });
  terrace(top, 97.68, lead);
  plant(963.87, 787.49, 97.68, 13.21, 17.84, 1.35);
}
// West podium, clip 53 at 1418, 1424 and 1427. There is no legible
// store name on this frontage. Keep the limestone, vent and clipped plants.
function podiumWall(w) {
  const seam = new M(0x92877f, 0.0212);
  const ashlar = [0xccc0af, 0xc9bbaa, 0xc4b8a7, 0xcabcae].map((c) => new M(c, 0.0212));
  B(-0.02, -0.321, 0.104, 10.063, 0.27, 11.275, seam);
  for (let j = 0; j < 15; j++) {
    const z = 0.23 + j * 0.733;
    for (let k = 0; k < 8; k++) {
      const x = k * 1.257;
      B(x, -0.363, z, x + 1.245, -0.311, z + 0.72, ashlar[(j * 3 + k + j * k) % 4]);
    }
  }
  grille(0.034, 1.509, -0.381, 0.239, 11.224, aluminium);
  B(10.034, -0.417, 0.162, 10.182, 0.318, 11.258, aluminium);
  grille(5.27, 6.78, -0.406, 0.213, 1.31, iron);
  for (const x of [2.49, 5.63, 8.85]) {
    B(x - 0.116, -0.469, 3.31, x + 0.116, -0.327, 3.591, stone);
    B(x - 0.089, -0.461, 3.577, x + 0.089, -0.367, 3.613, lamp);
    B(x - 0.083, -0.451, 3.297, x + 0.084, -0.367, 3.315, lamp);
  }
  room(10.14, w, 5.374, '', 'empty', iron, null, 7, -1);
  for (let i = 0; i <= 7; i++) {
    const x = 10.186 + ((w - 10.236) * i) / 7;
    B(x - 0.056, -0.184, 0.173, x + 0.052, 0.113, 11.129, aluminium);
    B(x - 0.028, -0.219, 0.221, x + 0.023, -0.174, 11.114, zinc);
  }
  // The upper glass strip and the ground-floor bulkhead read as one
  // framed opening. There is a second line of screens behind the glazing.
  B(10.172, -0.17, 4.577, w, 0.173, 5.434, aluminium);
  for (let x = 10.39; x < w - 0.08; x += 0.42) {
    B(x, 2.82, 0.25, x + 0.084, 3.018, 4.379, muted);
    B(x, 2.741, 4.293, x + 0.089, 3.118, 4.433, brass);
  }
  B(10.31, -1.278, 0.136, w - 0.183, -0.077, 0.583, ashlar[2]);
  const hedge = [0x415135, 0x4d6138, 0x516639, 0x5b6a42, 0x475635].map((c) => new M(c, 0.302));
  for (let j = 0; j < 31; j++) {
    const x = 10.73 + j * 0.468;
    rod(v(x, -0.71, 0.56), v(x, -0.71, 1.076), 0.467, hedge[j % 5], 8, 0.462);
    rod(v(x, -0.71, 1.071), v(x, -0.71, 1.216 + Math.sin(j * 2) * 0.056), 0.462, hedge[(j + 2) % 5], 8, 0.228);
  }
  for (const x of [10.94, 22.413]) {
    rod(v(x, -0.814, 0.45), v(x, -0.814, 1.417), 0.061, bronze, 7);
    for (const [z, h, r, t] of [
      [1.265, 1.613, 0.206, 0.755],
      [1.611, 2.072, 0.755, 0.725],
      [2.071, 2.395, 0.725, 0.283],
    ])
      rod(v(x, -0.814, z), v(x, -0.814, h), r, hedge[2], 12, t);
    for (let i = 0; i < 18; i++) {
      const a = i * 2.4,
        z = 1.58 + i * 0.038;
      const p = v(x + Math.cos(a) * 0.608, -0.814 + Math.sin(a) * 0.608, z);
      rod(p, p.add(Z.scale(0.151)), 0.206, hedge[i % 5], 6, 0.134);
    }
  }
}
function condominium() {
  group('坎伯兰塔 · The Cumberland / 188 and 200 Cumberland');
  perimeter(podium, (w, i) => {
    if (i === 0) {
      room(0, 14.35, 5.374, '200', 'desk', iron, null, 6, 1, chalk, 0, 0.487);
      for (let q = 0; q < 3; q++) {
        const x = 0.344 + q * 4.612;
        B(x, -0.288, 0.178, x + 0.158, 0.177, 5.281, aluminium);
        for (let z = 0.186; z < 5.2; z += 0.624) B(x, -0.304, z, x + 0.158, -0.267, z + 0.023, bronze);
      }
      room(14.35, 28.381, 5.374, '188 CUMBERLAND', 'desk', ink, null, 6, 2, brass, 0, 0.409, 2.744);
      room(28.381, w, 5.374, '', 'empty', slate, null, 5, 1);
      canopy(15.233, 25.488, 0, 4.382, 2.619, ink);
      for (let j = 0; j < 5; j++) flowers(14.73 + j * 2.72, -0.766, 0.917, fern);
    } else if (i === 7) {
      podiumWall(w);
    } else if (w > 4.5) room(0, w, 5.374, '', 'desk', iron, null, Math.round(w / 2.18), 1);
    else panel(0, w, 0, 0.111, 5.369, matte);
    pane(0.049, w - 0.049, 5.374, 11.03, Math.max(1, Math.round(w / 1.687)), zinc, 0, 0, 1.786, 0.566);
    B(-0.041, -0.156, 11.019, w + 0.042, 0.211, 11.332, matte);
    for (let j = 0; j < w; j += 3.477) B(j - 0.079, -0.169, 5.392, j + 0.079, 0.151, 11.31, zinc);
  });
  terrace(podium, 11.332, lead);
  const tower = [
    [954.52, 741.58],
    [990.96, 741.96],
    [990.77, 762.82],
    [987.5, 762.82],
    [987.48, 767.28],
    [960.44, 766.99],
    [960.44, 762.51],
    [954.23, 762.33],
  ];
  perimeter(tower, (w, i) => {
    const k = Math.max(1, Math.round(w / 3.237)),
      dy = (120.59 - 11.33) / 37;
    for (let j = 0; j < 37; j++) {
      const z = 11.33 + j * dy;
      for (let a = 0; a < k; a++) {
        const l = (w * a) / k,
          r = (w * (a + 1)) / k;
        const deep = (i === 0 && (a < 2 || a >= k - 2)) || (i === 4 && (a === 0 || a === k - 1));
        panel(l, r, 0, z, z + 0.679, a % 3 === 1 || i === 7 ? ice : darkGlass);
        pane(l + 0.065, r - 0.067, z + 0.679, z + dy, 2, i === 7 ? pewter : iron, 0, j + a, 0.973, 0.676);
        if (deep && j < 35) {
          B(l, -1.093, z, r, 0.042, z + 0.133, linen);
          rail(l, r, -1.048, z + 0.131, 0.979, zinc, true);
        }
      }
      B(0, -0.073, z, w, 0.136, z + 0.088, aluminium);
    }
    for (let j = 0; j <= k; j++) {
      const x = (w * j) / k;
      B(x - 0.088, -0.15, 11.33, x + 0.088, 0.171, 120.59, i === 7 || j % 3 === 1 ? aluminium : spandrel);
      B(x - 0.018, -0.231, 11.33, x + 0.026, -0.134, 120.59, zinc);
    }
  });
  terrace(tower, 120.59, zinc);
  const pent = rect(960.61, 742.02, 987.52, 766.95);
  perimeter(pent, (w) => grille(0, w, 0, 120.59, 125.95, ice));
  terrace(pent, 125.95, zinc);
  for (let j = 0; j < 3; j++) plant(962.37 + 7.48 * j, 745.07, 125.95, 4.024, 13.51, 1.138);
}
function east() {
  group('坎伯兰珠宝街 · 162–164 Cumberland Street');
  for (const [i, [x, y, r, t]] of sites.slice(0, 4).entries()) {
    const p = rect(x, y, r, t),
      h = [21.36, 20.26, 16.08, 14.98][i];
    perimeter(p, (w, j) => {
      if (j === 0 && i === 0) {
        room(0, 13.44, 4.044, '', 'desk', sand, null, 6, 2);
        room(13.44, 24.7, 4.044, 'ECKSAND', 'jewel', stone, null, 5, 1, ink);
        room(24.7, w, 4.044, '', 'empty', concrete, null, 5, 1);
        canopy(14.843, 23.197, 0, 3.24, 1.606, pewter);
      } else if (j === 2 && i === 2) {
        room(0, 14.338, 4.039, '', 'empty', ink, null, 6, 2);
        room(14.338, w, 4.039, '', 'diner', ash, null, 6, 2);
      } else returns(w, 0.128, 4.031, 1, i % 2 ? clay : pumice());
      returns(w, 4.037, h, i < 2 ? 5 : 3, i % 2 ? brown : linen, Math.round(w / 3.387), i % 3);
      B(-0.063, -0.181, h - 0.291, w + 0.067, 0.161, h, iron);
    });
    terrace(p, h, iron);
    plant(x + (r - x) * 0.27, y + (t - y) * 0.247, h, Math.min(7.14, (r - x) * 0.46), 4.571, 2.536);
  }
}
function pumice() {
  return new M(0xb1a08b, 0.0212);
}
export function cumberland() {
  park();
  renaissance();
  condominium();
  plazaTower();
  east();
}
