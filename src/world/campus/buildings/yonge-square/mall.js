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
function rotunda() {
  group('CF Toronto Eaton Centre • Dundas rotunda and TMU');
  const P = (a) => [1550.41 + 14.41 * Math.cos(a), -1021.98 + 14.41 * Math.sin(a)];
  // Doors form a fan, under the curved, projecting metal cornice.
  cfLetters();
  for (let j = 0; j < 12; j++) {
    const a = (Math.PI * j) / 24,
      b = (Math.PI * (j + 1)) / 24;
    span(P(a), P(b), (w) => {
      B(0, 0.08, 0.092, w, 5.54, 0.19, ash);
      if (j >= 2 && j < 11) door(w / 2, 0.043, 0.194, w - 0.06, 2.81, zinc);
      else panel(0, w, 0.03, 0.19, 3.004, glazing());
      for (let [t, h] of [
        [3, 4.3],
        [4.4, 6.07],
        [6.18, 10.33],
      ]) {
        panel(0, w, 0.04, t, h, glazing());
        B(0, -0.083, t, w, 0.21, t + 0.081, pearl);
      }
      B(0, -0.04, 0.194, 0.072, 0.22, 10.41, zinc);
      B(0, -0.87, 3.66, w, 0.64, 3.83, ice);
      B(0, 0, 10.33, w, 1.11, 15.05, porcelain);
      B(0, -0.34, 10.91, w, 0.24, 13.63, coal);
      cfWindow(w, j, hm);
      if (j % 3 === 0) {
        rodZ(w / 2, 0.48, 0.19, 10.37, 0.21, ice);
        emitter(v(w / 2, -0.32, 3.59), 5.11, 2.77, 0xfff5d8);
      }
    });
  }
  // The interior escalator rails turn up behind the entry glazing.
  concourse(hm);

  for (let i = 0; i < 23; i++) {
    const t = -1016.39 - i * 0.34;
    B(1550, t, 0.186, 1553.1, t + 0.34, 0.36 + i * 0.171, ash);
    B(1550, t + 0.31, 0.317 + i * 0.171, 1553.1, t + 0.341, 0.37 + i * 0.171, zinc);
  }

  span(P(0.369), P(1.085), (w) => board(0.64, w - 0.63, -1.35, 3.01, 0.59, 'TTC   TMU   STATION', iron, white));
  span([1566.41, -1025.56], [1550.37, -1005.41], (w) => {
    truss(1, w - 1, 12.67, 39.58, 1.2);
    display(w / 2, -2.05, 25.06, w - 0.25, 19.61, 3, pearl);
    for (let i = 0; i < 6; i++) {
      const x = 1 + (i * (w - 2)) / 5;
      tube(v(x, 1.21, 37.4), v(w * 0.5, 6.34, 15), 0.094, ice);
    }
  });
  span([1550.42, -1007.58], [1464, -1007.58], (w) => {
    curtain(0, 43, 0, 0.09, 13.46, 21, 2, [1, 2, 7, 8], 5.22);
    rack(0.44, 1.95, 1.31, [coal, brickRed, stone, ash, oak]);
    for (const [l, r] of [
      [6.57, 9.17],
      [10.21, 13.52],
      [19.26, 22.81],
      [26.26, 28.28],
    ]) {
      rack(l, r, 1.67, clothes, l > 18 ? 2.55 : 2.18, zinc);
      stacks(l, 0.48, 3, [ivory, ash, brickRed, coal]);
    }
    for (const x of [32.54, 37.99]) bureau(x, 3.715, ivory);
    display(11, -0.27, 8.79, 16.91, 7.92, 2, ice);
    hm(1.39, -0.16, 3.62, 0.94);
    for (let x of [21.3, 25.5, 29.7, 33.9, 38.1]) B(x, -0.61, 0.13, x + 0.33, 1.81, 15.11, pearl);
    grid(43, w, 0, 0.14, 14.1, 18, 3, ice, 0.15, 0.88, { trim: zinc, bay: 4, profile: 1 });
    board(45, 67, -0.34, 3.27, 1.46, 'CF TORONTO EATON CENTRE', coal);
    grid(0, w, 1.15, 13.47, 33.46, 37, 4, ice, 0.094, 1.64, { trim: ice, pane: glacier });
  });
  group('CF Toronto Eaton Centre • H and M light wall and BMO');
  span([1564.82, -1052.01], [1564.82, -1021.98], (w) => {
    curtain(0, w, 0, 0.079, 4.14, 15, 1, [1, 2, 3, 4, 11, 12], 5.87);
    for (let x of [0, 5.2, 10.4, 15.6, 20.8, 26]) rodZ(x, 1.81, 0.17, 4.36, 0.221, pearl);
    B(0, 0.01, 4.11, w, 1.59, 13.71, porcelain);
    for (let k = 0; k < 12; k++) B(k * 2.5, -0.057, 4.14, k * 2.5 + 0.054, 0.17, 13.71, zinc);
    for (let z of [4.22, 7.21, 10.53, 13.53]) B(0, -0.084, z, w, 0.12, z + 0.061, zinc);
    display(14.55, -0.3, 8.79, 19.43, 8.15, 0, ice);
    hm(0.72, -0.22, 4.43, 1.13);
    hm(1.71, -0.04, 13.7, 2.69);
    canopy(0.06, w - 0.11, -0.09, 4.07, 1.68, ice);
    text('BMO', 8.34, -0.13, 3.47, 3.96, 0.69, marine);
    atm(6.867, 2.853);
    atm(8.349, 2.853);
    for (const x of [11.74, 15.81, 19.26, 26.339]) {
      const z = x < 14 ? 2.49 : 2.61;
      warm(x, 1.11, 3.773, z, ice);
    }
    hmCases();
    grid(0, w, 1.04, 13.74, 33.28, 12, 4, zinc, 0.08, 0.44, { pane: glacier, bay: 5 });
  });
  span([1568.44, -1055.61], [1564.82, -1052.01], (w) => curtain(0, w, 0, 0.09, 14.81, 2, 3));
  B(1464, -1055.67, 0.09, 1543, -1013.74, 33.16, ash);
  B(1543, -1055.67, 0.09, 1558, -1028, 33.16, ash);
  B(1543, -1028, 10.37, 1558, -1013.74, 33.16, ash);
  coping(1464, -1055.67, 1558, -1013.74, 33.17);
}
function eataly() {
  group('CF Toronto Eaton Centre • Eataly and Simons');
  // The northern end of the former department store is set back from
  // the 250 Yonge tower. Tall green fins turn the corner above the loggia.
  span([1568.45, -1163.52], [1568.45, -1055.61], (w) => {
    const cuts = [0, 14.62, 30.5, 48.23, 63.17, 78.66, 93.73, w];
    for (let i = 0; i < 7; i++) {
      const l = cuts[i],
        r = cuts[i + 1];
      curtain(l, r, 0.13, 0.072, 5.71, 7, 1, i === 0 ? [0, 1, 2, 3] : i === 4 ? [1, 2] : [], 6);
      B(l, -0.08, 5.71, r, 0.31, 6.13, sepia);
      grid(l, r, 0.26, 6.13, 11.24, 7, 1, bronze, 0.061, 0.31, { trim: brass, depth: 4.1 });
      const x = (l + r) / 2;
      if (i === 0) {
        flasks(l + 9.12, r - 0.614, 2.27, 18, 5);
        B(l + 9.17, 0.65, 0.23, r - 0.671, 1.336, 0.941, oak);
        for (let k = 0; k < 6; k++) rodZ(l + 9.553 + k * 0.724, 1.02, 0.945, 1.133, 0.282, cream, 12, 0.358);
        board(l + 0.58, l + 7.811, 3.478, 3.024, 0.698, 'EATALY', sepia);
      } else if (i === 1) {
        for (let j = 0; j < 5; j++) {
          const u = l + 1.592 + j * 2.964;
          booth(u, 1.537, forest, 'round');
          warm(u, 1.239, 5.373, 2.383, brass);
        }
        flasks(l + 1, r - 1, 4.397, 32, 4);
      } else if (i === 2) {
        B(l + 1.06, 1.778, 0.231, r - 0.963, 3.143, 1.093, ivory);
        for (let j = 0; j < 19; j++) {
          const u = l + 1.3 + j * 0.814;
          B(u, 1.7, 0.348, u + 0.732, 1.79, 0.987, j % 3 ? cream : stone);
          rodZ(u + 0.36, 2.11, 1.103, 1.219, 0.296, [bronze, oak, brickRed][j % 3], 12);
        }
        panel(l + 1.19, r - 1.18, 1.771, 1.114, 1.789, glazing());
        for (let j = 0; j < 5; j++) warm(l + 2.084 + j * 3.364, 1.804, 5.38, 2.646, sepia);
      } else if (i === 3) {
        for (let k = 0; k < 3; k++) {
          const a = l + 1.08 + k * 4.4;
          flasks(a, a + 3.83, 1.834, 14, 5);
          B(a - 0.112, 1.4, 2.63, a + 3.978, 2.531, 2.816, brass);
          booth(a + 1.98, 4.031, oak, 'wood');
        }
      } else if (i === 4) {
        for (const u of [l + 8.646, l + 11.846]) rack(u, u + 2.421, 2.212, clothes, 2.204, brass);
        stacks(l + 7.875, 0.917, 8, [ivory, forest, zinc, slate]);
        board(l + 0.66, l + 6.241, 4.026, 2.849, 0.923, 'SIMONS', evergreen, mint);
      } else if (i === 5) {
        for (let j = 0; j < 4; j++) {
          const u = l + 1.13 + j * 3.366;
          rack(u, u + 2.858, 2.79, j % 2 ? clothes : [stone, cream, oak, brickRed, ruby, coal], 2.28, bronze);
          if (j !== 2) stacks(u, 0.884, 4, clothes);
          warm(u + 1.73, 1.34, 5.42, 3.02, ice);
        }
      } else {
        for (let j = 0; j < 5; j++) {
          const u = l + 1.77 + j * 2.429,
            z = 0.541 + 0.236 * (j % 3);
          B(u - 0.957, 1.16, 0.24, u + 0.902, 2.52, z, stone);
          rodZ(u, 1.664, z, z + 0.723, 0.231, j % 2 ? oak : forest, 12, 0.449);
          rodZ(u, 1.664, z + 0.723, z + 0.863, 0.463, brass, 12, 0.297);
          panel(u - 0.867, u + 0.87, 3.788, 0.236, 4.48, [forest, ice, ash, cream, oak][j]);
        }
      }
      for (let k = 0; k < 3; k++) {
        const u = l + ((k + 0.59) * (r - l)) / 3;
        B(u - 1.183, 0.68, 5.076, u + 1.183, 0.81, 5.129, i < 4 ? lamp : white);
      }
      B(l, -0.37, 0.14, l + 0.49, 1.02, 11.71, oak);
      for (let k = 0; k < 4; k++) B(l + k * 0.12, -0.42, 0.14, l + k * 0.12 + 0.061, -0.32, 11.61, brass);
      for (let k = 0; k < 5; k++) B(l + 0.49, -0.061, 6.61 + k * 0.86, r, 0.02, 6.67 + k * 0.86, zinc);
    }
    B(0, -0.41, 11.13, w, 1.17, 12.17, evergreen);
    B(0, 0.37, 12.14, w, 1.37, 15.56, evergreen);
    grid(14.63, w - 2.7, 0.09, 12.18, 15.52, 36, 1, evergreen, 0.084, 0.12, { trim: brass });
    for (let k = 0; k < 312; k++) {
      let x = (k * w) / 312;
      B(x, -0.19, 11.18, x + 0.171, 0.44, 15.65, evergreen);
    }
    B(0, -0.81, 15.63, w, 1.19, 15.99, ice);
    B(0, -0.78, 15.54, w, -0.63, 15.65, lamp);
    grid(0, w, 0.19, 15.96, 33.24, 54, 4, zinc, 0.081, 0.57, {
      trim: ice,
      pane: glacier,
      profile: 1,
      bay: 6,
    });
    for (let j = 0; j < 54; j++) B(j * 2, -0.13, 15.93, j * 2 + 0.12, 0.32, 33.62, pearl);
    text('EATALY', 25, -0.29, 8.87, 13.2, 1.88, white);
    board(0.18, 12.9, -0.31, 4.23, 1.32, 'EATALY', sepia, white, 0.69);
    for (let x of [7.23, 56.4, 97]) text('SIMONS', x, -0.32, 13.46, 10.28, 1.73, mint, 0.06);
    for (let x of [4, 9.42, 21.87, 41.5, 53.48, 84.71]) emitter(v(x, -0.83, 5.32), 8.6, 3.49, 0xffcd84);
    display(88, -0.41, 24.56, 29.41, 14.67, 1, pearl);
  });
  span([1537.46, -1163.52], [1568.45, -1163.52], (w) => {
    curtain(0, w, 0, 0.09, 11.01, 15, 2, [4, 5, 6, 7, 8, 10, 12, 13], 4.16);
    board(w - 14, w, -0.46, 4.53, 1.71, 'EATALY', sepia);
    board(0, 14, -0.13, 5.91, 1.6, 'SIMONS', evergreen, mint);
    B(0, -0.37, 11.14, w, 0.67, 15.71, evergreen);
    text('SIMONS', w - 7, -0.48, 13.48, 9, 1.42, mint);
    grid(0, w, 0.16, 15.7, 33.2, 15, 4, ice, 0.086, 0.45, { pane: glacier });
  });
  B(1464, -1158.21, 0.09, 1562, -1055.64, 33.23, zinc);
  coping(1464, -1163.52, 1568.45, -1055.97, 33.26);
  for (let i = 0; i < 4; i++) vent(1483 + i * 18, -1088, 33.27, 9, 4.27, 3.13);
  // East end of the naturally lit gallery. #185 at 0 s.
  span([1568.27, -1177], [1568.27, -1163.52], (w) => {
    curtain(0, w, 0, 0.08, 20.82, 7, 4, [0, 1, 2, 4, 5, 6], 10.7);
    canopy(0.09, w - 0.12, -0.21, 3.83, 2.07, ice);
    board(0.13, w - 0.13, -0.32, 5.71, 1.27, 'CF TORONTO EATON CENTRE', indigo);
    for (let j = 0; j <= 6; j++) tube(v((j * w) / 6, 0.71, 4.1), v(w / 2, 9.62, 18.33), 0.076, ice);
  });
}
function tower() {
  group('250 Yonge • Bay of offices and meeting rooms');
  const ps = [
    [1525.3, -1222.2],
    [1527.9, -1225.2],
    [1532.5, -1229],
    [1552.5, -1228.7],
    [1555.1, -1228],
    [1556.2, -1225.7],
    [1562.2, -1225.5],
    [1565, -1224.3],
    [1566, -1221.7],
    [1565.9, -1215.7],
    [1568.1, -1214.6],
    [1568.9, -1212.4],
    [1568.6, -1189.9],
    [1567, -1188.1],
    [1567, -1187],
    [1568.41, -1183.53],
    [1567.09, -1177.71],
    [1563.47, -1174],
    [1533, -1174.13],
    [1528, -1176.17],
    [1525.21, -1180.68],
  ];
  ribbon(ps, 16.13, 144.55, 33, 1.81, indigo, glacier, 0.193, pearl);
  // Rounded striped return on the north, versus the blue notched south.
  for (let j = 0; j < 33; j++) {
    let z = 16.13 + (j * 128.42) / 33;
    for (let k = 13; k < 18; k++) span(ps[k], ps[k + 1], (w) => B(0, -0.16, z, w, 0.22, z + 1.55, porcelain));
  }
  vent(1530, -1213, 144.55, 34.1, 23, 6.21, pearl);
  group('250 Yonge • doorway, former department store link');
  span([1572.15, -1224.89], [1572.15, -1177], (w) => {
    shop(0, 13.43, 4.7, [0, 0.15, 0.35, 0.52, 0.74, 0.87, 1], [1], zinc);
    stacks(0.53, 0.73, 3, [ash, cream, coal]);
    rack(5.29, 8.712, 1.286, clothes);
    stacks(9.31, 1.359, 5, clothes);
    for (const x of [17.724, 23.811, 28.773]) {
      B(x - 0.376, 5.864, 0.21, x + 0.376, 7.834, 0.994, zinc);
      panel(x - 0.344, x + 0.344, 5.804, 0.826, 1.024, glazing());
    }
    bureau(22.436, 5.269, stone);
    curtain(13.43, 33.12, 0.34, 0.085, 9.97, 9, 2, [1, 2, 3, 5, 6, 7], 8.77);
    for (let i of [12.33, 33.09]) B(i, -0.22, 0.106, i + 1.07, 0.92, 10.21, ice);
    B(12.31, -0.31, 9.22, 34.16, 0.97, 10.34, ice);
    B(13.41, -1.18, 4.23, 33.1, 0.84, 4.72, zinc);
    text('250', 27.62, -0.07, 6.78, 6.42, 2.56, white);
    for (let t of [14.71, 19.35, 25.4, 30.15]) {
      rodZ(t, 3.31, 0.13, 9.8, 0.25, ice);
      emitter(v(t, -0.84, 4.12), 5.29, 1.87, 0xffe4b3);
    }
    B(0, 0, 4.7, 12.34, 0.73, 10.14, stone);
    for (let i = 0; i < 6; i++) B(0.18 + i * 2, -0.21, 4.74, 0.81 + i * 2, 0.97, 10.24, ivory);
    shop(34.17, w, 4.74, [0, 0.17, 0.35, 0.49, 0.67, 0.85, 1], [4], bronze, 0.74, oak);
    booth(35.442, 1.31, bronze, 'round');
    booth(38.593, 1.042, brickRed, 'wood');
    flasks(34.88, 41.73, 3.616, 16, 4);
    bureau(45.118, 2.641, oak);
    B(34.17, 0.03, 4.74, w, 0.52, 10.31, sepia);
    for (let t = 34.21; t < w; t += 0.21) B(t, -0.04, 4.61, t + 0.073, 0.15, 10.39, oak);
    display(41.42, -0.14, 7.42, 6.2, 5.14, 3);
    for (let i = 0; i < 7; i++) {
      const q = 0.19 + (i * w) / 7;
      B(q, -0.12, 10.18, q + 0.43, 1.27, 16.18, ice);
    }
    for (let j = 0; j < 2; j++) {
      B(0, -0.19, 10.16 + j * 2.81, w, 4.27, 10.69 + j * 2.81, porcelain);
      panel(0, w, 3.73, 10.62 + j * 2.81, 13.02 + j * 2.81, indigo);
      B(0, -0.17, 11.19 + j * 2.81, w, 0.14, 11.33 + j * 2.81, ice);
    }
    B(0, -0.18, 15.56, w, 4.38, 16.21, ice);
  });
  B(1469, -1240, 0.08, 1562.87, -1173.11, 16.06, slate);
}
function parking() {
  group('CF Toronto Eaton Centre • Shuter, Yonge Parkade and Club Monaco');
  span([1573.06, -1240.96], [1572.15, -1224.89], (w) => {
    shop(0, w, 4.26, [0, 0.2, 0.35, 0.49, 0.66, 0.82, 1], [2], brass);
    for (const x of [1.256, w - 2.992])
      rack(x, x + 1.932, 1.623, [coal, forest, ash, brickRed, cream], 2.31, brass);
    stacks(1.246, 0.44, 4, [brickRed, ash, ivory, forest]);
    for (const x of [w - 6.021, w - 4.617, w - 3.573]) {
      B(x - 0.417, 0.741, 0.213, x + 0.416, 1.365, 0.658, oak);
      B(x - 0.192, 0.825, 0.67, x + 0.196, 1.29, 1.026, bronze);
      for (const s of [-1, 1]) tube(v(x + s * 0.149, 0.929, 1.011), v(x, 0.936, 1.193), 0.025, brass);
    }
    sashRow(0, w, 0, 4.26, 12.24, 3, terracotta, stone, true, 0.84, 2, 2, zinc);
    B(0, 0, 12.24, w, 0.52, 23.57, terracotta);
    display(w * 0.5, -0.15, 17.14, w - 1.36, 8.02, 2, ice);
    lintel(0, w, 23.67, cream);
    text('ROOTS', w * 0.5, -0.21, 3.81, 3.88, 0.59, ivory);
  });
  span([1573.28, -1256.13], [1573.06, -1240.96], (w) => {
    for (let x of [0, w - 1.69]) B(x, -0.06, 0.176, x + 1.69, 16, 4.09, stone);
    B(1.69, 0.13, 0.205, w - 1.69, 16, 0.227, ash);
    B(0, -0.064, 3.85, w, 16, 4.31, zinc);
    panel(1.69, w - 1.69, 15.98, 0.21, 3.86, iron);
    for (let q = 1.31; q < 16; q += 2.66) B(2.1, q, 3.72, w - 1.96, q + 0.09, 3.87, lamp);
    for (let x of [2.01, 6.42, 9.76, 12.97]) rodZ(x, 1.44, 0.2, 1.24, 0.097, amber, 8);
    for (let j of [0, 1]) B(2.06 + 6.26 * j, 3.9, 0.35, 6.37 + 6.26 * j, 4.12, 1.07, iron);
    board(0.32, w - 0.32, -0.24, 3.89, 1.23, 'YONGE PARKADE', iron, lamp);
    board(0.29, w - 0.29, -0.26, 5.1, 1.26, 'CF TORONTO EATON CENTRE', iron, white, 0.45);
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
    for (let x of [8.6, 25.6]) text('CLUB MONACO', x, -0.32, 11.61, 7.9, 0.57, brass);
    B(0, 0, 12.38, w, 0.37, 23.42, terracotta);
    display(w * 0.5, -0.41, 17.73, w - 1.74, 9.21, 0, ice);
    lintel(0, w, 23.59, cream);
  });
}
function south() {
  group('CF Toronto Eaton Centre • Queen Station and Trinity crossing');
  span([1574.12, -1310.56], [1573.69, -1290.32], (w) => {
    for (let q of [0, w - 2.67]) B(q, -0.13, 0.16, q + 2.71, 3.2, 18.83, ice);
    curtain(2.71, w - 2.71, 0.035, 0.08, 17.92, 7, 3, [0, 1, 2, 3, 4, 5, 6], 9.44);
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
  B(1469, -1403.11, 0.08, 1565.46, -1237.4, 24.87, zinc);
  coping(1469, -1403.11, 1565.46, -1237.4, 24.87);
  for (let [b, t, x, h] of [
    [-1291, -1225, 1572.5, 23.28],
    [-1360, -1291, 1573.5, 15.82],
    [-1403, -1360, 1574.5, 17.17],
  ]) {
    coping(1558, b, x, t, h, cream);
    B(1564, b, h - 0.33, x - 0.61, t, h - 0.13, ash);
    vent(1565.58, b + 6, h, 4.37, 2.07, 2.89);
  }
  group('CF Toronto Eaton Centre • glass vault, Trinity Square entrance');
  glassRoof();
  for (let j = 0; j < 14; j++) {
    const p = (a, y) =>
      v(1518 - 12.16 * Math.cos((a * Math.PI) / 14), y, 24.69 + 10.84 * Math.sin((a * Math.PI) / 14));
    for (let y = -1403; y < -1175; y += 6) {
      quad(p(j, y), p(j + 1, y), p(j + 1, y + 6), p(j, y + 6), glazing(-7));
      tube(p(j, y), p(j + 1, y), 0.109, ice);
    }
    tube(p(j, -1403), p(j, -1175), 0.081, zinc);
  }
  span([1468.86, -1240], [1468.86, -1403], (w) => {
    grid(0, w, 0, 0.179, 24.82, 61, 5, zinc, 0.15, 0.82, { trim: bronze, bay: 4 });
    curtain(53.31, 78.47, -0.89, 0.19, 24.9, 11, 4, [1, 2, 3, 4, 5, 6], 3.71);
    canopy(54, 77, -1, 4.23, 2.81);
    board(56, 74, -1.24, 4.37, 1.12, 'CF TORONTO EATON CENTRE', iron);
  });
}
export function mall() {
  rotunda();
  eataly();
  tower();
  parking();
  south();
}
