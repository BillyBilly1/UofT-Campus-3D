// North parking court at 232 Dupont. Measured 2025 aerial: the separate
// triangular island, planted median and lower curb split the three short
// parking rows. The through lanes follow OSM 319050689 and 319050692.
// See north10/refs17.json. Rear of the site is an active railway verge.
import {
  B,
  M,
  v,
  quad,
  pipe,
  rod,
  line,
  place,
  Y,
  X,
  plate,
  iron,
  lead,
  zinc,
  cream,
  oak,
  ink,
  lamp,
  paint,
} from '../spadina-link/detail.js';
import { block } from '../../../engine/geometry/context.js';
import { soil, concrete, band, moss } from './parts.js';
import { shrub, border, species } from './gardens-detail.js';
import { vehicle } from './parking.js';
const pavement = new M(0x787775, 0.0214),
  linePaint = new M(0xe4c05f, 0.21),
  planted = new M(0x6a773f, 0.0217),
  joint = new M(0x555350, 0.28);
function stripe(x, y, u, t, m = linePaint, z = 0.17) {
  const a = v(x, y, z),
    b = v(u, t, z),
    q = b.sub(a).unit(),
    n = v(-q.y, q.x, 0).scale(0.046);
  quad(a.sub(n), b.sub(n), b.add(n), a.add(n), m);
}
function curb(x, y, u, t) {
  const a = v(x, y, 0.216),
    b = v(u, t, 0.216);
  rod(a, b, 0.096, concrete, 6);
}
function plantedIsland(r, shrubType) {
  plate(r, 0.217, soil);
  for (let i = 0; i < r.length; i++) curb(...r[i], ...r[(i + 1) % r.length]);
  const a = r[0],
    c = r[2];
  shrub((a[0] + c[0]) / 2, (a[1] + c[1]) / 2, shrubType, 0.982, 0.593, 0.221);
}
function post(x, y, t, arm) {
  B(x - 0.262, y - 0.259, 0.137, x + 0.264, y + 0.271, 0.619, concrete);
  block(x - 0.261, y - 0.26, x + 0.264, y + 0.263);
  pipe(x, y, 0.571, t, 0.064, iron, 7);
  pipe(x, y, t - 0.178, t + 0.042, 0.098, lead, 7);
  for (const dir of arm) {
    rod(v(x, y, t - 0.122), v(x + 0.891 * dir, y, t - 0.108), 0.035, zinc, 5);
    B(x + dir * 1.052 - 0.323, y - 0.209, t - 0.208, x + dir * 1.052 + 0.327, y + 0.207, t - 0.003, iron);
    B(x + dir * 1.052 - 0.297, y - 0.164, t - 0.239, x + dir * 1.052 + 0.299, y + 0.167, t - 0.201, lamp);
  }
}
function wheelStop(x, y) {
  B(x - 0.778, y - 0.092, 0.141, x + 0.778, y + 0.092, 0.266, concrete);
  B(x - 0.714, y - 0.079, 0.256, x + 0.711, y + 0.081, 0.288, band);
  for (const u of [x - 0.547, x + 0.536]) B(u - 0.076, y - 0.084, 0.26, u + 0.081, y + 0.081, 0.291, cream);
}
function row(a, b, n, y, u) {
  const pitch = (b - a) / n;
  for (let j = 0; j <= n; j++) stripe(a + pitch * j, y, a + pitch * j, u);
  for (let j = 0; j < n; j++) wheelStop(a + pitch * (j + 0.5), u + (y > u ? 0.449 : -0.449));
}
export function huronApron() {
  // Public frontage and local service lane. End at the Huron walk.
  // No loading-bay access through the rail fence.
  for (const [l, b] of [
    [264.231, 292.684],
    [292.684, 316.001],
  ])
    for (const [y, t] of [
      [1585.662, 1607.459],
      [1607.459, 1622.539],
    ])
      B(l, y, 0.101, b, t, 0.158, pavement);
  B(264.247, 1585.534, 0.115, 316.011, 1585.726, 0.164, band);
  B(269.872, 1585.503, 0.124, 275.141, 1586.211, 0.166, concrete);
  B(315.916, 1611.038, 0.129, 316.211, 1616.104, 0.168, concrete);
  for (const y of [1586.894, 1589.733, 1592.591, 1595.464, 1598.302, 1601.136, 1604.014, 1606.847]) {
    stripe(305.512, y, 310.971, y);
  }
  row(279.213, 306.531, 10, 1591.062, 1585.976);
  row(281.919, 301.016, 7, 1597.034, 1602.146);
  row(281.966, 294.628, 5, 1608.93, 1603.509);
  row(296.372, 301.116, 2, 1608.894, 1603.553);
  row(274.114, 311.917, 14, 1615.637, 1621.524);
  stripe(281.912, 1602.126, 301.017, 1602.126);
  stripe(282.009, 1603.523, 301.068, 1603.523);
  stripe(274.129, 1621.478, 311.909, 1621.478);
  stripe(310.921, 1586.839, 310.921, 1606.922);
  // Crosshatched setback by the east face of the LCBO.
  B(264.158, 1589.056, 0.125, 266.423, 1612.379, 0.179, concrete);
  for (let j = 0; j < 21; j++)
    stripe(264.487, 1589.269 + j * 1.041, 266.287, 1590.069 + j * 1.041, cream, 0.188);
  stripe(266.31, 1589.308, 266.31, 1611.915, cream, 0.189);
  // The small islands are not large flower gardens.
  plantedIsland(
    [
      [277.018, 1602.222],
      [281.697, 1602.169],
      [281.987, 1608.196],
    ],
    species.Sedge,
  );
  plantedIsland(
    [
      [294.419, 1603.615],
      [296.227, 1603.587],
      [296.574, 1608.899],
      [294.557, 1608.918],
    ],
    species.Box,
  );
  plantedIsland(
    [
      [276.927, 1585.904],
      [279.074, 1585.931],
      [279.124, 1590.841],
      [276.826, 1590.804],
    ],
    species.Sedge,
  );
  B(311.558, 1588.498, 0.142, 315.659, 1607.948, 0.212, planted);
  curb(311.55, 1588.455, 311.55, 1607.971);
  curb(311.551, 1607.972, 315.625, 1607.972);
  border([313.186, 1595.144], [313.968, 1604.012], species.Yew, 1.494, 1.775, 1.011, 0.216);
  post(278.216, 1588.884, 6.661, [1]);
  post(280.774, 1603.819, 7.044, [-1, 1]);
  post(295.378, 1607.893, 6.914, [-1, 1]);
  post(313.554, 1594.073, 6.151, [-1]);
  // Asphalt over the former railway verge and the canopy behind the bays.
  B(244.414, 1622.464, 0.091, 319.094, 1625.276, 0.147, planted);
  border([245.742, 1623.381], [276.14, 1623.817], species.Spirea, 1.564, 1.913, 1.613, 0.155);
  border([277.915, 1623.741], [317.193, 1623.382], species.Yew, 1.877, 2.186, 1.962, 0.152);
  for (const x of [267.071, 274.094, 288.343, 301.462, 313.489]) {
    B(x - 0.133, 1622.021, 0.125, x + 0.135, 1622.308, 0.929, lead);
    B(x - 0.133, 1622.018, 0.764, x + 0.136, 1622.313, 0.834, cream);
    block(x - 0.133, 1622.021, x + 0.135, 1622.308);
  }
  for (const [x, y] of [
    [279.336, 1592.762],
    [285.625, 1612.662],
    [304.592, 1594.139],
  ]) {
    B(x - 0.343, y - 0.237, 0.124, x + 0.342, y + 0.241, 0.176, iron);
    for (let i = 0; i < 7; i++)
      B(x - 0.291 + 0.093 * i, y - 0.194, 0.175, x - 0.253 + 0.093 * i, y + 0.202, 0.182, ink);
  }
  // Sparse occupied stalls projected from the aerial, using the existing
  // Campus opaque vehicle meshes and their normal walk collisions.
  vehicle(285.977, 1588.584, 3, 0xdcd8ce);
  vehicle(288.739, 1599.498, 1, 0xadafae);
  vehicle(290.823, 1606.143, 3, 0x343336);
  vehicle(297.558, 1606.188, 1, 0x6a2924);
  vehicle(295.646, 1599.319, 3, 0x2b3942);
  // One pole-mounted parking notice by the drive. Lettering is inferred.
  pipe(277.481, 1586.436, 0.142, 2.544, 0.039, zinc, 7);
  B(277.181, 1586.311, 1.774, 277.777, 1586.443, 2.61, moss);
  line('P', 277.474, 1586.289, 2.091, 0.381, 0.367, cream);
  line('LCBO', 277.474, 1586.289, 1.858, 0.475, 0.13, cream);
  block(277.412, 1586.362, 277.546, 1586.46);
}
