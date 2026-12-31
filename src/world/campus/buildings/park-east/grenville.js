import {
  B,
  brass,
  M,
  group,
  faces,
  rectangle,
  plate,
  shift,
  reveal,
  flat,
  rod,
  letters,
  light,
  ash,
  metal,
  bronze,
  slate,
  quad,
  v,
} from './common.js';
import { band } from './heritage.js';
export { hospital } from '../quad/park/womens.js';
const paving = new M(0xc2b6a6, 0.0214);
function roofUnit(x, y, u, b, z, t) {
  B(x, y, z, u, b, t, ash);
  faces(rectangle(x, y, u, b), (f) => {
    for (let q = z + 0.35; q < t - 0.27; q += 0.29) band(f, q, 0.078, metal, 0.089);
    flat(f, t, light, 0.14);
  });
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
  // The May survey in surrey-site.js owns the whole bend. The
  // road leaves it at the oblique east normal, not a box under the park.
  quad(v(1174.216,-320.495,.182),v(1184.81,-320.52,.126),
    v(1184.81,-310.515,.126),v(1174.244,-310.507,.182),street);
  B(1184.81, -320.52, 0.059, 1299.64, -310.515, 0.126, street);
  B(1226.7, -326.22, 0.07, 1298, -320.522, 0.156, paving);
  quad(v(1174.244,-310.507,.185),v(1184.81,-310.515,.166),
    v(1184.81,-305.276,.166),v(1174.24,-305.21,.185),paving);
  B(1184.81, -310.515, 0.087, 1299.64, -305.276, 0.166, paving);
  B(1161.581, -305.307, 0.075, 1221.081, -254.859, 0.117, paving);
  B(1210.71, -255.561, 0.101, 1221.13, -228.37, 0.146, paving);
  B(1221.062, -304.13, 0.138, 1261.16, -297.1, 0.163, ash);
  // The south walk follows the rounded Surrey corner and the Bay tie.
  B(1165.26, -226.145, 0.087, 1268.36, -222.443, 0.152, paving);

  B(1170.264, -244.441, 0.073, 1211.946, -238.834, 0.166, paving);
  B(1193.68, -305.296, 0.118, 1206.31, -255.08, 0.149, street);
  for (let j = 0; j < 8; j++) B(1195.71, -318.953 + j * 0.91, 0.128, 1199.037, -318.56 + j * 0.91, 0.137, chalk);
  for (const x of [1174.68, 1188.86, 1202.65, 1216.37, 1252.12, 1264.31])
    B(x, -315.56, 0.129, x + 3.78, -315.496, 0.137, chalk);
}
