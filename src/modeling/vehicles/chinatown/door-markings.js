import { M } from '../../../engine/geometry/context.js';
import { face, quad, ring, rod, PI } from '../../../world/chinatown/core/geometry.js';
import { at, panel, enamel } from './streetcar.js';
import { X as _X, Z as _Z, Y } from '../../../simulation/chinatown/coordinates.js';
import { V, duplicate, RandomStream } from '../../../engine/geometry/math.js';
import { patchMesh } from '../../../world/chinatown/core/shapes.js';

// Authored in the local X/Z plane of each moving door. The print is cut
// geometry and the surrounds retain the same 2.54 m clearance envelope.
export function warningStrip(x, z, first, ramp) {
  let white = new M(0xeceae3, 0.09),
    black = new M(0x2f3134, 0.086),
    red = new M(0x9f1b2a, 0.063),
    blue = new M(0x273f64, 0.063);
  let mark = (l, h, r, t, depth, m) => {
    face(at(x - l, depth, z + h), _X.scale(l - r), _Z.scale(t - h), m);
  };
  let line = (a, b, c, d, radius, m, depth = 1.257) => {
    let len = Math.hypot(c - a, d - b);
    if (len < 0.00001) {
      return;
    }
    let u = at(x - a, depth, z + b),
      v = at(x - c, depth, z + d),
      n = new V(((d - b) * radius) / len, 0, ((c - a) * radius) / len);
    quad(u.sub(n), v.sub(n), v.add(n), u.add(n), m);
  };
  mark(-0.219, -0.052, 0.219, 0.052, 1.2532, duplicate(white));
  if (first) {
    mark(-0.128, 0.059, 0.126, 0.149, 1.2533, duplicate(blue));
    for (let i = 0; i < 3; i++) {
      mark(-0.108, 0.081 + i * 0.014, i == 2 ? 0.052 : 0.103, 0.088 + i * 0.014, 1.2547, duplicate(white));
    }
    mark(-0.216, 0.059, -0.134, 0.151, 1.2533, duplicate(white));
    mark(0.132, 0.059, 0.218, 0.151, 1.2533, duplicate(white));
    ring(at(x + 0.177, 1.255, z + 0.104), _X.clone(), _Z.clone(), 0.025, 0.0035, duplicate(blue), 9);
    line(-0.191, 0.108, -0.176, 0.09, 0.006, duplicate(blue));
    line(-0.176, 0.093, -0.16, 0.131, 0.006, duplicate(blue));
    ring(at(x - 0.174, 1.255, z + 0.106), _X.clone(), _Z.clone(), 0.028, 0.004, duplicate(red), 12);
    line(0.15, 0.128, 0.195, 0.086, 0.003, duplicate(red));
  }
  for (let j = 0; j < 4; j++) {
    let a = -0.174 + j * 0.083;
    if (j == 0) {
      for (let u of [a - 0.007, a + 0.008]) {
        mark(u - 0.005, -0.018, u + 0.005, 0.012, 1.255, duplicate(black));
        mark(u - 0.004, 0.014, u + 0.006, 0.02, 1.255, duplicate(black));
      }
    } else {
      if (j == 1) {
        line(a - 0.019, -0.006, a + 0.017, -0.006, 0.005, duplicate(black));
        line(a + 0.014, 0.001, a + 0.009, 0.01, 0.0024, duplicate(black));
        line(a + 0.009, 0.01, a + 0.015, 0.017, 0.0024, duplicate(black));
      } else {
        if (j == 2) {
          mark(a - 0.011, -0.018, a + 0.011, 0.002, 1.255, duplicate(black));
          for (let i = 0; i < 4; i++) {
            mark(a - 0.011 + i * 0.006, 0, a - 0.007 + i * 0.006, 0.017 - i * 0.002, 1.255, duplicate(black));
          }
          line(a - 0.008, -0.012, a - 0.019, 0.004, 0.0025, duplicate(black));
        } else {
          line(a, 0, a + 0.006, 0.012, 0.005, duplicate(black));
          line(a, 0, a - 0.011, -0.016, 0.004, duplicate(black));
          line(a, 0, a + 0.01, -0.018, 0.003, duplicate(black));
          mark(a + 0.003, 0.012, a + 0.01, 0.019, 1.255, duplicate(black));
          line(a - 0.015, 0.009, a + 0.015, 0.003, 0.003, duplicate(black));
        }
      }
    }
    ring(at(x - a, 1.258, z), _X.clone(), _Z.clone(), 0.029, 0.0031, duplicate(red), 13);
    line(a - 0.019, 0.021, a + 0.018, -0.021, 0.003, duplicate(red), 1.259);
  }
  let a = 0.161;
  line(a - 0.035, -0.028, a + 0.035, -0.028, 0.004, duplicate(black));
  for (let s of [-1, 1]) {
    line(a + 0.035 * s, -0.028, a, 0.032, 0.004, duplicate(black));
  }
  mark(a - 0.004, -0.004, a + 0.004, 0.014, 1.256, duplicate(black));
  mark(a - 0.004, -0.016, a + 0.004, -0.009, 1.256, duplicate(black));
  if (ramp) {
    mark(-0.068, 0.171, 0.068, 0.211, 1.2541, duplicate(blue));
    for (let i = 0; i < 4; i++) {
      line(-0.051 + i * 0.029, 0.181, -0.039 + i * 0.029, 0.203, 0.005, duplicate(white), 1.257);
    }
  }
}

export function weatherBay(l, r, side, hatch) {
  if (l < 2.941 || r - l < 0.74) {
    return;
  }
  let marks = new RandomStream((1631 + Math.trunc(l * 1000) + Math.trunc(37 * side)) >>> 0);
  let rand = () => {
    return marks.fraction();
  };
  let edge = (z) => {
    if (z < 0.769) {
      return hatch && z < 0.706 ? 1.2664 : 1.226 + ((z - 0.183) * 0.026) / 0.586;
    }
    return 1.252 + ((z - 0.769) * 0.009) / 0.363;
  };
  let smear = (x, z, w, h, c, d) => {
    let p = (a, top) => {
      return at(x + a * w, (edge(z + h * top) + d) * side, z + h * top);
    };
    quad(p(-1, 0.42), p(0.41, 0), p(0.98, 0.589), p(0.26, 1), new M(c, 0.103));
  };
  for (let j = 0; j < Math.trunc((r - l) * 44); j++) {
    let x = l + 0.105 + rand() * (r - l - 0.21),
      z = 0.245 + 0.406 * Math.pow(rand(), 2.68);
    let s = 0.0009 + 0.0038 * Math.pow(rand(), 4.7);
    smear(x, z, s * (1 + rand()), s * 2, rand() > 0.27 ? 0x961f2f : 0x75333a, 0.00084);
  }
  if (hatch) {
    let mid = 0.5 * (l + r);
    for (let x of [l + 0.221, r - 0.221]) {
      panel(x - 0.055, x + 0.055, side * 1.253, side * 1.267, 0.671, 0.685, new M(0x921d2b));
      panel(x - 0.039, x + 0.039, side * 1.26, side * 1.268, 0.677, 0.688, new M(0xbb2637));
    }
    rod(at(mid, side * 1.266, 0.548), at(mid, side * 1.268, 0.548), 0.037, new M(0x891627), 14);
    rod(at(mid, side * 1.268, 0.548), at(mid, side * 1.269, 0.548), 0.033, new M(0xb4192a), 14);
    rod(at(mid - 0.009, side * 1.269, 0.548), at(mid + 0.009, side * 1.269, 0.548), 0.001, new M(0x692b2b), 4);
  }
  for (let k = 0; k < 5; k++) {
    let x = (k % 2 ? l + 0.037 : r - 0.038) + 0.027 * (rand() - 0.5);
    let z = 0.851 + 0.137 * rand(),
      h = 0.043 + 0.048 * rand();
    smear(x, z, 0.0022, h, 0xcabcaf, 0.0007);
  }
}

export function roofOptics(x, s, z) {
  let p = at(x, 1.257 * s, z);
  for (let i = -1; i <= 1; i += 2) {
    let a = p.add(_X.scale(i * 0.138));
    rod(a.clone(), a.add(Y.scale(s * 0.011)), 0.0069, new M(0x5d5852, 0.312), 6);
  }
  patchMesh(12, 3, duplicate(enamel), (u, t) => {
    let angle = PI * u;
    return p.add(
      new V(
        (0.119 - 0.053 * t) * Math.cos(angle),
        s * (0.009 + 0.003 * Math.sin(angle)),
        0.026 - t * (0.077 + 0.019 * Math.sin(angle)),
      ),
    );
  });
  ring(
    p.add(Y.scale(s * 0.009)).add(new V(0.011, 0, -0.042)),
    _X.clone(),
    _Z.clone(),
    0.021,
    0.003,
    new M(0x79797a),
    11,
  );
  rod(p.add(new V(0.011, 0, -0.042)), p.add(new V(0.011, s * 0.0129, -0.042)), 0.016, new M(0x1d2124, 0.87), 14);
}
