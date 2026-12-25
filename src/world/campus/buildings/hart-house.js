import { towerRoad } from './tower-road.js';
import { group, M } from '../../../engine/geometry/context.js';
import { place, Dice, label } from './design.js';
import { V, duplicate } from '../../../engine/geometry/math.js';
import { X, Y } from '../../../simulation/campus/coordinates.js';
import {
  blocks,
  quarryField,
  soft,
  quarryTrim,
  quarryBand,
  bone,
  quarryWindow,
  quarryLead,
  quarryGable,
  quarryHip,
  deep,
} from './trail-stone.js';
import { B, pole } from '../core/geometry.js';
export function hartHouse() {
  group('Hart House / upright stone bays, leaded lights, gables and tall flues');
  let stone = new M(0x70675b, 0.0216),
    glas = new M(0x343332, 0.325),
    strip = new M(0x514738, 0.21),
    sand = new M(0xb29f88, 0.0216);
  let bay = (x, y, bottom, h, r, lights, key) => {
    B(x - r - 0.178, y - 0.213, bottom - 0.203, x + r + 0.181, y + 0.039, h + 0.156, duplicate(soft));
    B(x - r - 0.067, y - 0.232, bottom - 0.055, x + r + 0.067, y - 0.2, h + 0.027, duplicate(deep));
    let random = new Dice((14931 + (key >>> 0)) >>> 0);
    let step = (2 * r) / lights;
    for (let j = 0; j < lights; j++) {
      let a = x - r + step * j,
        b = a + step;
      B(a + 0.042, y - 0.265, bottom, b - 0.063, y - 0.229, h, new M(random.tint(0x383736, 0.169), 0.297));
      if (h - bottom > 3) {
        for (let k = 1; k < 4; k++) {
          B(
            a + 0.038,
            y - 0.284,
            bottom + (h - bottom) * 0.2 * k,
            b - 0.033,
            y - 0.241,
            bottom + (h - bottom) * 0.2 * k + 0.035,
            duplicate(strip),
          );
        }
        B((a + b) * 0.5 - 0.011, y - 0.278, bottom, (a + b) * 0.5 + 0.014, y - 0.201, h, duplicate(strip));
        quarryBand((a + b) * 0.5, y - 0.321, h - 0.363, step * 0.41, 0.339, 0.049, 0.094, duplicate(sand), true, 10);
      }
      B(a - 0.069, y - 0.356, bottom - 0.017, a + 0.069, y - 0.207, h + 0.023, duplicate(sand));
      if (lights > 3 && j == 2) {
        B(a - 0.135, y - 0.454, bottom - 0.081, a + 0.135, y - 0.192, h + 0.097, duplicate(bone));
      }
    }
    for (let s of [-1, 1]) {
      B(x + r * s - 0.096, y - 0.374, bottom - 0.142, x + r * s + 0.096, y - 0.182, h + 0.161, duplicate(sand));
    }
    for (let p of [bottom - 0.1, h + 0.06]) {
      B(x - r - 0.24, y - 0.421, p - 0.021, x + r + 0.24, y + 0.019, p + 0.118, duplicate(sand));
      B(x - r - 0.181, y - 0.385, p - 0.098, x + r + 0.184, y - 0.173, p + 0.007, duplicate(quarryTrim));
    }
    if (h - bottom > 3.01) {
      B(x - r - 0.138, y - 0.371, h - 1.416, x + r + 0.135, y - 0.181, h - 1.237, duplicate(bone));
    }
  };
  let course = (w, n, seed, tall) => {
    B(0, -0.183, -0.065, w, 0.772, 10.582, stone);
    blocks(0, w, -0.193, 0.303, 10.579, 0x726b5c, seed, 0.267);
    for (let z of [0.573, 2.418, 9.724, 10.366]) {
      B(-0.079, -0.379, z, w + 0.089, 0.285, z + 0.153, duplicate(soft));
      B(-0.106, -0.426, z + 0.15, w + 0.114, 0.281, z + 0.251, duplicate(quarryTrim));
    }
    for (let j = 0; j < n; j++) {
      let x = ((j + 0.5) * w) / n,
        r = (w * 0.5) / n;
      bay(x, -0.222, 0.837, 1.972, r * 0.493, 2, j + seed);
      if (tall) {
        bay(x, -0.237, 3.041, 9.115, r * 0.732, 4, j + 213);
      } else {
        bay(x, -0.237, 3.13, 5.492, r * 0.637, 2, j + seed);
        bay(x, -0.237, 6.761, 9.093, r * 0.637, 2, j + 101);
      }
      B(x - r, -0.481, 0.122, x - r + 0.285, 0.213, 10.59, duplicate(soft));
      B(x - r - 0.067, -0.527, 5.624, x - r + 0.35, 0.244, 5.814, duplicate(quarryTrim));
      B(x - r - 0.072, -0.526, 9.484, x - r + 0.346, 0.284, 9.698, duplicate(quarryTrim));
    }
    B(-0.054, -0.343, 10.243, w + 0.056, 0.216, 10.649, duplicate(soft));
  };
  let flue = (x, y, h, count) => {
    B(x - 0.637, y - 1.118, 9, x + 0.637, y + 1.118, h - 3.464, duplicate(quarryField));
    B(x - 0.74, y - 1.177, h - 3.602, x + 0.743, y + 1.17, h - 3.335, duplicate(quarryTrim));
    for (let j = 0; j < count; j++) {
      let a = y - 1.106 + ((j + 0.5) * 2.212) / count;
      B(x - 0.456, a - 0.232, h - 3.425, x + 0.456, a + 0.232, h, new M(0x90765d, 0.0215));
      B(x - 0.489, a - 0.247, h - 0.137, x + 0.487, a + 0.247, h + 0.041, duplicate(deep));
      B(x - 0.537, a - 0.139, h - 3.399, x - 0.427, a + 0.144, h - 0.221, duplicate(quarryTrim));
    }
  };
  for (let k of [0, 1]) {
    let x = k ? 770.506 : 725.533;
    place(new V(x, 91.425, 0), X.clone(), () => {
      course(6.772, 2, 91 + k, true);
      quarryGable(3.386, -0.329, 7.062, 22.831, 10.627, 15.278, stone);
      bay(3.376, -0.335, 11.557, 12.893, 0.673, 2, 18);
      for (let i of [0, 1]) {
        let a = 0.173 + i * 6.425;
        B(a - 0.206, -0.418, 0.098, a + 0.206, 0.54, 11.056, duplicate(soft));
        B(a - 0.239, -0.479, 10.822, a + 0.239, 0.576, 11.155, duplicate(bone));
        flue(a, 3.729, 18.94, 4);
      }
    });
  }
  place(new V(735.17, 95.117, 0), X.clone(), () => {
    course(7.428, 2, 89, true);
    place(new V(7.416, -0.896, 0), X.clone(), () => {
      course(3.529, 1, 183, true);
    });
    place(new V(10.868, 0.046, 0), new V(11.741, -0.952, 0).unit(), () => {
      course(11.931, 3, 37, true);
    });
    place(new V(22.695, -0.976, 0), new V(12.65, 1.087, 0).unit(), () => {
      course(12.896, 3, 73, true);
    });
    B(-3.627, -0.34, 4.754, 0.123, 1.789, 10.57, duplicate(quarryField));
    quarryWindow(-1.708, -0.363, 5.516, 8.184, 0.968, 1.267, 0.188, true);
    quarryBand(-1.778, -0.598, 3.117, 1.591, 1.746, 0.241, 0.492, duplicate(sand), true, 22);
    for (let s of [-1, 1]) {
      B(-1.778 + s * 1.593, -0.594, 0.159, -1.778 + s * 1.829, 0.361, 3.15, duplicate(sand));
    }
    for (let k = 0; k < 6; k++) {
      let y = k * 3.063;
      B(-3.214, y, 4.432, -0.265, y + 0.215, 4.823, duplicate(soft));
      B(-2.365, y + 0.287, 4.659, -1.143, y + 0.561, 4.828, new M(0xd7c496, 1.347));
    }
    quarryHip(16.629, 9.427, 39.139, 20.286, 10.757, 16.376, 4.83);
    for (let x of [3.746, 7.997, 26.222, 31.553]) {
      flue(x, 2.931, 18.437, 3);
    }
  });
  for (let j = 0; j < 2; j++) {
    let x = 699.941 + j * 4.263;
    B(x - 2.18, 100.513, 0, x + 2.169, 100.818, 10.773, stone);
    blocks(x - 2.182, x + 2.137, 100.472, 0.428, 10.587, 0x61594e, j + 41);
    for (let z of [1.461, 5.713]) {
      for (let s of [-1, 1]) {
        quarryWindow(x + s * 0.841, 100.39, z, z + 1.261, 0.348, 0.561, 0.117, true);
      }
    }
  }
  place(new V(707.124, 153.895, 0), Y.scale(-1), () => {
    course(26.883, 7, 347, false);
    place(new V(33.703, 0.41, 0), X.clone(), () => {
      course(12.328, 3, 393, false);
    });
    quarryHip(25.643, 6.293, 52.302, 13.284, 10.716, 15.734, 4.777);
    for (let x of [3.546, 18.667, 36.626, 47.215]) {
      flue(x, 2.918, 17.553, 3);
    }
    B(26.783, 0.234, 0.071, 34.516, 1.487, 10.828, duplicate(quarryField));
    quarryWindow(30.441, 0.108, 0.307, 3.139, 1.743, 1.665, 0.378, true, 2);
    quarryBand(30.441, -0.331, 3.139, 2.214, 2.086, 0.176, 0.563, duplicate(bone), true);
    bay(30.537, 0.081, 6.11, 9.406, 1.724, 4, 77);
    quarryGable(30.641, -0.22, 7.914, 13.047, 10.618, 14.736, duplicate(quarryField));
  });
  quarryHip(752.618, 144.207, 67.024, 18.935, 10.781, 15.816, 7.448);
  place(new V(784.166, 125.529, 0), Y.clone(), () => {
    quarryHip(0, 6.921, 55.221, 13.764, 10.912, 16.529, 5.331);
  });
  for (let q of [new V(726.696, 90.217, 0), new V(776.408, 90.321, 0), new V(701.711, 128.863, 0)]) {
    let u = q.y > 100 ? Y.scale(-1) : X.clone();
    place(q.clone(), u.clone(), () => {
      pole(0, 0, 0.141, 8.704, 0.065, duplicate(quarryLead), 9);
      B(-0.803, -0.04, 8.463, 0.806, 0.046, 8.532, duplicate(quarryLead));
      for (let s of [-1, 1]) {
        B(s * 0.054, -0.019, 4.177, s * 0.756, 0.025, 8.417, new M(s < 0 ? 0x693b7c : 0xb22d41, 0.214));
        for (let k = 0; k < 3; k++) {
          B(s * 0.127, -0.039, 4.612 + k * 0.134, s * (0.621 - k * 0.087), -0.028, 4.678 + k * 0.134, new M(0xdcd6c8));
        }
      }
    });
  }
  B(728.021, 89.927, 0.077, 730.938, 90.371, 1.051, new M(0x8e8881, 0.0216));
  towerRoad();
  label('Hart House', new V(729.48, 89.911, 0.657), X.clone(), 2.282, 0.237, 0.016, new M(0xe8e3d6, 0.24));
}
