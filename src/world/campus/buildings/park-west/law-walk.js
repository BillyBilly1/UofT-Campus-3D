// South of the Edward Johnson Building, looking west to the steps.
// Surveyed lawn 1567145522, path 23442287, lamps 2473819740–760,
// Toronto orthophoto and #171 at 04:39, 04:54, 05:01, 05:17 and 05:40.
import { block } from '../../../../engine/geometry/context.js';
import {
  B,
  M,
  v,
  Z,
  rod,
  tri,
  pair,
  metal,
  light,
  ash,
  plate,
  place,
  emitter,
  letters,
  segment,
} from '../park-east/common.js';
import { shrubs } from './music-yard.js';
import { courtEdge, courtPath, entryPaving } from '../../../../simulation/campus/park-west.js';
const curb = new M(0xb5ab96, 0.0214),
  coping = new M(0xc2b7a4, 0.0216),
  joint = new M(0x898076, 0.0214),
  border = new M(0x77746b, 0.0214),
  paving = new M(0x96918b, 0.0222),
  evergreen = new M(0x455930, 0.0217),
  green = new M(0x677a41, 0.0217),
  clay = new M(0x63523d, 0.0217),
  iron = new M(0x272827, 0.344),
  cast = new M(0x191b1a, 0.398),
  pane = new M(0xdedcc2, 1.52),
  gold = new M(0xc49a52, 0.0214);

function band(a, b, r, q, z, h, m) {
  const [x, y] = a,
    [u, t] = b;
  const w = Math.hypot(u - x, t - y);
  place(v(x, y), v((u - x) / w, (t - y) / w), () => B(-0.006, r, z, w + 0.006, q, h, m));
}
function edged(points, r, z, h, m) {
  for (let i = 1; i < points.length; i++) band(points[i - 1], points[i], -r, r, z, h, m);
}
function blackLantern(x, y, z) {
  // A single hexagonal head and a fluted base, distinct from the
  // twin lanterns on the older trails.
  const p = (t) => v(x, y, z + t);
  B(x - 0.232, y - 0.242, z - 0.11, x + 0.236, y + 0.239, z + 0.093, curb);
  for (const [a, b, r, t, m] of [
    [0.089, 0.227, 0.178, 0.172, iron],
    [0.221, 0.468, 0.128, 0.104, cast],
    [0.461, 0.782, 0.087, 0.071, iron],
    [0.777, 3.301, 0.063, 0.043, cast],
    [3.272, 3.467, 0.086, 0.144, iron],
  ])
    rod(p(a), p(b), r, m, 9, t);
  for (const t of [0.285, 0.574, 0.749, 2.812, 3.243, 3.391])
    rod(p(t), p(t + 0.051), t < 0.72 ? 0.126 : 0.086, iron, 8);
  rod(p(3.449), p(3.967), 0.135, pane, 6, 0.257);
  rod(p(3.963), p(4.026), 0.291, cast, 6);
  rod(p(4.022), p(4.241), 0.29, iron, 6, 0.035);
  rod(p(4.213), p(4.321), 0.041, cast, 6, 0.012);
  for (let i = 0; i < 6; i++) {
    const a = ((i + 0.5) * Math.PI) / 3,
      d = v(Math.cos(a), Math.sin(a));
    rod(p(3.433).add(d.scale(0.143)), p(3.998).add(d.scale(0.267)), 0.016, cast, 5);
  }
  emitter(p(3.737), 11.641, 29.561, 0xffd598, 4);
  block(x - 0.073, y - 0.072, x + 0.073, y + 0.071);
}
function blades(x, y, z, h, i) {
  const p = v(x, y, z),
    a = v(0.118 * Math.cos(i), 0.126 * Math.sin(i));
  const b = v(a.y, -a.x),
    tip = p.add(Z.scale(h));
  for (const d of pair) {
    const u = p.add(a.scale(d)),
      t = tip.add(b.scale(d * 1.71));
    tri(p, u, t, d === 1 ? evergreen : green);
    tri(u, p, t, evergreen);
    tri(p, p.add(b.scale(d)), tip.add(a.scale(d * 1.83)), green);
  }
}
function edwardsBed() {
  // At the edge of the radial stairs the paving stops at a dog-leg
  // planter. A short straight stair runs past it to the glass rooflight.
  const rim = [
    [839.637, 362.437],
    [845.548, 362.441],
    [845.551, 368.644],
    [843.109, 368.644],
  ];
  const garden = [...rim, [842.723, 367.128], [841.849, 365.985], [840.617, 365.293], [839.624, 365.149]];
  plate(garden, 1.141, clay);
  edged(rim, 0.109, 0.081, 1.194, curb);
  edged(rim, 0.131, 1.153, 1.247, coping);
  edged([rim[3], ...garden.slice(4), rim[0]], 0.093, 0.037, 1.229, curb);
  edged([rim[3], ...garden.slice(4), rim[0]], 0.112, 1.183, 1.242, coping);
  B(843.091, 368.468, 0.137, 846.084, 368.763, 1.819, curb);
  B(843.011, 368.423, 1.761, 846.121, 368.797, 1.857, coping);
  for (let i = 0; i < 20; i++)
    for (let j = 0; j < 18; j++) {
      const t = i * 7.147 + j * 4.471;
      const x = 839.892 + i * 0.283 + 0.073 * Math.sin(t),
        y = 362.779 + j * 0.316 + 0.076 * Math.cos(t);
      if (y > 364.97 && x < 843.331 && Math.hypot(x - 837.86, y - 370.57) < 5.823) continue;
      blades(x, y, 1.127, 0.346 + 0.117 * Math.cos(t * 2.71), t);
    }
  shrubs(840.008, 842.963, 363.128, 1.162, 0.606);
  block(839.597, 362.317, 845.652, 365.001);
  block(842.033, 365.026, 845.658, 366.439);
  block(843.233, 366.432, 845.672, 368.692);
  block(845.741, 368.481, 846.038, 368.697);
  blackLantern(844.884, 367.294, 1.173);
}
function lightwell() {
  // The triangular end is blue glass with a black mullion. Separate
  // planted skirts keep the light well visible from the approach.
  const ridge = [
    [850.638, 359.767],
    [850.661, 368.608],
    [850.93, 369.223],
    [851.55, 369.611],
    [855.524, 369.691],
  ];
  edged(ridge, 0.091, 0.046, 0.348, curb);
  edged(ridge, 0.106, 0.332, 0.383, light);
  plate([...ridge, [855.516, 366.891], [854.647, 366.834], [854.633, 359.626]], 0.311, clay);
  for (let i = 0; i < 11; i++) {
    for (let j = 0; j < 6; j++) {
      const t = 2.33 * i + j * 0.634;
      blades(
        850.892 + 0.254 * j + 0.107 * Math.sin(t),
        360.572 + i * 0.762 + 0.127 * Math.cos(t),
        0.308,
        0.431 + 0.104 * Math.cos(2 * t),
        t,
      );
    }
  }
  const glass = new M(0x6d9dad, 0.466);
  for (const y of [360.418, 364.356]) {
    const a = v(852.667, y, 0.577),
      b = v(854.641, y, 0.568),
      c = v(854.644, y, 1.529);
    if (y > 361) tri(a, c, b, glass);
    else tri(a, b, c, glass);
    for (const [s, t] of [
      [a, b],
      [a, c],
      [b, c],
    ])
      rod(s, t, 0.053, iron, 6);
  }
  for (const [x, z] of [
    [852.679, 0.581],
    [854.633, 1.534],
  ])
    rod(v(x, 360.431, z), v(x, 364.368, z), 0.046, metal, 6);
  block(852.664, 360.438, 854.619, 364.361);
}
function entranceGarden() {
  const edge = [
    [865.122, 387.581],
    [865.073, 384.678],
    [865.218, 382.543],
    [865.774, 380.393],
    [866.683, 378.44],
    [867.944, 376.678],
    [869.814, 375.173],
    [871.763, 374.117],
    [873.143, 373.696],
    [875.337, 373.531],
    [877.432, 373.112],
    [879.337, 372.297],
    [880.93, 370.792],
    [881.738, 368.862],
    [882.467, 365.087],
  ];
  edged(edge, 0.079, 0.061, 0.226, gold);
  for (let i = 1; i < edge.length; i++) {
    const a = edge[i - 1],
      b = edge[i];
    band(a, b, -0.094, -0.081, 0.068, 0.154, joint);
    band(a, [a[0] + 0.047 * (b[0] - a[0]), a[1] + 0.047 * (b[1] - a[1])], -0.077, 0.079, 0.21, 0.233, joint);
  }
  plate(
    [
      [865.057, 387.524],
      ...edge.slice(1, 12),
      [874.738, 370.548],
      [866.466, 369.647],
      [861.793, 369.633],
      [860.953, 375.945],
      [864.559, 379.798],
    ],
    0.173,
    ash,
  );
  // Two square service covers and the rectangular salt patch visible
  // between the gold curb and the pavers at the north stair return.
  B(866.846, 371.48, 0.135, 869.032, 372.972, 0.181, border);
  B(866.991, 371.638, 0.154, 868.879, 372.832, 0.184, light);
  for (const x of [859.494, 866.788]) {
    B(x, 371.454, 0.144, x + 0.466, 371.91, 0.186, iron);
    for (let j = 0; j < 5; j++)
      B(x + 0.026 + j * 0.081, 371.466, 0.179, x + 0.069 + j * 0.081, 371.891, 0.197, border);
  }
  for (let i = 0; i < 5; i++) {
    const x = 862.233 + i * 0.64;
    const p = v(x, 379.172, 0.664);
    rod(v(x, 379.172, 0.173), v(x, 379.172, 1.002), 0.028, metal, 6);
    for (let j = 0; j < 10; j++) {
      const arc = (k) => p.add(v(0, 0.271 * Math.cos((k * Math.PI) / 5), 0.272 * Math.sin((k * Math.PI) / 5)));
      rod(arc(j), arc(j + 1), 0.022, metal, 5);
    }
  }
  B(866.827, 366.246, 0.119, 868.592, 370.245, 0.336, curb);
  place(v(867.093, 366.572), v(0, 1), () => shrubs(0, 3.93, 0.149, 0.319, 1.113));
  shrubs(868.079, 871.871, 370.611, 0.124, 1.355);
  shrubs(868.176, 871.777, 371.209, 0.133, 1.167);
  // Small identifying panel beside the Johnson building's ramp.
  const board = segment([864.978, 383.223], [865.004, 381.819]);
  board.ledge(0.021, 1.403, 0.155, 1.919, -0.126, 0.009, new M(0x192f50, 0.281));
  board.panel(0.066, 1.362, 1.512, 1.544, 0.023, light);
  letters(board, 'FACULTY', 0.711, 1.223, 0.913, 0.156, 0.027, light);
  letters(board, 'OF MUSIC', 0.715, 0.991, 0.947, 0.144, 0.027, light);
}
export function lawWalk() {
  plate(courtPath, 0.181, paving);
  plate(entryPaving, 0.183, paving);
  edged(courtEdge, 0.131, 0.064, 0.28, curb);
  edged(courtEdge, 0.151, 0.239, 0.311, coping);
  // The low parapet jogs at the entrance to the ravine stair. A clear
  // path down the existing grade is retained between the black rails.
  for (const ring of [
    [
      [815.476, 344.689],
      [815.476, 343.398],
      [812.203, 343.371],
    ],
    [
      [815.956, 349.374],
      [815.956, 350.797],
      [813.081, 350.711],
    ],
  ]) {
    edged(ring, 0.15, 0.071, 0.574, curb);
    for (const z of [0.771, 0.951, 1.134, 1.327]) edged(ring, 0.023, z, z + 0.036, cast);
    for (const [x, y] of ring) rod(v(x, y, 0.492), v(x, y, 1.486), 0.047, iron, 6);
  }
  for (const [x, y] of [
    [829.31, 340.85],
    [815.95, 350.62],
    [829.58, 350.65],
    [836.61, 351.03],
    [815.54, 343.7],
    [842.605, 354.586],
    [843.268, 360.468],
  ])
    blackLantern(x, y, 0.171);
  edwardsBed();
  lightwell();
  entranceGarden();
}
