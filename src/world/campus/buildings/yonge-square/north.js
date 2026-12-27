import { plantRoom } from './backstage.js';
import { booth, warm, rack, stacks, barrier, bureau, clothes } from './windows.js';
import {
  v,
  B,
  tube,
  rodZ,
  M,
  group,
  span,
  elevation,
  grid,
  curtain,
  coping,
  vent,
  sashRow,
  lintel,
  canopy,
  glazing,
  text,
  panel,
  board,
  display,
  shop,
  counter,
  menu,
  ribbon,
  ice,
  lead,
  ash,
  coal,
  oak,
  brass,
  iron,
  lamp,
  slate,
  white,
  amber,
  red,
  mint,
  ruby,
  brickRed,
  bronze,
  forest,
  zinc,
  stone,
  cream,
  ivory,
  marine,
  lumen,
} from './parts.js';
import { tenor } from './plan.js';
const blueGlass = new M(0xa7cede, -7),
  pewter = new M(0x55595d, 0.442);
function pylon() {
  // Steel back and walkways of the twin-sided sign. The short north blade
  // sticks out above Foot Locker, independently of the low corner ticker.
  for (let x of [1552.3, 1564.4])
    for (let y of [-970, -966]) {
      B(x - 0.24, y - 0.24, 9.27, x + 0.24, y + 0.24, 37.12, lead);
      for (let j = 0; j < 8; j++) {
        const t = 10 + j * 3.39;
        tube(v(x, y, t), v(x, y === -970 ? -966 : -970, t + 3.34), 0.088, zinc);
        tube(v(x, y, t), v(x === 1552.3 ? 1564.4 : 1552.3, y, t + 3.31), 0.069, zinc);
      }
    }
  for (let z of [10, 17.6, 26.98, 37.1]) {
    B(1549, -971.55, z, 1567.2, -964.5, z + 0.19, iron);
    for (let i = 0; i < 14; i++) rodZ(1549 + i * 1.39, -971.36, z, z + 0.71, 0.023, zinc, 5);
    tube(v(1549, -971.36, z + 0.71), v(1567, -971.36, z + 0.71), 0.03, zinc);
  }
  span([1548.9, -975], [1568.65, -972], (w) => {
    display(w / 2, 0, 31.89, w, 9.8, 0);
    display(w / 2, 0, 22.23, w, 8.92, 3);
    display(w / 2, 0, 14.02, w, 6.99, 1);
  });
  span([1568.65, -963], [1548.9, -964], (w) => display(w / 2, 0, 25.21, w, 23.09, 2));
}
// Edward Street is the service side of the Atrium. The mall's 2025 plan
// marks a public entry here. Its parking access is west towards Bay.
// Keep this side of the property within the existing Yonge footprint.
function edward() {
  const stoneTile = new M(0xaa9c8e, 0.0212);
  span([1566, -920], [1462, -920], (w) => {
    B(0.06, 0.011, 0.078, w, 3.414, 0.212, stone);
    B(0.04, 0.019, 9.123, w, 3.611, 9.324, zinc);
    for (const x of [0.08, 25.651, 75.031, 90.544, w - 0.13])
      B(x, 0.112, 0.189, x + 0.094, 3.491, 9.121, lead);
    for (const [z, d, t, paint] of [
      [4.226, 0.14, 4.337, lead],
      [4.337, 0.219, 4.719, stoneTile],
      [4.719, 0.264, 4.854, ivory],
      [8.526, 0.128, 9.109, stone],
      [9.126, 0.204, 9.327, zinc],
    ]) B(0.013, -d, z, w, 0.432, t, paint);
    // The Yonge end wraps the glass display bays.
    curtain(0.104, 25.741, 0.166, 0.193, 4.278, 13, 1, [], 3.193);
    grid(0.081, 25.713, 0.122, 4.871, 8.613, 13, 1, zinc, 0.159, 0.69, { pane: blueGlass });
    for (const x of [3.783, 11.69, 19.573]) {
      B(x - 1.694, 1.106, 0.212, x + 1.694, 2.563, 0.542, stone);
      rack(x - 1.311, x + 1.224, 1.627, clothes, 2.053);
      stacks(x - 1.392, 0.616, 3, [slate, ice, marine]);
      B(x - 1.617, 1.026, 3.748, x + 1.551, 1.133, 3.866, lamp);
    }
    for (let k = 0; k < 5; k++) {
      const x = 0.021 + 5.119 * k;
      B(x, -0.131, 9.307, x + 0.362, 0.318, 19.381, zinc);
      grid(x + 0.359, x + 5.117, -0.053, 9.306, 19.373, 2, 3, pewter, 0.117, 0.559, {pane: blueGlass});
    }
    B(25.613, -0.109, 9.296, 26.075, 0.263, 19.373, zinc);
    // Precast returns, a screened ventilation level and two loading shutters.
    for (const [a, b] of [[25.761, 75.073], [90.477, w]]) {
      const n = a < 26 ? 8 : 2;
      for (let k = 0; k < n; k++) {
        const l = a + k * (b - a) / n, r = l + (b - a) / n;
        const dock = a < 26 && (k === 4 || k === 5);
        B(l, 0.121, 0.194, r, 0.487, 8.621, stoneTile);
        B(l, -0.206, 0.21, l + 0.482, 0.426, 8.919, stone);
        B(l, -0.277, 0.207, l + 0.509, 0.302, 0.849, pewter);
        B(l + 0.451, -0.032, 4.902, r - 0.033, 0.172, 8.474, lead);
        for (let j = 0; j < 18; j++) {
          const z = 5.03 + j * 0.187;
          B(l + 0.521, -0.146, z, r - 0.112, 0.039, z + 0.061, pewter);
        }
        for (let x = l + 0.812; x < r; x += 1.471) B(x, -0.17, 4.909, x + 0.061, 0.15, 8.552, zinc);
        if (dock) {
          B(l + 0.611, 0.019, 0.199, r - 0.118, 0.191, 4.221, iron);
          for (let j = 0; j < 19; j++)
            B(l + 0.756, -0.072, 0.246 + j * 0.201, r - 0.271, 0.118, 0.421 + j * 0.201, zinc);
          for (const u of [l + 0.633, r - 0.164]) {
            rodZ(u, -0.454, 0.183, 1.263, 0.097, amber, 8);
            rodZ(u, -0.454, 0.849, 0.939, 0.104, coal, 8);
          }
          board(l + 1.019, r - 0.491, -0.288, 4.354, 0.427, 'RECEIVING', lead, ivory, 0.476);
        } else {
          for (let j = 0; j < 4; j++)
            B(l + 0.493, -0.003, 0.22 + j * 0.998, r - 0.029, 0.16, 1.191 + j * 0.998, j === 0 ? ash : stoneTile);
          if (k % 3 === 1) {
            B(l + 1.241, -0.112, 0.21, l + 3.217, 0.163, 2.986, lead);
            for (const x of [l + 1.324, l + 2.248]) {
              B(x, -0.14, 0.253, x + 0.869, 0.036, 2.856, pewter);
              panel(x + 0.131, x + 0.729, -0.163, 1.344, 2.545, glazing());
              B(x + 0.093, -0.201, 1.116, x + 0.779, -0.089, 1.182, zinc);
            }
            B(l + 0.834, -0.912, 3.019, l + 3.667, 0.402, 3.164, zinc);
          } else {
            B(l + 1.044, -0.143, 1.357, r - 0.51, 0.164, 3.734, lead);
            for (let j = 0; j < 11; j++)
              B(l + 1.157, -0.179, 1.473 + j * 0.189, r - 0.614, -0.051, 1.544 + j * 0.189, pewter);
          }
          B(l + 0.075, -0.322, 2.991, l + 0.421, -0.172, 3.694, iron);
          panel(l + 0.124, l + 0.368, -0.326, 3.068, 3.615, lamp);
        }
      }
    }
    curtain(75.119, 90.455, 0.973, 0.194, 8.603, 8, 2, [2, 3, 4, 5], 3.133);
    for (const x of [75.062, 78.579, 86.933, 90.164]) B(x, -0.109, 0.219, x + 0.412, 1.188, 8.783, pewter);
    canopy(76.353, 89.167, -0.233, 3.346, 1.447, zinc);
    board(78.966, 86.957, -0.429, 3.642, 0.978, 'ATRIUM', iron, white, 0.563);
    board(76.184, 89.427, -0.288, 4.976, 0.729, 'EDWARD STREET ENTRANCE', pewter, ivory, 0.534);
    board(91.44, 95.834, -0.399, 4.244, 0.763, 'PARKING', marine, white, 0.504);
    tube(v(96.143, -0.374, 4.634), v(97.23, -0.374, 4.634), 0.036, ivory);
    for (const s of [-1, 1]) tube(v(97.23, -0.374, 4.634), v(96.933, -0.374, 4.634 + s * 0.217), 0.038, ivory);
  });
}
function atrium() {
  group('Atrium on Bay • folded office tower and 316 Yonge');
  B(1462, -976, 0.09, 1563, -923.41, 9.32, ash);
  edward();
  // Folds run all the way up the blue mirror elevation.
  let p = [[1475, -976]];
  for (let i = 0; i < 6; i++) {
    let x = 1475 + i * 9.16;
    p.push([x + 1.13, -978.3], [x + 8.12, -978.3], [x + 9.16, -976]);
  }
  for (let i = 0; i < 6; i++) {
    let y = -976 + i * 9.25;
    p.push([1532.4, y + 1.06], [1532.4, y + 8], [1529.96, y + 9.25]);
  }
  p.push([1475, -920.5]);
  ribbon(p, 9.29, 56.19, 13, 1.85, pewter, blueGlass, 0.18, zinc);
  for (let x = 1475; x < 1529; x += 9.16) B(x - 0.21, -978, 9.36, x + 0.26, -975.92, 56.23, cream);
  for (let y = -976; y < -922; y += 9.25) B(1529.74, y - 0.2, 9.36, 1532.15, y + 0.24, 56.23, cream);
  vent(1497, -964, 56.2, 13, 8, 3.65);
  span([1462, -979.86], [1542, -979.86], (w) => {
    curtain(0, w, 0, 0.09, 9.65, 38, 2, [1, 2, 13, 14, 22, 28, 29, 30], 3.6);
    for (let x = 0; x < w; x += 9.1) B(x, -0.21, 0.16, x + 0.61, 0.9, 9.81, stone);
    B(0, -0.37, 4.44, w, 0.55, 5.11, cream);
    canopy(46, 67, -0.12, 4.2, 1.57);
    board(45, 65, -0.43, 4.47, 0.72, 'ATRIUM', iron);
  });
  span([1566, -948.45], [1566, -920], (w) => {
    curtain(0, w, 0, 0.09, 9.62, 13, 2, [1, 3, 4, 10, 11]);
    canopy(0, 6, -0.25, 3.25, 1.62);
    board(0, 6, -0.23, 3.38, 0.76, 'ATRIUM', coal);
    board(6, 13.477, -0.17, 3.62, 0.74, '316 YONGE', iron, ice);
    board(13.57, 27.97, -0.267, 3.523, 1.151, 'BLUENOTES', new M(0x173659, 0.32), white);
    rack(13.71, 17.31, 1.823, clothes);
    rack(18.617, 21.572, 1.769, [iron, ash, slate, stone, ivory, marine], 2.13);
    stacks(14.16, 0.686, 5, [iron, marine, slate, ice]);
    stacks(18.48, 0.661, 6, [ivory, slate, iron, marine]);
    bureau(9.97, 2.413, ice);
    grid(6, w, 0.21, 9.5, 19.4, 11, 3, pewter, 0.16, 0.71, { pane: blueGlass, bay: 4 });
  });
  coping(1540, -942, 1565.9, -920, 19.4);
  B(1540, -941.8, 9.25, 1563.49, -920, 19.28, slate);
  group('Atrium • Foot Locker and Rogers at the northwest corner');
  span([1568.33, -964.03], [1568.33, -948.45], (w) => {
    shop(0, w, 4.91, [0, 0.16, 0.32, 0.46, 0.62, 0.82, 1], [2, 3], iron, 1.1, slate);
    for (let x of [0, w - 0.57]) B(x, -0.17, 0.2, x + 0.61, 0.14, 11.53, ivory);
    for (const [j, x] of [1, 10.8].entries()) {
      B(x, 0.66, 0.225, x + 3.59, 1.746, 0.69, iron);
      for (let i = 0; i < 4; i++)
        for (let k = 0; k < 4; k++) {
          const a = x + 0.216 + i * 0.814,
            b = 0.696 + k * 0.416,
            m = [ruby, ice, ivory, coal, amber][(k * 2 + i + j) % 5];
          B(a, 0.87, b, a + 0.624, 1.441, b + 0.05, stone);
          B(a + 0.074, 0.972, b + 0.054, a + 0.553, 1.14, b + 0.103, ivory);
          B(a + 0.088, 0.982, b + 0.103, a + 0.547, 1.132, b + 0.196, m);
          B(a + 0.103, 0.982, b + 0.196, a + 0.271, 1.133, b + 0.297, m);
          for (let t = 0; t < 3; t++)
            B(a + 0.282 + t * 0.057, 0.97, b + 0.159, a + 0.313 + t * 0.057, 1.127, b + 0.211, ice);
        }
      for (const a of [x + 0.15, x + 3.33]) B(a, 1.294, 0.692, a + 0.071, 1.478, 2.256, zinc);
    }
    board(0.59, w - 0.52, -0.31, 3.74, 1.05, 'FOOT LOCKER', coal);
    grid(0.57, w - 0.57, 0, 4.9, 11.5, 8, 1, ice, 0.074, 0.11);
    for (let i = 0; i < 10; i++)
      B(0.56 + i * 0.22, -0.11, 5, 0.66 + i * 0.22, 0.054, 11.37, i % 2 ? white : coal);
    display(8.2, -0.2, 8.17, 8.44, 5.85, 3, ice);
  });
  B(1542, -969, 0.07, 1563.37, -948.48, 11.43, ice);
  coping(1542, -964, 1568.31, -948.42, 11.51);
  const path = [
    [1542, -979.89],
    [1565.91, -979.89],
    [1568.76, -977.01],
    [1568.49, -964.03],
  ];
  for (let i = 0; i < 3; i++)
    span(path[i], path[i + 1], (w) => {
      const n = [5, 1, 3][i];
      for (let j = 0; j < n; j++) {
        let l = (w * j) / n,
          r = (w * (j + 1)) / n;
        shop(
          l + 0.41,
          r - 0.41,
          4.59,
          [0, 0.49, 1],
          i === 1 || (i === 0 && j === 2) ? [0, 1] : [],
          i === 1 ? ruby : zinc,
          0.22,
          ash,
        );
        if (i !== 1) {
          if (i === 0 && j === 2) barrier(l + 0.68, r - 0.68, 3.42);
          else if (j === 0 && i === 2) bureau((l + r) * 0.5, 2.48, ivory);
          else {
            const y = j % 2 ? 1.172 : 1.766;
            B(l + 0.77, y, 0.23, r - 0.77, y + 0.714, 0.977, ivory);
            B(l + 0.72, y - 0.033, 0.971, r - 0.72, y + 0.747, 1.09, ruby);
            for (let x = l + 1.032; x < r - 0.773; x += 0.485) {
              B(x, y + 0.125, 1.096, x + 0.116, y + 0.198, 1.304, iron);
              panel(x + 0.014, x + 0.099, y + 0.116, 1.138, 1.276, j % 2 ? marine : white);
            }
          }
        } else board(l + 0.23, r - 0.23, -0.41, 3.51, 0.79, 'ROGERS', ruby);
        B(l, -0.12, 0.09, l + 0.429, 0.74, 4.77, cream);
        B(r - 0.429, -0.12, 0.09, r, 0.74, 4.77, cream);
        for (let k = 0; k < 6; k++) panel(l, l + 0.42, -0.128, 0.76 + k * 0.62, 0.774 + k * 0.62, ash);
      }
      sashRow(0, w, 0, 4.59, 9.71, n, stone, cream, false, 0.48, 1, 1, zinc);
      lintel(0, w, 4.81, cream, 0.16);
      lintel(0, w, 9.48, stone, 0.3);
      board(0, w, -0.49, 9.77, 2.52, 'ROGERS', ruby, white, i === 1 ? 0.27 : 0.55);
    });
  B(1542, -975.89, 0.12, 1564.1, -964.09, 9.61, stone);
  coping(1542, -979.8, 1566, -964.1, 9.7);
  pylon();
}
function burger(x, y, z) {
  const p = (a, b) => v(x + a, y, z + b);
  for (let [a, b, c, d] of [
    [-0.37, 0.06, -0.37, 0.18],
    [-0.37, 0.18, -0.23, 0.32],
    [-0.23, 0.32, 0.23, 0.32],
    [0.23, 0.32, 0.37, 0.18],
    [0.37, 0.18, 0.37, 0.06],
    [0.37, 0.06, -0.37, 0.06],
    [-0.37, -0.04, 0.37, -0.04],
    [-0.37, -0.17, 0.37, -0.17],
    [-0.37, -0.17, -0.27, -0.29],
    [-0.27, -0.29, 0.27, -0.29],
    [0.27, -0.29, 0.37, -0.17],
  ])
    tube(p(a, b), p(c, d), 0.036, mint);
}
function tenorWest() {
  group('The Tenor • Presotea to Shake Shack');
  span(tenor[0], tenor[1], (w) => {
    shop(0, 4.7, 4.19, [0, 0.42, 1], [1], zinc);
    board(0, 4.7, -0.24, 3.23, 0.84, 'PRESOTEA', ivory, forest);
    B(0.22, 2.09, 0.214, 4.39, 2.77, 1.231, ivory);
    for (let x = 0.39; x < 4.26; x += 0.24) B(x, 2.03, 0.29, x + 0.076, 2.106, 1.204, forest);
    for (let x = 0.43; x < 2.16; x += 0.335) rodZ(x, 2.34, 1.24, 1.509, 0.084, amber, 8, 0.129);
    warm(0.875, 1.032, 4.04, 2.38, forest);
    menu(0.24, 2.61, 3.61, 1.72, 1.17, forest, lumen);
    curtain(4.7, 10.64, 0, 0.08, 4.19, 3, 1, [0, 1, 2]);
    board(4.7, 10.64, -0.28, 3.15, 0.93, 'WINNERS', iron);
    shop(10.64, 18, 4.19, [0, 0.28, 0.57, 0.79, 1], [1], coal);
    counter(11.33, 17.33, 3, iron, ice);
    for (const x of [11.721, 15.747, 17.259]) booth(x, 1.474, brickRed, 'wood');
    for (const x of [12.202, 14.247, 16.378]) warm(x, 1.173, 4.07, 2.531, iron);
    for (let x = 11.6; x < 17.24; x += 0.21) B(x, 2.94, 0.326, x + 0.091, 3.027, 1.172, oak);
    board(10.64, 18, -0.28, 3.21, 0.8, 'CHIPOTLE MEXICAN GRILL', new M(0x592522));
    shop(18, 23.66, 4.19, [0, 0.35, 0.69, 1], [0], zinc);
    menu(18.4, 22, 3.21, 2, 0.91, coal, lumen);
    B(18.41, 2.419, 0.23, 23.369, 3.05, 1.02, plum);
    for (let x = 18.555; x < 23.319; x += 0.37) rodZ(x, 2.693, 1.029, 1.212, 0.139, ivory, 9, 0.17);
    panel(18.438, 23.284, 2.408, 1.018, 1.557, glazing());
    for (const x of [20.86, 21.84, 22.82]) warm(x, 1.32, 4.01, 2.437, brass);
    board(18, 23.66, -0.28, 3.34, 0.71, 'ROLLTATION', iron, amber);
    curtain(23.66, 30.36, 0.1, 0.09, 4.2, 3, 1, [1, 2]);
    board(23.873, 30.211, -0.397, 3.198, 0.831, 'LITTLE CANADA', coal, red, 0.526);
    B(23.88, -0.227, 3.209, 30.192, 0.128, 4.027, coal);
    shop(30.36, w, 4.2, [0, 0.12, 0.22, 0.33, 0.43, 0.53, 0.66, 0.78, 0.89, 1], [2, 7], zinc);
    for (let t of [31.17, 43.117]) {
      burger(t + 0.61, -0.38, 3.67);
      text('SHAKE SHACK', t + 3.62, -0.39, 3.68, 4.76, 0.57, white);
    }
    for (const x of [31.793, 33.821, 38.41, 40.816, 43.018, 44.969, 50.778]) {
      booth(x, 1.69, x < 38 ? oak : forest, 'round');
      warm(x, 1.049, 4.079, 2.239, coal);
    }
    for (let x = 24.43; x < 25.867; x += 0.201)
      B(x, 1.183, 0.232, x + 0.111, 1.654, 0.596 + (x - 24.43) * 0.77, ruby);
    counter(38, 48, 3.31, coal, oak);
    for (let i = 0; i < 4; i++) menu(38 + i * 2.14, 40.07 + i * 2.14, 4.35, 2.03, 1.03, iron, lumen);
    grid(0, w, 0, 4.17, 19.64, 26, 3, pewter, 0.118, 0.58, { bay: 4, profile: 1, pane: blueGlass });
    for (let t = 0; t < w; t += 6.54) {
      B(t, -0.18, 4.139, t + 0.44, 0.51, 19.8, pewter);
      B(t, 0.031, 3.102, t + 0.44, 0.501, 4.141, pewter);
      B(t, -0.18, 0.14, t + 0.44, 0.51, 3.103, pewter);
    }
    canopy(0.36, w - 0.2, -0.13, 4.17, 1.98, ice);
    B(0, -0.09, 19.41, w, 0.52, 20.32, ice);
    text('THE BALLROOM', 39, -0.37, 13.37, 9, 0.97, white);
    for (let i = 0; i < 7; i++) text('WINNERS'[i], 7.3, -0.46, 12.13 - i * 1.02, 0.65, 0.71, white);
  });
  const P = (a) => [1594.72 - 6.17 * Math.cos(a), -972 - 6.17 * Math.sin(a)];
  for (let j = 0; j < 8; j++) {
    const a = (j * Math.PI) / 16,
      b = ((j + 1) * Math.PI) / 16;
    span(P(a), P(b), (w) => {
      grid(0, w, 0, 0.21, 19.75, 1, 4, pewter, 0.067, 0.31, { pane: blueGlass, depth: 1.95 });
      for (let [t, h] of [
        [3.2, 1.83],
        [10.55, 1.17],
        [17.58, 0.63],
        [19.19, 0.54],
      ])
        B(0, -0.19, t, w, 0.19, t + h, pewter);
    });
  }
  span(P(0.205), P(1.371), (w) => {
    board(0, w, -1.32, 3.32, 1.49, ' SHAKE SHACK', pewter, white, 0.52);
    burger(0.48, -1.39, 4.05);
    text('WINNERS', w / 2, -1.36, 11.26, w, 0.95, white);
    text('CINEPLEX', w / 2, -1.36, 17.8, w - 0.34, 0.66, lumen);
  });
}
const plum = new M(0x9f4b61, 0.32);
function tenorMain() {
  group('The Tenor • Dundas lobby and eastern terraces');
  span([1594.72, -978.17], [1630, -978.17], (w) => {
    curtain(0, w, 0, 0.09, 5.2, 17, 1, [1, 3, 4, 5, 6, 7, 10, 14, 15], 5);
    grid(0, w, 0.014, 5.2, 22.3, 18, 3, pewter, 0.103, 0.7, { pane: blueGlass, profile: 1, bay: 3 });
    board(0, 17, -0.26, 4.24, 1.04, 'THE TENOR', coal);
    board(19.31, 26.49, -0.26, 4.24, 1.04, 'STARBUCKS', forest);
    for (const x of [19.743, 24.378, 26.117]) {
      booth(x, 1.441, forest, 'round');
      warm(x, 1.146, 4.85, 2.628, bronze);
    }
    for (const x of [4.49, 7.053, 12.139, 15.673]) {
      B(x - 0.184, 2.407, 0.231, x + 0.184, 3.067, 3.9, coal);
      panel(x - 0.169, x + 0.169, 2.396, 1.779, 3.708, x < 8 ? amber : marine);
    }
    canopy(0.05, 17.1, -0.19, 4.2, 1.81, ice);
    for (let [a, b, z, msg, color] of [
      [3, 12, 15.36, 'SPRING SUSHI', lamp],
      [0.71, 9, 10.48, 'DOLLARAMA', amber],
      [9.18, 18.41, 10.48, 'LITTLE CANADA', red],
      [1.17, 16.47, 5.34, 'CINEPLEX', lamp],
    ]) {
      board(a, b, -0.47, z, 1.5, msg, coal, color);
    }
    for (let x of [0.71, 17.12, 26.48, 34.81]) B(x - 0.37, -0.25, 0.14, x + 0.37, 0.35, 22.3, zinc);
    display(23.19, -0.42, 14.1, 9.57, 16.26, 5);
    display(31.07, -0.42, 13.98, 5.56, 15.97, 3);
    board(3, 16, -0.24, 20.27, 1.81, 'JACK ASTORS', ruby);
  });
  span([1630, -978.17], [1661, -995], (w) => {
    curtain(0, w, 0.08, 0.1, 5.31, 16, 1, [1, 6, 12]);
    // Old units undergoing tenant turnover in May 2026.
    for (let [l, r, paint] of [
      [0, 8.5, ash],
      [8.5, 20.84, lead],
      [20.84, 27, ice],
    ]) {
      B(l, -0.14, 0.18, r, 0.02, 4.48, paint);
      for (let x = l; x < r - 0.1; x += 1.22) B(x, -0.163, 0.18, x + 0.029, 0.02, 4.48, zinc);
      B(l, -0.18, 4.48, r, 0.14, 4.62, iron);
      if (l === 8.5) {
        B(13, -0.21, 0.23, 15.31, 0.13, 2.5, ash);
        B(13.13, -0.23, 1.19, 13.78, -0.2, 1.76, ivory);
        B(14.93, -0.27, 0.93, 15.11, -0.21, 1.02, iron);
      }
    }
    board(27, w, -0.25, 3.74, 0.82, 'TIM HORTONS', ruby);
    B(29, 2.41, 0.214, w - 0.28, 3.01, 1.1, oak);
    for (let y = 0; y < 3; y++)
      for (let x = 29.41; x < w - 0.52; x += 0.361)
        rodZ(x, 2.632, 1.101 + y * 0.19, 1.184 + y * 0.19, 0.14, [oak, ivory, amber][y], 9);
    for (const x of [29, w - 0.28]) B(x, 2.32, 1.082, x + 0.076, 3.046, 1.831, iron);
    panel(29, w - 0.28, 2.326, 1.119, 1.827, glazing());
    menu(29, w - 0.61, 3.22, 1.81, 1.18, iron, white);
    grid(0, w, 0, 5.3, 22.41, 19, 3, pewter, 0.103, 0.61, { pane: blueGlass, bay: 3 });
    text('WINNERS', w * 0.55, -0.23, 12.04, 18, 1.38, white);
    text('JACK ASTORS', w * 0.54, -0.23, 18.15, 12, 1.02, red);
    canopy(0, w, -0.14, 4.91, 2);
    B(0, -1.86, 21.51, w, 1, 21.92, lead);
    for (let i = 0; i < 24; i++) B((i * w) / 24, -1.8, 21.92, (i * w) / 24 + 0.056, -1.75, 23.13, ice);
    panel(0, w, -1.72, 21.92, 23.08, glazing(-8));
  });
  for (let i = 5; i < 8; i++)
    span(tenor[i], tenor[i + 1], (w) => grid(0, w, 0, 0.19, 21.72, Math.ceil(w / 2.31), 4, zinc, 0.125, 0.94));
  B(1593.03, -973.6, 0.07, 1668.5, -920, 19.72, pewter);
  B(1634, -980, 0.14, 1666, -972, 21.69, zinc);
  group('The Tenor • cinema stack and media wall');
  B(1600.68, -974, 19.67, 1670, -919.97, 49.45, zinc);
  coping(1600.61, -974, 1670, -920, 49.44);
  for (let i = 0; i < 5; i++) vent(1605 + i * 12, -932, 49.47, 6.84, 4.4, 2.96, ice);
  span([1600.57, -920], [1600.57, -974], (w) => {
    panel(0, w, 0, 19.73, 49.57, ice);
    for (let i = 0; i < 9; i++) B(i * 6, -0.059, 19.73, i * 6 + 0.145, 0.06, 49.68, ash);
    display(43.89, -0.26, 35.2, 18.85, 25.91, 0);
    display(21.49, -0.26, 35.2, 24.91, 24.62, 2);
  });
  for (const x of [1606, 1620, 1647]) plantRoom(x, -955, 49.469, 9.865, 5.847, ash);
  for (let x = 1602.32; x < 1668; x += 3.621) B(x, -973.74, 49.442, x + 0.063, -920.52, 49.538, ash);
  B(1604, -942.841, 49.46, 1668, -941.161, 50.358, ice);
  for (const x of [1611, 1625, 1652]) B(x, -950.08, 49.47, x + 1.41, -941.721, 50.189, ice);
  const blades = [
    [1594, -974],
    [1617.7, -978.79],
    [1633.7, -981.4],
    [1645, -986.5],
    [1665.7, -995],
  ];
  for (let i = 0; i < 4; i++)
    span(blades[i], blades[i + 1], (w) => {
      for (let x = 0.47; x < w; x += 3.03) {
        B(x - 0.17, 0.36, 21.28, x + 0.13, 0.61, 49.21, lead);
        for (let z of [23.81, 34.23, 47.89]) tube(v(x, 0.37, z), v(x, 5 + i * 4, z + 2.4), 0.11, lead);
      }
      display(w * 0.5, -0.15, 35.1, w - 0.28, 25.92, [1, 4, 7, 2][i]);
    });
  span([1622, -981], [1631, -982], (w) => display(w / 2, -0.49, 31.7, w, 39.64, 6, ice));
}
export function north() {
  atrium();
  tenorWest();
  tenorMain();
}
