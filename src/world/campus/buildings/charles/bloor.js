import { td } from '../bloor-mink/branches.js';
import { moomooReturn, watchRow, bellairPlinth, hermes, sephora } from '../bloor-mink/retail.js';
import { bloor111, bloorWatchFront, stThomasReturn } from './boutiques.js';
// The upper condo and lower strata offices of 101 form a single 14-storey block.
// Opposite it the low retail podium steps down before the bowed corner of 10 Bellair.
import {
  B,
  M,
  X,
  Y,
  v,
  rod,
  span,
  place,
  perimeter,
  plate,
  crown,
  rect,
  oriel,
  lights,
  curtain,
  group,
  panel,
  quad,
  tri,
  row,
  door,
  glazing,
  inscription,
  ash,
  slate,
  zinc,
  brass,
  lead,
  charcoal,
  stone,
  bronze,
  terra,
  brown,
  pale,
  iron,
  cream,
  teal,
  lamp,
} from './parts.js';
const graphite = new M(0x2b3031, 0.34),
  pearl = new M(0xd6cdbf, 0.32),
  darkGreen = new M(0x067443, 0.33),
  white = new M(0xeff3f3, 0.37);
function strata() {
  const p = rect(1154.93, 590.11, 1192.2, 616.51);
  perimeter(p, (w, i) => {
    const n = i % 2 ? 11 : 15;
    if (i === 1) stThomasReturn(w);
    else if (i === 2) {
      bloorWatchFront(w);
      const pivot = v(1.36, -1.026, 3.82);
      B(1.19, -1.022, 3.76, 1.52, 0.31, 3.97, bronze);
      rod(pivot.sub(X.scale(0.101)), pivot.add(X.scale(0.101)), 0.522, brass, 24);
      for (const d of [-1, 1]) {
        const c = pivot.add(X.scale(0.102 * d));
        rod(c, c.add(X.scale(0.011 * d)), 0.441, white, 24);
        for (let i = 0; i < 12; i++) {
          const u = v(0, Math.sin((i * Math.PI) / 6), Math.cos((i * Math.PI) / 6));
          rod(c.add(u.scale(0.363)), c.add(u.scale(0.421)), 0.021, bronze, 5);
        }
        const o = c.add(X.scale(0.026 * d));
        rod(o, o.add(v(0, -0.141, 0.212)), 0.021, graphite, 5);
        rod(o, o.add(v(0, 0.296, 0.168)), 0.02, graphite, 5);
      }
    } else row(0, w, 0, 0.09, 5, n >> 1, 2.86, 0.73, 3.69, stone, lead, false, 3);
    for (let j = 0; j < 13; j++) {
      const z = 5 + j * 3.39;
      panel(0, w, 0, z, z + (j < 5 ? 1.04 : 0.72), graphite);
      lights(0, w, z + (j < 5 ? 1.04 : 0.72), z + 3.39, n, graphite);
      if (j === 5) B(0, -0.16, z, w, 0.4, z + 0.236, graphite);
    }
    for (let j = 0; j <= n; j++) {
      const x = (w * j) / n;
      B(x - 0.073, -0.148, 4.92, x + 0.073, 0.31, 49.11, graphite);
      B(x - 0.016, -0.155, 5.08, x + 0.016, -0.141, 48.92, zinc);
    }
  });
  crown(p, 49.1, graphite);
  B(1168.08, 597.2, 49.1, 1173, 600, 53.42, ash);
  B(1167.85, 597.06, 53.42, 1173.21, 600.19, 53.55, lead);
}
function shops() {
  // The city compiled the three low structures from several narrow shop addresses.
  // Fit the individual tenants only after the surveyed shell and upper walls.
  const fronts = [
    [1211.24, 1223.39, 617.25, 9.11],
    [1223.93, 1243.57, 617.92, 9.03],
    [1243.64, 1264.58, 618.46, 11.11],
  ];
  for (const [l, r, t, h] of fronts) {
    const p = rect(l, 587.89, r, t);
    perimeter(p, (w, i) => {
      if (i === 2) return;
      if (i === 3 && l < 1212) return moomooReturn(w, h);
      panel(0, w, 0, 0.08, h, brown);
      if (!i) {
        for (let j = 2; j < w - 1; j += 5) {
          B(j - 1.23, -0.15, 0.12, j + 1.23, 0.05, 3.54, ash);
          door(j, -0.22, 0.19, 1.6, 2.53);
        }
      }
    });
    crown(p, h, lead);
    for (let x = l + 1.07; x < r - 3.24; x += 6.31) {
      B(x, 600, h, x + 2.43, 603.5, h + 0.82, ash);
      B(x + 0.17, 600.14, h + 0.8, x + 2.21, 603.36, h + 0.93, zinc);
    }
  }
  watchRow();
  place(v(1243.57, 617.93), X.scale(-1), () => {
    for (const [l, r, n, m] of [
      [0, 7.69, 4, lead],
      [7.69, 13.21, 3, stone],
      [13.21, 19.64, 4, brown],
    ]) {
      curtain(l, r, 0.21, 0.2, 4.22, n, 1, [1]);
      row(l, r, 0, 4.22, 9, n - 1, 1.32, 5.44, 8.12, m, pale, false, 2);
      B(l, -0.19, 3.81, r, 0.15, 4.61, m);
      B(l, -0.14, 0.1, l + 0.24, 0.39, 8.94, m);
      B(r - 0.17, -0.14, 0.1, r, 0.39, 8.94, m);
    }
  });
  place(v(1264.58, 618.46), X.scale(-1), () => {
    curtain(0, 20.94, 0.08, 0.19, 10.92, 10, 2, [2, 7]);
    for (const x of [0, 9.93, 20.34]) B(x, -0.34, 0.14, x + 0.61, 0.62, 11.09, stone);
    for (let x = 0.74; x < 20.16; x += 0.33) B(x, -0.12, 7.77, x + 0.089, 0.24, 10.97, bronze);
    B(0, -0.93, 4.32, 20.94, 0.26, 4.65, bronze);
  });
  B(1210.83, 618.58, 0.08, 1280.21, 621.33, 0.184, stone);
}
function bank() {
  const p = rect(1278.45, 562.7, 1317.47, 613.89);
  perimeter(p, (w, i) => {
    const n = i % 2 ? 15 : 12;
    if (i === 1 || i === 2) td(w, i, n);
    else curtain(0, w, 0.55, 0.17, 7.12, n + 2, 1, [4]);
    for (let x = 0; x < w - 0.41; x += (w / n) * 2) B(x, -0.15, 0.17, x + 0.54, 0.97, 7.13, stone);
    if (i === 1 || i === 2) {
      const length = i === 2 ? 3.631 : 2.47;
      B(-0.23, -length, 5.79, w + length, 0.6, 6.89, graphite);
      B(-0.22, -length - 0.023, 5.77, w + length, -length + 0.11, 5.88, zinc);
      for (let j = 0; j < n; j++) {
        const u = ((j + 0.5) * w) / n;
        B(u - 0.221, -length + 0.47, 5.711, u + 0.221, -length + 0.83, 5.78, lamp);
        if (j % 2 === 1) B(u - 0.341, -length + 0.71, 0.11, u + 0.341, -length + 1.39, 5.82, graphite);
        B(u - 0.043, -0.136, 0.176, u + 0.043, 0.686, 5.84, iron);
      }
      const greenGlass = new M(0x368a76, -6);
      panel(0, w, -0.16, 3.67, 5.74, greenGlass);
      B(0, -0.26, 3.65, w, 0.604, 3.81, iron);
      for (const t of [1.29, w - 3.52]) {
        B(t, -length - 0.12, 4.49, t + 2.19, -length + 0.12, 6.68, darkGreen);
        for (const offset of [0, 0.049, 0.098]) {
          inscription('TD', t + 0.221 + offset, -length - 0.153 - offset * 0.073, 5.03, 1.58, 1.06, white);
        }
      }
    }
    // Deeply set square windows in a structural concrete lattice.
    for (let j = 0; j < 20; j++) {
      const z = 7.12 + j * 3.48;
      B(0, -0.1, z, w, 0.74, z + 0.68, stone);
      lights(0, w, z + 0.68, z + 3.48, n * 2, iron, 0.38, 1.09);
    }
    for (let j = 0; j <= n; j++) {
      const x = (w * j) / n;
      B(x - 0.24, -0.21, 7.09, x + 0.24, 0.79, 77.13, stone);
      B(x - 0.15, -0.24, 7.08, x + 0.15, -0.201, 77.01, pale);
    }
    B(0, -0.23, 76.72, w, 0.41, 80.85, pale);
    for (let j = 0; j < n * 3; j++) B((j * w) / n / 3, -0.28, 76.81, (j * w) / n / 3 + 0.067, -0.214, 80.73, ash);
    if (i === 2) {
      B(1.12, -0.43, 76.94, 5.32, -0.21, 80.84, darkGreen);
      inscription('TD', 1.33, -0.47, 77.57, 3.93, 2.67, white);
    }
  });
  crown(p, 80.86, lead);
  const west = rect(1264.93, 558.13, 1278.36, 588.69);
  perimeter(west, (w) => {
    B(0, 0.04, 0.14, w, 0.32, 29.91, stone);
    for (let j = 0; j < 8; j++) {
      const z = 2.36 + 3.28 * j;
      panel(0, w, -0.017, z, z + 1.21, lead);
      B(0, -0.21, z - 0.15, w, 0.07, z, ash);
    }
    for (let j = 0; j < w; j += 3.14) B(j, -0.32, 0.2, j + 0.48, 0.2, 29.91, pale);
  });
  crown(west, 29.91, pale);
  B(1278.36, 558.13, 0.12, 1317.08, 562.7, 29.86, ash);
  const annex = rect(1264.84, 588.73, 1278.43, 614.07);
  perimeter(annex, (w) => curtain(0, w, 0.12, 0.17, 14.37, Math.round(w / 2), 3, [2]));
  crown(annex, 14.44, stone);
  sephora();
  place(v(1278.29, 614.13), X.scale(-1), () => {
    B(0, -1.34, 5.94, 13.46, 0.43, 6.32, graphite);
    B(10.07, -3.87, 0.17, 13.48, 0.18, 14.38, stone);
    inscription('77', 10.62, -3.89, 3.63, 2.33, 1.48, bronze);
  });
}
function bellair() {
  const p = [
    [1195.14, 658.9],
    [1198, 654.29],
    [1202.95, 649.93],
    [1210.14, 643.89],
    [1220.91, 643.89],
    [1220.91, 647.56],
    [1224.37, 647.56],
    [1224.37, 646.31],
    [1229.34, 646.31],
    [1229.86, 687.51],
    [1226.48, 689.65],
    [1221.88, 690.72],
    [1217.48, 688.9],
    [1215.09, 686.72],
    [1215.08, 689.99],
    [1209.9, 689.99],
    [1209.83, 687.84],
    [1195.11, 687.84],
  ];
  perimeter(p, (w, i) => {
    const n = Math.ceil(w / 3.63);
    if (!hermes(w, i)) {
      if (w > 3.2) curtain(0, w, 0.19, 0.14, 7.12, n + 1, 1, [1]);
      else panel(0, w, 0, 0.12, 7.12, stone);
    }
    for (let j = 0; j < 25; j++) {
      const z = 7.12 + j * 3.34;
      panel(0, w, 0, z, z + 1.06, stone);
      lights(0, w, z + 1.06, z + 3.34, n * 2, bronze);
      if (j >= 6 && j < 22 && [1, 3, 9, 10, 15].includes(i)) {
        B(0, -0.93, z, w, 0.14, z + 0.18, pale);
        panel(0, w, -0.86, z + 0.18, z + 1.14, glazing(-7));
        B(0, -0.93, z + 1.11, w, -0.84, z + 1.19, bronze);
      }
    }
    for (let j = 0; j <= n; j++) {
      const x = (j * w) / n;
      B(x - 0.27, -0.28, 7, x + 0.27, 0.28, 90.65, pale);
    }
    for (const z of [7, 26.86, 80.46, 90.36]) B(0, -0.54, z, w, 0.32, z + 0.42, cream);
  });
  crown(p, 90.81, stone);
  B(1197.3, 660.3, 90.79, 1227.64, 685.4, 94.23, stone);
  B(1196.85, 659.91, 94.21, 1228.13, 685.85, 94.44, pale);
  const rear = rect(1161.48, 658.68, 1195.12, 692.5);
  perimeter(rear, (w) => {
    curtain(0, w, 0, 0.18, 10.94, Math.round(w / 2.3), 2, [4]);
    B(0, -0.22, 4.64, w, 0.23, 5.17, bronze);
  });
  crown(rear, 11.03, lead);
  const base = [
    [1161.82, 648.13],
    [1204.66, 648.13],
    [1198.11, 654.11],
    [1195.11, 658.62],
    [1161.82, 658.62],
  ];
  perimeter(base, (w, i) => {
    if (i === 0) bellairPlinth(w);
    else curtain(0, w, 0.36, 0.19, 9.87, Math.max(3, Math.round(w / 2.32)), 2, [1]);
    for (let j = 0; j < 3; j++) {
      const z = 9.87 + 4.36 * j;
      panel(0, w, 0, z, z + 1.32, ash);
      lights(0, w, z + 1.32, z + 4.36, Math.ceil(w / 1.54), iron);
    }
  });
  crown(base, 23, lead);
}
export function bloorEast() {
  group('布洛尔西街一〇一号 · 101 Bloor West');
  strata();
  bloor111();
  group('布洛尔西街街屋 · 83–95 Bloor West');
  shops();
  group('布洛尔西街七十七号 · 77 Bloor West');
  bank();
  group('贝莱尔街转角 · 10 Bellair and 100 Bloor West');
  bellair();
}
