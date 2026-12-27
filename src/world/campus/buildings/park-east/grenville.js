// The roof at 53.10 m was the outline of almost the whole hospital,
// including two planted terraces, the atrium and the red glass room.
// Use the individual massing bands rather than raising the plinth to 53 m.
import {
  B,
  brass,
  M,
  group,
  faces,
  rectangle,
  plate,
  shift,
  segment,
  shop,
  reveal,
  flat,
  rod,
  letters,
  light,
  ash,
  metal,
  bronze,
  aluminium,
  pale,
  slate,
  quad,
  v,
} from './common.js';
import { band } from './heritage.js';
import { hedge } from '../design.js';
const warm = new M(0xae9f93, 0.0216),
  shell = new M(0xb6b8b3, 0.0214),
  glass = new M(0x78a6a4, -6),
  burgundy = new M(0x931c42, -6),
  crimson = new M(0x97253d, 0.43),
  granite = new M(0x826f65, 0.0216);
const greenRoof = new M(0x626e43, 0.0217),
  paving = new M(0xc2b6a6, 0.0214);
function curtain(f, a, b, z, h, red = false) {
  const n = Math.max(1, Math.round((b - a) / (red ? 2.11 : 1.567)));
  reveal(f, a, b, z, h, {
    glass: red ? burgundy : glass,
    frame: red ? crimson : metal,
    divisions: n,
    plane: -0.125,
    depth: red ? 2.436 : 1.982,
    transom: 0.68,
    blind: false,
    tint: red ? 0x861536 : 0x597378,
  });
  for (let i = 0; i <= n; i++) {
    const x = a + ((b - a) * i) / n;
    f.ledge(x - 0.024, x + 0.024, z, h, -0.178, 0.054, red ? crimson : metal);
  }
}
function blockFace(f, z, h, n) {
  const w = f.width,
    end = w < 18,
    b = (h - z) / n;
  for (let i = 0; i < n; i++) {
    const y = z + i * b,
      top = y + b;
    const a = end ? w * 0.31 : Math.min(6.36, w * 0.15),
      u = end ? w * 0.733 : w - 2.08;
    const cladding = i === n - 1 ? shell : warm;
    f.panel(0, a, y, top, 0, cladding);
    f.panel(u, w, y, top, 0, cladding);
    if (i === n - 1 || (i === n - 2 && end)) {
      f.panel(a, u, y, top, 0, shell);
      if (u - a > 12) {
        f.ledge(a + 0.51, u - 0.51, y + 0.672, top - 0.792, -0.15, 0.06, slate);
        for (let k = y + 0.79; k < top - 0.838; k += 0.237)
          f.ledge(a + 0.48, u - 0.48, k, k + 0.067, 0.024, 0.139, metal);
      }
    } else {
      const bandHeight = (i === 0 ? 0.19 : i % 3 === 0 ? 0.37 : 0.24) * b;
      f.ledge(a, u, y, y + bandHeight, -0.24, 0, i % 3 === 0 ? warm : new M(0x75918f, 0.34));
      curtain(f, a, u, y + bandHeight, top);
      for (let j = 0; j < Math.floor((u - a) / 6); j++) {
        const x = a + (j + 0.5) * 6;
        if ((j + i) % 4 === 0) f.panel(x - 0.956, x + 0.955, y + bandHeight + 0.13, top - 0.096, -0.936, bronze);
      }
    }
    f.ledge(0, w, top - 0.049, top + 0.011, -0.09, 0.04, ash);
  }
  for (const [x, t] of [
    [0, end ? w * 0.31 : Math.min(6.36, w * 0.15)],
    [end ? w * 0.733 : w - 2.08, w],
  ]) {
    for (let j = x + 1.196; j < t - 0.06; j += 1.196) f.panel(j - 0.01, j + 0.01, z, h, 0.019, granite);
  }
  flat(f, h, shell, 0.144);
}
function roofUnit(x, y, u, b, z, t) {
  B(x, y, z, u, b, t, ash);
  faces(rectangle(x, y, u, b), (f) => {
    for (let q = z + 0.35; q < t - 0.27; q += 0.29) band(f, q, 0.078, metal, 0.089);
    flat(f, t, light, 0.14);
  });
}
function glazedRoom() {
  // The ruby conference room cantilevers above a clear street level.
  const plan = rectangle(1219.927, -302.97, 1232.694, -290.277);
  faces(plan, (f, i) => {
    if (i === 1 || i === 2) return;
    const w = f.width;
    curtain(shift(f, -1.046), 0, w, 0.117, 4.455);
    band(f, 4.446, 0.545, granite, 0.162);
    for (let j = 0; j < 3; j++) {
      const a = 4.991 + j * 3.306;
      curtain(f, 0, w, a, a + 3.076, true);
      f.panel(0, w, a + 0.03, a + 3.029, -1.048, crimson);
      f.ledge(0, w, a + 3.063, a + 3.317, -0.42, 0.074, crimson);
      f.ledge(0, w, a + 2.009, a + 2.105, -0.168, 0.125, crimson);
    }
    flat(f, 15.007, metal, 0.121);
  });
  plate(plan, 4.548, granite, true);
  plate(plan, 15.021, slate);
  const low = segment([1232.7, -302.97], [1219.927, -302.97]);
  low.ledge(0.31, 12.49, 0.139, 3.21, -1.407, 0.149, granite);
  letters(low, 'WOMENS', 6.426, 1.16, 11.46, 1.655, 0.208, shell);
}
export function hospital() {
  group('Women’s College Hospital / Grosvenor wing, atrium and Grenville pavilion');
  // Taller east range, northern returns and the atrium roof.
  const east = rectangle(1261.08, -304.33, 1297.36, -227.53);
  faces(east, (f, i) => {
    if (i === 0) {
      const u = shift(f, 0, 0, 49.36);
      blockFace(u, 13.046, 51.756, 9);
      return;
    }
    blockFace(f, 0.165, 51.756, 12);
  });
  plate(east, 51.756, shell);
  const north = rectangle(1221.05, -254.861, 1261.14, -227.302);
  faces(north, (f, i) => {
    if (i === 2) return;
    if (i === 1) {
      const m = f.width * 0.542;
      shop(shift(f, -0.485), 0.163, 4.309, [m], metal, 1.527);
      f.ledge(m - 4.667, m + 4.667, 3.554, 3.854, -0.621, 2.461, metal);
      letters(f, 'WOMENS COLLEGE HOSPITAL', m, 3.606, 6.879, 0.201, 2.488, pale);
      blockFace(f, 4.311, 45.306, 10);
    } else blockFace(f, i === 3 ? 16.12 : 0.13, 45.306, i === 3 ? 7 : 11);
  });
  plate(north, 45.305, shell);
  B(1228.62, -248.263, 45.311, 1255.18, -234.377, 45.443, greenRoof);
  B(1261.1, -251.71, 51.742, 1292.66, -228, 53.107, shell);
  roofUnit(1264.59, -299.836, 1276.45, -288.069, 51.741, 55.191);
  roofUnit(1259.315, -269.08, 1263.414, -257.895, 16.5, 58.21);
  const court = rectangle(1224.138, -275.93, 1261.12, -254.81);
  faces(court, (f, i) => {
    if (i !== 0) return;
    shop(f, 0.158, 4.472, [5.133, 12.5], metal, 1.31);
    for (let j = 0; j < 3; j++) curtain(f, 0, f.width, 4.473 + 4.002 * j, 8.475 + 4.002 * j);
  });
  plate(court, 16.487, shell);
  for (let i = 0; i < 6; i++) {
    const x = 1227.45 + i * 4.64;
    B(x, -269.226, 16.46, x + 2.272, -258.024, 16.868, light);
    B(x + 0.263, -268.88, 16.854, x + 2.073, -258.293, 16.968, metal);
  }
  const lower = rectangle(1222.72, -299.91, 1261.19, -275.889);
  faces(lower, (f, i) => {
    if (i === 3) {
      const front = shift(f, 0, 0, 28.441);
      shop(front, 0.16, 4.28, [11.43, 14.73], bronze, 1.43);
      for (const y of [4.29, 8.64]) curtain(front, 0, front.width, y, y + 4.351);
      front.ledge(5.511, 23.62, 3.763, 4.207, -0.489, 3.932, metal);
      letters(front, 'WOMENS COLLEGE HOSPITAL', 14.61, 3.847, 10.657, 0.245, 3.96, light);
    } else if (i === 0) {
      f.panel(0, f.width, 0.142, 13.01, 0, warm);
      for (let j = 0.38; j < f.width; j += 1.51) f.panel(j - 0.013, j + 0.012, 0.21, 13.01, 0.021, granite);
    }
  });
  plate(lower, 13.004, slate);
  B(1233.38, -298.23, 13.009, 1259.771, -277.546, 13.151, greenRoof);
  const lobby = rectangle(1210.8, -271.91, 1224.24, -255.53);
  faces(lobby, (f, i) => {
    if (i === 2) return;
    const n = f.width;
    if (i === 0) {
      shop(f, 0.123, 4.32, [6.3, 9.37], metal);
      f.ledge(0.02, n - 0.05, 3.682, 3.984, -0.246, 4.362, metal);
      letters(f, '76 GRENVILLE', 7.343, 3.722, 4.713, 0.204, 4.397, pale);
    } else curtain(f, 0, n, 0.167, 4.303);
    curtain(f, 0, n, 4.311, 8.813);
    f.ledge(0, n, 8.813, 9.394, -0.28, 0.23, shell);
    flat(f, 9.394, aluminium);
  });
  plate(lobby, 9.363, slate);
  B(1221.025, -281.872, 0.17, 1226.63, -275.913, 19.42, warm);
  glazedRoom();
}
// Six wide bays on Grenville. The archive's original photo shows the
// lobby behind the column line and sloping lights over the service grilles.
function archivesBase(f, n, concrete, front) {
  const b = f.width / n,
    g = shift(f, -2.148),
    deep = new M(0x595754, 0.0214);
  const sash = (a, u) =>
    reveal(g, a, u, 0.153, 4.536, {
      frame: bronze,
      divisions: 4,
      transom: 0.646,
      plane: -0.186,
      depth: 2.742,
      blind: false,
    });
  const facet = (a, u, z, t, d, e, m) => quad(f.at(u, z, d), f.at(a, z, d), f.at(a, t, e), f.at(u, t, e), m);
  for (let i = 0; i < n; i++) {
    const a = i * b,
      u = a + b,
      m = (a + u) * 0.5;
    const entry = front && (i === 3 || i === 4);
    if (entry) {
      sash(a, u);
      if (i === 3) {
        f.ledge(a + 0.076, m + 0.194, 0.129, 4.54, -2.419, -1.926, concrete);
        f.ledge(a + 0.124, m + 0.164, 1.73, 2.817, -1.953, -1.89, deep);
        letters(f, '77 GRENVILLE STREET', a + 1.648, 2.096, 2.793, 0.242, -1.855, light);
      }
      const q = i === 3 ? u - 1.536 : m;
      for (const side of [-1, 1]) {
        const x = q + 0.626 * side;
        f.ledge(x - 0.052, x + 0.052, 0.154, 2.879, -2.35, -2.197, metal);
        f.ledge(x - 0.038, x + 0.038, 1.079, 1.597, -2.217, -2.048, brass);
      }
      f.ledge(q - 1.271, q + 1.272, 2.853, 2.982, -2.39, -2.173, metal);
      f.ledge(q - 1.318, q + 1.318, 0.155, 0.236, -2.446, 0.202, ash);
      continue;
    }
    f.ledge(a, u, 0.109, 0.576, -2.272, -0.482, concrete);
    for (let k = 0; k < 2; k++) {
      const l = a + k * b * 0.5,
        r = l + 0.5 * b;
      f.ledge(l, r, 0.571, 3.195, -2.21, -0.672, deep);
      f.ledge(l, l + 0.21, 0.431, 3.31, -2.41, -0.399, concrete);
      for (let j = 0; j < 14; j++)
        f.ledge(l + 0.19, r - 0.083, 0.688 + 0.169 * j, 0.744 + 0.169 * j, -0.724, -0.601, metal);
      facet(l, r, 3.18, 4.58, -0.46, -1.838, concrete);
      facet(l + 0.368, r - 0.309, 3.375, 4.384, -0.603, -1.594, metal);
      facet(l + 0.457, r - 0.405, 3.45, 4.3, -0.66, -1.49, new M(0x597073, 0.51));
    }
    f.ledge(a, u, 3.093, 3.241, -0.81, -0.436, concrete);
    for (const l of [a + 0.13, m, u - 0.13]) {
      const t = l + 0.18;
      facet(l, t, 3.21, 4.607, -0.381, -1.742, concrete);
      for (const x of [l, t])
        quad(f.at(x, 3.17, -0.4), f.at(x, 4.607, -1.742), f.at(x, 4.607, -1.953), f.at(x, 3.17, -0.58), concrete);
    }
  }
  f.ledge(0, f.width, 4.529, 4.886, -2.551, 0.091, concrete);
  for (let i = 0; i < n; i++) {
    reveal(f, b * i + 0.155, b * (i + 1) - 0.156, 4.886, 6.896, {
      divisions: 5,
      frame: bronze,
      plane: -0.291,
      depth: 1.64,
      transom: 0,
    });
  }
}
export function archives() {
  group('77 Grenville / former Archives of Ontario concrete colonnade');
  const plan = [
    [1246.105, -325.47],
    [1282.79, -325.19],
    [1282.99, -352.79],
    [1246.23, -353.07],
  ];
  const concrete = new M(0xcac4b9, 0.0216),
    rib = new M(0xa69f91, 0.0216),
    spandrel = new M(0x625e5c, 0.0214),
    blue = new M(0x58869b, -6);
  faces(plan, (f, i) => {
    const w = f.width,
      n = i % 2 ? 5 : 6,
      b = w / n,
      side = i % 2 === 1;
    archivesBase(f, n, concrete, i === 0);
    const rows = 12,
      step = (41.673 - 6.891) / rows;
    for (let k = 0; k < rows; k++) {
      const a = 6.891 + step * k;
      for (let j = 0; j < n; j++) {
        const l = j * b,
          r = l + b;
        if (side && (j === 0 || j === n - 1)) {
          f.ledge(l, r, a, a + step, -0.478, 0.031, rib);
          for (const p of [l + b * 0.333, l + b * 0.667]) f.panel(p - 0.012, p + 0.012, a, a + step, 0.039, ash);
          f.panel(l, r, a, a + 0.028, 0.045, metal);
          continue;
        }
        const h = k === 0 ? 1.253 : 1.304;
        f.ledge(l, r, a, a + h, -0.591, -0.014, k === 0 ? rib : spandrel);
        f.ledge(l, r, a + h - 0.052, a + h + 0.038, -0.207, 0.044, ash);
        reveal(f, l + 0.169, r - 0.169, a + h, a + step, {
          frame: bronze,
          glass: blue,
          divisions: 5,
          depth: 1.531,
          plane: -0.233,
          transom: 0,
          tint: 0x4b667b,
        });
      }
    }
    for (let j = 0; j <= n; j++) {
      const u = j * b;
      f.ledge(u - 0.222, u + 0.222, 0.084, 41.682, -0.399, 0.264, concrete);
      for (const dx of [-0.143, -0.061, 0.061, 0.143])
        f.ledge(u + dx - 0.013, u + dx + 0.013, 0.093, 41.68, 0.237, 0.286, rib);
      for (let k = 0; k < rows; k++)
        f.ledge(u - 0.219, u + 0.219, 6.927 + k * step, 6.953 + k * step, 0.251, 0.276, ash);
    }
    f.ledge(0, w, 41.668, 43.308, -0.518, 0.245, concrete);
    for (let j = 1; j < n * 4; j++) f.panel((j * b) / 4 - 0.011, (j * b) / 4 + 0.011, 41.694, 43.214, 0.253, rib);
    flat(f, 43.309, concrete, 0.298);
  });
  plate(plan, 43.333, slate);
  roofUnit(1252.19, -345.74, 1276.8, -330.94, 43.315, 47.534);
  B(1262.018, -336.97, 47.497, 1267.049, -333.595, 48.325, ash);
}
export function forecourt() {
  group('Grenville Street / hospital courtyard and Surrey approach');
  const street = new M(0x666567, 0.0222),
    grass = new M(0x677544, 0.0217),
    chalk = new M(0xe4e0d7, 0.0214);
  B(1151.25, -322, 0.009, 1299.69, -219.97, 0.083, grass);
  B(1152.274, -319.9, 0.082, 1161.56, -276.39, 0.127, street);
  B(1151.39, -320.52, 0.059, 1299.64, -310.515, 0.126, street);
  B(1226.7, -326.22, 0.07, 1298, -320.522, 0.156, paving);
  B(1151.39, -310.512, 0.087, 1299.661, -305.276, 0.166, paving);
  B(1161.581, -305.307, 0.075, 1221.081, -254.859, 0.117, paving);
  B(1210.71, -255.561, 0.101, 1221.13, -228.37, 0.146, paving);
  B(1221.062, -304.13, 0.138, 1261.16, -297.1, 0.163, ash);
  B(1150.42, -226.145, 0.087, 1297.364, -222.443, 0.152, paving);
  B(1161.566, -255.071, 0.087, 1165.223, -220.63, 0.161, paving);
  B(1170.264, -244.441, 0.073, 1211.946, -238.834, 0.166, paving);
  B(1193.68, -305.296, 0.118, 1206.31, -255.08, 0.149, street);
  B(1179.43, -282.224, 0.121, 1210.896, -278.532, 0.166, ash);
  for (const y of [-298.7, -286.64, -274.583, -262.517]) {
    B(1162.55, y, 0.131, 1187.35, y + 8.851, 0.205, grass);
    B(1187.39, y, 0.17, 1187.62, y + 8.86, 0.303, light);
    for (let j = 0; j < 3; j++) {
      const x = 1163.27 + j * 7.771;
      B(x, y + 0.364, 0.18, x + 6.724, y + 1.109, 0.699, ash);
      hedge(v(x + 0.136, y + 0.729, 0.69), v(x + 6.546, y + 0.729, 0.69), 0.63, 0.67, 0x647538, 17);
    }
  }
  for (const x of [1206.76, 1210.81, 1216.77, 1230.21, 1233.72, 1254.83, 1258.36]) {
    rod(v(x, -305.32, 0.155), v(x, -305.32, 1.125), 0.092, metal, 9);
    rod(v(x, -305.32, 1.012), v(x, -305.32, 1.084), 0.095, chalk, 9);
  }
  for (let j = 0; j < 8; j++) B(1195.71, -318.953 + j * 0.91, 0.128, 1199.037, -318.56 + j * 0.91, 0.137, chalk);
  for (const x of [1174.68, 1188.86, 1202.65, 1216.37, 1252.12, 1264.31])
    B(x, -315.56, 0.129, x + 3.78, -315.496, 0.137, chalk);
}
