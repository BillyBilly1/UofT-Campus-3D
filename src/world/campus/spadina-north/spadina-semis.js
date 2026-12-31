// The historic semis don't share the Castle Hill builder's entrance module.
// Door panel details below are inferred from the existing jamb and at-grade
// measurements. 101/103 is identifiable by the slate gables, paired entrances
// and ironwork. The 101 door plane is behind 103 by 0.48 m in City massing.
// This file does not create an additional door or alter landing elevation.
import {
  B,
  v,
  face,
  X,
  Y,
  Z,
  panel,
  rod,
  quad,
  tri,
  glazing,
  lead,
  oak,
  brass,
  cream,
  sill,
  iron,
  timber,
  stone,
  bronze,
  white,
  shingles,
  inscription,
  lamp,
} from './parts.js';
import { pairDoors, hood, quoin } from './joinery.js';

export function scallops(x, z, w) {
  const h = Math.min(3.51, w * 0.621),
    r = Math.min(w * 0.17, 1.096) + 0.117;
  for (let j = 0; j < Math.floor(h / 0.207) - 1; j++) {
    const lo = z + 0.207 * j + 0.046,
      hi = lo + 0.216;
    const extent = w * 0.5 * (1 - (hi - z) / h) - 0.153;
    if (extent < 0.164) continue;
    const low = lo < z + h * 0.571 + 0.12 ? r : 0;
    const start = Math.ceil(low / 0.244),
      end = Math.floor(extent / 0.244);
    for (let k = start; k < end; k++) {
      for (const s of [-1, 1]) {
        const u = x + s * (k + 0.5) * 0.244;
        const point = (x1, z1) => v(u + x1, -0.107, z1);
        const a = point(-0.118, lo),
          b = point(0.118, lo);
        quad(a, b, point(0.118, hi), point(-0.118, hi), shingles);
        tri(a, point(-0.076, lo - 0.061), point(0, lo - 0.081), lead);
        tri(a, point(0, lo - 0.081), b, lead);
        tri(b, point(0, lo - 0.081), point(0.076, lo - 0.061), lead);
      }
    }
  }
}
function jamb(l, r, z, h, y, paint) {
  const w = r - l;
  face(v(l, 0, z), X.scale(w), Y.scale(y + 1.97), stone);
  face(v(l, 0, z + h), Y.scale(y + 1.97), X.scale(w), cream);
  for (const a of [l, r]) {
    if (a === l) face(v(l, 0, z), Y.scale(y + 1.97), Z.scale(h), timber);
    else face(v(r, 0, z), Z.scale(h), Y.scale(y + 1.97), timber);
    B(a - 0.058, y - 0.093, z, a + 0.058, y + 0.032, z + h, paint);
  }
  panel(l, r, y + 1.96, z, z + h, cream);
  B(l, y + 1.38, z + 0.087, r, y + 1.67, z + 0.897, timber);
  B(l - 0.014, y + 1.326, z + 0.876, r + 0.014, y + 1.751, z + 0.961, oak);
  panel(l, r, y + 0.044, z, z + h, glazing(-7));
}
function pull(x, y, z) {
  for (const u of [z, z + 0.361]) B(x - 0.024, y - 0.129, u, x + 0.024, y + 0.073, u + 0.032, brass);
  rod(v(x, y - 0.111, z - 0.039), v(x, y - 0.111, z + 0.432), 0.02, brass, 6);
}
export function leasedHouse(x, z, w, h, north) {
  if (north) {
    // The vestibule of 103 opens onto the slightly shallower north stair.
    pairDoors(x, w, z, h, 0.38, timber, oak);
    B(x - 0.261, -0.062, z + h - 0.377, x + 0.261, 0.114, z + h - 0.107, bronze);
    inscription('103', x - 0.172, -0.078, z + h - 0.314, 0.344, 0.14, cream);
  } else {
    const a = x - w * 0.5,
      b = x + w * 0.5;
    jamb(a, b, z, h, 0.221, oak);
    B(a, 0.115, z, b, 0.253, z + 0.896, oak);
    for (const u of [x - 0.193, x + 0.193]) {
      B(u - 0.141, 0.082, z + 0.139, u + 0.141, 0.119, z + 0.788, timber);
      B(u - 0.11, 0.065, z + 0.173, u + 0.11, 0.101, z + 0.749, oak);
    }
    for (const u of [a + 0.133, b - 0.133]) B(u - 0.037, 0.093, z, u + 0.037, 0.227, z + h, oak);
    for (const u of [z + 0.894, z + h - 0.453, z + h - 0.083]) B(a, 0.079, u, b, 0.244, u + 0.086, timber);
    for (const u of [x - 0.176, x + 0.176]) panel(u - 0.017, u + 0.017, 0.069, z + 0.971, z + h - 0.43, brass);
    pull(x + 0.378, 0.078, z + 0.929);
    inscription('101', x - 0.226, 0.045, z + h - 0.349, 0.452, 0.161, white);
    rod(v(x, 1.013, z + h - 0.46), v(x, 1.013, z + h), 0.026, iron, 5);
    rod(v(x, 1.013, z + h - 0.51), v(x, 1.013, z + h - 0.334), 0.139, lamp, 8, 0.071);
  }
}
export function dividedEntry(id, x, r, z, h, number, deep) {
  const l = x - r,
    u = x + r;
  if (id === 357072 && deep) {
    // Only the north end is a covered porch. The lower wood field and
    // stone surround share the earlier survey geometry of this door.
    jamb(l, u, z, h, 0.319, timber);
    for (const v of [x - 0.141, x + 0.141])
      B(v - 0.031, 0.169, z + 0.972, v + 0.031, 0.341, z + h - 0.326, timber);
    B(l, 0.11, z + h - 0.434, u, 0.346, z + h - 0.342, oak);
    pull(x + 0.474, 0.103, z + 1.077);
    B(l + 0.008, 0.161, z + 0.018, u - 0.008, 0.35, z + 1.023, timber);
    inscription(number, x - 0.141, 0.099, z + h - 0.283, 0.282, 0.158, brass);
  } else if (id === 357072) {
    pairDoors(x, r * 2, z, h, 0.413, oak, timber);
    for (const s of [-1, 1]) B(x + s * r - 0.061, -0.191, z, x + s * r + 0.061, 0.092, z + h + 0.086, timber);
    B(l - 0.063, -0.213, z + h - 0.033, u + 0.063, 0.066, z + h + 0.051, oak);
    inscription(number, x - 0.138, 0.063, z + h - 0.302, 0.276, 0.156, brass);
  } else {
    // 180–182 share one front gable. Use reflected sidelights on the two
    // leaves and keep the centre of each door clear of the stair handrails.
    const sign = String(number) === '180' ? 1 : -1;
    jamb(l, u, z, h, 0.217, cream);
    const side = x + sign * (r - 0.241);
    B(side - 0.043, 0.028, z, side + 0.043, 0.258, z + h, cream);
    B(l, 0.109, z, u, 0.252, z + 0.912, timber);
    B(l, 0.035, z + h - 0.351, u, 0.24, z + h - 0.262, cream);
    B(l, 0.052, z + h - 0.057, u, 0.236, z + h, oak);
    pull(x - sign * 0.393, 0.045, z + 1.004);
    inscription(number, x - 0.169, 0.009, z + h - 0.237, 0.338, 0.132, white);
  }
}
export function coveredPair(id, x, w, z, t, d, wall, trim) {
  if (id === 357072) {
    // Recessed bay between the southern and northern halves of the house.
    const top = z + 2.578;
    B(x - w - 0.079, -d - 0.204, top + 0.217, x + w + 0.079, 0.033, top + 0.357, oak);
    B(x - w - 0.113, -d - 0.248, top + 0.331, x + w + 0.113, 0.133, top + 0.414, shingles);
    for (const s of [-1, 1]) {
      const u = x + s * (w - 0.103);
      B(u - 0.122, -d - 0.04, z, u + 0.122, -d + 0.173, z + 0.828, wall);
      B(u - 0.145, -d - 0.066, z + 0.794, u + 0.145, -d + 0.212, z + 0.911, sill);
      rod(v(u, -d + 0.084, z + 0.898), v(u, -d + 0.084, top + 0.181), 0.072, timber, 8, 0.052);
      B(u - 0.122, -d - 0.052, top + 0.127, u + 0.122, -d + 0.188, top + 0.237, oak);
      rod(v(u, -d + 0.077, top - 0.217), v(x + s * w * 0.512, -d + 0.077, top + 0.192), 0.053, timber, 4);
    }
    B(x - 0.109, -d * 0.5 - 0.091, top + 0.098, x + 0.109, -d * 0.5 + 0.091, top + 0.229, lamp);
  } else {
    for (const u of [x - w + 0.075, x + w - 0.075]) {
      B(u - 0.102, -d - 0.036, z, u + 0.102, -d + 0.169, z + 0.614, wall);
      B(u - 0.148, -d - 0.056, z + 0.611, u + 0.148, -d + 0.186, z + 0.718, sill);
      for (const s of [-1, 1])
        rod(v(u + 0.063 * s, -d + 0.058, z + 0.718), v(u + 0.063 * s, -d + 0.058, t - 0.194), 0.047, cream, 6);
      B(u - 0.143, -d - 0.079, t - 0.271, u + 0.143, -d + 0.212, t - 0.078, cream);
    }
    B(x - w - 0.09, -d - 0.182, t - 0.14, x + w + 0.089, 0.112, t - 0.088, cream);
    for (let i = -4; i <= 4; i++) {
      const u = x + w * 0.167 * i;
      B(u - 0.046, -d - 0.189, t - 0.25, u + 0.046, -d - 0.009, t - 0.143, oak);
    }
  }
}
