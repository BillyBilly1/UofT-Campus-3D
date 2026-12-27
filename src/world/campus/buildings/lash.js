import { PI, quad, tile, B as _B, rod, pole, red, steel as _steel, black } from '../core/geometry.js';
import { M, group, block } from '../../../engine/geometry/context.js';
import { Dice, Wall, place, slabs } from './design.js';
import { soffit } from './college.js';
import { glazing, upperPane } from './interiors.js';
import { V, duplicate } from '../../../engine/geometry/math.js';
import { Y, X, Z } from '../../../simulation/campus/coordinates.js';
import { blendColour } from '../../../modeling/cast/campus/portrait.js';
import { sidneyZinc } from './sidney.js';

export const charcoal = 0x2a2527;

export const lashPale = 0xa1a1a1;

export const paint = 0x222636;

export const navy = 0x151c32;

export const lashWest = 403.85;

export const lashEast = 445.374;

export const wallY = -5.915;

export const lashDeck = 4.466;

export function membrane(f, a, b, z, h, d, tone, rng) {
  let crease = rng.sample(0.19, 0.462),
    fall = rng.sample(0.14, 0.64),
    noise = rng.sample(0, 10);
  let at = (u, t) => {
    let width = 0.141 * (1 - Math.sqrt(Math.abs(2 * u - 1))) * Math.sin(PI * t);
    let pin = Math.abs(u - crease - (t - 0.5) * 0.27);
    let w = Math.sin((u + t * 0.107 + noise) * 31) * 0.012 + Math.sin((u - 0.056 * t) * 73) * 0.0052;
    w += (0.049 - 0.026 * Math.cos(t * PI)) * Math.exp(-pin * 31);
    w += 0.053 * Math.exp(-Math.abs(t - fall + 0.193 * u) * 64);
    return f.p(
      a + u * (b - a),
      d - (w + width) * Math.min(1, Math.min(Math.min(u, 1 - u), Math.min(t, 1 - t)) / 0.146),
      z + (h - z) * t,
    );
  };
  for (let i = 0; i < 15; i++) {
    for (let j = 0; j < 13; j++) {
      let left = i / 15,
        right = (i + 1) / 15,
        low = j / 13,
        high = (j + 1) / 13;
      const a=at(left,low),b=at(right,low),c=at(right,high),q=at(left,high);
      if(f.s<0)quad(b,a,q,c,new M(tone,0.041));
      else quad(a,b,c,q,new M(tone,0.041));
    }
  }
  for (let x of [a, b]) {
    f.part(x - 0.017, x + 0.017, d - 0.024, d + 0.013, z, h, new M(0xa55a38, 0.118));
    for (let j = 0; j < 6; j++) {
      let u = z + (h - z) * (0.062 + 0.17 * j);
      f.line(x, d - 0.022, u, x, d - 0.033, u, 0.0083, new M(0x75685e), 6);
    }
  }
}

export function glass(f, left, right, n, open) {
  let rng = new Dice((3453 + (left + 63) * 111) >>> 0);
  let step = (right - left) / n;
  for (let i = 1; i < n; i += 3) {
    let x = left + i * step;
    f.col(x, 1.103, 0.131, lashDeck, 0.695, 0.741, tile('bed', 2.416, 0xc3bcaf), 4);
    f.col(x, 6.153, 0.126, lashDeck, 0.802, 0.843, tile('grit', 3.31, 0xa59f97), 3);
    f.part(x - 0.102, x + 0.135, 1.719, 1.927, 0.311, 1.364, new M(0x93835f));
  }
  f.part(left, right, 9.659, 10.832, 0.116, lashDeck, new M(0x544f45));
  f.part(left, right, 0.165, 10.689, lashDeck - 0.339, lashDeck, new M(0x91877c));
  f.part(left, right, 0.032, 0.176, lashDeck - 0.745, lashDeck - 0.091, new M(0x302b2b));
  f.part(left, right, 0.151, 0.211, lashDeck - 0.922, lashDeck - 0.752, new M(0x637241, 0.316));
  for (let i = 0; i < 3; i++) {
    let h = lashDeck + i * 4.466,
      top = h + 4.466;
    f.part(left, right, 0.038, 11.401, h - 0.227, h + 0.128, tile('grit', 2.461, 0x918e85));
    f.part(left, right, 0.198, 7.964, h + 0.129, h + 0.207, new M(0xbfb4a2));
    f.part(left, right, 0.547, 7.181, top - 0.614, top - 0.449, new M(0x8e8e86, 0.214));
    f.part(left, right, 8.951, 9.616, h + 0.079, top - 0.111, new M(0x6c6c65));
    for (let k = 0; k < n; k++) {
      let x = left + k * step,
        b = x + step;
      let redScreen = open && x > 420.7 && x < 431.281;
      let c = rng.pick([0x262325, 0x252326, 0x2f292c, 0x2b2729]);
      if (k % 3 == 0) {
        f.part(x - 0.069, b - step + 0.094, 0.883, 1.092, h, top, new M(0x6f716e, 0.217));
        f.part(
          x - 0.096,
          x + 0.215,
          1.749,
          7.48,
          h + 0.112,
          top - 0.178,
          new M(rng.pick([0x908e82, 0x938b7d, 0x817d71])),
        );
        f.part(x + 0.318, b + 1.701, 3.019, 4.006, h + 0.256, h + 1.098, new M(0xbcb7ac));
        f.part(x + 0.206, b + 1.826, 2.931, 4.038, h + 1.1, h + 1.162, new M(0x716e67, 0.241));
        for (let t of [0.61, 1.399, 2.33]) {
          f.part(
            x + t,
            x + t + 0.214,
            3.094,
            3.499,
            h + 1.179,
            h + rng.sample(1.242, 1.99),
            new M(rng.pick([0xb3b3a8, 0x6b7576, 0x777367, 0x565457])),
          );
        }
        if (rng.sample() < 0.66) {
          soffit(f.p(x + 0.233, 2.541, top - 0.702), 1.774, 0.133, 0xfff0dc, 2.167);
        }
      }
      if (redScreen) {
        f.part(x, b, 0.041, 0.129, h, top, new M(0x463e3b));
        membrane(
          f,
          x + 0.009,
          b - 0.002,
          h + 0.121,
          top - 0.126,
          -0.042,
          rng.pick([0xee4d32, 0xda4133, 0xe85535, 0xff633a, 0xed5831]),
          rng,
        );
        if ((k + 2 * i) % 4 == 1) {
          f.part(x + 0.016, b - 0.019, -0.142, -0.071, h + 1.681, top - 0.403, tile('bed', 1.428, 0xc49972));
          for (let m of [x + 0.067, b - 0.068]) {
            f.part(m - 0.021, m + 0.021, -0.177, -0.116, h + 1.574, top - 0.346, new M(0xae7848));
          }
        }
        continue;
      }
      let w = k % 3 == 1 ? 0.281 : 0.034,
        d1 = rng.sample(0.007, 0.022),
        d2 = rng.sample(0.008, 0.022);
      f.part(x - 0.032, x + w, -0.105, 0.121, h + 0.086, top - 0.094, new M(c, 0.319));
      let l = x + w,
        r = b - 0.028;
      quad(
        f.p(l, d1, h + 0.112),
        f.p(r, d2, h + 0.112),
        f.p(r, d2, top - 0.086),
        f.p(l, d1, top - 0.086),
        glazing(upperPane),
      );
      if (w > 0.16) {
        f.part(x - 0.029, x + 0.012, -0.169, -0.102, h + 0.081, top - 0.106, new M(0x514847, 0.478));
        for (let j = 1; j < 5; j++) {
          f.part(
            x + 0.029,
            x + w - 0.033,
            -0.112,
            -0.105,
            h + j * 0.821,
            h + j * 0.821 + 0.006,
            new M(0x171717, 0.207),
          );
        }
      }
      if (k == n - 1) {
        f.part(r, b, -0.108, 0.093, h + 0.082, top - 0.074, new M(0x2a2728));
      }
    }
    f.part(left - 0.039, right + 0.027, -0.207, 0.389, h - 0.116, h + 0.123, new M(0x2c2929, 0.341));
    f.part(left - 0.051, right + 0.046, -0.232, 0.347, h + 0.121, h + 0.153, new M(0x474347, 0.389));
  }
  let top = lashDeck + 3 * 4.466;
  f.part(left, right, -0.15, 11.334, top - 0.119, top + 0.257, new M(0x393838, 0.307));
  for (let i = 0; i < n; i += 2) {
    let x = left + i * step;
    f.line(x, 0.266, top, x, 0.266, top + 1.391, 0.019, new M(0x4d4d4b, 0.252), 6);
  }
  for (let h of [0.741, 1.293]) {
    f.line(left, 0.27, top + h, right, 0.27, top + h, 0.017, new M(0x52504c, 0.251), 6);
  }
}

export function extension() {
  group('Lash Miller / new laboratories and unfinished curtain wall');
  glass(new Wall(wallY, -1), lashWest, lashEast, 24, true);
  place(new V(lashEast, -35.92, 0), Y.clone(), () => {
    glass(new Wall(0, 1), 0, 30.014, 18, false);
  });
  place(new V(lashWest, wallY, 0), Y.scale(-1), () => {
    glass(new Wall(0, 1), 0, 19.131, 12, false);
  });
  _B(407.281, -35.948, 0.171, 441.473, -11.376, 18.117, new M(0x554f4a));
  _B(414.021, -31.376, 18.119, 436.941, -10.673, 20.64, new M(0x484847));
  for (let j = 0; j < 41; j++) {
    let z = 18.189 + j * 0.06;
    _B(414.272, -10.673, z, 436.91, -10.575, z + 0.034, new M(0x6b6964, 0.274));
  }
  for (let x of [412.648, 422.362, 428.219, 433.445]) {
    _B(x, -23.011, 20.294, x + 2.731, -18.314, 21.353, new M(0x777875, 0.376));
    for (let j = 0; j < 15; j++) {
      let a = x + 0.277 + j * 0.143;
      _B(a, -18.318, 20.916, a + 0.081, -18.281, 21.176, new M(0x353333));
    }
  }
  for (let x of [423.812, 428.222]) {
    for (let j = 0; j < 37; j++) {
      let z = 0.151 + 0.642 * j;
      for (let s of [0, 0.413]) {
        _B(x + s, -5.48, z, x + s + 0.049, -5.037, z + 0.649, new M(0x3c3a35, 0.362));
        _B(x - 0.031, -5.444, z + s, x + 0.53, -5.388, z + s + 0.048, new M(0x635c55, 0.32));
      }
      rod(new V(x, -5.036, z), new V(x + 0.462, -5.036, z + 0.642), 0.023, new M(0x47423f, 0.313), 5);
      if (j % 5 == 0) {
        _B(x - 0.063, -5.95, z, x + 0.537, -5.201, z + 0.073, new M(0x5e5a53, 0.286));
      }
    }
  }
  for (let z of [4.121, 8.451, 13.144]) {
    _B(423.531, -5.418, z, 428.711, -4.642, z + 0.14, new M(0x6b5a4d, 0.364));
    for (let x = 423.762; x < 428.53; x += 1.064) {
      pole(x, -4.712, z + 0.076, z + 1.179, 0.029, new M(0x80352a, 0.306), 7);
    }
    for (let dz of [0.612, 1.155]) {
      rod(new V(423.69, -4.711, z + dz), new V(428.635, -4.711, z + dz), 0.023, new M(0xb02b27), 6);
    }
  }
  block(lashWest, -36.6, lashEast + 0.32, wallY + 0.152);
  for (let x of [423.812, 428.222]) {
    block(x, -5.48, x + 0.463, -5.037);
  }
}

export function oldWing() {
  group('Lash Miller / original laboratory wing');
  let stone = tile('grit', 2.453, 0xbaa78c);
  let f = new Wall(-25.279, -1);
  let rng = new Dice(98451);
  let w = 67.654 / 29;
  _B(336.301,-41.925,.141,404.011,-30.792,27.793,stone);
  _B(336.301,-43.322,27.443,404.036,-41.884,27.793,stone);
  _B(403.917,-43.49,.141,404.039,-41.852,27.694,stone);
  for (let j = 0; j < 5; j++) {
    let z = 4.154 + j * 3.753;
    f.part(336.241, 404.039, -0.063, 7.271, z - 0.234, z + 0.12, new M(0xb99f83));
    f.part(336.244, 404.027, -0.126, 0.342, z - 0.023, z + 0.149, new M(0xd7c49d, 0.132));
    for (let i = 0; i < 29; i++) {
      let l = 336.274 + i * w,
        r = l + w,
        bar = i % 3 == 1 ? 0.873 : 0.611;
      f.part(l, l + bar, -0.061, 0.709, z + 0.124, z + 3.511, tile('grit', 1.973, rng.tint(0xccaf88, 0.096)));
      for (let a = l + 0.23; a < l + bar - 0.115; a += 0.141) {
        f.part(a, a + 0.046, -0.082, 0.102, z + 0.174, z + 3.438, new M(0xb89376));
      }
      f.part(l + bar, r, 0.228, 0.344, z + 0.088, z + 1.364, new M(rng.tint(0x3f6658, 0.053), 0.28));
      f.part(l + bar, r, 0.211, 0.332, z + 1.277, z + 1.381, new M(0xa6a294, 0.376));
      f.glass(l + bar, r, 0.308, z + 1.382, z + 3.531, 1, 0.047, 0x9d9b94, true);
      f.panel(l + bar, r, 2.751, z + 0.971, z + 3.619, new M(0x393a38));
      if (rng.sample() > 0.32) {
        f.panel(
          l + bar,
          r,
          0.422,
          z + rng.sample(1.421, 3.126),
          z + 3.523,
          new M(rng.pick([0x736e68, 0xaba391, 0x948873])),
        );
      }
    }
  }
  // Six storeys including the street level. The dark slots below
  // the mechanical roof are vents, not a sixth row of office windows.
  f.part(336.264,404.133,0.012,5.534,22.732,26.662,tile('buff',2.459,0xa37553));
  for(let j=0;j<29;j++){
    const a=336.274+w*j;
    f.part(a+0.121,a+0.302,-0.035,0.062,22.728,26.649,stone);
    f.part(a+0.511,a+2.142,-0.061,0.052,24.892,25.602,new M(0x373334,0.31));
    for(let i=0;i<5;i++)f.part(a+0.486,a+2.163,-0.084,0.026,24.943+i*0.13,24.987+i*0.13,new M(0x786d5f,0.37));
  }
  f.part(336.264, 404.114, -0.154, 14.916, 26.562, 27.259, tile('grit', 2.39, 0xb9a485));
  f.part(336.169, 404.076, -0.244, 9.185, 27.25, 27.503, new M(0xb4b1a9, 0.29));
  f.part(336.239, 404.042, 0.262, 6.873, 0.161, 4.113, new M(0x8c8879));
  for (let i = 0; i < 18; i++) {
    let l = 336.288 + i * 3.735;
    f.part(l, l + 0.241, -0.073, 0.369, 0.148, 4.139, new M(0xb89b81));
    f.part(l + 0.241, l + 3.733, 0.086, 0.257, 0.484, 3.744, new M(0x49534c));
    f.glass(l + 0.274, l + 3.713, 0, 0.844, 3.703, 3, 0.054, 0x71695e, true);
  }
  for (let z of [1.33, 14.133, 26.166]) {
    f.part(336.09, 338.44, -0.011, 0.126, z, z + 0.129, new M(0xc8ae8e));
  }
  _B(332.44, -31.71, 3.91, 335.12, -25.291, 4.142, new M(0xd0c2ac, 0.0214));
  _B(332.59, -31.613, 3.865, 334.78, -31.282, 3.97, new M(0x8a867c, 0.274));
  _B(332.77, -28.911, 3.798, 334.72, -28.714, 3.937, new M(0xeee3ce, 1.68));
  _B(334.796, -30.835, 0.151, 335.081, -28.083, 3.067, new M(0x353431, 0.24));
  for (let k = 0; k < 2; k++) {
    let y = -30.743 + k * 1.319;
    _B(334.741, y, 0.356, 334.863, y + 1.224, 2.417, new M(0x334845, 0.356));
    _B(334.747, y, 2.482, 334.844, y + 1.224, 2.986, new M(0x526460, 0.39));
    let h = y + (k == 0 ? 1.032 : 0.161);
    _B(334.635, h, 0.986, 334.741, h + 0.047, 1.392, new M(0xc3b396, 0.291));
  }
  for (let k = 0; k < 3; k++) {
    _B(332.61 + k * 0.796, -25.373, 0.159, 332.688 + k * 0.796, -25.284, 4.023, new M(0x575248));
  }
  _B(332.738,-43.913,.152,333.068,-41.881,27.653,stone);
  _B(332.746,-43.92,27.472,336.539,-41.876,27.682,stone);
  _B(332.731, -41.914, 0.162, 336.498, -31.566, 27.651, tile('buff', 2.251, 0xc4af87));
  _B(335.01, -31.702, 0.134, 336.817, -25.302, 4.119, new M(0x796956, 0.0214));
  _B(332.57, -31.702, 0.134, 335.07, -31.304, 4.157, new M(0xbaa88d, 0.0214));
  _B(332.57, -31.702, 4.103, 336.817, -25.302, 27.481, tile('grit', 3.173, 0xbba985));
  _B(333.723, -25.226, 0.162, 335.288, -25.056, 27.252, new M(0x253f35));
  f.glass(333.731, 335.284, -0.262, 0.169, 27.286, 3, 0.066, 0x514c44, true);
  for (let h = 4.177; h < 27.334; h += 3.774) {
    f.part(333.734, 335.329, -0.337, -0.26, h, h + 0.077, new M(0x8b7561));
  }
  place(new V(332.54, -25.449, 0), Y.scale(-1), () => {
    let t = new Wall(0, 1);
    for (let j = 0; j < 5; j++) {
      let z = 4.173 + 3.75 * j;
      t.part(0, 17.98, -0.044, 0.574, z - 0.082, z + 1.056, new M(0xb6926b));
      t.part(0, 17.98, -0.061, 0.428, z + 3.479, z + 3.748, new M(0xb89d77));
      for (let i = 0; i < 7; i++) {
        let a = 1.134 + 2.347 * i;
        t.part(a, a + 0.62, -0.134, 0.297, z + 1.018, z + 3.51, new M(0xb2916d));
        t.part(a + 0.647, a + 2.332, -0.143, 0.061, z + 1.138, z + 3.425, new M(0x395049));
        t.glass(a + 0.648, a + 2.336, -0.187, z + 1.148, z + 3.434, 1, 0.076, 0x83867c, true);
      }
    }
  });
  _B(335.884, -42.442, 27.483, 430.527, -31.496, 30.993, new M(0x6f706f, 0.202));
  for (let i = 0; i < 33; i++) {
    _B(336.147 + i * 2.897, -31.567, 27.683, 336.451 + i * 2.897, -31.403, 31.183, new M(0x96908a));
  }
  for (let x of [341.24, 383.907]) {
    _B(x, -38.814, 30.981, x + 5.153, -36.712, 31.98, new M(0x918b83));
    pole(x + 0.371, -37.231, 31.91, 33.171, 0.192, new M(0x878582, 0.418), 10);
  }
  let roadbed = tile('road', 4.94, 0x8a8172);
  _B(324.871, -136.42, -0.638, 456.395, -100.257, 0.128, duplicate(roadbed));
  _B(324.871, -60.835, -0.638, 456.395, -11.591, 0.128, duplicate(roadbed));
  _B(324.871, -100.257, -0.638, 400.895, -60.835, 0.128, duplicate(roadbed));
  _B(401.578, -100.257, -0.638, 404.371, -60.835, 0.128, duplicate(roadbed));
  _B(405.792, -100.257, -0.638, 456.395, -60.835, 0.128, duplicate(roadbed));
  _B(325.288, -25.371, -0.374, 454.552, -11.097, 0.132, new M(0x615749, -0.694));
  _B(331.133, -27.928, 0.022, 449.774, -23.844, 0.155, tile('sidewalk', 1.823, 0x989390));
}

export function hazard(f, x, z, d, w = 0.53) {
  f.part(x - w * 0.524, x + w * 0.524, d - 0.016, d + 0.014, z - 0.372, z + 0.372, new M(0xe4ddd3));
  f.part(x - w * 0.495, x + w * 0.495, d - 0.022, d - 0.015, z + 0.096, z + 0.368, new M(0xac2425));
  f.text('DANGER', x, d - 0.024, z + 0.237, w * 0.864, 0.125, 0.002, new M(0xf6eee5));
  f.text('DUE TO', x, d - 0.023, z + 0.028, w * 0.587, 0.073, 0.002, new M(red));
  f.text('CONSTRUCTION', x, d - 0.023, z - 0.112, w * 0.84, 0.058, 0.002, new M(0x322c2d));
  f.text('KEEP OUT', x, d - 0.023, z - 0.252, w * 0.716, 0.074, 0.002, new M(0x261e1d));
  for (let t of [-0.461, 0.461]) {
    for (let h of [-0.344, 0.341]) {
      f.line(x + w * t, d - 0.026, z + h, x + w * t, d - 0.036, z + h, 0.008, new M(0x999994, 0.28), 6);
    }
  }
}

export function fence(f, l, r, h, gate = false) {
  let rng = new Dice(((l + 0x311) * 942) >>> 0);
  let n = Math.trunc(Math.ceil((r - l) / 1.253));
  let w = (r - l) / n;
  for (let k = 0; k < n; k++) {
    let a = l + k * w,
      b = a + w;
    let z = h + rng.sample(-0.013, 0.017);
    let hue = rng.tint(navy, 0.021);
    let d = rng.sample(-0.017, 0.017);
    f.part(a + 0.002, b - 0.002, d, d + 0.042, 0.126, z, new M(hue, 0.032));
    f.part(a, a + 0.023, 0.013, 0.141, 0.135, z - 0.018, new M(0x262a35));
    let foot = blendColour(hue, 0x8c7356, rng.sample(0.08, 0.166));
    for (let j = 0; j < 10; j++) {
      let q = a + w * j * 0.1;
      let t = rng.sample(0.141, 0.238);
      quad(
        f.p(q, d - 0.003, 0.138),
        f.p(q + w * 0.1, d - 0.003, 0.138),
        f.p(q + w * 0.1, d - 0.003, t),
        f.p(q, d - 0.003, t + 0.024),
        new M(foot),
      );
    }
    if (k % 2 == 0) {
      f.line(a, 0.107, 0.139, a, 0.107, z + 0.201, 0.027, new M(0x797976, 0.527), 7);
    }
    for (let u of [a + 0.034, b - 0.033]) {
      for (let j = 0; j < 5; j++) {
        let t = 0.276 + (z - 0.387) * (j * 0.25);
        f.line(u, d - 0.007, t, u, d - 0.0111, t, 0.0045, new M(sidneyZinc, 0.26), 5);
      }
    }
  }
  f.line(l, 0.093, h + 0.087, r, 0.093, h + 0.087, 0.029, new M(0x737673, 0.542), 7);
  f.part(l, r, 0.015, 0.093, h - 0.041, h + 0.015, new M(0x353639));
  for (let j = 0; j < n; j += 9) {
    let x = l + (j + 0.417) * w;
    if (x < l + 0.66) {
      x += 0.427;
    }
    if (x > r - 0.74) {
      continue;
    }
    if (j % 18 == 0) {
      hazard(f, x, 1.908, -0.056, 0.554);
    } else {
      f.part(x - 0.199, x + 0.201, -0.053, -0.034, 1.638, 2.191, new M(0xe9e7d8));
      f.text('NOTICE', x, -0.06, 2.048, 0.334, 0.063, 0.004, new M(0x16405a));
      for (let i = 0; i < 11; i++) {
        let b = 1.724 + i * 0.019;
        f.panel(x - 0.151, x + rng.sample(-0.014, 0.157), -0.062, b, b + 0.006, new M(0x222731));
      }
    }
  }
  if (!gate) {
    block(l, f.y - 0.084, r, f.y + 0.084);
  }
}

export function gate(f, a, b, h, name) {
  let rng = new Dice(((a + 62) * 73) >>> 0);
  let w = (b - a) / 2;
  for (let x of [a, b]) {
    f.line(x, 0, 0.133, x, 0, h + 0.184, 0.058, new M(0x383434));
    f.line(x, -0.008, h + 0.18, x, -0.008, h + 0.229, 0.067, new M(0x837b72));
  }
  for (let j = 0; j < 2; j++) {
    let l = a + j * w,
      r = l + w;
    f.frame(l + 0.023, r - 0.023, -0.06, 0.067, 0.153, h, 0.043, new M(0x3b3c3f, 0.368));
    for (let z of [0.311, 0.952, 1.485, 2.04]) {
      f.line(l, 0, z, r, 0, z, 0.016, new M(sidneyZinc, 0.386), 6);
    }
    f.line(l, 0, h, r, 0, 0.256, 0.019, new M(_steel), 6);
    f.part(l + 0.061, r - 0.061, 0.023, 0.05, 0.337, h - 0.162, new M(0x1e2028));
    for (let u = l + 0.09; u < r; u += 0.138) {
      f.line(u, 0.008, 0.169, u, 0.008, h, 0.004, new M(0x373736), 4);
    }
    for (let i = 0; i < 16; i++) {
      let x = rng.sample(l + 0.15, r - 0.14),
        z = rng.sample(0.44, h - 0.31);
      let q = f.p(x, 0.017, z);
      let p = rng.sample(0.012, 0.063);
      quad(
        q.clone(),
        q.add(X.scale(p)).add(Z.scale(p)),
        q.add(X.scale(p * 0.756)).sub(Z.scale(p * 0.711)),
        q.clone(),
        new M(0x838481),
      );
    }
  }
  f.part(a - 0.344, a + 1.777, -0.187, 0.067, h - 0.23, h + 1.182, new M(0x191f29));
  f.text(name, a + 0.714, -0.193, h + 0.777, 1.639, 0.391, 0.01, new M(0xf2f3ec));
  f.text('CONSTRUCTION ENTRANCE', a + 0.714, -0.194, h + 0.277, 1.712, 0.103, 0.008, new M(0xc7c8c5));
  hazard(f, b - 0.613, 1.893, -0.106, 0.557);
}

export function scaffold() {
  group('Willcocks Common / galvanised scaffold and covered gallery');
  let post = new M(0x878581, 0.481),
    steel = new M(0x979390, 0.537),
    sleeve = new M(0x595952, 0.423);
  for (let y of [-4.076, -1.766]) {
    for (let j = 0; j < 3; ++j) {
      let left = 415.037 + j * 8.786,
        right = left + 8.786;
      for (let h of [3.343, 4.074]) {
        rod(new V(left, y, h), new V(right, y, h), 0.033, duplicate(steel), 7);
      }
      for (let k = 0; k < 18; k++) {
        let x = left + k * 0.4881;
        rod(new V(x, y, k % 2 ? 3.364 : 4.074), new V(x + 0.488, y, k % 2 ? 4.074 : 3.364), 0.021, duplicate(post), 7);
      }
      for (let dz of [0.831, 1.613, 2.378]) {
        if (j != 1) {
          rod(new V(left, y, dz), new V(right, y, dz), 0.025, duplicate(post), 7);
        }
      }
    }
    for (let i = 0; i <= 12; i++) {
      if (y > -2 && i > 4 && i < 8) {
        continue;
      }
      let x = 415.037 + 2.1965 * i;
      _B(x - 0.172, y - 0.103, 0.136, x + 0.174, y + 0.122, 0.191, new M(0x836749));
      _B(x - 0.082, y - 0.084, 0.192, x + 0.085, y + 0.084, 0.218, new M(0x6c665f, 0.342));
      pole(x, y, 0.212, 4.187, 0.029, duplicate(post), 8);
      for (let z of [0.34, 0.81, 1.59, 2.357, 3.317, 4.036]) {
        pole(x, y, z - 0.038, z + 0.046, 0.046, duplicate(sleeve), 7);
        _B(x - 0.054, y - 0.044, z - 0.024, x + 0.061, y + 0.067, z + 0.025, duplicate(steel));
        _B(x + 0.012, y + 0.066, z - 0.011, x + 0.037, y + 0.086, z + 0.014, duplicate(sleeve));
      }
      if (i % 4 == 0 || i == 11) {
        if (i < 12) {
          rod(new V(x, y, 0.173), new V(x + 2.1965, y, 3.327), 0.022, duplicate(post), 7);
          rod(new V(x + 2.1965, y, 0.152), new V(x, y, 3.327), 0.021, duplicate(post), 6);
        }
      }
      block(x - 0.079, y - 0.066, x + 0.079, y + 0.066);
    }
  }
  let rng = new Dice(712778);
  for (let i = 0; i <= 24; i++) {
    let x = 415.037 + i * 1.09825;
    rod(new V(x, -4.296, 4.114), new V(x, -1.533, 4.114), 0.037, duplicate(steel), 7);
    if (i == 24) {
      break;
    }
    for (let k = 0; k < 4; k++) {
      let a = x + k * 0.27454;
      _B(a + 0.002, -4.159, 4.143, a + 0.271, -1.584, 4.196, new M(rng.tint(0x675337, 0.223)));
    }
  }
  _B(415.04, -4.144, 4.196, 441.418, -1.613, 4.228, new M(0x363536, 0.237));
  for (let y of [-4.18, -1.602]) {
    _B(415.022, y, 4.163, 441.471, y + 0.044, 4.271, new M(0x807d76, 0.326));
  }
  for (let x of [416.41, 426.33, 437.718]) {
    soffit(new V(x, -2.907, 4.031), 1.397, 0.186, 0xffe5b6, 2.265);
  }
}

export function works() {
  group('Willcocks Common / blue hoarding and construction gates');
  let b = new Wall(-9.624, -1);
  fence(b, 325.54, 333.63, 2.92);
  gate(b, 333.63, 339.91, 2.89, 'GATE B');
  fence(b, 339.91, 366.13, 2.87);
  _B(324.869, -11.684, 0.094, 368.496, -10.914, 0.137, tile('road', 3.332, 0x9a9186));
  _B(368.242, -11.576, 0.091, 455.803, -10.99, 0.129, new M(0x80756a));
  _B(324.957, -15.043, 0.089, 325.399, -10.951, 0.14, new M(0x594c3c));
  for (let x of [329.8, 342.812, 355.151]) {
    block(x, -15.534, x + 8.326, -11.923);
    _B(x, -15.534, 0.139, x + 8.326, -11.952, 3.551, new M(0x9f9684, 0.227));
    _B(x - 0.073, -15.623, 3.55, x + 8.441, -11.917, 3.726, new M(0x756d60, 0.276));
    for (let t of [1.19, 3.89, 6.71]) {
      _B(x + t - 0.528, -11.966, 1.934, x + t + 0.54, -11.835, 3.111, new M(0xbdbab5));
      _B(x + t - 0.479, -11.832, 2.012, x + t + 0.472, -11.823, 3.055, new M(0x3d4243, 0.31));
      _B(x + t, -11.828, 1.996, x + t + 0.045, -11.82, 3.113, new M(0xb7b4ac));
    }
    for (let i = 0; i < 41; i++) {
      let m = x + 0.13 + i * 0.201;
      _B(m, -11.958, 0.156, m + 0.044, -11.923, 3.551, new M(0x847d6e, 0.261));
    }
  }
  place(new V(366.139, -9.596, 0), Y.scale(0.99999), () => {
    gate(new Wall(0, 1), 0.048, 4.231, 2.801, 'GATE C');
  });
  block(365.947, -9.606, 366.252, -5.23);
  block(333.537, -9.724, 339.984, -9.354);
  let w = new Wall(-5.142, -1);
  fence(w, 366.132, 403.15, 2.861);
  let finish = new Wall(-4.618, -1);
  fence(finish, 403.136, 450.746, 2.915);
  _B(403.1, -5.18, 0.147, 403.175, -4.589, 2.903, new M(navy));
  place(new V(450.734, -4.636, 0), Y.scale(-1), () => {
    let f = new Wall(0, -1);
    fence(f, 0, 1.636, 2.91, true);
    gate(f, 1.636, 9.104, 2.869, 'GATE A');
    fence(f, 9.104, 32.41, 2.946, true);
    for (let x of [1.289, 9.427, 10.483, 11.662]) {
      f.part(x - 0.174, x + 0.17, -0.084, -0.033, 1.422, 2.033, new M(0xe3e1dc));
      f.text('NO ACCESS', x, -0.094, 1.87, 0.266, 0.053, 0.004, new M(red));
      f.text('AUTHORIZED', x, -0.099, 1.693, 0.293, 0.056, 0.004, new M(black));
      f.text('ONLY', x, -0.11, 1.567, 0.164, 0.047, 0.005, new M(0x333334));
    }
  });
  block(450.562, -37.045, 450.866, -4.52);
  // Close the construction site against the new wing, leaving the
  // recessed older vestibule and its approach outside the hoarding.
  fence(new Wall(-37.042,1),439.029,450.751,2.916,true);
  block(439.067,-37.148,450.747,-36.856);
  slabs(450.798, 454.819, -37.227, -10.995, 0.142, 1.931, 2.262, 0xcfc0b5);
  scaffold();
}

export function lashBuild() {
  oldWing();
  extension();
  works();
}
