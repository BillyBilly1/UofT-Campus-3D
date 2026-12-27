// Indiana limestone over a darker base. Wing spacing, returns, tower
// setbacks and weather beacon follow 330 University, Toronto HPS, pp.10–11.
import {
  M,
  B,
  v,
  rod,
  quad,
  group,
  pair,
  elevation,
  sides,
  ivory,
  cream,
  sand,
  stone,
  mortar,
  bronze,
  ice,
  zinc,
  ash,
  lead,
  iron,
  night,
  lamp,
  lumen,
  brass,
  panel,
  tiers,
  sash,
  sashRow,
  crown,
  pediment,
  lintel,
  rail,
  rodZ,
  stepsAt,
  urn,
  text,
  coping,
  vent,
  emitter,
  door,
  flag,
  mould,
  glazing,
} from './detail.js';
const indiana = new M(0xcabea6, 0.0212),
  granite = new M(0x89827a, 0.0214),
  window = new M(0x413e3b, 0.46);
function range(w, z, h, n, f, base = false) {
  const s = (h - z) / f,
    dx = w / n;
  for (let k = 0; k < f; k++) {
    const a = z + k * s,
      b = a + s,
      m = base && k === 0 ? granite : indiana;
    for (let j = 0; j < n; j++) {
      const x = (j + 0.5) * dx,
        edge = j === 0 || j === n - 1;
      const r = Math.min(1.04, dx * (edge ? 0.214 : 0.256));
      sash(
        j * dx,
        (j + 1) * dx,
        0,
        a,
        b,
        x,
        r,
        a + s * (k === 0 && base ? 0.208 : 0.157),
        b - s * 0.181,
        m,
        k === 0 && base ? stone : cream,
        false,
        3,
        k === 0 && base ? 6 : 4,
        window,
      );
      if (edge && k > 1)
        for (const p of pair) B(x + p * r - 0.094, -0.17, a + 0.46, x + p * r + 0.09, 0.016, b - 0.61, ivory);
      if (k === f - 1) B(x - r - 0.21, -0.24, b - 0.55, x + r + 0.21, 0.066, b - 0.439, m);
    }
    if (base && [0, 3].includes(k)) lintel(0, w, b, cream, 0.316);
    if (k === f - 2 && f > 8) lintel(-0.15, w + 0.15, b, ivory, 0.53, 0, true);
  }
  lintel(-0.34, w + 0.34, h, cream, 0.71, 0, true);
}
function colonnade() {
  // Three entrance bays under the great order. The raised lobby and
  // side gates sit behind the piers, with a short stair onto the pavement.
  const p = 34.3 / 11,
    r = p * 1.5;
  for (const s of pair) {
    for (let j = 2; j <= 5; j++) {
      const x = s * j * p;
      sash(x - p / 2, x + p / 2, 0, 0.13, 6.13, x, 0.77, 0.97, 5.19, indiana, ivory, false, 4, 7, iron);
    }
    for (let j = 0; j < 3; j++) B(s * r - 0.31, -0.67, 0.93 + j * 1.7, s * r + 0.31, 0.43, 2.54 + j * 1.7, cream);
  }
  B(-r, 0, 0.03, r, 3.52, 0.927, granite);
  B(-r, -0.175, 5.27, r, 3.55, 6.17, cream);
  panel(-r, r, 3.47, 0.92, 5.29, bronze);
  for (let j = -1; j <= 1; j++) {
    const x = p * j;
    door(x, 3.37, 0.927, 2.54, 3.1, brass);
    panel(x - 1.23, x + 1.23, 3.39, 4.027, 5.27, glazing());
    rodZ(x, 0.95, 4.76, 5.29, 0.032, iron);
    for (const [z, t, w, m] of [
      [4.16, 4.26, 0.231, brass],
      [4.26, 4.68, 0.191, lumen],
      [4.68, 4.79, 0.241, bronze],
    ])
      rodZ(x, 0.95, z, t, w, m, 8);
    if (j) rail(x - 1.28, x + 1.28, 0.44, 0.934, 3.59, iron, 19);
    for (let k = -1; k <= 1; k += 2) {
      const a = x + p * 0.5 * k;
      if (k < 0 && j > -1) continue;
      B(a - 0.37, -0.409, 0.16, a + 0.37, 3.41, 5.35, indiana);
      for (let i = 0; i < 4; i++)
        B(a - 0.49 - i * 0.024, -0.54 - i * 0.048, 4.48 + i * 0.25, a + 0.49 + i * 0.024, 0.08, 4.73 + i * 0.25, cream);
      for (let i = -2; i <= 2; i++) B(a + i * 0.149 - 0.043, -0.61, 4.08, a + i * 0.149 + 0.043, -0.395, 4.48, ivory);
      text('330', a, -0.43, 3.54, 0.51, 0.211, bronze);
    }
  }
  lintel(-17.2, 17.2, 6.21, ivory, 0.84);
  stepsAt(0, 0, 0.927, 9.5, 5, 0.369, cream);
  for (const s of pair) {
    urn(s * 5.05, -1.13);
    for (let q = 0; q < 12; q++) {
      const a = s * (5.8 + q * 0.61);
      B(a - 0.3, -1.67, 0.032, a + 0.3, 0, 0.824 - 0.049 * q, granite);
    }
    rail(s < 0 ? -13 : 5.51, s < 0 ? -5.51 : 13, -1.46, 0.827, 1.04);
    for (let j = 1; j < 10; j++)
      B(s * (5.1 + j * 1.13) - 0.035, -0.136, 1.15, s * (5.1 + j * 1.13) + 0.035, 0.025, 5.34, stone);
  }
  // Segmental broken profile surrounding the projecting central bay.
  for (let k = 0; k < 2; k++) {
    let prev;
    for (let i = 0; i <= 26; i++) {
      let theta = (i - 13) * 0.054;
      let a = v(3.25 * Math.sin(theta), -0.91 - k * 0.046, 4.083 + 3.25 * Math.cos(theta) + 0.125 * k);
      if (prev) {
        rod(prev, a, k ? 0.055 : 0.134, k ? bronze : ivory, 7);
        if (!k) quad(v(prev.x, -0.86, 6.26), v(a.x, -0.86, 6.26), a, prev, cream);
      }
      prev = a;
    }
  }
  for (let s of pair) B(s * 17.15 - 0.056, 0.01, 6.2, s * 17.15 + 0.056, 1.25, 20.36, cream);
  for (let k = 0; k < 3; k++)
    sashRow(-17.15, 17.15, 1.18, 6.25 + k * 4.67, 10.92 + k * 4.67, 11, indiana, cream, false, 0.56, 3, 5, iron);
  for (let j = 0; j <= 11; j++) {
    const x = (j - 5.5) * p;
    crown(x, 0.029, 6.3, 0.655, 20.34, cream, true);
    for (let k = 0; k < 10; k++) {
      const a = k * Math.PI * 0.2;
      rod(
        v(x + Math.cos(a) * 0.63, 0.03 + Math.sin(a) * 0.63, 19.26),
        v(x + Math.cos(a) * 0.804, 0.03 + Math.sin(a) * 0.804, 19.91),
        0.086,
        ivory,
        6,
        0.121,
      );
    }
    if (j < 11) {
      let q = x + p / 2;
      for (const z of [10.63, 15.31]) {
        rod(v(q, 1.12, z), v(q, 0.978, z), 0.291, sand, 14);
        mould(q, 0.966, z, 0.253, 0.064, 0.043, true, 17, [cream]);
      }
    }
    B(x - 0.167, -0.54, 6.28, x + 0.167, -0.3, 6.34, lamp);
    if (j % 2 === 0) emitter(v(x, -0.69, 6.55), 6.2, 1.24, 0xffe5c5);
  }
  B(-17.32, -0.48, 20.34, 17.32, 1.29, 21.67, indiana);
  text('CANADA LIFE', 0, -0.502, 21.01, 10.76, 0.487, bronze);
  lintel(-17.54, 17.54, 21.67, ivory, 0.98, 0, true);
  for (let j = 0; j < 11; j++) {
    const x = (j - 5) * p;
    for (let k = 0; k < 6; k++) {
      let t = 21.75 + k * 4.22;
      sash(
        x - p * 0.5,
        x + p * 0.5,
        0.226,
        t,
        t + 4.22,
        x,
        0.807,
        t + 0.754,
        t + 3.556,
        indiana,
        cream,
        false,
        3,
        5,
        iron,
      );
    }
    for (const s of pair) B(x + s * 1.21 - 0.095, 0.042, 22.24, x + s * 1.21 + 0.095, 0.29, 46.96, cream);
  }
  lintel(-17.37, 17.37, 47.14, ivory, 0.79, 0, true);
  for (let k = 0; k < 2; k++)
    sashRow(-17.15, 17.15, 0.18, 47.19 + k * 4.082, 51.272 + k * 4.082, 11, indiana, cream, false, 0.5, 3, 4, iron);
  lintel(-17.51, 17.51, 55.35, ivory, 0.84, 0, true);
}
function beacon() {
  const x = 921.44,
    y = -1336.24;
  const deck = (r, z, h, m) => B(x - r, y - r, z, x + r, y + r, h, m);
  deck(9.28, 57.15, 58.38, indiana);
  deck(8.46, 58.38, 59.11, cream);
  sides(x - 7.47, y - 7.47, x + 7.47, y + 7.47, (w, d) => {
    panel(0, w, 0, 59.11, 60.14, indiana);
    sashRow(1.49, w - 1.49, 0, 60.14, 65.58, 3, indiana, cream, false, 0.514, 3, 5, iron);
    for (let s of pair) {
      const a = s < 0 ? 0 : w - 1.49;
      panel(a, a + 1.49, 0, 60.14, 65.58, indiana);
    }
    for (let a of [5.32, 9.36])
      for (let i = 0; i < 5; i++) B(a - 0.51 + i * 0.21, -0.094, 60.59, a - 0.453 + i * 0.21, 0.046, 65.2, sand);
    lintel(-0.25, w + 0.25, 65.56, cream, 0.52);
    panel(0, w, 0, 65.63, 69.58, indiana);
    if (d !== 1) {
      B(0.94, -0.19, 65.96, w - 0.94, 0.015, 68.98, lead);
      B(w - 6, -0.25, 65.94, w - 0.94, -0.17, 69.07, new M(0xcd1731, 1.12));
      text('CANADA', 4.89, -0.218, 67.4, 7.47, 1.44, lumen);
      text('LIFE', w - 3.61, -0.274, 67.45, 4.31, 1.835, lumen, 0.18);
    }
  });
  deck(7.51, 69.48, 69.83, cream);
  sides(x - 6.41, y - 6.41, x + 6.41, y + 6.41, (w) => {
    sashRow(0.86, w - 0.86, 0, 69.83, 76.63, 3, indiana, cream, false, 0.531, 3, 6, iron);
    for (let j = 0; j < 3; j++) {
      const q = 0.86 + ((j + 0.5) * (w - 1.72)) / 3;
      mould(q, 0, 75.51, 0.79, 0.156, 0.146, false, 15, [cream, sand]);
      panel(q - 0.865, q + 0.865, -0.041, 75.47, 75.77, iron);
    }
    for (let x of [0, w - 0.86]) panel(x, x + 0.86, 0, 69.83, 76.63, indiana);
    for (let j = 0; j <= 3; j++) B(0.51 + j * 3.7, -0.269, 69.84, 1.12 + j * 3.7, 0.084, 76.43, cream);
    lintel(-0.21, w + 0.21, 76.68, ivory, 0.66, 0, true);
  });
  for (let j = 0; j < 7; j++) deck(6.31 - 0.454 * j, 76.78 + j * 0.875, 77.655 + j * 0.875, j % 2 ? cream : sand);
  deck(3.47, 82.9, 84.49, lead);
  sides(x - 3.5, y - 3.5, x + 3.5, y + 3.5, (w) => rail(0, w, 0, 83.4, 1.26, iron));
  for (let i = 0; i < 11; i++) {
    const z = 84.48 + i * 0.972,
      r = 1.43 - i * 0.079;
    for (let s of pair)
      for (let t of pair) {
        const p = v(x + s * r, y + t * r, z),
          q = v(x + s * (r - 0.079), y + t * (r - 0.079), z + 0.972);
        rod(p, q, 0.064, zinc, 6);
        rod(p, v(x - s * (r - 0.079), q.y, q.z), 0.044, lead, 5);
        rod(p, v(p.x, y - t * (r - 0.079), q.z), 0.046, ice, 5);
      }
    rodZ(x, y, z, z + 0.89, r * 0.63, i % 3 ? new M(0xe63525, 1.91) : lumen, 10);
  }
  rodZ(x, y, 95.17, 97.32, 0.699, new M(0x44a67e, 1.92), 14);
  rodZ(x, y, 97.32, 97.86, 0.712, ice, 14, 0.083);
}
export function canada() {
  group('Canada Life • 330 University • entrance and giant order');
  elevation(935, -1336.35, 1, colonnade);
  group('Canada Life • south and north returns');
  for (const [a, b, h] of [
    [-1382.6, -1363.6, 38.18],
    [-1308.6, -1289.4, 35.12],
  ]) {
    sides(901, a, 932, b, (w, d) => range(w, 0.115, h - 1.61, d % 2 ? 5 : 7, 8, true));
    B(901, a, h - 1.59, 932, b, h, indiana);
    coping(901, a, 932, b, h, cream);
    vent(910, a + 7, h, 9, 3, 1.83);
    flag(927, a + 8, h + 5.31);
  }
  for (const [a, b] of [
    [-1363.6, -1353.5],
    [-1319.2, -1308.6],
  ]) {
    sides(915, a, 932, b, (w) => range(w, 0.117, 46.62, 3, 10, true), [0, 2]);
    coping(915, a, 932, b, 46.62);
  }
  group('Canada Life • centre stack and weather beacon');
  sides(915, -1353.5, 935, -1319.2, (w, d) => range(w, 0.119, 55.35, d === 3 ? 9 : 5, 12, true), [1]);
  sides(902, -1346.6, 915, -1327.3, (w, d) => range(w, 0.12, 55.35, d === 3 ? 5 : 3, 12, true), [1]);
  B(902, -1346.6, 55.31, 915, -1327.3, 57, indiana);
  B(915, -1353.5, 55.31, 935, -1319.2, 57.35, indiana);
  coping(915, -1353.5, 935, -1319.2, 57.35, cream);
  vent(905, -1339, 57, 6, 3.8, 1.71);
  beacon();
  // Enclosed link over Simcoe, keeping the ground passage clear.
  group('Canada Life • Simcoe bridge and east stair');
  sides(862, -1345, 876, -1328, (w) => range(w, 0.116, 39.45, 4, 9, true));
  coping(862, -1345, 876, -1328, 39.45);
  B(858, -1340, 0.09, 862, -1333, 31.25, cream);
  B(876, -1338, 6.38, 902, -1334, 7, granite);
  for (const [x, y, d] of [
    [876, -1338, 0],
    [902, -1334, 2],
  ])
    elevation(x, y, d, () => sashRow(0, 26, 0, 7, 10.32, 8, cream));
  B(876, -1338, 10.32, 902, -1334, 10.57, lead);
}
