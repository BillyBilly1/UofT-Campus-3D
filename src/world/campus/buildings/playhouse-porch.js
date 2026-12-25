import { M } from '../../../engine/geometry/context.js';
import { B, tile, face, rod, pole, PI, quad } from '../core/geometry.js';
import { Wall, Dice } from './design.js';
import { V, duplicate } from '../../../engine/geometry/math.js';
import { X, Z } from '../../../simulation/campus/coordinates.js';
import { glazing, upperPane, shopPane } from './interiors.js';
import { playhouseTrim } from './playhouse.js';

export const terraceLanding = 0.662;

export const terraceWallY = 126.824;

export const postX = 483.092;

export const pitch = 2.971;

export function whitewash() {
  return new M(0xc9c8c2, -0.719);
}

export function terraceSteps(r) {
  let brick = 0x603932;
  for (let i = 0; i < 3; i++) {
    let front = 124.58 + 0.316 * i,
      low = 0.145 + 0.173 * i,
      top = low + 0.173;
    let run = (l, u) => {
      let back = i == 2 ? 126.981 : front + 0.316;
      B(l, front, 0.122, u, back, top - 0.019, tile('wine', 2.397, 0x764539));
      let f = new Wall(front, 1);
      f.bond(l, u, low, top - 0.044, -0.006, brick, 0.209, 0.067);
      let n = Math.max(1, Math.trunc(Math.round((u - l) / 0.224)));
      for (let j = 0; j < n; j++) {
        let a = l + ((u - l) * j) / n,
          b = l + ((u - l) * (j + 1)) / n;
        let lip = front - r.sample(0.007, 0.014);
        let stone = new M(r.tint(r.pick([0x8f6757, 0x785045, 0x755245]), 0.108), -0.721);
        B(a + 0.002, lip, top - 0.046, b - 0.002, front + 0.303, top + r.sample(-0.0014, 0.0006), stone);
        face(
          new V(a + 0.005, lip - 0.0007, top - 0.012),
          X.scale(b - a - 0.011),
          Z.scale(0.005),
          new M(r.tint(0xb8997d, 0.085)),
        );
      }
      if (i == 2) {
        for (let j = 0; j < 7; j++) {
          let y = front + 0.304 + j * 0.229;
          B(l, y, top - 0.028, u, y + 0.225, top - 0.002, tile('bed', 1.97, 0x80614c));
        }
      }
    };
    if (i < 2) {
      run(482.793, 486.733);
      run(487.48, 495.255);
    } else {
      run(482.793, 495.255);
    }
  }
  for (let x of [postX, postX + pitch * 4]) {
    B(x - 0.247, 124.897, 0.208, x + 0.247, 125.645, 0.682, tile('wine', 2.63, 0x764c41));
    B(x - 0.252, 124.874, 0.661, x + 0.252, 125.651, 0.728, tile('grit', 1.84, 0x9c8c80));
  }
}

export function terraceShade(x, y, phase) {
  let satin = new M(0x8b8e90, 0.391),
    joint = new M(0x4d5258, 0.29);
  let hub = new V(x, y, 2.593);
  rod(new V(x, y, 0.898), hub.clone(), 0.022, duplicate(satin), 10);
  for (let z of [0.902, 2.044, 2.321, 2.572]) {
    pole(x, y, z, z + 0.027, 0.034, duplicate(joint), 10);
  }
  pole(x, y, 2.594, 2.624, 0.044, duplicate(satin), 12);
  let cloth = (t, f) => {
    let a = phase + t * PI * 0.25;
    let wave = Math.sin(t * PI);
    let r = f * (1.124 - 0.052 * wave * wave);
    let z = 0.118 * f + 0.103 * f * f + 0.116 * wave * wave * f * f + 0.016 * f * Math.cos(a * 3);
    return hub.add(new V(r * Math.cos(a), r * Math.sin(a), -z));
  };
  for (let i = 0; i < 8; i++) {
    let surface = new M(i & 1 ? 0x919ba5 : 0x9da4af, 0.118);
    for (let j = 0; j < 8; j++) {
      let a = i + j * 0.125,
        b = a + 0.125;
      for (let k = 0; k < 6; k++) {
        let f = k / 6,
          h = (k + 1) / 6;
        quad(cloth(a, f), cloth(a, h), cloth(b, h), cloth(b, f), duplicate(surface));
      }
      rod(cloth(a, 1), cloth(b, 1), 0.0082, new M(0x56616f), 4);
    }
    let under = (f) => {
      return cloth(i, f).sub(Z.scale(0.012));
    };
    rod(hub.sub(Z.scale(0.538)), under(0.499), 0.009, duplicate(satin), 6);
    rod(hub.sub(Z.scale(0.033)), under(0.5), 0.0095, duplicate(joint), 5);
    rod(under(0.5), under(1), 0.0092, duplicate(joint), 5);
    for (let j = 0; j < 4; j++) {
      rod(cloth(i, j * 0.25), cloth(i, (j + 1) * 0.25), 0.0049, new M(0xbec2c6), 4);
    }
  }
}

export function window(f, x, z, h, cooling, r) {
  let paint = whitewash(),
    gasket = new M(0x4d4845, 0.128);
  let a = x - 0.531,
    b = x + 0.531,
    mid = z + 0.49 * (h - z);
  f.part(a - 0.127, b + 0.127, -0.157, 0.355, z - 0.104, z + 0.011, tile('grit', 2.17, 0x998a79));
  f.frame(a, b, -0.058, 0.319, z, h, 0.066, paint);
  f.frame(a, b, 0.286, 0.615, z, h, 0.053, duplicate(gasket));
  f.frame(a + 0.066, b - 0.066, 0.021, 0.061, z + 0.064, h - 0.073, 0.016, duplicate(gasket));
  f.panel(a, b, 0.092, z, h, glazing(upperPane));
  f.panel(a, b, 0.61, z, h, new M(r.pick([0x332822, 0x2b2625, 0x312f2f, 0x42372e])));
  let blind = r.sample(z + 0.483, h - 0.39);
  f.panel(a, b, 0.213, blind, h, new M(r.pick([0x7e786e, 0x847463, 0x96816f, 0x655e5b])));
  f.part(a, b, 0.192, 0.222, blind, blind + 0.024, new M(0x53473b));
  f.part(a + 0.023, b - 0.023, -0.061, 0.069, mid - 0.022, mid + 0.037, paint);
  f.part(a - 0.058, b + 0.058, -0.028, 0.088, h, h + 0.049, new M(0xad9b89));
  if (cooling) {
    f.part(x - 0.354, x + 0.362, -0.266, 0.18, z + 0.052, z + 0.481, new M(0xaaa9a4));
    f.panel(x - 0.335, x + 0.345, -0.269, z + 0.083, z + 0.452, new M(0x403e39));
    for (let j = 0; j < 12; j++) {
      let t = z + 0.097 + j * 0.031;
      f.part(x - 0.325, x + 0.336, -0.284, -0.263, t, t + 0.012, new M(0x898983));
    }
    for (let q of [x - 0.276, x - 0.02, x + 0.272]) {
      f.part(q - 0.009, q + 0.009, -0.293, -0.26, z + 0.076, z + 0.453, new M(0xc4c2b9));
    }
    for (let q of [x - 0.29, x + 0.29]) {
      f.line(q, -0.243, z + 0.053, q, -0.027, z - 0.188, 0.011, new M(0x585955), 5);
    }
  }
}

export function terraceEntry(f, x) {
  let paint = whitewash(),
    oak = new M(0x47372f, -0.718);
  f.frame(x - 0.531, x + 0.531, -0.059, 0.313, terraceLanding, 3.356, 0.077, paint);
  f.panel(x - 0.509, x + 0.509, 0.266, 0.704, 3.347, new M(0x261f1e));
  f.part(x - 0.451, x + 0.451, 0.031, 0.075, 0.703, 3.272, paint);
  f.frame(x - 0.348, x + 0.348, -0.009, 0.041, 1.113, 2.908, 0.044, new M(0x948f87));
  f.panel(x - 0.307, x + 0.307, 0.017, 1.157, 2.864, new M(0x2d2624));
  f.panel(x - 0.304, x + 0.304, 0.009, 1.161, 2.855, glazing(shopPane));
  f.part(x - 0.322, x + 0.322, -0.017, 0.027, 2.199, 2.228, paint);
  f.part(x + 0.334, x + 0.432, -0.021, 0.049, 1.46, 1.714, new M(0x6e6652, 0.48));
  f.line(x + 0.396, -0.021, 1.611, x + 0.396, -0.102, 1.611, 0.015, new M(0x877961), 7);
  f.line(x + 0.273, -0.1, 1.611, x + 0.405, -0.1, 1.611, 0.016, new M(0xb9a173), 7);
  f.part(x - 0.509, x + 0.511, -0.193, 0.187, 0.658, 0.704, new M(0x756f65));
  f.part(x - 0.657, x - 0.557, -0.069, -0.009, 1.444, 1.617, duplicate(oak));
  f.part(x - 0.647, x - 0.565, -0.078, -0.061, 1.497, 1.59, new M(0x565350));
  f.line(x - 0.608, -0.075, 1.463, x - 0.608, -0.084, 1.463, 0.009, new M(0xb57445, 1.138), 7);
}

export function wall() {
  let r = new Dice(71317623);
  let f = new Wall(terraceWallY, 1);
  let left = 483.263,
    right = 497.182;
  f.part(left, right, 0.717, 1.044, 0.086, 8.427, tile('wine', 2.641, 0x843f34));
  f.part(left, right, -0.022, 0.724, 0.097, 0.691, tile('grit', 2.18, 0x8c7868));
  f.bond(left, right, 3.356, 4.04, -0.009, 0x6b342e, 0.216, 0.076);
  f.part(left, right, -0.042, 0.724, 4.024, 4.28, tile('wine', 2.364, 0x814636));
  let a = left;
  for (let i = 0; i < 7; i++) {
    let c = 484.068 + 2.021 * i;
    let door = i == 1 || i == 5;
    f.bond(a, c - 0.531, 0.694, 3.356, -0.009, 0x692f2b, 0.216, 0.076);
    if (door) {
      terraceEntry(f, c);
    } else {
      f.bond(c - 0.531, c + 0.531, 0.694, 1.304, -0.009, 0x692f2b, 0.216, 0.076);
      window(f, c, 1.304, 3.356, i == 0 || i == 4, r);
    }
    f.panel(a, c - 0.531, 0.002, 4.275, 8.387, tile('wine', 2.86, 0x8e4738));
    f.panel(c - 0.531, c + 0.531, 0.002, 4.275, 5.157, tile('wine', 2.86, 0x8e4738));
    f.panel(c - 0.531, c + 0.531, 0.002, 7.213, 8.387, tile('wine', 2.86, 0x8e4738));
    window(f, c, 5.157, 7.213, false, r);
    a = c + 0.531;
  }
  f.bond(a, right, 0.694, 3.356, -0.009, 0x692f2b, 0.216, 0.076);
  f.panel(a, right, 0.002, 4.275, 8.387, tile('wine', 2.86, 0x8e4738));
  playhouseTrim(f, left, right, 8.176);
}

export function veranda() {
  let r = new Dice(821736);
  let paint = whitewash(),
    iron = new M(0x5d5a55, 0.237),
    ash = new M(0x745345, -0.718);
  terraceSteps(r);
  wall();
  B(482.823, 124.926, 4.029, 495.262, 126.932, 4.281, paint);
  B(482.726, 124.812, 3.787, 495.371, 124.994, 4.241, paint);
  B(482.691, 124.804, 4.218, 495.394, 125.014, 4.302, new M(0x8a8279, 0.293));
  for (let q of [482.805, 495.225]) {
    B(q - 0.078, 124.949, 3.786, q + 0.078, 126.891, 4.266, paint);
  }
  for (let j = 0; j < 17; j++) {
    let x = postX + j * 0.25 * pitch;
    B(x - 0.056, 124.978, 3.819, x + 0.056, 126.852, 4.047, new M(0x82766b, -0.719));
  }
  for (let i = 0; i < 5; i++) {
    let x = postX + pitch * i;
    let toe = i == 0 || i == 4 ? 0.721 : terraceLanding;
    let end = i == 0 || i == 4 ? 125.638 : 125.457;
    if (i > 0 && i < 4) {
      B(x - 0.203, 125.011, 0.484, x + 0.203, 125.229, toe + 0.007, tile('wine', 2.63, 0x6e463e));
    }
    B(x - 0.249, 124.989, toe, x + 0.249, end, toe + 0.105, new M(0xb6afa8));
    for (let sign of [-1, 1]) {
      let q = x + sign * 0.104,
        y = 125.284;
      pole(q, y, toe + 0.101, 3.783, 0.091, paint, 12);
      for (let z of [toe + 0.117, 3.657, 3.712]) {
        pole(q, y, z, z + 0.04, 0.103, new M(0xada59a, -0.719), 11);
      }
    }
    if (i == 0 || i == 4) {
      pole(x + (i ? 0.105 : -0.105), 125.512, toe + 0.064, 3.823, 0.091, paint, 12);
    }
    B(x - 0.233, 125.042, 3.755, x + 0.233, 125.633, 3.862, paint);
    B(x - 0.112, 125.176, 4.262, x + 0.112, 125.404, 7.511, paint);
    B(x - 0.089, 124.896, 4.295, x + 0.089, 125.214, 5.421, duplicate(ash));
    B(x - 0.127, 125.157, 7.301, x + 0.127, 125.419, 7.436, paint);
    if (i == 4) {
      continue;
    }
    let b = x + pitch;
    for (let k = 0; k < 15; k++) {
      let z = 4.327 + 0.0737 * k;
      let cedar = new M(r.tint(k % 4 == 3 ? 0x614738 : 0x725344, 0.116), -0.718);
      let l = i ? x + 0.003 : 482.846,
        h = i < 3 ? b - 0.003 : 495.151;
      B(l, 124.873, z, h, 124.926, z + 0.044, duplicate(cedar));
      for (let end of [x + 0.041, b - 0.041]) {
        rod(new V(end, 124.874, z + 0.022), new V(end, 124.868, z + 0.022), 0.0056, duplicate(iron), 5);
      }
    }
    for (let j = 1; j < 4; j++) {
      let q = x + j * 0.25 * pitch;
      B(q - 0.041, 124.921, 4.271, q + 0.041, 125.011, 5.427, duplicate(ash));
    }
  }
  for (let x of [482.871, 495.126]) {
    B(x - 0.037, 124.919, 4.284, x + 0.04, 125.047, 5.436, duplicate(ash));
    for (let k = 0; k < 15; k++) {
      let z = 4.326 + k * 0.0737;
      B(x - 0.026, 124.925, z, x + 0.023, 126.858, z + 0.045, new M(r.tint(0x705442, 0.137), -0.718));
    }
  }
  B(482.798, 124.865, 5.423, 495.216, 125.113, 5.473, duplicate(ash));
  B(482.631, 125.158, 7.358, 495.523, 125.433, 7.522, new M(0x65483e, -0.718));
  for (let j = 0; j < 14; j++) {
    let q = 482.984 + 0.9411 * j;
    for (let x of [q - 0.059, q + 0.059]) {
      B(x - 0.036, 124.697, 7.508, x + 0.036, 126.942, 7.664, new M(0x957366, -0.718));
      B(x - 0.036, 124.594, 7.599, x + 0.036, 124.715, 7.669, duplicate(ash));
      rod(new V(x - 0.038, 125.292, 7.58), new V(x + 0.038, 125.292, 7.58), 0.017, duplicate(iron), 7);
    }
  }
  for (let x of [485.981, 493.744]) {
    pole(x, 126.041, 3.867, 4.037, 0.069, duplicate(iron), 9);
    pole(x, 126.041, 3.811, 3.875, 0.096, new M(0xffe6ba, 1.669), 10);
  }
  terraceShade(482.528, 123.418, 0.052);
  terraceShade(485.24, 123.413, 0.16);
}
