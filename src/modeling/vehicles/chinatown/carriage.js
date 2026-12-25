import { M } from '../../../engine/geometry/context.js';
import { rod, face, black, ring, pole, iron, quad } from '../../../world/chinatown/core/geometry.js';
import { at, panel, alloy, rubber as _rubber } from './streetcar.js';
import { duplicate, V, RandomStream } from '../../../engine/geometry/math.js';
import { rolled } from '../../../world/chinatown/core/craft.js';
import { X, Z, Y } from '../../../simulation/chinatown/coordinates.js';
import { noseX, centreY, length } from '../../../simulation/chinatown/traffic.js';

// Fixed interior fittings. Door panels travel with six independent leaves.
export function fareReader(x, y, wide) {
  let steel = new M(0x969898, 0.61),
    rubber = new M(0x26272a, 0.24),
    green = new M(0x56862e, 0.36);
  rod(at(x, y, 0.411), at(x, y, 2.574), 0.0195, duplicate(steel), 12);
  for (let z of [0.415, 2.537]) {
    rod(at(x, y, z), at(x, y, z + 0.031), 0.053, duplicate(steel), 12);
  }
  for (let z of [0.818, 1.647]) {
    rod(at(x, y, z), at(x, y, z + 0.46), 0.0223, new M(0xdd9f22), 12);
  }
  for (let z of [1.308, 1.514]) {
    rod(at(x, y - 0.078, z), at(x, y + 0.018, z), 0.036, new M(0x4f4e50), 10);
  }
  let base = at(x, y - 0.091, 1.42);
  let s = wide ? 0.122 : 0.099;
  rolled(base.sub(new V(s, 0.055, 0.176)), base.add(new V(s, 0.053, 0.181)), 0.028, duplicate(rubber), 3);
  rolled(
    base.sub(new V(s - 0.007, 0.071, 0.167)),
    base.add(new V(s - 0.007, -0.028, 0.169)),
    0.022,
    duplicate(green),
    3,
  );
  let display = (x0, x1, z0, z1, d, m) => {
    face(base.add(new V(x0, -d, z0)), X.scale(x1 - x0), Z.scale(z1 - z0), m);
  };
  display(-0.078, 0.078, -0.01, 0.133, 0.072, new M(black));
  display(-0.064, 0.064, 0.011, 0.119, 0.073, new M(0xb9cad3, 1.62));
  display(-0.064, 0.064, 0.087, 0.119, 0.0734, new M(0x569035, 1.57));
  for (let i = 0; i < 4; i++) {
    display(-0.046, 0.045 - 0.005 * i, 0.025 + 0.013 * i, 0.029 + 0.013 * i, 0.074, new M(0x424941));
  }
  rod(
    base.sub(Y.scale(0.072)).sub(Z.scale(0.086)),
    base.sub(Y.scale(0.076)).sub(Z.scale(0.086)),
    0.061,
    new M(0x373f31),
    24,
  );
  ring(base.sub(Y.scale(0.078)).sub(Z.scale(0.086)), X.clone(), Z.clone(), 0.046, 0.003, new M(0xcdde8f), 18);
  for (let i = 0; i < 3; i++) {
    for (let k = 0; k < 6; k++) {
      let arc = (j) => {
        let a = (j - 3) * 0.219;
        return base.add(
          new V((0.013 + 0.009 * i) * Math.cos(a) - 0.014, -0.079, -0.086 + (0.013 + 0.009 * i) * Math.sin(a)),
        );
      };
      rod(arc(k), arc(k + 1), 0.0017, new M(0xe0e8ca), 5);
    }
  }
  rod(
    base.add(Z.scale(0.144)).sub(Y.scale(0.071)),
    base.add(Z.scale(0.144)).sub(Y.scale(0.075)),
    0.0065,
    new M(0xb2e259, 2.19),
    12,
  );
  let stop = at(x, y, 1.138);
  rolled(stop.sub(new V(0.031, 0.036, 0.075)), stop.add(new V(0.031, 0.028, 0.075)), 0.016, new M(0xe3a024), 2);
  rod(stop.sub(Y.scale(0.036)), stop.sub(Y.scale(0.048)), 0.021, new M(0xc3161e), 12);
}

export function transferBox(x) {
  let mid = at(x, 0.922, 1.047);
  let body = new M(0x918e8c, 0.392),
    dark = new M(0x28262b, 0.282);
  rolled(mid.sub(new V(0.295, 0.182, 0.633)), mid.add(new V(0.295, 0.173, 0.809)), 0.036, duplicate(body), 3);
  panel(x - 0.292, x + 0.292, 0.726, 0.764, 0.438, 0.582, duplicate(dark));
  let plate = (a, b, z, t, d, m) => {
    panel(x + a, x + b, 0.726 - d, 0.747, z, t, m);
  };
  plate(-0.251, 0.251, 1.152, 1.785, 0.001, duplicate(dark));
  plate(-0.21, 0.102, 1.364, 1.654, 0.007, new M(0x6d859f, 1.58));
  for (let i = 0; i < 5; i++) {
    let z = 1.391 + i * 0.049;
    plate(-0.192, 0.079, z, z + 0.034, 0.008, new M(i == 0 ? 0x87a171 : 0xadc4c7, 1.57));
    plate(-0.182, -0.066 + 0.026 * (i % 3), z + 0.01, z + 0.018, 0.009, duplicate(dark));
  }
  plate(-0.176, 0.134, 0.871, 1.074, 0.004, new M(0x444044));
  plate(-0.164, 0.125, 0.898, 0.985, 0.006, new M(black));
  plate(-0.154, 0.12, 0.893, 0.903, 0.057, duplicate(body));
  plate(0.138, 0.211, 1.408, 1.555, 0.006, new M(0xc5c4c1));
  plate(0.17, 0.182, 1.419, 1.542, 0.009, new M(black));
  plate(-0.21, 0.214, 1.705, 1.735, 0.008, new M(0xc92b30));
  for (let j = 0; j < 4; j++) {
    plate(-0.222, -0.154 + j * 0.045, 0.729 + 0.016 * j, 0.736 + 0.016 * j, 0.002, new M(0x555458));
  }
}

export function doorway(l, r, body) {
  let c = (l + r) * 0.5;
  panel(l + 0.017, r - 0.017, 0.248, 1.122, 0.409, 0.413, body == 1 ? new M(0x696867, 0.096) : new M(0x525154, 0.062));
  for (let y of [0.255, 1.103]) {
    panel(l + 0.018, r - 0.018, y, y + 0.007, 0.412, 0.414, new M(black));
  }
  for (let x of [l + 0.017, r - 0.026]) {
    panel(x, x + 0.009, 0.249, 1.11, 0.412, 0.415, duplicate(alloy));
    for (let j = 0; j < 5; j++) {
      pole(noseX + x + 0.005, centreY + 0.282 + j * 0.19, 0.414, 0.415, 0.004, new M(iron), 7);
    }
  }
  panel(l + 0.02, r - 0.02, 1.052, 1.132, 0.413, 0.416, new M(0xe1ab29, 0.32));
  for (let j = 0; j < 4; j++) {
    panel(l + 0.015, r - 0.015, 0.937 + 0.028 * j, 0.946 + 0.028 * j, 0.413, 0.416, duplicate(_rubber));
  }
  if (body == 1) {
    transferBox(r + 0.88);
    for (let x of [l + 0.096, r - 0.096]) {
      panel(x - 0.035, x + 0.035, 0.268, 0.342, 0.413, 0.416, new M(0xd0b272));
      panel(x - 0.016, x + 0.016, 0.288, 0.316, 0.416, 0.417, duplicate(_rubber));
    }
  }
  for (let x of [l - 0.104, r + 0.104]) {
    if ((body == 0 && x < l) || (body == 4 && x > r)) {
      continue;
    }
    fareReader(x, 0.982, body % 2);
    panel(x - 0.018, x + 0.018, 0.557, 0.921, 0.599, 1.057, new M(0xafaead, 0.28));
    panel(x - 0.026, x + 0.026, 0.543, 0.562, 0.586, 1.074, new M(iron));
    rod(at(x, 0.55, 1.076), at(x, 0.974, 1.076), 0.015, duplicate(alloy), 8);
    rod(at(x, 0.55, 0.586), at(x, 0.982, 0.586), 0.014, duplicate(alloy), 8);
  }
  panel(l, r, 1.015, 1.134, 2.479, 2.591, new M(0x49484c));
  for (let i = 0; i < 13; i++) {
    let q = (r - l) / 13,
      x = l + q * (i + 0.5);
    panel(x - q * 0.41, x + q * 0.41, 1.011, 1.019, 2.518, 2.527, new M(0xb1a899));
  }
  panel(c - 0.226, c + 0.226, 1.043, 1.104, 2.476, 2.493, new M(0xf4e3be, 1.68));
}

export function cabinTrim(a, b, i) {
  let pattern = new RandomStream((510 + i) >>> 0);
  let roll = () => {
    return pattern.fraction();
  };
  for (let x = a + 0.42; x < b - 0.03; x += 0.943) {
    panel(x, x + 0.0025, -1.081, 1.081, 0.411, 0.413, new M(0x2e2b2e));
  }
  for (let k = 0; k < 1260; k++) {
    let c = at(a + (b - a) * roll(), (roll() - 0.5) * 2.107, 0.4124);
    let w = X.scale(0.001 + roll() * 0.004),
      h = Y.scale(0.001 + roll() * 0.0028);
    quad(
      c.sub(w).sub(h),
      c.add(w).sub(h.scale(0.7)),
      c.add(w.scale(0.53)).add(h).add(Z.scale(0.0004)),
      c.sub(w.scale(0.66)).add(h.scale(0.58)),
      new M(k % 3 ? 0x878280 : 0x252626, 0.245),
    );
  }
  if (i % 2 == 0) {
    for (let s of [-1, 1]) {
      let bogie = i == 0 ? 4.97 : i == 2 ? length * 0.5 : length - 4.97;
      for (let w of [bogie - 0.91, bogie + 0.91]) {
        rolled(
          at(w - 0.343, Math.min(0.58 * s, 1.075 * s), 0.369),
          at(w + 0.343, Math.max(0.58 * s, 1.075 * s), 0.696),
          0.064,
          new M(0x58565b, 0.193),
          3,
        );
      }
    }
  }
  for (let s of [-1, 1]) {
    if (s < 0) {
      panel(a, b, s * 1.037, s * 1.092, 0.405, 0.531, new M(0x545158));
    }
    for (let x = a + 0.118; x < b - 0.131; x += 0.578) {
      panel(x, x + 0.016, s * 0.783, s * 0.878, 2.562, 2.572, new M(0x95908c));
      if (s > 0) {
        panel(x, x + 0.008, -0.744, 0.744, 2.588, 2.593, new M(0x7c7977));
      }
    }
    for (let j = 0; j < 6; j++) {
      panel(a + 0.077, b - 0.077, s * (0.545 + j * 0.028), s * (0.555 + j * 0.028), 2.581, 2.593, new M(0x605f61));
    }
    for (let x = a + 0.247; x < b - 0.3; x += 1.192) {
      rod(at(x, 0.487 * s, 2.179), at(Math.min(x + 0.662, b - 0.055), 0.487 * s, 2.179), 0.019, new M(0xe3941c), 8);
    }
  }
  if (i) {
    panel(a, a + 0.051, -1.024, 1.024, 2.534, 2.592, new M(0xb9b8ad));
  }
}
