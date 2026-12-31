// Register in the existing two-tier garden plant batch; the world-space beds
// are generated before wcPlant. None of these ground covers is a tree trunk.
import {
  housesPlace,
  Hydrangea,
  Yew,
  Hosta,
  Box,
  Lily,
  Striped,
  Spirea,
  Sedge,
  Clipped,
  Violet,
} from '../landscape/house-flora.js';
import { B, v, rod, stone, concrete, sill, band, iron, slate, ash, soil, gravel } from './parts.js';
export const species = { Hydrangea, Yew, Hosta, Box, Lily, Striped, Spirea, Sedge, Clipped, Violet };
export function shrub(x, y, k, reach = 1, h = 1, z = 0.178, yaw = 0.31) {
  housesPlace(k, v(x, y, z), yaw, reach, h);
}
export function border(a, b, k, spacing, reach, height, z = 0.189) {
  const p = v(...a),
    d = v(...b).sub(p),
    n = Math.max(1, Math.round(d.len() / spacing));
  for (let i = 0; i < n; i++) {
    const t = p.add(d.scale((i + 0.5) / n));
    shrub(t.x, t.y, k, reach, height, z, Math.atan2(d.y, d.x) + i * 2.4);
  }
}
export function slabWalk(x, y, r, t, axis = 'x', z = 0.169, w = 1.42) {
  B(x, y, 0.1, r, t, z, concrete);
  const n = Math.max(1, Math.round((axis === 'x' ? r - x : t - y) / w));
  for (let i = 1; i < n; i++) {
    const a = x + ((r - x) * i) / n,
      b = y + ((t - y) * i) / n;
    if (axis === 'x') B(a - 0.008, y, z - 0.003, a + 0.008, t, z + 0.006, ash);
    else B(x, b - 0.008, z - 0.003, r, b + 0.008, z + 0.006, ash);
  }
}
export function bowl(x, y, z, r, h, k) {
  const p = v(x, y, z);
  rod(p, p.add(v(0, 0, h * 0.84)), r * 0.65, band, 9, r * 0.95);
  rod(v(x, y, z + h * 0.79), v(x, y, z + h), r, stone, 9, r * 0.98);
  rod(v(x, y, z + h), v(x, y, z + h + 0.012), r * 0.835, soil, 9);
  shrub(x, y, k, r * 1.74, h * 1.52, z + h);
}
export function nativeGarden() {
  // The photograph shows a low coursed wall and raised grass to either
  // side of the stair. The two stone kerbs step up at the central opening.
  for (const [lo, hi] of [
    [802.22, 811.16],
    [815.05, 824.43],
  ]) {
    const s = lo < 811 ? -1 : 1,
      c = s === 1 ? lo : hi;
    B(110.69, c - 0.19, 0.135, 111.45, c + 0.19, 0.842, stone);
    B(110.62, c - 0.23, 0.84, 111.5, c + 0.23, 0.927, sill);
    for (let t = lo + 0.49; t < hi - 0.05; t += 1.374) {
      B(111.353, t - 0.011, 0.213, 111.363, t + 0.011, 0.713, ash);
      B(110.82, t - 0.009, 0.81, 111.417, t + 0.009, 0.816, ash);
    }
    for (const z of [0.31, 0.524]) B(111.352, lo, z, 111.367, hi, z + 0.012, ash);
    B(104.51, c + s * 0.14, 0.136, 110.69, c + s * 0.31, 0.343, stone);
    B(104.47, c + s * 0.119, 0.329, 110.79, c + s * 0.334, 0.386, sill);
    B(101.08, lo, 0.141, 102.13, hi, 0.219, soil);
    border([101.59, lo], [101.59, hi], s === 1 ? Box : Hydrangea, 1.08, 1.15, 1.24, 0.217);
    border([102.09, lo + 0.65], [102.09, hi - 0.59], s === 1 ? Striped : Hosta, 1.27, 0.915, 0.913, 0.224);
    const y = c + s * 0.64;
    B(104.84, y - 0.265, 0.181, 108.04, y + 0.265, 0.219, soil);
    border([104.85, y], [108.05, y], s === 1 ? Lily : Violet, 0.493, 0.831, 0.922, 0.225);
  }
  for (const y of [811.86, 814.42]) {
    B(104.54, y - 0.015, 0.174, 111.19, y + 0.016, 0.181, ash);
    bowl(103.79, y + (y < 813 ? -1.05 : 1.05), 0.2, 0.39, 0.514, Spirea);
  }
  for (let i = 1; i <= 4; i++) B(104.5 + i * 1.324, 811.38, 0.173, 104.517 + i * 1.324, 814.78, 0.18, ash);
}
export function stationCourt() {
  // Drive and rear approach are separated from the station apron by a
  // narrow concrete gutter. Keep a clear path from both sets of doors.
  slabWalk(132.88, 1046.64, 136.67, 1057.49, 'y', 0.178, 1.83);
  for (const x of [134.189, 135.378]) B(x, 1046.62, 0.175, x + 0.018, 1057.46, 0.181, ash);
  B(133.63, 1057.49, 0.124, 159.57, 1060.57, 0.155, gravel);
  B(157.24, 1045.21, 0.125, 162.17, 1060.57, 0.154, gravel);
  B(136.61, 1043.89, 0.121, 157.51, 1046.12, 0.159, ash);
  B(136.59, 1046.06, 0.151, 155.63, 1046.28, 0.201, stone);
  for (const x of [140.37, 146.71, 151.77]) {
    B(x, 1045.68, 0.156, x + 0.541, 1046.01, 0.175, iron);
    for (let j = 0; j < 6; j++)
      B(x + 0.063 + j * 0.075, 1045.7, 0.171, x + 0.078 + j * 0.075, 1045.98, 0.183, leadGrate);
  }
  for (const s of [-1, 1]) B(133.15, 1049.65 + s * 0.061, 0.175, 136.56, 1049.69 + s * 0.061, 0.183, stone);
  // Keep the bin dark return clear of the two door thresholds.
  B(134.11, 1049.77, 0.174, 134.89, 1050.068, 0.428, stone);
  for (let x = 134.19; x < 134.868; x += 0.076) B(x, 1049.811, 0.42, x + 0.023, 1050.035, 0.449, leadGrate);
  border([138.08, 1043.42], [144.06, 1043.42], Spirea, 1.4, 1.21, 1.42);
}
const leadGrate = slate;
export function gardenApartments() {
  for (const [a, b] of [
    [842.61, 851.49],
    [854.5, 872.6],
    [875.5, 884.24],
  ]) {
    B(132.97, a, 0.13, 134.813, b, 0.398, band);
    B(132.881, a, 0.386, 133.19, b, 0.495, sill);
    B(133.234, a, 0.397, 134.72, b, 0.426, soil);
    for (const y of [a, b]) B(132.92, y - 0.061, 0.303, 134.85, y + 0.061, 0.49, sill);
    for (let y = a + 1.14; y < b - 0.23; y += 1.14) B(132.881, y, 0.486, 133.19, y + 0.014, 0.502, ash);
    border([133.73, a + 0.188], [133.73, b - 0.183], Box, 1.16, 1.16, 1.15, 0.417);
    border([133.24, a + 0.328], [133.24, b - 0.342], Hosta, 0.846, 0.704, 0.681, 0.429);
  }
}
