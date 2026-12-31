import { sixteenPortal, fishscale, stationDoors, stationLights, porchGardens } from './centre-stone.js';
import { coursedPlinth, bracket, apron } from './joinery.js';
import { nativeGarden, stationCourt, gardenApartments } from './gardens-detail.js';
// Portals and silhouettes checked against the ASI West Annex Heritage Project
// photographs. Door joinery, off-axis elevations and interiors reconstructed.
import {
  M,
  B,
  X,
  Y,
  v,
  span,
  place,
  quad,
  panel,
  rod,
  plate,
  perimeter,
  glazing,
  oriel,
  inscription,
  roofUnit,
  chimney,
  sash,
  entrance,
  stoop,
  gable,
  hip,
  rail,
  white,
  lead,
  iron,
  ash,
  cream,
  timber,
  slate,
  concrete,
  stone,
  bronze,
  redbrick,
  russet,
  shingles,
  sill,
  band,
  navy,
  gravel,
  lawn,
  red,
  black,
  lamp,
  green,
  bark,
  plum,
  ochre,
} from './parts.js';
import { subwayPole } from '../buildings/yorkville/station.js';
import { block } from '../../../engine/geometry/context.js';

function elevation(w, z, h, n, m, trim, sp = 3.23) {
  if (w < 1.81) {
    panel(0, w, 0, z, h, m);
    return;
  }
  const bays = Math.max(1, Math.round(w / sp)),
    dw = w / bays,
    dh = (h - z) / n;
  for (let j = 0; j < n; j++) {
    const a = z + j * dh,
      b = a + dh;
    panel(0, w, 0, a, a + 0.291 * dh, m);
    panel(0, w, 0, b - 0.192 * dh, b, m);
    for (let i = 0; i < bays; i++) {
      const l = i * dw,
        r = l + dw;
      panel(l, l + dw * 0.219, 0, a + 0.291 * dh, b - 0.192 * dh, m);
      panel(r - dw * 0.219, r, 0, a + 0.291 * dh, b - 0.192 * dh, m);
      sash(l + dw * 0.219, r - dw * 0.219, 0, a + 0.291 * dh, b - 0.192 * dh, 2, trim);
      B(l + dw * 0.183, -0.123, a + 0.291 * dh - 0.091, r - dw * 0.183, 0.078, a + 0.291 * dh, stone);
    }
  }
}
// Native Canadian Centre: stone-quoined Tudor opening under groups of pale
// mullions, two gabled wings, lower assembly hall and a carved pole.
function portal(w, h, z, columns, m, trim, wide = false) {
  const r = Math.min(w * 0.399, wide ? 1.86 : 1.46),
    x = w / 2,
    a = x - r,
    b = x + r;
  panel(0, a, 0, z, h, m);
  panel(b, w, 0, z, h, m);
  panel(a, b, 0, z, z + 0.631, m);
  panel(a, b, 0, h - 0.562, h, m);
  sash(a, b, 0, z + 0.631, h - 0.562, columns, trim, true);
  B(a - 0.103, -0.12, h - 0.553, b + 0.103, 0.071, h - 0.414, sill);
  for (let i = 0; i <= columns; i++) {
    const x = a + ((b - a) * i) / columns;
    B(x - 0.058, -0.057, z + 0.615, x + 0.058, 0.071, h - 0.514, trim);
  }
  B(a, -0.046, z + (h - z) * 0.601, b, 0.065, z + (h - z) * 0.601 + 0.065, trim);
}
function nativeCentre(p) {
  const m = plum,
    h = 8.48;
  perimeter(p, (w, i) => {
    if ([1, 27, 29, 31].includes(i)) {
      coursedPlinth(0, w, -0.019, 0.149, 1.325, stone, 4, 1.046);
      B(-0.012, -0.162, 1.273, w + 0.011, 0.092, 1.357, sill);
      B(0, -0.132, h - 0.155, w, 0.058, h + 0.008, bronze);
      for (let u = 0.215; u < w - 0.041; u += 0.426) bracket(u, -0.024, h - 0.126, 0.081, 0.19, stone);
      B(0.009, -0.064, 4.614, w, 0.074, 4.708, band);
    }
    if (i === 29) {
      const x = w * 0.672;
      B(0, 0.016, 0.14, w, 0.128, 1.34, stone);
      const l = x - 1.137,
        r = x + 1.137;
      place(v(0, 0), X, () => portal(l, 4.71, 1.34, 3, m, white));
      panel(r, w, 0, 1.34, 4.71, m);
      sixteenPortal(x, m);
      for (const s of [-1, 1]) {
        const lampX = x + s * 1.85;
        B(lampX - 0.052, -0.396, 3.36, lampX + 0.052, 0.006, 3.473, bronze);
        for (const [a, b, d, k, t] of [
          [2.82, 3.003, 0.075, 0.18, bronze],
          [3.003, 3.465, 0.18, 0.18, lamp],
          [3.465, 3.673, 0.222, 0.053, bronze],
        ])
          rod(v(lampX, -0.375, a), v(lampX, -0.375, b), d, t, 6, k);
        for (let j = 0; j < 6; j++) {
          const dx = 0.177 * Math.cos((j * Math.PI) / 3),
            dy = 0.177 * Math.sin((j * Math.PI) / 3);
          rod(v(lampX + dx, -0.375 + dy, 3.003), v(lampX + dx, -0.375 + dy, 3.475), 0.015, bronze, 4);
        }
      }
      for (let j = 0; j < 2; j++) place(v(j * w * 0.5, 0), X, () => portal(w * 0.5, h, 4.71, 4, m, white));
      stoop(x, -2.68, 3.47, 2.7, 7, 1.34);
      B(x - 1.72, -11.82, 0.119, x + 1.72, -4.69, 0.176, concrete);

      gable(x, 0.01, h - 0.07, 6.36, 2.61, 5.43, m, shingles, cream, false);
      return;
    }
    if ([1, 27, 31].includes(i)) {
      panel(0, w, 0, 0.096, 1.34, stone);
      portal(w, 4.71, 1.34, 4, m, white, true);
      portal(w, h, 4.71, 3, m, white);
      if (i !== 31) gable(w / 2, -0.021, h - 0.115, w + 0.137, 2.63, 6.6, m, shingles, cream, false);
      return;
    }
    elevation(w, 0.103, h, 2, m, cream, 3.09);
  });
  plate(p, h, shingles);
  place(v(99.73, 801.99), Y, () => hip(0, 0, 22.61, 8.56, h - 0.012, 11.844, 2.88, shingles));
  nativeGarden();
  hip(59.84, 806.12, 91.74, 820.1, h, 10.61, 3.9, shingles);
  chimney(94.875, 814.6, 8.15, 13.535, 0.96, m);
  chimney(78.4, 819, 8.15, 10.74, 0.768, m);
  for (const [a, b] of [
    [802.2, 811.26],
    [814.94, 824.6],
  ]) {
    B(101.08, a, 0.118, 111.27, b, 0.199, lawn);
    B(110.88, a, 0.193, 111.35, b, 0.729, band);
    B(110.84, a, 0.72, 111.4, b, 0.813, sill);
    block(110.88, a, 111.35, b);
  }
  block(99.78, 811.32, 104.41, 814.83);
  place(v(106.16, 808.45), Y, () => {
    const teal = new M(0x487477, 0.23);
    rod(v(0, 0, 0.137), v(0, 0, 8.96), 0.307, timber, 12, 0.218);
    for (const [z, c, w] of [
      [0.7, teal, 0.47],
      [2.27, red, 0.39],
      [3.93, teal, 0.438],
      [5.36, black, 0.354],
      [6.83, red, 0.353],
    ]) {
      rod(v(0, 0, z), v(0, 0, z + 1.04), w, c, 9, w * 0.89);
      for (const s of [-1, 1]) {
        rod(v(0.17 * s, -w + 0.09, z + 0.653), v(0.17 * s, -w - 0.053, z + 0.653), 0.13, cream, 8);
        rod(v(0.17 * s, -w - 0.05, z + 0.653), v(0.17 * s, -w - 0.091, z + 0.653), 0.062, black, 8);
      }
      rod(v(0, -w + 0.032, z + 0.436), v(0, -w - 0.234, z + 0.261), 0.133, ochre, 6, 0.046);
      B(-0.25, -w - 0.032, z + 0.079, 0.25, -w + 0.063, z + 0.126, cream);
    }
    for (const s of [-1, 1])
      for (let j = 0; j < 6; j++) {
        const a = v(0.17 * s, 0.04, 7.62 + j * 0.18),
          b = v((1.47 + j * 0.19) * s, 0, 7.92 + j * 0.18);
        rod(a, b, 0.127, [red, teal, cream, timber, black, teal][j], 6, 0.042);
      }
  });
  block(105.76, 808.06, 106.56, 808.85);
}
// Entrance to Line 1 retained in Gash House. Narrow three-bay upper
// house, plain stone storey, a separate lower brick station vestibule.
function gashHouse(p) {
  const z = 3.57,
    h = 6.46,
    wall = new M(0xab8d74, 0.0215);
  perimeter(p, (w, i) => {
    if (i === 0 || i === 1) {
      panel(0, w, 0, 0.11, z, russet);
      return;
    }
    if (i === 2) {
      place(v(0, 0), X, () => elevation(10.63, 0.11, z, 1, russet, cream));
      place(v(10.63, 0), X, () => elevation(w - 10.63, 0.11, h, 2, russet, cream));
      return;
    }
    if (i !== 8) {
      elevation(w, 0.11, h, 2, russet, cream);
      return;
    }
    for (const [a, b] of [
      [0, 0.66],
      [1.78, 3.77],
      [5.44, 7.78],
      [9.52, w],
    ])
      panel(a, b, 0, 0.14, z, russet);
    for (const [a, b] of [
      [0.66, 1.78],
      [3.77, 5.44],
      [7.78, 9.52],
    ]) {
      stationDoors(a, b, a < 1 ? 0 : a < 5 ? 1 : 2);
    }
    for (const [a, b] of [
      [0, 0.85],
      [2.21, 4.16],
      [4.89, 5.37],
      [6.14, 7.58],
    ])
      panel(a, b, 0, z, h, wall);
    for (const [a, b, lo, hi] of [
      [0.85, 2.21, 4.41, 5.05],
      [4.16, 4.89, 3.87, 5.58],
      [5.37, 6.14, 3.87, 5.58],
    ]) {
      panel(a, b, 0, z, lo, wall);
      if (lo > 4) panel(a, b, 0, hi, h, wall);
      sash(a, b, 0, lo, hi, 2, cream, true);
      if (lo < 4) stationLights((a + b) / 2, (b - a) * 0.5, lo, hi, wall, h);
    }
    for (const [a, b, top] of [
      [0, 3.04, 3.56],
      [3.04, 6.91, 4.02],
      [6.91, w, 3.64],
    ]) {
      B(a, -0.224, top - 0.237, b, 0.18, top, redbrick);
      B(a, -0.273, top, b, 0.19, top + 0.086, stone);
      for (let x = a + 0.07; x < b - 0.05; x += 0.345)
        B(x, -0.29, top - 0.468, x + 0.13, 0.067, top - 0.195, russet);
    }
    B(-0.151, -0.16, h - 0.25, 7.69, 0.12, h, bronze);
    for (let x = 0.11; x < 7.6; x += 0.411) B(x, -0.249, h - 0.36, x + 0.126, 0.21, h - 0.1, cream);
    gable(3.83, -0.149, h - 0.117, 7.84, 3.91, 13.66, redbrick, shingles, cream, false);
    B(2.41, -0.209, 6.85, 5.24, -0.173, 8.36, bronze);
    for (let i = 0; i < 3; i++) {
      const x = 2.52 + 0.897 * i;
      panel(x, x + 0.799, -0.223, 6.99, 8.27, glazing(-7));
      B(x + 0.37, -0.29, 6.96, x + 0.416, -0.203, 8.29, cream);
      B(x, -0.284, 7.676, x + 0.822, -0.207, 7.724, cream);
    }
    B(2.16, -0.397, 6.79, 5.49, -0.096, 6.957, stone);
    B(2.19, -0.376, 8.35, 5.43, -0.108, 8.485, cream);
    fishscale();
    // Street recycling bin and angled solar head on the information panel.
    B(5.818, -1.432, 0.173, 7.167, -0.658, 1.083, slate);
    B(5.757, -1.48, 1.051, 7.228, -0.613, 1.267, lead);
    for (let j = 0; j < 3; j++) {
      const u = 6.008 + 0.467 * j;
      B(u - 0.178, -1.486, 0.427, u + 0.172, -1.448, 1.043, ash);
      rod(v(u, -1.491, 1.162), v(u, -1.513, 1.162), 0.087, black, 8);
      panel(u - 0.079, u + 0.079, -1.489, 0.912, 0.996, white);
    }
    B(9.104, -1.283, 2.093, 9.167, -1.199, 2.996, bronze);
    for (let j = 0; j < 5; j++) {
      const q = -1.528 + j * 0.139,
        h = 2.761 + j * 0.089;
      quad(v(8.756, q, h), v(9.452, q, h), v(9.452, q + 0.136, h + 0.086), v(8.756, q + 0.136, h + 0.086), navy);
    }
    for (const x of [8.749, 9.454]) rod(v(x, -1.549, 2.752), v(x, -0.841, 3.204), 0.022, lead, 4);
    B(8.13, -1.33, 0.162, 9.26, -1.18, 2.172, black);
    B(7.98, -1.56, 0.148, 9.42, -1.019, 0.241, stone);
    panel(8.192, 9.201, -1.339, 0.56, 2.04, green);
    inscription('SPADINA', 8.26, -1.353, 1.63, 0.88, 0.174, white);
    for (let i = 0; i < 6; i++) panel(8.3, 9.1, -1.354, 0.87 + 0.095 * i, 0.9 + 0.095 * i, cream);
    B(3.78, -0.24, 3.056, 5.42, -0.037, 3.391, black);
    inscription('SPADINA', 3.934, -0.259, 3.133, 1.34, 0.189, white);
  });
  // The original upper house stops short of the southern low vestibule.
  const upper = [[136.64, 1049.64], [151.15, 1049.61], [151.15, 1046.27], ...p.slice(3)];
  const deck = [p[0], p[1], p[2], [151.15, 1046.27], [151.15, 1049.61], [136.64, 1049.64]];
  plate(upper, h, lead);
  plate(deck, z, slate);
  span(upper[0], upper[1], (w) => elevation(w, z, h, 1, wall, cream));
  span(upper[1], upper[2], (w) => panel(0, w, 0, z, h, wall));
  B(136.52, 1046.63, z - 0.16, 140.65, 1046.91, z + 0.049, stone);
  B(140.49, 1046.21, z - 0.16, 151.24, 1046.4, z + 0.049, stone);
  chimney(141.95, 1050.46, h - 0.4, 10.57, 0.72, russet);
  chimney(147.68, 1050.22, h - 0.4, 9.39, 0.66, russet);
  // South apron and flashing. Both flues sit in the pitched roof, not
  // beyond the upper wall and above the lower entrance.
  B(136.56, 1049.441, 6.216, 150.37, 1049.695, 6.418, bronze);
  B(136.51, 1049.404, 6.356, 150.39, 1049.659, 6.441, stone);
  for (const x of [136.797, 149.539]) {
    rod(v(x, 1049.505, z), v(x, 1049.505, h), 0.048, bronze, 6);
    for (const a of [z + 0.172, 5.983]) B(x - 0.072, 1049.449, a, x + 0.072, 1049.66, a + 0.051, lead);
  }
  B(136.51, 1046.84, z - 0.187, 136.764, 1049.601, z + 0.076, stone);
  B(151.03, 1046.351, z - 0.154, 151.184, 1049.624, z + 0.066, slate);
  B(140.33, 1046.328, z - 0.167, 140.651, 1046.893, z + 0.055, stone);
  stationCourt();
  block(134.11, 1049.77, 134.89, 1050.068);
  roofUnit(152.65, 1051.87, h, 2.23, 3.65, 0.9);

  subwayPole(133.68, 1053.69, 0.174);
  block(133.53, 1053.53, 133.83, 1053.83);
  block(135.21, 1047.91, 135.54, 1049.13);
  block(135.18, 1050.034, 135.992, 1051.416);
}
// Twin entrances bracketed by bay windows and wrought-iron balconies.
function gardens(p) {
  const h = 12.77;
  perimeter(p, (w, i) => {
    if (i >= 29 && i <= 37) return;
    elevation(w, 0.12, h, 4, bark, cream, 3.42);
    B(-0.05, -0.153, h - 0.267, w + 0.05, 0.107, h + 0.026, sill);
  });
  plate(p, h, gravel);
  place(v(135.48, 884.56), Y.scale(-1), () => {
    const full = 42.12;
    for (const base of [0, full * 0.5]) {
      for (const [l, r] of [
        [0, 3.86],
        [3.86, 8.91],
        [8.91, 12.15],
        [12.15, 17.19],
        [17.19, 21.06],
      ]) {
        const a = l + base,
          b = r + base,
          x = (a + b) / 2,
          door = l === 8.91,
          bay = l === 0 || l > 17;
        B(a, -0.13, 0.112, b, 0.13, 1.33, stone);
        coursedPlinth(a, b, -0.136, 0.136, 1.33, stone, 4, 0.82);
        if (!door) {
          panel(x - 0.63, x + 0.63, -0.209, 0.316, 0.89, glazing(-7));
          B(x - 0.77, -0.167, 0.874, x + 0.77, 0.09, 0.973, sill);
        }
        for (let j = 0; j < 4; j++) {
          const z = 1.33 + j * 2.794,
            t = z + 2.794;
          if (!j && door) {
            panel(a, x - 0.833, 0, z, t, stone);
            panel(x + 0.833, b, 0, z, t, stone);

            porchGardens(x, z, base);

            stoop(x, -0.99, 2.26, 0.99, 6, z);
            continue;
          }
          if (bay) {
            panel(a, b, 0, z, z + 0.54, bark);
            panel(a, b, 0, t - 0.39, t, bark);
            oriel(x, 0, z + 0.54, t - 0.39, (b - a) / 2, 0.763, sill);
            apron(x, (b - a) * 0.5, 0.763, j ? z - 0.39 : 0.165, z + 0.54, bark, sill);
            if (j === 3) apron(x, (b - a) * 0.5, 0.763, t - 0.39, t, bark, sill);
          } else {
            const n = door ? 1 : 2;
            for (let k = 0; k < n; k++) {
              const y = a + ((k + 0.5) * (b - a)) / n,
                rad = door ? 0.691 : 0.615;
              panel(a + (k * (b - a)) / n, y - rad, 0, z, t, bark);
              panel(y + rad, a + ((k + 1) * (b - a)) / n, 0, z, t, bark);
              panel(y - rad, y + rad, 0, z, z + 0.501, bark);
              panel(y - rad, y + rad, 0, t - 0.473, t, bark);
              sash(y - rad, y + rad, 0, z + 0.501, t - 0.473, 2, cream, true);
              B(y - rad - 0.15, -0.1, t - 0.466, y + rad + 0.15, 0.055, t - 0.257, sill);
            }
            if (j && (l === 3.86 || l === 12.15)) {
              for (const u of [a + 0.586, b - 0.586]) {
                bracket(u, -0.027, z - 0.174, 0.185, 0.497, band);
                rod(v(u, -0.062, z - 0.598), v(u, -0.978, z - 0.183), 0.041, iron, 5);
              }
              B(a + 0.32, -1.164, z - 0.179, b - 0.34, 0.148, z + 0.02, stone);
              rail(a + 0.32, b - 0.34, -1.12, z, z + 0.994, iron);
              for (const edge of [a + 0.32, b - 0.34]) {
                B(edge - 0.028, -1.148, z + 0.972, edge + 0.019, 0, z + 1.028, iron);
                for (let q = 0; q < 7; q++)
                  B(edge - 0.015, -1.1 + q * 0.158, z, edge + 0.015, -1.074 + q * 0.158, z + 1, iron);
              }
            }
          }
        }
      }
    }
    B(0, -0.23, 12.46, full, 0.16, 12.62, band);
    B(-0.15, -0.461, 12.62, full + 0.15, 0.14, 12.78, sill);
    for (let x = 0.11; x < full; x += 0.377) B(x, -0.277, 12.31, x + 0.112, 0.06, 12.49, cream);
  });
  gardenApartments();
  for (const y of [853.02, 874.05]) B(132.178, y - 1.135, 0.103, 132.91, y + 1.135, 0.169, concrete);
  for (const y of [853.02, 874.05]) {
    block(132.83, y - 1.09, 135.53, y + 1.09);
    roofUnit(141.38, y, h, 2.3, 3.6, 1.19);
    chimney(151.48, y - 2.96, h - 0.21, h + 1.5, 0.826, bark);
  }
}
export const historic = { 357469: nativeCentre, 357169: gashHouse, 359904: gardens };
