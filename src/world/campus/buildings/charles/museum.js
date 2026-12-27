import {pavement} from '../bloor/detail.js';
// Hotel court opposite the Royal Conservatory. The 2024 survey has a
// three-sided hotel with an open west court. 208/210 are the existing
// offices and low shop, before either submitted redevelopment.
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
  arch,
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
import { sonestaWindow, twoOhEight } from '../bloor-central/exhibit.js';
const clay = new M(0x995e4b, 0.0215),
  rose = new M(0xb5806a, 0.0216),
  maroon = new M(0x683636, 0.32);
function globe() {
  // Half dome above the curved iron and glass canopy, with radial glazing bars.
  const p = (i, k) =>
    v(
      4.46 * Math.cos((i * Math.PI) / 18) * Math.cos((k * Math.PI) / 14),
      -0.31 - 3.64 * Math.sin((i * Math.PI) / 18) * Math.cos((k * Math.PI) / 14),
      4.06 + 3.57 * Math.sin((k * Math.PI) / 14),
    );
  for (let i = 0; i < 18; i++) {
    const a = p(i, 0),
      b = p(i + 1, 0);
    quad(b.sub(v(0, 0, 0.78)), a.sub(v(0, 0, 0.78)), a, b, bronze);
    for (let j = 0; j < 7; j++) {
      quad(p(i + 1, j), p(i, j), p(i, j + 1), p(i + 1, j + 1), glazing(-7));
      if (i % 2 === 0) rod(p(i, j), p(i, j + 1), 0.069, bronze, 6);
      if (j % 2 === 0) rod(p(i, j), p(i + 1, j), 0.055, bronze, 6);
    }
  }
  for (const [i, k] of [...'ROYAL SONESTA'].entries()) {
    if (k === ' ') continue;
    const a = Math.PI * (0.5 + (6 - i) / 23);
    const x = 4.5 * Math.cos(a),
      y = -0.38 - 3.68 * Math.sin(a);
    place(v(x, y, 3.48), v(Math.sin(a), Math.cos(a)), () =>
      inscription(k, -0.22, 0, 0, 0.424, 0.435, new M(0xe4c178, 0.51)),
    );
  }
  for (let i = 1; i < 15; i++) {
    const t = (i * Math.PI) / 15;
    const a = v(4.12 * Math.cos(t), -0.31 - 3.393 * Math.sin(t), 3.224);
    rod(a, a.add(v(0, 0, 0.09)), 0.093, lamp, 7);
  }
  arch(0, -0.32, 4.07, 4.53, 0.55, 0.33, rose, 22);
  for (const s of [-1, 1]) {
    const x = 4.88 * s;
    B(x - 0.47, -0.64, 0.16, x + 0.47, 0.43, 8.93, rose);
    B(x - 0.52, -0.74, 0.14, x + 0.52, 0.46, 0.82, lead);
    B(x - 0.24, -0.84, 1.76, x + 0.24, -0.68, 2.84, lamp);
  }
  B(-5.34, -0.61, 8.51, 5.34, 1.01, 9.18, rose);
  B(-3.01, -0.68, 9.14, 3.01, 0.29, 9.55, rose);
  curtain(-4.44, 4.44, 0.23, 0.17, 8.58, 5, 2, [1, 2, 3]);
}
function royalSonesta() {
  // The Bloor axis falls away eastwards. Continue the stone apron below
  // the red awnings all the way to the piers (#170, 1000 s).
  pavement(735.668, 640.256, 781.812, 641.397, .176);
  for(let i=0;i<32;i++)B(735.68+i*1.44,641.103,.176,737.106+i*1.44,641.242,.187,lead);
  const p = [
    [735.72, 641.27],
    [781.78, 641.27],
    [781.7, 701.31],
    [735.35, 701.31],
    [735.35, 681.93],
    [758.91, 681.93],
    [758.91, 663.12],
    [735.72, 663.12],
  ];
  perimeter(p, (w, i) => {
    const n = Math.round(w / 3.62);
    if (!i) {
      place(v(w / 2, 0), X, globe);
      for (const [a, b] of [
        [0, w / 2 - 5.29],
        [w / 2 + 5.29, w],
      ]) {
        curtain(a, b, 0.12, 0.16, 7.46, 9, 2, [3]);
        for (let j = 0; j < 4; j++) {
          const x = a + ((b - a) * j) / 4,
            t = x + (b - a) / 4;
          B(x - 0.08, -0.19, 0.18, x + 0.33, 0.56, 7.54, rose);
          sonestaWindow(x + 0.33, t - 0.09, j, a > 0);
        }
      }
    } else {
      row(0, w, 0, 0.17, 3.91, n, 2.4, 0.69, 3.47, clay, stone, false, 3);
      row(0, w, 0, 3.91, 7.48, n, 2.07, 4.76, 6.98, clay, stone, false, 3);
    }
    for (let j = 0; j < 6; j++) {
      const z = 7.48 + 3.125 * j;
      panel(0, w, 0, z, z + 3.125, clay);
      for (let k = 0; k < n; k++) {
        const x = ((k + 0.5) * w) / n;
        if (!i && (k % 3 !== 1 || Math.abs(x - w / 2) < 1.3)) {
          if (!j && Math.abs(x - w / 2) < 1.3) continue;
          oriel(x, 0, z + 0.36, z + 2.91, 1.16, 0.64, maroon);
        } else {
          // The actual inset is cut into a separate reveal on the flat returns.
          B(x - 1.01, -0.12, z + 0.59, x + 1.01, 0.04, z + 2.79, bronze);
          lights(x - 0.94, x + 0.94, z + 0.69, z + 2.69, 2, bronze, -0.31, 0.61);
          B(x - 1.1, -0.32, z + 0.46, x + 1.1, 0.02, z + 0.62, rose);
        }
      }
    }
    for (const z of [7.47, 23.23, 26.21]) B(0, -0.16, z, w, 0.45, z + 0.21, rose);
  });
  crown(p, 26.5, rose);
  for (const x of [735.75, 775.32]) {
    B(x, 641.31, 26.5, x + 6.43, 649.62, 28.26, clay);
    B(x - 0.13, 641.07, 28.23, x + 6.52, 649.78, 28.39, rose);
  }
  B(743.87, 651.31, 26.51, 764.89, 655.38, 27.24, lead);
  for (let j = 0; j < 11; j++) B(744.2 + j * 1.84, 651.71, 27.23, 745.82 + j * 1.84, 655, 27.47, zinc);
  // Long roof lantern behind the rooms, overlooking the west terrace.
  for (const s of [-1, 1])
    quad(v(739, 688 + s * 3, 26.51), v(753, 688 + s * 3, 26.51), v(753, 688, 27.94), v(739, 688, 27.94), glazing(-7));
  for (let j = 0; j <= 10; j++)
    for (const s of [-1, 1]) rod(v(739 + j * 1.4, 688 + s * 3, 26.51), v(739 + j * 1.4, 688, 27.96), 0.071, iron, 5);
}
function lowerBloor() {
  const shop = rect(782.09, 640.28, 795.05, 687.65);
  perimeter(shop, (w, i) => {
    if (i === 0) {
      curtain(0, w, 0.22, 0.19, 7.84, 6, 2, [1, 2]);
      B(0, -0.182, 2.698, w, 0.28, 2.929, bronze);
      for (const x of [0, 8.96, 12.54]) B(x, -0.14, 0.16, x + 0.41, 0.32, 7.92, lead);
    } else {
      panel(0, w, 0, 0.05, 7.91, stone);
      for (let x = 0; x < w - 0.36; x += 4.31) B(x, -0.16, 0.1, x + 0.35, 0.11, 7.93, ash);
    }
  });
  crown(shop, 7.94, lead);
  const p = rect(795.18, 646.19, 808.03, 677.95);
  perimeter(p, (w, i) => {
    if (i === 0) return;
    curtain(0, w, 0, 0.17, 8.21, Math.round(w / 2), 2, [3]);
  });
  const front = rect(795.24, 640.27, 808.06, 646.17);
  place(v(795.24, 640.27), X, twoOhEight);
  crown(front, 8.56, lead);
  perimeter(p, (w, i) => {
    for (let j = 0; j < 7; j++) {
      const z = 8.21 + j * 3.58;
      B(0, 0.0, z, w, 0.41, z + 0.91, ash);
      lights(0, w, z + 0.91, z + 3.58, Math.round(w / 1.78), iron);
    }
    for (const x of [0, w - 0.27]) B(x, -0.08, 8.21, x + 0.31, 0.31, 33.31, pale);
  });
  crown(p, 33.29, iron);
  B(795.47, 658.78, 33.29, 802.19, 665.44, 37.82, ash);
}
function hyatt() {
  // A low green roof behind the old Park Plaza joins a taller north block.
  // 360322-327 were only present in the distant skyline at this latitude.
  const roof = new M(0x687548, 0.0217);
  for (const [x, y, r, t, h] of [
    [880.3, 661.69, 891.93, 672.06, 5.06],
    [880.55, 672.77, 893.54, 719.39, 21.57],
    [893.57, 678.43, 916.16, 685.82, 19.17],
    [893.61, 685.85, 922.21, 709.87, 16.14],
    [893.53, 709.91, 901.37, 719.4, 19.19],
    [901.42, 709.9, 922.27, 727.18, 13.31],
    [922.31, 673.32, 926.45, 727.72, 13.29],
    [916.4, 673.3, 922.29, 685.81, 13.31],
  ]) {
    const p = rect(x, y, r, t);
    perimeter(p, (w, i) => {
      // Clip 53 at 1445–1475. The dark colonnade continues along Avenue
      // under this link. Its east ground-floor line sits behind the piers.
      if (r > 922.32 && i !== 1) {
        panel(0, w, 0, 4.98, h, stone);
      } else if (i === 1 && r > 922.32) {
        B(0, -0.79, 4.98, w, 0.7, 5.61, bronze);
        panel(0, w, 0, 5.61, h, stone);
        lights(0.16, w - 0.16, 7.12, h - 0.84, Math.ceil(w / 1.7), iron, -0.34, 0.64);
        for (let j = 0; j < w; j += 1.64) B(j, -0.69, 5.61, j + 0.16, 0.12, h, bronze);
      } else {
        panel(0, w, 0, 0.06, h, stone);
        for (let j = 0; j < w - 0.41; j += 4.18) B(j, -0.15, 0.11, j + 0.33, 0.15, h, brown);
        for (let z = 2.2; z < h - 2; z += 3.62) panel(0, w, -0.02, z, z + 1.91, iron);
      }
    });
    crown(p, h, stone);
    if (h === 16.14) {
      B(x + 0.33, y + 0.36, h, r - 0.31, t - 0.42, h + 0.128, roof);
      for (let j = 0; j < 5; j++)
        B(x + 2.46 + 5.72 * j, y + 0.41, h + 0.12, x + 2.69 + 5.72 * j, t - 0.48, h + 0.16, stone);
    }
  }
  const lift = rect(900.91, 672.8, 917.39, 680);
  perimeter(lift, (w, i) => {
    if (i === 2) {
      for (let j = 0; j < 11; j++) {
        const z = 19.28 + j * 3.93;
        panel(0, w, 0, z, z + 1.41, clay);
        lights(0, w, z + 1.41, z + 3.93, 7, iron);
      }
    } else panel(0, w, 0, 14.18, 62.58, clay);
    B(0, -0.3, 62.48, w, 0.29, 63.08, pale);
  });
  crown(lift, 63.09, pale);
  const tower = rect(881.11, 729.94, 926.28, 751.39);
  perimeter(tower, (w, i) => {
    const n = Math.round(w / 3.59);
    if (i === 3) curtain(0, w, 0.18, 0.1, 7.71, n * 2, 2, [2, 3]);
    if (i === 1 || i === 0) panel(0, w, 0, 4.98, 7.71, bronze);
    for (let j = 0; j < 12; j++) {
      const b = 7.71 + j * 3.58;
      panel(0, w, 0, b, b + 1.14, stone);
      lights(0, w, b + 1.14, b + 3.58, n * 2, iron);
    }
    for (let j = 0; j <= n; j++) B((j * w) / n - 0.26, -0.23, 7.71, (j * w) / n + 0.26, 0.48, 50.89, stone);
  });
  crown(tower, 51, bronze);
  B(881.39, 727.24, 0.04, 922.94, 729.91, 47.06, stone);
  B(922.94, 727.24, 4.98, 926.35, 729.91, 47.06, stone);
  place(v(881.4, 727.19), X, () => {
    for (let j = 0; j < 9; j++) {
      const z = 14.22 + j * 3.55;
      lights(0.46, 44.4, z, z + 2.48, 25, bronze, -0.37, 0.76);
    }
    for (let j = 0; j < 12; j++) B(j * 3.69, -0.42, 13, j * 3.69 + 0.39, 0.18, 47.08, pale);
  });
}
export function museum() {
  group('皇家索内斯塔酒店 · Royal Sonesta Yorkville');
  royalSonesta();
  group('贝德福德路以东 · 208 and 210 Bloor Street West');
  lowerBloor();
  group('柏悦酒店北楼与连接廊 · Park Hyatt north tower and link');
  hyatt();
  group('博物馆以北的附楼 · Avenue Road service courts');
  // The Yorkville passage and west loading bay abut specific surveyed wings.
  const p = rect(952.51, 695.61, 957.06, 701.59);
  perimeter(p, (w, i) => {
    if (i === 1) return;
    for (let j = 0; j < 11; j++) {
      const z = 0.15 + j * 3.61;
      panel(0, w, 0, z, z + 1.36, stone);
      lights(0, w, z + 1.36, z + 3.61, Math.ceil(w / 1.73), bronze);
    }
  });
  crown(p, 39.92, pale);
  // 359533 is internal to the rebuilt Renaissance podium, x=961..970.
  B(982.68, 576.04, 0.12, 990.4, 586.21, 3.49, ash);
  B(982.54, 575.91, 3.49, 990.56, 586.36, 3.61, lead);
  for (let j = 0; j < 2; j++)
    for (let k = 0; k < 13; k++)
      B(983.16 + 3.61 * j, 575.91, 0.29 + 0.215 * k, 986.32 + 3.61 * j, 576.12, 0.47 + 0.215 * k, iron);
  for (const x of [983.04, 986.46, 990.09]) rod(v(x, 575.46, 0.16), v(x, 575.46, 1.18), 0.104, lead, 9);
}
