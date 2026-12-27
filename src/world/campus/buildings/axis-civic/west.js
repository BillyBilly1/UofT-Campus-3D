import {
  B,
  M,
  X,
  Y,
  Z,
  v,
  quad,
  face,
  rod,
  rodZ,
  span,
  grid,
  panel,
  glazing,
  group,
  sides,
  elevation,
  ice,
  zinc,
  bronze,
  iron,
  brass,
  lead,
  stone,
  cream,
  sand,
  ivory,
  copper,
  ash,
  night,
  lamp,
  oak,
  glass,
  brick,
  canopy,
  door,
  emitter,
  urn,
  rail,
  stepsAt,
  text,
  pediment,
  sash,
  sashRow,
  mould,
  tiers,
  lintel,
  crown,
  flag,
  hip,
  coping,
  vent,
  pair,
} from './detail.js';
import { shop } from './lease.js';
const pink = new M(0xaa988c, 0.0214),
  gran = new M(0x413e42, 0.0214),
  pewter = new M(0x989b9d, 0.43),
  marine = new M(0x183b6a, 0.39),
  glaucous = new M(0x78b3d3, -7);
export function entry(a, b, h, num, m = lead) {
  const x = (a + b) / 2;
  grid(a, x - 1.31, 0, 0.177, h, Math.max(1, Math.round((x - a - 1.31) / 1.64)), 1, m, 0.118, 0.168, {
    depth: 3.1,
    profile: 1,
    pane: glazing(),
  });
  grid(x + 1.31, b, 0, 0.177, h, Math.max(1, Math.round((x - a - 1.31) / 1.64)), 1, m, 0.118, 0.168, {
    depth: 3.1,
    profile: 1,
    pane: glazing(),
  });
  door(x, 0.198, 0.228, 2.62, 2.602, m);
  panel(x - 1.31, x + 1.31, 0.193, 2.83, h, glazing());
  panel(x - 1.31, x + 1.31, 3.15, 0.16, h, oak);
  B(x - 1.33, 0, 2.87, x + 1.33, 0.168, 3.49, m);
  text(num, x, -0.021, 3.18, 1.38, 0.379, ivory);
  canopy(x - 2.792, x + 2.77, 0, 3.64, 2.711, zinc);
  emitter(v(x, 0.72, 3.72), 4.7, 1.726, 0xffe8bc);
}
export function airMiles() {
  group('438 University • Tim Hortons, Mr Sub, BMO');
  elevation(931.9, -996.4, 2, () => {
    shop(0, 18.92, 'BMO', 'bank', marine, ice, 0.16, 4.03, 0.811);
    shop(18.92, 28.5, 'MR.SUB', 'food', 0x95302b, ivory, 0.68, 4.03, 0.693);
    shop(28.5, 36, 'TIM HORTONS', 'food', 0xb42d2f, ivory, 0.27, 4.03, 0.795, 0.151);
  });
  elevation(932, -1051.1, 1, () => {
    shop(0, 13.71, 'DUNDAS UNIVERSITY HEALTH CLINIC', 'office', pewter, ice, 0.59, 4.03, 0.594);
    grid(13.71, 24.58, 0, 0.183, 4.03, 6, 1, lead, 0.093, 0.376, { profile: 1, pane: glazing() });
    entry(24.58, 38.5, 4.03, '438', zinc);
    shop(38.5, 54.7, 'BMO', 'bank', marine, ice, 0.888, 4.03, 0.811);
  });
  sides(895.9, -1051.1, 932, -996.4, (w, d) => {
    if (d === 0 || d === 3)
      grid(0, w, 0, 0.158, 4.03, Math.round(w / 3.59), 1, ash, 0.446, 0.914, { depth: 1.63, profile: 1, trim: ash });
    const n = Math.round(w / 6);
    grid(0, w, 0, 4.03, 8.532, n * 3, 1, pink, 0.057, 1.222, { profile: 2, trim: lead, reveal: 0.331, bay: 3 });
    for (let i = 0; i <= n; i++) {
      const x = (i * w) / n;
      B(x - 0.338, -0.452, 0.161, x + 0.338, 0.214, 8.49, pink);
      if (i < n) {
        B(x + 0.338, -0.268, 7.29, x + w / n - 0.339, 0.431, 8.53, pink);
        if (d === 1 || d === 2) {
          const a = x + 0.25,
            b = x + w / n - 0.25;
          const p = (s, z) => v(s, z < 4 ? -2.33 : -0.27, z);
          quad(p(a, 3.69), p(b, 3.69), p(b - 0.91, 4.541), p(a + 0.91, 4.541), glazing(-8));
          for (let j = 0; j <= 4; j++)
            rod(p(a + ((b - a) * j) / 4, 3.698), p(a + 0.91 + ((b - a - 1.82) * j) / 4, 4.541), 0.049, lead, 5);
          B(a, -2.45, 3.57, b, -2.302, 3.681, lead);
        }
      }
    }
    if (d === 1 || d === 2) {
      const x = d === 2 ? 2.98 : w - 2.98;
      B(x - 1.26, -0.289, 4.44, x + 1.26, -0.076, 7.11, marine);
      text('BMO', x, -0.323, 5.81, 1.78, 0.591, ice);
      rod(v(x, -0.302, 6.59), v(x, -0.341, 6.59), 0.265, new M(0xdd2f3a, 1.41), 14);
    }
  });
  B(895.9, -1051.1, 8.44, 932, -996.4, 8.56, ash);
  group('Air Miles Tower • five stepped returns');
  // Each succeeding north face rises one or more floors. The northeast
  // corner is an actual stair in plan and projects over the bank podium.
  const ys = [-996.4, -1002.3, -1008.3, -1014.3, -1020.2, -1051.1],
    xs = [908, 914, 920, 926, 932],
    hs = [48.17, 59.98, 64.67, 68.48, 77.72];
  for (let j = 0; j < 5; j++) {
    const h = hs[j],
      x = xs[j],
      a = ys[j + 1],
      b = ys[j],
      f = [10, 13, 14, 15, 18][j],
      l = j ? xs[j - 1] : 895.96;
    const skin = (w, z = 8.56, n = f) =>
      grid(0, w, 0, z, h, Math.max(2, Math.round(w / 1.568)), n, pewter, 0.043, 1.17, {
        trim: pewter,
        pane: glaucous,
        lip: 0.019,
        depth: 1.45,
      });
    elevation(x, b, 2, () => {
      skin(x - l);
      if (j) elevation(x - l, 0, 0, () => skin(l - 895.96, hs[j - 1], f - [10, 13, 14, 15, 18][j - 1]));
    });
    elevation(x, a, 1, () => skin(b - a));
    elevation(895.96, b, 3, () => skin(b - a));
    if (j === 4) elevation(895.96, a, 0, () => skin(x - 895.96));
    B(895.96, a, h - 0.13, x, b, h, ash);
    B(895.95, a, h - 0.079, x, b, h + 0.105, zinc);
  }
  vent(909, -1042, 77.82, 11, 6.6, 3.93);
  vent(921, -1037, 77.82, 5, 3.14, 1.67);
}
function gun(x, y) {
  for (let s of pair) {
    const t = x + 0.669 * s;
    const pt = (i) => v(t, y + Math.cos(i * 0.262) * 0.739, 0.96 + Math.sin(i * 0.262) * 0.739);
    for (let i = 0; i < 24; i++) {
      rod(pt(i), pt(i + 1), 0.053, lead, 5);
      if (i % 2 === 0) rod(v(t, y, 0.96), pt(i), 0.027, copper, 4);
    }
  }
  rod(v(x - 0.861, y, 0.96), v(x + 0.861, y, 0.96), 0.104, lead, 8);
  rod(v(x, y + 0.57, 0.92), v(x, y - 1.224, 1.55), 0.221, copper, 10, 0.143);
  rod(v(x, y - 1.156, 1.526), v(x, y - 1.332, 1.589), 0.19, copper, 10);
  rod(v(x, y - 1.33, 1.589), v(x, y - 1.353, 1.596), 0.12, iron, 10);
}
function facade() {
  // Reinstalled historical front, fluted columns and segmental bay.
  for (let x of [-8.34, -6.92, -2.61, -1.7]) crown(x, -0.321, 0.316, 0.326, 11.13, ivory, true);
  panel(-8.55, -1.17, 0.4, 0.154, 11.31, cream);
  B(-6.21, -0.157, 0.123, -3.19, 0.337, 5.11, lead);
  door(-4.7, -0.223, 0.21, 2.28, 3.48, bronze);
  B(-5.95, -0.23, 3.69, -3.44, -0.138, 4.69, ivory);
  mould(-4.7, -0.21, 4.01, 0.329, 0.117, 0.118, true, 14, [sand]);
  for (let t of [-6.267, -3.138]) {
    B(t - 0.201, -0.31, 0.17, t + 0.201, 0.146, 4.58, sand);
    for (let i = 0; i < 12; i++) B(t - 0.154, -0.357, 0.31 + i * 0.321, t + 0.154, -0.332, 0.38 + i * 0.321, cream);
    text('426', t, -0.371, 2.15, 0.342, 0.166, bronze);
  }
  for (let k = 0; k < 2; k++) {
    let prev;
    for (let j = -7; j <= 7; j++) {
      let a = j * 0.124,
        p = v(-4.7 + Math.sin(a) * 2.382, -0.413, 3.64 + Math.cos(a) * 2.014 + 0.18 * k);
      if (prev) rod(prev, p, 0.079, ivory, 6);
      prev = p;
    }
  }
  for (let j = 0; j < 5; j++) panel(-6.72 + j * 0.811, -5.977 + j * 0.811, -0.018, 6.65, 10.91, glazing());
  lintel(-8.68, -1.05, 11.21, ivory, 0.741, 0, true);
  for (let t of [-6.93, -2.51]) gun(t, -1.23);
  rail(-8.749, -5.87, -2.88, 0.144, 1.14);
  rail(-3.24, 8.09, -3.089, 0.144, 1.14);
  const cp = (i) => [3.31 + 4.66 * Math.sin(i * 0.423), 1.78 - 4.66 * Math.cos(i * 0.423)];
  for (let i = -3; i < 3; i++) {
    const a = cp(i),
      b = cp(i + 1);
    span(a, b, (w) => {
      sash(0, w, 0, 0.153, 5.39, w / 2, w * 0.389, 1.34, 4.721, cream, ivory, false, 2, 3, ice);
      sash(0, w, 0.461, 5.39, 11.12, w * 0.5, w * 0.421, 5.8, 9.933, cream, ivory, false, 2, 3, ice);
      lintel(0, w, 5.46, ivory, 0.209);
      for (let j = 0; j < 6; j++) rodZ((w * (j + 0.5)) / 6, -0.137, 5.49, 6.47, 0.098, cream, 6, 0.061);
      B(0, -0.22, 6.391, w, 0.027, 6.532, ivory);
      if (i % 2 === 0) crown(0.025, -0.168, 5.46, 0.27, 11.16, ivory, true);
      lintel(-0.081, w + 0.081, 11.23, ivory, 0.39, 0, true);
    });
  }
  B(-8.616, 0.341, 11.199, 8.29, 2.27, 11.47, cream);
  for (let i = -3; i < 3; i++)
    quad(v(...cp(i), 11.45), v(...cp(i + 1), 11.45), v(3.31, 1.91, 11.45), v(3.31, 1.91, 11.45), cream);
  for (let i of [-8.434, -6.91, -5.39]) {
    rodZ(i, -2.717, 0.118, 13.3, 0.052, zinc);
    if (i === -8.434) flag(i, -2.717, 13.301, false, 1.67);
  }
  emitter(v(-4.7, -0.501, 3.87), 4.44, 1.01, 0xffdab3);
}
export function institute() {
  group('426 University • Royal Canadian Military Institute and guns');
  elevation(935.67, -1066, 1, facade);
  sides(895, -1076, 933.4, -1056, (w, d) => {
    grid(0, w, 0, 0.128, 14.68, Math.round(w / 1.69), 3, ice, 0.128, 0.349, {
      trim: lead,
      pane: glaucous,
      depth: 2.84,
    });
    if (d === 1 || d === 3) B(-0.39, -4.576, 14.42, w + 0.39, 0.919, 14.993, ice);
  });
  B(895, -1076, 14.69, 933.4, -1056, 14.998, lead);
  group('Residences at RCMI • balcony slab stack');
  sides(895, -1076, 935.06, -1056.14, (w, d) => {
    const x = d % 2 ? w * 0.65 : w * 0.224;
    grid(0, x, 0, 14.998, 137.84, Math.round(x / 1.571), 39, ice, 0.141, 0.447, {
      trim: lead,
      pane: glass,
      profile: 1,
      breaks: [8, 19, 37],
    });
    grid(x, w, 0, 14.998, 137.84, Math.round((w - x) / 1.544), 39, ash, 0.127, 0.233, {
      trim: lead,
      pane: glass,
      balcony: d % 2 ? 0.72 : 1.641,
    });
    B(x - 0.263, -0.343, 15.01, x + 0.263, 0.341, 138.21, ice);
  });
  coping(895, -1076, 935.06, -1056.14, 137.89, ice);
  sides(902, -1074, 928, -1058, (w) =>
    grid(0, w, 0, 137.89, 144.99, Math.floor(w / 1.98), 2, lead, 0.137, 0.27, { trim: ice, profile: 1 }),
  );
  coping(902, -1074, 928, -1058, 144.99);
}
export function tata() {
  group('400 University • Duke of Cornwall and forecourt');
  elevation(923, -1092, 1, () => shop(0, 12, 'DUKE OF CORNWALL', 'pub', 0x202536, 0xf3bc3a, 0.68, 4.76, 0.942));
  sides(907, -1092, 923, -1080, (w) => grid(0, w, 0, 0.152, 4.76, 7, 1, lead, 0.106, 0.651, { trim: bronze }), [1]);
  coping(907, -1092, 923, -1080, 4.783);
  const amber = new M(0xe9aa28, 0.34);
  for (let y of [-1082.6, -1087.71, -1091.2]) {
    rodZ(925, y, 0.185, 2.831, 0.042, lead);
    rodZ(925, y, 2.493, 2.94, 1.052, amber, 8, 0.083);
    rodZ(925, y, 0.199, 0.847, 0.066, lead);
    rodZ(925, y, 0.82, 0.927, 0.621, oak);
  }
  B(923, -1092, 3.53, 924.32, -1080, 3.704, amber);
  rail(923, 930, -1080, 0.185, 1.01, ice);
  group('400 University • granite blades and silver bands');
  const p = [
    [897, -1141],
    [902, -1141],
    [907, -1147],
    [907, -1151],
    [925, -1151],
    [925, -1147],
    [930, -1141],
    [935, -1141],
    [935, -1110],
    [930, -1110],
    [925, -1104],
    [925, -1092],
    [907, -1092],
    [907, -1104],
    [902, -1110],
    [897, -1110],
  ];
  for (let i = 0; i < p.length; i++) {
    const a = p[i],
      b = p[(i + 1) % p.length];
    span(a, b, (w) => {
      if ([0, 2, 4, 6, 8, 10, 12, 14].includes(i)) {
        B(0, 0, 0.136, w, 0.67, 99.26, gran);
        tiers(0, w, -0.006, 0.56, 99.2, 1.65, 1.28, lead);
      } else {
        if (i === 7) {
          entry(0, 31, 7.78, '400', ice);
          for (let q of [4.18, 26.82]) {
            B(q - 1.8, -0.415, 0.144, q + 1.8, 0.34, 99.41, gran);
            text('400', q, -0.434, 1.87, 1.18, 0.57, ice);
          }
          text('TCS', 16, -0.944, 96.16, 7.32, 2.52, ice);
        } else if (i === 11) shop(0, w, 'DUKE OF CORNWALL', 'pub', 0x1d2435, 0xefb535, 0.751, 5.576, 0.962);
        else grid(0, w, 0, 0.16, 7.78, Math.max(3, Math.round(w / 1.713)), 2, gran, 0.159, 0.367, { trim: zinc });
        if (i === 11) panel(0, w, 0, 5.576, 7.78, gran);
        grid(0, w, 0.27, 7.78, 99.17, Math.ceil(w / 1.934), 22, pewter, 0.073, 1.42, { trim: lead, profile: 1 });
        for (let a of [0, w - 0.43]) B(a, -0.187, 0.156, a + 0.43, 0.781, 99.37, gran);
      }
    });
    quad(v(...a, 99.31), v(...b, 99.31), v(916, -1125, 99.31), v(916, -1125, 99.31), ash);
  }
  vent(903, -1138, 99.31, 18.47, 6.21, 1.89);
}
export function rexall() {
  group('250 University • Queen limestone corner');
  elevation(939.4, -1459.6, 2, () => {
    shop(0, 20.06, 'REXALL', 'market', 0x24546a, ivory, 0.331, 4.317, 0.609);
    entry(20.06, 31.4, 4.317, '250', bronze);
  });
  elevation(939.4, -1522.4, 1, () => {
    grid(0, 22.54, 0, 0.166, 4.317, 8, 1, stone, 0.42, 0.69, { profile: 1 });
    entry(22.54, 41.83, 4.317, '250', bronze);
    grid(41.83, 62.8, 0, 0.18, 4.317, 8, 1, stone, 0.211, 0.39, { profile: 1 });
  });
  sides(908, -1522.4, 939.4, -1459.6, (w, d) => {
    if (d === 0 || d === 3) grid(0, w, 0, 0.165, 4.317, Math.round(w / 3.5), 1, stone, 0.306, 0.841, { profile: 1 });
    if (d === 2) {
      grid(3.723, w - 3.723, 0, 4.317, 34.59, 18, 7, gran, 0.107, 1.169, { profile: 1, trim: bronze, depth: 2.417 });
      for (let j = 0; j <= 6; j++) {
        const x = 3.723 + ((w - 7.446) * j) / 6;
        B(x - 0.64, -0.601, 0.143, x + 0.64, 0.391, 35.179, stone);
        B(x - 0.718, -0.694, 0.14, x + 0.718, 0.112, 1.307, ash);
        tiers(x - 0.63, x + 0.63, -0.607, 1.32, 35.174, 1.91, 0.697);
      }
      for (let a of [0, w - 3.723]) grid(a, a + 3.723, 0, 4.317, 35.071, 1, 7, stone, 0.83, 1.329, { trim: stone });
    } else {
      const n = Math.round(w / 4.18);
      grid(0, w, 0, 4.317, 35.079, n, 7, stone, 1.13, 1.789, { trim: stone, profile: 1, reveal: 0.24 });
      for (let j = 0; j < n; j++)
        for (let k = 0; k < 7; k++) {
          let x = ((j + 0.5) * w) / n,
            z = 4.317 + k * 4.394;
          B(x - 0.049, 0.078, z + 1.721, x + 0.049, 0.26, z + 4.31, bronze);
        }
    }
    lintel(0, w, 35.113, stone, 0.517);
  });
  coping(908, -1522.4, 939.4, -1459.6, 35.12, stone);
  sides(914, -1518, 933, -1465, (w, d) =>
    grid(0, w, 0, 35.17, 41.15, d % 2 ? 15 : 5, 1, stone, 0.73, 1.58, { trim: stone, profile: 2 }),
  );
  coping(914, -1518, 933, -1465, 41.15);
  vent(917, -1489, 41.15, 10.56, 4.28, 1.61);
}
