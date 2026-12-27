// 89 St George. The SW drum, the open belvedere on the SE veranda
// and the low apsidal annex are three separate structures, not roof caps.
import { faceBrick } from '../../../../engine/materials/masonry.js';
import { turretTiles, drumCourse, gableTile, barge, porchArch } from './newman-tiles.js';
import { brownstone, modillions, leaders } from './george-carving.js';
import { M, group, block } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { matthewsFlight } from '../../../../simulation/campus/robarts-george.js';
import { B, rod, quad } from '../../core/geometry.js';
import { light, arch, skin, pane, panel, stroke, sides, steps, hedge } from '../circle-west-masonry.js';
import { inscription } from '../../../chinatown/buildings/dundas-inscriptions.js';
import { emitter } from '../design.js';
import {
  shadow,
  slate,
  sill,
  sandstone,
  lamp,
  walnut,
  lead,
  cream,
  west,
  south,
  north,
  east,
  segment,
  range,
  hung,
  gable,
  triangle,
  chimney,
  apron,
} from './george-craft.js';

const clay = new M(0xb35c39, faceBrick);
const red = new M(0x9f4f34, faceBrick);
const terra = new M(0xb36448, 0.0212);
const rust = new M(0x79594b, 0.0216);
const copper = new M(0x669681, 0.284);
const tile = new M(0x754037, 0.215);

function frustum(x, y, a, b, r, R, paint, n = 32) {
  rod(new V(x, y, a), new V(x, y, b), r, paint, n, R);
}

// Open the drum at the three lines of sight from St George and Hoskin.
// Short infill chords on either side retain the round piers at the corners.
function cornerTower() {
  const x = 482.22,
    y = 254.62,
    r = 2.442;
  const pt = (a) => [x + r * Math.cos(a), y + r * Math.sin(a)];
  const dz = [0.02, 4.63, 8.84, 12.19];
  const tower = (z, h, radius, paint, end = radius) => frustum(x, y, z, h, radius, end, paint);
  for (let j = 0; j < 8; j++) {
    const a = (j * Math.PI) / 4;
    const front = j === 4 || j === 5 || j === 6;
    for (let i = -1; i <= 1; i++) {
      const l = i < 0 ? -Math.PI / 8 : i ? 0.257 : -0.257;
      const u = i < 0 ? -0.257 : i ? Math.PI / 8 : 0.257;
      segment(pt(a + l), pt(a + u), (w) => {
        if (i || !front) {
          panel(0, w, 0, -0.18, 4.63, rust);
          panel(0, w, 0, dz[2], dz[3], red);
          panel(0, w, 0, dz[1], dz[2], clay);
          if (i) {
            for (const z of [4.334, 5.084, 7.438, 8.771, 11.063])
              brownstone(0, w, -0.023, z, z + 0.267, 1, Math.round(a * 100 + z * 790 + i));
          }
          return;
        }
        const windows = [
          light(w / 2, 1.116, 1.53, 3.89),
          light(w / 2, 1.142, 5.43, 7.65),
          light(w / 2, 1.129, 9.23, 11.22),
        ];
        windows.forEach((f, n) => {
          skin(0, w, dz[n], dz[n + 1], n ? clay : rust, [f]);
          hung(f, 211 * j + n, shadow, n ? red : rust, 1, 0, 1.21);
        });
      });
    }
  }
  // The rough lower piers are expressed as short stone courses.
  for (let i = 0; i < 24; i++) {
    const a = ((i + 0.5) * Math.PI) / 12;
    if (i < 6 || i > 20) continue;
    const left = pt(a - Math.PI / 24),
      right = pt(a + Math.PI / 24);
    segment(left, right, (w) => {
      for (let j = 0; j < 17; j++) {
        if (j > 3 && j < 15 && (i % 3 === 0 || i % 3 === 2)) continue;
        const z = 0.491 + j * 0.231;
        B(0.008, -0.062 - (j % 4) * 0.006, z, w - 0.007, 0.041, z + 0.199, (i + j) % 4 === 0 ? sill : rust);
      }
    });
  }
  tower(-0.17, 0.51, 2.526, rust);
  for (const z of [0.5, 1.37, 4, 4.58, 5.29, 7.68, 9.11, 11.31]) tower(z - 0.079, z + 0.068, 2.505, sill);
  for (const z of [7.9, 11.39]) {
    tower(z, z + 0.34, 2.488, terra);
    drumCourse(x, y, z, 2.497);
  }
  for (const z of [8.51, 11.91]) {
    tower(z - 0.21, z, 2.442, walnut, 2.638);
    tower(z, z + 0.149, 2.685, shadow);
    tower(z + 0.15, z + 0.222, 2.593, lead);
  }
  // Overlapping courses, with a separate oxidised copper finial.
  for (let i = 0; i < 24; i++) {
    const z = 12.08 + i * 0.16,
      R = 2.689 - 0.086 * i;
    tower(z, z + 0.169, R, i % 3 === 1 ? new M(0xa14e45, 0.21) : tile, R - 0.102);
  }
  turretTiles(x, y);
  tower(15.91, 17.14, 0.668, copper, 0.116);
  for (let i = 0; i < 3; i++) tower(16.1 + 0.318 * i, 16.17 + 0.318 * i, 0.62 - 0.144 * i, copper);
  tower(17.09, 17.47, 0.104, copper, 0.058);
  tower(17.45, 17.59, 0.132, lead, 0.015);
}

// The brick porch is recessed behind a round arch. Its woodwork and
// fanlight are behind the landing, not across the foot of the steps.
function porch() {
  const z = matthewsFlight.base + matthewsFlight.count * matthewsFlight.rise;
  const door = light(3.27, 2.824, z, 3.012, 1.382);
  skin(0, 4.916, -0.167, 4.93, clay, [door]);
  B(0, -0.081, 0.012, 1.845, 0.04, 1.278, rust);
  brownstone(0, 1.841, -0.084, 0.103, 1.259, 5, 2361);
  porchArch(door.x, door.z, door.r, door.rise);
  // The intrados is recessed almost a metre and a half behind the arch.
  for (let k = 1; k < 8; k++)
    arch(door.x, 0.038 + 0.181 * k, door.z, door.r - 0.026, door.rise - 0.026, 0.027, 0.041, rust, false, 24);
  for (const s of sides) {
    const u = door.x + s * (door.r + 0.147);
    brownstone(u - 0.283, u + 0.283, -0.334, 0.131, z + 0.186, 5, 1096 + s);
    for (let i = 0; i < 6; i++) {
      const x = door.x + s * (0.107 + i * 0.172);
      B(x - 0.037, 1.422, z + 0.159, x + 0.037, 1.538, 3.103, walnut);
    }
  }
  arch(door.x, -0.106, door.z, door.r, door.rise, 0.251, 1.694, sandstone, false, 26, sill);
  arch(door.x, -0.167, door.z, door.r + 0.231, door.rise + 0.231, 0.065, 0.214, rust, false, 26);
  for (let i = 1; i < 19; i++) {
    const a = (i * Math.PI) / 19;
    stroke(
      door.x + door.r * Math.cos(a),
      -0.118,
      door.z + door.rise * Math.sin(a),
      door.x + (door.r + 0.226) * Math.cos(a),
      door.z + (door.rise + 0.226) * Math.sin(a),
      0.027,
      rust,
    );
  }
  for (const s of sides) {
    const m = door.x + (door.r + 0.145) * s;
    B(m - 0.15, -0.158, z - 0.01, m + 0.15, 1.628, door.z, rust);
    B(m - 0.294, -0.332, 0.092, m + 0.294, 0.33, z + 0.23, rust);
    B(m - 0.227, -0.263, door.z - 0.143, m + 0.227, 0.28, door.z + 0.045, sandstone);
    rod(new V(m, -0.253, z), new V(m, -0.253, 2.92), 0.134, sandstone, 10);
  }
  B(1.761, 1.58, z, 4.812, 1.732, 4.491, walnut);
  const transom = light(3.27, 2.38, 3.235, 3.244, 0.823);
  pane(transom, 1.544, new M(0x947343, -1.42));
  for (let j = 1; j <= 5; j++) {
    const a = (j * Math.PI) / 6;
    stroke(3.27, 1.513, 3.245, 3.27 + 1.173 * Math.cos(a), 3.245 + 0.826 * Math.sin(a), 0.047, shadow);
  }
  for (const c of [2.782, 3.758]) {
    B(c - 0.446, 1.507, z, c + 0.446, 1.621, 3.219, walnut);
    for (const h of [z + 0.17, z + 0.878]) {
      B(c - 0.357, 1.482, h, c + 0.357, 1.52, h + 0.59, shadow);
      B(c - 0.288, 1.447, h + 0.049, c + 0.288, 1.476, h + 0.535, walnut);
    }
    const k = c + (c > 3 ? -0.385 : 0.385);
    rod(new V(k, 1.393, z + 0.823), new V(k, 1.393, z + 1.173), 0.031, new M(0xc49856, 0.461), 6);
  }
  B(3.174, 0.647, 3.923, 3.366, 0.845, 4.216, lamp);
  for (const x of [3.159, 3.373])
    for (const y of [0.632, 0.848]) B(x - 0.012, y - 0.012, 3.881, x + 0.012, y + 0.012, 4.233, shadow);
  for (const h of [3.882, 4.22]) B(3.129, 0.594, h, 3.412, 0.881, h + 0.039, lead);
  rod(new V(3.269, 0.744, 4.243), new V(3.269, 0.744, 4.482), 0.023, shadow, 6);
  emitter(new V(3.27, 0.73, 3.84), 4.24, 0.79, 0xffcf93);
}

function balcony() {
  const x = 5.015;
  B(-0.168, -0.826, 8.626, 10.133, 2.02, 9.067, terra);
  B(-0.176, -0.865, 9.062, 10.145, 0.337, 9.15, shadow);
  B(-0.155, -0.857, 8.564, 10.151, 0.306, 8.652, walnut);
  const rear = light(x, 2.721, 9.21, 11.04);
  skin(2.15, 7.88, 8.89, 11.187, red, [rear], 1.993);
  triangle(x, 3.281, 1.993, 11.147, 14.09, walnut);
  hung(rear, 8341, walnut, rust, 3, 1.993);
  for (const s of sides) {
    const edge = x + s * 2.795;
    B(edge - 0.075, 0, 8.963, edge + 0.074, 2, 11.134, walnut);
    const u = x + 2.31 * s;
    for (const [a, b, r] of [
      [9.033, 9.49, 0.111],
      [9.49, 10.94, 0.081],
      [10.94, 11.12, 0.151],
    ])
      rod(new V(u, -0.113, a), new V(u, -0.113, b), r, shadow, 8);
    stroke(u, -0.127, 10.42, u + s * 0.651, 11.069, 0.104, walnut, 0.098);
  }
  B(0.211, -0.363, 9.612, 9.779, -0.141, 9.711, walnut);
  for (let i = 0; i < 39; i++) B(0.345 + i * 0.245, -0.344, 9.051, 0.378 + i * 0.245, -0.267, 9.649, shadow);
  B(1.747, -0.213, 10.957, 8.293, -0.025, 11.18, walnut);
  triangle(x, 3.195, -0.05, 11.146, 13.965, clay);
  gableTile(x, 3.195, -0.05, 11.146, 13.965);
  barge(x, 5.166, -0.597, 8.79, 14.08);
  modillions(0.016, 9.996, -0.812, 8.69, 32);
  for (let j = 0; j < 30; j++) {
    const u = 0.164 + j * 0.334;
    B(u, -0.869, 8.783, u + 0.062, -0.814, 9.031, j % 4 === 0 ? red : clay);
  }
  for (const s of sides) {
    const p = new V(x + 5.166 * s, -0.252, 8.79),
      q = new V(x, -0.252, 14.08);
    const inner = p.add(q.sub(p).scale(0.428));
    const p2 = p.add(new V(0, 2.243, 0));
    const q2 = inner.add(new V(0, 2.243, 0));
    quad(p2, q2, new V(q2.x, q2.y, p.z), new V(q2.x, q2.y, p.z), red);
    stroke(p.x, -0.544, p.z, q.x, q.z, 0.32, walnut, 0.329);
    for (let j = 1; j < 27; j++) {
      const k = p.add(q.sub(p).scale(j / 27));
      B(k.x - 0.064, -0.573, k.z - 0.064, k.x + 0.064, -0.539, k.z + 0.065, shadow);
    }
  }
  gable(x, 5.358, -0.497, 8.656, 8.724, 14.225);
}

function stGeorge() {
  west(480.07, 268.65, () => {
    porch();
    const forward = [light(1.427, 1.206, 5.327, 7.526), light(3.762, 1.035, 5.327, 7.526)];
    skin(0, 4.916, 4.93, 8.77, red, forward);
    forward.forEach((f, i) => hung(f, 250 + i, shadow));
    // Canted two-storey bay and block quoins.
    const foot = [
      [4.916, 0],
      [6.057, -0.694],
      [8.237, -0.694],
      [9.423, 0],
    ];
    for (let i = 0; i < 3; i++)
      segment(foot[i], foot[i + 1], (w) => {
        const lights = [light(w / 2, w - 0.462, 1.616, 3.966), light(w / 2, w - 0.462, 5.312, 7.554)];
        range(w, 8.75, clay, lights, 345 + i * 3, shadow, rust, 1);
        B(0, -0.039, 0.056, w, 0.112, 1.404, rust);
        brownstone(0, w, -0.041, 0.134, 1.383, 5, 2798 + i);
        brownstone(0, w, -0.074, 4.483, 5.057, 2, 9982 + i);
        modillions(0, w, -0.155, 8.421, Math.ceil(w / 0.293));
        for (const h of [1.437, 4.301, 5.158, 7.717]) B(-0.019, -0.114, h, w + 0.019, 0.058, h + 0.115, sandstone);
      });
    const pair = [light(10.426, 1.086, 1.526, 3.872), light(10.426, 1.086, 5.31, 7.6)];
    skin(9.423, 12.586, -0.18, 8.77, clay, pair);
    pair.forEach((f, i) => hung(f, 518 + i));
    for (const x of [0.339, 4.926, 9.437]) {
      B(x - 0.125, -0.298, 8.098, x + 0.125, 0.067, 8.714, walnut);
      stroke(x - 0.26, -0.302, 8.541, x + 0.25, 8.106, 0.173, walnut, 0.208);
    }
    for (const z of [1.401, 4.251, 5.177, 7.746]) {
      B(0, -0.096, z, 1.72, 0.03, z + 0.159, sandstone);
      if (z > 4.3) B(1.72, -0.096, z, 5.01, 0.03, z + 0.159, sandstone);
      B(9.31, -0.096, z, 11.66, 0.03, z + 0.159, sandstone);
    }
    B(9.329, -0.055, 0.02, 11.733, 0.027, 1.315, rust);
    brownstone(9.325, 11.732, -0.056, 0.153, 1.297, 5, 1111);
    leaders(0.197, -0.221, 8.647);
    leaders(9.746, -0.239, 8.543);
    balcony();
    // Short pitched return between the gabled overhang and round tower.
    const a = new V(9.223, -0.267, 8.752),
      b = new V(13.779, -0.267, 8.752);
    const rise = new V(0, 4.656, 2.262);
    quad(a, b, b.add(rise), a.add(rise), slate);
    for (let j = 1; j < 7; j++) {
      const u = a.add(rise.scale(j / 7)),
        v = b.add(rise.scale(j / 7));
      rod(u, v, 0.027, shadow, 4);
    }
    B(9.102, -0.286, 8.542, 13.728, 0.071, 8.773, shadow);
    B(9.283, -0.182, 8.377, 13.461, 0.064, 8.567, walnut);
    for (const x of [0.119, 9.333]) {
      rod(new V(x, -0.173, 0.427), new V(x, -0.173, 8.536), 0.051, lead, 6);
      for (const z of [1.348, 4.231, 7.903]) B(x - 0.073, -0.241, z, x + 0.075, 0.033, z + 0.079, shadow);
    }
  });
  steps(matthewsFlight, sill);
  apron(470.733, 263.743, 476.368, 267.03, 0.165, 1.397);
  for (const y of [263.619, 267.141]) {
    B(476.263, y - 0.133, 0.098, 479.809, y + 0.143, 0.651, rust);
    B(478.179, y - 0.143, 0.536, 480.131, y + 0.138, 1.367, rust);
    rod(new V(476.359, y, 1.202), new V(478.406, y, 2.124), 0.04, lead, 7);
    for (const x of [476.359, 478.406])
      rod(new V(x, y, 0.646), new V(x, y, x > 477 ? 2.124 : 1.202), 0.042, lead, 7);
  }
}

function hoskinBay() {
  south(484.288, 254.062, () => {
    const lights = [light(1.612, 1.19, 5.865, 7.391)];
    range(3.73, 8.799, red, lights, 721, shadow, sandstone, 1);
    for (const z of [1.313, 4.399, 5.128, 7.852]) B(0, -0.106, z, 3.825, 0.06, z + 0.182, sandstone);
    B(0, -0.043, 0.048, 3.746, 0.058, 1.277, rust);
    brownstone(0, 3.746, -0.047, 0.132, 1.284, 5, 1441);
    brownstone(0, 3.746, -0.107, 4.438, 4.884, 2, 3472);
    modillions(0, 3.743, -0.156, 8.604, 15);
    // This blind panel carries the carved relief below the shallow hood.
    B(0.947, -0.079, 1.427, 2.281, 0.039, 4.019, red);
    B(1.072, -0.103, 1.537, 2.148, -0.05, 3.917, terra);
    for (let i = 0; i < 4; i++) {
      const h = 1.826 + i * 0.565;
      for (const s of sides) {
        stroke(1.611, -0.121, h - 0.244, 1.611 + s * 0.413, h - 0.017, 0.056, red);
        stroke(1.611 + s * 0.413, -0.121, h - 0.017, 1.611, h + 0.199, 0.061, red);
        stroke(1.612 + s * 0.241, -0.125, h - 0.25, 1.612 - s * 0.241, h + 0.226, 0.035, sandstone);
      }
    }
    triangle(1.612, 1.008, -0.11, 4.011, 4.529, shadow);
    for (const s of sides) stroke(1.612 + s * 1.021, -0.18, 4.002, 1.612, 4.55, 0.083, lead, 0.139);
    B(0.684, -0.148, 4.003, 2.54, 0.017, 4.125, lead);
  });
  const path = [
    [488.018, 254.082],
    [488.018, 252.3],
    [489.032, 251.765],
    [492.008, 251.765],
    [493.177, 252.3],
  ];
  for (let i = 0; i < 4; i++)
    segment(path[i], path[i + 1], (w) => {
      const lights = [light(w / 2, w - 0.448, 1.573, 3.942), light(w / 2, w - 0.448, 5.272, 7.691)];
      range(w, 8.843, clay, lights, 3425 + i * 7, shadow, red, i === 2 ? 3 : 1);
      brownstone(0, w, -0.023, 0.113, 1.324, 5, i + 7732);
      brownstone(0, w, -0.028, 4.294, 4.876, 2, i + 1127);
      for (const h of [1.336, 4.099, 4.904, 7.753]) B(-0.015, -0.111, h, w + 0.015, 0.074, h + 0.153, sandstone);
    });
  south(490.552, 251.772, () => {
    const f = light(0, 2.869, 9.276, 10.665);
    // Fit the return below the slate soffit, including the sloping
    // shoulders either side of the attic. No rectangle crosses the rake.
    const high = 10.714,
      half = 1.708;
    skin(-half, half, 8.584, high, clay, [f]);
    for (const k of sides) {
      const a = new V(k * 3.544, 0, 8.584),
        b = new V(k * half, 0, 8.584),
        c = new V(b.x, 0, high);
      if (k === 1) quad(b, a, c, c, clay);
      else quad(a, b, c, c, clay);
    }
    hung(f, 611, shadow, red, 3);
    triangle(0, half, 0, high, 12.702, clay);
    B(-3.225, -0.229, 8.416, 3.225, 0.38, 8.736, walnut);
    for (let j = 0; j < 14; j++) {
      const a = -2.854 + j * 0.432;
      B(a, -0.11, 8.233, a + 0.125, 0.127, 8.484, shadow);
    }
    gableTile(0, 3.396, 0, 8.702, 12.706, f);
    barge(0, 3.518, -0.597, 8.576, 12.718);
    modillions(-3.231, 3.231, -0.285, 8.476, 17);
    for (const s of sides) {
      const u = s * 2.481;
      stroke(u, -0.416, 7.793, u + s * 0.51, 8.478, 0.111, walnut, 0.477);
      B(u - 0.138, -0.277, 7.781, u + 0.131, 0.167, 8.383, walnut);
    }
    gable(0, 3.612, -0.56, 7.713, 8.549, 12.77, slate, walnut);
  });
  south(493.177, 252.301, () => {
    const upper = [light(1.517, 1.36, 5.685, 7.779), light(4.112, 1.334, 5.716, 7.805)];
    range(7.609, 8.765, red, upper, 467, walnut, red, 1);
  });
}

function annex() {
  const cx = 496.554,
    cy = 249.966;
  const line = [
    [493.194, 252.336],
    [493.194, 247.22],
  ];
  for (let i = 0; i <= 7; i++) {
    const a = Math.PI * (1.261 + (i * 0.478) / 7);
    line.push([cx + Math.cos(a) * 4.36, cy + Math.sin(a) * 4.36]);
  }
  line.push([501.774, 246.782], [501.774, 253.512]);
  for (let i = 0; i < line.length - 1; i++)
    segment(line[i], line[i + 1], (w) => {
      const holes = [0, 10].includes(i)
        ? [1.754, 2.826, 3.898].map((x) => light(x, 0.88, 2.151, 3.615))
        : i === 9
          ? [light(w / 2, 0.87, 2.151, 3.615)]
          : i > 2 && i < 8
            ? [light(w / 2, 0.624, 2.151, 3.615)]
            : [];
      if (i === 0) {
        // Real recessed lights behind the three coloured curtains.
        skin(0, w, -0.148, 5.116, clay, holes);
        for (const [j, f] of holes.entries()) {
          hung(f, 804 + j, shadow, sandstone);
          const textile = new M(j === 1 ? 0x7c564c : 0x863b43, 0.189);
          for (let k = 0; k < 7; k++) {
            const x = f.x - f.r + 0.017 + k * 0.087;
            const q = (u, z, d) => new V(u, 0.432 + d, z);
            const end = x + 0.087;
            quad(
              q(x, 2.206, 0),
              q(end, 2.206, 0.043),
              q(end + 0.171, 3.598, 0.063),
              q(x + 0.171, 3.598, 0.016),
              textile,
            );
          }
        }
      } else range(w, 5.116, clay, holes, 222 + i, shadow, sill, 1);
      B(-0.008, -0.019, 0.034, w + 0.008, 0.093, 1.232, rust);
      brownstone(0, w, -0.022, 0.127, 1.219, 4, 5336 + i);
      modillions(0, w, -0.094, 4.814, Math.ceil(w / 0.224), terra);
      B(-0.014, -0.073, 4.327, w + 0.014, 0.061, 4.709, red);
      B(-0.034, -0.132, 4.695, w + 0.032, 0.064, 4.749, shadow);
      for (const z of [3.718, 4.183, 5.123])
        B(-0.014, -0.096, z, w + 0.016, 0.061, z + 0.152, z < 4 ? sandstone : lead);
    });
  for (let i = 0; i < line.length; i++) {
    const p = new V(cx, cy + 0.93, 5.648);
    quad(new V(...line[i], 5.174), new V(...line[(i + 1) % line.length], 5.174), p, p, slate);
  }
  B(494.176, 248.587, 5.36, 500.457, 251.107, 5.799, shadow);
  B(493.987, 248.448, 5.795, 500.633, 251.235, 5.912, lead);
  for (let j = 0; j < 6; j++) B(494.273 + j, 248.55, 5.524, 495.069 + j, 248.612, 5.734, lead);
  // The white notice case and three projecting lamps are seen at 282 s.
  west(493.191, 252.338, () => {
    B(0.931, -0.194, 0.843, 4.697, 0.113, 1.75, walnut);
    const a = new V(0.976, -0.439, 0.849),
      b = new V(4.639, -0.439, 0.849);
    const shift = new V(0, 0.198, 0.893);
    quad(a, b, b.add(shift), a.add(shift), cream);
    for (const x of [1.531, 2.752, 3.969]) {
      const end = new V(x, -0.408, 1.877);
      rod(new V(x, -0.019, 2.126), end, 0.027, shadow, 5);
      rod(end, end.add(new V(0, 0, -0.126)), 0.052, lead, 7, 0.123);
    }
  });
  chimney(502.136, 250.516, 0.065, 12.176, 0.928, red, 2, 'annex');
  for (const x of [501.694, 502.573]) B(x - 0.077, 250.101, 5.109, x + 0.083, 250.922, 11.98, clay);
  for (const h of [6.128, 9.909, 11.738]) B(501.571, 250.026, h, 502.696, 250.979, h + 0.141, terra);
}

function belvedere() {
  const x = 501.82,
    y = 256.58;
  const cap = (a, b, r, R, col) => frustum(x, y, a, b, r, R, col, 24);
  const pt = (i, r = 3.816) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 8;
    return [x + r * Math.cos(a), y + r * Math.sin(a)];
  };
  cap(0.096, 1.184, 3.901, 3.901, rust);
  cap(1.176, 1.426, 3.976, 3.978, walnut);
  cap(4.146, 5.337, 4.113, 1.861, slate);
  cap(4.005, 4.197, 4.098, 4.098, shadow);
  for (let i = 0; i < 8; i++) {
    const [a, b] = pt(i);
    rod(new V(a, b, 1.324), new V(a, b, 4.219), 0.104, walnut, 8, 0.079);
    segment(pt(i), pt(i + 1), (w) => {
      B(0, -0.049, 2.24, w, 0.046, 2.338, walnut);
      for (let j = 1; j < 8; j++) B((w * j) / 8 - 0.023, -0.021, 1.432, (w * j) / 8 + 0.024, 0.025, 2.256, walnut);
    });
    segment(pt(i, 2.102), pt(i + 1, 2.102), (w) => {
      const lights = i % 2 ? [] : [light(w / 2, w * 0.8, 5.418, 7.731)];
      range(w, 8.752, clay, lights, 891 + i, shadow, red, 1, 1.301);
    });
  }
  cap(1.387, 4.13, 1.971, 1.971, walnut);
  cap(8.541, 8.811, 2.244, 2.244, shadow);
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    for (const s of sides) {
      const j = a + 0.049 * s;
      const p = new V(x + 1.955 * Math.cos(j), y + 1.955 * Math.sin(j), 8.807);
      rod(p, p.add(new V(0, 0, 1.578)), 0.075, walnut, 7);
    }
  }
  cap(10.34, 10.61, 2.228, 2.218, shadow);
  for (let i = 0; i < 10; i++) {
    const R = (j) => 2.134 * Math.cos(j * 0.132);
    cap(10.611 + i * 0.214, 10.611 + (i + 1) * 0.214, R(i) + 0.022, R(i + 1), tile);
  }
  turretTiles(x, y, true);
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    const p = (t, h, r = 1.954) => new V(x + r * Math.cos(t), y + r * Math.sin(t), h);
    for (const s of sides) {
      const t = a + 0.052 * s;
      for (const z of [8.886, 9.027, 10.183, 10.261]) rod(p(t, z), p(t, z + 0.073), 0.116, shadow, 8, 0.092);
      rod(p(t, 9.771), p(t + s * 0.182, 10.363), 0.061, walnut, 7, 0.133);
    }
    rod(p(a, 10.495, 2.221), p(a + Math.PI / 6, 10.495, 2.221), 0.039, lead, 5);
  }
  cap(12.738, 13.471, 0.623, 0.086, copper);
  cap(13.459, 13.641, 0.145, 0.04, copper);
  // The half-drum actually turns into a two-level, open-sided porch.
  // Finish the wall BEHIND the colonnade, including the narrow north bay.
  east(501.754, 252.303, () => {
    const w = [light(1.194, 0.948, 5.672, 7.657), light(7.211, 0.961, 5.25, 7.654)];
    range(8.333, 8.863, red, w, 1784, walnut, red, 1);
    B(6.084, -0.143, 1.41, 8.262, 0.031, 3.966, walnut);
    B(6.386, -0.166, 1.531, 7.916, -0.135, 3.712, shadow);
    panel(6.524, 7.743, -0.184, 2.605, 3.614, new M(0x92755b, -1.418));
    for (const h of [1.644, 2.055, 2.457, 3.109]) B(6.382, -0.208, h, 7.926, -0.136, h + 0.086, walnut);
  });
  B(500.632, 252.325, 0.106, 501.752, 253.521, 8.733, red);
  south(501.676, 260.596, () => {
    const glazing = [light(1.929, 1.291, 1.718, 3.884), light(1.949, 1.276, 5.301, 7.748)];
    range(3.168, 8.909, red, glazing, 4499, walnut, red, 1);
    B(0, -0.161, 1.263, 3.19, 0.078, 1.437, rust);
    B(0, -0.093, 5.143, 3.192, 0.119, 5.277, sill);
  });
  B(501.668, 258.282, 4.171, 504.814, 260.634, 4.631, shadow);
  B(501.797, 258.355, 4.618, 504.731, 260.622, 4.716, walnut);
  B(501.636, 258.39, 8.389, 504.954, 260.757, 8.588, lead);
  for (const y0 of [258.576, 260.449]) {
    rod(new V(504.478, y0, 4.481), new V(504.478, y0, 8.451), 0.108, walnut, 8);
    for (const h of [4.776, 5.397, 8.152]) B(504.312, y0 - 0.166, h, 504.636, y0 + 0.16, h + 0.14, shadow);
  }
  for (const z of [4.761, 5.547]) B(504.361, 258.147, z, 504.528, 260.573, z + 0.101, walnut);
  for (let i = 0; i < 11; i++) B(504.431, 258.186 + i * 0.219, 4.801, 504.493, 258.222 + i * 0.219, 5.559, walnut);
  const l = new V(501.631, 258.212, 8.622),
    q = new V(504.927, 258.212, 8.622);
  const rise = new V(0, 2.482, 1.006);
  quad(l, q, q.add(rise), l.add(rise), slate);
  quad(q, q.add(new V(0, 2.482)), q.add(rise), q.add(rise), walnut);
  south(506.138, 261.674, () => {
    const f = light(0, 1.241, 10.161, 10.989);
    skin(-0.961, 0.961, 9.749, 11.203, walnut, [f]);
    hung(f, 824, walnut, shadow, 2);
    triangle(0, 0.962, 0, 11.181, 12.115, walnut);
    for (const s of sides) B(0.886 * s, 0, 9.743, 0.964 * s, 2.516, 11.249, slate);
    gable(0, 1.071, -0.198, 2.913, 11.183, 12.169, slate, shadow, 0);
  });
}

function roofAndService() {
  // Northern returns face the service alley beside the business school.
  const windows = (xs) => xs.flatMap((x) => [light(x, 1.18, 1.558, 3.926, 0.105), light(x, 1.141, 5.27, 7.54)]);
  north(492.36, 268.65, () => {
    range(12.29, 8.779, red, windows([1.49, 4.02, 7.316, 9.213, 10.966]), 511, shadow, red, 1);
    B(0, -0.067, 0, 12.3, 0.093, 1.289, rust);
    brownstone(0, 12.29, -0.071, 0.124, 1.278, 5, 3729);
    modillions(0, 12.29, -0.196, 8.52, 42);
    for (const x of [0.24, 5.528, 12.095]) leaders(x, -0.179, 8.611);
    B(0, -0.083, 4.147, 12.3, 0.069, 4.361, sandstone);
  });
  west(492.36, 269.89, () => panel(0, 1.26, 0, -0.16, 8.956, red));
  north(511.366, 269.89, () => {
    const door = light(2.578, 1.736, 0.159, 2.687, 0.172);
    const glazing = windows([5.276, 7.372, 9.466, 14.35, 16.918]);
    skin(0, 19.006, -0.16, 8.952, red, [door, ...glazing]);
    glazing.forEach((f, i) => hung(f, 6513 + i, shadow, red));
    pane(door, 0.024, walnut);
    arch(door.x, -0.068, door.z, door.r, door.rise, 0.119, 0.173, sandstone, false, 16);
    for (const s of sides) {
      const x = door.x + s * 0.413;
      B(x - 0.367, -0.027, 0.304, x + 0.367, 0.033, 1.912, shadow);
      for (const z of [0.377, 1.218]) B(x - 0.313, -0.049, z, x + 0.313, 0.003, z + 0.618, walnut);
      B(door.x + s * 0.873, -0.121, 0.113, door.x + s * 1.003, 0.116, 2.709, sandstone);
      rod(new V(door.x + s * 0.157, -0.081, 1.06), new V(door.x + s * 0.157, -0.081, 1.454), 0.031, lead, 6);
      rod(new V(door.x + s * 1.09, -0.059, 2.39), new V(door.x + s * 1.09, -0.772, 3.028), 0.037, shadow, 5);
    }
    modillions(0, 19.006, -0.158, 8.69, 58);
    for (const x of [0.143, 4.278, 11.608, 18.773]) leaders(x, -0.177, 8.762);
    brownstone(3.671, 18.971, -0.014, 0.143, 1.186, 4, 8555);
    inscription('89', 2.385, -0.04, 2.284, 0.381, 0.229, cream);
    B(1.309, -0.863, 2.994, 3.813, 0.047, 3.129, lead);
    B(0, -0.041, 4.13, 19.007, 0.069, 4.287, sandstone);
  });
  east(511.366, 260.597, () => {
    range(9.293, 8.947, clay, windows([1.599, 3.816, 6.542]), 5141, walnut, red, 1);
    triangle(4.643, 4.645, 0, 8.94, 12.109, red);
    brownstone(0, 9.277, -0.014, 0.153, 1.221, 5, 7183);
    modillions(0, 9.277, -0.151, 8.586, 29);
    leaders(8.706, -0.203, 8.723);
    barge(4.643, 4.917, -0.347, 8.834, 12.162);
    B(3.641, -0.067, 9.495, 5.667, 0.034, 10.736, shadow);
    for (let j = 0; j < 9; j++) {
      const z = 9.542 + j * 0.124;
      B(3.721, -0.126, z, 5.58, -0.063, z + 0.071, walnut);
    }
  });
  south(504.819, 260.597, () => {
    range(6.547, 8.947, red, windows([2.19, 4.673]), 5734, shadow, red, 1);
    B(0, -0.142, 4.301, 6.611, 0.235, 4.483, walnut);
  });
  east(504.819, 258.883, () => panel(0, 1.715, 0, 0.039, 8.941, clay));
  west(481.63, 259.206, () => panel(0, 2.336, 0, 0.055, 8.821, red));
  south(480.07, 258.688, () => panel(0, 1.588, 0, 0.048, 8.899, clay));
  B(480.094, 258.754, 8.676, 492.371, 268.664, 8.796, shadow);
  B(481.64, 254.084, 8.654, 501.827, 260.768, 8.812, walnut);
  B(492.408, 252.26, 8.657, 501.899, 254.319, 8.792, walnut);
  const frontLeft = new V(492.467, 252.081, 8.793),
    frontRight = new V(501.856, 252.081, 8.793);
  const lift = new V(0, 3.319, 1.039);
  quad(frontLeft, frontRight, frontRight.add(lift), frontLeft.add(lift), slate);
  quad(frontRight, frontRight.add(new V(0, 3.319)), frontRight.add(lift), frontRight.add(lift), red);
  for (let i = 1; i <= 3; i++) {
    const a = frontLeft.add(lift.scale(i / 4)),
      b = frontRight.add(lift.scale(i / 4));
    rod(a, b, 0.021, shadow, 4);
  }
  B(492.488, 252.041, 8.578, 501.873, 252.327, 8.808, shadow);
  // The back gable hips into the long east-west ridge above the annex.
  B(492.364, 260.248, 8.692, 511.369, 269.872, 8.94, shadow);
  west(484.124, 268.652, () => {
    triangle(7.311, 7.572, 0, 8.64, 13.112, slate);
    gable(7.311, 7.558, 0.001, 18.624, 8.693, 13.242);
  });
  east(502.718, 254.03, () => triangle(7.311, 7.558, 0, 8.684, 13.242, red));
  east(511.332, 260.578, () => gable(4.647, 4.995, -0.34, 14.54, 8.824, 12.232));
  north(502.674, 269.884, () => {
    const f = light(5.128, 2.837, 9.142, 10.698);
    skin(2.455, 7.814, 8.922, 11.128, red, [f]);
    hung(f, 9835, shadow, red, 3);
    triangle(5.128, 2.743, 0, 11.121, 14.271, red);
    for (const s of sides) {
      const a = new V(5.128 + s * 5.137, 0, 8.925),
        b = new V(5.128 + s * 2.662, 0, 8.925),
        c = new V(b.x, 0, 11.13);
      if (s > 0) quad(b, a, c, c, red);
      else quad(a, b, c, c, red);
    }
    barge(5.121, 5.367, -0.408, 8.711, 14.354);
    gableTile(5.125, 2.706, -0.012, 11.145, 14.214);
    gable(5.121, 5.419, -0.372, 10.127, 8.686, 14.367, slate, shadow, 0, 3.081);
    B(3.513, -0.31, 9.022, 6.763, 0.047, 9.196, lead);
  });
  chimney(486.492, 255.132, 9.028, 15.328, 1.15, clay);
  chimney(494.514, 255.028, 8.6, 14.754, 0.934, clay);
  chimney(489.739, 264.476, 12.283, 15.799, 1.018, clay, 3, 'rear');
  chimney(505.582, 266.682, 10.091, 13.307, 0.726, clay, 2, 'rear');
}

export function matthewsHouse() {
  group('Newman Centre / Matthews House at 89 St George');
  stGeorge();
  hoskinBay();
  roofAndService();
  annex();
  belvedere();
  cornerTower();
  // Low sandstone garden edging stops on both sides of the west approach.
  for (const [a, b] of [
    [246.612, 263.46],
    [267.357, 269.126],
  ]) {
    B(472.806, a, 0.102, 473.019, b, 0.415, rust);
    B(472.772, a, 0.413, 473.057, b, 0.492, sill);
    block(472.792, a, 473.043, b);
  }
  segment([472.916, 246.643], [474.138, 245.424], (w) => B(0, -0.13, 0.07, w, 0.13, 0.564, rust));
  for (const [a, b] of [
    [474.116, 492.363],
    [500.055, 509.064],
  ]) {
    B(a, 245.274, 0.077, b, 245.536, 0.53, rust);
    B(a, 245.246, 0.51, b, 245.587, 0.594, sandstone);
    block(a, 245.26, b, 245.566);
  }
  hedge(488.504, 492.759, 250.426, 638, 0.54);
  west(475.699, 262.159, () => hedge(0, 6.24, 0, 160, 0.672));
  west(474.542, 263.13, () => {
    B(0, -0.084, 0.082, 1.563, 0.167, 1.583, new M(0x303747, 0.266));
    inscription('NEWMAN', 0.104, -0.092, 1.204, 1.31, 0.191, cream);
    inscription('CENTRE', 0.568, -0.093, 0.968, 0.852, 0.112, cream);
    inscription('89', 0.136, -0.093, 0.582, 0.47, 0.256, cream);
  });
}
