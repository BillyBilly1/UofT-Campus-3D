import { group, M } from '../../../engine/geometry/context.js';
import { B, quad, rod, ring as _ring, pole, PI } from '../core/geometry.js';
import { duplicate, V } from '../../../engine/geometry/math.js';
import { Dice, place } from './design.js';
import { replaceWindow } from './campus-detail.js';
import { Y, Z } from '../../../simulation/campus/coordinates.js';
import {
  quarryField,
  blocks,
  soft,
  quarryWindow,
  quarryBand,
  quarryTrim,
  quarryGable,
  bone,
  quarryHip,
  quarryChimney,
} from './trail-stone.js';
import { polar } from './botany.js';

// 165 24:00 through 25:44. Three distinct frontages on the Welcome Path.
export function welcome() {
  group('Medical Sciences / vertically ribbed concrete, ribbon lights and soffit');
  let gray = new M(0xa39e96, 0.0214),
    slab = new M(0xbeb6aa, 0.0214),
    bar = new M(0x696864, 0.27),
    glass = new M(0x364449, 0.42);
  let panels = (n, L, h, fins) => {
    B(0, -0.053, -0.056, L, 0.196, h, duplicate(gray));
    let size = L / n;
    let d = new Dice((L * 1158) >>> 0);
    for (let k = 0; k < n; k++) {
      let left = k * size,
        right = left + size;
      B(left, -0.327, 0.156, right - 0.008, 0.074, 1.355, new M(d.tint(0xb1aba1, 0.047), 0.0214));
      replaceWindow(left, right, k);
      B(left, -0.351, 3.171, right - 0.007, 0.074, 3.525, duplicate(slab));
      B(left, -0.411, 1.294, right - 0.007, 0.084, 1.421, duplicate(slab));
      B(left, -0.329, 1.268, left + 0.055, 0.004, 3.307, duplicate(bar));
      if (k % 3 == 1) {
        B(left, -0.366, 1.353, left + 0.28, 0.064, 3.294, duplicate(gray));
      }
      for (let j = 0; j < 3; j++) {
        let z = 3.529 + ((h - 3.529) * j) / 3,
          top = 3.529 + ((h - 3.529) * (j + 1)) / 3;
        B(left, -0.211, z, right - 0.017, 0.031, top - 0.009, new M(d.tint(0xaaa79e, 0.026), 0.0214));
        let b = fins ? z + 0.904 : top - 1.047,
          t = top - 0.271;
        B(left + 0.059, -0.252, b, right - 0.095, -0.2, t, new M(d.tint(0x334346, 0.083), 0.405));
        B(left, -0.332, b - 0.094, right, -0.205, b + 0.032, duplicate(slab));
        B(left, -0.394, z, left + 0.084, 0.036, top - 0.021, duplicate(gray));
        if (fins) {
          for (let s of [0, 1]) {
            let x = left + s * size * 0.5;
            B(x - 0.058, -0.564, z + 0.093, x + 0.072, -0.208, top - 0.117, duplicate(slab));
            B(x + 0.061, -0.541, z + 0.241, x + 0.121, -0.397, top - 0.27, duplicate(bar));
            B(x + 0.066, -0.366, z + 0.099, x + size * 0.5, -0.211, z + 0.302, duplicate(slab));
            B(x + 0.017, -0.471, top - 0.201, x + 0.24, -0.258, top - 0.074, duplicate(gray));
          }
        }
      }
    }
    B(-0.046, -0.312, h - 0.268, L + 0.032, 0.077, h + 0.055, duplicate(gray));
  };
  place(new V(723.321, -184.653, 0), new V(-56, -0.54, 0).unit(), () => {
    panels(38, 56.071, 15.16, false);
  });
  place(new V(766.91, -201.345, 0), new V(-43, -0.42, 0).unit(), () => {
    panels(25, 43.115, 12.135, true);
  });
  group('McMurrich / coursed stone, recessed entrance and green copper hood');
  place(new V(788.861, -181.609, 0), Y.scale(-1), () => {
    B(0, -0.19, -0.132, 42.982, 0.702, 20.401, duplicate(quarryField));
    blocks(0, 42.97, -0.209, 0.325, 17.964, 0x766f5d, 2391, 0.239);
    B(0, -0.404, 0.021, 42.91, 0.624, 0.643, duplicate(soft));
    for (let j = 0; j < 13; ++j) {
      let x = 1.557 + j * 3.31;
      for (let z of [1.316, 5.687, 10.186, 14.64]) {
        if (z < 2 && j == 5) {
          continue;
        }
        let key = j >= 4 && j <= 6;
        quarryWindow(x, -0.253, z, z + 2.114, key ? 1.072 : 0.731, key ? 0.741 : 0.278, key ? 0.229 : 0.113, true, 1);
        if (key) {
          quarryBand(x, -0.682, z + 2.114, 1.33, 0.997, 0.137, 0.462, duplicate(quarryTrim), true);
        }
      }
      if (j % 3 == 1) {
        B(x - 1.787, -0.463, 0.478, x - 1.542, -0.126, 18.331, duplicate(soft));
      }
    }
    let x = 18.107;
    B(x - 1.844, -1.273, 0.111, x + 1.844, 0.19, 4.541, duplicate(soft));
    quarryGable(x, -1.283, 4.322, 2.419, 4.462, 6.181, duplicate(bone));
    for (let s of [-1, 1]) {
      let a = new V(x + s * 2.261, -1.615, 4.46),
        b = new V(x, -1.615, 6.327);
      quad(a.clone(), b.clone(), b.add(Y.scale(2.16)), a.add(Y.scale(2.16)), new M(0x538577, 0.256));
      rod(a.clone(), b.clone(), 0.086, new M(0x4e786f, 0.316), 8);
    }
    quarryWindow(x, -1.309, 0.22, 2.769, 1.095, 1.274, 0.215, true, 2);
    quarryBand(x, -1.727, 2.769, 1.353, 1.515, 0.227, 0.447, duplicate(bone), true);
    B(-0.13, -0.472, 18.951, 43.12, 0.13, 19.291, duplicate(quarryTrim));
  });
  place(new V(748.514, -188.514, 0), new V(34, 0.477, 0).unit(), () => {
    B(0, -0.145, -0.115, 33.925, 0.572, 12.731, duplicate(quarryField));
    for (let i = 0; i < 10; i++) {
      let x = i * 3.35 + 1.513;
      quarryWindow(x, -0.173, 1.142, 3.463, 0.773, 0.313, 0.152, true);
      quarryWindow(x, -0.173, 5.078, 8.247, 0.788, 1.152, 0.169, true);
      B(x + 1.483, -0.384, 0.117, x + 1.713, 0.103, 10.217, duplicate(soft));
    }
    B(0, -0.277, 9.949, 33.965, 0.114, 10.16, duplicate(quarryTrim));
    quarryHip(16.73, 6.331, 34.551, 13.113, 12.811, 16.441, 3.771);
    for (let j = 0; j < 3; j++) {
      quarryChimney(2.8 + 11.66 * j, 3.048, 12.036, 18.471, 3);
    }
  });
  group('Temerty / ring stands and weathered steel sculpture');
  for (let j = 0; j < 2; j++) {
    for (let k = 0; k < 8; k++) {
      let p = new V(728.5 + j * 2.166 + k * 0.633, -178.512 + j * 1.523 - k * 0.101, 0.17);
      rod(p.clone(), p.add(Z.scale(0.893)), 0.034, duplicate(bar), 8);
      _ring(p.add(Z.scale(0.543)), Y.clone(), Z.clone(), 0.232, 0.027, duplicate(bar), 16);
    }
  }
  let p = new V(710.518, -172.642, 0.164);
  pole(p.x, p.y, 0.151, 0.334, 1.39, duplicate(slab), 24);
  for (let j = 0; j < 4; j++) {
    let a = (j * PI) / 2.0;
    let corner = (u, t) => {
      let r = 1.06 - 0.527 * Math.sin(t * PI);
      return p.add(polar(a + u * 1.374 + t * 1.96).scale(r)).add(Z.scale(0.138 + t * (4.974 + 0.527 * u)));
    };
    for (let l = 0; l < 16; l++) {
      let t = l * 0.0625;
      let A = corner(0, t),
        B1 = corner(1, t),
        C = corner(1, t + 0.0625),
        D = corner(0, t + 0.0625);
      quad(A.clone(), B1.clone(), C.clone(), D.clone(), new M(j & 1 ? 0x9f8370 : 0x977b69, 0.253));
      rod(A.clone(), D.clone(), 0.036, new M(0x674536, 0.334), 6);
    }
  }
}
