import { openPot, flashing } from './flues.js';
import { segment } from './park-east/common.js';
import { hartPorch, hartCasement } from './park-west/hart.js';
import { towerRoad } from './tower-road.js';
import { group, M } from '../../../engine/geometry/context.js';
import { place, label } from './design.js';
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
  const stone = new M(0x70675b, 0.0216),
    sand = new M(0xb29f88, 0.0216);
  // Tower Road. Build piers and spandrels around the three separate
  // courses of casements. No slab or opaque backing at the glass plane.
  function course(w, n, seed) {
    const pitch = w / n,
      f = segment([w, -0.183], [0, -0.183]);
    for (let j = 0; j < n; j++) {
      let x = (j + 0.5) * pitch,
        r = pitch / 2;
      const bed = (l, b, z, t) => {
        B(l, -0.183, z, b, 0.523, t, stone);
        blocks(l, b, -0.186, z, t, 0x756f66, seed + Math.floor(l * 61 + z * 107), 0.264);
      };
      let bottom = -0.065;
      for (const [z, t, half] of [
        [0.837, 1.972, r * 0.493],
        [3.13, 5.492, r * 0.637],
        [6.761, 9.093, r * 0.637],
      ]) {
        bed(x - r, x + r, bottom, z);
        bed(x - r, x - half, z, t);
        bed(x + half, x + r, z, t);
        hartCasement(f, w - x - half, w - x + half, z, t, z < 1 ? 2 : 3);
        bottom = t;
      }
      bed(x - r, x + r, bottom, 10.582);
      B(x - r, -0.481, 0.122, x - r + 0.285, 0.213, 10.59, soft);
      for (const z of [5.624, 9.484]) B(x - r - 0.067, -0.527, z, x - r + 0.35, 0.244, z + 0.19, quarryTrim);
    }
    for (const z of [0.573, 2.418, 9.724, 10.366]) {
      B(-0.079, -0.379, z, w + 0.089, 0.285, z + 0.153, soft);
      B(-0.106, -0.426, z + 0.15, w + 0.114, 0.281, z + 0.251, quarryTrim);
    }
    B(-0.054, -0.343, 10.243, w + 0.056, 0.216, 10.649, soft);
  }
  let flue = (x, y, h, count) => {
    B(x - 0.637, y - 1.118, 9, x + 0.637, y + 1.118, h - 3.464, quarryField);
    const base = h - 3.335;
    // Vertical Bath-coloured shafts and a narrow dark coping, as seen
    // above both gables of the south range and from the quadrangle.
    for (const dir of [-1, 1]) {
      place(new V(x + dir * 0.641, y), Y.scale(dir), () =>
        blocks(-1.118, 1.118, 0, base - 2.827, base - 0.313, 0x756b5f, count * 11 + dir, 0.232));
      place(new V(x, y - dir * 1.123), X.scale(dir), () =>
        blocks(-0.643, 0.643, 0, base - 2.827, base - 0.313, 0x827266, count * 19 + dir, 0.232));
    }
    flashing(x, y, base - 1.704, 0.672, 1.143, quarryLead);
    B(x - 0.704, y - 1.157, base - 0.397, x + 0.704, y + 1.157, base - 0.266, stone);
    B(x - 0.74, y - 1.177, base - 0.277, x + 0.743, y + 1.17, base, quarryTrim);
    B(x - 0.635, y - 1.15, base, x + 0.635, y + 1.15, base + 0.076, deep);
    for (let j = 0; j < count; j++) {
      const a = y - 1.106 + ((j + 0.5) * 2.212) / count;
      const c = new M([0xa98c6c, 0x9b7f65, 0xb09470, 0xa68c6c][j], 0.0212);
      B(x - 0.489, a - 0.242, base + 0.07, x + 0.489, a + 0.242, h - 0.259, stone);
      for (let k = 0; k < 9; k++) {
        const z = base + 0.079 + k * 0.332;
        B(x - 0.497, a - 0.247, z, x + 0.497, a + 0.247, z + 0.326, (k+j)%5 ? c : sand);
        for (const s of [-1, 1]) {
          B(x + s * 0.496, a - 0.149, z, x + s * 0.542, a + 0.149, z + 0.326, (k+j)%4 ? sand : c);
        }
      }
      openPot(x, a, h - 0.277, 0.318, 0.51, 0.24, c, deep);
    }
  };
  for (let k of [0, 1]) {
    let x = k ? 770.506 : 725.533;
    hartPorch(k === 1);
    place(new V(x, 91.425, 0), X.clone(), () => {
      for (let i of [0, 1]) {
        let a = 0.173 + i * 6.425;
        B(a - 0.206, -0.418, 0.098, a + 0.206, 0.54, 11.056, duplicate(soft));
        B(a - 0.239, -0.479, 10.822, a + 0.239, 0.576, 11.155, duplicate(bone));
        flue(a, 7.491, 18.94, 4);
      }
    });
  }
  place(new V(735.17, 95.117, 0), X.clone(), () => {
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
    quarryHip(16.629, 9.336, 39.139, 17.954, 10.757, 16.376, 4.83);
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
    course(26.883, 7, 347);
    place(new V(33.703, 0.41, 0), X.clone(), () => {
      course(12.328, 3, 393);
    });
    quarryHip(25.643, 6.293, 52.302, 13.284, 10.716, 15.734, 4.777);
    for (let x of [3.546, 18.667, 36.626, 47.215]) {
      flue(x, 2.918, 17.553, 3);
    }
    B(26.783, 0.234, 0.071, 34.516, 1.487, 6.11, quarryField);
    B(26.783, 0.234, 9.406, 34.516, 1.487, 10.828, quarryField);
    B(26.783, 0.234, 6.11, 28.813, 1.487, 9.406, quarryField);
    B(32.261, 0.234, 6.11, 34.516, 1.487, 9.406, quarryField);
    quarryWindow(30.441, 0.108, 0.307, 3.139, 1.743, 1.665, 0.378, true, 2);
    quarryBand(30.441, -0.331, 3.139, 2.214, 2.086, 0.176, 0.563, duplicate(bone), true);
    hartCasement(segment([32.261, 0.234], [28.813, 0.234]), 0, 3.448, 6.11, 9.406, 4);
    quarryGable(30.641, -0.22, 7.914, 13.047, 10.618, 14.736, duplicate(quarryField));
  });
  quarryHip(752.618, 144.207, 67.024, 18.935, 10.781, 15.816, 7.448);
  // The narrow eastern gallery abuts the gym roof in hart.js. The former
  // 14 m hip was cantilevered across the open lawn and its eastern terrace.
  place(new V(787.772, 123.805, 0), Y.clone(), () => quarryHip(0, 0, 23.84, 5.911, 10.764, 11.483, 2.615));
  for (let q of [new V(701.711, 128.863, 0)]) {
    let u = q.y > 100 ? Y.scale(-1) : X.clone();
    place(q.clone(), u.clone(), () => {
      pole(0, 0, 0.141, 8.704, 0.065, duplicate(quarryLead), 9);
      B(-0.803, -0.04, 8.463, 0.806, 0.046, 8.532, duplicate(quarryLead));
      for (let s of [-1, 1]) {
        B(s * 0.054, -0.019, 4.177, s * 0.756, 0.025, 8.417, new M(s < 0 ? 0x693b7c : 0xb22d41, 0.214));
        for (let k = 0; k < 3; k++) {
          B(
            s * 0.127,
            -0.039,
            4.612 + k * 0.134,
            s * (0.621 - k * 0.087),
            -0.028,
            4.678 + k * 0.134,
            new M(0xdcd6c8),
          );
        }
      }
    });
  }
  B(722.084, 89.927, 0.077, 725.001, 90.371, 1.051, new M(0x8e8881, 0.0216));
  towerRoad();
  label('Hart House', new V(723.543, 89.911, 0.657), X.clone(), 2.282, 0.237, 0.016, new M(0xe8e3d6, 0.24));
}
