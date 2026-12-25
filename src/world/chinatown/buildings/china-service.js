import { brick, concrete } from './china-blocks.js';
import { M } from '../../../engine/geometry/context.js';
import { B, rod, ring, PI, face, quad, iron } from '../core/geometry.js';
import { duplicate, V } from '../../../engine/geometry/math.js';
import { Y, X as _X, Z } from '../../../simulation/chinatown/coordinates.js';
import { oval } from '../core/shapes.js';
import { Panel, paper } from './china-signs.js';

// Local zero is the southwest corner of 141300. Negative X continues up
// Huron. At 224–231 s in #164 only the bay by the door is glazed below
// the corrugated top storey. Keep the measured outline and gate geometry.
export function westService(span) {
  let paint = brick(0x90323c),
    fired = brick(0x884c3e),
    trim = new M(0x4b403b, 0.23),
    sashMetal = new M(0x453d3e, 0.33);
  let steelBlue = new M(0x424844, 0.36),
    zinc = new M(0x878380, 0.37);
  B(-span, -0.076, 0.127, -4.237, 0.018, 3.649, paint);
  B(-span, -0.076, 3.649, -4.237, 0.018, 8.253, duplicate(fired));
  B(-3.004, -0.064, 8.249, -0.012, 0.021, 11.904, duplicate(fired));
  B(-span, -0.088, 0.142, -4.236, -0.077, 0.317, brick(0x79303a));
  for (let x = -span + 0.021; x < -6.619; x += 0.102) {
    if (Math.abs(x + 11.2) < 0.633 || Math.abs(x + 19.2) < 0.633) {
      continue;
    }
    B(x, -0.063, 8.257, x + 0.037, 0.003, 11.873, new M(0x756f63, 0.17));
  }
  B(-span, -0.104, 8.18, -3.05, -0.007, 8.267, new M(0x554f46));
  for (let x of [-19.2, -11.2, -3.65]) {
    B(x - 0.641, -0.107, 9.106, x + 0.649, 0.04, 9.202, duplicate(sashMetal));
    B(x - 0.645, -0.083, 11.197, x + 0.627, 0.013, 11.286, new M(0x443f3c));
    B(x + 0.117, -0.014, 9.196, x + 0.169, 0.061, 10.152, duplicate(sashMetal));
    B(x - 0.528, 0.011, 9.294, x + 0.114, 0.038, 10.113, new M(0x4b5558, 0.72));
    B(x + 0.187, 0.008, 9.245, x + 0.523, 0.039, 10.113, new M(0x7b7770, 0.47));
    B(x - 0.533, 0.016, 10.217, x + 0.542, 0.042, 11.014, new M(0x757b79, 0.58));
    B(x - 0.566, 0.008, 10.935, x + 0.566, 0.041, 11.05, new M(0x948a7c));
  }
  for (let x of [-5.795, -8.936]) {
    B(x - 0.252, -0.122, 6.361, x + 0.246, -0.076, 6.748, new M(0x65534a));
    B(x - 0.218, -0.137, 6.385, x + 0.207, -0.12, 6.691, new M(0x2e2928));
    B(x - 0.273, -0.241, 6.703, x + 0.256, -0.069, 6.756, new M(0x766255, 0.21));
    for (let j = 0; j < 4; j++) {
      B(x - 0.21, -0.151, 6.404 + j * 0.068, x + 0.21, -0.127, 6.422 + j * 0.068, new M(0x4f4740));
    }
  }
  for (let x of [-5.162, -6.729]) {
    let c = new V(x, -0.112, 3.34);
    rod(c.clone(), c.sub(Y.scale(0.09)), 0.272, new M(0x3d2c28, 0.5), 20);
    ring(c.sub(Y.scale(0.103)), _X.clone(), Z.clone(), 0.248, 0.021, new M(0x8d745a, 0.52), 19);
    oval(c.sub(Y.scale(0.121)), new V(0.218, 0.156, 0.222), new M(0x49342e, 0.47), 14, 8);
    for (let t of [-0.176, 0.176]) {
      for (let q of [-0.173, 0.173]) {
        rod(
          c.add(_X.scale(t)).add(Z.scale(q)).sub(Y.scale(0.093)),
          c.add(_X.scale(t)).add(Z.scale(q)).sub(Y.scale(0.131)),
          0.014,
          duplicate(zinc),
          6,
        );
      }
    }
  }
  B(-3.119, -0.12, 5.336, -2.976, 0.018, 5.49, new M(0x534943));
  rod(new V(-3.047, -0.102, 5.414), new V(-3.074, -0.302, 5.491), 0.021, duplicate(zinc), 7);
  rod(new V(-3.074, -0.302, 5.491), new V(-3.18, -0.358, 5.44), 0.068, new M(0xccc6ac), 10);
  rod(new V(-3.18, -0.358, 5.44), new V(-3.214, -0.376, 5.424), 0.048, new M(0x202229, 0.69), 10);
  for (let i = 0; i < 9; i++) {
    let cord = (f) => {
      return new V(-3.031 - 0.039 * f, -0.118 - 0.184 * f, 5.382 - 0.111 * Math.sin(f * PI));
    };
    rod(cord(i / 9), cord((i + 1) / 9), 0.007, new M(0x302f2d), 5);
  }
  for (let i = 0; i < 3; i++) {
    let z = 0.41 + i * 0.687;
    B(-4.15, -0.033, z, -3.15, -0.012, z + 0.681, concrete(i == 2 ? 0xb58a5b : 0xa97b50));
    for (let k = 0; k < 12; k++) {
      let x = -4.126 + 0.072 * k,
        h = z + 0.055 + ((k * 7 + 19 * i) % 11) * 0.047;
      face(
        new V(x, -0.034, h),
        _X.scale(0.039 + 0.025 * (k % 3)),
        Z.scale(0.021),
        new M(k % 2 ? 0x936e4a : 0xc29463, 0.045),
      );
    }
    for (let x of [-4.097, -3.213]) {
      for (let a of [z + 0.052, z + 0.619]) {
        rod(new V(x, -0.036, a), new V(x, -0.044, a), 0.013, new M(0x674630), 6);
      }
    }
  }
  B(-4.25, -0.058, 0.319, -3.106, 0.016, 0.422, new M(0x363033));
  for (let x of [-10.246, -8.534, -6.839, -5.144]) {
    B(x - 0.023, -1.338, 0.099, x + 0.023, -1.291, 2.164, duplicate(steelBlue));
    B(x - 0.107, -1.507, 0.134, x + 0.123, -1.236, 0.219, new M(0x6f7367));
  }
  for (let z of [0.237, 1.137, 2.116]) {
    B(-10.256, -1.346, z, -5.13, -1.302, z + 0.029, duplicate(steelBlue));
  }
  for (let i = 0; i < 77; i++) {
    let x = -10.221 + 0.066 * i;
    face(new V(x, -1.335, 0.234), _X.scale(0.005), Z.scale(1.899), duplicate(steelBlue));
  }
  for (let i = 0; i < 18; i++) {
    face(new V(-10.246, -1.336, 0.251 + 0.103 * i), _X.scale(5.12), Z.scale(0.005), duplicate(steelBlue));
  }
  B(-6.851, -0.723, 0.144, -4.622, -0.214, 0.947, new M(0x312e2b));
  for (let i = 0; i < 4; i++) {
    let x = -6.823 + i * 0.574;
    B(x, -1.207, 0.144, x + 0.562, -0.762, 0.421, concrete(i % 2 ? 0xa49d8f : 0x938e83));
    B(x + 0.013, -1.202, 0.422, x + 0.562, -0.773, 0.446, new M(0xb1ab9c));
  }
  for (let k = 0; k < 3; k++) {
    for (let j = 0; j < 3; j++) {
      oval(
        new V(-9.407 + 0.556 * k, -0.692, 0.298 + 0.238 * j),
        new V(0.331, 0.426, 0.173),
        concrete(j == 1 ? 0x9b998c : 0x878c88),
        8,
        4,
        0.56,
      );
    }
  }
  let tarp = (f, t) => {
    let x = -9.832 + f * 2.056,
      crease = 0.023 * Math.sin(39 * f + 4 * t) + 0.016 * Math.cos(23 * f - 3 * t);
    return new V(
      x,
      -0.247 - 0.884 * Math.sin(t * 1.73) + crease,
      0.973 + 0.159 * Math.sin(f * PI) + 0.049 * Math.sin(f * 12) - 0.736 * t * t * t + crease,
    );
  };
  for (let i = 0; i < 24; i++) {
    for (let j = 0; j < 8; j++) {
      let a = i / 24,
        b = (i + 1) / 24,
        c = j / 8,
        d = (j + 1) / 8;
      quad(tarp(a, c), tarp(a, d), tarp(b, d), tarp(b, c), new M(i % 4 ? 0x838b91 : 0x7b8388, 0.14));
    }
  }
  for (let f of [0.22, 0.808]) {
    for (let j = 0; j < 8; j++) {
      let n = new V(0, -0.014, 0.008);
      rod(tarp(f, j / 8).add(n), tarp(f, (j + 1) / 8).add(n), 0.013, new M(0xc6b294), 6);
    }
  }
  B(-7.827, -1.226, 0.259, -7.176, -0.471, 1.043, new M(0x40504d));
  B(-7.896, -1.247, 1.041, -7.127, -0.437, 1.132, new M(0x353e3b));
  for (let x of [-7.805, -7.179]) {
    rod(new V(x, -0.627, 0.231), new V(x + 0.068, -0.627, 0.231), 0.115, new M(iron), 9);
  }
  B(-16.872, -1.828, 0.379, -11.406, -0.235, 1.486, new M(0x532e2f));
  B(-16.914, -1.886, 1.444, -11.367, -0.203, 1.579, new M(0x643337));
  for (let j = 0; j < 7; j++) {
    let x = -16.532 + 0.799 * j;
    B(x, -1.873, 0.402, x + 0.083, -1.824, 1.478, new M(0x613639));
    B(x + 0.166, -1.835, 0.508, x + 0.467, -1.826, 0.593, new M(j % 2 ? 0xd2ab66 : 0xa68254));
  }
  for (let x of [-15.842, -12.457]) {
    rod(new V(x, -1.646, 0.398), new V(x, -1.102, 0.398), 0.278, new M(0x2b2827), 11);
  }
  for (let x of [-15.931, -13.378, -10.794]) {
    let y = -2.164;
    B(x - 0.183, y - 0.187, 0.14, x + 0.173, y + 0.182, 0.19, new M(0x3d3733));
    rod(new V(x, y, 0.185), new V(x, y, 0.763), 0.147, new M(0xc8441d), 12, 0.032);
    rod(new V(x, y, 0.444), new V(x, y, 0.529), 0.101, new M(0xe2d6c2), 12, 0.082);
  }
  let warning = new Panel(new V(-1.903, -1.364, 1.386), _X.scale(0.408), Z.scale(0.236));
  warning.slab(0.5, 0.5, 1, 1, new M(0xede6d4), 0.009, -0.009);
  warning.print('NOTICE', 0.5, 0.717, 0.747, 0.206, new M(0x6d2729));
  for (let x of [0.29, 0.71]) {
    warning.disc(x, 0.329, 0.178, 0.286, new M(0x9a3738));
    warning.disc(x, 0.329, 0.119, 0.22, new M(paper), 0.011);
    warning.line(x - 0.075, 0.43, x + 0.072, 0.229, 0.004, new M(0x8d3328), 0.013);
  }
}
