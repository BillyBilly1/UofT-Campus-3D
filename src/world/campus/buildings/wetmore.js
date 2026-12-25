import { group, M, block } from '../../../engine/geometry/context.js';
import { Wall, place, Dice, hedge, rosette } from './design.js';
import { tile, B, rod, quad, face, PI, white, cream } from '../core/geometry.js';
import { V, duplicate } from '../../../engine/geometry/math.js';
import { Y, Z, X } from '../../../simulation/campus/coordinates.js';
import { timber, iveyBands, canopy as _canopy } from './ivey.js';
import { soffit } from './college.js';
import { axis } from '../../../simulation/campus/plan.js';

export const wetmoreBuff = 0xbdb0a2;

export function wetmoreDoor() {
  group('300 Huron Street / entrance stairs and upper landing');
  let f = new Wall(32.014, 1);
  f.part(298.697, 303.061, -0.136, 6.592, 4.362, 5.057, tile('grit', 1.831, 0xd8caba));
  f.part(298.757, 303.003, 2.869, 6.374, 0.143, 4.41, tile('wine', 2.82, 0xcaa492));
  f.part(298.708, 303.078, -0.207, 3.18, 0.134, 1.735, tile('grit', 2.17, 0xafa89e));
  f.part(298.527, 298.817, -0.078, 2.966, 1.703, 4.436, tile('grit', 2.33, 0xbab0a0));
  place(new V(298.792, 32.161, 0), Y.clone(), () => {
    timber(new Wall(0, 1), 1.245, 1.732, 1.036, -0.073, 2);
  });
  f.text('300 HURON ST', 300.786, -0.152, 4.733, 3.019, 0.316, 0.031, new M(0x2e2928));
  place(new V(303.084, 32.055, 0), Y.clone(), () => {
    let f = new Wall(0, 1);
    f.text('300', 0.716, -0.008, 4.743, 1.136, 0.316, 0.031, new M(0x2f2928));
    f.text('HURON', 2.351, -0.008, 4.742, 1.817, 0.314, 0.034, new M(0x312a29));
  });
  for (let j = 0; j < 5; j++) {
    for (let x of [298.927, 302.918]) {
      f.line(x, -0.134, 4.478 + j * 0.092, x, -0.139, 4.478 + j * 0.092, 0.011, new M(0x7d7367), 6);
    }
  }
  for (let y of [32.971, 34.21]) {
    soffit(new V(301.48, y, 4.294), 0.422, 0.453, 0xffe5b0, 2.73);
  }
  for (let i = 0; i < 9; i++) {
    let k = 1 - i / 9,
      x = 303.05 + 2.828 * k,
      y = 31.918 - 2.911 * k;
    let z = 0.143 + ((i + 1) * 1.591) / 9;
    let m = tile('grit', 1.962, i % 3 == 1 ? 0xaba59d : 0xb4b0a8);
    B(298.697, y, 0.144, x, 34.974, z, m);
    B(298.702, y - 0.023, z - 0.036, x + 0.032, y + 0.262, z + 0.008, tile('curb', 1.96, 0xc2bbae));
    B(x - 0.253, y + 0.264, z - 0.036, x + 0.032, 34.971, z + 0.008, tile('curb', 1.96, 0xb8b3ac));
  }
  for (let x of [298.941, 301.087, 302.951]) {
    let low = new V(x, 28.922, 1.137),
      high = new V(x, 31.994, 2.713);
    rod(low.clone(), high.clone(), 0.028, new M(0x9e9a8e, 0.61), 9);
    rod(high.clone(), high.add(Y.scale(0.619)), 0.026, new M(0x9d9991, 0.59), 9);
    for (let k = 0; k < 4; k++) {
      let p = k == 3 ? high.add(Y.scale(0.617)) : low.add(high.sub(low).scale(k * 0.494));
      rod(p.sub(Z.scale(0.993)), p.clone(), 0.022, new M(0xa4a197, 0.569), 7);
    }
  }
  for (let y of [32.261, 34.74]) {
    let a = new V(305.884, y, 1.111),
      b = new V(303.014, y, 2.698);
    rod(a.clone(), b.clone(), 0.027, new M(0xa9a598, 0.62), 9);
    for (let k = 0; k < 3; k++) {
      let p = a.add(b.sub(a).scale(k * 0.498));
      rod(p.sub(Z.scale(0.984)), p.clone(), 0.023, new M(0x9c9b92, 0.571), 8);
    }
  }
  block(298.674, 29.041, 305.904, 34.959);
}

export function tower() {
  group('Wetmore / masonry and north wing');
  let brick = tile('terracotta', 3.113, 0xc3a79e);
  let trim = tile('grit', 2.673, 0xbdb0a5);
  B(281.65, 26.718, 0.115, 289.814, 42.77, 13.731, duplicate(brick));
  B(280.619, 17.98, 0.132, 282.41, 29.82, 13.92, duplicate(brick));
  B(286.618, 26.427, 0.139, 289.906, 38.648, 13.91, duplicate(brick));
  B(294.86, 38.594, 0.128, 302.916, 84.728, 13.718, duplicate(brick));
  B(293.62, 32.019, 5.034, 299.023, 39.821, 17.158, duplicate(brick));
  B(281.584, 18.226, 0.231, 282.402, 27.388, 13.741, tile('wine', 2.71, 0xc9ab9f));
  B(293.75, 35.462, 0.14, 299.021, 42.764, 17.031, new M(0x775346));
  B(294.394, 38.12, 3.111, 307.064, 38.314, 13.656, tile('wine', 3.239, 0xccafa4));
  let f = new Wall(21.045, 1);
  f.part(275.112, 280.96, 0.358, 0.916, 0.14, 4.098, new M(0x774636));
  f.bond(275.193, 280.879, 0.174, 4.11, 0.284, 0x8c503e, 0.228, 0.078);
  iveyBands(f, 275.145, 280.981, 4, 3, 4.093, 13.753, false);
  f.part(280.729, 281.023, -3.095, 0.389, 0.14, 13.8, duplicate(brick));
  let front = new Wall(22.329, 1);
  front.part(281.942, 294.072, 0.039, 0.681, 0.139, 3.098, duplicate(brick));
  front.bond(282.241, 294.042, 0.178, 3.171, -0.021, 0x875142, 0.206, 0.074);
  for (let j = 0; j < 4; j++) {
    let x = 282.297 + j * 2.938;
    front.col(x, -0.136, 0.181, 3.327, 0.231, 0.746, trim, 2);
    front.part(x + 0.119, x + 2.743, -0.056, 0.013, 0.577, 3.115, new M(0x353130));
    front.glass(x + 0.215, x + 2.648, -0.071, 0.616, 3.113, 2, 0.058, 0x3a3534);
  }
  iveyBands(front, 282.112, 294.13, 7, 3, 3.091, 13.89, true);
  place(new V(294.16, 22.421, 0), Y.clone(), () => {
    let f = new Wall(0, 1);
    f.part(0, 15.799, 0.018, 1.28, 0.129, 3.262, tile('wine', 2.4, 0xc6978b));
    f.bond(0, 15.799, 0.16, 3.11, -0.022, 0x905740, 0.223, 0.081);
    iveyBands(f, 0, 15.78, 9, 3, 3.127, 13.796, true);
  });
  let t = new Wall(31.996, 1);
  t.part(293.77, 298.72, 0.045, 4.452, 0.142, 17.068, duplicate(brick));
  t.bond(293.781, 298.712, 3.392, 17.028, -0.047, 0x8b513e, 0.226, 0.081);
  t.part(293.753, 298.72, -0.036, 0.87, 0.151, 3.482, trim);
  t.part(294.05, 298.272, -0.093, 0.084, 0.378, 3.259, new M(0x231e21));
  for (let i = 0; i < 23; i++) {
    let x = 294.122 + i * 0.182;
    t.part(x, x + 0.077, -0.194, -0.11, 0.391, 3.216, new M(0x453935, 0.243));
  }
  place(new V(298.719, 32.062, 0), Y.clone(), () => {
    new Wall(0, 1).bond(0, 6.796, 0.152, 16.821, -0.017, 0x86513f, 0.217, 0.077);
  });
  for (let i = 0; i < 4; i++) {
    let h = 5.021 + i * 3.025;
    t.bond(298.709, 303.043, h, h + 1.776, -0.008, 0x865140, 0.226, 0.078);
    t.part(298.71, 303.07, -0.033, 0.026, h + 1.781, h + 3.038, trim);
    t.part(298.856, 299.242, -0.051, 0.092, h + 1.998, h + 2.951, new M(0x403935));
    t.part(298.636, 303.177, -0.116, 0.18, h + 2.926, h + 3.031, new M(0xb3aaa1));
  }
  place(new V(303.121, 32.001, 0), Y.clone(), () => {
    iveyBands(new Wall(0, 1), 0, 6.489, 4, 4, 5.018, 17.231, true);
  });
  place(new V(307.063, 38.321, 0), Y.clone(), () => {
    let f = new Wall(0, 1);
    f.bond(0, 16.637, 0.147, 3.165, -0.028, 0x884d3b, 0.227, 0.076);
    f.part(16.63, 46.4, -0.027, 1.061, 0.147, 3.17, tile('wine', 3.16, 0xa48e86));
    f.part(0, 46.397, 0.385, 1.611, 0.11, 3.066, new M(0x89655a));
    iveyBands(f, 0, 46.397, 24, 3, 3.007, 13.736, false);
  });
  block(275.289, 21.053, 294.187, 39.732);
  block(280.532, 17.951, 282.46, 23.002);
  block(293.756, 32.023, 303.036, 42.665);
}

export function wetmoreGarden() {
  group('Huron / canopy, tree court and needles');
  let rng = new Dice(317122);
  B(261, 8.97, 0.026, 311.068, 41.09, 0.123, new M(0x544e47));
  for (let i = 0; i < 36; i++) {
    let a = 261 + i * 1.391,
      b = a + 1.391;
    B(a, axis(a) + 9.625, 0.128, b, axis(a) + 16, 0.137, new M(0x55612e, -0.693));
  }
  let slabsAlong = (a, b, y1, y2) => {
    let n = Math.trunc(Math.round((b - a) / 0.235));
    for (let k = 0; k < n; k++) {
      let l = a + ((b - a) * k) / n + 0.0038,
        r = a + ((b - a) * (k + 1)) / n - 0.0038;
      for (let y = y1 - (k & 1 ? 0.23 : 0); y < y2 - 0.014; y += 0.46) {
        let lo = Math.max(y1, y) + 0.0041,
          hi = Math.min(y2, y + 0.46) - 0.0041;
        let color = rng.tint(0x756f70, 0.068);
        let z = 0.145 + rng.sample(-0.0016, 0.0014);
        if (hi < lo + 0.004) {
          continue;
        }
        quad(new V(l, lo, z), new V(r, lo, z), new V(r, hi, z), new V(l, hi, z), new M(color, -0.694));
        face(new V(l, lo, z), X.scale(r - l), Z.scale(-0.022), new M(0x5a5249));
        face(new V(l, lo, z), Y.scale(hi - lo), Z.scale(-0.022), new M(0x60574e));
      }
    }
  };
  slabsAlong(302.118, 311.068, 9.04, 37.711);
  slabsAlong(294.512, 302.118, 16.871, 32.186);
  slabsAlong(261, 269.784, 9.691, 32.421);
  slabsAlong(269.784, 275.676, 17.248, 32.353);
  B(261, 9.289, 0.041, 269.784, 9.695, 0.144, new M(0x918e8a, -0.694));
  B(269.83, 9.39, 0.071, 302.13, 17.693, 0.145, new M(0x564534, -0.693));
  B(269.78, 9.29, 0.132, 302.13, 9.403, 0.241, tile('curb', 1.54, 0xc9b7a6));
  B(302.01, 9.291, 0.13, 302.164, 16.893, 0.247, tile('curb', 1.831, 0xcbb8b1));
  B(269.73, 9.28, 0.132, 269.912, 17.316, 0.247, tile('curb', 1.892, 0xbeb7af));
  B(269.73, 17.282, 0.137, 294.52, 22.361, 0.191, new M(0x453424, -0.693));
  B(294.38, 16.817, 0.137, 294.604, 32.161, 0.291, tile('grit', 1.913, 0xb8b3a5));
  hedge(new V(270.682, 16.41, 0.158), new V(293.76, 16.41, 0.158), 1.389, 0.59, 0x47662a, 71);
  hedge(new V(293.79, 16.079, 0.135), new V(293.78, 19.08, 0.135), 0.923, 0.51, 0x457339, 70);
  for (let i = 0; i < 118; i++) {
    rosette(new V(rng.sample(269.93, 301.98), rng.sample(9.63, 16.71), 0.147), rng.sample(0.461, 1.172), 6, rng);
  }
  _canopy(305.8, 10.396, 3.916, false);
  let p = new V(305.8, 21.09, 0.145);
  let at = (i, s, z) => {
    let a = (2 * PI * i) / 48;
    return p.add(new V(Math.cos(a) * 2.997, Math.sin(a) * 2.901, 0).scale(s)).add(Z.scale(z));
  };
  for (let i = 0; i < 48; ++i) {
    let m = tile('grit', 1.161, rng.tint(0xbfb5ad, 0.056));
    quad(at(i, 1, -0.027), at(i + 1, 1, -0.027), at(i + 1, 1, 0.151), at(i, 1, 0.151), m);
    quad(at(i, 1, 0.151), at(i + 1, 1, 0.151), at(i + 1, 0.949, 0.151), at(i, 0.949, 0.151), m);
    quad(at(i, 0.949, 0.151), at(i + 1, 0.949, 0.151), at(i + 1, 0.949, 0.046), at(i, 0.949, 0.046), m);
    quad(
      at(i, 0.949, 0.046),
      at(i + 1, 0.949, 0.046),
      p.add(Z.scale(0.046)),
      p.add(Z.scale(0.046)),
      new M(0x715540, -0.693),
    );
    rosette(at(i, 0.874, 0.049), rng.sample(0.537, 0.796), 9, rng);
    rosette(at(i, rng.sample(0.26, 0.749), 0.051), rng.sample(0.597, 1.097), 9, rng);
  }
  for (let k = 0; k < 10; k++) {
    let a = (2 * PI * k) / 10;
    let dx = 2.54 * Math.cos(a),
      dy = 2.44 * Math.sin(a);
    block(p.x + dx - 0.451, p.y + dy - 0.441, p.x + dx + 0.457, p.y + dy + 0.451);
  }
  let f = new Wall(15.212, 1);
  f.part(299.92, 301.947, -0.036, 0.113, 0.411, 2.331, new M(0x17243e));
  for (let x of [299.875, 301.989]) {
    f.part(x - 0.065, x + 0.066, -0.002, 0.189, 0.143, 2.318, new M(0x30313c));
  }
  f.text('300', 300.401, -0.042, 2.004, 0.421, 0.22, 0.007, new M(white));
  f.text('UofT', 301.369, -0.042, 2.071, 0.411, 0.186, 0.007, new M(cream));
  f.text('New College', 300.913, -0.046, 1.245, 1.543, 0.227, 0.007, new M(white));
  f.text('WETMORE HALL', 300.886, -0.045, 0.812, 1.382, 0.096, 0.007, new M(cream));
  block(299.81, 15.15, 302.085, 15.371);
  B(307.078, 37.72, 0.068, 311.103, 92.5, 0.142, tile('bed', 3.723, 0xcbbca9));
  for (let j = 0; j < 4; j++) {
    hedge(
      new V(307.44, 39.472 + j * 5, 0.141),
      new V(307.52, 43.891 + j * 5, 0.14),
      1.177,
      0.818 + j * 0.042,
      0x44752d,
      43,
    );
  }
}

export function wetmoreBuild() {
  tower();
  wetmoreDoor();
  wetmoreGarden();
}
