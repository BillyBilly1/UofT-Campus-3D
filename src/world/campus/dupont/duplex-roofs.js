// Dupont, looking north at 360–370. Signet Group, photo 245 and 284,
// 17 Oct 2025. Tall gabled dormers, a strip of pitched shingle and flat
// tar behind. The six colours and split between skylights, brick stacks
// and the individual sheets of roofing are read in those two views.
import {
  B,
  M,
  v,
  quad,
  panel,
  tri,
  rod,
  cream,
  ink,
  stone,
  lead,
  zinc,
  iron,
  brass,
  oak,
  plate,
} from '../buildings/axis-north/fabric.js';
import {
  shingles,
  timber,
  band,
  sill,
  concrete,
  moss,
  russet,
  redbrick,
  gable,
  soil,
} from '../spadina-north/parts.js';
import { framedLight } from './north-infill.js';
import { block } from '../../../engine/geometry/context.js';
import { shrub, species } from '../spadina-north/gardens-detail.js';
import { tar } from './details.js';
const brown = new M(0x76584b, 0.285),
  navy = new M(0x324454, 0.29),
  steel = new M(0x625e5c, 0.29),
  terra = new M(0x885b4e, 0.29),
  cinder = new M(0x474044, 0.267),
  slate = new M(0x73777a, 0.29);
const depth = 1.168;
// Each dormer occupies a real cut in the shingle pitch. Keep the
// cheek and the underside, which are visible in both raking views.
export function mansard(l, r, z, h, c, w, m, trim, rake, top, cols = 2, depth = 1.168) {
  const a = c - w / 2,
    b = c + w / 2,
    lo = z + 0.216,
    t = h - 0.746;
  const d = (p) => (depth * (p - z)) / (h - z);
  function span(x, u, s, e) {
    quad(v(x, d(s), s), v(u, d(s), s), v(u, d(e), e), v(x, d(e), e), m);
    const pitch = (h - z) / Math.ceil((h - z) / 0.232);
    for (let j = z + pitch; j < e - 0.016; j += pitch) {
      if (j < s) continue;
      quad(
        v(x, d(j) - 0.008, j),
        v(u, d(j) - 0.008, j),
        v(u, d(j + 0.013) - 0.008, j + 0.013),
        v(x, d(j + 0.013) - 0.008, j + 0.013),
        m === navy ? ink : cinder,
      );
    }
  }
  span(l, a, z, h);
  span(b, r, z, h);
  span(a, b, t, h);
  // Ridge flashing laps the flat roof along the full run. The return
  // at 394 is slightly skewed relative to the surveyed front wall.
  B(l - 0.018, depth - 0.054, h - 0.097, r + 0.018, depth + 0.112, h + 0.046, lead);
  // Cap each rake with a folded overhang. The outer walls are not
  // quite orthogonal to the measured frontage.
  for (const [u, sign] of [
    [l, -1],
    [r, 1],
  ]) {
    const ui = u + sign * 0.08;
    const A = v(u, -0.017, z),
      D = v(u, depth + 0.012, h + 0.047),
      C = v(ui, depth + 0.012, h + 0.047),
      B = v(ui, -0.017, z);
    const E = v(ui, -0.017, z - 0.112),
      F = v(ui, depth + 0.012, h - 0.113);
    if (sign > 0) {
      quad(A, B, C, D, m);
      quad(E, F, C, B, lead);
      quad(A, v(u, -0.017, z - 0.112), E, B, lead);
    } else {
      quad(A, D, C, B, m);
      quad(E, B, C, F, lead);
      quad(A, B, E, v(u, -0.017, z - 0.112), lead);
    }
  }

  const q = 0.113;
  panel(a, a + q, 0, z, t, trim);
  panel(b - q, b, 0, z, t, trim);
  panel(a + q, b - q, 0, z, lo, trim);
  panel(a + q, b - q, 0, t - 0.093, t, trim);
  for (const u of [a, b]) {
    const west = u === a,
      vr = v(u, 0, z),
      inner = v(u, d(t) + 0.012, t),
      outside = v(u, 0, t);
    if (west) tri(vr, outside, inner, m);
    else tri(vr, inner, outside, m);
    rod(vr, inner, 0.032, lead, 5);
    B(u - 0.052, -0.052, z, u + 0.053, 0.071, t + 0.011, rake);
  }
  framedLight(a + q, b - q, lo, t - 0.093, cols, m === navy ? 0.476 : 0, 1.698, trim, stone);
  B(a - 0.075, -0.14, lo - 0.093, b + 0.074, 0.034, lo + 0.024, sill);
  gable(c, -0.023, t, w + 0.141, 0.536, depth + 0.082, top, m, rake, false);
  B(l, -0.193, z - 0.119, r, 0.047, z + 0.033, rake);
  B(l, -0.246, z - 0.111, r, -0.123, z - 0.037, lead);
  for (const u of [l + 0.268, r - 0.197]) B(u - 0.027, -0.252, z - 0.156, u + 0.026, 0.03, z - 0.084, zinc);
}
export function pairedMansard(id, w, z, h) {
  if (id === 357856) {
    mansard(0, 4.912, z, h, 2.093, 2.038, terra, timber, timber, terra);
    mansard(4.912, w, z, h, 7.425, 2.137, terra, moss, timber, terra);
  } else if (id === 357814) {
    mansard(0, 3.971, z, h, 1.797, 1.426, navy, cream, timber, redbrick);
    mansard(3.971, w, z, h, 5.873, 1.812, steel, timber, cream, russet);
  } else {
    mansard(0, 3.569, z, h, 1.583, 1.798, brown, cream, cream, cream);
    mansard(3.569, w, z, h, 5.584, 1.847, brown, cream, cream, cream);
  }
  B(w / 2 - 0.026, -0.132, 0.166, w / 2 + 0.033, 0.039, z - 0.107, lead);
}
export function rakeEnd(w, z, h, west, m) {
  const x = west ? w - depth : depth;
  panel(0, w, 0, 0.074, z, m);
  panel(west ? 0 : x, west ? x : w, 0, z, h, m);
  const a = v(west ? x : 0, 0, z),
    b = v(west ? w : x, 0, z),
    c = v(x, 0, h);
  tri(a, b, c, m);
  rod(west ? b : a, c, 0.043, lead, 5);
}
export function capPair(id, face, r, h) {
  const ring = r.map((pt) => pt.slice());
  for (const p of [face, face + 1]) {
    const pt = r[p],
      next = r[p === face ? face - 1 : face + 2];
    const k = depth / Math.hypot(next[0] - pt[0], next[1] - pt[1]);
    ring[p] = [pt[0] + k * (next[0] - pt[0]), pt[1] + k * (next[1] - pt[1])];
  }
  // The front two points are pulled back to the ridge above each
  // cheek, leaving the pitch open below. Maintain the measured returns.
  plate(ring, h, cinder);
  const patches =
    id === 357856
      ? [
          [-124.951, 1571.047, -120.455, 1579.273, terra],
          [-120.464, 1571.026, -115.916, 1573.705, navy],
          [-117.431, 1573.702, -115.951, 1578.71, navy],
        ]
      : id === 357814
        ? [
            [-133.944, 1569.652, -130.16, 1578.253, slate],
            [-130.155, 1569.682, -126.629, 1579.221, steel],
          ]
        : [[-139.526, 1569.267, -136.152, 1572.359, brown]];
  for (const [x, y, u, v, m] of patches) B(x, y, h - 0.063, u, v, h + 0.012, m);
  const sky =
    id === 357856
      ? [
          [-123.627, 1571.774],
          [-123.454, 1575.873],
        ]
      : id === 357814
        ? [[-132.739, 1572.42]]
        : [
            [-143.557, 1578.793],
            [-139.814, 1579.115],
          ];
  for (const [x, y] of sky) {
    B(x, y, h - 0.052, x + 0.981, y + 1.071, h + 0.139, zinc);
    B(x + 0.094, y + 0.074, h + 0.125, x + 0.894, y + 1.011, h + 0.195, cream);
  }
}
export function porch(w, d, z, t, c, trim, m) {
  const y = -d;
  const a = w / 2 - 1.578,
    b = w / 2 + 1.578;
  // The stair leaves and their individual risers meet at the centre.
  for (const [l, r] of [
    [0.045, a],
    [b, w - 0.044],
  ]) {
    B(l, y, 0.119, r, 0.057, z - 0.051, band);
    B(l - 0.009, y - 0.067, z - 0.073, r + 0.017, 0.082, z, trim);
    for (const p of [z + 0.149, z + 0.876]) B(l, y - 0.054, p, r, y + 0.033, p + 0.077, trim);
    const n = Math.ceil((r - l) / 0.127);
    for (let j = 0; j < n; j++) {
      const u = l + ((j + 0.5) * (r - l)) / n;
      B(u - 0.017, y - 0.028, z + 0.207, u + 0.017, y + 0.005, z + 0.876, trim);
    }
  }
  for (const u of [0.169, a, b, w - 0.169]) {
    B(u - 0.096, y - 0.084, z - 0.094, u + 0.093, y + 0.118, t + 0.028, trim);
    B(u - 0.143, y - 0.132, z - 0.016, u + 0.145, y + 0.157, z + 0.211, trim);
    B(u - 0.129, y - 0.131, t - 0.222, u + 0.132, y + 0.183, t - 0.113, trim);
  }
  B(-0.076, y - 0.231, t - 0.134, w + 0.078, 0.049, t + 0.023, trim);
  quad(
    v(-0.061, y - 0.23, t + 0.021),
    v(w + 0.064, y - 0.23, t + 0.021),
    v(w + 0.064, 0.038, c),
    v(-0.061, 0.038, c),
    m,
  );
  for (const x of [-0.061, w + 0.064]) {
    const a = v(x, y - 0.23, t + 0.021),
      b = v(x, 0.038, t + 0.021),
      r = v(x, 0.038, c);
    if (x < 0) tri(a, r, b, m);
    else tri(a, b, r, m);
  }
  for (let k = 1; k < 5; k++) {
    const p = k / 5,
      s = y - 0.23 + p * (0.268 - y),
      q = t + 0.025 + p * (c - t - 0.021);
    B(-0.071, s - 0.019, q - 0.022, w + 0.067, s + 0.029, q + 0.012, cinder);
  }
  B(-0.108, y - 0.283, t - 0.098, w + 0.114, y - 0.156, t - 0.023, zinc);
}
export function west370(w, h) {
  // The wall facing 374 is masonry, with an attic slit and three
  // narrow vertical openings beside the air conditioner.
  for (const [a, b, z, t] of [
    [0, 3.455, 1.166, 2.667],
    [3.455, 6.514, 0.883, 2.526],
    [6.514, w, 1.132, 2.749],
  ]) {
    const x = (a + b) / 2;
    panel(a, x - 0.332, 0, 0.078, 3.426, redbrick);
    panel(x + 0.332, b, 0, 0.078, 3.426, redbrick);
    panel(x - 0.332, x + 0.332, 0, 0.078, z, redbrick);
    panel(x - 0.332, x + 0.332, 0, t, 3.426, redbrick);
    framedLight(x - 0.332, x + 0.332, z, t, 1, 0.641, 1.479, cream, stone);
  }
  panel(0, w, 0, 3.426, 6.797, redbrick);
  panel(0, w * 0.507 - 0.274, 0, 6.791, h, redbrick);
  panel(w * 0.507 + 0.274, w, 0, 6.791, h, redbrick);
  panel(w * 0.507 - 0.274, w * 0.507 + 0.274, 0, 6.791, 7.572, redbrick);
  panel(w * 0.507 - 0.274, w * 0.507 + 0.274, 0, 8.389, h, redbrick);
  framedLight(w * 0.507 - 0.274, w * 0.507 + 0.274, 7.572, 8.389, 1, 0.551, 1.332, cream, stone);
  B(2.522, -0.368, 2.187, 3.587, 0.053, 2.882, cream);
  for (let j = 0; j < 9; j++) panel(2.603, 3.502, -0.373, 2.28 + 0.055 * j, 2.306 + 0.055 * j, lead);
  for (const x of [2.71, 3.311]) rod(v(x, -0.336, 2.178), v(x, 0.03, 1.891), 0.027, zinc, 5);
  const route = [
    [0.03, 3.36],
    [2.974, 3.36],
    [3.48, 3.772],
    [3.48, 5.532],
    [4.629, 5.538],
    [4.629, 2.541],
    [8.283, 2.541],
    [8.283, 0.151],
  ];
  for (let i = 1; i < route.length; i++) {
    const [x, z] = route[i - 1],
      [q, t] = route[i];
    rod(v(x, -0.066, z), v(q, -0.066, t), 0.021, iron, 5);
  }
  B(0, -0.077, h - 0.096, w, 0.164, h + 0.072, sill);
}
// Service drive north from Dupont to the paved area alongside the
// light industrial building. Tree centres are managed in extension.js.
export function backyards() {
  const fence = (x, y, u, t) => {
    block(x, y, u, t);
    B(x, y, 0.143, u, t, 1.819, timber);
    B(x - 0.017, y - 0.015, 1.788, u + 0.019, t + 0.017, 1.865, oak);
    if (u - x > t - y) {
      for (let q = x + 0.083; q < u - 0.049; q += 0.151)
        B(q - 0.048, y - 0.016, 0.194, q + 0.056, t + 0.019, 1.754, oak);
    } else
      for (let q = y + 0.087; q < t - 0.051; q += 0.157)
        B(x - 0.018, q - 0.052, 0.199, u + 0.016, q + 0.048, 1.761, oak);
  };
  // The 2025 orthophoto canopy row is south of the parking marks. The two
  // southern trees share the garden behind 360–370, up to the bollards.
  plate([[-144.881,1580.186],[-115.731,1580.186],[-115.731,1591.412],
    [-127.054,1591.412],[-127.054,1597.217],[-144.881,1597.217]],.143,soil);
  plate([[-127.054,1591.412],[-115.731,1591.412],[-115.731,1595.624],
    [-109.873,1595.624],[-109.873,1597.217],[-127.054,1597.217]],.15,tar);
  quad(v(-127.054,1591.412,.143),v(-115.731,1591.412,.143),
       v(-115.731,1591.412,.15),v(-127.054,1591.412,.15),tar);
  B(-144.911, 1597.217, 0.08, -109.674, 1624.601, 0.154, tar);
  B(-144.866, 1584.622, 0.124, -136.23, 1587.446, 0.164, concrete);
  B(-134.032, 1589.062, 0.112, -130.933, 1592.349, 0.156, band);
  B(-130.912, 1585.091, 0.125, -127.161, 1591.344, 0.164, concrete);
  fence(-144.897, 1587.512, -144.803, 1596.429);
  fence(-144.83, 1596.399, -131.03, 1596.491);
  fence(-135.198, 1580.944, -135.096, 1596.397);
  fence(-130.817, 1591.323, -127.174, 1591.412);
  fence(-127.126, 1585.247, -127.041, 1591.397);
  for (const [x, y, w, h] of [
    [-143.914, 1589.714, 1.142, 0.954],
    [-142.427, 1589.99, 1.829, 1.331],
    [-138.281, 1594.722, 1.495, 1.129],
    [-131.972, 1593.862, 1.979, 1.531],
    [-126.128, 1586.122, 1.382, 0.928],
  ]) {
    shrub(x, y, species.Spirea, w, h, 0.144);
  }
  for (const y of [
    1592.581, 1595.259, 1597.937, 1600.615, 1603.293, 1605.971, 1608.649, 1611.327, 1614.005,
  ]) {
    B(-128.684, y, 0.14, -123.548, y + 0.056, 0.173, cream);
    B(-129.027, y + 0.099, 0.146, -128.81, y + 2.561, 0.261, concrete);
  }
  for (const [x, y] of [
    [-114.496, 1586.14],
    [-121.973, 1593.183],
    [-119.41, 1605.517],
  ]) {
    B(x - 0.387, y - 0.268, 0.139, x + 0.397, y + 0.269, 0.173, iron);
    for (let j = 0; j < 8; j++)
      B(x - 0.332 + 0.094 * j, y - 0.221, 0.17, x - 0.297 + 0.094 * j, y + 0.211, 0.177, ink);
  }
  for (const x of [-126.811, -125.706, -124.604]) {
    B(x - 0.054, 1591.76, 0.143, x + 0.054, 1591.866, 1.003, iron);
    B(x - 0.061, 1591.751, 0.773, x + 0.061, 1591.872, 0.892, cream);
    block(x - 0.054, 1591.76, x + 0.054, 1591.866);
  }
}
