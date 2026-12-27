// 97 St George. Compare the two City heritage views (2009) with the
// post-expansion KPMB photograph. The west bay is canted only downstairs;
// the oriel over the south garden belongs on the upper floor.
import { faceBrick } from '../../../../engine/materials/masonry.js';
import { hood, bracket, terracotta, escapeDoor, missionDoor, oriel } from './downey-craft.js';
import { brownstone, modillions, leaders } from './george-carving.js';
import { M, group, block } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { missionsFlight } from '../../../../simulation/campus/robarts-george.js';
import { B, quad, rod } from '../../core/geometry.js';
import { emitter } from '../design.js';
import { arch, skin, light, stroke, panel, sides, steps, hedge } from '../circle-west-masonry.js';
import { inscription } from '../../../chinatown/buildings/dundas-inscriptions.js';
import {
  linen,
  cream,
  walnut,
  iron,
  shadow,
  slate,
  sill,
  lead,
  gable,
  triangle,
  chimney,
  west,
  south,
  north,
  east,
  range,
  segment,
  hung,
  apron,
} from './george-craft.js';

const clay = new M(0x954737, faceBrick);
const wing = new M(0x894639, faceBrick);
const brickArch = new M(0x9b4b37, 0.0212);
const paint = new M(0xd9cbb6, 0.181);
const ash = new M(0x8e7564, 0.0216);
const wood = new M(0x513931, 0.0218);

function tilework() {
  const center = 5.356,
    top = 13.45,
    eave = 8.646;
  const attic = light(center, 4.211, 9.229, 10.968);
  skin(2.829, 7.883, eave, 11.195, clay, [attic]);
  hung(attic, 1890, paint, cream, 4);
  B(2.984, -0.167, 11.131, 7.73, 0.062, 11.211, cream);
  for (const u of [3.217, 4.282, 5.356, 6.417, 7.479]) {
    B(u - 0.033, 0.058, 9.243, u + 0.032, 0.204, 10.991, paint);
    B(u - 0.067, 0.022, 10.936, u + 0.074, 0.157, 11.024, cream);
  }
  for (const s of sides) {
    const a = new V(center + s * 5.387, 0, eave);
    const b = new V(center + s * 2.527, 0, eave);
    const c = b.add(new V(0, 0, 2.552));
    if (s < 0) quad(a, b, c, c, clay);
    else quad(b, a, c, c, clay);
    stroke(a.x + 0.2 * s, -0.431, eave - 0.073, center, top + 0.152, 0.262, paint, 0.433);
    stroke(a.x + 0.19 * s, -0.482, eave - 0.105, center, top + 0.155, 0.062, cream, 0.087);
  }
  triangle(center, 2.527, 0, 11.195, top, clay);
  terracotta(center, eave, top);
  for (const s of sides) {
    const l = center + s * 5.575;
    stroke(l, -0.516, eave - 0.201, center, top + 0.062, 0.052, cream, 0.052);
    stroke(l, -0.409, eave - 0.311, center, top - 0.042, 0.067, wood, 0.257);
    for (let i = 1; i < 12; i++) {
      const t = i / 12;
      const a = new V(l * (1 - t) + center * t, -0.529, (eave - 0.068) * (1 - t) + (top + 0.152) * t);
      rod(a, a.add(new V(0, 0.096, 0)), 0.027, lead, 7);
    }
  }
  B(-0.291, -0.352, 8.475, 11.018, 0.031, 8.695, wood);
  B(-0.281, -0.164, 8.111, 10.991, 0.035, 8.261, ash);
  for (let i = 0; i < 42; i++) {
    const a = 0.072 + i * 0.253;
    B(a, -0.197, 8.324, a + 0.114, 0.024, 8.484, i % 4 === 0 ? ash : wood);
    if (i % 4 === 0) B(a - 0.047, -0.253, 8.16, a + 0.159, 0.044, 8.348, wood);
  }
  gable(center, 5.687, -0.444, 15.33, 8.509, 13.637, slate, shadow, 0.312);
}

function front() {
  west(479.11, 327.405, () => {
    const edges = [
      [0.29, 0],
      [1.509, -0.838],
      [4.169, -0.838],
      [5.73, 0],
    ];
    for (let i = 0; i < 3; i++)
      segment(edges[i], edges[i + 1], (w) => {
        const f = light(w / 2, w - 0.519, 1.596, 4.047);
        range(w, 4.665, clay, [f], 551 + i, paint, ash, 1);
        brownstone(0, w, -0.061, 0.119, 1.092, 4, 371 + i);
        brownstone(0, w, -0.064, 1.097, 1.391, 1, 321 + i);
        modillions(0, w, -0.134, 4.521, i === 1 ? 10 : 5, ash);
        for (const u of [0.129, w - 0.129]) {
          B(u - 0.061, -0.122, 1.482, u + 0.06, 0.037, 4.384, brickArch);
          B(u - 0.097, -0.138, 4.091, u + 0.097, 0.049, 4.198, ash);
        }
        B(-0.009, -0.063, -0.127, w + 0.006, 0.051, 1.078, ash);
        for (const z of [1.231, 1.479, 4.478]) B(-0.032, -0.143, z - 0.089, w + 0.032, 0.053, z + 0.047, sill);
        B(-0.021, -0.083, 4.611, w + 0.021, 0.054, 4.702, lead);
      });
    // Sloping top of the canted bay, returned into the west wall.
    for (let j = 0; j < 3; j++) {
      const [u, a] = edges[j],
        [v, b] = edges[j + 1];
      const t = new V(u, a, 4.704),
        p = new V(v, b, 4.704),
        r = new V(v, 0.042, 4.849),
        d = new V(u, 0.042, 4.849);
      quad(t, p, r, d, lead);
      for (let k = 0; k < 4; k++) {
        const g = t.add(p.sub(t).scale(k / 4)),
          h = d.add(r.sub(d).scale(k / 4));
        rod(g, h, 0.018, shadow, 5);
      }
    }
    panel(-0.009, 0.293, 0, -0.073, 4.759, clay);
    const right = light(8.253, 1.808, 1.589, 3.162, 0.904);
    skin(5.73, 10.695, -0.137, 4.664, clay, [right]);
    hung(right, 336, paint, brickArch, 1);
    hood(right);
    B(5.734, -0.041, -0.079, 10.697, 0.146, 1.076, ash);
    brownstone(5.717, 10.714, -0.042, 0.126, 1.319, 5, 416);
    B(5.702, -0.135, 1.323, 10.727, 0.089, 1.459, sill);
    const high = [
      light(2.569, 1.615, 5.039, 6.899, 0.799),
      light(4.813, 1.099, 5.039, 6.507),
      light(8.263, 1.916, 5.039, 6.756, 0.83),
    ];
    skin(0, 10.695, 4.657, 8.656, clay, high);
    for (const [j, f] of high.entries()) {
      hung(f, 993 + j, paint, j === 1 ? ash : brickArch, j === 2 ? 2 : 1);
      if (j !== 1) hood(f);
    }
    B(-0.034, -0.128, 4.832, 10.74, 0.057, 4.966, ash);
    bracket(0.239, -1);
    bracket(10.418, 1);
    modillions(-0.171, 10.894, -0.342, 8.591, 33, wood);
    leaders(10.514, -0.14, 8.39);
    tilework();
  });
  hedge(479.837, 484.792, 315.4, 7899, 0.54);
  west(477.289, 326.631, () => hedge(0, 8.706, 0, 2167, 0.645));
}

function garden() {
  south(479.11, 316.71, () => {
    const lower = light(3.358, 1.072, 1.519, 3.606, 0.122);
    const holes = [lower, light(7.161, 0.953, 2.145, 3.054), light(9.667, 1.136, 5.112, 7.303, 0.102)];
    const opening = light(3.337, 4.194, 4.561, 7.971);
    skin(0, 10.714, -0.173, 8.636, clay, [...holes, opening]);
    holes.forEach((f, i) => hung(f, 62321 + i, paint, ash));
    for (const z of [1.303, 4.757]) B(0.016, -0.094, z, 10.717, 0.023, z + 0.14, sill);
    B(0, -0.029, 0.035, 10.712, 0.04, 1.112, ash);
    brownstone(0, 9.79, -0.032, 0.114, 1.262, 5, 812);
    leaders(0.307, -0.179, 8.461);
    modillions(-0.132, 10.536, -0.243, 8.483, 32, wood);
    // Suspended oriel. The outer two panes sit on chamfered cheeks.
    const path = [
      [1.247, 0],
      [1.959, -0.997],
      [4.709, -0.997],
      [5.431, 0],
    ];
    for (let i = 0; i < 3; i++)
      segment(path[i], path[i + 1], (w) => {
        const f = light(w / 2, w - 0.213, 5.188, 7.49);
        range(w, 8.006, paint, [f], 2991 + i, paint, cream, i === 1 ? 3 : 1, 4.504);
        oriel(w, i === 1 ? 3 : 1);
      });
    B(1.823, -0.977, 4.016, 4.801, 0.17, 4.173, walnut);
    B(1.694, -1.026, 7.937, 4.902, 0.089, 8.096, lead);
    for (const u of [2.123, 4.595]) {
      rod(new V(u, -0.064, 3.594), new V(u, -0.921, 4.053), 0.073, wood, 6);
      B(u - 0.122, -0.152, 3.389, u + 0.122, 0.051, 4.16, ash);
    }
    const dormer = light(7.25, 1.214, 8.92, 10.065);
    skin(6.411, 8.089, 8.528, 10.312, wood, [dormer], 0.227);
    hung(dormer, 541, paint, cream, 2, 0.227, 0.895);
    triangle(7.25, 0.848, 0.218, 10.301, 11.147, clay);
    for (const s of sides) {
      const x = 7.25 + s * 0.839;
      const a = new V(x, 0.224, 8.523),
        b = new V(x, 0.224, 10.299),
        c = new V(x, 1.82, 10.299);
      quad(a, b, c, c, slate);
      stroke(7.25, 0.062, 11.187, x, 10.185, 0.153, cream, 0.197);
      stroke(7.25, 0.021, 11.196, x, 10.203, 0.053, paint, 0.155);
      rod(a, c, 0.045, lead, 5);
    }
    gable(7.25, 0.936, 0.104, 3.352, 10.191, 11.291, slate, walnut);
  });
}

function missionaryWing() {
  west(488.87, 316.819, () => {
    const h = missionsFlight.base + missionsFlight.rise * missionsFlight.count;
    const entry = light(1.639, 1.71, h, 2.998, 0.943, true);
    const mullions = [3.134, 3.713, 4.292, 4.871].map((x) => light(x, 0.415, 1.978, 3.707));
    skin(0, 5.477, -0.17, 4.629, clay, [entry, ...mullions]);
    missionDoor(entry);
    brownstone(2.679, 5.47, -0.049, 0.167, 1.281, 4, 928);
    for (const z of [1.278, 1.763, 3.917, 4.013, 4.556]) {
      B(z < 3.9 ? 2.632 : -0.032, -0.153, z, 5.524, 0.066, z + 0.069, linen);
    }
    for (let i = 0; i < 5; i++) {
      const t = 2.845 + i * 0.579;
      B(t - 0.074, -0.146, 1.793, t + 0.074, 0.122, 3.962, linen);
      B(t - 0.086, -0.188, 3.78, t + 0.086, 0.012, 3.912, cream);
    }
    for (const [i, f] of mullions.entries()) hung(f, 10581 + i, wood, ash);
    B(-0.076, -0.124, 4.115, 5.581, 0.071, 4.627, ash);
    inscription('CANADIAN SCHOOL OF MISSIONS', 0.296, -0.132, 4.262, 4.877, 0.176, linen);
    B(-0.151, -0.193, 4.598, 5.618, 1.018, 4.755, linen);
    const lancets = [1.117, 2.869, 4.563].map((x) => light(x, 0.52, 5.316, 6.973, 0.369, true));
    skin(0, 5.477, 4.719, 8.624, wing, lancets, 0.897);
    lancets.forEach((f, i) => {
      hung(f, 2879 + i, lead, linen, 1, 0.897);
      arch(f.x, 0.783, f.z, f.r + 0.144, f.rise + 0.148, 0.036, 0.175, cream, true, 14);
      for (const s of sides) {
        const u = f.x + s * (f.r + 0.081);
        for (let j = 0; j < 5; j++)
          B(u - 0.062, 0.817, 5.321 + 0.329 * j, u + 0.061, 0.887, 5.642 + 0.329 * j, j % 2 ? cream : linen);
      }
    });
    for (let j = 0; j < 7; j++) B(0.184 + 0.713 * j, -0.076, 4.764, 0.201 + 0.713 * j, 0.881, 4.788, lead);
    B(-0.019, 0.763, 8.286, 5.482, 0.921, 8.417, linen);
    modillions(0, 5.498, 0.707, 8.506, 21, lead);
    gable(2.741, 3.068, 0.754, 5.397, 8.532, 11.121, slate, lead);
    triangle(2.737, 2.739, 0.895, 8.615, 11.042, wing);
    emitter(new V(1.679, -0.137, 3.35), 3.173, 0.47, 0xffc576);
  });
  south(488.87, 311.342, () => {
    const f = light(3.548, 1.887, 5.019, 7.461, 1.117, true);
    const base = [
      light(2.89, 0.588, 1.451, 3.539),
      light(3.648, 0.588, 1.451, 3.539),
      light(4.406, 0.588, 1.451, 3.539),
    ];
    skin(0.898, 5.47, -0.16, 8.627, wing, [f, ...base]);
    panel(-0.013, 0.898, 0, 0.037, 4.724, wing);
    for (const [i, u] of base.entries()) hung(u, 978 + i, lead, linen);
    hung(f, 7413, iron, linen, 3);
    for (let j = 0; j < 8; j++) panel(2.749, 4.35, 0.142, 5.138 + 0.291 * j, 5.156 + 0.291 * j, iron);
    for (const s of sides) {
      for (const t of [0.322, 0.647]) {
        const u = f.x + s * t;
        const r = f.r - 0.06;
        stroke(
          u,
          0.111,
          7.449,
          u,
          7.461 + (f.rise - 0.06) * Math.sqrt(((1 - t / r) * (3 + t / r)) / 3),
          0.041,
          linen,
          0.077,
        );
      }
    }
    arch(f.x, -0.112, f.z, f.r + 0.107, f.rise + 0.107, 0.07, 0.166, linen, true, 22);
    brownstone(0.119, 5.443, -0.019, 0.124, 1.244, 4, 427);
    chimney(1.493, 0.118, 0, 12.999, 0.934, wing, 0, 'mission');
    for (const [z, h, y, m] of [
      [3.843, 0.087, -0.176, linen],
      [4.017, 0.048, -0.119, ash],
      [4.891, 0.082, -0.161, linen],
    ]) {
      B(1.947, y, z, 5.493, 0.103, z + h, m);
    }
    leaders(5.183, -0.164, 8.293);
    B(0.606, -0.339, 7.351, 2.278, 0.122, 7.524, linen);
  });
  steps(missionsFlight, ash);
  apron(478.652, 307.039, 489.241, 311.239, 0.159, 1.38);
  apron(484.857, 311.238, 489.168, 316.57, 0.158, 1.38);
}

function northWall() {
  north(494.051, 327.405, () => {
    const hall = light(9.091, 1.573, 2.91, 6.172, 0.78);
    const lights = [1.722, 4.314, 6.56, 11.953, 13.798].flatMap((x) => [
      light(x, 1.156, 1.548, 3.991, 0.134),
      light(x, 1.134, 5.203, 7.413, 0.154),
    ]);
    const door = light(1.722, 1.134, 4.879, 7.345);
    lights.splice(1, 1, door);
    skin(0, 14.941, -0.163, 8.644, clay, [hall, ...lights]);
    hung(hall, 732, wood, brickArch, 2);
    hood(hall);
    lights.forEach((f, i) => (f === door ? escapeDoor(f) : hung(f, 3391 + i, shadow, brickArch)));
    brownstone(0, 14.941, -0.094, 0.18, 1.246, 4, 213);
    modillions(-0.037, 14.964, -0.24, 8.454, 44, wood);
    B(0, -0.093, 0.043, 14.941, 0.041, 1.223, ash);
    B(0.037, -0.077, 4.697, 8.16, 0.048, 4.802, sill);
    B(10.146, -0.077, 4.697, 14.947, 0.048, 4.802, sill);
    B(0.032, -0.197, 8.283, 14.945, 0.012, 8.431, wood);
    for (const x of [0.31, 5.46, 10.627, 14.692]) leaders(x, -0.137, 8.36);
  });
  east(494.051, 311.352, () => {
    panel(0, 16.079, 0, -0.13, 8.799, wing);
    triangle(10.704, 5.341, 0, 8.58, 13.523, clay);
    triangle(2.714, 2.761, 0, 8.581, 11.028, wing);
  });
  // Painted steel escape stair in the slot immediately south of the
  // clearance sign. The upper landing returns to the east wall.
  const westEnd = 486.812,
    edge = 327.614,
    rise = 4.696 / 22,
    run = 0.224;
  for (let i = 0; i < 22; i++) {
    const x = westEnd + i * run,
      z = 0.16 + rise * (i + 1);
    B(x, edge, z - 0.055, x + run + 0.008, edge + 1.072, z, iron);
    for (const y of [edge, edge + 1.063]) {
      B(x + 0.036, y - 0.011, z - 0.067, x + 0.054, y + 0.019, z + 0.963, iron);
      B(x + 0.039, y - 0.018, z + 0.816, x + 0.064, y + 0.036, z + 0.862, lead);
    }
    if (i % 3 === 0)
      for (const y of [edge, edge + 1.063])
        B(x + 0.099, y - 0.016, z - 0.069, x + 0.135, y + 0.02, z + 1.027, shadow);
  }
  for (const y of [edge, edge + 1.063]) {
    const a = new V(westEnd, y, 0.217),
      b = new V(westEnd + run * 22, y, 4.914);
    for (const h of [0, 0.929, 1.108]) {
      const d = new V(0, 0, h);
      rod(a.add(d), b.add(d), h ? 0.034 : 0.09, iron, 5);
    }
    if (y > 328) rod(new V(491.748, y, 6.016), new V(493.822, y, 6.016), 0.033, iron, 6);
  }
  B(491.658, 327.396, 4.738, 493.845, 328.764, 4.878, iron);
  for (let i = 0; i < 8; i++) B(491.791 + 0.283 * i, 328.641, 4.825, 491.822 + 0.283 * i, 328.696, 6.021, iron);
  for (const x of [491.867, 493.741]) rod(new V(x, 327.447, 3.804), new V(x, 328.589, 4.767), 0.038, iron, 5);
  block(486.812, 327.591, 489.051, 328.713);
  for (const t of [5.812, 6.017]) rod(new V(493.8, 327.456, t), new V(493.8, 328.731, t), 0.034, iron, 6);
  for (let j = 0; j < 6; j++) B(493.786, 327.518 + 0.206 * j, 4.861, 493.827, 327.551 + 0.206 * j, 6.016, iron);
  chimney(490.587, 322.876, 11.666, 14.371, 0.85, clay, 2, 'rear');
}

export function downeyHouse() {
  group('John Downey House / 97 St George and School of Missions');
  front();
  garden();
  missionaryWing();
  northWall();
}
