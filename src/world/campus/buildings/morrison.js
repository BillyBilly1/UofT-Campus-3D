import { tile, B, steel, black, pole, rod, ring, iron2, PI } from '../core/geometry.js';
import { group, M as _M, block } from '../../../engine/geometry/context.js';
import { Dice, Wall, place, rosette, slabs } from './design.js';
import { V } from '../../../engine/geometry/math.js';
import { Y, X, Z } from '../../../simulation/campus/coordinates.js';
import { morrisonHigh } from './morrison-zinc.js';
import { podium } from './morrison-court.js';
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
  morrisonHigh();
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
  f.text('M O R R I S O N   H A L L', morrisonDoor, -0.541, 3.637, 5.961, 0.202, 0.038, new _M(0xd4d2c5, 0.539));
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
  f.part(109.521, 115.887, 4.532, 24.31, 0.146, 7.393, tile('buff', 2.132, 0xaa8e79));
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
  f.part(97.565,99.748,2.923,3.851,0.547,5.225,new _M(0x55524d,0.193));
  for (const x of [97.578,99.731]) f.part(x-0.019,x+0.017,0.226,3.023,0.541,5.236,new _M(0x2a2c30));
  for (const z of [0.612,3.211,5.172]) {
    f.part(97.562,99.749,0.331,2.988,z-0.121,z,new _M(0x48474b));
    if(z<4) {
      f.part(97.567,99.748,1.582,2.935,z,z+0.979,new _M(0x6a6157,0.204));
      f.part(97.571,99.746,1.524,2.936,z+0.972,z+1.046,new _M(0xa69273,0.0218));
    }
  }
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
    f.panel(x+0.517,x+2.578,1.772,5.764,7.344,new _M(0x564d45,0.202));
    f.part(x+0.494,x+2.578,0.165,1.777,5.744,5.805,new _M(0x5b5350));
    for (const p of [x+0.494,x+2.578])f.part(p-0.031,p+0.026,0.163,1.802,5.741,7.363,new _M(ink));
    f.part(x+0.504,x+2.582,0.431,0.496,6.948,7.362,new _M(0x8e8475));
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
  // The corner coffee counter stops before the operable north sash.
  // Its inner shelving returns to the rear wall, clear of the air well.
  f.part(115.814,115.903,0.81,4.672,0.134,7.368,tile('buff',2.442,0xbfa081));
  f.part(115.864,116.483,0.802,0.87,0.11,7.364,new _M(ink));
  for (let [x, r] of [
    [89.82, 24.012],
    [111.168, 4.613],
    [116.461, 0.859],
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
  podium();
  morrisonForecourt();
}
