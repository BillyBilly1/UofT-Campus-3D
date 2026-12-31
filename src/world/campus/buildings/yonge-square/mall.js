import { glassRoof } from './backstage.js';
import { booth, warm, atm, rack, stacks, flasks, barrier, bureau, clothes } from './windows.js';
import { concourse, cfLetters, cfWindow, hmCases } from './rotunda.js';
// Street elevations keyed to the successive breaks in the CF leasing plan.
// The internal promenade and tenant stock are represented only at windows.
import {
  B,
  v,
  M,
  group,
  span,
  rodZ,
  tube,
  quad,
  emitter,
  grid,
  sashRow,
  lintel,
  arch,
  coping,
  vent,
  panel,
  glazing,
  text,
  board,
  display,
  shop,
  curtain,
  flagSign,
  canopy,
  ribbon,
  door,
  slate,
  marine,
  iron,
  zinc,
  amber,
  white,
  ivory,
  ice,
  coal,
  cream,
  stone,
  brickRed,
  oak,
  lead,
  lamp,
  brass,
  ruby,
  red,
  mint,
  bronze,
  forest,
  ash,
  clay,
  sand,
} from './parts.js';
import {} from './plan.js';
const evergreen = new M(0x2c523e, 0.46),
  porcelain = new M(0xe2e7e8, 0.353),
  sepia = new M(0x76513d, 0.35),
  glacier = new M(0x8abbd9, -7),
  indigo = new M(0x34465a, 0.471),
  pearl = new M(0xbac4c8, 0.44),
  terracotta = new M(0xac6c50, 0.0215);
function hm(x, y, z, k) {
  for (let path of [
    [
      [0, 0],
      [0.23, 1],
    ],
    [
      [0.47, 0],
      [0.7, 1],
    ],
    [
      [0.04, 0.47],
      [0.63, 0.59],
    ],
    [
      [1.07, 0],
      [1.38, 1],
      [1.52, 0.07],
      [1.97, 1],
      [1.78, 0.04],
    ],
    [
      [1.09, 0.13],
      [0.76, 0.54],
      [0.87, 0.69],
      [0.99, 0.66],
      [0.91, 0.51],
      [0.63, 0.21],
      [0.83, 0.16],
      [1.06, 0.49],
    ],
  ]) {
    const at = ([a, b]) => v(x + k * a, y, z + k * b);
    for (let i = 1; i < path.length; i++)
      tube(at(path[i - 1]), at(path[i]), path.length > 5 ? 0.031 * k : 0.06 * k, red);
  }
}
function truss(a, b, z, h, y) {
  for (let q of [a, b]) for (let d of [0, 1.8]) B(q - 0.14, y + d, z, q + 0.14, y + d + 0.18, h, ice);
  const n = Math.ceil((h - z) / 2.77),
    step = (h - z) / n;
  for (let j = 0; j < n; j++) {
    let t = z + j * step;
    for (let x of [a, b]) tube(v(x, y, t), v(x, y + 1.8, t + step), 0.092, ice);
    tube(v(a, y + 1.82, t), v(b, y + 1.82, t), 0.083, ice);
    tube(v(a, y + 1.82, t), v(b, y + 1.82, t + step), 0.078, zinc);
  }
}
function galleryEntrance() {
  group('CF Toronto Eaton Centre • Yonge cross-aisle upper portal');
  // East end of the naturally lit gallery. #185 at 0 s.
  span([1568.27, -1177], [1568.27, -1163.52], (w) => {
    // Opening and vestibule below 4.27 m belong to east/eaton.
    grid(0, w, 0, 4.27, 20.82, 7, 4, ice, 0.094, 0.13, { pane: glacier });
    canopy(0.09, w - 0.12, -0.21, 3.83, 2.07, ice);
    board(0.13, w - 0.13, -0.32, 5.71, 1.27, 'CF TORONTO EATON CENTRE', indigo);
    for (let j = 0; j <= 6; j++) tube(v((j * w) / 6, 0.71, 4.1), v(w / 2, 9.62, 18.33), 0.076, ice);
  });
}
function tower() {
  group('250 Yonge • doorway, former department store link');
  span([1572.15, -1224.89], [1572.15, -1177], (w) => {
    for (const x of [17.724, 23.811, 28.773]) {
      B(x - 0.376, 5.864, 0.21, x + 0.376, 7.834, 0.994, zinc);
      panel(x - 0.344, x + 0.344, 5.804, 0.826, 1.024, glazing());
    }
    bureau(22.436, 5.269, stone);

  });
  B(1531.80, -1237.4, 0.08, 1562.87, -1180.56, 16.06, slate);
  B(1528.85, -1237.4, 5.204, 1531.81, -1180.56, 16.061, slate);
}
function parking() {
  group('CF Toronto Eaton Centre • Shuter, Yonge Parkade and Club Monaco');
  span([1573.06, -1240.96], [1572.15, -1224.89], (w) => {
    shop(2.883, w, 4.26, [0, .184, .356, .521, .786, 1], [1], brass);
    for (const x of [3.116, w - 2.992])
      rack(x, x + 1.932, 1.623, [coal, forest, ash, brickRed, cream], 2.31, brass);
    stacks(3.126, 0.44, 4, [brickRed, ash, ivory, forest]);
    for (const x of [w - 6.021, w - 4.617, w - 3.573]) {
      B(x - 0.417, 0.741, 0.213, x + 0.416, 1.365, 0.658, oak);
      B(x - 0.192, 0.825, 0.67, x + 0.196, 1.29, 1.026, bronze);
      for (const s of [-1, 1]) tube(v(x + s * 0.149, 0.929, 1.011), v(x, 0.936, 1.193), 0.025, brass);
    }
    sashRow(0, w, 0, 4.26, 12.24, 6, terracotta, stone, true, 0.87, 2, 2, zinc);
    B(0, 0, 12.24, w, 0.52, 23.57, terracotta);
    display(w * 0.5, -0.15, 17.14, w - 1.36, 8.02, 2, ice);
    lintel(0, w, 23.67, cream);

  });
  span([1573.28, -1256.13], [1573.06, -1240.96], (w) => {
    for (let x of [0, w - 1.69]) B(x, -0.06, 0.176, x + 1.69, 16, 4.09, stone);
    // Vehicle lane and approach ramp share one grade in east/tower-steps.
    B(0, -0.064, 3.85, w, 16, 4.31, zinc);
    grid(0, w, 0, 6.38, 11.1, 8, 1, lead, 0.09, 0.11);
    B(0, 0, 11.08, w, 1.08, 24.28, sand);
    for (let x of [1.42, w - 1.42]) {
      panel(x - 0.81, x + 0.81, -0.065, 12.34, 20.47, glazing());
      arch(x, -0.09, 20.47, 0.81, 0.23, 0.094, stone);
    }
    display(w / 2, -0.24, 17.61, 8.1, 11.01, 1, pearl);
    arch(w / 2, -0.16, 20.97, 4.16, 0.33, 0.17, pearl, 32);
  });
  span([1573.69, -1290.32], [1573.28, -1256.13], (w) => {
    shop(0, w, 4.22, [0, 0.1, 0.2, 0.29, 0.38, 0.47, 0.56, 0.65, 0.73, 0.82, 0.91, 1], [0], iron, 0.72, stone);
    for (const [a, b] of [
      [0.54, 4.95],
      [6.71, 9.71],
      [14.45, 18.35],
      [20.33, 24.55],
      [29.84, 33.39],
    ]) {
      rack(a, b, 2.76, [cream, ice, slate, ivory, lead, ash, stone, oak], 2.376, brass);
      stacks(a + 0.291, 0.938, 4, [cream, stone, ivory, lead, ash]);
      warm((a + b) / 2, 1.648, 4.04, 2.883, brass);
    }
    sashRow(0, w, 0, 4.23, 12.38, 6, terracotta, clay, true, 0.87, 2, 2, zinc);

    B(0, 0, 12.38, w, 0.37, 23.42, terracotta);
    display(w * 0.5, -0.41, 17.73, w - 1.74, 9.21, 0, ice);
    lintel(0, w, 23.59, cream);
  });
}
function south() {
  group('CF Toronto Eaton Centre • Queen Station and Trinity crossing');
  span([1574.12, -1310.56], [1573.69, -1290.32], (w) => {
    for (let q of [0, w - 2.67]) B(q, -0.13, 0.16, q + 2.71, 3.2, 18.83, ice);
    grid(2.71, w - 2.71, 0.035, 3.714, 17.92, 7, 3, ice, 0.108, 0.193, { pane: glacier });
    canopy(1.61, w - 1.51, 0, 3.79, 2.71, pearl);
    board(3, w - 3, -0.16, 3.02, 0.61, 'TTC  QUEEN', iron);
    text('SEPHORA', w / 2, -0.13, 9.59, 6.75, 0.87, white);
    B(0, -0.27, 17.71, w, 0.72, 19.42, ivory);
    truss(4.06, w - 4.06, 17.67, 37, 0.22);
    for (let s of [-1, 1]) {
      let p = [w * 0.5, -1.79],
        q = [w * 0.5 + s * 3.67, 5.61];
      span(...(s > 0 ? [p, q] : [q, p]), (len) =>
        display(len / 2, -0.14, 28.31, len, 16.77, s > 0 ? 0 : 1, ice),
      );
    }
  });
  group('CF Toronto Eaton Centre • Milestones, 218 to 200 Yonge');
  span([1574.84, -1360.89], [1574.12, -1310.56], (w) => {
    shop(0, 12.7, 4.41, [0, 0.19, 0.32, 0.48, 0.64, 0.81, 1], [2], bronze);
    rack(0.914, 3.61, 1.85, [ivory, bronze, ash, lead, stone]);
    bureau(9.776, 2.577, bronze);
    for (const x of [7.22, 8.668, 10.883, 11.612]) warm(x, 1.233, 4.069, 2.593, bronze);
    B(0, 0.13, 4.41, 12.7, 0.71, 15.83, cream);
    display(6.27, -0.14, 9.99, 10.39, 8.86, 1, brass);
    curtain(12.7, w, 0, 0.09, 4.62, 18, 1, [11, 12], 6.27);
    for (let i = 0; i < 12; i++) {
      let x = 13.78 + 3.07 * i;
      if (i !== 7 && i !== 8) booth(x, 1.636, i < 4 ? bronze : brickRed, i < 4 ? 'round' : 'wood');
      rodZ(x, 1.84, 2.4, 4.61, 0.021, iron, 5);
      rodZ(x, 1.84, 2.2, 2.47, 0.24, lamp, 7, 0.14);
    }
    B(12.7, -0.26, 4.28, w, 0.57, 5.53, coal);
    text('MILESTONES', 39.5, -0.31, 4.98, 9.69, 0.83, white, 0.08);
    text('GRILL AND BAR', 39.5, -0.31, 4.46, 4.51, 0.25, white);
    B(12.7, 0, 5.53, w, 1.02, 16.12, cream);
    for (let q of [14.04, 30.11, w - 1.46]) B(q, -0.38, 5.11, q + 1.37, 0.48, 16.32, stone);
    display(22.62, -0.39, 10.24, 13.3, 8.44, 3);
    B(32.44, -0.11, 6.05, 47.53, 0.37, 14.94, iron);
    for (let i = 0; i < 19; i++) B(32.78 + i * 0.763, -0.18, 6.32, 33.46 + i * 0.763, -0.06, 14.71, oak);
    B(35.77, -0.37, 6.91, 44.1, -0.12, 14.16, ivory);
    const pt = (a) => v(39.92 + Math.sin(a) * 3, -0.431, 10.53 + Math.cos(a) * 3);
    for (let i = 0; i < 32; i++) tube(pt((i * Math.PI) / 16), pt(((i + 1) * Math.PI) / 16), 0.068, iron);
    for (let a of [0.57, 4.13]) tube(v(39.92, -0.44, 10.53), pt(a), 0.081, coal);
    flagSign(w - 0.96, -0.14, 4.72, 1.53, 3.34, 'M', coal);
    for (let q of [0, 12.73, 30.24]) {
      const t = q === 0 ? 12.73 : q === 12.73 ? 30.24 : w;
      lintel(q, t, 16.21, ice, 0.27);
    }
  });
  span([1575.6, -1403.01], [1574.84, -1360.89], (w) => {
    const runs = [0, 12.62, 20.86, 31.79, w];
    for (let j = 0; j < 4; j++) {
      let a = runs[j],
        b = runs[j + 1],
        k = [iron, brass, zinc, lead][j];
      shop(
        a,
        b,
        4.4,
        [
          [0, 0.21, 0.35, 0.53, 0.73, 0.86, 1],
          [0, 0.14, 0.33, 0.69, 0.84, 1],
          [0, 0.22, 0.39, 0.61, 0.77, 1],
          [0, 0.27, 0.42, 0.63, 0.84, 1],
        ][j],
        [[2], [0], [1], [3]][j],
        k,
        0.72,
      );
      B(a, 0.04, 4.38, b, 0.67, 17.29, [ash, ivory, stone, clay][j]);
      if (!j || j === 2) grid(a, b, -0.23, 5.3, 10.89, 6, 1, k, 0.094, 0.18, { trim: k });
      if (j === 1 || j === 3) display((a + b) / 2, -0.36, 10.37, b - a - 1.25, 9.96, j === 1 ? 0 : 3);
      if (j === 0) board(a, b, -0.23, 3.48, 0.91, '200 YONGE', lead, white);
      if (j === 3) board(a, b, -0.23, 3.58, 0.81, 'RW AND CO', iron);
      if (!j) {
        bureau(a + 2.32, 2.031, stone);
        barrier(a + 8.12, b - 0.62, 1.764);
        for (let u = a + 8.996; u < b - 0.368; u += 0.771) B(u, 2.24, 0.22, u + 0.441, 3.47, 1.12, ice);
      } else if (j === 1) {
        rack(a + 2.12, b - 0.331, 1.66, clothes, 2.411, brass);
        stacks(a + 2.461, 0.652, 6, clothes);
      } else if (j === 2) {
        stacks(a + 0.54, 1.113, 3, [ash, lead, cream]);
        stacks(a + 5.692, 1.288, 8, clothes);
        rack(a + 5.03, b - 0.746, 2.858, clothes);
      } else {
        rack(a + 0.471, a + 3.59, 2.547, [cream, stone, ash, lead, slate, marine, zinc], 2.179, brass);
        stacks(a + 1.356, 0.914, 5, [ivory, ash, cream, lead]);
        for (const x of [a + 1.24, a + 4.313, b - 1.067]) warm(x, 1.233, 4.013, 2.499, zinc);
      }
      lintel(a, b, 17.29, k, 0.3);
    }
  });
  // Legacy solid behind only the surviving Yonge storefronts.
  // The new upper roof and gallery cover the remainder, with both
  // sides explicitly open at the OSM James / Yonge passage.
  B(1564.834, -1403.11, 0.08, 1565.46, -1308.31, 15.71, zinc);
  B(1564.834, -1296.61, 0.08, 1565.46, -1272.748, 8.266, zinc);
  B(1564.834, -1272.748, 0.08, 1565.46, -1256.13, 4.409, zinc);
  B(1564.834, -1240.68, 0.08, 1565.46, -1237.4, 8.264, zinc);
  group('CF Toronto Eaton Centre • glass vault, Trinity Square entrance');
  // Roof and east shafts belong to the new CF north assembly.

}
export function mall() {
  galleryEntrance();
  tower();
  parking();
  south();
}
