import { Random, housesTone, housesWall } from './house-joinery.js';
import { clamp, V, duplicate, copyRows } from '../../../engine/geometry/math.js';
import { PI, tile, B, quad, rod } from '../core/geometry.js';
import { M, scene, group } from '../../../engine/geometry/context.js';
import { Z, X, Y } from '../../../simulation/campus/coordinates.js';
import { fragment } from './house-borders.js';
import { axis } from '../../../simulation/campus/plan.js';
import { letterbox, lantern, threshold } from './house-life.js';

// Concrete around the corner studio is a continuation of the public walk.
// Each independently settled panel has a full sealant recess and chamfer.
// Breaks are modelled with a low inner channel and two chipped shoulders.
export function walkPanel(x0, y0, x1, y1, seed, slope, split) {
  let r = new Random((92387 + (seed >>> 0)) >>> 0);
  let w = x1 - x0,
    h = y1 - y0;
  let count = split ? 24 : 8;
  let lean = r.sample(-0.0026, 0.0026),
    settle = r.sample(-0.003, 0.0034),
    curl = r.sample(-0.0039, 0.0028);
  let tint = r.sample(0.902, 1.012);
  if (seed % 7 == 2) {
    tint *= 0.871;
  }
  let pos = (x, y, offset = 0) => {
    let inset = Math.min(x, y, w - x, h - y);
    let lip = 0.0083 * clamp(1 - inset / 0.013, 0, 1);
    let bow = Math.cos((PI * x) / w) * Math.sin((PI * y) / h);
    let height = 0.147 + lean * (x / w - 0.5) + settle + curl * bow - lip + offset;
    return new V(x + x0, y + y0 + slope * x * (1 - y / h), height);
  };
  let prev = Array.from({ length: 13 }, () => new V()),
    line = Array.from({ length: 13 }, () => new V());
  let run = 0.472 * w;
  let pavement = tile('sidewalk', 2.1, housesTone(0xf1e7dd, tint));
  B(x0 - 0.008, y0 - 0.007, 0.132, x1 + 0.007, y1 + 0.007, 0.136, new M(0x63594f));
  for (let j = 0; j <= count; j++) {
    let y = j == 0 ? 0 : j == count ? h : 0.014 + ((h - 0.028) * (j - 1)) / (count - 2);
    if (j > 0 && j < count) {
      run += 0.035 * Math.sin(2.1 * j) + r.sample(-0.04, 0.04);
    }
    run = clamp(run, 0.25 * w, 0.72 * w);
    let gap = split ? r.sample(0.0031, 0.0093) : 0.041;
    let x = [
      0,
      0.014,
      0.074,
      run * 0.47,
      run - gap - 0.019,
      run - gap,
      run,
      run + gap,
      run + gap + 0.019,
      run + (w - run) * 0.47,
      w - 0.073,
      w - 0.013,
      w,
    ];
    for (let k = 0; k <= 12; k++) {
      let displacement = split ? (k == 6 ? -0.011 : k == 5 || k == 7 ? -0.004 : k == 8 ? 0.001 : 0) : 0;
      line[k] = pos(x[k], y, displacement);
    }
    if (j) {
      for (let k = 1; k <= 12; k++) {
        let debris = split && (k == 6 || k == 7);
        let m = debris ? new M(0x61554a, -0.694) : duplicate(pavement);
        let start = scene.v.length;
        quad(prev[k - 1].clone(), prev[k].clone(), line[k].clone(), line[k - 1].clone(), m);
        if (!debris) {
          for (let n = start; n < scene.v.length; n++) {
            let p = scene.v[n].p.clone();
            let d = Math.min(p.x - x0, x1 - p.x, p.y - y0, y1 - p.y);
            let stain = clamp((p.y - 14.31) * 0.346, 0, 0.244) * (0.76 + 0.18 * Math.cos(3.26 * p.x));
            let age = 0.07 * Math.max(0, 1 - d / 0.095);
            scene.v[n].rgb = housesTone(scene.v[n].rgb | 0, 1 - age - stain) >>> 0;
          }
        }
      }
      for (let k of [0, 12]) {
        quad(
          prev[k].clone(),
          line[k].clone(),
          line[k].sub(Z.scale(0.037)),
          prev[k].sub(Z.scale(0.037)),
          new M(0x837567),
        );
      }
    }
    if (j == 0 || j == count) {
      for (let k = 1; k <= 12; k++) {
        quad(
          line[k - 1].clone(),
          line[k].clone(),
          line[k].sub(Z.scale(0.036)),
          line[k - 1].sub(Z.scale(0.036)),
          new M(0x7f7467),
        );
      }
    }
    copyRows(line, 13, prev);
  }
  for (let j = 0; j < 33; j++) {
    let x = r.sample(0.016, w - 0.016),
      y = r.sample(0.022, h - 0.02);
    if (j % 3 == 2) {
      y = h - r.sample(0.013, 0.163);
    }
    if (j % 4 == 1) {
      x = r.sample(0.006, 0.049);
    }
    let p = pos(x, y);
    let gum = j % 5 == 1;
    fragment(p.clone(), r, housesTone(gum ? 0x493d33 : 0x94785d, r.sample(0.62, 1.18)), r.sample(0.004, 0.025), true);
  }
}

export function studioApron() {
  group('Spadina / corner walk and basement sills');
  let width = (128.711 - 117.6) / 8;
  for (let i = 0; i < 8; i++) {
    let a = 117.6 + i * width,
      b = a + width;
    let slope = (axis(b) - axis(a)) / width;
    let begin = axis(a) + 9.831;
    walkPanel(a + 0.004, begin, b - 0.004, 13.037, 34 + i, slope, i == 5);
    walkPanel(a + 0.004, 13.052, b - 0.004, 15.105, 15 + i, 0, i == 0 || i == 7);
  }
  for (let j = 0; j < 4; j++) {
    let y = 15.119 + j * 1.34;
    walkPanel(126.335, y, 128.707, y + 1.327, j + 13, 0, j == 2);
  }
  let wall = new housesWall(new V(106.87, 15.09, 0), X.clone());
  let r = new Random(594);
  for (let j = 0; j < 2; j++) {
    let a = 9.856;
    while (a < 15.936) {
      let b = Math.min(15.956, a + r.sample(0.457, 0.91));
      let z = 0.149 + j * 0.246;
      let stone = tile('grit', 2.2, housesTone(0xc6b7a7, r.sample(0.84, 1.022)));
      let start = scene.v.length;
      wall.slab(a + 0.002, b - 0.006, 0.034, r.sample(0.071, 0.083), z, z + 0.239, stone);
      for (let k = start; k < scene.v.length; k++) {
        let damp = clamp((0.389 - scene.v[k].p.z) * 1.53, 0, 0.397);
        scene.v[k].rgb = housesTone(stone.col | 0, 1 - damp) >>> 0;
      }
      a = b;
    }
  }
  for (let x of [10.946, 14.472]) {
    wall.slab(x - 0.327, x + 0.327, 0.053, 0.106, 0.204, 0.524, new M(0x73695b));
    wall.flat(x - 0.291, x + 0.291, 0.114, 0.232, 0.488, new M(0x292727));
    for (let k = -5; k <= 5; k++) {
      wall.slab(x + k * 0.052 - 0.007, x + k * 0.052 + 0.007, 0.107, 0.127, 0.229, 0.492, new M(0x504d43));
    }
    for (let z of [0.232, 0.448]) {
      wall.slab(x - 0.309, x + 0.309, 0.113, 0.135, z, z + 0.019, new M(0x50473b));
    }
  }
  wall.slab(9.866, 15.964, 0.055, 0.117, 0.606, 0.669, tile('bed', 3, 0xcfbdac));
  for (let x of [4.53, 8.33]) {
    letterbox(wall, x + 0.727, 0.467, 0x405043);
    lantern(wall, x - 0.709, 2.522, 0x504438, true, x < 6);
    threshold(wall, x, 0.474, 0.53, Math.trunc(x * 11));
  }
  let entrance = new housesWall(new V(125.426, 19.296, 0), Y.clone());
  threshold(entrance, 0, 0.243, 1.117, 594);
  entrance.slab(-0.631, 0.576, 0.023, 0.921, 3.08, 3.213, new M(0x384538));
  entrance.slab(-0.642, 0.591, -0.072, 0.925, 3.196, 3.811, new M(0x375044));
  entrance.slab(-0.666, 0.625, 0.885, 0.964, 3.78, 3.951, new M(0xc5ad86));
  entrance.slab(-0.653, 0.613, 0.919, 0.988, 3.096, 3.187, new M(0xc8b99d));
  entrance.flat(-0.564, 0.492, 0.929, 3.273, 3.722, new M(0x24352f));
  for (let x of [-0.44, -0.149, 0.14, 0.401]) {
    entrance.slab(x - 0.01, x + 0.01, 0.926, 0.947, 3.264, 3.748, new M(0x80674a));
  }
  lantern(entrance, 0.553, 2.189, 0x513f2e, true, true);
}

// Gas regulators and conduit are placed against the accessible side wall.
// Each riser terminates at a wall flange or in the ground.
export function meter(w, x, height, seed) {
  let patina = seed % 3 ? 0x77756b : 0x88857b;
  let coat = new M(patina, 0.176);
  let z = height;
  w.slab(x - 0.167, x + 0.163, 0.021, 0.257, z - 0.133, z + 0.114, duplicate(coat));
  w.slab(x - 0.184, x + 0.181, 0.017, 0.269, z + 0.066, z + 0.098, new M(0x5a584e, 0.166));
  w.slab(x - 0.11, x + 0.114, 0.234, 0.288, z - 0.108, z + 0.043, new M(housesTone(patina, 0.803), 0.194));
  w.flat(x - 0.085, x + 0.081, 0.291, z - 0.039, z + 0.018, new M(0x272621));
  for (let j = 0; j < 5; j++) {
    w.slab(x - 0.073 + j * 0.031, x - 0.066 + j * 0.031, 0.288, 0.292, z - 0.021, z + 0.007, new M(0xbbb7a8));
  }
  for (let sign of [-1, 1]) {
    let u = x + sign * 0.111,
      side = x + sign * 0.281;
    let p = w.at(u, 0.153, z + 0.126),
      q = w.at(u, 0.153, z + 0.256),
      b = w.at(side, 0.153, z + 0.256);
    rod(p.sub(Z.scale(0.061)), q.clone(), 0.02, duplicate(coat), 6);
    rod(q.clone(), b.clone(), 0.021, duplicate(coat), 6);
    w.wallEdge(u, 0.153, z + 0.114, z + 0.167, 0.033, new M(0x514f47), 6);
    if (sign < 0) {
      w.wallEdge(side, 0.153, 0.118, z + 0.267, 0.024, new M(patina), 7);
      w.wallEdge(side, 0.153, z - 0.181, z - 0.069, 0.047, new M(0x52534d), 7);
      w.slab(side - 0.018, side + 0.018, 0.088, 0.236, z - 0.172, z - 0.14, new M(0x884e33));
    } else {
      rod(b.clone(), w.at(side, -0.166, z + 0.256), 0.021, duplicate(coat), 7);
      rod(w.at(side, -0.021, z + 0.256), w.at(side, 0.028, z + 0.256), 0.071, duplicate(coat), 8);
    }
  }
  rod(w.at(x - 0.286, 0.127, z + 0.045), w.at(x - 0.286, 0.227, z + 0.045), 0.093, new M(0x64675f, 0.216), 9, 0.079);
  rod(w.at(x - 0.286, 0.222, z + 0.045), w.at(x - 0.286, 0.236, z + 0.045), 0.054, duplicate(coat), 8);
}

export function serviceDrop(w, x, z, seed) {
  let paint = seed % 3 == 0 ? 0x655b4e : 0x8b8981;
  let h = 1.556;
  w.slab(x - 0.147, x + 0.147, -0.065, 0.104, h - 0.175, h + 0.19, new M(paint, 0.183));
  w.wallEdge(x, 0.061, h + 0.185, z, 0.019, new M(paint), 6);
  w.wallEdge(x, 0.061, 0.109, h - 0.141, 0.017, new M(0x74766c), 6);
  for (let d = h + 0.578; d < z; d += 1.36) {
    w.slab(x - 0.053, x + 0.053, -0.036, 0.089, d, d + 0.021, new M(0x595b53));
  }
  rod(w.at(x, 0.058, h), w.at(x, 0.135, h), 0.127, new M(0x68675e, 0.317), 10);
  rod(w.at(x, 0.131, h), w.at(x, 0.192, h), 0.11, new M(0x93938b, 0.34), 11, 0.097);
  rod(w.at(x, 0.188, h), w.at(x, 0.203, h), 0.091, new M(0x5a635e, 0.402), 11, 0.077);
  w.slab(x - 0.044, x + 0.044, 0.195, 0.207, h - 0.017, h + 0.02, new M(0x2c3030));
  rod(w.at(x, 0.063, z), w.at(x, 0.171, z + 0.018), 0.039, new M(0x494b44), 6);
  let length = 1.891;
  let last = w.at(x, 0.171, z + 0.018);
  for (let j = 1; j <= 11; j++) {
    let t = j / 11;
    let p = w.at(x + length * t, 0.169 - 0.157 * t, z + 0.017 - 0.239 * Math.sin(PI * t));
    rod(last.clone(), p.clone(), 0.011, new M(0x383835), 4);
    last = p;
  }
  w.slab(x + length - 0.063, x + length + 0.063, -0.029, 0.088, z - 0.057, z + 0.067, new M(0x47473e));
}

export function servicesOnWalls() {
  group('Willcocks / service risers');
  meter(new housesWall(new V(94.83, 14.94, 0), Y.clone()), 3.267, 0.749, 47);
  serviceDrop(new housesWall(new V(94.83, 14.94, 0), Y.clone()), 3.948, 6.986, 47);
  meter(new housesWall(new V(67.44, 22.77, 0), Y.scale(-1)), 0.22, 0.828, 82);
  serviceDrop(new housesWall(new V(67.44, 25.66, 0), Y.scale(-1)), 2.39, 6.593, 82);
  meter(new housesWall(new V(68.67, -19.23, 0), Y.scale(-1)), 3.194, 0.743, 85);
  serviceDrop(new housesWall(new V(68.67, -19.23, 0), Y.scale(-1)), 2.45, 7.076, 85);
  meter(new housesWall(new V(9.34, -19.52, 0), Y.scale(-1)), 3.041, 0.742, 101);
  meter(new housesWall(new V(111.815, -16.155, 0), X.scale(-1)), 1.113, 0.827, 592);
  serviceDrop(new housesWall(new V(111.815, -16.155, 0), X.scale(-1)), 0.397, 5.88, 592);
}
