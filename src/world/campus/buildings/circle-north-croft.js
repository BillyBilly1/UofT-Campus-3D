// Croft Chapter House, connector and the short west tower. The 13.96 m
// ring sits under the lantern. Do not take the combined volume's 13.47 m
// top for the outer eave (9.02 m). See city report 264800, pp. 65 and 70.
import { flue } from './flues.js';
import { M } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { X, Y, Z } from '../../../simulation/campus/coordinates.js';
import { B, quad, rod, pole } from '../core/geometry.js';
import { place, Dice } from './design.js';
import { polar, tri } from './botany.js';
import { finial, quarryGable, quarryHip, quarryWindow } from './trail-stone.js';
import {
  masonry,
  arch,
  windowBay,
  shaft,
  sill,
  corbels,
  stripes,
  roofStrip,
  stone,
  salt,
  shadow,
  honey,
  cream,
  flash,
  lead,
  iron,
  slate,
} from './circle-north-stone.js';
const pi = Math.PI;
const centre = new V(578.58, -1.488, 0);
const both = [-1, 1];
const jet = new M(0x25272b, 0.235);
const ivory = new M(0xd3cab2, 0.0212);

function bay(angle, radius, make) {
  const u = polar(angle);
  place(centre.add(u.cross(Z).scale(radius)), u, make);
}

// Lapped courses make a gently bell-shaped lower roof. Stagger the
// vertical joints and shorten the inner ones as the circumference falls.
function roundRoof(bottom, top, r0, r1, n, curve) {
  const dice = new Dice(Math.round(1311 * r0));
  const radius = (t) => r0 + (r1 - r0) * t - curve * Math.sin(t * pi);
  const at = (u, t, dz = 0) =>
    centre.add(polar(u * 2 * pi).scale(radius(t))).add(Z.scale(bottom + (top - bottom) * t + dz));
  for (let i = 0; i < n; i++) {
    const a = i / n,
      b = (i + 1) / n;
    const color = new M(dice.tint(0x797d80, 0.046), slate.g);
    for (let j = 0; j < 48; j++) {
      const u = j / 48,
        v = (j + 1) / 48;
      quad(at(u, a), at(v, a), at(v, b), at(u, b), color);
      quad(at(u, a, -0.021), at(v, a, -0.021), at(v, a, 0.004), at(u, a, 0.004), lead);
      if (j % 3 === (i & 1)) {
        quad(at(u, a, 0.018), at(u + 0.00069, a, 0.018), at(u + 0.00069, b, 0.018), at(u, b, 0.018), lead);
      }
    }
  }
  pole(centre.x, centre.y, bottom - 0.114, bottom + 0.036, r0 + 0.041, lead, 48);
}

function buttress(i) {
  bay(((i + 0.5) * pi) / 4, 8.721, () => {
    B(-0.621, -0.316, 0.053, 0.621, 0.203, 5.434, shadow);
    masonry(-0.618, 0.618, -0.319, 0.062, 5.411, [], 5687 + i, 0x454346, 0.237);
    B(-0.711, -0.453, 0.021, 0.711, 0.181, 0.986, stone);
    B(-0.698, -0.472, 0.876, 0.698, 0.17, 1.015, shadow);
    for (const [level, width, rise] of [
      [1.02, 0.471, 0.344],
      [5.331, 0.36, 1.076],
    ]) {
      const a = new V(-0.647, -width, level),
        b = a.add(X.scale(1.294));
      const v = new V(0, width + 0.051, rise);
      quad(a, b, b.add(v), a.add(v), lead);
      tri(a, a.add(v), a.add(Y.scale(width + 0.051)), shadow);
      tri(b, b.add(Y.scale(width + 0.051)), b.add(v), shadow);
      rod(a, b, 0.036, iron, 5);
    }
    if (i % 2 === 0) {
      pole(0.826, -0.073, 0.326, 9.277, 0.062, lead, 7);
      for (const z of [0.941, 4.291, 7.65]) pole(0.826, -0.073, z, z + 0.067, 0.097, iron, 7);
    }
  });
}

function dormer(i) {
  bay((i * pi) / 4, 8.131, () => {
    const holes = [
      [-1.238, 9.221, 10.431, 0.391, 0.47, 'grand'],
      [0, 9.221, 10.967, 0.547, 0.662, 'grand'],
      [1.238, 9.221, 10.431, 0.391, 0.47, 'grand'],
    ];
    // A narrow cheek and a steep roof run back into the circular slates.
    B(-1.994, 0.378, 8.914, 1.992, 1.944, 10.918, stone);
    masonry(-1.998, 1.998, 0, 9.093, 10.963, holes, 171848 + i);
    for (const s of both) B(s * 0.547, 0.052, 10.891, s * 1.972, 0.411, 11.067, stone);
    // Carve the central rounded head out of the gable.
    const edge = (k) => new V(0.547 * Math.cos((k * pi) / 12), 0, 10.967 + 0.662 * Math.sin((k * pi) / 12));
    const top = new V(0, 0, 12.842);
    for (let k = 0; k < 12; k++) tri(edge(k), top, edge(k + 1), stone);
    for (const s of both) {
      const a = new V(s * 2.071, 0, 10.89),
        b = new V(s * 0.547, 0, 10.953);
      if (s > 0) tri(b, a, top, stone);
      else tri(a, b, top, stone);
    }

    for (const [j, row] of holes.entries()) windowBay(row, 171825 + i + j, 0.321);
    for (const s of both) {
      shaft(0.753 * s, -0.227, 9.226, 10.817, 0.092, cream);
      shaft(1.771 * s, -0.206, 9.239, 10.389, 0.097, honey);
      const left = new V(s * 2.115, -0.14, 10.895),
        top = new V(0, -0.14, 12.842);
      const back = Y.scale(2.896);
      if (s < 0) quad(left, top, top.add(back), left.add(back), slate);
      else quad(top, left, left.add(back), top.add(back), slate);
      rod(left, top, 0.124, shadow, 7);
      rod(left.add(Y.scale(0.315)), top.add(Y.scale(0.315)), 0.054, flash, 6);
    }
    B(-2.057, -0.11, 9.005, 2.057, 0.426, 9.153, shadow);
    rod(new V(0, -0.144, 12.857), new V(0, 2.644, 12.857), 0.091, lead, 6);
  });
}

function drum() {
  pole(centre.x, centre.y, -0.136, 9.076, 8.429, stone, 40);
  pole(centre.x, centre.y, 13.209, 15.74, 4.197, ivory, 32);
  for (const [z, r, h, paint] of [
    [0.534, 8.813, 0.161, stone],
    [4.114, 8.832, 0.157, shadow],
    [4.272, 8.846, 0.073, salt],
    [8.793, 8.879, 0.196, salt],
    [13.345, 4.607, 0.176, lead],
    [15.582, 4.641, 0.154, cream],
  ]) {
    pole(centre.x, centre.y, z, z + h, r, paint, 48);
  }
  for (let j = 0; j < 40; j++) {
    const w = 8.721 * Math.tan(pi / 40) + 0.006;
    const light = (j + 1) % 5 < 3 && j !== 10 && j !== 11 && j !== 9 && j !== 20 && j !== 19 && j !== 21;
    bay((j * pi) / 20, 8.721, () => {
      const holes = light ? [[0, 4.591, 6.411, 0.456, 0.532, 'plain']] : [];
      masonry(-w, w, 0, 0.041, 8.911, holes, 25873 + j, 0x5a5655, 0.238);
      if (light) {
        windowBay(holes[0], 7483 + j, 0.226);
        if (j % 5 !== 1) shaft(w - 0.034, -0.108, 4.547, 6.401, 0.105, cream);
      }
      for (const s of both) {
        const u = s * w * 0.5;
        B(u - 0.102, -0.184, 8.471, u + 0.102, 0.015, 8.913, stone);
        B(u - 0.132, -0.242, 8.723, u + 0.132, 0.019, 8.883, honey);
        rod(new V(u, -0.172, 8.599), new V(u, -0.235, 8.599), 0.079, salt, 5, 0.038);
      }
    });
  }
  for (let j = 0; j < 8; j++) {
    if (j !== 2) buttress(j);
    bay((j * pi) / 4, 4.411, () => {
      const holes = [];
      for (let k = -1; k <= 1; k++) holes.push([k * 0.862, 13.682, 14.939, 0.283, 0.333, 'plain']);
      const span = 4.411 * Math.tan(pi / 8);
      B(-span, 0.172, 13.418, span, 0.361, 15.537, ivory);
      for (const row of holes) windowBay(row, 73867 + j, 0.159);
      // Close all four creamy spandrel strips between the triplet.
      for (const [a, b] of [
        [-span, -1.146],
        [-0.579, -0.282],
        [0.282, 0.579],
        [1.146, span],
      ]) {
        B(a, -0.013, 13.435, b, 0.246, 15.598, ivory);
      }
      for (const s of both) {
        const x = s * 1.337;
        B(x - 0.083, -0.083, 13.546, x + 0.083, 0.096, 15.611, cream);
        rod(new V(x, -0.074, 15.067), new V(x + s * 0.332, -0.282, 15.599), 0.059, cream, 5);
      }
      B(-span, -0.007, 15.291, span, 0.14, 15.583, ivory);
      for (let k = -4; k <= 4; k++) {
        const x = k * 0.394;
        B(x - 0.048, -0.392, 15.47, x + 0.049, 0.06, 15.667, cream);
      }
    });
  }
  roundRoof(9.078, 13.39, 9.053, 4.501, 26, 0.234);
  roundRoof(15.763, 18.584, 5.082, 0.122, 22, 0.106);
  for (let j = 0; j < 8; j += 2) dormer(j);
  finial(centre.x, centre.y, 18.434, 1.162);
  for (let i = 0; i < 6; i++) {
    const tip = centre.add(Z.scale(19.485)).add(polar((i * pi) / 3).scale(0.229));
    rod(centre.add(Z.scale(19.078)), tip, 0.027, iron, 5);
  }
}

// The slender masonry stack rises out of the seam between the drum
// and low cloister. Its silhouette is especially clear in ERA photo 8.
function stack() {
  const x = 586.411,
    y = -3.013;
  pole(x, y, 0.051, 14.208, 0.543, stone, 8);
  for (let j = 0; j < 8; j++) {
    const u = polar((j * pi) / 4);
    place(new V(x, y).add(u.cross(Z).scale(0.517)), u, () => {
      masonry(-0.221, 0.221, 0, 4.327, 14.192, [], 8113 + j, 0x474548, 0.216);
      B(-0.073, -0.057, 13.58, 0.073, 0.013, 14.248, jet);
      arch(0, -0.101, 14.219, 0.091, 0.168, 0.072, 0.116, honey, 6);
    });
  }
  for (const [z, r] of [
    [9.622, 0.598],
    [11.913, 0.585],
    [12.925, 0.473],
    [13.269, 0.532],
    [14.407, 0.613],
  ])
    pole(x, y, z, z + 0.099, r, shadow, 8);
  // The octagonal stone taper returns inside the lead-edged opening.
  rod(new V(x, y, 14.35), new V(x, y, 15.071), 0.629, stone, 8, 0.436);
  flue(x, y, 15.066, 0.555, 0.3, {
    sides: 8, phase: 0, material: stone, rim: lead,
    section: [[0, 1.46], [0.738, 1.018], [0.76, 1.136], [0.969, 1.136], [1, 1.008]],
  });
}

function link() {
  place(new V(586.721, -1.167, 0), X, () => {
    B(-0.116, -0.019, 0.016, 6.186, 4.12, 1.071, stone);
    B(-0.114, 0.913, 0.072, 6.266, 3.545, 4.261, shadow);
    B(-0.091, -0.165, 0.953, 6.166, 1.057, 1.149, salt);
    for (let i = 0; i < 7; i++) {
      const x = 0.031 + i * 1.003;
      shaft(x, -0.064, 1.183, 2.612, 0.152, i % 2 === 0 ? honey : cream);
      pole(x, -0.064, 1.174, 1.444, 0.207, shadow, 8);
      if (i === 6) continue;
      arch(x + 0.502, -0.221, 2.632, 0.408, 0.398, 0.199, 0.843, salt, 12);
      arch(x + 0.502, -0.278, 2.635, 0.375, 0.367, 0.102, 0.187, cream, 12);
      B(x + 0.017, 0.808, 1.133, x + 0.983, 0.848, 3.335, jet);
    }
    B(-0.184, -0.188, 3.117, 6.246, 0.96, 4.036, stone);
    corbels(-0.063, 6.04, 3.574, 3.574, 13, honey, 0.242);
    roofStrip(-0.252, 6.183, -0.379, 8.444, 4.038, 7.723, false);
    for (const x of [0.826, 2.971, 5.031]) {
      B(x - 0.644, 0.133, 4.336, x + 0.644, 1.803, 5.466, salt);
      quarryGable(x, 0.12, 1.623, 2.044, 5.452, 6.136, cream);
      quarryWindow(x, 0.031, 4.668, 5.162, 0.339, 0.36, 0.089);
      B(x - 0.551, -0.062, 4.446, x + 0.552, 0.098, 4.601, cream);
    }
    B(-0.245, 6.631, 0.021, 6.387, 15.141, 9.054, stone);
  });
}

function westTower() {
  const x = 594.614,
    y = -2.52;
  B(x - 1.905, y - 1.964, 0.011, x + 1.899, y + 3.61, 15.402, stone);
  for (let i = 0; i < 4; i++) {
    const u = polar((i * pi) / 2);
    place(new V(x, y, 0).add(u.cross(Z).scale(1.991)), u, () => {
      masonry(-2.026, 2.026, 0, 0.023, 15.436, [], 5343 + i, 0x484548, 0.241);
      for (const z of [0.801, 9.367, 14.996]) sill(-2.054, 2.055, z, 0.156);
      arch(0, -0.166, 12.216, 0.623, 0.834, 0.179, 0.179, salt, 14);
      B(-0.595, -0.085, 10.272, 0.595, 0.021, 12.409, jet);
      for (let k = 0; k < 12; k++) {
        const z = 10.331 + k * 0.195;
        B(-0.559, -0.148, z, 0.559, -0.032, z + 0.089, salt);
      }
      for (const s of both) shaft(s * 0.701, -0.138, 10.231, 12.208, 0.089);
      corbels(-1.942, 1.941, 14.403, 14.403, 8, salt, 0.127);
      if (i === 0 || i === 3) {
        quarryWindow(0, -0.071, 5.412, 6.846, 0.427, 0.465, 0.11);
        quarryWindow(0, -0.072, 1.515, 2.837, 0.439, 0.453, 0.12);
      }
      stripes(
        new V(-2.394, -0.341, 15.246),
        new V(2.394, -0.341, 15.246),
        new V(0.011, 1.991, 21.628),
        new V(-0.011, 1.991, 21.628),
        29,
        false,
      );
    });
  }
  finial(x, y, 21.519, 1.719);
  B(592.702, -0.954, 0.015, 596.62, 7.471, 10.622, stone);
  quarryHip(594.178, 10.182, 9.175, 13.186, 9.035, 13.234, 1.117, slate);
}

export function croft() {
  drum();
  link();
  stack();
  westTower();
}
