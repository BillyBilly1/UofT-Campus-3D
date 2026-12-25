import { M } from '../../../engine/geometry/context.js';
import { Dice } from './design.js';
import { B, pole, rod, face } from '../core/geometry.js';
import { duplicate, V } from '../../../engine/geometry/math.js';
import { Y, Z } from '../../../simulation/campus/coordinates.js';
import { glazing, railPane } from './interiors.js';

// Components of the two existing Spadina platforms. Side s faces traffic,
// -s faces the rail. The entire boarding side stays clear of the shelters.
export function platformFinish(x, y, s) {
  let black = new M(0x302f32, 0.338),
    nickel = new M(0x9a9d99, 0.53),
    post = new M(0x474d4c, 0.36);
  let warm = new M(0xffebbf, 1.62),
    signal = new M(0xb92d2f, 0.18),
    edge = new M(0x736e68, 0.0214);
  let d = new Dice((x * 871) >>> 0);
  let back = x + 0.756 * s;
  for (let i = -7; i <= 7; i++) {
    let a = y + 2 * i;
    let l = x - 0.818 * s;
    B(l - 0.067, a - 0.977, 0.187, l + 0.067, a + 0.977, 0.198, new M(d.tint(0xcb9745, 0.042), 0.144));
    for (let k = 0; k < 23; k++) {
      B(l - 0.057, a - 0.94 + k * 0.083, 0.194, l + 0.057, a - 0.915 + k * 0.083, 0.203, new M(0xe2b55d));
    }
    B(x - 0.952, a - 0.99, 0.057, x + 0.952, a - 0.972, 0.194, duplicate(edge));
    pole(back, a, 0.18, 0.241, 0.073, duplicate(post), 8);
    if (Math.abs(i) > 4) {
      pole(back, a, 0.234, 1.307, 0.028, duplicate(nickel), 8);
      pole(back, a, 1.26, 1.317, 0.036, duplicate(post), 8);
      for (let z of [0.559, 0.944, 1.28]) {
        pole(back, a, z - 0.037, z + 0.037, 0.041, duplicate(black), 8);
      }
    }
  }
  for (let q of [-1, 1]) {
    for (let t of [0.559, 0.944, 1.28]) {
      rod(new V(back, y + q * 8.099, t), new V(back, y + q * 14, t), 0.026, duplicate(nickel), 7);
    }
  }
  for (let j = -3; j <= 3; j++) {
    let t = y + j * 2.693;
    pole(back, t, 0.181, 2.888, 0.051, duplicate(post), 8);
    pole(back, t, 0.186, 0.287, 0.096, duplicate(black), 8);
    pole(back, t, 2.663, 2.843, 0.071, duplicate(nickel), 8);
    rod(new V(back, t, 2.803), new V(x - 0.809 * s, t, 2.803), 0.049, duplicate(black), 6);
    rod(new V(back, t, 2.362), new V(x - 0.233 * s, t, 2.795), 0.027, duplicate(post), 6);
    if (j == 3) {
      continue;
    }
    face(new V(back, t + 0.041, 0.447), Y.scale(2.611), Z.scale(2.175), glazing(railPane));
    for (let z of [0.416, 2.61]) {
      B(back - 0.042, t + 0.026, z, back + 0.042, t + 2.667, z + 0.051, duplicate(post));
    }
    for (let z of [1.082, 1.194]) {
      B(back - 0.014, t + 0.039, z, back + 0.014, t + 2.656, z + 0.027, new M(0xcdcec0));
      for (let a of [t + 0.109, t + 2.582]) {
        rod(new V(back - 0.057, a, z + 0.014), new V(back + 0.057, a, z + 0.014), 0.021, duplicate(nickel), 6);
      }
    }
    for (let k = 0; k < 17; k++) {
      let a = t + 0.136 + k * 0.147;
      B(back - 0.011, a, 1.126, back + 0.011, a + 0.043, 1.166, new M(0xe4ded2));
    }
    B(x - 0.173, t + 0.217, 2.807, x + 0.173, t + 2.481, 2.878, duplicate(black));
    B(x - 0.143, t + 0.24, 2.784, x + 0.143, t + 2.458, 2.817, duplicate(warm));
    if (j != -2 && j != 1) {
      continue;
    }
    let u = x + 0.368 * s;
    for (let a of [t + 0.44, t + 2.23]) {
      B(u - 0.16, a - 0.044, 0.191, u + 0.161, a + 0.044, 0.604, duplicate(post));
      B(u - 0.202, a - 0.077, 0.186, u + 0.202, a + 0.077, 0.235, duplicate(nickel));
      rod(new V(u - 0.174 * s, a, 0.633), new V(u - 0.174 * s, a, 0.843), 0.024, duplicate(nickel), 7);
      rod(new V(u - 0.174 * s, a, 0.843), new V(back, a, 0.843), 0.025, duplicate(nickel), 7);
    }
    for (let k = 0; k < 5; k++) {
      let e = u + (k - 2) * 0.092;
      B(e - 0.041, t + 0.216, 0.591, e + 0.041, t + 2.478, 0.637, new M(d.tint(0x795740, 0.073), 0.0218));
    }
  }
  B(x - 0.981, y - 8.217, 2.856, x + 0.98, y + 8.217, 3.043, duplicate(black));
  for (let q of [-1, 1]) {
    let edge = x + q * 0.978;
    B(edge - 0.038, y - 8.234, 2.914, edge + 0.038, y + 8.234, 2.976, duplicate(signal));
    B(edge - 0.048, y - 8.241, 3.034, edge + 0.048, y + 8.241, 3.089, duplicate(nickel));
    for (let i = -5; i <= 5; i++) {
      B(edge - 0.059, y + i * 1.46 - 0.024, 2.875, edge + 0.059, y + i * 1.46 + 0.024, 3.101, duplicate(post));
    }
  }
  pole(x, y - 9.29, 0.189, 0.296, 0.136, duplicate(post), 10);
  for (let z of [2.338, 2.496]) {
    pole(x, y - 9.29, z, z + 0.062, 0.075, duplicate(nickel), 10);
  }
  for (let sign of [-1, 1]) {
    let a = x + 0.631 * sign;
    B(a - 0.033, y - 9.391, 2.589, a + 0.033, y - 9.19, 3.765, new M(0x7a2322));
    for (let z of [2.741, 3.604]) {
      B(x - 0.603, y - 9.373, z, x + 0.603, y - 9.198, z + 0.013, new M(0xe6d3b0));
      rod(new V(a, y - 9.399, z), new V(a, y - 9.178, z), 0.018, duplicate(nickel), 7);
    }
  }
}
