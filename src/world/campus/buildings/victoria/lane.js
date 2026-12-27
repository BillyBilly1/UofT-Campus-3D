// #201 832–884 s. Inlay along the surveyed elbow between the east
// houses and Rowell. Clip the outer tiles at each straight curb.
import { v, B, M, ring, pole, X, Z, quad, span } from './stone.js';
import { Dice } from '../design.js';
import { ObjectValue, objects } from '../../../../simulation/campus/trail-grade.js';
import { Tree } from '../../landscape/grove.js';
import { block } from '../../../../engine/geometry/context.js';

const curb = new M(0xb0a799, 0.0214),
  mortar = new M(0x777373, 0.0214),
  racks = new M(0x888987, 0.48);
const pavers = [0x98948e, 0x9e9993, 0xa39c95, 0xa09994, 0x98928a].map((c) => new M(c, 0.0212));
function paving(a, b, width, turn = 0) {
  span(a, b, (w) => {
    const r = 0.182,
      pitch = Math.sqrt(3) * r,
      d = new Dice(64398),
      left = -width * 0.5,
      right = width * 0.5;
    B(0, left, 0.083, w, right, 0.184, mortar);
    for (const y of [left - 0.031, right + 0.032]) B(-0.089, y - 0.042, 0.087, w + 0.088, y + 0.041, 0.207, curb);
    for (let i = 0; i * r * 1.5 <= w + r; i++) {
      const x = i * r * 1.5;
      for (let y = left + (i % 2) * pitch * 0.5; y < right + r; y += pitch) {
        const mat = d.pick(pavers);
        const p = (j) => {
          const t = (j * Math.PI) / 3;
          return v(
            Math.max(0, Math.min(w, x + (r - 0.004) * Math.cos(t))),
            Math.max(left, Math.min(right, y + (r - 0.004) * Math.sin(t))),
            0.189 + turn,
          );
        };
        if (x < r || x > w - r || y < left + r || y > right - r) continue;
        quad(p(0), p(1), p(2), p(3), mat);
        quad(p(3), p(4), p(5), p(0), mat);
      }
    }
  });
}
export function eastPath() {
  paving([1139.476, 374.099], [1139.925, 419.814], 3.957);
  paving([1139.919, 419.819], [1136.188, 425.348], 3.415, 0.002);
  paving([1136.193, 425.327], [1136.327, 448.557], 2.883, 0.004);
  // Two short links at the elbow and landings of the stair bays.
  B(1137.673, 418.588, 0.074, 1141.412, 420.918, 0.183, curb);
  B(1134.933, 423.941, 0.073, 1137.942, 426.708, 0.18, curb);
  for (const y of [396.141, 413.151]) B(1134.411, y - 1.433, 0.074, 1138.036, y + 1.439, 0.191, curb);
  B(1134.953, 383.737, 0.094, 1137.846, 390.076, 0.199, curb);
  for (let i = 0; i < 5; i++) {
    const y = 384.527 + i * 1.173;
    pole(1136.934, y, 0.175, 1.013, 0.035, racks, 7);
    ring(v(1136.934, y, 0.626), X, Z, 0.347, 0.028, racks, 14);
  }
  for (const [x, y] of [
    [1139.71, 390.831],
    [1139.869, 405.591],
    [1136.247, 435.718],
  ]) {
    B(x - 0.185, y - 0.172, 0.189, x + 0.181, y + 0.172, 0.211, new M(0x555254, 0.318));
    for (let i = 0; i < 7; i++)
      B(x - 0.156 + i * 0.049, y - 0.154, 0.209, x - 0.144 + i * 0.049, y + 0.158, 0.218, racks);
  }
  const seat = (x, y, s) => {
    objects.push(new ObjectValue(11, x, y, 0.133, -s * Math.PI * 0.5, 2, 1));
    block(x - 0.27, y - 0.933, x + 0.27, y + 0.938);
  };
  for (const y of [391.696, 394.124]) seat(1137.086, y, -1);
  for (const y of [403.56, 405.893, 408.461]) seat(1142.392, y, 1);
  seat(1120.101, 374.477, 1);
  seat(1120.072, 361.917, 1);
  block(1136.648, 384.279, 1137.159, 389.44);
  // Existing tree and bicycle-stand instances avoid the new stonework.
  for (const o of objects) {
    if (o.x < 1133 || o.x > 1149 || o.y < 370 || o.y > 439) continue;
    if (o.tag === 1 && Math.abs(o.y - 376.26) < 0.016) o.x = 1135.511;
    if (o.tag === 1 && Math.abs(o.y - 400.27) < 0.016) o.x = 1145.24;
    if (o.tag === 12 && Math.abs(o.y - 385) < 0.015) {
      o.x = 1135.491;
      o.y = 384.544;
      o.yaw = 0;
    }
    if ((o.tag === 4 || o.tag === 5) && o.y > 429 && o.y < 436) o.x = o.x < 1136 ? 1134.294 : 1138.395;
  }
}

export function eastHedges(g, types) {
  const d = new Dice(113378);
  for (const [x, a, b, h] of [
    [1135.827, 377.266, 383.492, 0.954],
    [1135.633, 390.96, 394.177, 1.337],
    [1136.452, 397.877, 402.106, 0.871],
    [1136.427, 402.888, 411.318, 1.07],
    [1135.634, 415.305, 418.664, 0.887],
    [1134.309, 425.816, 442.468, 1.118],
    [1138.411, 430.752, 441.889, 0.559],
    [1142.685, 396.348, 402.14, 1.064],
    [1142.831, 409.943, 416.377, 0.882],
    [1150.659, 385.337, 427.658, 0.825],
  ])
    for (let y = a; y <= b; y += 0.818) {
      const p = v(x + d.sample(-0.073, 0.079), y, 0.097);
      g.placements.push(new Tree(types[d.next() % 2], p, Math.PI * 0.5, 0.924, d.sample(1.87, 2.11) * h, 23));
    }
}
