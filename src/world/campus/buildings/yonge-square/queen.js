import { atm, barrier, bureau } from './windows.js';
import {
  B,
  v,
  M,
  group,
  elevation,
  span,
  rod,
  rodZ,
  tube,
  quad,
  tri,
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
  curtain,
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
  oak,
  lumen,
  lead,
  lamp,
  brass,
  ruby,
  bronze,
  pediment,
  hip,
} from './parts.js';
import { rect } from './plan.js';
const pale = new M(0xd1bc99, 0.0215),
  rust = new M(0x8c6452, 0.0216),
  lightStone = new M(0xd1c2a4, 0.0212),
  shadow = new M(0x7a6156, 0.0212),
  azure = new M(0x9bc1d5, -7),
  steel = new M(0x44515b, 0.46),
  pink = new M(0xbb3362, 0.26);
function queenWest() {
  group('2 Queen West • restored corner and glass addition');
  const p = [
    [1551.06, -1433.8],
    [1571.3, -1433.8],
    [1573.65, -1433.08],
    [1575.13, -1431.55],
    [1575.66, -1429.76],
    [1575.6, -1403],
  ];
  const bays = [11, 1, 1, 1, 12];
  for (let i = 0; i < 5; i++)
    span(p[i], p[i + 1], (w) => {
      const n = bays[i];
      curtain(0, w, 0, 0.086, 4.52, n, 1, i === 4 ? [0, 1, 9, 10] : i === 0 ? [2, 3] : [0], 4.31);
      if (i === 4 || i === 0) {
        const sign = i === 4 ? '2 QUEEN WEST' : '2 QUEEN';
        board(i === 4 ? 1.16 : 3.19, i === 4 ? 5.07 : 7.33, -0.196, 3.182, 0.531, sign, bronze, cream, 0.468);
        for (let t = 1.09; t < w; t += 2.98) {
          B(t - 0.25, 2.66, 0.218, t + 0.249, 3.39, 4.261, pale);
          B(t - 0.32, 2.586, 0.217, t + 0.329, 3.417, 0.621, bronze);
          B(t - 0.38, 2.585, 3.717, t + 0.379, 3.49, 4.267, ivory);
          B(t - 0.664, 1.246, 4.009, t + 0.654, 1.326, 4.104, lamp);
        }
        for (const t of i === 4 ? [7.232, 10.361, 15.979] : [1.504, 10.318, 16.477]) {
          B(t - 0.747, 0.949, 0.213, t + 0.747, 1.837, 0.609, stone);
          B(t - 0.769, 0.933, 0.609, t + 0.769, 1.859, 0.679, cream);
          B(t - 0.171, 1.273, 0.679, t + 0.172, 1.613, 1.689, brass);
          B(t - 0.629, 1.217, 1.683, t + 0.617, 1.693, 1.847, bronze);
        }
      }
      B(0, -0.09, 4.51, w, 0.34, 5.53, brass);
      for (let k = 0; k < n; k++) {
        const x = (w * (k + 0.5)) / n;
        for (let j = 0; j < 5; j++)
          panel(x - 0.65, x + 0.65, -0.118, 4.63 + j * 0.174, 4.701 + j * 0.174, ivory);
        B(x - w / 2 / n, -0.18, 4.31, x - w / 2 / n + 0.076, 0.03, 5.55, bronze);
      }
      for (let j = 0; j < 3; j++) {
        let z = 5.48 + 4.27 * j;
        sashRow(
          0,
          w,
          0,
          z,
          z + 4.27,
          n,
          pale,
          j === 2 ? ivory : lightStone,
          j === 2,
          0.682,
          1,
          j === 0 ? 2 : 1,
          bronze,
        );
        if (j === 0)
          for (let k = 0; k < n; k++)
            for (let s of [-1, 1]) {
              const a = (w * (k + 0.5 + 0.386 * s)) / n;
              for (let r = 0; r < 7; r++)
                B(a - 0.163, -0.106, z + 0.49 + r * 0.46, a + 0.163, 0.089, z + 0.756 + r * 0.46, cream);
            }
      }
      lintel(0, w, 5.57, stone, 0.18);
      lintel(0, w, 10, lightStone, 0.148);
      B(0, 0.019, 18.29, w, 0.47, 19.99, pale);
      lintel(0, w, 19.73, cream, 0.58, 0, true);
      grid(0, w, 0.38, 19.84, 29.89, n, 3, pearl, 0.075, 0.14, { pane: azure, trim: ice });
      for (let i = 0; i < n; i++) B((w * i) / n, 0.26, 20, (w * i) / n + 0.048, 0.53, 30.29, ice);
    });
  B(1551.07, -1428, 0.12, 1570.45, -1403, 29.76, stone);
  coping(1551, -1430, 1573, -1403, 29.86);
  // 250–220 Yonge and 20 Queen West are separate buildings.
  group('20 Queen West • diagonal tower and bridge entrance');
  B(1470, -1427, 0.12, 1551.09, -1402.65, 25.26, zinc);
  span([1470, -1430.22], [1551, -1430.22], (w) => {
    grid(0, w, 0, 0.18, 25.26, 34, 5, ice, 0.115, 0.91, { pane: azure, trim: steel, bay: 5 });
    curtain(43, 72, -1.1, 0.08, 14.85, 14, 3, [2, 3, 4, 5, 7, 8, 9], 4.21);
    text('CF TORONTO EATON CENTRE', 57, -1.32, 4.13, 15, 0.72, white);
    canopy(44, 70, -1.15, 3.53, 2.56);
  });
  // City 142513, diagonal edges with short clipped corners.
  const p20 = [
    [1481.7, -1398.2],
    [1482.2, -1399.8],
    [1501.7, -1418.7],
    [1503.2, -1419.1],
    [1504.6, -1418.7],
    [1512.2, -1411],
    [1512.6, -1409.5],
    [1512.2, -1408],
    [1492.7, -1389],
    [1491, -1388.6],
    [1489.7, -1389],
    [1482.1, -1396.7],
  ];
  ribbon(p20, 25.01, 143.1, 32, 1.65, steel, azure, 0.41, steel);
}
const pearl = new M(0xbdc5c8, 0.47);
function skywalk() {
  group('Queen Street • twisted glazed pedestrian bridge');
  // Each hoop rotates a little farther from its neighbour. A separate
  // horizontal deck, handrail and lights sit inside the twisting shell.
  function p(i, j) {
    let a = (i / 17) * Math.PI * 0.49;
    let [x, z] = [
      [-3, -2],
      [3, -2],
      [3, 2],
      [-3, 2],
    ][j % 4];
    return v(
      1526.35 + Math.cos(a) * x + Math.sin(a) * z,
      -1454.1 + i * 1.39,
      9.63 + (1.64 * i) / 17 + Math.cos(a) * z - Math.sin(a) * x,
    );
  }
  for (let i = 0; i <= 17; i++) {
    for (let j = 0; j < 4; j++) {
      const a = p(i, j),
        b = p(i, j + 1);
      rod(a, b, 0.111, i % 2 ? bronze : iron, 4);
      if (i < 17) quad(a, p(i + 1, j), p(i + 1, j + 1), b, glazing(-8));
    }
    if (i === 17) continue;
    let z = 8.12 + (1.64 * i) / 17,
      y = -1454.1 + i * 1.39;
    B(1524.65, y, z, 1528.05, y + 1.39, z + 0.17, steel);
    for (let x of [1524.79, 1527.91]) {
      rodZ(x, y, z, z + 1.29, 0.043, ice, 6);
      tube(v(x, y, z + 1.29), v(x, y + 1.39, z + 1.39), 0.041, ice);
      B(x - 0.036, y, z + 0.21, x + 0.036, y + 1.38, z + 0.26, lumen);
    }
  }
}
// Queen-facing returns after the October 2025 removals, Craig Patterson's
// IMG_6628 and IMG_6614. The inactive doors are behind the public boundary.
// The grid of black ceiling panels continues around both door reveals.
const graphite = new M(0x303033, 0.42),
  copperDoor = new M(0xa2754e, 0.44),
  granite = new M(0xb6aca0, 0.0214),
  grey = new M(0x716f6b, 0.0215);
function darkReturn(a, b, origin, direction, n) {
  const width = b - a;
  for (let i = 0; i < n; i++) {
    const t = a + width * i / n;
    B(t, origin, 0.212, t + width / n - 0.013, origin + 0.122, 4.237, graphite);
    B(t, origin - 0.046, 0.218, t + width / n - 0.012, origin + 0.021, 0.454, iron);
    for (const h of [0.468, 2.964, 4.21])
      B(t, origin - 0.039, h, t + width / n, origin + 0.023, h + 0.018, steel);
    if (!direction) continue;
    panel(t + 0.029, t + width / n - 0.044, origin - 0.045, 0.517, 2.924, glazing());
  }
}
function shutteredEntrance() {
  const x = 49.631, a = x - 3.143, b = x + 3.143, rear = 2.327;
  B(43.191, -0.03, 0.076, 55.608, 3.647, 0.213, granite);
  // The former storefront bends in behind the face of the stone plinth.
  for (const [l, r] of [[43.253, a], [b, 55.578]]) {
    darkReturn(l, r, -0.126, true, 2);
    B(l, 0.01, 0.206, r, 2.58, 4.237, coal);
    B(l, -0.212, 0.216, r, 0.031, 0.469, grey);
  }
  span([a + 0.021, -0.134], [a + 0.021, rear + 0.017], w => darkReturn(0, w, 0, false, 2));
  span([b - 0.021, rear + 0.017], [b - 0.021, -0.134], w => darkReturn(0, w, 0, false, 2));
  B(b - 0.086, 1.735, 0.956, b + 0.027, 1.925, 1.163, grey);
  B(b - 0.118, 1.751, 0.97, b - 0.075, 1.911, 1.139, ivory);
  for (let j = 0; j < 9; j++) {
    const u = a + 0.679 * j + 0.051;
    B(u, -0.034, 0.215, u + 0.008, rear, 0.221, grey);
  }
  for (let i = 0; i < 5; i++) {
    const y = 0.089 + i * 0.507;
    B(a, y, 0.214, b, y + 0.008, 0.223, grey);
  }
  B(a + 0.037, rear - 0.31, 0.217, b - 0.037, rear + 0.107, 0.232, steel);
  B(43.213, -0.17, 4.218, 55.603, 3.791, 5.486, graphite);
  for (let j = 0; j < 7; j++) {
    const u = 43.268 + j * 1.763;
    B(u, -0.21, 4.223, u + 1.757, -0.083, 5.368, steel);
    B(u, -0.228, 5.376, u + 1.76, 0.027, 5.514, iron);
  }
  for (let j = 0; j < 4; j++)
    for (let k = 0; k < 3; k++) {
      const u = a + j * (b - a) / 4, y = -0.281 + k * 0.874;
      B(u, y, 4.173, u + (b - a) / 4 - 0.014, y + 0.859, 4.206, graphite);
    }
  // High transom over the thin unlettered fascia. A small difference in
  // finish records the old letter outlines without lighting a new sign.
  panel(a, b, rear + 0.071, 3.172, 4.189, glazing(-8));
  for (const t of [a, x - 1.486, x + 1.486, b])
    B(t - 0.031, rear + 0.013, 3.155, t + 0.031, rear + 0.132, 4.206, steel);
  B(a, rear - 0.04, 2.701, b, rear + 0.081, 3.178, new M(0xaca99d, 0.431));
  for (const z of [2.684, 3.173]) B(a, rear - 0.06, z, b, rear + 0.142, z + 0.031, zinc);
  B(x - 0.387, rear - 0.05, 2.709, x - 0.377, rear + 0.04, 3.168, grey);
  for (let i = 0; i < 11; i++) {
    const u = x - 1.928 + 0.353 * i;
    for (const v0 of [2.78, 3.096]) rod(v(u, rear - 0.046, v0), v(u, rear - 0.059, v0), 0.009, grey, 6);
  }
  text('HUDSONS', x - 0.417, rear - 0.067, 2.926, 2.663, 0.229, new M(0xb8b5aa, 0.433));
  B(a, rear - 0.05, 2.536, b, rear + 0.051, 2.68, copperDoor);
  B(a, rear - 0.053, 2.499, b, rear + 0.014, 2.535, bronze);
  const brassEdge = new M(0xc59f7b, 0.47);
  for (let i = -1; i <= 1; i++) {
    const u = x + i * 2.183;
    for (const s of [-1, 1]) {
      const l = u + (s < 0 ? -0.943 : 0.009), r = l + 0.934;
      panel(l, r, rear + 0.037, 0.28, 2.535, glazing());
      B(l, rear - 0.053, 0.246, r, rear + 0.102, 0.398, copperDoor);
      B(l, rear - 0.053, 2.421, r, rear + 0.102, 2.527, copperDoor);
      for (const dx of [l, r - 0.088]) B(dx, rear - 0.053, 0.393, dx + 0.088, rear + 0.102, 2.422, copperDoor);
      for (const z of [0.731, 1.517]) {
        const m = u + s * 0.076;
        rod(v(m, rear - 0.052, z), v(m, rear - 0.139, z), 0.017, brassEdge, 6);
      }
      rodZ(u + s * 0.076, rear - 0.136, 0.613, 1.658, 0.018, brassEdge, 8);
      const px = u + s * 0.231;
      panel(px - 0.064, px + 0.064, rear + 0.012, 1.526, 1.587, coal);
      text('PULL', px, rear + 0.003, 1.557, 0.111, 0.037, ivory);
    }
  }
  for (const u of [x - 1.0915, x + 1.0915]) {
    panel(u - 0.144, u + 0.144, rear + 0.042, 0.254, 2.668, glazing());
    for (const t of [u - 0.154, u + 0.107]) B(t, rear - 0.069, 0.234, t + 0.047, rear + 0.101, 2.689, copperDoor);
  }
  // Interior sight line ends at a second dark vestibule. Daylight, no
  // luminous display merchandise in the closed department store.
  B(a, rear + 0.124, 0.103, b, 3.68, 0.217, granite);
  B(a, 3.573, 0.224, b, 3.671, 4.197, iron);
  for (let j = -3; j <= 3; j++) {
    const u = x + j * 0.847;
    B(u, 3.443, 0.249, u + 0.07, 3.595, 2.551, bronze);
  }
  B(a + 0.4, 2.783, 3.613, b - 0.4, 3.614, 3.743, cream);
}
function stationRecess() {
  const left = 12.351, right = 18.523, corner = 15.357;
  const rail = new M(0xa5a39b, 0.46);
  B(left, -0.039, 0.137, right, 3.711, 0.224, granite);
  B(left, -0.068, 4.314, right, 3.681, 5.491, graphite);
  B(left, -0.102, 4.273, right, 3.546, 4.343, cream);
  B(left, 2.824, 0.222, corner, 3.56, 4.283, grey);
  B(left, -0.121, 0.197, left + 0.168, 3.132, 4.307, coal);
  span([left + 0.177, -0.051], [left + 0.177, 2.892], w => darkReturn(0, w, 0, true, 2));
  // The station sign is inside the niche and offset to the left of the
  // granite plaque wall. Corrugated metal turns through the corner.
  B(left + 0.141, 1.089, 0.234, 12.946, 2.913, 4.273, granite);
  B(12.869, 1.05, 2.597, corner + 0.193, 1.361, 4.27, zinc);
  B(12.983, 1.063, 0.218, 13.082, 2.842, 2.613, rail);
  B(15.108, 1.043, 0.224, 15.362, 2.938, 2.629, rail);
  for (let j = 0; j < 27; j++) {
    const x = 12.589 + 0.104 * j;
    B(x, 0.971, x < 12.93 ? 0.23 : 2.643, x + 0.058, 1.099, 4.289, rail);
  }
  B(12.852, 0.879, 2.629, 15.317, 1.151, 2.703, rail);
  B(12.946, 0.917, 2.708, 15.148, 1.096, 3.167, coal);
  B(13.026, 0.902, 2.844, 13.326, 0.941, 2.994, ruby);
  text('TTC', 13.168, 0.891, 2.918, 0.241, 0.088, white);
  text('QUEEN', 13.827, 0.898, 2.924, 0.719, 0.165, white);
  const yellow = new M(0xf9cf36, 1.24);
  rod(v(14.458, 0.914, 2.924), v(14.458, 0.878, 2.924), 0.13, yellow, 20);
  text('1', 14.458, 0.857, 2.924, 0.054, 0.14, coal);
  for (const [i, paint] of [ruby, copperDoor, marine, brass].entries()) {
    const x = 14.65 + i * 0.099;
    B(x, 0.89, 2.87, x + 0.097, 0.912, 2.983, paint);
    text('PATH'[i], x + 0.048, 0.876, 2.928, 0.071, 0.088, ivory);
  }
  B(13.119, 0.281, 0.225, 15.094, 2.757, 0.237, graphite);
  for (let j = 0; j < 9; j++) B(13.143, 0.319 + j * 0.268, 0.233, 15.086, 0.33 + j * 0.268, 0.241, grey);
  for (const x of [13.364, 13.884, 14.408, 14.928])
    B(x, 0.314, 0.232, x + 0.012, 2.762, 0.239, grey);
  door(14.081, 2.479, 0.244, 1.889, 2.315, rail);
  B(13.049, 1.022, 2.603, 15.209, 2.818, 2.666, zinc);
  B(13.098, 1.572, 2.574, 15.123, 1.636, 2.608, lamp);
  B(corner, 0.065, 0.2, right, 3.49, 4.292, grey);
  B(corner, -0.043, 0.195, right, 2.761, 0.385, grey);
  for (let j = 0; j < 30; j++) {
    const a = corner + ((right - corner) * j) / 30;
    B(a, -0.052, 0.382, a + 0.097, 0.172, 4.287, granite);
    B(a + 0.097, -0.023, 0.382, a + 0.104, 0.098, 4.287, grey);
  }
  span([corner, 1.13], [corner, -0.044], w => {
    B(0, -0.024, 0.214, w, 0.089, 4.286, grey);
    for (let j = 0; j < 10; j++) B(j * w / 10, -0.067, 0.39, j * w / 10 + 0.108, 0.043, 4.267, granite);
  });
  // Oval heritage plaque with a raised rim and a small crest.
  const px = 16.381, pz = 2.127;
  const ellipse = (i, scale, y) => v(px + 0.287 * scale * Math.cos(i * Math.PI / 16), y, pz + 0.166 * scale * Math.sin(i * Math.PI / 16));
  for (let j = 0; j < 32; j++) {
    tri(v(px, -0.099, pz), ellipse(j, 1, -0.099), ellipse(j + 1, 1, -0.099), bronze);
    tube(ellipse(j, 1, -0.112), ellipse(j + 1, 1, -0.112), 0.009, brass);
  }
  rod(v(px, -0.077, 2.299), v(px, -0.128, 2.299), 0.041, brass, 14);
  rod(v(px, -0.133, 2.299), v(px, -0.138, 2.299), 0.031, bronze, 14);
  for (let i = -5; i <= 5; i++) {
    const half = 0.195 - 0.0034 * i * i;
    panel(px - half, px + half, -0.107, 2.117 + i * 0.02, 2.122 + i * 0.02, brass);
  }
  for (let i = 0; i < 3; i++) {
    const z = 1.291 + i * 0.228;
    B(15.456, -0.094, z, 15.819, -0.014, z + 0.211, i ? ivory : iron);
    panel(15.462, 15.812, -0.102, z + (i ? 0.011 : 0.167), z + (i ? 0.045 : 0.204), i ? ruby : marine);
    for (let t = 0; t < 3; t++) panel(15.523, 15.779, -0.111, z + 0.064 + 0.025 * t, z + 0.072 + 0.025 * t, i ? steel : ivory);
  }
}
function bay() {
  group('176 Yonge • former Simpsons and Hudson’s Bay flagship');
  const trim = new M(0xa38162, 0.0212);
  // The closed department store has display cases and shades. No lit
  // merchandise or working entrance inferred after the 2025 liquidation.
  function arcade(w, n, queenSide) {
    for (let i = 0; i < n; i++) {
      let a = (w * i) / n,
        b = (w * (i + 1)) / n,
        x = (a + b) / 2;
      const portal = queenSide && (i === 2 || i === 7 || i === 8);
      if (!portal) {
        B(a, -0.14, 0.14, a + 0.41, 0.87, 11.29, trim);
        B(a + 0.42, 0.11, 0.72, b, 0.29, 5.43, coal);
        panel(a + 0.41, b, 0.015, 0.64, 5.81, glazing());
        for (let t of [a + 0.43, x, b - 0.43]) B(t - 0.041, -0.063, 0.22, t + 0.041, 0.06, 5.48, bronze);
        B(a, -0.09, 0.16, b, 0.43, 0.64, stone);
        const step = (b - a - 0.864) / 3;
        for (let k = 0; k < 3; k++) {
          const u = a + 0.441 + k * step;
          const shade = queenSide ? (i % 3 === 0 ? steel : coal) : (i % 4 === 0 ? bronze : iron);
          panel(u, u + step - 0.039, 0.089, 0.811, 5.196, shade);
          B(u - 0.031, -0.046, 0.63, u + 0.033, 0.155, 5.381, bronze);
          B(u, -0.086, 0.641, u + step, 0.126, 0.811, lightStone);
          B(u, -0.076, 4.842, u + step, 0.138, 4.926, steel);
        }
        for (let k = 0; k < 6; k++) B(a - 0.011, -0.164, 0.814 + k * 0.759, a + 0.416, 0.131, 0.877 + k * 0.759, shadow);
      } else {
        B(a, -0.14, 5.387, a + 0.41, 0.87, 11.29, trim);
      }
      B(a, -0.28, 5.39, b, 0.36, 5.92, bronze);
      panel(a + 0.46, b - 0.41, 0.036, 5.92, 8.24, glazing());
      arch(x, -0.079, 5.91, (b - a) * 0.425, 0.25, 0.16, lightStone);
      B(a, 0.23, 5.84, b, 0.51, 11.22, trim);
      // The corner and shuttered Yonge windows have no working display.
      // Keep the bronze roll mould and the separate lower granite plinth.
      for (let k = -2; k < 3; k++) {
        const dx = k * (b - a) * 0.139;
        B(x + dx - 0.033, -0.053, 5.919, x + dx + 0.037, 0.165, 5.923 + Math.sqrt(((b - a) * 0.425) ** 2 - dx * dx), bronze);
      }
      for (const t of portal ? [5.891, 8.79, 10.763] : [0.321, 0.511, 5.338, 5.891, 8.79, 10.763])
        B(a - 0.066, -0.211, t, a + 0.484, 0.185, t + 0.141, lightStone);
      B(a + 0.463, 0.116, 8.694, b - 0.082, 0.306, 10.83, shadow);
      for (let j = 0; j < 5; j++) {
        const u = a + 0.715 + j * (b - a - 1.03) * 0.2;
        B(u, 0.059, 8.813, u + 0.766, 0.217, 10.739, trim);
        B(u + 0.122, 0.016, 9.153, u + 0.654, 0.109, 10.435, shadow);
      }
      for (let j = 0; j < 3; j++) {
        const q = a + 0.48 + (j * (b - a - 0.97)) / 3;
        B(q, -0.067, 11.18, q + 0.17, 0.43, 29.85, trim);
      }
      B(a, -0.142, 11.14, a + 0.46, 0.52, 30.16, lightStone);
    }
    for (let j = 0; j < 4; j++)
      grid(0, w, 0.024, 11.23 + 4.42 * j, 15.65 + 4.42 * j, n * 3, 1, pale, 0.14, 0.91, {
        trim: bronze,
        profile: 1,
      });
    sashRow(0, w, 0, 28.93, 31.51, n * 3, trim, cream, false, 0.42, 1, 0, bronze);
    for (let z of [11.34, 28.98, 31.62]) lintel(0, w, z, lightStone, 0.4);
  }

  span([1576.8, -1453.56], [1478, -1453.56], (w) => {
    arcade(w, 16, true);
    shutteredEntrance();
    stationRecess();
    const worn = new M(0x745d44, 0.0213);
    B(62.17, 0.027, 9.035, 67.618, 0.284, 10.481, lightStone);
    B(62.316, -0.02, 9.169, 67.472, 0.093, 10.353, trim);
    text('SIMPSONS', 64.904, -0.049, 9.737, 4.769, 0.491, worn, 0.129);
  });
  span([1576.81, -1519.98], [1576.81, -1453.56], (w) => arcade(w, 11));
  B(1478, -1520, 0.091, 1573, -1457.23, 31.41, trim);
  coping(1478, -1520, 1576.74, -1453.71, 31.62);
  for (let j = 0; j < 4; j++) vent(1491 + j * 17, -1497, 31.65, 9, 4, 4.63);
  group('Queen • rear office tower at the former department store');
  ribbon(rect(1404, -1488, 1445, -1454), 34, 144.28, 29, 1.82, steel, azure, 0.59, zinc);
  B(1401, -1519.39, 0.12, 1478, -1454, 34, stone);
  span([1478, -1453.8], [1401, -1453.8], (w) =>
    grid(0, w, 0, 0.21, 34, 26, 8, cream, 0.18, 1.27, { trim: bronze, bay: 3 }),
  );
}
function queenEast() {
  group('2 Queen East • Manulife and former Bank of Montreal');
  const m = new M(0xb09980, 0.0212);
  function bank(w, n, entry) {
    sashRow(0, w, 0, 0.38, 9.81, n, m, lightStone, true, 0.63, 2, 3, bronze);
    for (let i = 0; i < n; i++) {
      const u = (w * i) / n,
        x = u + w / (2 * n);
      if (entry && i === 1) {
        door(x, -0.077, 0.226, 2.95, 4.62, bronze);
        pediment(x, -0.29, 5.16, 1.95, 0.86, m, lightStone);
      }
      for (let t of [u + 0.36, u + 0.83]) {
        B(t - 0.19, -0.28, 0.19, t + 0.19, 0.29, 9.18, m);
        B(t - 0.27, -0.35, 0.19, t + 0.29, 0.4, 0.81, stone);
        for (let i = 0; i < 5; i++)
          B(t - 0.24, -0.34, 8.52 + 0.116 * i, t + 0.26, 0.19, 8.59 + 0.116 * i, lightStone);
      }
      B(u, -0.05, 9.03, u + w / n, 0.32, 9.27, bronze);
      rod(v(x, 0.01, 8.29), v(x, -0.17, 8.29), 0.31, lightStone, 11);
    }
    sashRow(0, w, 0, 9.49, 12.33, n * 2, m, m, false, 0.63, 1, 1, bronze);
    B(0, 0.04, 12.33, w, 0.42, 13.58, m);
    lintel(0, w, 12.59, lightStone, 0.54, 0, true);
    lintel(0, w, 13.53, m, 0.31);
  }
  elevation(1596, -1415.61, 3, () => bank(18.38, 3, true));
  elevation(1596, -1434, 0, () => bank(33.28, 6, false));
  span([1596, -1384], [1596, -1415.61], (w) => {
    curtain(0, w, 0.03, 0.09, 10.46, 15, 2, [1, 4, 5, 11, 12], 5.84);
    for (let q of [1.24, 6.72, 11.83, 16.88, 22.19, 27.42]) B(q, -0.23, 0.14, q + 0.28, 0.36, 10.51, ice);
    board(1.36, 9.19, -0.27, 3.84, 0.71, '181 YONGE', steel);
    board(19.19, 25.49, -0.29, 3.86, 0.81, 'BMO', marine);
    board(26, 31.3, -0.31, 3.76, 0.86, 'TTC QUEEN', iron);
    for (const x of [19.787, 21.134, 22.469]) atm(x, 0.892);
    bureau(8.044, 2.693, ivory);
    for (const x of [12.792, 14.093, 15.394]) {
      B(x, 1.012, 0.237, x + 0.721, 1.762, 0.607, slate);
      B(x, 1.657, 0.617, x + 0.721, 1.773, 1.093, lead);
    }
    for (const x of [27.04, 29.67]) barrier(x, x + 0.541, 1.529);
    canopy(6.12, 17.34, -0.27, 3.71, 2.1, ice);
    grid(0, w, 0.03, 10.46, 13.58, 12, 1, ice, 0.089, 0.21);
  });
  span([1629.3, -1434], [1673, -1434], (w) => {
    curtain(0, w, 0, 0.084, 13.57, 22, 3, [0, 1, 2, 5, 6, 13, 14, 15]);
    board(0, 11, -0.18, 3.21, 0.67, 'TTC   QUEEN', iron);
    board(12, 29, -0.19, 3.64, 0.96, '2 QUEEN EAST', steel);
  });
  B(1600, -1430, 0.094, 1673, -1384, 13.38, stone);
  coping(1596, -1434, 1673, -1384, 13.56);
  const edges = rect(1601.7, -1430.29, 1665.51, -1398.77);
  ribbon(edges, 13.66, 84.4, 18, 1.41, steel, azure, 0.236, ice);
  for (let j = 0; j < 20; j++)
    B(1602.63 + j * 3.16, -1430.69, 13.65, 1602.87 + j * 3.16, -1430.17, 83.83, pearl);
  for (let j = 0; j < 10; j++)
    B(1601.36, -1429.15 + j * 3.16, 13.65, 1601.79, -1428.88 + j * 3.16, 83.83, pearl);
  vent(1623, -1424, 84.43, 15, 8, 2.45);
  group('1 Queen East • stepped office tower and subway vestibule');
  B(1602.9, -1495, 0.11, 1656, -1458, 8.68, stone);
  span([1656, -1453.82], [1597, -1453.82], (w) => {
    curtain(0, w, 0, 0.089, 8.66, 24, 2, [8, 9, 13, 14, 15, 16, 20], 5.78);
    canopy(30, 50, -0.07, 3.84, 1.78, bronze);
    board(14, 30, -0.21, 4.23, 0.91, '1 QUEEN EAST', steel);
    board(31, 40, -0.21, 4.23, 0.91, 'TTC  QUEEN', iron);
  });
  span([1597, -1453.82], [1597, -1495], (w) => {
    curtain(0, w, 0, 0.08, 8.63, 18, 2, [1, 4, 5, 9, 15, 16], 6.41);
    atm(6.372, 1.739, ruby);
    atm(7.857, 1.739, ruby);
    bureau(14.573, 2.748, ivory);
    bureau(18.347, 2.931, oak);
    board(8, 24, -0.26, 3.57, 1.04, 'CIBC', ruby);
    canopy(0.42, 6.81, 0, 3.53, 1.49);
  });
  let shape = [
    [1597, -1479],
    [1600, -1479],
    [1600, -1485],
    [1603, -1485],
    [1603, -1490],
    [1609, -1490],
    [1609, -1496],
    [1646, -1496],
    [1646, -1490],
    [1650, -1490],
    [1650, -1485],
    [1655, -1485],
    [1655, -1462],
    [1650, -1462],
    [1650, -1457],
    [1646, -1457],
    [1646, -1454],
    [1609, -1454],
    [1609, -1457],
    [1603, -1457],
    [1603, -1462],
    [1600, -1462],
    [1600, -1471],
    [1597, -1471],
  ];
  ribbon(shape, 8.65, 83.84, 19, 2.31, lightStone, azure, 0.89, steel);
  ribbon(rect(1603, -1491, 1651, -1457), 83.84, 99.73, 4, 2.18, lightStone, azure, 1.01, steel);
  ribbon(rect(1609, -1488, 1649, -1459), 99.73, 113.45, 3, 2.18, lightStone, azure, 1.14, steel);
  B(1597, -1517.97, 0.12, 1656, -1496.05, 34.91, rust);
  for (let j = 0; j < 5; j++)
    elevation(1596.86, -1496.06, 3, () =>
      sashRow(0, 21.9, 0, 0.24 + j * 6.91, 7.15 + j * 6.91, 5, rust, cream, j === 4, 0.48, 2, 2, bronze),
    );
}
function oldCityHall() {
  group('Old City Hall • clock tower, eastern return and Queen cornice');
  // The 2025 city mass has a single 26.86 m value for the whole envelope.
  // Use the courtyard and the photographic drum/tower silhouettes instead.
  const m = new M(0xa37053, 0.0216),
    trim = new M(0xbb8e68, 0.0212);
  B(1356, -1403.9, 0.07, 1439.81, -1378, 26.84, m);
  B(1356, -1378, 0.14, 1383, -1320, 26.84, m);
  B(1415, -1378, 0.14, 1439.81, -1320, 26.84, m);
  B(1383, -1339, 0.09, 1415, -1320, 26.84, m);
  hip(1355.7, 1442.29, -1406.31, -1377.94, 26.79, 37.36, 11.23, 12.81);
  hip(1414.77, 1442.37, -1378.16, -1319.66, 26.79, 37.36, 12.61, 8.43);
  hip(1355.66, 1383.22, -1378.17, -1319.66, 26.79, 37.36, 12.61, 8.43);
  hip(1382.89, 1415.13, -1339.25, -1319.66, 26.79, 34.02, 5.11, 8.43);
  for (let dir of [0, 1])
    elevation(dir ? 1442.23 : 1356, dir ? -1406 : -1406.27, dir, () => {
      for (let [x, w, n] of [
        [0, 19, 4],
        [19, 48, 10],
        [67, 19, 4],
      ]) {
        for (let j = 0; j < 4; j++) {
          const z = [0.2, 6.1, 13.96, 20.63, 26.91];
          sashRow(x, x + w, 0, z[j], z[j + 1], n, m, trim, j === 1 || j === 3, 0.48, 2, 2, bronze);
        }
        for (let k of [5.99, 13.88, 20.61, 26.9]) lintel(x, x + w, k, trim, 0.36);
      }
      for (let q of [9.5, 43, 76.5]) {
        pediment(q, -0.41, 26.71, 9.45, 7.61, rust, trim);
        for (let i = -1; i <= 1; i++) arch(q + i * 1.97, -0.63, 29.26, 0.62, 0.23, 0.1, stone);
      }
    });
  const x = 1386.4,
    y = -1402.05;
  B(x - 5.5, y - 5.5, 0.09, x + 5.5, y + 5.5, 81.24, m);
  for (let j = 0; j < 4; j++) {
    const pts = rect(x - 5.61, y - 5.61, x + 5.61, y + 5.61);
    span(pts[j], pts[(j + 1) % 4], (w) => {
      for (let t = 20; t < 61; t += 2.86) {
        panel(0, w, -0.04, t, t + 0.075, trim);
      }
      for (let q of [0.19, 3.81, 7.44, w - 0.19]) B(q - 0.16, -0.39, 18, q + 0.16, 0.16, 71, trim);
      sashRow(0, w, -0.28, 60.3, 71, 3, m, trim, true, 0.59, 1, 3, bronze);
      sashRow(0, w, -0.29, 70.6, 73.51, 6, trim, stone, true, 0.61, 1, 1);
      lintel(-0.31, w + 0.31, 73.69, m, 0.67);
      rod(v(w / 2, -0.16, 77.52), v(w / 2, -0.42, 77.52), 3.65, coal, 36);
      rod(v(w / 2, -0.42, 77.52), v(w / 2, -0.48, 77.52), 3.22, lamp, 36);
      const pt = (k, r) => v(w / 2 + Math.sin(k) * r, -0.52, 77.52 + Math.cos(k) * r);
      for (let i = 0; i < 12; i++) tube(pt((i * Math.PI) / 6, 2.69), pt((i * Math.PI) / 6, 3.19), 0.066, iron);
      for (let k of [0.91, 4.27]) tube(pt(0, 0), pt(k, 2.49), 0.087, iron);
      lintel(-0.33, w + 0.33, 81.41, m, 0.73);
    });
  }
  hip(x - 6.38, x + 6.38, y - 6.38, y + 6.38, 81.44, 102.57, 6.31, 6.31);
  rodZ(x, y, 102.57, 103.73, 0.104, brass);
  for (let x of [1359.1, 1412.41, 1438.43]) {
    rodZ(x, -1405.23, 0.16, 32.31, 3.44, m, 20);
    for (let z of [5.44, 12.38, 19.11, 26.42, 32.21]) rodZ(x, -1405.23, z, z + 0.33, 3.75, trim, 20);
    rodZ(x, -1405.23, 32.51, 40.27, 3.87, lead, 20, 0.07);
  }
  B(1321, -1436.14, 0.03, 1462.43, -1310, 0.182, stone);
}
export function queen() {
  queenWest();
  skywalk();
  bay();
  queenEast();
  oldCityHall();
  ontarioLine();
}

// Clip 184, 1045–1220 s. Printed sections alternate with bare black panels.
// The supporting fence, closure signs and keep-out volumes live in road.js.
// Attach graphics at the individual stepped panel stations on the grade.
function ontarioLine() {
  group('Queen • Ontario Line print panels and braced work enclosure');
  const yellow = new M(0xe1ad46, 0.0216),
    ocean = new M(0x23758f, 0.0216),
    plum = new M(0xa9295b, 0.0216),
    ink = new M(0x282225, 0.0216),
    cloud = new M(0xe4e2da, 0.0214);
  const poster = (w, style) => {
    const mat = [ocean, plum, yellow][style],
      m = style === 2 ? ink : cloud;
    const a = style === 0 ? 0.06 : 0.24,
      b = w - a;
    B(a, 0, 0.207, b, 0.026, 2.387, mat);
    B(a, -0.006, 2.322, b, 0.023, 2.384, style === 0 ? ice : ruby);
    if (style === 0) {
      text('ONTARIO LINE', w * 0.5, -0.014, 1.82, 1.83, 0.19, m);
      text('LIGNE ONTARIO', w * 0.5, -0.014, 1.55, 1.83, 0.172, m);
      for (let i = 0; i < 4; i++)
        panel(0.28, w - 0.31 - 0.13 * (i % 3), -0.013, 1.07 - 0.088 * i, 1.098 - 0.088 * i, m);
    } else if (style === 1) {
      text('THE ONTARIO', w * 0.5, -0.014, 1.83, 1.53, 0.161, m);
      text('LINE IS COMING', w * 0.5, -0.014, 1.57, 1.62, 0.164, m);
      text('LA LIGNE', w * 0.5, -0.014, 1.24, 1.22, 0.152, m);
      text('ONTARIO ARRIVE', w * 0.5, -0.014, 1.02, 1.61, 0.157, m);
    } else {
      text('15 STATIONS', w * 0.5, -0.014, 1.76, 1.58, 0.181, m);
      text('15 GARES', w * 0.5, -0.014, 1.49, 1.31, 0.173, m);
      for (let i = 0; i < 7; i++) {
        const x = 0.45 + i * 0.254;
        rod(v(x, -0.009, 1.08), v(x, -0.025, 1.08), 0.069, cloud, 8);
      }
      panel(0.43, 1.991, -0.017, 1.067, 1.091, m);
    }
    text('METROLINX', w * 0.64, -0.013, 0.409, 0.86, 0.078, m);
  };
  for (const s of [-1, 1]) {
    const point = (d, k = 0) => [1586.05 + s * d, -1443.39 + s * d * (s < 0 ? 0.011 : 0.004) + k * 4.16];
    for (const k of [1, -1]) {
      for (let [i, style] of [
        [2, 0],
        [3, 1],
        [6, 2],
        [10, 0],
        [16, 1],
        [21, 2],
        [29, 1],
        [34, 0],
      ]) {
        const d = 12 + (i + (s > 0 && k === 1 ? 1 : 0)) * 2.42,
          [x, y] = point(d, k),
          yy = y + k * 0.132;
        span([x + k * 1.19, yy], [x - k * 1.19, yy], (w) => poster(w, style));
      }
      for (let j = 0; j < 12; j++) {
        const [x, y] = point(15.2 + 7.1 * j, k);
        B(x - 0.05, y - k * 0.31 - 0.067, 0.15, x + 0.051, y - k * 0.31 + 0.067, 2.72, lead);
        tube(v(x, y - k * 0.31, 2.41), v(x, y - k * 2.12, 0.15), 0.058, zinc);
        if (j % 3 === 0) {
          B(x - 0.098, y - k * 0.31 - 0.087, 2.71, x + 0.098, y - k * 0.31 + 0.087, 2.84, iron);
          rodZ(x, y - k * 0.31, 2.84, 3.017, 0.064, amber, 8);
        }
      }
    }
    // Lapped deck and cross ties are a reconstruction of the closed strip.
    // Stay below the pedestrian sightline over the hoardings.
    for (let j = 0; j < 36; j++) {
      const [x, y] = point(13.71 + 2.44 * j);
      B(x - 1.207, y - 3.17, 0.127, x + 1.207, y + 3.17, 0.351, j % 3 ? slate : steel);
      for (let d of [-2.96, 2.96]) B(x - 1.18, y + d - 0.068, 0.34, x + 1.18, y + d + 0.068, 0.38, zinc);
    }
  }
}
