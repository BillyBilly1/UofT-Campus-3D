// Green P court, 19 Spadina. Read the stall orientation from the 2025
// ortho. Vehicles are a sparse interpretation of occupancy on capture day.
// Existing parked meshes are shared with Bloor and College.
import { southParked } from '../buildings/assets.js';
import {
  B,
  v,
  quad,
  place,
  Y,
  X,
  concrete,
  iron,
  stone,
  lead,
  zinc,
  green,
  white,
  navy,
  cream,
} from './parts.js';
import { block } from '../../../engine/geometry/context.js';
const black = 0x343336,
  slate = 0x535656,
  silver = 0xadafae,
  pearl = 0xdcd8ce,
  blue = 0x2b3942,
  wine = 0x6a2924;
export function vehicle(x, y, turn, m) {
  southParked(v(x, y, 0.163), turn * Math.PI * 0.5, m, 44);
  const u = turn % 2 ? 1.014 : 2.289,
    d = turn % 2 ? 2.289 : 1.014;
  block(x - u, y - d, x + u, y + d);
}
function stop(x, y, turn) {
  place(v(x, y), turn ? X : Y, () => {
    B(-0.886, -0.104, 0.154, 0.886, 0.103, 0.259, concrete);
    B(-0.866, -0.083, 0.253, 0.866, 0.086, 0.299, stone);
    for (const ax of [-0.623, 0.619]) B(ax - 0.074, -0.109, 0.176, ax + 0.074, 0.112, 0.29, cream);
  });
}
export function parking() {
  // Double transverse aisle in the middle. Keep the southern aisle and
  // accessible transfer strips free of cars, stalls and shrubs.
  for (let j = 0; j <= 6; j++) B(140.06 + 2.73 * j, 745.11, 0.155, 140.147 + 2.73 * j, 755.81, 0.176, cream);
  B(140.06, 750.31, 0.151, 156.53, 750.408, 0.176, cream);
  for (const [i, colour] of [pearl, blue, wine, null, slate, pearl].entries()) {
    const x = 141.471 + i * 2.73;
    if (colour) vehicle(x, 747.688, 1, colour);
    stop(x, 749.794, true);
  }
  for (const [i, colour] of [slate, null, silver, black, null, blue].entries()) {
    const x = 141.471 + i * 2.73;
    if (colour) vehicle(x, 753.182, 3, colour);
    stop(x, 750.998, true);
  }
  for (const [a, b, count, dy] of [
    [164.011, 742.53, 6, 2.667],
    [163.887, 767.187, 3, 2.678],
    [146.404, 762.96, 7, 2.697],
    [151.951, 771.051, 4, 2.697],
  ]) {
    for (let j = 0; j <= count; j++) B(a, b + dy * j, 0.158, a + 5.411, b + 0.079 + dy * j, 0.176, cream);
    B(a + 5.33, b, 0.155, a + 5.414, b + count * dy, 0.176, cream);
  }
  for (const [j, colour] of [pearl, wine, black, pearl, null, wine].entries()) {
    if (colour) vehicle(166.652, 743.899 + j * 2.667, j > 2 ? 0 : 2, colour);
    stop(169.072, 743.899 + j * 2.667, false);
  }
  for (const [j, colour] of [null, slate, wine].entries())
    if (colour) vehicle(166.543, 768.552 + j * 2.678, 0, colour);
  for (const [j, colour] of [slate, pearl, null, black, blue, slate, null].entries()) {
    if (colour) vehicle(149.083, 764.346 + j * 2.697, j < 3 ? 0 : 2, colour);
  }
  for (const [j, colour] of [black, null, slate].entries())
    if (colour) vehicle(154.65, 772.417 + j * 2.697, 0, colour);
  for (const [a, n, d] of [
    [137.21, 6, 2.652],
    [153.122, 3, 2.607],
  ]) {
    for (let j = 0; j <= n; j++) B(a + j * d, 733.913, 0.155, a + j * d + 0.07, 739.351, 0.174, cream);
  }
  vehicle(149.143, 736.626, 1, black);
  vehicle(156.947, 736.636, 3, blue);
  vehicle(159.616, 736.636, 1, slate);
  for (const t of [142.64, 145.284, 150.561]) {
    B(t, 734.003, 0.159, t + 2.35, 739.171, 0.167, green);
    B(t + 1.085, 735.229, 0.164, t + 1.241, 737.882, 0.174, white);
    for (let u = 0; u < 2; u++)
      B(t + 0.806 + 0.531 * u, 737.096, 0.166, t + 0.913 + 0.531 * u, 737.679, 0.174, white);
  }
  for (let j = 0; j < 6; j++) {
    const y = 764.294 + j * 1.139,
      x = 152.052;
    quad(
      v(x, y, 0.176),
      v(x + 0.104, y, 0.176),
      v(x + 1.29, y - 1.172, 0.176),
      v(x + 1.187, y - 1.172, 0.176),
      cream,
    );
  }
  for (const [x, y] of [
    [145.313, 741.526],
    [158.863, 761.381],
  ]) {
    B(x - 0.339, y - 0.182, 0.155, x + 0.339, y + 0.184, 0.179, lead);
    for (let j = 0; j < 10; j++)
      B(x - 0.298 + 0.062 * j, y - 0.159, 0.17, x - 0.277 + 0.062 * j, y + 0.154, 0.187, iron);
  }
  // Long blue shelter at the west edge. Leave openings to both approaches.
  for (const x of [136.43, 139.337])
    for (const y of [767.86, 771.91, 775.92, 779.835]) {
      B(x - 0.057, y - 0.057, 0.132, x + 0.057, y + 0.057, 2.782, iron);
      B(x - 0.1, y - 0.097, 0.16, x + 0.1, y + 0.097, 0.347, zinc);
      block(x - 0.073, y - 0.073, x + 0.073, y + 0.073);
    }
  B(136.21, 767.719, 2.671, 139.62, 780.051, 2.859, navy);
  for (let j = 0; j < 17; j++)
    B(136.217 + j * 0.211, 767.668, 2.844, 136.241 + j * 0.211, 780.111, 2.904, lead);
  for (const x of [136.412, 139.311]) B(x - 0.066, 767.702, 2.579, x + 0.067, 780.082, 2.685, iron);
  for (const y of [768.618, 772.765, 776.736]) {
    B(137.18, y, 0.131, 137.56, y + 2.108, 0.746, lead);
    B(137.142, y, 0.717, 137.608, y + 2.108, 0.811, zinc);
    for (let j = 0; j < 4; j++)
      B(137.147, y + 0.109 + j * 0.512, 0.812, 137.604, y + 0.421 + j * 0.512, 0.931, iron);
    block(137.18, y, 137.56, y + 2.108);
  }
}
