import { rod, tile, face, B, white, cream, PI, pole, steel } from '../core/geometry.js';
import { Z, Y, X } from '../../../simulation/campus/coordinates.js';
import { M, group, block, scene } from '../../../engine/geometry/context.js';
import { Dice, Wall, place, hedge, slabs } from './design.js';
import { soffit } from './college.js';
import { V } from '../../../engine/geometry/math.js';
import { glazing, upperPane } from './interiors.js';
import { interior } from './atrium.js';
import { sidneyNorth } from './portico.js';

export const sidneyZinc = 0x999994;

export const rust = 0x77332e;

export const mortar = 0x674f48;

export const sidneyBuff = 0xada190;

export const sidneyCourt = -0.662;
const cafeWalk = { left: 388.086, right: 394.28, south: 16.213 };
const westBedEdge = 363.981;

export function sidneyRailing(a, b, high, edge = true) {
  let f = b.sub(a);
  let n = Math.max(1, Math.trunc(f.len() / 1.655));
  for (let i = 0; i < n; i++) {
    let p = a.add(f.scale(i / n)),
      q = a.add(f.scale((i + 1) / n));
    for (let v of [p.clone(), q.clone()]) {
      rod(v.clone(), v.add(Z.scale(high)), 0.026, new M(0x757575, 0.52), 7);
      rod(v.clone(), v.add(Z.scale(0.071)), 0.042, new M(0x817c78, 0.344), 7);
    }
    let k = Math.max(1, Math.trunc(q.sub(p).len() / 0.105));
    if (edge) {
      for (let j = 1; j < k; ++j) {
        let u = p.add(q.sub(p).scale(j / k));
        rod(u.add(Z.scale(0.092)), u.add(Z.scale(high)), 0.009, new M(0x989894, 0.45), 5);
      }
    }
  }
  for (let h of [0.078, high]) {
    rod(a.add(Z.scale(h)), b.add(Z.scale(h)), h > 0.5 ? 0.029 : 0.016, new M(sidneyZinc, 0.624), 9);
  }
}

export function glassbrick(f, a, b, h, t, d) {
  let rng = new Dice(((a + 180) * 1231) >>> 0);
  let m = Math.max(1, Math.trunc(Math.round((b - a) / 0.177))),
    n = Math.max(1, Math.trunc(Math.round((t - h) / 0.18)));
  f.part(a, b, d + 0.016, d + 0.121, h, t, new M(0xada89b, 0.163));
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      let x = a + ((b - a) * i) / m,
        y = x + (b - a) / m,
        z = h + ((t - h) * j) / n,
        w = z + (t - h) / n;
      let g = rng.pick([0x4a534e, 0x48544d, 0x3d4949, 0x4f5853, 0x63706b]);
      f.part(x + 0.006, y - 0.006, d - 0.023, d + 0.021, z + 0.006, w - 0.006, new M(g, 0.582));
      f.panel(x + 0.013, y - 0.012, d - 0.024, z + 0.019, w - 0.019, new M(0x5d6d62, 0.817));
      f.panel(x + 0.017, y - 0.014, d - 0.026, w - 0.034, w - 0.023, new M(0x9fa59d, 0.54));
    }
  }
  for (let x of [a, b]) {
    f.part(x - 0.046, x + 0.049, d - 0.098, d + 0.141, h - 0.09, t + 0.09, new M(rust, 0.316));
  }
  f.part(a, b, d - 0.07, d + 0.132, (h + t) * 0.5 - 0.038, (h + t) * 0.5 + 0.043, new M(rust, 0.283));
}

export function cafeEnd(w, left) {
  let f = new Wall(0, 1);
  let h = sidneyCourt;
  let stop = w - 2.268;
  f.part(0, w, 0.391, 4.713, 3.437, 6.721, tile('wine', 2.389, 0x877674));
  f.bond(0, stop, 3.43, 6.688, 0, mortar, 0.196, 0.075);
  f.part(0, w, -0.066, 5.667, 6.68, 6.816, new M(0xc7beb0, 0.351));
  f.bond(0, 1.534, h, 3.433, 0, mortar, 0.207, 0.074);
  f.bond(3.149, 3.604, h, 3.433, 0, mortar, 0.207, 0.074);
  f.bond(5.38, stop, h, 3.433, 0, mortar, 0.207, 0.074);
  f.bond(1.531, 3.149, 2.322, 3.438, 0, mortar, 0.207, 0.074);
  f.doors(2.346, 0.149, h + 0.008, 0.77, 2.546, 0x9c9b91);
  f.glass(1.544, 3.13, 0.15, h + 2.627, 2.316, 2, 0.044, sidneyZinc);
  f.glass(3.601, 5.38, 0.137, h, 3.438, 2, 0.051, 0xa29f9a);
  f.part(3.614, 5.358, 0.064, 0.172, 1.951, 2.014, new M(sidneyZinc, 0.41));
  f.part(0, stop, 0.199, 6.57, h - 0.109, h + 0.014, tile('sidewalk', 2, 0x989895));
  f.part(0, stop, 5.642, 6.57, h, 4.061, new M(0x715f51));
  f.part(1.954, 2.683, -0.153, 0.024, 2.432, 2.661, new M(0x524c45));
  f.part(2.036, 2.593, -0.166, -0.149, 2.466, 2.582, new M(0xfff4cb, 3.416));
  for (let x of [2.887, 4.199]) {
    f.part(x - 0.097, x + 0.103, 0.073, 0.104, 0.717, 1.122, new M(0xd2d4cc));
    f.panel(x - 0.077, x + 0.074, 0.07, 0.812, 1.047, new M(0x708995));
  }
  f.part(1.211, 4.21, -0.105, 0.045, 4.709, 6.085, new M(0x292a2a));
  f.part(1.276, 4.143, -0.133, -0.104, 4.776, 6.019, new M(0xe5e0d5));
  f.text('SID’S CAFÉ', 2.72, -0.14, 5.343, 1.771, 0.278, 0.008, new M(0x383334));
  for (let j = 0; j < 5; j++) {
    let x = 1.732 + j * 0.473,
      h = 5.762 + 0.068 * Math.cos(j * 1.41);
    f.line(x, -0.151, h, x + 0.069, -0.151, h + 0.076, 0.021, new M(0x202225), 5);
  }
  glassbrick(f, stop, w, h, 6.674, 0.006);
  for (let x of [2.193, 4.832]) {
    soffit(f.p(x, 1.982, 3.239), 1.357, 0.184, 0xffd894, 2.32);
  }
  if (left) {
    glassbrick(f, 0, 1.042, 2.884, 6.67, -0.062);
  }
}

export function cafe() {
  group("Willcocks Common / Sid's Cafe and garden level");
  let front = 14.885;
  place(new V(363.89, 28.021, 0), Y.scale(-1), () => {
    cafeEnd(10.04, true);
  });
  place(new V(410.948, 18.075, 0), Y.clone(), () => {
    cafeEnd(9.92, false);
  });
  let rng = new Dice(361435);
  for (let [a, b, y] of [
    [363.91, 371.49, 17.94],
    [371.49, 379.206, 16.457],
    [379.206, 388.096, front],
    [394.278, 410.921, 16.437],
  ]) {
    let f = new Wall(y, 1);
    f.part(a, b, 0.237, 10.647, -0.779, 6.593, new M(0x644b46));
    f.part(a - 0.016, b + 0.02, -0.071, 10.576, 6.628, 6.771, new M(0xa39e91, 0.376));
    f.bond(a, b, -0.698, 6.63, 0, rng.pick([0x66433e, 0x614443, 0x624643]), 0.212, 0.076);
    f.part(a, b, 0.016, 0.323, 0.535, 6.654, new M(0x61514d));
    if (a < 379.2) {
      let d = a < 371 ? 1.489 : 1.581;
      f.part(b, b + d, -d, 1.196, -0.669, 6.722, new M(0x694b41));
      glassbrick(new Wall(y - d, 1), b, b + 1.06, -0.666, 6.711, -0.055);
      place(f.p(b, 0, 0), Y.scale(-1), () => {
        glassbrick(new Wall(0, 1), 0, d, -0.623, 6.705, -0.046);
      });
    }
    let u = b - (b > 410 ? 4.612 : 1.837);
    f.part(u - 0.226, u + 0.226, -0.224, 0.051, 3.281, 3.501, new M(0x202025));
    f.part(u - 0.177, u + 0.177, -0.233, -0.184, 3.304, 3.447, new M(0xffe6ba, 2.667));
    if (a > 393) {
      f.part(b - 1.148, b + 0.024, -0.023, 1.661, -0.655, 6.71, tile('grit', 2.513, 0x614644));
      glassbrick(f, b - 1.618, b - 0.31, -0.633, 6.627, -0.062);
    }
    if (a < 379.1) {
      for (let u of [a + 2.004, a + 2.151]) {
        f.line(u, -0.062, -0.687, u, -0.068, 4.974, 0.029, new M(0x393a36, 0.24), 7);
        f.line(u, -0.065, 4.947, u, 0.049, 5.027, 0.029, new M(0x4f4d46, 0.28), 7);
      }
    }
  }
  let f = new Wall(19.666, 1);
  const { left: a, right: b } = cafeWalk;
  f.part(a, b, 4.209, 7.771, -0.682, 6.628, new M(0x637068));
  f.part(a, b, -0.077, 4.237, 6.53, 6.682, new M(0xc7c9c6, 0.454));
  f.glass(a, b, 0, 2.384, 6.571, 7, 0.069, 0xb9c4c0, true);
  f.glass(a, b, 0.013, sidneyCourt, 2.393, 7, 0.064, 0x9faba8);
  f.doors(391.216, -0.132, sidneyCourt, 1.018, 2.535, 0xa5aeab);
  for (let x of [a, b]) {
    f.part(x - 0.057, x + 0.054, -4.85, 5.456, -0.684, 6.675, tile('grit', 2.623, 0x6b534f));
  }
  let p = f.p(a, -2.776, 2.07),
    u = X.scale((b - a) / 7),
    s = new V(0, 2.765, 1.409);
  for (let i = 0; i < 7; i++) {
    let l = p.add(u.scale(i));
    face(l.clone(), u.clone(), s.clone(), glazing());
    rod(l.clone(), l.add(s), 0.043, new M(sidneyZinc, 0.49), 6);
  }
  rod(p.clone(), p.add(u.scale(7)), 0.061, new M(sidneyZinc, 0.48));
  B(a, cafeWalk.south, -0.784, b, 25.144, sidneyCourt, tile('sidewalk', 2.874, 0xbab3a3));
  for (let i = 0; i < 6; i++) {
    let z = sidneyCourt + i * 0.472;
    B(388.112, 21.281, z, 394.276, 23.25, z + 0.068, new M(0x8e8073));
  }
  for (let x of [380.13, 400.8, 403.243]) {
    B(x, 17.343, 6.689, x + 0.734, 18.846, 7.146, new M(0x6d726b, 0.271));
    for (let j = 0; j < 9; j++) {
      B(x + 0.012 + j * 0.081, 17.303, 6.72, x + 0.041 + j * 0.081, 17.356, 7.119, new M(0x3b4140, 0.227));
    }
  }
  // The glass doors at 19.666 are recessed behind the canopy. Keep
  // the two masonry returns separate so the whole recess is usable.
  block(363.814, 17.934, 388.182, 27.979);
  block(371.44, 16.359, 388.182, 18.055);
  block(379.135, 14.812, 388.182, 16.55);
  block(394.211, 16.359, 410.971, 27.979);
  block(388.182, 19.533, 394.211, 27.979);
}

// Original upper lecture rooms with exposed fins outside the brick screen.
// The tall glazed openings occur only at the structural bay joints.
export function lecture(w, n, banner) {
  let f = new Wall(0, 1);
  let step = w / n;
  let rng = new Dice((417 + w * 328) >>> 0);
  for (let j = 0; j < n; j++) {
    let a = j * step,
      b = a + step;
    f.part(a, b, 0.102, 7.822, 6.299, 6.704, tile('grit', 2.19, 0xada299));
    f.part(a, b, -0.083, 7.822, 10.111, 10.566, new M(0xb3aea3, 0.221));
    f.part(a, b, -0.161, 7.842, 10.559, 10.674, new M(0xa6a599, 0.414));
    f.part(a, b, -0.062, 0.961, 5.79, 6.531, tile('grit', 2.16, 0xb6aca3));
    f.part(a + 0.862, b - 0.076, -0.019, 0.491, 6.566, 10.161, tile('grit', 2.16, rng.tint(0xcbbca8, 0.068)));
    f.part(a, a + 0.298, -0.412, 0.764, 1.617, 10.866, tile('grit', 2.371, 0xada493));
    f.part(a + 0.262, a + 0.851, 0.278, 0.53, 6.494, 10.177, new M(0x4f514e));
    f.glass(a + 0.27, a + 0.858, 0.155, 6.531, 10.153, 1, 0.044, 0x8e8c84, true);
    if (j % 2 == 0) {
      f.part(a + 0.346, b - 0.047, 1.541, 1.771, 2.121, 4.065, tile('grit', 2.768, 0x65625e));
      f.glass(a + 0.379, b - 0.091, 1.401, 3.628, 5.71, 4, 0.067, 0xb6b6b3);
      f.part(a + 0.198, b - 0.146, 1.013, 4.328, 2.023, 2.169, tile('bed', 2.122, 0x9c9185));
      f.part(a + 0.267, b - 0.082, 3.097, 3.231, 3.804, 5.671, new M(0x65625c));
    } else {
      f.glass(a + 0.312, b - 0.009, 1.285, 2.021, 5.781, 5, 0.071, 0x868882);
      f.part(a + 0.25, b + 0.114, 4.681, 4.787, 2.143, 5.952, new M(0x6a645d));
    }
    soffit(f.p((a + b) * 0.5, 1.897, 5.644), 1.86, 0.18, 0xfff4de, 2.91);
    f.part(a, b, 0.139, 7.822, 5.723, 5.976, new M(0xa7a295));
    if (!banner || j > 2) {
      continue;
    }
    let c = (a + b) * 0.5 + 0.291;
    f.part(a + 0.833, b - 0.054, -0.178, -0.106, 6.755, 10.21, new M(0x1f2336));
    if (j < 2) {
      f.text(
        j ? 'Arts & Science' : 'Welcome',
        c,
        -0.192,
        9.556,
        step * (j ? 0.639 : 0.471),
        0.403,
        0.01,
        new M(0xe5ebf4),
      );
    } else {
      f.text('University of', c, -0.196, 9.639, step * 0.501, 0.283, 0.012, new M(white));
      f.text('TORONTO', c, -0.192, 9.133, step * 0.548, 0.338, 0.012, new M(cream));
    }
    for (let k = 0; k < 24; k++) {
      let x = a + 1.18 + ((k % 8) * (step - 1.571)) / 7,
        z = 7.304 + Math.trunc(k / 8) * 0.473 + 0.159 * Math.cos(10 * x);
      let hue = rng.pick([0x1c7da5, 0x422c66, 0x383671, 0x175774, 0x693757, 0x314271]);
      let r = rng.sample(0.113, 0.268);
      for (let side = 0; side < 6; side++) {
        let t = (PI * side) / 3;
        f.line(
          x + r * Math.cos(t),
          -0.194,
          z + r * Math.sin(t),
          x + r * Math.cos(t + PI / 3),
          -0.194,
          z + r * Math.sin(t + PI / 3),
          0.022,
          new M(hue, 0.114),
          3,
        );
      }
      f.line(x, -0.199, z, x, -0.204, z, 0.052, new M(hue), 6);
    }
  }
  f.part(-0.051, w + 0.135, 0.536, 10.263, 10.366, 10.487, new M(0x66605b));
  f.part(w - 0.14, w + 0.129, -0.259, 0.619, 1.827, 10.752, tile('grit', 2.172, 0xafa596));
}

export function sidneyTerrace(a, b, lowerWest = a) {
  B(a, 21.004, 0.848, b, 32.292, 2.035, tile('grit', 1.966, 0xada394));
  B(a - 0.05, 20.956, 1.953, b + 0.06, 32.302, 2.061, new M(0xbdb6ad, 0.177));
  B(lowerWest, 26.472, -0.736, b, 29.794, 0.177, new M(0x776b5f));
  let f = new Wall(25.36, 1);
  f.glass(a, b, 0.033, -0.068, 0.839, Math.trunc((b - a) / 1.411), 0.062, 0x4b4a49, true);
  for (let x = a + 0.317; x < b; x += 5.872) {
    B(x, 21.814, -0.715, x + 0.416, 23.372, 0.946, tile('grit', 1.738, 0x9d938a));
    B(x, 22.009, 2.051, x + 0.342, 22.322, 6.177, tile('grit', 1.985, 0xb2a697));
  }
  let l = a < 390 ? 342.943 : 415.073,
    r = a < 390 ? 346.03 : 421.602;
  sidneyRailing(new V(a + 0.046, 21.161, 2.072), new V(l, 21.161, 2.072), 1.053, true);
  sidneyRailing(new V(r, 21.161, 2.072), new V(b - 0.062, 21.161, 2.072), 1.053, true);
  block(a + 0.04, 21.134, l, 21.183);
  block(r, 21.134, b - 0.04, 21.183);
  sidneyRailing(new V(a + 0.123, 21.21, 2.061), new V(a + 0.123, 26.89, 2.061), 1.057, true);
  sidneyRailing(new V(b - 0.089, 21.21, 2.061), new V(b - 0.089, 26.71, 2.061), 1.059, true);
}

export function sidneySteps(x0, x1, from, to, low, high, n) {
  for (let k = 0; k < n; k++) {
    let y = from + ((to - from) * k) / n,
      end = from + ((to - from) * (k + 1)) / n;
    let z = low + ((high - low) * (k + 1)) / n;
    B(x0, y, Math.min(low, high) - 0.061, x1, end + 0.015, z, tile('bed', 2.346, 0xbab1a5));
    B(x0 - 0.008, y - 0.017, z - 0.036, x1 + 0.008, y + 0.063, z + 0.004, new M(0xb7a894, -0.694));
    B(x0 + 0.022, y + 0.057, z + 0.004, x1 - 0.021, y + 0.071, z + 0.007, new M(0x83766d, 0.152));
  }
  for (let x of [x0 + 0.086, x1 - 0.089]) {
    sidneyRailing(new V(x, from, low + 0.144), new V(x, to, high + 0.036), 0.942, true);
  }
}

export function sidneyWest() {
  group('Sidney Smith / patio, concrete lecture wing and approach');
  place(new V(337.169, 27.259, 0), X.clone(), () => {
    lecture(26.791, 5, false);
  });
  place(new V(337.141, 72.981, 0), Y.scale(-1), () => {
    lecture(45.691, 8, false);
  });
  // The lower plinth meets the lawn at the concrete pier line. The
  // projecting deck and the recessed north approach have separate edges.
  const pierWest = 337.149, northApproach = 46.51;
  sidneyTerrace(337.211, 363.913, pierWest);
  for (let i = 0; i < 3; i++) {
    let x = 342.92 + i * 5.618;
    B(x, 22.6, 2.094, x + 2.274, 23.42, 2.884, new M(0x524e4c));
    B(x - 0.045, 22.578, 2.885, x + 2.325, 23.47, 2.923, new M(0xc2c0b7));
    pole(x + 1.19, 23.054, 2.876, 4.325, 0.039, new M(steel, 0.32), 8);
    rod(new V(x + 1.19, 23.054, 4.188), new V(x + 1.19, 23.054, 4.621), 1.339, new M(0x949ea2), 8, 0.132);
  }
  B(325.73, 11.019, -0.784, westBedEdge, 28.818, sidneyCourt, tile('bed', 3.112, 0x99978e));
  B(325.75, 10.345, -0.734, 363.97, 11.069, 0.144, tile('grit', 3.014, 0x948b78));
  sidneySteps(347.422, 350.76, 11.067, 12.561, 0.145, sidneyCourt, 5);
  block(337.112, 21.001, 337.248, 26.98);
  block(337.16, 21.005, 342.84, 21.16);
  for (let x of [347.508, 350.671]) {
    block(x - 0.047, 10.997, x + 0.047, 12.613);
  }
  let returnRail = (a, b) => {
    sidneyRailing(new V(a, 11.024, 0.144), new V(b, 11.024, 0.144), 0.958);
    block(a, 10.981, b, 11.069);
  };
  returnRail(342.412, 347.508);
  returnRail(350.671, 363.98);
  sidneySteps(342.87, 346.108, 15.387, 21.016, sidneyCourt, 2.065, 16);
  const lawn = new M(0x4a6533, -0.693);
  B(325.77, 25.512, -0.721, pierWest, northApproach, 0.111, lawn);
  B(325.77, northApproach, -0.721, 336.891, 73.127, 0.111, lawn);
  for (let j = 0; j < 8; j++) {
    B(pierWest, 31.121 + j * 5.112, -0.739, 359.759, 32.223 + j * 5.112, 10.056, tile('grit', 3.844, 0xa59d92));
  }
  B(339.921, 30.91, -0.768, 359.648, 73.201, 10.162, new M(0x9f9d94));
}

export function sidneyEast() {
  group('Sidney Smith / east stairs and Arts & Science');
  place(new V(410.821, 27.751, 0), X.clone(), () => {
    lecture(11.822, 2, false);
  });
  place(new V(422.651, 27.778, 0), Y.clone(), () => {
    lecture(45.764, 8, true);
  });
  sidneyTerrace(411.047, 422.479);
  B(411.16, 21.114, -0.687, 422.611, 44.662, 1.477, new M(0x8d877f));
  B(411.291, 30.997, 1.283, 420.617, 73.541, 10.473, new M(0x898073));
  B(422.626, 26.985, 0.197, 436.33, 68.26, 1.957, tile('grit', 2.311, 0xb9aea6));
  B(422.607, 26.942, 1.953, 436.33, 68.251, 2.059, new M(0xa6a099, -0.694));
  sidneySteps(414.992, 421.69, 15.605, 21.079, sidneyCourt, 2.063, 16);
  sidneySteps(425.011, 445.912, 10.979, 13.198, 0.141, 1.094, 6);
  B(423.031, 13.194, 0.139, 445.899, 20.921, 1.092, tile('bed', 3.1, 0xb4a699));
  B(423.046, 13.19, 1.057, 445.902, 20.921, 1.1, new M(0xa79e94, -0.694));
  sidneySteps(423.027, 439.42, 20.917, 23.276, 1.102, 2.062, 6);
  B(423.033, 23.265, 0.124, 443.38, 26.977, 2.051, tile('bed', 2.63, 0xb8afa7));
  B(423.051, 23.266, 2.052, 443.39, 26.982, 2.066, new M(0x9f978d, -0.694));
  B(439.407, 20.917, 0.145, 445.908, 23.276, 1.105, tile('grit', 2.18, 0xa79d93));
  sidneyRailing(new V(423.086, 13.255, 1.101), new V(423.086, 20.918, 1.101), 1.039, true);
  sidneyRailing(new V(423.066, 23.337, 2.058), new V(423.066, 26.822, 2.058), 1.043, true);
  sidneyRailing(new V(445.836, 13.241, 1.102), new V(445.836, 23.212, 1.102), 1.043, true);
  B(421.78, 11.065, -0.676, 425.015, 20.995, 0.974, tile('grit', 3.416, 0x958b7d));
  B(421.674, 11.041, 0.896, 425.067, 20.993, 1.087, tile('bed', 1.896, 0xb1a598));
  for (let i = 0; i < 4; i++) {
    let x = 423.186 + i * 3.076;
    pole(x, 25.642, 2.062, 5.753, 0.094, new M(0x727678, 0.531), 10);
    rod(new V(x, 25.616, 4.388), new V(x, 23.821, 5.616), 0.054, new M(sidneyZinc, 0.646), 8);
    B(x - 0.081, 22.972, 5.632, x + 0.081, 29.447, 5.793, new M(0x676e72, 0.486));
    if (i < 3) {
      for (let j = 0; j < 4; ++j) {
        let y = 23.045 + 1.58 * j;
        face(new V(x, y, 5.723), X.scale(3.077), Y.scale(1.581), glazing(upperPane));
        B(x, y, 5.676, x + 3.087, y + 0.045, 5.809, new M(0x858687, 0.494));
      }
    }
  }
  let vestibule = scene.v.length;
  let f = new Wall(29.281, 1);
  f.part(422.97, 439.237, 0.076, 3.409, 4.887, 5.867, new M(0x89898a, 0.295));
  f.glass(423.101, 427.949, 0, 2.051, 4.956, 4, 0.067, sidneyZinc);
  f.doors(431.201, 0.017, 2.074, 1.052, 2.641, sidneyZinc, 6);
  f.glass(434.456, 439.219, 0, 2.054, 4.967, 4, 0.071, sidneyZinc);
  f.text('SIDNEY SMITH HALL', 431.183, -0.003, 5.355, 6.257, 0.348, 0.029, new M(0x2c2b2a));
  interior(f);
  for (let i = vestibule; i < scene.v.length; ++i) {
    let item = scene.v[i];
    let x = item.p.x;
    let ratio = x < 427.949 ? 0.394 : x > 434.456 ? 0.307 : 1;
    let datum = x < 427.949 ? 427.949 : x > 434.456 ? 434.456 : x;
    item.p.x = datum - 3.056 + (x - datum) * ratio;
    if (ratio != 1) {
      item.n.x /= ratio;
      item.n = item.n.unit();
    }
  }
  for (let x of [342.958, 346.019, 415.078, 421.601]) {
    block(x - 0.039, x < 390 ? 15.362 : 15.581, x + 0.039, 21.184);
  }
  block(421.671, 10.943, 423.045, 21.073);
  block(422.951, 10.933, 425.021, 13.224);
  block(422.999, 13.22, 423.093, 29.457);
  block(445.767, 10.92, 445.91, 23.31);
  block(439.365, 20.865, 439.474, 29.372);
  block(439.39, 23.179, 445.849, 29.423);
  block(423.106, 29.221, 432.931, 48.36);
  for (let i = 0; i < 4; i++) {
    let x = 423.186 + i * 3.076;
    block(x - 0.102, 25.539, x + 0.102, 25.745);
  }
  B(439.399, 20.894, 0.129, 439.554, 23.346, 2.051, tile('grit', 1.79, 0x9a938b));
  B(439.421, 23.216, 0.011, 445.89, 23.398, 2.064, tile('bed', 1.628, 0xbeb4a7));
  sidneyRailing(new V(439.49, 23.281, 2.066), new V(445.87, 23.281, 2.066), 1.044, true);
  sidneyRailing(new V(439.471, 23.271, 2.068), new V(439.471, 29.31, 2.068), 1.042, true);
  B(439.272, 23.337, 0.08, 445.862, 27.031, 1.99, tile('grit', 2.08, 0x9a9287));
  B(439.272, 23.341, 1.979, 445.863, 27.013, 2.061, new M(0xa99a88, -0.694));
  hedge(new V(440.304, 24.092, 2.049), new V(445.181, 24.092, 2.052), 0.884, 1.246, 0x536937, 73);
  group('St George / apron beside the terraces');
  B(445.903, 10.975, -0.131, 452.519, 127.0, 0.122, new M(0x61574f));
  slabs(445.922, 452.512, 10.979, 20.594, 0.144, 1.611, 1.72, 0xcebfb3);
  slabs(445.922, 449.014, 20.594, 22.204, 0.144, 1.611, 1.72, 0xcebfb3);
  slabs(450.604, 452.512, 20.594, 22.204, 0.144, 1.611, 1.72, 0xcebfb3);
  B(449.021, 20.601, 0.124, 450.602, 22.199, 0.141, new M(0x4d4639));
  for (let i = 0; i < 20; i++) {
    let x = 449.018 + 0.08 * i;
    for (let j = 0; j < 20; j++) {
      let y = 20.612 + 0.08 * j;
      if (Math.hypot(x - 449.8, y - 21.4) < 0.427) {
        continue;
      }
      B(x, y, 0.131, x + 0.051, y + 0.052, 0.146, new M(0x44433d, 0.193));
    }
  }
  slabs(445.922, 452.512, 22.204, 72.03, 0.144, 1.61, 1.74, 0xc7bbad);
  slabs(445.922, 452.512, 72.03, 127, 0.144, 1.61, 1.74, 0xbfb2a4);
}

export function sidneyBuild() {
  B(325.83, 11.041, -0.814, 457.36, 126.02, -0.691, tile('grit', 3.4, 0x7b756d));
  // Share the exact boundary with the western bed and the lowered café entrance.
  const { left, right, south } = cafeWalk;
  const soil = new M(0x948e83, -0.694);
  B(westBedEdge, 11.06, -0.738, 425.018, south, sidneyCourt, soil);
  B(westBedEdge, south, -0.738, left, 22.417, sidneyCourt, soil);
  B(right, south, -0.738, 425.018, 22.417, sidneyCourt, soil);
  for (let i = 0; i < 10; i++) {
    hedge(
      new V(365.117 + i * 4.026, 11.706, -0.609),
      new V(368.618 + i * 4.026, 11.639, -0.617),
      1.106,
      1.403,
      0.5 < Math.sin(i * 6.1) ? 0x5a752c : 0x51732e,
      53,
    );
  }
  sidneyWest();
  cafe();
  sidneyEast();
  sidneyNorth();
}
