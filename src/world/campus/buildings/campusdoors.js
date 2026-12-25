import { M, group, block } from '../../../engine/geometry/context.js';
import { place, label } from './design.js';
import { V, duplicate } from '../../../engine/geometry/math.js';
import { foyer, curtain, southStair } from './portals.js';
import { B, rod, face, pole, quad } from '../core/geometry.js';
import { X, Y, Z } from '../../../simulation/campus/coordinates.js';
import { rail as _rail } from './landmarks.js';
import { glazing, railPane, shopPane, upperPane } from './interiors.js';

// Entrance studies. Door widths and interior fixtures are reconstructed.
export function researchEntrances() {
  let iron = new M(0x414442, 0.32),
    bronze = new M(0x846044, 0.53),
    brick = new M(0x964939, 0.0215),
    ash = new M(0xbfae94, 0.0216);
  let cement = new M(0xb6aea2, 0.0214),
    cream = new M(0xdccbad, 0.0216),
    light = new M(0xffdfaf, 1.676),
    slate = new M(0x383b42, 0.36);
  group('Anthropology / Ursula Franklin vestibule and service bays');
  place(new V(327.91, -202.008, 0), new V(-1, 0.00154, 0), () => {
    foyer(4.164, 0.177, 3.467, 2.68);
    B(-4.185, -0.114, 3.463, 4.181, 2.226, 4.053, duplicate(brick));
    B(-4.25, -1.398, 3.125, 4.248, 0.212, 3.331, duplicate(slate));
    B(-4.26, -1.421, 3.277, 4.261, 0.181, 3.38, new M(0x73706a));
    B(-4.021, -0.186, 2.533, 4.024, 0.24, 3.205, new M(0x42322e));
    label('Anthropology', new V(0, -0.211, 2.861), X.clone(), 3.923, 0.379, 0.059, new M(0xe6dcd0));
    for (let s of [-1, 1]) {
      B(s * 3.686, -0.251, -0.065, s * 4.186, 1.064, 3.956, duplicate(brick));
      B(s * 1.204, -0.217, 0.065, s * 1.546, 1.473, 3.354, duplicate(iron));
      for (let z of [0.31, 2.46]) {
        B(s * 1.482, -0.31, z, s * 3.723, 0.316, z + 0.121, duplicate(cement));
      }
      B(s * 3.641, -0.261, 1.274, s * 4.169, -0.237, 2.374, new M(0x493e32));
      for (let k = 0; k < 5; k++) {
        B(s * 3.704, -0.279, 1.494 + k * 0.127, s * 4.097, -0.262, 1.538 + k * 0.127, new M(0xb79264));
      }
      rod(new V(s * 3.29, -0.049, 3.698), new V(s * 3.29, -1.307, 3.382), 0.028, duplicate(iron), 6);
    }
    for (let j = 0; j < 6; j++) {
      let a = (j - 3) * 1.22;
      curtain(a, 1.22, j == 2 || j == 3 ? 0.894 : 0.097, 0.177, 2.682, duplicate(bronze), j == 2 || j == 3, j == 2);
      B(a + 0.211, -0.912, 3.081, a + 0.927, -0.728, 3.17, duplicate(light));
    }
    B(-4.268, -3.127, 0.016, 4.267, 0.06, 0.178, duplicate(cement));
    B(-4.271, -6.203, -0.065, 4.26, -3.114, 0.164, duplicate(cement));
    for (let i = -4; i < 5; i++) {
      B(i - 0.01, -6.116, 0.162, i + 0.01, -3.12, 0.166, new M(0x7e7870));
    }
    B(-6.86, -2.64, -0.03, -5.187, -1.303, 0.551, duplicate(cement));
    for (let k = 0; k < 3; k++) {
      let a = k * 1.027;
      let point = (i) => {
        let theta = i * 0.233 + k * 0.784;
        return new V(
          -6.012 + 0.741 * Math.cos(a) * Math.sin(theta),
          -1.979 + 0.567 * Math.sin(a) * Math.sin(theta),
          1.476 + 0.977 * Math.cos(theta),
        );
      };
      for (let j = 0; j < 24; j++) {
        rod(point(j), point(j + 1), 0.086 + 0.031 * Math.cos(j * 0.285), new M(0x4c584b, 0.41), 8);
      }
    }
  });
  block(333.105, -200.76, 334.79, -199.241);
  group('Bancroft / south entrance, board and foundation wall');
  place(new V(260.71, -89.659, 0), X.clone(), () => {
    B(-13.332, -0.179, -0.271, 12.848, 0.097, 0.552, new M(0x857a6a, 0.0216));
    B(-13.36, -0.268, 0.458, 12.864, 0.106, 0.595, duplicate(ash));
    foyer(2.511, 0.521, 3.433, 2.715);
    B(-2.698, -0.129, 3.247, 2.694, 0.858, 4.053, duplicate(brick));
    B(-2.73, -0.359, 3.155, 2.76, 0.331, 3.767, duplicate(ash));
    label('BANCROFT BUILDING', new V(0, -0.386, 3.446), X.clone(), 4.487, 0.273, 0.031, new M(0x423f38));
    for (let s of [-1, 1]) {
      B(s * 1.973, -0.364, -0.108, s * 2.704, 0.774, 3.323, duplicate(brick));
      B(s * 2.05, -0.482, 2.787, s * 2.653, 0.101, 3.199, duplicate(cream));
      B(s * 2.223, -0.481, 1.942, s * 2.462, -0.351, 2.554, duplicate(iron));
      B(s * 2.261, -0.503, 1.997, s * 2.422, -0.413, 2.498, duplicate(light));
      _rail(new V(s * 1.582, -1.71, 0.243), new V(s * 1.582, -0.566, 0.592), Y.clone());
    }
    for (let k = -2; k < 2; k++) {
      curtain(k, 0.998, 0.331, 0.519, 3.19, duplicate(iron), k == -1 || k == 0, k == -1);
    }
    southStair(1.938, -1.765, 3, 0.156, 0.374, duplicate(ash));
    B(-1.94, -0.871, 0.096, 1.943, 0.92, 0.521, duplicate(ash));
    B(-2.01, -4.532, -0.126, 2.017, -1.601, 0.148, duplicate(cement));
    B(3.186, -0.272, 0.761, 4.981, 0.011, 1.971, duplicate(iron));
    for (let k = 0; k < 8; k++) {
      let x = 3.276 + (k % 4) * 0.404,
        z = 0.823 + Math.trunc(k / 4) * 0.487;
      B(x, -0.292, z, x + 0.342, -0.266, z + 0.401, new M(k == 3 ? 0xabbcc2 : k == 4 ? 0xd2a262 : 0xefe6cc));
      for (let j = 0; j < 5; j++) {
        B(x + 0.018, -0.296, z + 0.071 + j * 0.056, x + 0.299, -0.285, z + 0.081 + j * 0.056, new M(0x73716c));
      }
    }
    face(new V(3.22, -0.324, 0.819), X.scale(1.706), Z.scale(1.067), glazing(railPane));
    for (let z of [0.779, 1.897]) {
      B(3.195, -0.353, z, 4.997, -0.161, z + 0.067, duplicate(bronze));
    }
  });
  group('North Borden / green doors, transom, stone capitals and service return');
  place(new V(204.815, -130.265, 0), new V(12.49, -13.27, 0).unit(), () => {
    let paint = new M(0x285143, 0.0219),
      trim = new M(0x1c382f, 0.0219);
    B(-2.336, -0.071, -0.16, -1.251, 1.052, 4.61, duplicate(brick));
    B(1.251, -0.071, -0.16, 2.339, 1.052, 4.61, duplicate(brick));
    B(-1.31, -0.091, 3.278, 1.34, 0.737, 4.58, duplicate(brick));
    B(-1.302, 0.421, 0.188, 1.304, 0.628, 3.604, new M(0x292e2d));
    for (let s of [-1, 1]) {
      B(s * 1.184, 0.12, 0.659, 0, 0.273, 2.916, paint);
      B(s * 1.021, 0.082, 0.834, s * 0.125, 0.139, 1.587, trim);
      B(s * 0.966, 0.061, 0.887, s * 0.184, 0.121, 1.532, paint);
      B(s * 1.017, 0.091, 1.748, s * 0.158, 0.162, 2.68, new M(0x272f34));
      B(s * 0.997, 0.057, 1.782, s * 0.191, 0.089, 2.65, glazing(shopPane));
      pole(s * 0.119, -0.038, 1.395, 1.91, 0.024, duplicate(bronze), 7);
      let x = 1.552 * s;
      B(x - 0.329, -0.496, 0.065, x + 0.339, 0.29, 0.974, duplicate(ash));
      pole(x, -0.185, 0.768, 3.146, 0.236, duplicate(cream), 12);
      for (let z of [0.883, 1.061, 2.771, 2.871, 3.023]) {
        pole(x, -0.185, z, z + 0.081, 0.286, duplicate(ash), 12);
      }
      B(x - 0.354, -0.517, 3.088, x + 0.354, 0.216, 3.353, duplicate(cream));
      _rail(new V(1.191 * s, -2.19, 0.241), new V(1.191 * s, -0.369, 0.743), Y.clone());
    }
    for (let z of [3.302, 3.419, 3.876]) {
      B(-1.991, -0.612, z, 1.988, 0.172, z + 0.145, duplicate(cream));
    }
    B(-2.051, -0.491, 3.452, 2.076, 0.277, 3.876, duplicate(ash));
    for (let j = -6; j <= 6; j++) {
      B(j * 0.267, -0.636, 3.628, j * 0.267 + 0.123, -0.157, 3.86, duplicate(cream));
    }
    for (let k = -4; k <= 4; k++) {
      B(k * 0.286, -0.083, 2.888, k * 0.286 + 0.039, 0.108, 3.356, paint);
    }
    southStair(1.471, -2.16, 4, 0.157, 0.36, duplicate(ash));
    B(-1.465, -0.938, 0.062, 1.465, 0.132, 0.684, duplicate(ash));
    B(-1.547, -8.237, -0.473, 1.543, -2.113, 0.146, duplicate(cement));
    B(-5.066, -1.184, 0.684, -2.531, -1.106, 1.764, new M(0xe0ded4));
    for (let x of [-4.937, -2.671]) {
      pole(x, -1.12, 0.026, 1.734, 0.051, duplicate(slate));
    }
    label('North Borden Building', new V(-3.799, -1.195, 1.435), X.clone(), 2.322, 0.171, 0.017, new M(0x273640));
    label('563 Spadina Crescent', new V(-3.799, -1.194, 1.013), X.clone(), 2.102, 0.138, 0.018, new M(0x383d42));
  });
  place(new V(223.72, -107.57, 0.01), X.scale(-1), () => {
    for (let z of [3.81, 4.34, 8.43, 8.81]) {
      B(-1.794, -0.164, z, 1.797, 0.177, z + 0.126, duplicate(cream));
    }
    for (let j = -5; j <= 5; j++) {
      B(j * 0.298, -0.313, 8.661, j * 0.298 + 0.14, 0.039, 8.857, duplicate(ash));
    }
    for (let s of [-1, 1]) {
      pole(s * 1.487, -0.149, 0.245, 8.779, 0.063, duplicate(bronze), 7);
    }
  });
}

// Huron: actual stair flights and a slender metal stair enclosure above the
// limestone water table. The dark spandrels sit behind a single outer pane.
export function stairBay() {
  group('Earth Sciences / limestone corner and metal stair mullions');
  let ash = new M(0xc6b591, 0.0216),
    metal = new M(0x82827c, 0.511),
    charcoal = new M(0x474944, 0.33),
    rail = new M(0x9c9d97, 0.571);
  place(new V(307.834, -118.472, 0), Y.clone(), () => {
    B(-2.808, -0.221, -0.182, 2.8, 3.5, 0.67, duplicate(ash));
    B(-2.807, 3.07, 0.61, 2.81, 3.41, 17.51, new M(0x8d887b, -1.42));
    for (let s of [-1, 1]) {
      B(2.197 * s, -0.407, 0.63, 2.795 * s, 3.26, 17.517, duplicate(ash));
      B(2.084 * s, -0.688, 0.612, 2.228 * s, 3.064, 17.55, metal);
    }
    for (let j = 0; j < 8; j++) {
      let z = 0.707 + j * 2.08;
      let s = j % 2 ? 1 : -1;
      let y = j % 2 ? 0.463 : 1.66;
      for (let i = 0; i < 12; i++) {
        let x = s * (1.381 - i * 0.251);
        B(x - 0.141, y, z + i * 0.173, x + 0.141, y + 1.166, z + i * 0.173 + 0.143, new M(0xaea89e));
        if (i % 4 == 0) {
          pole(x, y + 0.04, z + i * 0.173, z + i * 0.173 + 1.151, 0.022, duplicate(rail), 6);
        }
      }
      rod(new V(s * 1.41, y + 0.04, z + 1.152), new V(-s * 1.41, y + 0.04, z + 3.054), 0.037, duplicate(rail), 7);
      B(s * 1.426, 0.351, z - 0.11, s * 2.181, 2.951, z + 0.114, new M(0xaca295));
      B(-2.102, -0.546, z - 0.08, 2.101, -0.349, z + 0.131, duplicate(charcoal));
      for (let i = -2; i < 2; i++) {
        face(new V(i * 1.039, -0.493, z + 0.097), X.scale(1.039), Z.scale(1.993), glazing(shopPane));
      }
    }
    for (let i = -2; i <= 2; i++) {
      B(i * 1.039 - 0.046, -0.599, 0.647, i * 1.039 + 0.046, -0.376, 17.425, metal);
    }
    B(-2.799, -0.744, 17.269, 2.808, 3.188, 17.637, duplicate(ash));
    B(-2.844, -0.786, 17.631, 2.842, 3.077, 17.72, duplicate(charcoal));
  });
  block(307.77, -121.293, 308.579, -115.656);
}

export function gabledBay() {
  group('Galbraith view / projecting bay, brick arches, enclosed porch and garden');
  place(new V(442.068, -218.812, 0), Y.clone(), () => {
    let buff = new M(0xc4a879, 0.0215),
      red = new M(0x98483b, 0.0215),
      sand = new M(0xceb897, 0.0216),
      sash = new M(0xe0d5b8, 0.0219);
    let lead = new M(0x4a504e, 0.26),
      green = new M(0x345142, 0.0219),
      brass = new M(0xa88853, 0.52);
    B(-2.981, 0.122, -0.176, 2.982, 1.461, 14.151, duplicate(buff));
    B(-2.911, -0.118, 0.027, 2.913, 0.42, 0.716, duplicate(sand));
    for (let j = 0; j < 3; j++) {
      let bottom = 0.124 + j * 4.672;
      for (let a of [3.586, 3.843, 4.185, 4.529]) {
        B(-2.901, -0.106, bottom + a, 2.91, 0.251, bottom + a + 0.098, duplicate(red));
      }
      if (j) {
        for (let s of [-1, 1]) {
          let x = s * 1.291;
          B(x - 0.73, 0.026, bottom + 1.013, x + 0.73, 0.148, bottom + 3.703, new M(0x43352e));
          face(new V(x - 0.716, -0.018, bottom + 1.017), X.scale(1.434), Z.scale(2.663), glazing(upperPane));
          for (let u of [-0.733, 0, 0.733]) {
            B(x + u - 0.048, -0.116, bottom + 1.004, x + u + 0.048, 0.078, bottom + 3.712, duplicate(sash));
          }
          for (let t of [1.014, 2.308, 3.031, 3.659]) {
            B(x - 0.739, -0.117, bottom + t, x + 0.742, 0.023, bottom + t + 0.079, duplicate(sash));
          }
          B(x - 0.896, -0.329, bottom + 0.813, x + 0.894, 0.07, bottom + 1.026, duplicate(sand));
          for (let i = -5; i <= 5; i++) {
            let a = (i - 0.467) * 0.185,
              b = (i + 0.467) * 0.185;
            let p = (t, r) => {
              return new V(x + Math.sin(t) * r, -0.161, bottom + 3.023 + Math.cos(t) * r);
            };
            quad(p(a, 0.877), p(b, 0.877), p(b, 1.12), p(a, 1.12), duplicate(i ? red : sand));
          }
        }
      }
    }
    B(-1.482, -0.141, 0.59, 1.48, 0.231, 3.755, duplicate(green));
    B(-2.343, -1.824, 0.067, 2.336, 0.25, 0.634, duplicate(sand));
    southStair(1.281, -3.169, 4, 0.141, 0.349, duplicate(sand));
    for (let s of [-1, 1]) {
      _rail(new V(1.251 * s, -3.141, 0.22), new V(1.251 * s, -1.859, 0.654), Y.clone());
      B(s * 1.011, -0.241, 0.639, s * 0.064, -0.163, 2.849, duplicate(green));
      B(s * 0.971, -0.253, 1.573, s * 0.156, -0.164, 2.711, new M(0x343739));
      pole(0.144 * s, -0.316, 1.424, 1.917, 0.021, duplicate(brass), 8);
      for (let x of [s * 1.139, s * 2.167]) {
        B(x - 0.087, -1.667, 0.642, x + 0.087, -1.511, 3.762, duplicate(sash));
        B(x - 0.155, -1.712, 0.639, x + 0.153, -1.438, 1.16, duplicate(sand));
        B(x - 0.155, -1.732, 3.493, x + 0.154, -1.432, 3.717, duplicate(sash));
      }
      face(new V(s * 2.172, -1.551, 1.108), Y.scale(1.589), Z.scale(2.313), glazing(shopPane));
      face(new V(s > 0 ? 1.14 : -2.172, -1.559, 1.119), X.scale(1.041), Z.scale(2.317), glazing(shopPane));
      for (let t of [1.167, 2.143, 3.087, 3.41]) {
        B(s * 1.136, -1.661, t, s * 2.183, -1.51, t + 0.079, duplicate(sash));
        B(s * 2.146, -1.662, t, s * 2.223, 0.126, t + 0.083, duplicate(sash));
      }
    }
    B(-2.449, -1.881, 3.618, 2.452, 0.152, 3.833, duplicate(sash));
    for (let side of [1, -1]) {
      let a = new V(2.483 * side, -1.909, 3.827),
        b = new V(1.106 * side, -0.026, 4.569),
        c = new V(2.483 * side, 0.064, 3.827);
      quad(a.clone(), b.clone(), c.clone(), c.clone(), duplicate(lead));
      rod(a.clone(), b.clone(), 0.036, new M(0x676e64), 6);
    }
    quad(
      new V(-2.483, -1.909, 3.827),
      new V(2.483, -1.909, 3.827),
      new V(1.106, -0.026, 4.569),
      new V(-1.106, -0.026, 4.569),
      duplicate(lead),
    );
    B(-3.011, -0.483, 13.736, 3.014, 0.421, 14.148, duplicate(sand));
    for (let j = -8; j <= 8; j++) {
      B(j * 0.336 - 0.073, -0.358, 13.501, j * 0.336 + 0.073, 0.09, 13.784, duplicate(red));
    }
  });
  for (let s of [-1, 1]) {
    block(442.147, -218.81 + s * 1.699 - 0.54, 443.886, -218.81 + s * 1.699 + 0.54);
  }
}
