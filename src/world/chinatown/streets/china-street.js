import { M, block, group, scene } from '../../../engine/geometry/context.js';
import { pole, PI, quad, rod, B, steel, face, iron, ring, red } from '../core/geometry.js';
import { duplicate, V, clamp } from '../../../engine/geometry/math.js';
import { glazing, railPane } from '../buildings/interiors.js';
import { X, Z, Y } from '../../../simulation/chinatown/coordinates.js';
import { label } from '../buildings/letters.js';
import { Panel } from '../buildings/china-signs.js';
import { npcEnabled } from '../../../simulation/config.js';
import { concrete, section as _section, bone } from '../buildings/china-blocks.js';
import { car } from '../../../modeling/vehicles/chinatown/vehicle.js';
import { offcut } from '../buildings/debris.js';
import { ribbon } from '../core/runoff.js';

// Openwork scrolls from film 164 at 231 s. Sweep a rectangular section along
// paired volutes on a cylinder, leaving gaps clear through to the far side.
export function scrollPost() {
  let cx = 161.124,
    cy = 7.376,
    h = 8.174,
    low = 4.488,
    r = 0.265;
  let vermilion = new M(0xac142e, 0.32),
    dark = new M(0x702033, 0.26);
  pole(cx, cy, 0.012, low + 0.019, r, duplicate(vermilion), 24);
  pole(cx, cy, low - 0.012, h, 0.095, duplicate(dark), 12);
  pole(cx, cy, h - 0.024, h + 0.045, r + 0.008, duplicate(vermilion), 24);
  for (let z of [0.142, 1.257, 1.435]) {
    pole(cx, cy, z, z + 0.042, 0.273, new M(0xc6aca0, 0.44), 20);
  }
  pole(cx, cy, 0.018, 0.265, 0.344, new M(0x79252a), 16);
  let cols = 7,
    rows = 15;
  let step = (2 * PI * r) / cols,
    dz = (h - low) / rows;
  let point = (a, z, d) => {
    return new V(cx + Math.cos(a / r) * d, cy + Math.sin(a / r) * d, z);
  };
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      let cx0 = step * (i + 0.5 + j * 0.213),
        z0 = low + dz * (j + 0.5);
      for (let sign of [-1, 1]) {
        let at = (t, edge, d) => {
          let a = 5.51 * t + 0.38,
            rad = 0.088 - 0.072 * t + edge;
          let x = sign * (0.038 + rad * Math.cos(a)),
            y = sign * (0.043 + rad * Math.sin(a));
          return point(cx0 + x + y * 0.207, z0 + y, d);
        };
        for (let k = 0; k < 10; k++) {
          let f = k / 10,
            g = (k + 1) / 10;
          let a = at(f, -0.017, r),
            b = at(f, 0.017, r),
            c = at(g, 0.017, r),
            d = at(g, -0.017, r);
          quad(a.clone(), b.clone(), c.clone(), d.clone(), duplicate(vermilion));
          quad(b.clone(), at(f, 0.017, r - 0.022), at(g, 0.017, r - 0.022), c.clone(), duplicate(dark));
          quad(d.clone(), at(g, -0.017, r - 0.022), at(f, -0.017, r - 0.022), a.clone(), duplicate(dark));
        }
      }
      let mid = point(cx0, z0, r - 0.004);
      rod(mid.clone(), point(cx0 + 0.056, z0 + dz, r - 0.004), 0.016, duplicate(vermilion), 5);
    }
  }
  block(160.81, 7.04, 161.46, 7.723);
}

export function shelter() {
  let l = 167.04,
    r = 171.863;
  let brushed = new M(0x7b827d, 0.42),
    flash = new M(0x525d59, 0.33),
    glass = glazing(railPane);
  let edge = (t) => {
    return new V(0, 1.667 + 1.934 * t, 2.646 + 0.216 * Math.sin(t * PI));
  };
  for (let j = 0; j < 9; j++) {
    let a = edge(j / 9),
      b = edge((j + 1) / 9);
    quad(
      X.scale(l - 0.14).add(a),
      X.scale(r + 0.134).add(a),
      X.scale(r + 0.134).add(b),
      X.scale(l - 0.14).add(b),
      duplicate(glass),
    );
    for (let x of [l - 0.089, l + 1.56, r - 1.56, r + 0.089]) {
      rod(X.scale(x).add(a), X.scale(x).add(b), 0.038, new M(0x628882, 0.35), 6);
    }
  }
  for (let y of [1.685, 3.574]) {
    B(l - 0.166, y - 0.028, 2.601, r + 0.15, y + 0.028, 2.67, new M(0x708f88, 0.37));
    B(l - 0.168, y - 0.022, 2.665, r + 0.159, y + 0.021, 2.69, new M(0xa9c5b8));
  }
  for (let x of [l, l + 1.613, r - 1.607, r]) {
    B(x - 0.044, 3.29, 0.15, x + 0.042, 3.391, 2.747, duplicate(brushed));
    B(x - 0.096, 3.223, 0.144, x + 0.096, 3.441, 0.192, duplicate(flash));
    rod(new V(x, 3.329, 2.267), X.scale(x).add(edge(0.436)), 0.038, duplicate(brushed), 7);
    for (let z of [0.603, 2.16]) {
      for (let s of [-0.06, 0.06]) {
        rod(new V(x + s, 3.283, z), new V(x + s, 3.365, z), 0.031, new M(steel, 0.56), 8);
      }
    }
  }
  for (let z of [0.353, 2.518]) {
    B(l + 0.021, 3.3, z, r - 0.019, 3.363, z + 0.065, duplicate(brushed));
  }
  face(new V(l + 0.031, 3.348, 0.38), X.scale(r - l - 0.045), Z.scale(2.18), duplicate(glass));
  face(new V(r, 1.922, 0.33), Y.scale(1.413), Z.scale(2.18), duplicate(glass));
  for (let x of [l, r]) {
    B(x - 0.042, 1.911, 0.144, x + 0.042, 2.004, 2.752, duplicate(brushed));
    B(x - 0.095, 1.86, 0.144, x + 0.083, 2.053, 0.198, duplicate(flash));
    rod(new V(x, 1.948, 2.249), X.scale(x).add(edge(0.45)), 0.039, duplicate(brushed), 7);
    for (let z of [0.302, 2.496]) {
      B(x - 0.046, 1.951, z, x + 0.046, 3.349, z + 0.062, duplicate(brushed));
    }
  }
  for (let j = 0; j < 6; j++) {
    B(168.017, 2.687 + 0.082 * j, 0.536, 170.942, 2.747 + 0.082 * j, 0.583, duplicate(brushed));
  }
  for (let x of [168.199, 169.464, 170.761]) {
    B(x - 0.04, 2.86, 0.176, x + 0.046, 3.04, 0.536, duplicate(flash));
    B(x - 0.116, 2.802, 0.149, x + 0.124, 3.134, 0.18, duplicate(flash));
    for (let y of [2.781, 3.071]) {
      pole(x, y, 0.519, 0.816, 0.021, duplicate(brushed), 7);
    }
    rod(new V(x, 2.781, 0.817), new V(x, 3.071, 0.817), 0.021, duplicate(brushed), 7);
  }
  for (let j = 0; j < 17; j++) {
    B(167.333 + j * 0.256, 3.335, 1.274, 167.487 + j * 0.256, 3.35, 1.302, new M(0xc2d6d2));
  }
  B(167.066, 1.811, 2.421, 169.072, 1.938, 2.615, duplicate(flash));
  label('Dundas St W', new V(168.064, 1.802, 2.517), X.clone(), 1.49, 0.112, 0.012, new M(0xeceada));
  B(166.941, 1.933, 0.201, 167.141, 3.354, 2.445, duplicate(brushed));
  B(166.926, 1.997, 0.292, 166.945, 3.291, 2.386, new M(0x272f2e));
  let p = new Panel(new V(166.925, 2.644, 1.344), Y.scale(-1.224), Z.scale(2.019));
  p.slab(0.5, 0.5, 1, 1, new M(0xdcd9cb, 1.086), 0.007);
  p.print('so you can', 0.487, 0.644, 0.783, 0.061, new M(0x322d2c));
  p.slab(0.5, 0.742, 0.785, 0.008, new M(0x645958), 0.003, 0.009);
  p.slab(0.404, 0.553, 0.61, 0.008, new M(0x8c8479), 0.003, 0.009);
  p.slab(0.283, 0.262, 0.528, 0.067, new M(0xaa1636), 0.003, 0.009);
  p.slab(0.896, 0.262, 0.142, 0.067, new M(0xad1735), 0.003, 0.009);
  for (let i = 0; i < 4; i++) {
    p.slab(0.453, 0.5 - i * 0.024, 0.727 - 0.066 * (i % 3), 0.0047, new M(0x837973), 0.002, 0.009);
  }
  p.print('Dundas St W', 0.322, 0.799, 0.444, 0.033, new M(0x562a2d), 0.01, 0.003);
  if (npcEnabled) {
    for (let j = 0; j < 3; j++) {
      let x = 0.601 + j * 0.095,
        y = 0.252 + (j == 1 ? 0.055 : 0);
      p.disc(x, y + 0.116, 0.052, 0.033, new M(0x6d4a36), 0.019);
      p.slab(x, y + 0.054, 0.066, 0.095, new M(j == 0 ? 0x272733 : j == 1 ? 0xab5551 : 0x776454), 0.018, 0.01);
      for (let side of [-1, 1]) {
        p.line(x + side * 0.016, y + 0.011, x + side * 0.034, y - 0.077, 0.014, new M(0x34282a), 0.027);
      }
    }
  } else {
    p.slab(0.519, 0.293, 0.791, 0.129, new M(0xb1202b), 0.009, 0.013);
    p.slab(0.514, 0.329, 0.743, 0.064, new M(0x232c34), 0.004, 0.023);
    for (let j = 0; j < 7; j++) {
      let x = 0.208 + j * 0.102;
      p.slab(x, 0.328, 0.088, 0.046, new M(0x939b98, 0.31), 0.004, 0.028);
      if (j % 3 == 0) {
        p.disc(x, 0.208, 0.071, 0.045, new M(0x25282b), 0.026);
      }
    }
    p.line(0.317, 0.361, 0.419, 0.429, 0.009, new M(iron), 0.029);
    p.line(0.419, 0.429, 0.483, 0.361, 0.009, new M(iron), 0.029);
    p.slab(0.397, 0.428, 0.334, 0.006, new M(iron), 0.004, 0.029);
  }
  p.print('TTC', 0.77, 0.069, 0.19, 0.041, new M(0x9a2530));
  p.slab(0.22, 0.078, 0.293, 0.008, new M(0x8c8581), 0.004, 0.01);
  B(167.148, 1.968, 0.269, 167.162, 3.31, 2.357, new M(0xd4cebc));
  label('505', new V(167.165, 2.64, 1.777), Y.clone(), 0.906, 0.368, 0.009, new M(0x891c21));
  label('Dundas St W', new V(167.165, 2.64, 1.348), Y.clone(), 1.123, 0.142, 0.009, new M(0x352b2d));
  block(166.924, 1.927, 167.165, 3.422);
  block(167.132, 3.293, 171.961, 3.462);
  block(168.019, 2.678, 170.943, 3.171);
  block(171.812, 1.906, 171.908, 3.347);
}

export function utilityCorner() {
  let metal = new M(0x767b78, 0.29),
    cab = new M(0x928f82, 0.33);
  let a = 161.881,
    b = -15.661;
  B(a - 0.123, b - 0.158, 0.143, a + 1.291, b + 0.65, 0.272, concrete(0x7b736b));
  B(a, b, 0.272, a + 1.161, b + 0.479, 1.579, duplicate(cab));
  B(a - 0.04, b - 0.042, 1.578, a + 1.216, b + 0.512, 1.673, new M(0xa0a093, 0.36));
  for (let j = 0; j < 9; j++) {
    B(a - 0.016, b + 0.048, 0.589 + j * 0.047, a + 0.014, b + 0.417, 0.605 + j * 0.047, new M(0x625e56));
  }
  B(a - 0.009, b + 0.064, 1.177, a + 0.011, b + 0.394, 1.387, new M(0x5f5651));
  B(a - 0.014, b + 0.079, 1.197, a - 0.009, b + 0.381, 1.359, new M(0xc8b56e));
  for (let i = 0; i < 3; i++) {
    B(a - 0.019, b + 0.118, 1.218 + i * 0.053, a - 0.014, b + 0.322, 1.233 + i * 0.053, new M(0x68553f));
  }
  for (let i = 0; i < 2; i++) {
    let x = a + 0.046 + i * 0.572;
    B(x, b + 0.479, 0.335, x + 0.517, b + 0.508, 1.515, new M(0x595854));
    B(x + 0.014, b + 0.509, 0.344, x + 0.501, b + 0.513, 1.503, duplicate(cab));
    for (let j = 0; j < 7; j++) {
      B(x + 0.103, b + 0.514, 0.436 + j * 0.028, x + 0.389, b + 0.546, 0.448 + j * 0.028, metal);
    }
    B(x + 0.343, b + 0.515, 0.977, x + 0.391, b + 0.56, 1.147, new M(iron));
    B(x + 0.231, b + 0.515, 1.283, x + 0.36, b + 0.521, 1.356, new M(0xcbb351));
  }
  block(a - 0.124, b - 0.154, a + 1.278, b + 0.651);
  let px = 161.493,
    py = -14.628;
  pole(px, py, 0.151, 3.482, 0.038, metal, 8);
  pole(px, py, 0.14, 0.251, 0.109, new M(iron), 9);
  B(px - 0.054, py - 0.364, 2.634, px - 0.036, py + 0.366, 3.368, new M(0xb6b8ae));
  B(px - 0.062, py - 0.349, 2.656, px - 0.052, py + 0.349, 3.351, new M(0x282627));
  B(px - 0.065, py - 0.336, 2.664, px - 0.062, py + 0.336, 3.343, new M(0xddd7cc));
  rod(new V(px - 0.064, py, 3.006), new V(px - 0.082, py, 3.006), 0.316, new M(0xa31421, 0.11), 24);
  B(px - 0.086, py - 0.263, 2.958, px - 0.082, py + 0.263, 3.067, new M(0xede5cf));
  B(px - 0.051, py - 0.142, 1.856, px - 0.038, py + 0.146, 2.275, new M(0xd8d1bf));
  label('P', new V(px - 0.058, py, 2.156), Y.scale(-1), 0.079, 0.119, 0.006, new M(0x232126));
  ring(new V(px - 0.066, py, 2.155), Y.clone(), Z.clone(), 0.096, 0.012, new M(0x9e2020), 12);
  rod(new V(px - 0.068, py - 0.072, 2.226), new V(px - 0.068, py + 0.069, 2.085), 0.009, new M(red), 5);
  block(px - 0.119, py - 0.119, px + 0.119, py + 0.119);
}

export function grate(x, y, z) {
  B(x - 0.344, y - 0.344, z, x + 0.344, y + 0.344, z + 0.004, concrete(0x8b8174));
  pole(x, y, z + 0.003, z + 0.007, 0.309, new M(0x393531), 24);
  pole(x, y, z + 0.007, z + 0.009, 0.269, new M(0x19191a), 20);
  for (let i = -5; i <= 5; i++) {
    let b = i * 0.043,
      d = Math.sqrt(0.268 * 0.268 - b * b);
    rod(new V(x + b, y - d, z + 0.01), new V(x + b, y + d, z + 0.01), 0.012, new M(0x53483e), 5);
  }
  for (let f of [-0.164, 0.164]) {
    rod(new V(x - 0.212, y + f, z + 0.008), new V(x + 0.212, y + f, z + 0.008), 0.012, new M(iron), 5);
  }
}

export function southStreet() {
  group('Huron / south leg, curbs and parked vehicles');
  for (let s of [1, -1]) {
    let x = s > 0 ? 160.5 : 146;
    // Huron south of this station belongs to the swept Grange junction
    // (Toronto Edge of Road 33780/30881), including both pavement edges.
    const tie = -90;
    B(x, tie, -0.019, x + s * 4.931, -17.23, 0.129, concrete(0x676058));
    B(x, -17.239, 0.008, x + s * 0.223, -15.585, 0.143, concrete(0xb3ada2));
    for (let j = 0; j < 59; j++) {
      let y = -17.235 - j * 1.946;
      if (y <= tie) break;
      B(x, Math.max(tie, y - 1.932), 0.013, x + s * 0.227, y, 0.145, concrete(0xada499));
      for (let i = 0; i < 3; i++) {
        let l = 0.24 + 1.566 * i;
        B(x + s * l, Math.max(tie, y - 1.935), 0.138, x + s * (l + 1.554), y, 0.145, concrete((i * 3 + j) % 4 ? 0xbcb4a9 : 0xaaa297));
      }
      B(x - s * 0.006, Math.max(tie, y - 1.945), 0.001, x - s * 0.224, y, 0.004, new M(0x736e67, 0.0213));
    }
    for (let y of [-18.313, -35.178, -61.247]) {
      grate(x - s * 0.413, y, 0.003);
    }
    for (let j = 0; j < 11; j++) {
      let y = -19.44 - 6.74 * j;
      B(x - s * 0.23, y, 0.002, x - s * 2.26, y + 0.071, 0.005, new M(0xc4beb0));
      B(x - s * 2.19, y - 0.32, 0.002, x - s * 2.26, y + 0.379, 0.005, new M(0xbdb7ae));
    }
  }
  for (let j = 0; j < 12; j++) {
    let x = 146.44 + 1.178 * j;
    face(new V(x, -14.961, 0.007), X.scale(0.553), Y.scale(2.37), new M(0xd4cec2));
  }
  grate(155.341, -16.431, 0.005);
  for (let [y, c] of [
    [-26.28, 0xd9d8ce],
    [-39.69, 0x394652],
  ]) {
    _section(new V(158.94, y, 0), new V(158.94, y + 1, 0), (unused0) => {
      car(0, 0, c, y < -37);
      scene.obstacles.pop();
    });
    block(157.87, y - 2.394, 160.01, y + 2.394);
  }
  group('Huron / loading alley and utility box');
  utilityCorner();
  for (let y of [-38.222, -48.23, -67.17, -98.23]) {
    B(164.529, y, 0.05, 166.971, y + 1.349, 0.488, concrete(0x7f7263));
    B(164.493, y - 0.041, 0.484, 166.998, y + 1.403, 0.572, concrete(0xb7aa93));
    B(164.668, y + 0.16, 0.572, 166.816, y + 1.233, 0.587, new M(0x524230));
    for (let i = 0; i < 23; i++) {
      let f = i * 2.417,
        x = 164.818 + 0.084 * i,
        g = y + 0.693 + 0.406 * Math.sin(f);
      let a = new V(x, g, 0.587),
        top = a.add(new V(Math.cos(f) * 0.197, Math.sin(f) * 0.214, 0.29 + 0.14 * Math.cos(5 * f)));
      rod(a.clone(), top.clone(), 0.014, new M(0x535229), 5);
      for (let side of [-1, 1]) {
        let mid = top.add(a.sub(top).scale(0.31)),
          leaf = mid.add(new V(side * 0.18, 0.109 * Math.cos(f), 0.092));
        quad(mid.clone(), mid.add(Y.scale(0.074)), leaf.clone(), leaf.clone(), new M(i % 3 ? 0x576537 : 0x3c502c));
      }
    }
  }
  for (let j = 0; j < 58; j++) {
    let x = 160.823 + ((j * 97) % 299) * 0.01,
      y = -17.48 - ((j * 223) % 1777) * 0.01;
    offcut(new V(x, y, 0.147), (3171 + (Math.imul(j >>> 0, 36413) >>> 0)) >>> 0);
  }
}

export function plaza() {
  group('Huron / patterned north pavement and scroll post');
  scrollPost();
  let height = (y) => {
    return 0.008 + 0.113 * clamp((y - 4.23) / 1.77, 0, 1);
  };
  let p = (x, y, d = 0) => {
    return new V(x, y, height(y) + d);
  };
  for (let [a, b] of [
    [4.23, 6],
    [6, 9.054],
  ]) {
    quad(p(146.22, a, -0.006), p(160.5, a, -0.006), p(160.5, b, -0.006), p(146.22, b, -0.006), new M(0x4b4442));
  }
  let left = 157.44,
    right = 158.19,
    lo = 4.233,
    high = 5.186;
  for (let k = 0; k < 19; k++) {
    let x = 146.225 + k * 0.751,
      r = Math.min(160.496, x + 0.743);
    if (x < right && r > left) {
      continue;
    }
    quad(
      p(x, lo, 0.002),
      p(r, lo, 0.002),
      p(r, 4.539, 0.002),
      p(x, 4.539, 0.002),
      concrete(k % 3 ? 0xa29d92 : 0x938b80),
    );
  }
  for (let j = 0; j < 30; j++) {
    let y = 4.233 + j * 0.1606,
      t = y + 0.155;
    for (let i = -1; i < 39; i++) {
      let l = 146.224 + i * 0.374 + (j % 2 ? 0.187 : 0),
        r = Math.min(160.497, l + 0.367);
      l = Math.max(l, 146.226);
      if (j < 2) {
        continue;
      }
      if (y < high && l < right && r > left) {
        if (l < left) {
          r = left;
        } else {
          if (r > right) {
            l = right;
          } else {
            continue;
          }
        }
      }
      if (r - l < 0.04) {
        continue;
      }
      let tint = concrete([0x877d77, 0x8d837c, 0x796e66, 0x827872, 0x766c65, 0x897f77][(i * 3 + j * 11 + 84) % 6]);
      quad(p(l, y), p(r, y), p(r, t), p(l, t), tint);
      quad(p(l, y), p(l, y, -0.007), p(r, y, -0.007), p(r, y), new M(0x655c54));
    }
  }
  let zinc = new M(0x69665e, 0.52),
    lip = new M(0x979085, 0.49);
  let panel = (x0, x1, y0, y1, z, m) => {
    quad(p(x0, y0, z), p(x1, y0, z), p(x1, y1, z), p(x0, y1, z), m);
  };
  panel(left, right, lo, high, -0.004, new M(0x222426));
  for (let x of [left, right - 0.067]) {
    panel(x, x + 0.067, lo, high, 0.004, duplicate(lip));
  }
  for (let y of [lo, high - 0.077]) {
    panel(left + 0.067, right - 0.067, y, y + 0.077, 0.004, duplicate(zinc));
  }
  for (let j = 0; j < 14; j++) {
    let y = lo + 0.089 + j * 0.056;
    panel(left + 0.066, right - 0.066, y, y + 0.021, 0.001, duplicate(zinc));
    panel(left + 0.066, right - 0.066, y, y + 0.004, 0.002, duplicate(lip));
  }
  panel(left + 0.361, left + 0.387, lo + 0.079, high - 0.079, 0.0035, duplicate(zinc));
  for (let s of [-1, 1]) {
    let x = s > 0 ? right : left;
    ribbon(new V(x, 4.365, 0.022), new V(x + s * 2.2, 4.365, 0.022), 0.134, (837 + s) >>> 0, 0.017);
  }
  grate(155.946, 6.523, 0.122);
  let f = new Panel(new V(160.949, 3.139, 2.909), Y.scale(-0.361), Z.scale(0.481));
  f.slab(0.5, 0.5, 1, 1, new M(0xc34d7e));
  f.print('NOTICE', 0.5, 0.811, 0.856, 0.11, new M(0x451a2a));
  for (let z of [0.333, 0.421, 0.538, 0.626]) {
    f.slab(0.5, z, 0.786, 0.021, new M(0x672037));
  }
  for (let x of [0.218, 0.5, 0.778]) {
    f.disc(x, 0.164, 0.214, 0.153, new M(0x642432));
  }
  pole(160.851, 4.011, 0.14, 1.013, 0.024, new M(iron), 7);
  let mid = new V(160.851, 4.011, 1.034);
  let plaque = new Panel(mid.clone(), Y.scale(-0.366), new V(0.337, 0, 0.228));
  plaque.slab(0.5, 0.5, 1, 1, new M(0x463d32), 0.019, -0.019);
  plaque.print('Huron St', 0.5, 0.741, 0.791, 0.125, new M(bone));
  for (let i = 0; i < 6; i++) {
    plaque.slab(0.5, 0.548 - 0.065 * i, 0.848 - 0.118 * (i % 3), 0.014, new M(0xafa591));
  }
  block(160.773, 3.932, 160.924, 4.086);
  for (let y of [11.125, 13.82, 17.96, 22.68]) {
    block(158.296, y - 0.051, 160.082, y + 2.177);
  }
}
