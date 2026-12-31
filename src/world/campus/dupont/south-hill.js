// South Hill on Madison, seven floors and the separate carriage entrance
// off the mews. The actual street corner, house gables and light pointed
// lintels are visible in the C5211468 photograph.
import {
  B,
  M,
  v,
  quad,
  tri,
  rod,
  pipe,
  plate,
  perimeter,
  group,
  panel,
  side,
  under,
  line,
  glazing,
  ink,
  lead,
  iron,
  zinc,
  stone,
  cream,
  oak,
  lamp,
} from '../spadina-link/detail.js';
import { gable, shingles, concrete, soil } from '../spadina-north/parts.js';
import { border, species } from '../spadina-north/gardens-detail.js';
import { doorPaths } from '../spadina-north/walks.js';
import { grid } from './lofts.js';
import { northCourt } from './macpherson-rings.js';
const paper = new M(0xd4cfc5, 0.0216),
  pale = new M(0xc6bfb4, 0.0214),
  clay = new M(0xa84430, 0.0215),
  sash = new M(0x3a4346, 0.414),
  slab = new M(0xaaa499, 0.0214),
  water = new M(0x4c7274, 0.382),
  rail = glazing(-8);
function curve(a, b, z, d, cant) {
  const s = Math.min((b - a) * 0.266, d - 0.102),
    points = [[a, 0]];
  for (let j = 0; j <= 4; j++) {
    const t = (Math.PI * j) / 8;
    points.push([a + s - s * Math.cos(t), s - d - s * Math.sin(t)]);
  }
  for (let j = 0; j <= 4; j++) {
    const t = (Math.PI * j) / 8;
    points.push([b - s + s * Math.sin(t), s - d - s * Math.cos(t)]);
  }
  points.push([b, 0]);
  plate(points, z, paper);
  plate(points, z - 0.274, slab, true);
  for (let j = 1; j < points.length; j++) {
    const [x, y] = points[j - 1],
      [u, t] = points[j];
    function rim(h, k, m) {
      quad(v(x, y, z + h), v(u, t, z + h), v(u, t, z + k), v(x, y, z + k), m);
    }
    rim(-0.274, 0.018, paper);
    if (!cant) continue;
    rim(0.018, 0.973, rail);
    rim(0.973, 1.028, sash);
    if (j < points.length - 1) panel(x - 0.021, x + 0.022, y - 0.015, z, z + 1.018, sash);
  }
  if (cant)
    for (let x = a + s + 0.788; x < b - s; x += 1.286)
      panel(x - 0.016, x + 0.016, -d - 0.015, z, z + 1.035, sash);
}
function entry(w) {
  const x = w * 0.513,
    l = x - 5.986,
    b = x + 5.986;
  const cuts = [l, x - 1.274, x + 1.274, b];
  for (let j = 1; j < 4; j++)
    grid(cuts[j - 1], cuts[j], 0.182, 3.572, j === 2 ? 2 : 4, 2, sash, water, 3.225);
  for (const u of [x - 0.176, x + 0.176]) {
    pipe(u, -0.049, 0.977, 1.704, 0.023, zinc, 6);
    for (const z of [0.997, 1.671]) B(u - 0.015, -0.063, z, u + 0.016, 0.153, z + 0.034, zinc);
  }
  B(x - 1.386, -0.153, 0.076, x + 1.394, 0.131, 0.211, stone);
  B(x - 1.579, 1.571, 0.172, x + 1.587, 2.315, 1.254, oak);
  B(x - 1.641, 1.557, 1.234, x + 1.649, 2.337, 1.283, paper);
  for (const p of [x - 2.736, x + 2.736]) {
    pipe(p, -1.1, 0.133, 3.561, 0.487, pale, 14);
    B(p - 0.513, -2.114, 0.119, p + 0.503, -1.53, 0.737, lead);
    B(p - 0.476, -2.085, 0.735, p + 0.472, -1.568, 0.763, soil);
    for (const a of [-0.27, 0, 0.27])
      rod(v(p, -1.83, 0.75), v(p + a, -1.732, 1.607), 0.161, new M(0x47633e, 0.218), 6, 0.024);
  }
  for (let i = 0; i < 3; i++)
    curve(x - 4.675 - i * 0.583, x + 4.675 + i * 0.583, 3.618 + i * 0.265, 1.878 + i * 0.182, false);
  B(x - 2.804, -1.923, 3.327, x + 2.804, -1.749, 3.657, paper);
  line('377 MADISON AVENUE', x, -1.932, 3.381, 4.56, 0.228, sash, 1, 0.012);
  for (const p of [x - 1.673, x, x + 1.673]) pipe(p, -0.937, 3.291, 3.352, 0.101, lamp, 8);
  panel(l, b, 0, 3.572, 3.991, paper);
  // This is a pedestrian connection across a private porte cochere,
  // not a vehicle route. Continue the walk to the existing west sidewalk.
  const y = 1780.92 + ((1780.74 - 1780.92) * x) / w;
  doorPaths.push({
    id: 1014537160,
    entry: v(238.77 + x, y, 0),
    k: v(0.003801, 0.9999928),
    width: 2.641,
    yStart: 0.106,
    road: 'South Hill walk',
    d: 2.168,
    bend: 0,
  });
  B(x - 1.623, -2.684, 0.086, x + 1.628, -0.091, 0.177, concrete);
  return [l, b];
}
function arcades(w, j, low, hi, i) {
  const slices = i === 28 ? 7 : i === 26 ? 4 : Math.max(1, Math.floor(w / 5.111));
  const bays = [];
  if (i === 28 && !j) {
    const [a, b] = entry(w);
    for (const [l, r] of [
      [0, a],
      [b, w],
    ])
      for (let u = 0; u < 3; u++) bays.push([l + ((r - l) * u) / 3, l + ((r - l) * (u + 1)) / 3]);
  } else for (let p = 0; p < slices; p++) bays.push([(w * p) / slices, (w * (p + 1)) / slices]);
  for (const [a, b] of bays) {
    const l = a + (b - a) * 0.091,
      r = b - (b - a) * 0.091,
      z = low + (j ? 0.322 : 0.134),
      t = hi - 0.325;
    const m = j === 6 ? sash : paper;
    panel(a, l, 0, low, hi, m);
    panel(r, b, 0, low, hi, m);
    panel(l, r, 0, low, z, pale);
    panel(l, r, 0, t, hi, m);
    grid(l, r, z, t, Math.round((r - l) / 1.48) || 1, j ? 1 : 2, sash, water, 1.153);
    if (!j) {
      B(l + 0.103, 0.634, z + 0.059, r - 0.142, 1.018, z + 0.617, oak);
      panel(l + 0.057, r - 0.061, 0.516, t - 0.386, t - 0.038, cream);
    }
  }
}
export function southHill() {
  const [h, r] = northCourt[1014537160];
  group('麦迪逊大道 · 377 Madison / South Hill');
  perimeter(r, (w, i) => {
    if (w < 3.659) {
      panel(0, w, 0, 0.046, h, paper);
      return;
    }
    const main = i === 26 || i === 28 || i === 3;
    for (let j = 0; j < 7; j++) {
      const lo = j ? 3.991 + ((j - 1) * (h - 3.991)) / 6 : 0.057,
        hi = j ? 3.991 + (j * (h - 3.991)) / 6 : 3.991;
      arcades(w, j, lo, hi, i);
      if (i === 26 && j >= 1 && j <= 5) {
        curve(1.429, w * 0.5 - 0.465, lo + 0.039, j >= 2 ? 1.206 : 0.697, true);
        curve(w * 0.5 + 0.519, w - 1.621, lo + 0.039, j >= 2 ? 1.206 : 0.697, true);
      }
      if (i === 28 && j >= 2 && j < 7) {
        for (const [a, b] of [
          [0.726, 10.704],
          [14.273, 19.275],
          [27.075, 33.014],
          [36.262, 45.527],
        ])
          curve(a, b, lo + 0.039, 1.65, true);
      }
      if (j && main) B(0, -0.051, lo - 0.057, w, 0.061, lo + 0.092, paper);
    }
    if (i === 26) {
      B(w * 0.5 - 0.211, -1.478, 0.134, w * 0.5 + 0.207, 0.067, h - 2.421, pale);
      pipe(w * 0.5, -1.232, h - 2.497, h - 0.634, 0.352, slab, 10);
    }
    if (i === 28)
      for (const x of [1.426, 9.533, 15.129, 32.174, 37.111, 44.113])
        B(x - 0.332, -1.258, 0.136, x + 0.34, -0.157, 7.204, paper);
  });
  plate(r, h, concrete);
  B(258.172, 1787.998, h, 271.452, 1796.222, h + 1.653, stone);
  B(257.987, 1787.734, h + 1.628, 271.647, 1796.483, h + 1.831, sash);
  B(229.179, 1774.471, 0.075, 285.637, 1778.146, 0.159, slab);
  B(229.195, 1778.131, 0.079, 286.376, 1780.923, 0.168, concrete);
  B(285.541, 1775.128, 0.114, 289.658, 1779.146, 0.169, slab);
  for (let x = 230.367; x < 285.12; x += 2.36) B(x, 1778.219, 0.151, x + 0.016, 1780.753, 0.171, stone);
  B(230.597, 1783.71, 0.112, 234.297, 1801.794, 0.188, soil);
  border([230.851, 1784.117], [230.847, 1801.591], species.Box, 0.824, 1.193, 0.981, 0.191);
}
export function madisonGables(w, z) {
  // The row is a separate group of three red masonry dwellings. The
  // street-facing red fronts rise through the slate roof. The light
  // dormer of the central unit has a broad slate skirt.
  for (const x of [w * 0.137, w * 0.503, w * 0.859]) {
    gable(x, -0.131, z - 0.033, 4.624, 2.519, 5.647, clay, shingles, cream, true);
    B(x - 2.19, -0.071, z - 0.36, x + 2.19, 0.022, z - 0.26, stone);
  }
  for (const x of [w * 0.312, w * 0.691]) {
    gable(x, -0.118, z - 0.083, 1.556, 1.06, 3.146, cream, shingles, cream, false);
  }
  for (const x of [w * 0.32, w * 0.669]) B(x - 0.131, -0.103, 0.477, x + 0.131, 0.044, z, clay);
}
