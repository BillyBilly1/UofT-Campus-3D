// Queen frontage and western law society offices. See 30 (1688 s),
// 184 (593 s) and the west and south aerials in the source record.
import {
  B,
  v,
  M,
  group,
  elevation,
  rod,
  rodZ,
  sides,
  quad,
  panel,
  ivory,
  cream,
  stone,
  sand,
  clay,
  lead,
  bronze,
  ice,
  zinc,
  iron,
  ash,
  lamp,
  oak,
  pair,
  lintel,
  crown,
  pediment,
  sash,
  sashRow,
  mould,
  hip,
  urn,
  rail,
  stepsAt,
  coping,
  vent,
  emitter,
  tiers,
  flag,
  bush,
  text,
  door,
  glazing,
} from './detail.js';
const honey = new M(0xc1ae8a, 0.0212),
  brick = new M(0x9a5847, 0.0215),
  grass = new M(0x657845, 0.0217);
function gate(x, y, z, r, t) {
  for (const s of pair) {
    const a = x + s * r;
    rodZ(a, y, z, z + t + 0.36, 0.064, iron, 8);
    for (let m of [z + 0.28, z + t - 0.42, z + t + 0.26]) rodZ(a, y, m, m + 0.09, 0.094, lead, 8);
    rodZ(a, y, z + t + 0.36, z + t + 0.59, 0.128, iron, 8, 0.016);
    if (!r) break;
  }
}
function ironwork(w, ornate = true) {
  B(0, -0.183, 0.04, w, 0.183, 0.48, stone);
  B(0, -0.218, 0.48, w, 0.218, 0.576, cream);
  const n = Math.ceil(w / 2.9),
    p = w / n;
  for (const z of [0.675, 1.431, 2.32, 2.63]) B(0, -0.043, z, w, 0.047, z + 0.05, iron);
  for (let i = 0; i < n; i++) {
    const x = (i + 0.5) * p;
    gate(x, 0, 0.547, p * 0.494, 2.139);
    for (let j = 1; j < 10; j++) {
      const q = x + p * (j / 10 - 0.5);
      B(q - 0.022, -0.024, 0.576, q + 0.022, 0.024, 2.38, iron);
      if (ornate) {
        for (let r of [0, Math.PI])
          for (let k = 0; k < 4; k++) {
            let t = r + k * 0.565;
            const pos = (t) => v(q + 0.082 * Math.sin(t), -0.018, 2.493 + 0.12 * Math.cos(t));
            rod(pos(t), pos(t + 0.565), 0.017, iron, 4);
          }
        rodZ(q, 0, 2.66, 2.833, 0.048, iron, 5, 0.005);
        for (const s of pair) rod(v(q, 0, 1.439), v(q + s * 0.134, 0, 1.58), 0.013, iron, 4);
      }
    }
  }
}
function gardenGate() {
  for (let s of pair) {
    const x = s * 1.51;
    gate(x, 0, 0.19, 0, 2.9);
    rodZ(x, 0, 3.18, 3.57, 0.135, lamp, 6, 0.224);
    rodZ(x, 0, 3.56, 3.72, 0.243, iron, 6, 0.036);
    // Offset inner leaves, open down the middle.
    elevation(x, 0, 1, () => {
      ironwork(1.43);
      gate(0.726, 0, 0.19, 0, 2.51);
    });
    for (let j = 0; j < 7; j++) {
      const a = (x * (j + 1)) / 8;
      rodZ(a, 0, 2.7, 3.194, 0.026, iron, 6);
    }
  }
  for (let z of [2.654, 3.216]) B(-1.59, -0.074, z, 1.59, 0.074, z + 0.092, iron);
  for (let j = -4; j <= 4; j++) {
    const x = j * 0.305;
    mould(x, -0.034, 3.13, 0.135, 0.038, 0.022, false, 7, [iron]);
    rodZ(x, 0, 3.31, 3.41 + 0.33 * Math.cos(j * 0.637), 0.032, iron, 6);
  }
  gate(0, 0, 3.31, 0, 0.411);
}
function south() {
  for (let s of pair) {
    const x = 12.24 * s,
      a = x - 4.78,
      b = x + 4.78;
    sashRow(a, b, 0, 0.218, 6.46, 2, honey, ivory, true, 0.44, 3, 5, bronze);
    sashRow(a, b, 0, 6.46, 14.68, 2, honey, cream, true, 0.511, 3, 6, bronze);
    for (let k of [-1, 0, 1]) B(x + k * 4.58 - 0.217, -0.284, 6.43, x + k * 4.58 + 0.217, 0.04, 14.54, cream);
    lintel(a, b, 6.44, ivory, 0.36);
  }
  // Projecting central portico. The arches and columns are separated
  // from a recessed wall. No opaque plane behind the glazed door leaves.
  for (let j = -1; j <= 1; j++) {
    const x = j * 4.85,
      l = x - 1.57,
      r = x + 1.57;
    panel(x - 2.43, l, -2.85, 1.17, 6.43, honey);
    panel(r, x + 2.43, -2.85, 1.17, 6.43, honey);
    panel(x - 2.43, x + 2.43, 0.218, 1.16, 6.42, bronze);
    door(x, 0.143, 1.17, 2.62, 3);
    for (let t of [l, r]) B(t - 0.054, -2.858, 1.17, t + 0.054, 0.152, 4.35, stone);
    const p = (i, d) => v(x + 1.57 * Math.cos((i * Math.PI) / 20), d, 4.248 + 1.57 * Math.sin((i * Math.PI) / 20));
    for (let i = 0; i < 20; i++) {
      let a = p(i, -2.85),
        b = p(i + 1, -2.85);
      quad(b, a, v(a.x, -2.85, 6.44), v(b.x, -2.85, 6.44), honey);
      quad(a, b, p(i + 1, 0.172), p(i, 0.172), stone);
    }
    mould(x, -2.855, 4.248, 1.57, 0.579, 0.341, false, 21, [sand, ivory, cream]);
    for (let k = 0; k < 6; k++)
      for (let s of pair) {
        let a = x + s * 1.99;
        B(a - 0.394, -3.08, 1.17 + k * 0.51, a + 0.394, -2.713, 1.65 + k * 0.51, cream);
      }
    sash(x - 2.425, x + 2.425, 0, 6.45, 14.68, x, 1.39, 7.12, 13.92, honey, cream, true, 3, 6);
    emitter(v(x, -1.8, 4.81), 4.91, 1.53, 0xffdca9);
  }
  for (let x of [-7.62, -6.29, -2.37, 2.37, 6.29, 7.62]) crown(x, -2.39, 6.54, 0.467, 14.58, cream, true);
  B(-8, -3.12, 0.091, 8, 0.38, 1.17, stone);
  B(-8.26, -3.067, 6.21, 8.26, 0.222, 6.56, sand);
  lintel(-8.3, 8.3, 6.51, ivory, 0.369, -2.92);
  B(-8.6, -3.164, 14.54, 8.6, 0.38, 15.39, cream);
  lintel(-8.4, 8.4, 15.36, ivory, 0.51, -3.09, true);
  pediment(0, -3.55, 15.47, 9.19, 2.45, sand, cream);
  stepsAt(0, -3.16, 1.17, 16.66, 7, 0.287);
  for (let x of [-7.01, 7.01]) urn(x, -3.47, 1.02);
  lintel(-17.3, 17.3, 14.61, ivory, 0.67, 0, true);
}
function wing(x) {
  // Brick wings, pale arcaded end pavilions and side chimneys.
  sides(x - 10.5, -1386, x + 10.5, -1354.02, (w, d) => {
    if (d === 0) {
      for (let p of [0, 16.5]) {
        sashRow(p, p + 4.5, 0, 0.21, 6.31, 1, brick, ivory, false, 0.51, 3, 5, ivory);
        sashRow(p, p + 4.5, 0, 6.31, 14.36, 1, brick, ivory, false, 0.51, 3, 5, ivory);
      }
      for (let j = 0; j < 3; j++) {
        let a = 4.5 + 4 * j;
        sash(a, a + 4, 0.021, 0.21, 6.31, a + 2, 1.46, 0.59, 5.94, sand, ivory, true, 2, 4);
        sash(a, a + 4, 0.021, 6.31, 14.36, a + 2, 1.067, 7.2, 12.84, brick, ivory, false, 3, 6);
      }
      for (let p of [4.5, 16.5]) B(p - 0.27, -2.22, 0.192, p + 0.27, 0.46, 6.34, cream);
      for (let p of [5, 8.67, 12.33, 16]) crown(p, -1.91, 6.41, 0.349, 14.31, ivory, true);
      B(4.11, -2.36, 6.05, 16.89, 0.189, 6.49, cream);
      B(4.11, -2.36, 14.1, 16.89, 0.189, 14.53, cream);
      rail(4.39, 16.61, -2.22, 6.42, 1.03, bronze);
      pediment(10.5, -2.56, 14.56, 7.04, 2.21);
      lintel(4.21, 16.79, 14.41, ivory, 0.342, -2.31, true);
    } else {
      for (let j = 0; j < 3; j++)
        sashRow(
          0,
          w,
          0,
          0.187 + j * 4.713,
          0.187 + (j + 1) * 4.713,
          d === 2 ? 5 : d === 3 && x === 1055 ? 5 : 7,
          brick,
          ivory,
          false,
          0.437,
          3,
          5,
          ivory,
        );
      for (let p of [0.32, w - 0.32])
        for (let i = 0; i < 22; i++) {
          let q = 0.33 + (i % 2) * 0.153;
          B(p - q, -0.089, 0.177 + i * 0.643, p + q, 0.038, 0.809 + i * 0.643, cream);
        }
    }
    lintel(-0.2, w + 0.2, 6.3, cream, 0.31);
    lintel(-0.33, w + 0.33, 14.31, cream, 0.5, 0, true);
  });
  hip(x - 10.94, x + 10.94, -1386.39, -1353.75, 14.53, 18.21, 7.44, 8.84);
  for (let d of [1, -1])
    for (let y of [-1378, -1362]) {
      let a = x + 6.84 * d;
      B(a - 0.611, y - 1, 14.59, a + 0.611, y + 1, 18, brick);
      B(a - 0.719, y - 1.11, 18, a + 0.719, y + 1.11, 18.24, cream);
    }
}
// West pavilion at University. In the garden aerial the arched high
// windows belong to the southernmost stone bay. The low return between
// the two projections has square heads and a separate covered doorway.
function westCourt(w, z) {
  const wall = (a, b, y, n, arched) => {
    sashRow(a, b, y, 0.19, 2.48, n, honey, cream, false, 0.403, 2, 2, ivory);
    sashRow(a, b, y, 2.48, 7.31, n, honey, cream, false, 0.453, 3, 4, ivory);
    sashRow(a, b, y, 7.31, z, n, honey, cream, arched, 0.478, 3, 7, bronze);
    for (let h of [2.59, 7.41]) lintel(a, b, h, cream, 0.279, y);
    lintel(a - 0.13, b + 0.13, z, cream, 0.494, y, true);
  };
  wall(0, 9.33, 0, 3, false);
  wall(9.33, 19.28, 0.384, 3, false);
  wall(19.28, w, -0.947, 3, true);
  for (let p of [9.33, 19.28]) {
    B(p - 0.21, p > 10 ? -0.947 : 0, 0.194, p + 0.21, 0.427, z, sand);
  }
  for (let p of [19.49, w - 0.262]) {
    B(p - 0.196, -1.076, 0.187, p + 0.196, 0.116, z, cream);
    for (let j = 0; j < 22; j++)
      B(p - 0.267, -1.104, 0.218 + j * 0.693, p + 0.267, -0.905, 0.851 + j * 0.693, j % 2 ? cream : sand);
  }
  for (let j = 0; j < 3; j++) {
    const a = 19.28 + ((w - 19.28) * (j + 0.5)) / 3;
    B(a - 0.217, -1.112, 14.249, a + 0.217, -0.89, 14.876, cream);
  }
  B(15.79, -0.09, 0.181, 19.28, 0.45, 5.91, sand);
  door(17.51, -0.164, 0.211, 2.646, 3, bronze);
  for (let p of [16.03, 18.99]) rodZ(p, -2.018, 0.19, 3.617, 0.076, iron);
  B(15.79, -2.241, 3.517, 19.28, 0.116, 3.612, lead);
  quad(v(15.77, -2.21, 3.642), v(19.28, -2.21, 3.642), v(19.28, 0.037, 4.432), v(15.77, 0.037, 4.432), sand);
  emitter(v(17.52, -1.39, 3.42), 3.72, 0.98, 0xffe6b1);
}
export function osgoode() {
  group('Osgoode Hall • Great Library and central portico');
  elevation(1082, -1372, 0, south);
  hip(1065, 1099, -1372, -1349, 14.78, 19.44, 7.44, 7.38, true);
  B(1065, -1372, 14.64, 1099, -1349, 14.81, sand);
  for (let x of [1055, 1109.5]) {
    group(x < 1082 ? 'Osgoode Hall • west court' : 'Osgoode Hall • east court');
    wing(x);
  }
  group('Osgoode Hall • University elevations');
  for (const [x, y, u, t, z, n, m] of [
    [1036, -1322, 1066, -1288, 15.17, 7, new M(0xa76b59, 0.0215)],
    [1039, -1354, 1063.98, -1322.02, 16.23, 7, honey],
    [1066.02, -1324.98, 1101, -1288, 15, 7, stone],
    [1064, -1353.98, 1101, -1325, 17, 7, cream],
    [1108, -1354, 1144, -1288, 15.74, 11, sand],
    [1120, -1372, 1144, -1354.02, 13.67, 4, cream],
  ]) {
    sides(x, y, u, t, (w, d) => {
      if (x === 1039 && d === 3) return westCourt(w, z);
      for (let j = 0; j < 3; j++) {
        let a = 0.19 + (j * (z - 0.19)) / 3,
          b = a + (z - 0.19) / 3;
        sashRow(0, w, 0, a, b, d % 2 ? n : Math.round(w / 5), m, ivory, false, 0.399, 2, 4);
        if (j === 0) lintel(0, w, b, cream, 0.24);
      }
      lintel(0, w, z, cream, 0.413);
    });
    if (x === 1039 || x === 1036) {
      hip(x, u, y, t, z + 0.101, z + 3.08, 6, 6);
      if (x === 1039) {
        hip(1037.63, 1048, -1354.38, -1340.86, z + 0.068, z + 3.44, 4.01, 3.25);
        B(1037.64, -1354.36, z - 0.058, 1048, -1340.87, z + 0.078, cream);
      }
      if (x === 1036)
        elevation(x, t, 3, () => {
          for (let i = 2; i <= 4; i++) {
            const q = ((i + 0.5) * (t - y)) / 7;
            pediment(q, -0.346, 9.653, 1.546, 0.72, cream, stone);
            for (let s of pair) B(q + 1.19 * s - 0.107, -0.192, 5.285, q + 1.19 * s + 0.107, 0.118, 9.431, sand);
          }
          pediment((t - y) / 2, -0.398, z + 0.127, 5.604, 2.144);
        });
    } else {
      coping(x, y, u, t, z);
      vent(x + 7, y + 4, z, 9, 3, 1.73);
    }
  }
  group('Osgoode Hall • iron gates and Queen garden');
  for (let [x, u] of [
    [1025, 1055],
    [1058, 1109],
    [1112, 1147],
  ])
    elevation(x, -1437.7, 0, () => ironwork(u - x));
  for (const x of [1056.5, 1110.5]) elevation(x, -1437.7, 0, gardenGate);
  for (const [a, b] of [
    [-1388.5, -1338],
    [-1325, -1291.8],
  ])
    elevation(994.4, b, 3, () => ironwork(b - a, false));
  for (let [x, y, u, t] of [
    [994.6, -1387, 1038, -1338],
    [994.6, -1325, 1036, -1292],
    [1025, -1437.5, 1143, -1389],
  ]) {
    B(x, y, 0.012, u, t, 0.204, grass);
    for (let i = x + 2; i < u - 1; i += 1.34)
      if (t !== -1389 || Math.abs(i - 1082) > 16) bush(i, t - 0.7, 0.2, 0.76 + Math.cos(i) * 0.157);
  }
  const courtPaths = [
    [
      [1082.24, -1398.39],
      [1091.57, -1409.52],
      [1100.13, -1419.46],
      [1101.25, -1420.75],
      [1107.19, -1428.55],
      [1110.53, -1435.36],
      [1110.44, -1438.29],
    ],
    [
      [1082.24, -1398.39],
      [1073.63, -1407.91],
      [1062.29, -1416.75],
      [1060.32, -1418.68],
      [1057.46, -1421.85],
      [1055.45, -1425.45],
      [1054.09, -1433.26],
      [1056.58, -1436.11],
      [1056.55, -1438.76],
    ],
    [
      [1110.35, -1392.73],
      [1109.53, -1395.85],
      [1109.46, -1398.84],
      [1108.91, -1402.89],
      [1107.41, -1405.93],
      [1104.88, -1408.66],
      [1103.21, -1411.41],
      [1101.69, -1414.07],
      [1100.78, -1416.78],
      [1100.13, -1419.46],
    ],
    [
      [1055.8, -1393.02],
      [1054.66, -1396.01],
      [1054.74, -1401.11],
      [1056.39, -1406.53],
      [1059.53, -1409.48],
      [1061.35, -1412.81],
      [1062.29, -1416.75],
    ],
    [
      [1082.22, -1379.69],
      [1082.23, -1392.88],
      [1082.23, -1395.81],
      [1082.24, -1398.39],
    ],
  ];
  for (const [i, points] of courtPaths.entries()) {
    const w = i === 4 ? 3.61 : i < 2 ? 1.468 : 1.072;
    for (let j = 1; j < points.length; j++) {
      const z = 0.216 + i * 0.0041 + j * 0.00055,
        a = v(...points[j - 1], z),
        b = v(...points[j], z),
        dir = b.sub(a).unit();
      const n = v(-dir.y, dir.x, 0);
      const p = (point, s, d) => point.add(n.scale(s)).add(dir.scale(d));
      for (const [lo, hi, m] of [
        [-w, w, stone],
        [-w - 0.108, -w, mortarTone],
        [w, w + 0.108, mortarTone],
      ]) {
        quad(p(a, lo, -0.24), p(b, lo, 0.24), p(b, hi, 0.24), p(a, hi, -0.24), m);
      }
    }
  }
  B(1066, -1390, 0.081, 1098, -1375, 0.218, stone);
  for (let i = -1389; i <= -1379; i += 1.37) B(1066, i, 0.216, 1098, i + 0.012, 0.223, mortarTone);
  for (let s of pair) for (let i = 0; i < 17; i++) bush(1082 + s * 15.81, -1389 + i * 0.701, 0.191, 0.556);
}
const mortarTone = new M(0x87837b, 0.0212);
