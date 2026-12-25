import { group, M } from '../../../engine/geometry/context.js';
import { Dice, place, Wall } from './design.js';
import { tile } from '../core/geometry.js';
import { sidneyZinc } from './sidney.js';
import { soffit } from './college.js';
import { duplicate } from '../../../engine/geometry/math.js';
import { Y } from '../../../simulation/campus/coordinates.js';

// The entrance sits a full level above the sunken south garden. Give the
// view a long axis through two sets of doors, with fixtures at both heights.
export function interior(f) {
  group('Sidney Smith / vestibule and lobby');
  let rng = new Dice(3456982);
  let ash = new M(0x8c6241, 0.177),
    ink = new M(0x192137, 0.235),
    steel = new M(0x908981, 0.57);
  f.part(422.99, 439.3, 0.095, 18.94, 4.901, 5.543, tile('bed', 2.94, 0xc6c2bb));
  f.part(422.957, 423.11, 0.012, 18.94, 2.06, 5.56, new M(0x938d82));
  f.part(439.21, 439.39, 0.012, 18.94, 2.06, 5.56, new M(0x938d82));
  f.part(423.09, 439.22, 0.092, 18.94, 2.037, 2.069, new M(0x766e65));
  for (let k = 0; k < 5; k++) {
    let y = 0.097 + k * 0.437;
    f.part(427.781, 434.66, y, y + 0.433, 2.066, 2.08, new M(0x3a3a39));
    for (let j = 1; j < 14; j++) {
      f.part(427.781, 434.66, y + j * 0.031, y + j * 0.031 + 0.004, 2.076, 2.083, new M(0x5d5a56));
    }
  }
  f.part(423.029, 439.318, 2.476, 2.788, 4.598, 4.92, ink);
  f.doors(431.201, 2.692, 2.077, 1.042, 2.485, sidneyZinc, 6);
  f.glass(423.08, 428.01, 2.664, 2.069, 4.645, 4, 0.06, sidneyZinc);
  f.glass(434.39, 439.221, 2.664, 2.069, 4.647, 4, 0.06, sidneyZinc);
  f.text('Welcome to Sidney Smith', 431.229, 2.451, 4.744, 2.541, 0.138, 0.009, new M(0xdddcd9));
  for (let x = 424.243; x <= 438.64; x += 2.711) {
    soffit(f.p(x, 1.976, 4.804), 1.663, 0.206, 0xffe4bd, 2.89);
    soffit(f.p(x, 6.069, 4.81), 1.567, 0.237, 0xffe4bd, 2.82);
    for (let y of [0.63, 1.971, 4.213, 6.311, 8.126]) {
      f.part(x - 1.369, x + 1.356, y, y + 0.031, 4.867, 4.914, new M(0x9d948b, 0.381));
    }
  }
  for (let i = 0; i < 6; i++) {
    let x = 428.571 + 1.052 * i;
    f.part(x - 0.207, x + 0.207, -0.003, 0.005, 3.426, 3.449, new M(0xe6e4db));
    f.part(x - 0.283, x + 0.283, -0.004, 0.006, 3.334, 3.382, ink);
    f.text('University of Toronto', x, -0.011, 3.36, 0.447, 0.029, 0.0015, new M(0xe2e0d8));
    let h = x + (i % 2 ? -0.381 : 0.381);
    f.part(h - 0.057, h + 0.057, -0.01, -0.001, 3.622, 3.691, new M(0x252426));
    f.text('Pull', h, -0.014, 3.658, 0.084, 0.028, 0.001, new M(0xf7f2eb));
  }
  f.part(423.102, 428.086, 5.087, 6.023, 2.062, 3.109, duplicate(ash));
  f.part(423.102, 428.217, 4.981, 6.092, 3.096, 3.154, new M(0xb6aba0, 0.296));
  for (let i = 0; i < 68; i++) {
    let x = 423.134 + i * 0.072;
    f.part(x, x + 0.051, 5.057, 5.089, 2.181, 3.078, new M(rng.tint(0x836044, 0.093)));
  }
  f.part(423.108, 428.667, 8.471, 15.84, 2.076, 4.901, new M(0x74533c));
  for (let i = 0; i < 37; i++) {
    let x = 423.127 + i * 0.151;
    f.part(x, x + 0.147, 8.41, 8.48, 2.067, 4.906, new M(rng.tint(0x895d41, 0.121)));
  }
  f.text('Information', 426.444, 8.393, 3.911, 2.241, 0.242, 0.015, new M(0xe2dfd6));
  f.part(434.365, 439.209, 3.922, 5.642, 2.076, 2.586, new M(0x65564f));
  for (let i = 0; i < 5; i++) {
    let x = 434.393 + i * 0.953;
    f.part(x, x + 0.931, 3.87, 4.63, 2.379, 2.532, new M(0x6b2527, 0.13));
    f.part(x, x + 0.931, 4.572, 4.684, 2.528, 3.012, new M(0x682528));
  }
  f.part(434.223, 439.245, 5.21, 10.121, 2.056, 4.928, tile('bed', 1.949, 0xb4a692));
  for (let i = 0; i < 2; i++) {
    let x = 435.496 + 2.472 * i;
    f.part(x - 1.104, x + 1.11, 5.067, 5.209, 3.033, 4.286, ink);
    f.frame(x - 1.136, x + 1.142, 5.036, 5.097, 3.011, 4.323, 0.034, duplicate(steel));
    f.text(i ? 'Directory' : 'Events', x, 5.045, 4.099, 0.775, 0.151, 0.011, new M(0xeaddbe));
    for (let k = 0; k < 10; k++) {
      let a = x - 0.989 + 0.406 * (k % 5),
        b = 3.087 + Math.trunc(k / 5) * 0.487;
      f.part(a, a + 0.354, 5.048, 5.073, b, b + 0.426, new M(rng.pick([0xf5e9c6, 0xb4bbb2, 0xc8ced2, 0xb99068])));
      for (let j = 0; j < 4; j++) {
        f.panel(
          a + 0.042,
          a + rng.sample(0.189, 0.316),
          5.045,
          b + 0.174 + j * 0.037,
          b + 0.183 + j * 0.037,
          new M(0x5c5c5c),
        );
      }
      f.panel(a + 0.021, a + 0.336, 5.043, b + 0.31, b + 0.397, new M(rng.pick([0xa44032, 0x264468, 0x564367])));
    }
  }
  f.part(428.606, 434.233, 8.471, 10.134, 4.364, 4.921, new M(0x726d69));
  f.part(430.924, 431.471, 8.258, 8.418, 4.352, 4.631, new M(0xc1c1b8));
  f.text('EXIT', 431.203, 8.242, 4.509, 0.377, 0.132, 0.011, new M(0x73bf8f, 1.51));
  f.part(423.084, 439.204, 18.326, 18.97, 2.064, 4.923, new M(0x4a413d));
  for (let i = 0; i < 3; i++) {
    soffit(f.p(431.181, 10.371 + i * 3.007, 4.784), 0.36, 1.586);
  }
  for (let x of [425.264, 436.988]) {
    f.part(x - 0.063, x + 0.062, 3.31, 3.466, 2.06, 4.918, duplicate(steel));
    f.part(x - 0.032, x + 0.031, 3.271, 3.312, 2.166, 4.811, new M(0x383737));
  }
  f.part(422.472, 439.49, 1.482, 18.371, 5.46, 8.492, new M(0x756a5e));
  f.part(422.48, 439.671, 0.592, 18.783, 8.347, 8.616, tile('grit', 2.318, 0xa5a19b));
  f.glass(422.557, 439.453, 0.7, 5.767, 8.374, 13, 0.078, 0x515353, true);
  place(f.p(439.39, 0.684, 0), Y.clone(), () => {
    let r = new Wall(0, 1);
    r.glass(0, 17.648, -0.118, 5.55, 8.44, 13, 0.081, 0x535354, true);
  });
}
