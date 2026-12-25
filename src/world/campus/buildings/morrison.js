import { tile, B, steel, black, pole, rod, ring, iron2, PI } from '../core/geometry.js';
import { group, M as _M, block } from '../../../engine/geometry/context.js';
import { Dice, Wall, place, rosette, slabs } from './design.js';
import { duplicate, V } from '../../../engine/geometry/math.js';
import { Y, X, Z } from '../../../simulation/campus/coordinates.js';
import { glazing, upperPane } from './interiors.js';
import { soffit } from './college.js';
import { oval } from '../core/shapes.js';

export const morrisonClay = 0xb99874;

export const ink = 0x2f3239;

export const lintel = 0xb8aa96;

export const flashing = 0x4b535c;

export const morrisonDoor = 106.2;

export function morrisonBrick(f, a, b, z, h, d) {
  if (b <= a || h <= z) {
    return;
  }
  f.part(a, b, d + 0.024, d + 0.41, z, h, tile('buff', 2.06, 0xad8a63));
  f.bond(a, b, z, h, d, morrisonClay, 0.215, 0.069);
}

export function morrisonTower() {
  group('Morrison Hall / charcoal rainscreen and stacked study rooms');
  let r = new Dice(675012);
  let zinc = new _M(0x3b4046, 0.312);
  B(483.853, 98.49, 6.244, 500.897, 114.121, 39.303, duplicate(zinc));
  B(485.849, 101.39, 39.234, 498.265, 111.785, 44.36, new _M(0x474643));
  B(487.239, 100.887, 39.4, 497.441, 101.401, 43.957, new _M(0x323638));
  for (let i = 0; i < 16; i++) {
    B(487.483 + i * 0.621, 100.776, 39.712, 487.531 + i * 0.621, 100.889, 43.857, new _M(steel));
  }
  for (let side of [-1, 1]) {
    let f = new Wall(side < 0 ? 96.941 : 116.194, -side);
    f.part(483.78, 500.984, 1.306, 2.121, 6.981, 32.875, duplicate(zinc));
    let pitch = 2.457;
    for (let j = 0; j < 9; j++) {
      let z = 6.941 + 2.882 * j;
      f.part(483.74, 501.016, 0.017, 0.22, z, z + 0.686, duplicate(zinc));
      for (let i = 0; i < 7; i++) {
        let a = 483.776 + pitch * i,
          b = a + pitch;
        f.part(a, a + 0.243, -0.137, 1.39, z, z + 2.882, new _M(0x47454a));
        f.part(b - 0.144, b, -0.069, 1.39, z, z + 2.882, new _M(0x3f4246));
        f.part(a + 0.208, b - 0.062, -0.078, 1.393, z + 0.475, z + 0.663, new _M(0x73716c));
        f.part(a + 0.196, b - 0.087, -0.024, 1.379, z + 2.695, z + 2.889, new _M(0x5d5c60));
        f.glass(a + 0.255, b - 0.151, 0.147, z + 0.683, z + 2.734, 2, 0.039, ink, true);
        f.panel(
          a + 0.257,
          b - 0.146,
          1.075,
          z + 0.682,
          z + 2.735,
          new _M(r.pick([0x313035, 0x514a46, 0x373435, 0x393a40])),
        );
        if (r.sample() < 0.596) {
          f.panel(
            a + 0.276,
            b - 0.17,
            0.302,
            z + r.sample(0.764, 2.121),
            z + 2.685,
            new _M(r.pick([0x888680, 0x827c70, 0x6d675c])),
          );
        }
        if (r.sample() < 0.194) {
          f.panel(a + 0.612, b - 0.325, 0.836, z + 2.436, z + 2.641, new _M(0xf5dfbf, 1.356));
        }
      }
    }
    f.part(483.731, 500.984, -0.153, 1.731, 32.852, 32.964, new _M(0x706c68));
    for (let j = 0; j < 2; j++) {
      let z = 32.965 + j * 3.172;
      f.part(483.741, 501.054, 1.224, 2.027, z, z + 0.91, duplicate(zinc));
      f.glass(483.744, 501.071, 1.291, z + 0.92, z + 3.123, 12, 0.088, ink, true);
      f.part(483.529, 501.131, 1.148, 2.016, z + 3.115, z + 3.204, duplicate(zinc));
    }
  }
  B(480.911, 104.019, 35.9, 484.269, 108.94, 39.318, new _M(0x414149));
  B(500.787, 104.075, 35.6, 503.93, 109.133, 39.318, new _M(0x474348));
  for (let i = 0; i < 18; i++) {
    B(480.792, 104.132, 36.23 + i * 0.139, 480.957, 108.817, 36.287 + i * 0.139, new _M(0x696760));
  }
  place(new V(480.71, 0, 0), Y.clone(), () => {
    let f = new Wall(0, -1);
    for (let side of [-1, 1]) {
      let a = side < 0 ? 98.212 : 109.506,
        b = side < 0 ? 102.89 : 114.372;
      f.part(a, b, 0.062, 3.4, 6.97, 36.306, tile('grit', 2.43, 0x474c50));
      for (let i = 0; i < 46; i++) {
        let z = 7.103 + 0.63 * i;
        f.part(a, b, -0.024, 0.137, z, z + 0.605, new _M(i % 8 ? 0x44494f : 0x474e52, 0.261));
        f.part(a, b, -0.031, -0.002, z, z + 0.016, duplicate(zinc));
      }
      for (let x of [a + 0.148, (a + b) * 0.5, b - 0.154]) {
        f.part(x, x + 0.051, -0.153, 0.043, 7.005, 36.358, new _M(0x32343a));
      }
      for (let j = 0; j < 10; j++) {
        let z = 7.617 + 2.842 * j,
          x = side > 0 ? b - 1.761 : a + 0.435;
        f.part(x - 0.061, x + 1.354, -0.167, 0.071, z - 0.067, z + 2.171, duplicate(zinc));
        f.panel(x, x + 1.311, -0.169, z, z + 2.086, new _M(r.pick([0x70695f, 0x74685f, 0x35343a])));
        f.glass(x, x + 1.312, -0.192, z, z + 2.086, 1, 0.051, ink, true);
      }
      f.part(a, b, -0.089, 3.39, 36.264, 36.364, new _M(steel));
    }
    f.part(102.897, 109.524, 2.431, 3.703, 4.56, 35.973, new _M(0x413f3a, 0.14));
    for (let k = 0; k < 11; k++) {
      let z = 4.557 + 2.875 * k;
      f.part(102.886, 109.531, -1.32, 3.411, z, z + 0.167, new _M(0x44474c));
      f.part(102.906, 109.512, -1.326, -1.112, z + 0.173, z + 0.57, new _M(0x3e434a));
      f.glass(102.896, 109.524, -1.282, z + 0.577, z + 2.871, 5, 0.061, 0x292e34, k > 2);
      for (let l of [102.912, 109.512]) {
        B(l - 0.061, -2.455, z, l + 0.061, 0.061, z + 2.877, duplicate(zinc));
        B(l - 0.043, 0.064, z + 0.221, l + 0.041, 1.257, z + 2.837, glazing(upperPane));
        for (let h of [0.17, 2.806]) {
          B(l - 0.068, 0, z + h, l + 0.06, 1.273, z + h + 0.068, new _M(ink));
        }
      }
      for (let i = 0; i < 5; i++) {
        let l = 102.909 + i * 1.318;
        if (r.sample() < 0.46) {
          f.panel(l + 0.044, l + 1.284, -1.05, z + r.sample(0.742, 2.51), z + 2.82, new _M(0x85827b));
        }
        if (k < 4 || r.sample() < 0.47) {
          soffit(f.p(l + 0.609, 0.151, z + 2.714), 0.636, 0.414, 0xfce6cc, 1.692);
          f.part(l + 0.095, l + 1.109, 0.457, 1.15, z + 0.891, z + 0.949, new _M(0x7c5e46));
        }
      }
    }
    for (let i = 0; i <= 5; i++) {
      let l = 102.891 + i * 1.323;
      f.part(l - 0.039, l + 0.038, -1.409, -1.293, 4.517, 36.327, new _M(0x242830));
    }
    f.part(102.831, 109.632, -1.438, 3.275, 36.173, 36.332, new _M(0x3d4046));
  });
}

export function atrium() {
  group('75 St George / shelter and two-storey entrance');
  let f = new Wall(0, -1);
  let metal = 0x404449;
  for (let x of [102.634, 109.632]) {
    f.part(x - 0.29, x + 0.289, -0.494, 1.979, 0.144, 4.061, tile('grit', 2.561, 0xdcb994));
    f.part(x - 0.289, x + 0.29, -0.516, 1.982, 0.143, 0.331, new _M(0xb1a289));
    for (let k = 1; k < 4; k++) {
      f.panel(x - 0.289, x + 0.289, -0.496, k * 0.843, k * 0.843 + 0.009, new _M(0x6f5e4e));
    }
  }
  f.part(102.326, 109.933, -0.501, 2.021, 3.144, 4.093, tile('grit', 2.575, 0xd8b691));
  f.text('M O R R I S O N   H A L L', morrisonDoor, -0.541, 3.637, 5.961, 0.202, 0.038, new _M(0xc8b394, 0.528));
  f.part(102.313, 109.952, -0.398, 2.017, 4.103, 4.571, new _M(ink));
  f.part(102.852, 109.411, 1.696, 1.862, 2.881, 3.147, new _M(metal));
  f.glass(102.931, 105.052, 1.783, 0.148, 2.892, 1, 0.085, ink);
  f.doors(106.174, 1.783, 0.159, 1.112, 2.693, ink, 2);
  f.glass(107.301, 109.337, 1.783, 0.151, 2.889, 1, 0.083, ink);
  f.text('75', 108.241, 1.758, 1.567, 0.667, 0.427, 0.011, new _M(0xe2ddd9));
  f.text('St. George Street', 108.237, 1.757, 1.169, 1.412, 0.124, 0.004, new _M(0xdadbd9));
  f.part(103.111, 103.533, 1.606, 1.861, 0.555, 1.609, new _M(0x454749));
  f.panel(103.149, 103.478, 1.603, 1.224, 1.527, new _M(black));
  f.panel(103.174, 103.451, 1.599, 1.372, 1.481, new _M(0x7c9890, 1.513));
  for (let j = 0; j < 9; j++) {
    let x = 103.196 + 0.724 * j;
    f.part(x, x + 0.005, -0.387, 1.723, 3.138, 3.147, new _M(0x57473b));
    if (j % 2 == 1) {
      pole(x, -0.462, 3.106, 3.138, 0.134, new _M(0x645a4d), 16);
      pole(x, -0.462, 3.097, 3.107, 0.092, new _M(0xffedc2, 2.714), 16);
    }
  }
  f.part(102.623, 109.525, 1.508, 7.794, 0.096, 0.157, tile('bed', 2.84, 0xaa9577));
  f.part(102.751, 109.522, 1.57, 7.716, 3.047, 3.312, new _M(0xa9a59a));
  f.part(102.622, 109.565, 7.517, 7.872, 0.15, 3.111, new _M(0xa8967c));
  f.part(102.738, 102.986, 1.697, 7.723, 0.139, 3.137, new _M(0x90795f));
  f.part(109.333, 109.592, 1.697, 7.723, 0.136, 3.167, new _M(0xac9d86));
  f.glass(103.058, 105.103, 4.553, 0.155, 2.904, 2, 0.055, metal);
  f.doors(106.159, 4.553, 0.163, 1.042, 2.643, metal);
  f.glass(107.229, 109.316, 4.553, 0.155, 2.904, 2, 0.055, metal);
  f.part(103.01, 109.334, 4.443, 4.722, 2.809, 3.189, new _M(ink));
  f.part(103.211, 105.149, 5.963, 6.753, 0.163, 1.244, new _M(0x875e44));
  f.part(103.173, 105.19, 5.88, 6.865, 1.212, 1.267, new _M(0xab9d84));
  for (let x of [103.703, 105.506, 107.143, 108.547]) {
    for (let d of [2.558, 3.863, 5.934]) {
      soffit(f.p(x, d, 3.013), 0.721, 0.436, 0xffe5c9, 2.423);
    }
  }
  f.text('Welcome', 106.316, 7.503, 1.802, 1.211, 0.149, 0.021, new _M(0x332c29));
  f.part(107.846, 109.154, 5.792, 6.33, 0.17, 0.692, new _M(0x674637));
  f.part(107.878, 109.182, 6.31, 6.58, 0.185, 1.297, new _M(0x623f32));
}

export function morrisonWings() {
  group('Morrison / Ferguson dining hall and coffee window');
  let f = new Wall(0, -1);
  f.part(89.617, 102.932, 3.665, 26.746, 0.14, 7.327, tile('buff', 2.149, 0xb18d72));
  f.part(109.521, 116.931, 4.532, 24.31, 0.146, 7.393, tile('buff', 2.132, 0xaa8e79));
  f.part(104.842, 117.286, 24.306, 63.369, 0.144, 10.506, tile('buff', 2.38, 0xb6957e));
  f.part(89.73, 102.764, 0.015, 3.882, 7.337, 7.507, new _M(0x534b47));
  f.part(109.573, 116.938, -0.027, 4.681, 7.331, 7.462, new _M(0x494843));
  f.part(89.726, 102.638, -0.093, 1.906, 0.133, 0.37, tile('grit', 1.9, lintel));
  f.part(109.718, 116.981, -0.084, 1.886, 0.14, 0.365, tile('grit', 1.9, lintel));
  morrisonBrick(f, 89.79, 90.696, 0.355, 7.339, 0);
  morrisonBrick(f, 90.696, 94.543, 4.873, 7.334, 0);
  f.part(90.698, 94.544, 1.296, 3.694, 0.144, 4.88, new _M(ink));
  f.part(90.716, 94.523, 1.161, 1.312, 0.154, 4.563, new _M(0x26252a));
  for (let j = 0; j < 21; j++) {
    f.panel(90.749, 94.479, 1.145, 0.228 + j * 0.202, 0.251 + j * 0.202, new _M(0x666569));
  }
  for (let x of [90.66, 94.544]) {
    f.part(x - 0.056, x + 0.094, 0, 1.305, 0.146, 4.883, new _M(morrisonClay));
    pole(x, -0.02, 0.142, 1.477, 0.074, new _M(0xdba541), 12);
    pole(x, -0.02, 1.457, 1.501, 0.079, new _M(0xc69132), 12);
  }
  morrisonBrick(f, 94.546, 97.565, 0.357, 7.348, 0);
  morrisonBrick(f, 97.565, 99.735, 5.21, 7.331, 0);
  f.part(97.558, 99.739, -0.188, 0.496, 0.338, 0.602, tile('grit', 1.81, 0xac9d8e));
  f.part(97.565, 99.748, 0.689, 1.31, 0.598, 5.214, new _M(0x17181b));
  f.glass(97.579, 99.729, 0.292, 0.593, 5.211, 1, 0.097, 0x242529);
  f.part(97.616, 99.725, 0.246, 0.293, 4.603, 4.717, new _M(ink));
  morrisonBrick(f, 99.735, 102.368, 0.35, 7.33, 0);
  f.part(100.352, 101.216, -0.021, 0.008, 1.782, 2.107, new _M(0xe6dfdb));
  f.panel(100.379, 101.194, -0.023, 1.803, 2.087, new _M(0x752429));
  f.text('Staff Only', 100.798, -0.027, 1.952, 0.634, 0.111, 0.005, new _M(0xfff4ed));
  for (let x of [100.196, 100.628]) {
    f.part(x - 0.104, x + 0.104, -0.113, 0.023, 1.168, 1.357, new _M(0x77706a));
    f.panel(x - 0.063, x + 0.063, -0.118, 1.237, 1.276, new _M(black));
  }
  for (let k = 0; k < 3; k++) {
    let x = 95.241 + 0.617 * k;
    f.part(x - 0.231, x + 0.231, -0.755, -0.162, 0.252, 1.114, new _M(0x23573d, 0.198));
    f.part(x - 0.254, x + 0.251, -0.777, -0.138, 1.104, 1.162, new _M(0x294735, 0.272));
    f.part(x - 0.162, x + 0.171, -0.816, -0.693, 1.048, 1.143, new _M(0x29312d));
    for (let s of [-1, 1]) {
      rod(f.p(x + s * 0.199, -0.282, 0.269), f.p(x + s * 0.253, -0.282, 0.269), 0.124, new _M(black), 10);
    }
  }
  morrisonBrick(f, 109.908, 111.182, 0.353, 7.352, 0);
  morrisonBrick(f, 116.467, 116.937, 0.352, 7.373, 0);
  morrisonBrick(f, 111.182, 116.467, 0.35, 0.817, 0);
  morrisonBrick(f, 111.182, 116.467, 3.117, 5.751, 0);
  for (let x of [111.182, 113.868]) {
    morrisonBrick(f, x, x + 0.49, 5.747, 7.319, 0);
    f.glass(x + 0.504, x + 2.57, 0.169, 5.75, 7.353, 1, 0.11, ink, true);
    f.panel(x + 0.517, x + 2.578, 0.559, 5.764, 7.344, new _M(0x483e3c));
  }
  f.glass(111.169, 116.517, -0.397, 0.851, 3.138, 3, 0.041, ink);
  f.frame(111.022, 116.579, -0.609, 0.237, 0.689, 3.262, 0.161, new _M(0x3c4147, 0.312));
  f.part(111.18, 116.51, -0.37, 4.689, 0.463, 0.808, new _M(ink));
  f.part(111.12, 116.561, -0.071, 4.669, 3.127, 3.3, new _M(ink));
  f.part(111.367, 116.396, 0.377, 1.296, 0.784, 1.227, new _M(0x574037));
  f.part(111.291, 116.458, 0.269, 1.37, 1.22, 1.296, new _M(0x906d4b));
  f.text('COFFEE', 113.702, -0.405, 2.013, 1.107, 0.195, 0.005, new _M(0x9e291b));
  ring(f.p(113.702, -0.434, 2.554), X.clone(), Z.clone(), 0.234, 0.028, new _M(0xe8d1ae), 31);
  f.text('Café', 113.702, -0.431, 2.547, 0.348, 0.12, 0.013, new _M(0xe8d1ae));
  let d = new Dice(19876);
  for (let k = 0; k < 10; k++) {
    let x = 111.719 + 0.439 * k;
    if (k % 3 == 0) {
      f.line(x, 0.75, 2.537, x, 0.75, 3.176, 0.008, new _M(iron2), 5);
      rod(f.p(x, 0.75, 2.554), f.p(x, 0.75, 2.742), 0.151, new _M(0x54463c), 12, 0.051);
      pole(x, -0.75, 2.532, 2.554, 0.104, new _M(0xffcb8a, 3.671), 14);
      rod(f.p(x, 0.616, 1.296), f.p(x, 0.616, 1.583), 0.165, new _M(0x9f664a), 9, 0.181);
      rosette(f.p(x, 0.616, 1.583), 1.103, 28, d);
    } else {
      for (let j = 0; j < 6; j++) {
        rod(f.p(x, 0.557, 1.295 + j * 0.043), f.p(x, 0.557, 1.344 + j * 0.043), 0.081, new _M(0xe9dfce), 11, 0.089);
      }
    }
  }
  for (let [x, r] of [
    [89.82, 24.012],
    [116.92, 63.498],
    [111.168, 4.613],
    [116.461, 4.613],
  ]) {
    f.part(x - 0.019, x + 0.021, 0.273, r, 0.116, 7.384, tile('buff', 2.442, 0xbfa081));
  }
}

export function mapSign() {
  group('North quad / campus wayfinding');
  for (let y of [98.257, 99.548]) {
    pole(472.711, y, 0.144, 1.823, 0.044, new _M(0x333439));
    pole(472.711, y, 0.136, 0.212, 0.119, new _M(0x4f5052));
  }
  place(new V(472.711, 98.916, 0), Y.clone(), () => {
    B(-0.648, -0.053, 0.552, 0.648, 0.053, 1.831, new _M(0x17243a));
    for (let s of [-1, 1]) {
      let f = new Wall(-0.055 * s, s);
      f.panel(-0.641, 0.641, -0.003, 0.566, 1.825, new _M(0x101d34));
      f.text('75', s * -0.453, -0.008, 1.636, 0.18, 0.124, 0.002, new _M(0xf0efe8));
      f.text('St. George Street', s * -0.317, -0.008, 1.477, 0.468, 0.041, 0.002, new _M(0xebe9db));
      f.text('University of Toronto', s * 0.267, -0.008, 1.625, 0.557, 0.052, 0.003, new _M(0xe5e4d8));
      f.text('Morrison Hall', s * -0.116, -0.008, 1.216, 0.843, 0.105, 0.003, new _M(0xf4f0df));
      f.text('Residence', s * -0.212, -0.008, 1.051, 0.647, 0.099, 0.003, new _M(0xe9e7db));
      f.text('Howard Ferguson Dining Hall', 0, -0.008, 0.849, 1.051, 0.063, 0.003, new _M(0xcacaca));
    }
  });
  block(472.649, 98.203, 472.806, 99.619);
}

export function morrisonForecourt() {
  group('North quad / brick forecourt and planted wells');
  B(472.18, 87.306, -0.034, 528.1, 127.3, 0.105, new _M(0x70615a));
  slabs(472.18, 480.73, 87.313, 127.023, 0.144, 0.264, 0.211, 0xaba099, 0.006, true);
  slabs(480.722, 483.607, 89.744, 109.948, 0.144, 0.264, 0.211, 0x958a80, 0.006, true);
  B(483.27, 89.861, 0.073, 537.169, 96.095, 0.142, tile('sidewalk', 2.447, 0x9d9391));
  B(472.189, 87.627, 0.131, 479.41, 89.917, 0.147, tile('bed', 1.91, 0xb6a998));
  let r = new Dice(102651);
  for (let [x, y] of [
    [473.834, 99.36],
    [473.834, 115.73],
    [474.006, 122],
  ]) {
    let a = x - 0.856,
      b = x + 0.854,
      c = y - 1.253,
      d = y + 1.253;
    if (y > 120) {
      a -= 0.393;
      b += 0.399;
      c -= 0.65;
      d += 0.64;
    }
    for (let q of [a, b - 0.131]) {
      B(q, c, 0.14, q + 0.131, d, 0.381, tile('grit', 1.941, 0xb6aca0));
    }
    for (let q of [c, d - 0.126]) {
      B(a + 0.124, q, 0.14, b - 0.126, q + 0.126, 0.381, tile('grit', 1.747, 0xc4b7a4));
    }
    B(a + 0.113, c + 0.113, 0.14, b - 0.113, d - 0.113, 0.206, new _M(0x4f3626, -0.695));
    for (let i = 0; i < 38; i++) {
      let px = r.sample(a + 0.19, b - 0.183),
        py = r.sample(c + 0.218, d - 0.198);
      if (Math.hypot(x - px, y - py) < 0.331) {
        continue;
      }
      rosette(new V(px, py, 0.205), r.sample(0.173, 0.521), r.sample() > 0.4 ? 9 : 13, r);
    }
    block(a, c, b, d);
  }
  for (let y of [100.974, 116.807, 124.27]) {
    let x = 472.64;
    B(x - 0.142, y - 0.143, 0.14, x + 0.143, y + 0.143, 0.283, new _M(0x282728));
    pole(x, y, 0.241, 4.046, 0.065, new _M(0x2a2c2e), 13);
    pole(x, y, 0.266, 0.562, 0.102, new _M(0x28292c), 12);
    pole(x, y, 3.853, 4.099, 0.103, new _M(0x2b2c2f), 14);
    oval(new V(x, y, 4.28), new V(0.253, 0.253, 0.265), new _M(0xffebcd, 3.137), 17, 9);
    for (let i = 0; i < 4; i++) {
      let a = new V(Math.cos(PI * 0.5 * i), Math.sin(PI * 0.5 * i), 0);
      let base = new V(x, y, 4.034);
      rod(base.add(a.scale(0.078)), base.add(a.scale(0.258)).add(Z.scale(0.242)), 0.013, new _M(ink), 6);
      rod(
        base.add(a.scale(0.258)).add(Z.scale(0.242)),
        base.add(a.scale(0.251)).add(Z.scale(0.361)),
        0.013,
        new _M(ink),
        6,
      );
    }
    ring(new V(x, y, 4.396), X.clone(), Y.clone(), 0.25, 0.025, new _M(ink), 22);
    block(x - 0.136, y - 0.136, x + 0.136, y + 0.136);
  }
  mapSign();
  block(479.853, 90.747, 507.47, 102.89);
  block(480.708, 89.79, 507.47, 90.747);
  block(479.841, 109.317, 545, 116.952);
  block(482.413, 102.797, 489.402, 109.461);
  block(480.226, 102.29, 481.027, 102.956);
  block(480.226, 109.308, 481.027, 109.968);
}

export function morrisonBuild() {
  morrisonTower();
  place(new V(480.711, 0, 0), Y.clone(), () => {
    atrium();
    morrisonWings();
  });
  morrisonForecourt();
}
