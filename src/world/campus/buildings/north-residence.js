import { M, group } from '../../../engine/geometry/context.js';
import { duplicate, V } from '../../../engine/geometry/math.js';
import { glazing, upperPane } from './interiors.js';
import { Front } from './context-skin.js';
import { quad, rod, B } from '../core/geometry.js';
import { Z } from '../../../simulation/campus/coordinates.js';
import { Dice } from './design.js';

export const residenceLimestone = new M(0xbeb099, 0.0216);

export const residenceFrame = new M(0xdbd4bf, 0.0218);

export const residencePaint = new M(0x332f2a, 0.257);

export function residenceWindow(w, c, z, r, h, d, rng, bay = false) {
  let l = c - r,
    b = c + r;
  let timber = new M(rng.tint(0xc5c0ac, 0.072), 0.0218),
    seal = new M(0x48443d, 0.19);
  w.ledge(l - 0.103, b + 0.103, z - 0.106, z + 0.013, d - 0.098, d + 0.239, duplicate(residenceLimestone));
  w.ledge(l - 0.063, b + 0.063, z + h, z + h + 0.091, d - 0.031, d + 0.206, duplicate(residenceLimestone));
  for (let t of [l - 0.062, b]) {
    w.ledge(t, t + 0.067, z, z + h, d - 0.022, d + 0.169, duplicate(residenceLimestone));
  }
  w.panel(l, b, z, z + h, d + 0.013, new M(rng.pick([0x3c3a35, 0x47433a, 0x4e514e, 0x453f3a]), 0.202));
  let opening = rng.sample(-0.147, 0.93);
  if (opening > 0) {
    let blind = z + h * (1 - opening);
    w.panel(l, b, blind, z + h, d + 0.037, new M(rng.pick([0xada69a, 0xa89d8d, 0x807668, 0x6e6c67]), 0.0218));
    w.panel(l, b, blind, blind + 0.025, d + 0.042, duplicate(seal));
  }
  w.panel(l, b, z, z + h, d + 0.074, glazing(upperPane));
  for (let x of [l, b - 0.067]) {
    w.ledge(x, x + 0.067, z, z + h, d + 0.054, d + 0.127, duplicate(timber));
  }
  for (let k of [0, h * 0.465, h - 0.057]) {
    w.ledge(l, b, z + k, z + k + 0.057, d + 0.062, d + 0.157, duplicate(timber));
  }
  for (let k of [0.337, 0.663]) {
    let x = l + 2 * r * k;
    w.panel(x - 0.014, x + 0.014, z + (bay ? 0.021 : 0.471) * h, z + h, d + 0.121, duplicate(residenceFrame));
  }
  w.panel(l, b, z + h * 0.731, z + h * 0.731 + 0.028, d + 0.128, duplicate(residenceFrame));
  if (bay) {
    w.panel(l, b, z + h * 0.228, z + h * 0.228 + 0.031, d + 0.116, duplicate(residenceFrame));
  }
}

export function residenceOriel(wall, c, rng) {
  let point = (i, h) => {
    let t = (i - 2) * 0.288;
    return wall.at(c + 2.97 * Math.sin(t), h, 0.168 + 2.97 * (Math.cos(t) - Math.cos(0.576)));
  };
  for (let i = 0; i < 4; ++i) {
    let a = point(i, 0),
      b = point(i + 1, 0);
    let w = new Front(a.clone(), b.clone());
    w.panel(0, w.width, 0.704, 3.876, 0, new M(0x8f7f66, 0.0215));
    residenceWindow(w, w.width * 0.5, 1.559, w.width * 0.423, 1.962, 0.006, rng, true);
    w.ledge(0, w.width, 3.647, 3.781, -0.062, 0.178, duplicate(residenceLimestone));
    w.ledge(0, w.width, 3.765, 3.819, 0.012, 0.193, new M(0x71665a, 0.293));
    quad(point(i, 3.814), point(i + 1, 3.814), wall.at(c, 3.83, 0.081), wall.at(c, 3.83, 0.081), new M(0x6e6150));
  }
}

export function residenceGate(wall, c) {
  let brass = new M(0x9a7750, 0.528),
    oak = new M(0x393b31, 0.0218);
  wall.ledge(c - 0.796, c + 0.796, 1.286, 3.947, 0.012, 0.248, duplicate(residenceLimestone));
  wall.panel(c - 0.667, c + 0.667, 1.286, 3.803, 0.249, duplicate(oak));
  for (let k of [c - 0.711, c + 0.65]) {
    wall.ledge(k, k + 0.078, 1.294, 3.912, 0.18, 0.334, duplicate(residenceFrame));
  }
  for (let k of [1.37, 2.21, 3.445, 3.78]) {
    wall.ledge(c - 0.683, c + 0.668, k, k + 0.071, 0.225, 0.315, duplicate(k < 3 ? oak : residenceFrame));
  }
  for (let k of [c - 0.76, c + 0.694]) {
    wall.ledge(k, k + 0.054, 1.368, 3.901, 0.308, 0.357, duplicate(residenceLimestone));
  }
  wall.panel(c - 0.67, c + 0.65, 3.49, 3.799, 0.282, new M(0x454541, 0.257));
  wall.ledge(c - 0.806, c + 0.805, 3.393, 3.498, 0.248, 0.41, duplicate(residenceFrame));
  let toe = wall.at(c, 3.495, 0.331);
  for (let k = -3; k <= 3; ++k) {
    let t = k * 0.486;
    let bar = wall.at(c + 0.618 * Math.sin(t), 3.499 + 0.29 * Math.cos(t), 0.336);
    rod(toe.clone(), bar.clone(), 0.012, duplicate(residenceFrame), 4);
    if (k == -3) {
      continue;
    }
    let last = wall.at(c + 0.618 * Math.sin(t - 0.486), 3.499 + 0.29 * Math.cos(t - 0.486), 0.337);
    rod(last.clone(), bar.clone(), 0.016, duplicate(residenceFrame), 5);
  }
  wall.ledge(c - 0.333, c + 0.332, 3.12, 3.268, 0.263, 0.296, new M(0xbdb69d, 0.31));
  for (let k of [c - 0.602, c - 0.248, c + 0.105]) {
    wall.panel(k, k + 0.299, 1.563, 2.128, 0.263, new M(0x44453c, 0.0218));
    wall.panel(k, k + 0.296, 2.386, 3.351, 0.265, new M(0x45453e, 0.0218));
    for (let q of [k - 0.021, k + 0.296]) {
      wall.ledge(q, q + 0.026, 1.55, 3.37, 0.25, 0.294, duplicate(oak));
    }
    for (let h of [1.52, 2.134, 2.335, 3.35]) {
      wall.ledge(k, k + 0.307, h, h + 0.026, 0.25, 0.294, duplicate(oak));
    }
  }
  for (let k of [3.883, 4.021]) {
    wall.ledge(c - 1.005, c + 1.005, k, k + 0.127, 0.041, 0.483, duplicate(residenceLimestone));
  }
  rod(wall.at(c + 0.499, 2.164, 0.304), wall.at(c + 0.499, 2.554, 0.304), 0.028, duplicate(brass), 8);
  for (let j = 0; j < 5; j++) {
    let z = 1.37 - 0.15 * j,
      d = 0.571 + 0.295 * j;
    wall.panel(c - 0.935, c + 0.935, z - 0.069, z - 0.046, d + 0.002, new M(0x7b7260, 0.0216));
    wall.ledge(c - 1.003, c + 1.003, 0.588, z, 0.025, d, new M(0xad9e87, 0.0216));
    wall.ledge(c - 1.005, c + 1.005, z - 0.041, z, d - 0.113, d + 0.028, duplicate(residenceLimestone));
  }
  for (let s of [-1, 1]) {
    let a = c + s * 0.927;
    for (let j of [0, 4]) {
      let p = wall.at(a, 1.365 - 0.149 * j, 0.493 + 0.297 * j);
      rod(p.clone(), p.add(Z.scale(0.883)), 0.028, duplicate(residencePaint), 7);
    }
    rod(wall.at(a, 2.264, 0.431), wall.at(a, 1.562, 1.878), 0.029, duplicate(residencePaint), 7);
  }
}

export function residenceRailing(wall, l, r, base, depth) {
  if (r - l < 0.187) {
    return;
  }
  for (let z of [base + 0.159, base + 0.971]) {
    rod(wall.at(l, z, depth), wall.at(r, z, depth), 0.022, duplicate(residencePaint), 5);
  }
  let n = Math.max(1, Math.trunc(Math.ceil((r - l) / 0.127)));
  for (let j = 0; j <= n; ++j) {
    let t = l + ((r - l) * j) / n;
    let p = wall.at(t, base, depth);
    let main = j % 11 == 0 || j == n;
    rod(p.clone(), p.add(Z.scale(main ? 1.132 : 1.043)), main ? 0.022 : 0.011, duplicate(residencePaint), 4);
    if (main) {
      rod(p.add(Z.scale(1.112)), p.add(Z.scale(1.177)), 0.044, duplicate(residencePaint), 6, 0.009);
    }
  }
  wall.ledge(l, r, base - 0.047, base + 0.074, depth - 0.094, depth + 0.063, duplicate(residenceLimestone));
  wall.ledge(l, r, -0.159, 0.038, 0.062, depth + 0.069, new M(0x524835, 0.0216));
  wall.ledge(l, r, 0.037, base - 0.016, depth - 0.073, depth + 0.063, new M(0x877965, 0.0216));
  wall.ledge(l, r, 0.026, 0.053, depth - 0.241, depth - 0.12, duplicate(residencePaint));
  for (let k of [l, r]) {
    wall.ledge(k - 0.071, k + 0.072, 0.023, base + 0.039, 0.049, depth + 0.073, duplicate(residenceLimestone));
  }
  for (let j = 0; j < n; j++) {
    wall.panel(
      l + ((r - l) * j) / n,
      l + ((r - l) * (j + 0.58)) / n,
      0.044,
      0.063,
      depth - 0.23,
      duplicate(residencePaint),
    );
  }
}

export function residenceDormer(wall, c, d) {
  let slate = new M(0x605e55, 0.0216),
    cap = new M(0x756957, 0.356);
  wall.ledge(c - 0.724, c + 0.724, 8.492, 10.412, -1.223, 0.153, duplicate(slate));
  residenceWindow(wall, c, 8.661, 0.512, 1.493, 0.171, d);
  wall.ledge(c - 0.846, c + 0.846, 10.419, 10.572, -1.361, 0.306, duplicate(cap));
  wall.ledge(c - 0.813, c + 0.813, 10.361, 10.445, -1.287, 0.244, duplicate(residenceLimestone));
}

export function residenceWing(w, count, door, bow, d, west = false) {
  let width = w.width,
    pitch = width / count;
  let copper = new M(0x695d4b, 0.341),
    cornice = new M(0xb7aa94, 0.0216);
  w.panel(0, width, 0.073, 7.8, 0.162, new M(0xa08a68, 0.0215));
  w.ledge(0, width, 0.529, 0.777, 0.017, 0.216, duplicate(residenceLimestone));
  for (let i = 0; i < count; i++) {
    let l = pitch * i,
      c = l + 0.5 * pitch;
    w.panel(l, l + pitch, 0.799, 7.786, 0.164, new M(d.tint(0xa58d69, 0.049), 0.0215));
    if (i == door) {
      residenceGate(w, c);
    } else {
      if (i == bow) {
        residenceOriel(w, c, d);
      } else {
        residenceWindow(w, c, 1.611, 0.626, 1.973, 0.177, d);
        let low = west ? 0.216 : 0.788;
        w.ledge(c - 0.542, c + 0.542, low - 0.061, 1.216, 0.173, 0.229, duplicate(residenceLimestone));
        w.panel(c - 0.469, c + 0.469, low, 1.12, 0.232, new M(0x3b3936, 0.247));
        w.ledge(c - 0.542, c + 0.542, low - 0.1, low, 0.144, 0.397, duplicate(residenceLimestone));
        w.ledge(c - 0.542, c + 0.542, 1.19, 1.27, 0.157, 0.381, duplicate(residenceLimestone));
        for (let j = -3; j <= 3; j++) {
          w.ledge(c + j * 0.127 - 0.014, c + j * 0.127 + 0.014, low, 1.152, 0.229, 0.266, duplicate(residencePaint));
        }
        if (west) {
          w.ledge(c - 0.49, c + 0.49, 0.61, 0.664, 0.229, 0.289, duplicate(residencePaint));
        }
      }
    }
    residenceWindow(w, c, 4.956, 0.592, 1.949, 0.177, d);
    if (i % 2 == 0 && i >= 1 && i < count - 1) {
      residenceDormer(w, c, d);
    }
    if (i % 5 == 1) {
      let a = l + 0.078;
      rod(w.at(a, 0.895, 0.262), w.at(a, 7.987, 0.262), 0.048, duplicate(copper), 7);
      for (let z = 0.953; z < 7.893; z += 1.824) {
        rod(w.at(a, z, 0.262), w.at(a, z + 0.039, 0.262), 0.062, duplicate(residencePaint), 6);
      }
    }
  }
  for (let [z, dep] of [
    [7.416, 0.218],
    [7.645, 0.289],
    [7.824, 0.381],
    [7.959, 0.441],
  ]) {
    w.ledge(0, width, z, z + 0.164, 0.021, dep, duplicate(cornice));
  }
  for (let j = 0; j < 15; ++j) {
    let z = 8.021 + 0.21 * j,
      b = 0.289 - 0.127 * j;
    let p = w.at(0, z, b),
      q = w.at(width, z, b),
      h = Z.scale(0.219).sub(w.n.scale(0.133));
    quad(p.clone(), q.clone(), q.add(h), p.add(h), new M(d.tint(0x555650, 0.045), 0.0216));
    quad(p.clone(), q.clone(), q.add(w.n.scale(0.019)), p.add(w.n.scale(0.019)), duplicate(copper));
  }
  w.ledge(0, width, 11.154, 11.273, -1.881, -1.489, duplicate(copper));
  if (west) {
    let a = (door + 0.5) * pitch;
    residenceRailing(w, 0.243, a - 1.094, 0.626, 1.284);
    residenceRailing(w, a + 1.094, width - 0.237, 0.626, 1.284);
  }
}

export function portal(d) {
  let w = new Front(new V(491.784, 49.541), new V(491.784, 38.059));
  let c = w.width * 0.5;
  let ashlar = new M(0xb6a285, 0.0216),
    brick = new M(0x9c8665, 0.0215);
  for (let sign of [-1, 1]) {
    let a = c + sign * 1.529,
      b = c + sign * 1.862;
    w.ledge(Math.min(a, b), Math.max(a, b), 0.599, 3.817, 0.001, 0.309, duplicate(ashlar));
    w.ledge(Math.min(a, b) - 0.058, Math.max(a, b) + 0.058, 3.683, 3.841, 0.122, 0.366, duplicate(residenceLimestone));
    w.panel(Math.min(a, b), Math.max(a, b), 3.838, 4.947, 0.002, duplicate(brick));
    w.panel(
      Math.min(c + sign * 1.817, c + sign * 5.779),
      Math.max(c + sign * 1.817, c + sign * 5.779),
      0.483,
      4.922,
      0.022,
      duplicate(brick),
    );
  }
  // Use the spring points and subdivision count of the opposing vault
  // in daniel.js. A 19-sided return through that 25-sided surface used
  // to leave alternating slivers of the inner face visible at the lip.
  const back = 479.732 + 11.98 - 491.784;
  let pt = (j, r, deep) => {
    let a = (j / 25 - .5) * 1.402;
    return w.at(c + (2.372 + r) * Math.sin(a), 1.973 + (2.372 + r) * Math.cos(a), deep);
  };
  for (let j = 0; j < 25; ++j) {
    let depth = j == 12 ? 0.373 : 0.279,
      m = j == 12 ? 0.429 : 0.318;
    let a = pt(j, 0, depth),
      b = pt(j + 1, 0, depth),
      p = pt(j, m, depth),
      q = pt(j + 1, m, depth);
    const colour = [0xb3a184, 0xac957c, 0xb5a288, 0xb9ac96][j % 4];
    quad(a, b, q, p, new M(colour,.0212));
    quad(a, b, pt(j + 1, 0, back), pt(j, 0, back), new M(colour,.0212));
    quad(p, q, pt(j + 1,m,.009), pt(j,m,.009), new M(colour,.0212));
    if(j===12) {
      quad(a,p,pt(j,m,.009),pt(j,0,.009),ashlar);
      quad(b,q,pt(j+1,m,.009),pt(j+1,0,.009),ashlar);
    }
    let s = pt(j, m, 0.011),
      t = pt(j + 1, m, 0.011);
    quad(s.clone(), t.clone(), t.add(Z.scale(4.921 - t.z)), s.add(Z.scale(4.921 - s.z)), duplicate(brick));
  }
  B(491.706,42.271,.556,492.351,45.329,.633,new M(0x938578,.0212));
  w.panel(0, w.width, 4.792, 11.327, 0.021, duplicate(brick));
  for (let offset of [-3.487, 0, 3.487]) {
    if (offset) {
      residenceWindow(w, c + offset, 1.706, 0.621, 1.859, 0.083, d);
    }
    residenceWindow(w, c + offset, 5.587, 0.68, 1.819, 0.089, d);
    residenceWindow(w, c + offset, 8.881, 0.49, 1.498, 0.089, d);
  }
  for (let z of [4.804, 7.828, 11.143]) {
    w.ledge(-0.068, w.width + 0.068, z, z + 0.131, 0.013, 0.324, duplicate(ashlar));
  }
  w.wedge(-0.051, w.width + 0.051, 11.32, 13.35, 0.039, duplicate(brick));
  for (let a of [-0.142, w.width + 0.142]) {
    rod(w.at(a, 11.342, 0.166), w.at(c, 13.386, 0.166), 0.138, duplicate(ashlar), 5);
  }
}

export function residenceBuild() {
  group('University College / garden front and courtyard portal');
  let d = new Dice(7351491);
  residenceWing(new Front(new V(491.726, 77.915), new V(491.726, 49.541)), 9, 3, 6, d, true);
  residenceWing(new Front(new V(491.726, 38.059), new V(491.726, 10.18)), 9, 5, 2, d, true);
  residenceWing(new Front(new V(491.626, 10.178), new V(544.084, 10.178)), 16, 5, 13, d);
  residenceWing(new Front(new V(542.263, 77.914), new V(491.628, 77.914)), 16, 12, 3, d);
  B(492.31, 79.58, 7.862, 541.004, 88.77, 11.149, new M(0x655f53, 0.0216));
  portal(d);
  for (let [x, y] of [
    [544.108, -2.03],
    [542.298, 77.91],
  ]) {
    let w = new Front(new V(x, y + 12.21), new V(x, y));
    w.panel(0, w.width, 0.123, 8.137, 0.085, new M(0xa58d6c, 0.0215));
    w.wedge(0, w.width, 8.084, 11.342, 0.097, new M(0x5a554f, 0.0216));
    for (let j = 0; j < 3; ++j) {
      let c = (w.width * (j + 0.5)) / 3;
      for (let z of [1.556, 4.817]) {
        residenceWindow(w, c, z, 0.559, 1.856, 0.139, d);
      }
    }
    w.ledge(-0.048, w.width + 0.048, 7.873, 8.116, 0.012, 0.283, duplicate(residenceLimestone));
  }
}
