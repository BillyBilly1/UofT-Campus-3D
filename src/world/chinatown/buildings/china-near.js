import { rod, pole, red, cream, B, silver, steel, iron } from '../core/geometry.js';
import { V, duplicate } from '../../../engine/geometry/math.js';
import { M, group } from '../../../engine/geometry/context.js';
import { concrete } from './china-blocks.js';
import { label } from './letters.js';
import { X, Z } from '../../../simulation/chinatown/coordinates.js';
import { paper, Panel } from './china-signs.js';

// The old yellowed photo transfers are replaced by small three-dimensional
// products. Keep the footprint of each rack clear of the access route.
export function cup(x, y, z, k) {
  let body = [0xc7985b, 0xce7d54, 0xcae0b8, 0xe4c181, 0xe4d3ac, 0x985638][k % 6];
  rod(new V(x, y, z), new V(x, y, z + 0.174), 0.044, new M(body, 0.29), 9, 0.063);
  pole(x, y, z + 0.171, z + 0.189, 0.067, new M(0xe5dfbf, 0.27), 10);
  pole(x, y, z + 0.042, z + 0.123, 0.057, new M(k % 3 ? 0x84603d : 0x285140, 0.17), 10);
  rod(new V(x, y, z + 0.185), new V(x + 0.027, y, z + 0.281), 0.005, new M(k % 2 ? red : cream), 6);
}

export function royalArcade() {
  group('Dundas / royaltea lower window, South China raised arcade');
  let brass = new M(0x977e5b, 0.38),
    alum = new M(0x888383, 0.37),
    light = new M(0xffebc3, 2.52),
    creamStone = concrete(0xaaa090);
  for (let i = 0; i < 3; i++) {
    let x = 40.472 + 1.425 * i;
    B(x, -16.412, 0.214, x + 1.31, -16.401, 1.227, new M(0x6e4630));
    B(x, -16.397, 1.091, x + 1.31, -16.317, 1.141, duplicate(light));
    for (let j = 0; j < 2; j++) {
      let z = 0.295 + j * 0.404;
      B(x, -16.41, z, x + 1.316, -16.254, z + 0.039, duplicate(brass));
      B(x, -16.277, z - 0.032, x + 1.31, -16.258, z - 0.002, new M(0xf7d99a, 1.52));
      for (let k = 0; k < 5; k++) {
        cup(x + 0.183 + 0.239 * k, -16.331, z + 0.04, k + 3 * i + j);
      }
    }
  }
  for (let x of [40.413, 41.812, 43.248, 44.66]) {
    B(x, -16.217, 0.208, x + 0.045, -16.163, 1.265, new M(0x665646, 0.35));
    for (let z of [0.275, 1.197]) {
      rod(new V(x + 0.022, -16.162, z), new V(x + 0.022, -16.145, z), 0.009, duplicate(brass), 6);
    }
  }
  for (let z of [0.191, 1.21]) {
    B(40.411, -16.243, z, 44.688, -16.113, z + 0.034, new M(0x7b6c5a));
  }
  B(40.365, -16.051, 1.905, 44.718, -15.853, 1.932, new M(0x82756e, 0.33));
  B(40.424, -16.043, 1.226, 44.682, -15.902, 1.257, duplicate(light));
  for (let x of [40.623, 42.967]) {
    B(x, -17.67, 1.768, x + 1.433, -17.635, 3.629, new M(0xa56e40, 1.096));
    for (let j = 0; j < 4; j++) {
      let z = 1.89 + 0.39 * j;
      B(x, -17.632, z, x + 1.418, -17.31, z + 0.046, new M(0x754325));
      B(x, -17.38, z - 0.022, x + 1.412, -17.323, z + 0.001, new M(0xf6d9a8, 1.68));
      for (let k = 0; k < 7; k++) {
        let a = x + 0.123 + k * 0.191,
          h = 0.185 + 0.038 * ((k + j) % 3);
        pole(a, -17.451, z + 0.046, z + 0.046 + h, 0.073, new M(k % 3 ? 0xb59159 : 0x7a4227, 0.34), 7);
        pole(a, -17.451, z + 0.046 + h, z + 0.076 + h, 0.074, new M(k % 2 ? 0xcaa564 : 0x923827, 0.37), 7);
        B(a - 0.05, -17.387, z + 0.099, a + 0.05, -17.372, z + 0.191, new M(0xe3c893, 1.19));
      }
    }
  }
  for (let x of [40.227, 42.913, 44.649, 48.841]) {
    B(x - 0.134, -16.136, 1.593, x + 0.133, -16.112, 3.719, concrete(0x897460));
    B(x - 0.139, -16.117, 1.595, x + 0.138, -16.076, 1.751, duplicate(alum));
    for (let z of [2.201, 2.881, 3.571]) {
      B(x - 0.13, -16.111, z, x + 0.126, -16.089, z + 0.014, duplicate(brass));
    }
  }
  for (let x = 40.481; x < 48.79; x += 1.603) {
    B(x - 0.226, -16.659, 3.694, x + 0.227, -16.412, 3.745, new M(0x604934));
    B(x - 0.19, -16.623, 3.683, x + 0.193, -16.443, 3.695, duplicate(light));
    B(x - 0.347, -15.853, 3.714, x + 0.347, -15.763, 3.735, new M(0xdcbf86, 1.462));
  }
  for (let j = 0; j < 10; j++) {
    let y = -15.68 - 0.28 * j,
      z = 0.304 + 0.156 * j;
    rod(new V(44.737, y + 0.012, z), new V(48.911, y + 0.012, z), 0.014, duplicate(alum), 7);
    B(44.761, y + 0.002, z - 0.038, 48.881, y + 0.008, z - 0.011, duplicate(creamStone));
    for (let x = 45.127; x < 48.91; x += 0.501) {
      B(x, y - 0.264, z + 0.001, x + 0.007, y - 0.059, z + 0.004, new M(0x322f2c));
    }
  }
  for (let x of [44.731, 48.89]) {
    for (let i = 0; i < 6; i++) {
      let y = -15.74 - 0.55 * i,
        z = 0.31 + 0.305 * i;
      pole(x, y, z - 0.005, z + 0.039, 0.06, duplicate(brass), 9);
      pole(x, y, z + 0.836, z + 0.894, 0.039, duplicate(alum), 9);
    }
    rod(new V(x, -15.739, 1.195), new V(x, -18.485, 2.712), 0.046, duplicate(alum), 9);
    rod(new V(x, -18.49, 2.711), new V(x, -19.153, 2.711), 0.046, duplicate(alum), 8);
    pole(x, -19.151, 1.719, 2.712, 0.028, new M(silver), 7);
  }
  B(44.352, -15.104, 0.831, 44.593, -15.082, 1.341, new M(0x312f2d));
  B(44.369, -15.081, 1.148, 44.57, -15.074, 1.294, new M(0x91beb3, 1.38));
  label('P', new V(44.47, -15.058, 1.521), X.scale(-1), 0.128, 0.151, 0.015, new M(paper));
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 4; j++) {
      let x = 44.406 + 0.065 * i,
        z = 1.088 - 0.058 * j;
      rod(new V(x, -15.093, z), new V(x, -15.069, z), 0.016, new M(0xaca996), 6);
    }
  }
}

export function entranceTrim(center, y, floor, pair) {
  for (let x of [center - 0.114, center + 0.114]) {
    if (!pair && x < center) {
      continue;
    }
    let z = floor + 0.74;
    for (let t of [z, z + 0.48]) {
      rod(new V(x, y - 0.038, t), new V(x, y - 0.018, t), 0.037, new M(0xc3b397, 0.41), 9);
    }
  }
  let sign = new Panel(new V(center + 0.231, y - 0.021, floor + 1.342), X.scale(0.224), Z.scale(0.088));
  sign.slab(0.5, 0.5, 1, 1, new M(0xc4b390, 0.24));
  sign.print('PUSH', 0.5, 0.51, 0.773, 0.624, new M(0x342c26));
}

export function displayCase(left, y, z, w, kind) {
  let frame = new M(0x65594d, 0.27),
    light = new M(0xffdaa2, 1.966);
  B(left, y + 0.301, z, left + w, y + 0.366, z + 1.38, new M(0x63422c));
  B(left, y + 0.016, z, left + w, y + 0.302, z + 0.376, new M(0x844d2e));
  B(left - 0.014, y, z + 0.36, left + w + 0.018, y + 0.364, z + 0.419, duplicate(frame));
  for (let x of [left, left + w - 0.023]) {
    B(x, y, z + 0.418, x + 0.023, y + 0.304, z + 1.391, duplicate(frame));
  }
  for (let t of [z + 0.849, z + 1.372]) {
    B(left, y, t, left + w, y + 0.312, t + 0.033, duplicate(frame));
    B(left + 0.05, y + 0.017, t - 0.024, left + w - 0.044, y + 0.095, t + 0.003, duplicate(light));
    for (let i = 0; i < 4; i++) {
      let x = left + (w * (i + 0.5)) / 4,
        h = t - 0.418;
      if (kind == 0) {
        rod(
          new V(x, y + 0.144, h),
          new V(x, y + 0.144, h + 0.105),
          0.066,
          new M(i % 2 ? 0xdfcba4 : 0x645445, 0.22),
          10,
          0.113,
        );
        pole(x, y + 0.144, h + 0.106, h + 0.111, 0.099, new M(i % 2 ? 0x813822 : 0xcd7730, 1.21), 10);
        for (let j = 0; j < 4; j++) {
          pole(
            x + 0.049 * Math.cos(j * 2),
            y + 0.144 + 0.054 * Math.sin(j * 2),
            h + 0.109,
            h + 0.123,
            0.022,
            new M(j % 2 ? 0x92903e : 0xe4b95c),
            5,
          );
        }
        for (let s of [-0.022, 0.022]) {
          rod(
            new V(x - 0.096, y + 0.084 + s, h + 0.111),
            new V(x + 0.087, y + 0.232 + s, h + 0.234),
            0.004,
            new M(0xd2a578),
            5,
          );
        }
      } else {
        cup(x, y + 0.152, h, i + kind);
      }
    }
  }
  B(left, y, z + 1.413, left + w, y + 0.312, z + 1.731, new M(0x7a2d24));
  let fascia = new Panel(new V(left + w * 0.5, y - 0.005, z + 1.57), X.scale(w - 0.068), Z.scale(0.283));
  fascia.print(
    kind == 0 ? 'STONE POT' : kind == 1 ? 'MALATANG' : 'TAKE OUT',
    0.5,
    0.5,
    0.882,
    0.443,
    new M(0xffe3b2, 1.296),
    0.004,
    0.008,
  );
}

export function northRetail() {
  group('Dundas / stone pot and neighbouring shop displays');
  displayCase(75.037, 5.984, 0.655, 1.105, 0);
  displayCase(79.854, 5.991, 0.784, 0.973, 1);
  entranceTrim(74.065, 5.927, 0.618, true);
  entranceTrim(78.873, 5.946, 0.774, true);
  for (let j = 0; j < 3; j++) {
    let z = 0.306 + j * 0.156,
      y = 4.424 + 0.284 * j;
    B(76.257, y - 0.012, z - 0.142, 76.295, y + 0.283, z + 0.022, new M(0x818a8e, 0.36));
    rod(new V(76.258, y, z + 0.023), new V(76.258, y + 0.286, z + 0.023), 0.013, new M(silver, 0.37), 7);
    for (let d of [0.056, 0.226]) {
      rod(new V(76.25, y + d, z - 0.062), new V(76.264, y + d, z - 0.062), 0.008, new M(steel, 0.39), 6);
    }
  }
  for (let x of [72.365, 75.74, 77.231, 80.213]) {
    B(x - 0.314, 5.074, 3.097, x + 0.315, 5.163, 3.138, new M(0x615446, 0.19));
    B(x - 0.282, 5.087, 3.089, x + 0.284, 5.15, 3.098, new M(0xffe2b3, 2.08));
  }
  for (let x of [71.908, 76.211, 76.851, 80.891]) {
    B(x - 0.012, 4.913, 0.71, x + 0.012, 5.941, 0.779, new M(0x65554c, 0.22));
    B(x - 0.011, 4.921, 0.773, x + 0.012, 4.937, 3.083, new M(0xa49171, 0.34));
  }
  for (let x of [89.497, 91.143, 91.745, 93.462, 98.107, 101.522]) {
    let y = x > 91.4 && x < 94.2 ? 5.492 : 4.967;
    B(x - 0.118, y, 2.99, x + 0.118, y + 0.217, 3.124, new M(0x34251e));
    B(x - 0.096, y + 0.008, 2.974, x + 0.096, y + 0.204, 2.998, new M(0xffdb93, 2.081));
  }
  for (let x of [89.817, 90.796]) {
    pole(x, 5.847, 2.322, 3.188, 0.011, new M(iron), 6);
    rod(new V(x, 5.847, 2.197), new V(x, 5.847, 2.371), 0.157, new M(0x884d2a), 11, 0.047);
    pole(x, 5.847, 2.192, 2.209, 0.136, new M(0xf7ce77, 2.093), 11);
  }
  B(89.514, 5.143, 2.336, 91.196, 5.177, 2.638, new M(0xc69232));
  new Panel(new V(90.356, 5.13, 2.49), X.scale(1.496), Z.scale(0.23)).print(
    'TAKE OUT',
    0.5,
    0.5,
    0.821,
    0.68,
    new M(0x36291b),
    0.003,
    0.011,
  );
  entranceTrim(90.315, 5.206, 0.15, true);
  entranceTrim(92.788, 6.05, 0.306, true);
  for (let x of [91.726, 92.144, 92.563]) {
    B(x - 0.178, 6.222, 1.427, x + 0.179, 6.473, 1.472, new M(0x573c35));
    for (let j = 0; j < 4; j++) {
      let a = x - 0.122 + 0.08 * j,
        b = 1.675 + (j % 2) * 0.063;
      pole(a, 6.34, 1.474, b, 0.035, new M(j % 2 ? 0x4c787d : 0xc69357, 0.38), 8);
      pole(a, 6.34, b, b + 0.056, 0.017, new M(silver), 7);
    }
  }
}
