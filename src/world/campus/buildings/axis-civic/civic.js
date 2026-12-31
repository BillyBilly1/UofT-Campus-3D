import {
  place,
  M,
  B,
  v,
  X,
  Y,
  Z,
  quad,
  rod,
  rodZ,
  face,
  panel,
  group,
  elevation,
  sides,
  pair,
  ivory,
  cream,
  sand,
  stone,
  mortar,
  lead,
  ice,
  clay,
  copper,
  bronze,
  zinc,
  ash,
  iron,
  night,
  lamp,
  lumen,
  brass,
  oak,
  tiers,
  sash,
  sashRow,
  crown,
  pediment,
  lintel,
  rail,
  stepsAt,
  urn,
  text,
  canopy,
  coping,
  vent,
  emitter,
  door,
  flag,
  mould,
  glazing,
  grid,
  bush,
  hip,
} from './detail.js';
import {courtPiers} from './plan.js';
const limestone = new M(0xb5a592, 0.0212),
  green = new M(0x416953, 0.43),
  shale = new M(0x66534b, 0.0214);
function oldDoor(x, y, z, w, m = bronze) {
  B(x - w * 0.5, y + 0.03, z, x + w * 0.5, y + 0.253, z + 2.73, m);
  for (const s of pair) {
    const a = x + s * w * 0.23;
    for (let q = 0; q < 3; q++) {
      B(a - w * 0.18, y - 0.005, z + 0.14 + q * 0.825, a + w * 0.18, y + 0.052, z + 0.867 + q * 0.825, oak);
      B(a - w * 0.155, y - 0.019, z + 0.196 + q * 0.825, a + w * 0.155, y + 0.022, z + 0.806 + q * 0.825, m);
    }
    rodZ(x + s * 0.094, y - 0.119, z + 0.97, z + 1.363, 0.028, brass);
  }
}
function segment(x, y, z, r) {
  let prev;
  for (let i = -9; i <= 9; i++) {
    const t = i * 0.098;
    const p = v(x + Math.sin(t) * r, y, z + r * (Math.cos(t) - 0.61));
    if (prev) {
      rod(prev, p, 0.097, cream, 6);
      rod(prev.add(Z.scale(0.118)), p.add(Z.scale(0.118)), 0.054, ivory, 6);
    }
    prev = p;
  }
}
function club() {
  const w = 19;
  for (let s of pair) {
    let x = s * 6.16;
    const a = s < 0 ? -9.5 : 7.3,
      b = s < 0 ? -7.3 : 9.5;
    sashRow(a, b, 0, 0.15, 4.38, 1, cream, ivory, false, 0.49, 3, 4, ivory);
    panel(x - 1.14, x + 1.14, 0.227, 0.19, 4.38, stone);
    oldDoor(x, 0.143, 0.641, 1.59);
    for (let c of pair) crown(x + c * 1.167, -0.32, 0.64, 0.181, 4.26, ivory);
    stepsAt(x, 0, 0.64, 2.71, 3, 0.36, cream);
    mould(x, 0.016, 3.54, 0.423, 0.132, 0.1, false, 13, [ivory]);
    B(x - 1.51, -0.72, 4.13, x + 1.51, 0.18, 4.4, cream);
    sash(x - 1.51, x + 1.51, 0.002, 4.4, 10.67, x, 0.666, 4.75, 8.12, clay, ivory, false, 3, 5, ivory);
    segment(x, -0.19, 8.21, 1.13);
    pediment(x, -0.289, 10.74, 1.671, 0.61, clay, copper);
    B(x - 0.711, -0.105, 9.267, x + 0.711, 0.02, 9.81, cream);
    for (let k = -3; k <= 3; k++)
      rodZ(x + 0.163 * k, -0.129, 9.36 + 0.023 * k * k, 9.57 + 0.022 * k * k, 0.043, sand, 5);
    B(s * 7.67, 0, 4.404, s * 9.5, 5.12, 5.11, clay);
    rail(x - 1.38, x + 1.38, -0.553, 4.38, 0.943, iron);
    flag(s * 1.56, -0.607, 7.518, false, 1.24);
    bush(s * 8.37, -0.717, 0.23, 0.812);
    text('380', x + 1.44 * s, -0.148, 2.251, 0.355, 0.182, iron);
  }
  for (let j = -1; j <= 1; j++) {
    const x = 1.426 * j;
    sash(
      x - 0.713,
      x + 0.713,
      0,
      0.181,
      4.39,
      x,
      j === 0 ? 0.574 : 0.403,
      0.97,
      3.27,
      cream,
      ivory,
      false,
      3,
      4,
      ivory,
    );
  }
  for (let s of pair) {
    const a = s < 0 ? -5 : -2.139;
    panel(s < 0 ? -5 : 2.139, s < 0 ? -2.139 : 5, 0, 0.181, 4.39, cream);
    tiers(s < 0 ? -5 : 2.139, s < 0 ? -2.139 : 5, -0.013, 0.18, 4.39, 0.84, 0.46);
    sash(
      s < 0 ? -4.65 : 1.07,
      s < 0 ? -1.07 : 4.65,
      0,
      4.39,
      10.72,
      s * 1.635,
      0.464,
      4.85,
      7.758,
      clay,
      ivory,
      false,
      2,
      4,
      ivory,
    );
  }
  lintel(-9.65, 9.65, 4.39, ivory, 0.46);
  sash(-1.07, 1.07, 0, 4.39, 10.72, 0, 1.015, 4.84, 8.782, clay, cream, true, 4, 5, ivory);
  mould(0, -0.108, 7.758, 1.03, 1.354, 0.074, false, 25, [ivory, cream, cream]);
  mould(0, -0.184, 7.758, 2.396, 0.147, 0.083, false, 35, [clay]);
  rail(-2.51, 2.51, -0.47, 4.39, 0.916, iron);
  for (let q = -2.32; q < 2.6; q += 0.526) {
    rod(v(q, -0.48, 4.56), v(q + 0.31, -0.48, 5.22), 0.019, iron, 4);
    rod(v(q + 0.31, -0.48, 4.56), v(q, -0.48, 5.22), 0.019, iron, 4);
  }
  lintel(-7.68, 7.68, 10.71, cream, 0.284);
  for (let j = -2; j <= 2; j++) {
    let x = j * 2.76;
    B(x - 1.381, 0.06, 10.79, x + 1.38, 3.87, 11.01, clay);
    for (let i = -3; i <= 3; i++) rodZ(x + i * 0.31, 0.12, 10.97, 11.57, 0.074, ivory, 6, 0.106);
    B(x - 1.382, -0.027, 11.49, x + 1.381, 0.403, 11.62, cream);
  }
  for (let i = -2; i <= 2; i++) {
    const x = i * 2.39;
    sash(x - 1.195, x + 1.195, 0.67, 11.38, 12.9, x, 0.601, 11.58, 12.65, copper, ivory, false, 2, 2, ivory);
  }
  for (let i = -4; i <= 4; i++) bush(i * 0.74, -0.31, 0.206, 0.529);
}
export function westLow() {
  group('University Club • great arched window and terraces');
  elevation(934, -1171.5, 1, club);
  sides(
    908.1,
    -1181,
    934,
    -1162,
    (w, d) => {
      sashRow(0, w, 0, 0.18, 4.397, d === 3 ? 5 : 7, cream, ivory, false, 0.41, 3, 4, ivory);
      lintel(0, w, 4.39, cream);
    },
    [1],
  );
  sides(
    908.1,
    -1179.19,
    934,
    -1163.81,
    (w, d) => {
      sashRow(0, w, 0, 4.38, 10.76, d === 3 ? 4 : 7, clay, cream, false, 0.396, 3, 5, ivory);
      lintel(0, w, 10.79, cream);
    },
    [1],
  );
  for (let t of [-1181, -1163.81]) B(908, t, 4.28, 934, t + 1.81, 4.48, stone);
  hip(908, 934, -1179.24, -1163.73, 10.97, 13.58, 3.1, 3.04);
  sides(897.5, -1177.6, 908, -1162, (w) => sashRow(0, w, 0, 0.154, 7.92, 3, clay), [1]);
  coping(897.5, -1177.6, 908, -1162, 7.92);
  group('US Consulate General • 360 University');
  elevation(934.6, -1204.5, 1, () => {
    panel(-20.2, -16.2, 0, 0.125, 11.73, limestone);
    panel(16.2, 20.2, 0, 0.125, 11.73, limestone);
    for (let i = -4; i <= 4; i++) {
      const x = i * 3.6;
      if (i !== 0) sash(x - 1.8, x + 1.8, 0, 1.341, 4.16, x, 0.853, 1.495, 4.076, limestone, stone, false, 1, 2, ice);
      else {
        panel(-1.8, 1.8, 0.629, 1.33, 4.163, night);
        door(0, 0.53, 1.361, 2.17, 2.69, brass);
        B(-2.838, -2.99, 4.12, 2.838, 0.155, 4.49, lead);
        for (let j = 0; j < 4; j++) B(-2.86, -3.03, 4.143 + j * 0.1, 2.86, -2.968, 4.183 + j * 0.1, ice);
        for (let j = -2; j < 3; j++) rodZ(j * 1.09, -2.24, 4.08, 4.13, 0.081, lumen);
      }
      B(x - 1.8, 0, 0.123, x + 1.8, 0.673, 1.354, stone);
      for (let k = 0; k < 2; k++) {
        let z = 4.16 + k * 3.46;
        sash(x - 1.8, x + 1.8, 0.029, z, z + 3.46, x, 0.853, z + 1.21, z + 3.31, limestone, stone, false, 1, 2, ice);
        B(x - 0.854, -0.026, z + 0.01, x + 0.854, 0.073, z + 1.205, lead);
      }
      for (let c of pair) {
        let q = x + 1.337 * c;
        B(q - 0.417, -0.13, 1.36, q + 0.417, 0.17, 11.21, limestone);
        tiers(q - 0.417, q + 0.417, -0.141, 1.36, 11.2, 1.74, 0.77);
      }
    }
    B(-20.2, -0.07, 11.08, 20.2, 0.81, 11.79, limestone);
    lintel(-20.22, 20.22, 11.81, stone, 0.268);
    B(-19.96, -1.22, 0.148, 19.96, 0.41, 1.35, stone);
    stepsAt(0, -1.22, 1.36, 12.6, 7, 0.32, limestone);
    for (const s of pair) {
      rail(s < 0 ? -19.4 : 6.326, s < 0 ? -6.326 : 19.4, -1.133, 1.36, 0.911, zinc);
      for (let j = 0; j < 7; j++) bush(s * (8 + j * 1.36), -1.76, 0.19, 0.72);
    }
    flag(-17.27, 1.74, 16.23, true, 3.2);
    mould(-18.3, 0, 3.38, 0.774, 0.144, 0.07, true, 26, [cream]);
  });
  sides(
    921,
    -1224.7,
    934.6,
    -1184.3,
    (w, d) =>
      grid(0, w, 0, 0.134, 11.83, d === 3 ? 10 : 4, 3, limestone, 0.775, 1.113, {
        trim: limestone,
        profile: 1,
        depth: 1.23,
      }),
    [1],
  );
  coping(921, -1224.7, 934.6, -1184.3, 11.87);
  for (let [a, b, u, t] of [
    [898.5, -1227.7, 921, -1216],
    [898.1, -1190, 920.98, -1181.6],
    [921.04, -1227.7, 934, -1224.78],
  ]) {
    sides(a, b, u, t, (w) =>
      grid(0, w, 0, 0.17, 9.81, Math.max(1, Math.round(w / 3.8)), 3, stone, 0.53, 1.176, { trim: stone, depth: 1.21 }),
    );
    coping(a, b, u, t, 9.81);
  }
  group('Campbell House • Georgian garden');
  elevation(919.4, -1415.1, 0, () => {
    for (let j = -2; j <= 2; j++) {
      let x = j * 3.44;
      if (j) sash(x - 1.72, x + 1.72, 0, 0.362, 4.421, x, 0.624, 1.55, 3.717, clay, ivory, false, 3, 5, ivory);
      else {
        panel(-1.72, 1.72, 0.164, 0.36, 4.421, clay);
        oldDoor(0, 0.066, 1.117, 1.438);
        mould(0, -0.02, 3.343, 0.683, 0.136, 0.063, false, 17, [ivory]);
        B(-1.96, -1.87, 0.178, 1.96, 0.07, 1.125, ash);
        for (let x of [-1.755, -1.127, 1.127, 1.755]) crown(x, -1.577, 1.136, 0.106, 4.21, ivory);
        pediment(0, -1.995, 4.276, 2.087, 0.676, ivory, cream);
        B(-1.93, -1.965, 4.073, 1.93, 0.14, 4.28, ivory);
        stepsAt(0, -1.87, 1.125, 2.19, 6, 0.337);
      }
      sash(x - 1.72, x + 1.72, 0, 4.42, 7.83, x, 0.587, 4.939, 6.81, clay, ivory, false, 3, 5, ivory);
      if (j) for (let s of pair) B(x + s * 0.962 - 0.278, -0.041, 1.53, x + s * 0.962 + 0.278, 0.023, 3.72, green);
    }
    lintel(-8.739, 8.739, 7.84, ivory, 0.35, 0, true);
  });
  sides(
    910.8,
    -1415.1,
    928,
    -1402.8,
    (w, d) => {
      for (let j = 0; j < 2; j++)
        sashRow(0, w, 0, 0.36 + j * 3.74, 4.1 + j * 3.74, d === 2 ? 5 : 3, clay, ivory, false, 0.354, 3, 5, ivory);
      lintel(0, w, 7.84, cream);
    },
    [0],
  );
  B(910.8, -1415.1, 0.086, 928, -1402.8, 0.441, stone);
  hip(910.49, 928.31, -1415.41, -1402.49, 7.971, 10.48, 4.719, 6.43);
  for (const x of [912, 926.63])
    for (const y of [-1412, -1406]) {
      B(x - 0.429, y - 0.43, 7.97, x + 0.428, y + 0.43, 10.64, clay);
      B(x - 0.543, y - 0.501, 10.64, x + 0.546, y + 0.501, 10.92, cream);
    }
  B(901.4, -1435.64, 0.072, 939.38, -1391, 0.207, new M(0x586e38, 0.0217));
  B(917.84, -1436, 0.09, 920.34, -1416.93, 0.228, stone);
  B(913.28, -1421, 0.203, 924.67, -1417, 0.225, stone);
  for (const [a, b, c, d] of [
    [901, -1435.73, 917.8, -1435.73],
    [920.3, -1435.73, 939.54, -1435.73],
    [939.54, -1435.73, 939.54, -1391],
    [901.15, -1435.73, 901.15, -1398.5],
  ]) {
    elevation(a, b, a === c ? 1 : 0, () => {
      let w = c - a + d - b;
      rail(0, w, 0, 0.151, 1.521, iron);
      for (let t = 0.15; t < w; t += 1.682) rodZ(t, 0, 0.15, 1.804, 0.047, bronze, 8, 0.029);
    });
  }
  for (let x of [917.81, 920.29]) {
    B(x - 0.196, -1435.937, 0.14, x + 0.196, -1435.531, 1.797, clay);
    B(x - 0.231, -1435.953, 1.797, x + 0.231, -1435.509, 1.92, sand);
  }
}
export function courts() {
  group('Superior Court of Justice • 361 University');
  elevation(1019.7, -1226, 3, () => {
    for (let j = -3; j <= 3; j++) {
      let x = j * 3.5;
      if (Math.abs(j) <= 1) {
        panel(x - 1.75, x + 1.75, 0.67, 1.13, 5.16, bronze);
        door(x, 0.57, 1.133, 3.14, 3.49, bronze);
      } else sash(x - 1.75, x + 1.75, 0.062, 1.124, 5.16, x, 1.035, 1.32, 4.83, limestone, stone, false, 2, 1, zinc);
      for (let k = 0; k < 5; k++) {
        let z = 5.16 + 4.3 * k;
        sash(x - 1.75, x + 1.75, 0.083, z, z + 4.3, x, 1.246, z + 0.99, z + 3.89, limestone, stone, false, 2, 1, lead);
        if (k < 2)
          for (let l = -4; l <= 4; l++)
            B(x + 0.263 * l - 0.067, -0.113, z + 0.16, x + 0.263 * l + 0.067, 0.106, z + 0.858, k ? limestone : stone);
      }
    }
    for (const u of courtPiers)
      B(u - 0.34, -0.69, 0.185, u + 0.34, 0.61, 26.82, limestone);
    B(-13, -0.69, 0.12, 13, 3.21, 1.144, limestone);
    B(-13, -0.66, 26.65, 13, 4.21, 26.901, limestone);
    for (let a of [-13.1, 12.3]) B(a, 0, 0.124, a + 0.81, 4.12, 26.89, limestone);
    stepsAt(0, -0.69, 1.144, 20.7, 6, 0.41, cream);
  });
  elevation(1023.8, -1205, 3, () => {
    for (let a of [0, 34]) {
      B(a, 0, 0.136, a + 8, 5.32, 31.81, limestone);
      tiers(a, a + 8, -0.009, 0.231, 31.74, 2.68, 1.15);
      for (let j = 0; j <= 8; j++) B(a + j - 0.048, -0.34, 8.802, a + j + 0.048, 0.071, 31.84, stone);
    }
    grid(8, 34, 0, 26.79, 31.81, 7, 1, limestone, 0.52, 0.82, { trim: limestone });
    text('COURT HOUSE', 38, -0.021, 2.658, 5.33, 0.372, bronze);
    text('361 UNIVERSITY', 38, -0.022, 2.041, 5.72, 0.341, bronze);
    mould(38, -0.062, 3.47, 0.284, 0.106, 0.121, false, 11, [bronze]);
    B(37.53, -0.131, 3.35, 38.47, 0, 3.49, bronze);
  });
  sides(
    1023.8,
    -1247,
    1132,
    -1205,
    (w, d) => {
      grid(0, w, 0, 0.19, 31.81, d === 1 ? 11 : 28, 7, limestone, 0.71, 1.32, {
        trim: limestone,
        profile: 1,
        bay: 2,
        reveal: 0.273,
      });
      lintel(0, w, 31.81, stone);
    },
    [3],
  );
  coping(1023.8, -1247, 1132, -1205, 31.81);
  B(1054, -1243, 31.81, 1108, -1208, 35.51, ash);
  for (let j = 0; j < 6; j++) vent(1057 + j * 8, -1223, 35.51, 6, 3.68, 1.2);
  for (let y of [-1239.77, -1211.45]) {
    B(1002, y - 1.81, 0.078, 1017, y + 1.81, 0.647, stone);
    for (let j = 0; j < 18; j++) bush(1002.7 + j * 0.778, y + 0.5 * Math.sin(j), 0.642, 0.78 + 0.29 * Math.cos(j));
  }
  group('Gardens of Justice • connector to Osgoode');
  // Open soffit along OSM paths 42137689–92. The octagonal head spans
  // the passage below the window band, with splayed masonry returns.
  for (const [a, b] of [
    [-1282, -1272.32],
    [-1264.81, -1255],
  ]) {
    sides(1031.6, a, 1056.8, b, (w, d) => {
      if (d === 3) {
        panel(0, w, 0, 0.141, 16.77, limestone);
        tiers(0, w, -0.004, 0.161, 16.76, 1.113, 0.842);
      } else
        grid(0, w, 0, 0.171, 16.71, Math.round(w / 3.61), 3, limestone, 0.563, 1.053, { trim: limestone, profile: 1 });
    });
  }
  B(1031.6, -1272.32, 5.17, 1056.8, -1264.81, 5.51, shale);
  B(1031.6, -1272.32, 5.52, 1056.8, -1264.81, 16.72, limestone);
  coping(1031.6, -1282, 1056.8, -1255, 16.84);
  B(1040, -1255, 5.6, 1048, -1247, 17, limestone);
  const curve = [
    [1031.62, -1257.56],
    [1028.74, -1264.82],
    [1028.74, -1272.33],
    [1031.62, -1279.45],
  ];
  for (let i = 0; i < 3; i++) {
    const a = curve[i],
      b = curve[i + 1];
    const dir = v(...b).sub(v(...a));
    place(v(...a), dir.unit(), () => {
      const w = dir.len();
      grid(0, w, 0, 5.341, 16.7, 3, 2, limestone, 0.319, 1.21, { trim: limestone });
      B(0, 0.05, 5.172, w, 2.91, 5.382, stone);
      for (let j = 0; j < 4; j++) {
        let q = (j * w) / 3;
        B(q - 0.151, -0.177, 5.35, q + 0.151, 0.082, 16.81, limestone);
      }
    });
  }
  for (let y of [-1264.99, -1272.14]) {
    rodZ(1028.09, y, 0.183, 5.256, 0.117, iron);
    for (let j = -1; j <= 1; j++) {
      rodZ(1028.09, y + j * 0.441, 4.61, 5.21, 0.17, lamp, 8, 0.24);
      rod(v(1028.09, y, 4.13), v(1028.09, y + j * 0.441, 4.61), 0.049, iron, 5);
    }
  }
  for (let x = 1033.4; x < 1056.7; x += 4.6) {
    B(x, -1270.11, 5.114, x + 0.213, -1267.12, 5.177, lamp);
    emitter(v(x, -1268.61, 4.97), 4.339, 1.146, 0xffda9e);
  }
  B(993.16, -1271.93, 0.017, 1057, -1265.01, 0.222, stone);
  for (let j = 0; j < 32; j++) B(993.39 + j * 1.97, -1271.92, 0.222, 993.414 + j * 1.97, -1265.01, 0.226, ash);
  group('Ontario Court of Justice • 10 Armoury');
  sides(1072, -1152, 1132, -1076, (w, d) => {
    grid(0, w, 0, 0.172, 16.88, Math.round(w / 2.76), 3, ice, 0.124, 0.104, {
      trim: ice,
      depth: 4.51,
      profile: 1,
      bay: 4,
    });
    for (let i = 1.19; i < w; i += 7.56) rodZ(i, -1.13, 0.114, 16.76, 0.359, stone, 10);
    if (d === 0) {
      text('ONTARIO COURT OF JUSTICE', 17, -0.329, 8.24, 17.511, 0.568, ice);
      canopy(6.14, 27.91, 0, 5.18, 2.56);
    }
  });
  B(1069, -1155, 16.71, 1133, -1075, 17.51, ice);
  for (let [a, b, u, t] of [
    [1073, -1149, 1097, -1078],
    [1097.08, -1147, 1131, -1077],
  ]) {
    sides(
      a,
      b,
      u,
      t,
      (w, d) =>
        grid(0, w, 0, 17.51, 88.89, Math.round(w / 2.12), 14, ice, 0.637, 0.801, {
          trim: ice,
          bay: 3,
          breaks: [6, 11],
          profile: 1,
          reveal: 0.214,
        }),
      a === 1073 ? [1] : [3],
    );
    coping(a, b, u, t, 88.89);
    vent(a + 3, b + 17, 88.89, 14, 6, 2.22);
  }
}
