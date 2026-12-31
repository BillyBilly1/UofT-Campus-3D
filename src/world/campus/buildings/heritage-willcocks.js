import { receivingDeck } from '../streets/junctions.js';
import { pole, quad, rod, PI, B } from '../core/geometry.js';
import { M, group, block } from '../../../engine/geometry/context.js';
import { oval } from '../core/shapes.js';
import { V, duplicate, clamp } from '../../../engine/geometry/math.js';
import { Y, Z, X } from '../../../simulation/campus/coordinates.js';
import { Dice, place, Wall } from './design.js';
import { glazing, upperPane } from './interiors.js';
import { receivingFloor } from '../../../simulation/campus/stair-height.js';

export function mapleFlag(x, y, z) {
  pole(x, y, z, z + 3.221, 0.033, new M(0x969595, 0.529), 10);
  oval(new V(x, y, z + 3.22), new V(0.067, 0.067, 0.077), new M(0xbf9a4a, 0.54), 8, 6);
  let cloth = (u, h) => {
    return new V(
      x - 1.698 * u,
      y + u * (0.245 + 0.235 * Math.sin(11 * u + 1.404 * h)),
      z + 2.315 + 0.85 * h - u * 0.405 + 0.072 * u * Math.sin(7 * u + 1.8 * h),
    );
  };
  let red = new M(0xb4232b, -0.12),
    white = new M(0xe6e6df, -0.12);
  for (let i = 0; i < 48; i++) {
    for (let j = 0; j < 8; j++) {
      let u = i / 48,
        v = (i + 1) / 48,
        a = j / 8,
        b = (j + 1) / 8;
      quad(cloth(u, a), cloth(u, b), cloth(v, b), cloth(v, a), duplicate(i < 12 || i >= 36 ? red : white));
    }
  }
  let outline = [
    [0, 0.047],
    [0.018, 0.047],
    [0.011, 0.245],
    [0.297, 0.218],
    [0.266, 0.318],
    [0.455, 0.486],
    [0.403, 0.514],
    [0.448, 0.655],
    [0.315, 0.626],
    [0.296, 0.684],
    [0.173, 0.541],
    [0.217, 0.827],
    [0.128, 0.779],
    [0, 0.955],
  ];
  for (let side of [-1, 1]) {
    for (let i = 0; i + 1 < outline.length; i++) {
      let at = (j, t) => {
        let u = 0.5 + 0.481 * outline[j][0] * side * t,
          h = 0.438 + (outline[j][1] - 0.438) * t;
        return cloth(u, h);
      };
      for (let k = 0; k < 10; k++) {
        let a = k / 10,
          b = (k + 1) / 10;
        for (let face of [-1, 1]) {
          let offset = Y.scale(face * 0.0061);
          quad(
            at(i, a).add(offset),
            at(i, b).add(offset),
            at(i + 1, b).add(offset),
            at(i + 1, a).add(offset),
            duplicate(red),
          );
        }
      }
    }
  }
}

export function evergreen(root, d) {
  pole(root.x, root.y, root.z - 0.102, root.z + 0.429, 0.028, new M(0x574633), 7);
  for (let i = 0; i < 16; i++) {
    let h = i * 0.039,
      r = 0.192 + 0.068 * Math.sin(i * 0.226) - 0.136 * h * h;
    if (i > 11) {
      r *= Math.sqrt(1 - (i - 11) * 0.203);
    }
    rod(root.add(Z.scale(h)), root.add(Z.scale(h + 0.055)), r, new M(d.tint(0x354423, 0.119), -0.76), 8, r * 0.79);
    for (let k = 0; k < 19; k++) {
      let a = 2.39996 * k + 0.174 * i;
      let u = new V(Math.cos(a), Math.sin(a), 0),
        v = Z.cross(u);
      let w = root.add(Z.scale(h)).add(u.scale(r * 0.85)),
        p = w.add(u.scale(d.sample(0.038, 0.079))).add(Z.scale(d.sample(0.044, 0.079)));
      let t = w.add(p).scale(0.5).add(u.scale(0.008));
      quad(
        w.clone(),
        t.sub(v.scale(0.024)),
        p.clone(),
        t.add(v.scale(0.025)),
        new M(d.tint(k % 3 ? 0x45552b : 0x586635, 0.184), -0.76),
      );
    }
  }
}

export function sprig(p, tilt, d) {
  let u = new V(Math.cos(tilt), 0, Math.sin(tilt)),
    w = u.cross(Y),
    center = p.add(Y.scale(d.sample(0.004, 0.039)));
  let q = center.add(u.scale(d.sample(0.075, 0.133))),
    m = center.add(u.scale(0.039)).add(Y.scale(0.016));
  let leaf = new M(d.tint(d.pick([0x465928, 0x445f2e, 0x466339, 0x58662d, 0x30452a]), 0.159), -0.76);
  for (let s of [-1, 1]) {
    let a = m.add(w.scale(s * 0.043)).sub(u.scale(0.032)),
      b = m.add(w.scale(s * 0.026)).add(u.scale(0.019));
    quad(center.clone(), a.clone(), b.clone(), m.clone(), duplicate(leaf));
    quad(b.clone(), q.clone(), m.clone(), m.clone(), duplicate(leaf));
  }
}

export function clubIvy(mid, cy) {
  let d = new Dice(845215);
  for (let s of [-1, 1]) {
    for (let k = 0; k < 8; k++) {
      let offset = 1.67 + k * 0.051;
      let p = new V(mid + s * offset, cy + 0.127, 0.766);
      let h = d.sample(4.726, 8.11);
      while (p.z < h) {
        let q = p.add(new V(d.sample(-0.049, 0.052), d.sample(-0.014, 0.018), d.sample(0.082, 0.174)));
        q.y = clamp(q.y, cy + 0.079, cy + 0.214);
        if (k % 3 == 0) {
          rod(p.clone(), q.clone(), 0.006, new M(0x534d2b, 0.107), 4);
        }
        for (let i = 0; i < 4; i++) {
          sprig(p.add(q.sub(p).scale(d.sample())).add(X.scale(d.sample(-0.079, 0.077))), d.sample(-2.829, -0.158), d);
        }
        p = q;
      }
    }
    for (let k = 0; k < 17; k++) {
      let p = new V(mid + s * (0.718 + 0.058 * k), cy + 1.727, 4.881);
      let length = d.sample(0.18, 0.494);
      for (let h = 0.005; h < length; h += 0.047) {
        sprig(p.sub(Z.scale(h)).add(Y.scale(d.sample(-0.065, 0.026))), d.sample(-2.517, -0.425), d);
      }
    }
    for (let i = 0; i < 46; i++) {
      let p = new V(mid + s * d.sample(1.514, 1.946), cy + d.sample(2.169, 5.996), 0.128);
      for (let k = 0; k < 8; k++) {
        let a = 2.4 * k + i;
        let u = new V(Math.cos(a), Math.sin(a), 0),
          w = u.cross(Z).scale(0.038);
        let t = p.add(u.scale(d.sample(0.12, 0.22))).add(Z.scale(d.sample(0.09, 0.23)));
        quad(p.clone(), t.add(w), t.add(u.scale(0.075)), t.sub(w), new M(d.tint(0x556c32, 0.171), -0.76));
      }
      if (i % 3) {
        let tip = p.add(Z.scale(d.sample(0.197, 0.324)));
        rod(p.clone(), tip.clone(), 0.004, new M(0x526d31, -0.76), 4);
        for (let k = 0; k < 5; k++) {
          let u = new V(Math.cos(k * 1.2566), Math.sin(k * 1.2566), 0),
            n = Z.cross(u).scale(0.022),
            w = tip.add(u.scale(0.032)).add(Z.scale(0.02));
          quad(tip.clone(), w.add(n), w.add(u.scale(0.024)), w.sub(n), new M(d.pick([0xa93627, 0xc24431, 0xb43722])));
        }
      }
    }
  }
}

// Front door, overlight and side lights of 41 Willcocks.
export function hall(f, x, r, main) {
  let trim = new M(0x412d26, 0.0218),
    backs = new M(0x917255, -1.42);
  let a = x - r,
    b = x + r,
    lo = 1.047,
    top = 3.744;
  f.part(a, b, 0.136, 4.152, 1.015, lo, new M(0x8b7667, 0.21));
  f.part(a, b, 3.894, 4.232, lo, top, duplicate(backs));
  for (let t of [a, b]) {
    f.part(t - 0.062, t + 0.062, 0.207, 4.137, lo, top, duplicate(backs));
  }
  f.part(a, b, 0.097, 4.159, top - 0.045, top, new M(0x9d846e, -1.42));
  for (let d of [0.739, 2.887]) {
    f.part(x - 0.198, x + 0.198, d - 0.203, d + 0.203, top - 0.079, top - 0.044, new M(0xffd393, 1.893));
    f.part(x - 0.322, x + 0.322, d - 0.151, d + 0.151, lo - 0.029, lo + 0.007, new M(0x6f4e43));
  }
  f.doors(x, 0.176, lo, main ? 0.736 : 0.687, 2.075, 0x432f28);
  f.part(a, b, 0.071, 0.229, 3.106, 3.198, trim);
  f.glass(a, b, 0.185, 3.201, 3.746, main ? 6 : 4, 0.039, 0x47372b);
  if (main) {
    for (let s of [-1, 1]) {
      let m = x + s * 0.888;
      f.glass(m - 0.112, m + 0.112, 0.171, 1.051, 3.113, 1, 0.037, 0x42322c);
      f.part(m - 0.116, m + 0.113, 0.078, 0.173, 1.063, 1.359, trim);
      for (let h of [1.091, 1.343]) {
        f.part(x + s * 0.711, x + s * 0.067, 0.052, 0.117, h, h + 0.047, new M(0xa3824e, 0.47));
      }
    }
  }
  f.part(x - 0.48, x + 0.481, 3.854, 3.921, 1.103, 3.097, new M(0x463a30));
  f.part(x - 0.408, x + 0.406, 3.826, 3.864, 1.586, 2.734, new M(0xb79a6d, 1.182));
}

export function portico(f, x, cy) {
  let copper = new M(0x5c695d, 0.48),
    paint = new M(0x363332, 0.34),
    light = new M(0xbbae9b, 0.0216);
  f.part(x - 1.744, x + 1.744, -1.731, -0.147, 4.724, 4.778, duplicate(copper));
  f.part(x - 1.756, x + 1.756, -1.773, -1.698, 4.659, 4.761, duplicate(copper));
  for (let i = -5; i <= 5; i++) {
    let t = x + i * 0.322;
    f.part(t - 0.015, t + 0.014, -1.766, -1.631, 4.631, 4.789, new M(0x675e52));
    f.part(t - 0.012, t + 0.013, -1.683, -0.031, 4.778, 4.812, duplicate(copper));
  }
  for (let s of [-1, 1]) {
    let c = x + s * 1.372;
    for (let h of [0.93, 1.106, 4.042]) {
      f.part(c - 0.317, c + 0.317, -1.379, -0.742, h, h + 0.063, duplicate(light));
      f.part(c - 0.292, c + 0.292, -1.354, -0.764, h + 0.063, h + 0.102, new M(0xa19282));
    }
    for (let h of [4.13, 4.727]) {
      f.part(c - 0.421, c + 0.424, -1.523, -0.112, h, h + 0.041, duplicate(light));
    }
    for (let t of [c - 0.192, c + 0.192]) {
      f.line(t, -1.381, 1.146, t, -1.415, 1.146, 0.019, new M(0x8d733e, 0.55), 7);
    }
    let q = x + s * 1.181;
    for (let v of [0.0, 0.333, 0.667, 1]) {
      let d = -2.553 + 1.527 * v,
        z = 0.895 + v * 0.861;
      f.line(q, d, z - 0.688, q, d, z, 0.014, paint, 6);
      f.line(q, d, z - 0.698, q, d, z - 0.64, 0.052, paint, 8);
    }
    f.line(q, -2.544, 0.9, q, -2.673, 0.9, 0.027, paint, 8);
    f.line(q, -2.673, 0.9, q, -2.703, 0.779, 0.026, paint, 8);
    for (let t of [-0.776, 0.776]) {
      let u = x + s * 5.556 + t;
      f.line(u, -0.065, 4.368, u, -0.361, 4.784, 0.018, paint, 6);
      f.part(u - 0.061, u + 0.061, -0.387, -0.116, 4.733, 4.786, paint);
      f.part(u - 0.064, u + 0.064, -0.094, 0.014, 4.331, 4.523, paint);
    }
  }
  f.line(x, -0.649, 4.177, x, -0.649, 3.826, 0.015, paint, 7);
  for (let h of [3.445, 3.779]) {
    pole(x, cy + 0.649, h, h + 0.044, 0.159, paint, 8);
  }
  for (let i = 0; i < 8; i++) {
    let a = i * PI * 0.25;
    pole(x + 0.135 * Math.cos(a), cy + 0.649 + 0.135 * Math.sin(a), 3.476, 3.793, 0.009, paint, 5);
  }
  pole(x, cy + 0.649, 3.486, 3.786, 0.101, new M(0xffdc9c, 2.06), 8);
  clubIvy(x, cy);
}

export function willRibbon(f, a, b, z, i, j) {
  let bronze = new M(0x353335, 0.33);
  let lo = z + 2.105,
    h = z + 3.142;
  if ((i + 7 * j) % 9 == 1) {
    let m = a + (b - a) * 0.347;
    f.glass(m, b, 0.146, lo, h, 1, 0.044, 0x3b3938, true);
    f.part(a, m, 0.076, 0.202, lo, lo + 0.052, duplicate(bronze));
    f.part(a, a + 0.043, 0.068, 0.287, lo, h, duplicate(bronze));
    f.part(a, m, 0.071, 0.176, h - 0.048, h, duplicate(bronze));
    let p = f.p(a + 0.018, -0.064, lo + 0.139),
      q = f.p(m - 0.021, -0.064, lo + 0.139);
    let edge = f.p(m - 0.021, 0.111, h - 0.041),
      t = f.p(a + 0.018, 0.111, h - 0.041);
    quad(p.clone(), q.clone(), edge.clone(), t.clone(), glazing(upperPane));
    for (let pair of [
      [p, q],
      [q, edge],
      [edge, t],
      [t, p],
    ]) {
      rod(pair[0].clone(), pair[1].clone(), 0.027, duplicate(bronze), 4);
    }
    for (let x of [a + 0.038, m - 0.056]) {
      f.line(x, 0.149, lo + 0.098, x, -0.046, lo + 0.194, 0.017, duplicate(bronze), 4);
    }
  } else {
    f.glass(a, b, 0.146, lo, h, 1, 0.046, 0x3b3938, true);
  }
  f.part(a, b, -0.094, 0.201, lo - 0.026, lo + 0.013, new M(0xb4a999));
  f.part(a, b, -0.07, 0.263, h - 0.019, h + 0.031, new M(0x907a68));
}

export function blind(f, a, b, head, drop, tint) {
  f.part(a + 0.031, b - 0.037, 0.269, 0.389, head - 0.069, head - 0.034, new M(0x9b8d7d, 0.32));
  for (let k = 0; k < 17; k++) {
    let x = a + 0.068 + ((b - a - 0.136) * k) / 17;
    let y = 0.337 + 0.013 * Math.sin(0.48 * k + 7.4 * a);
    let wide = (b - a - 0.15) / 17;
    quad(
      f.p(x, y, head - drop),
      f.p(x + wide, y + 0.041, head - drop),
      f.p(x + wide, y + 0.041, head - 0.038),
      f.p(x, y, head - 0.038),
      new M(tint, -1.42),
    );
  }
  f.part(a + 0.061, b - 0.061, 0.304, 0.331, head - drop, head - drop + 0.017, new M(0x928679));
}

export function willPlaza(f, a, b, j) {
  let stain = new M(0x958c81, 0.0214),
    plate = new M(0x67645d, 0.47);
  let c = a - 0.296;
  f.part(c - 0.308, c + 0.307, 0.162, 1.558, 0.165, 0.294, duplicate(stain));
  f.part(c - 0.298, c + 0.298, 0.17, 1.513, 0.296, 0.347, duplicate(plate));
  for (let t of [c - 0.234, c + 0.234]) {
    f.line(t, 0.213, 0.227, t, 0.144, 0.227, 0.018, new M(0x797368), 6);
  }
  for (let h of [0.757, 2.572, 4.43, 5.194]) {
    f.part(c - 0.286, c + 0.284, 0.208, 0.217, h, h + 0.01, new M(0x8a8177));
  }
  f.part(a, b, 0.222, 1.842, 2.674, 2.732, new M(0x988f86));
  for (let i = 0; i < 6; i++) {
    let x = a + ((b - a) * i) / 6;
    f.part(x, x + 0.028, 0.229, 1.819, 2.652, 2.686, duplicate(plate));
  }
  for (let x of [a + 0.718, b - 0.718]) {
    f.part(x - 0.213, x + 0.213, 0.971, 1.268, 2.633, 2.668, duplicate(plate));
    f.part(x - 0.193, x + 0.192, 0.983, 1.259, 2.618, 2.638, new M(0xffe9cd, 1.58));
  }
  if (j > 0) {
    reading(f, a, b, j);
    for (let i = 0; i < 4; i++) {
      let x = a + (b - a) * (i + 0.5) * 0.25;
      f.part(x - 0.653, x + 0.653, 1.547, 1.574, 0.241, 0.493, new M(0x655b53));
      for (let h of [0.285, 0.347, 0.409]) {
        f.part(x - 0.618, x + 0.618, 1.526, 1.548, h, h + 0.019, new M(0x393939));
      }
      f.part(x - 0.66, x + 0.66, 1.463, 1.596, 0.502, 0.531, duplicate(plate));
    }
  }
}

export function willParked(cycle) {
  group('Wilson Hall / south bike racks');
  class Seat {
    constructor(j = 0, k = 0, colour = 0, side = 0, turn = 0) {
      this.j = j;
      this.k = k;
      this.colour = colour;
      this.side = side;
      this.turn = turn;
    }
  }
  let occ = [
    new Seat(1, 1, 0x76261b, 0.136, 1.492),
    new Seat(2, 3, 0x2b4f60, -0.191, -1.659),
    new Seat(3, 1, 0x384b4a, 0.128, 1.528),
    new Seat(3, 2, 0x963b20, -0.182, -1.677),
    new Seat(5, 1, 0x282a2d, 0.169, 1.463),
    new Seat(5, 3, 0x838588, -0.177, 1.377),
    new Seat(6, 1, 0x4e6863, 0.15, -1.501),
  ];
  for (let s of occ) {
    let x = 182.75 + (47.3 / 7) * s.j + 0.776 + s.k * 1.391;
    cycle(x + s.side, 10.432, s.turn, s.colour);
    block(x + s.side - 0.134, 9.631, x + s.side + 0.134, 11.18);
    let p = new V(x, 10.448, 0.936);
    rod(p.clone(), p.add(new V(s.side, -0.167, -0.081)), 0.012, new M(0x322522), 5);
    rod(p.add(new V(s.side, -0.167, -0.081)), p.add(new V(s.side, 0.134, -0.034)), 0.012, new M(0x282426), 5);
    rod(p.add(new V(s.side, 0.134, -0.034)), p.clone(), 0.012, new M(0x282426), 5);
  }
}

export function reading(f, a, b, j) {
  let wood = new M(0x9c784f, 0.0218),
    al = new M(0xb4b3ae, 0.31),
    sheet = new M(0xdacfb6, -1.42);
  let d = new Dice((j * 3127313) >>> 0);
  for (let level = 0; level < 2; level++) {
    let lo = level ? 3.23 : 0.194,
      top = level ? 5.71 : 2.986,
      desk = level ? 3.656 : 0.991;
    f.part(a + 0.102, b - 0.083, 5.872, 6.018, lo, top, new M(j % 3 ? 0xb3a48e : 0x9e8d78, -1.42));
    f.part(a + 0.102, b - 0.087, 5.862, 5.876, lo, lo + 0.117, new M(0x655545));
    let edge = j % 2 ? a + 0.286 : b - 2.527;
    for (let i = 0; i < 3; i++) {
      let x = edge + i * 0.732;
      f.part(x, x + 0.688, 5.496, 5.876, lo + 0.009, lo + 1.342, duplicate(wood));
      for (let k = 0; k < 3; k++) {
        let z = lo + 0.097 + k * 0.407;
        f.part(x + 0.014, x + 0.674, 5.479, 5.521, z, z + 0.39, new M(0xb29c7e, -1.42));
        f.part(x + 0.261, x + 0.409, 5.455, 5.486, z + 0.281, z + 0.307, duplicate(al));
      }
    }
    if (level) {
      continue;
    }
    for (let i = 0; i < 5; i++) {
      let x = a + 0.842 + i * 1.02;
      f.part(x - 0.227, x + 0.21, 3.479, 3.518, lo, desk - 0.04, new M(0x7b604f));
      if ((i + j) % 3 != 1) {
        f.part(x - 0.143, x + 0.141, 3.512, 3.829, desk, desk + 0.019, duplicate(al));
        f.part(x - 0.02, x + 0.021, 3.641, 3.682, desk + 0.018, desk + 0.307, duplicate(al));
        f.part(x - 0.264, x + 0.268, 3.635, 3.678, desk + 0.142, desk + 0.476, new M(0x434344, 0.22));
        f.part(x - 0.17, x + 0.172, 3.611, 3.651, desk + 0.201, desk + 0.364, new M(0x3c3937));
      } else {
        for (let k = 0; k < 4; k++) {
          let z = desk + k * 0.028,
            p = x + d.sample(-0.083, 0.045);
          f.part(p - 0.139, p + 0.135, 3.502, 3.837, z, z + 0.028, new M(d.pick([0x3d4d53, 0x754f3c, 0x9a7c44])));
          f.part(p - 0.127, p + 0.116, 3.498, 3.833, z + 0.004, z + 0.021, duplicate(sheet));
        }
      }
    }
  }
}

export function receiving(f) {
  let black = new M(0x292727, 0.25),
    cast = new M(0x625d54, 0.346),
    amber = new M(0xe9ac25, 0.27),
    rack = new M(0x8f8b86, 0.35);
  B(223.93, -39, 0.066, 235.321, -10.322, 0.105, new M(0x3d3832));
  let pt = (x, y) => {
    return new V(x, y, receivingFloor(y));
  };
  for (let span of [
    [-39, -19.73],
    [-19.73, -16.886],
    [-16.752, -13.36],
    [-13.36, -10.322],
  ]) {
    let a = span[0],
      b = span[1];
    for (let edges of [
      [223.92, 226.211],
      [226.211, 229.918],
      [229.918, 233.566],
      [233.566, 235.32],
    ]) {
      let l = edges[0],
        r = edges[1];
      let concrete = b > -16.88 ? new M(0x5b5351, 0.0213) : new M(0x9f9991, 0.0214);
      const deck = b > -16.88 ? receivingDeck : quad;
      deck(pt(l, a), pt(r, a), pt(r, b), pt(l, b), duplicate(concrete));
      if (l > 224) {
        quad(
          pt(l, a).add(Z.scale(0.001)),
          pt(l + 0.013, a).add(Z.scale(0.001)),
          pt(l + 0.013, b).add(Z.scale(0.001)),
          pt(l, b).add(Z.scale(0.001)),
          new M(0x696760),
        );
      }
    }
    for (let u of [223.92, 235.32]) {
      quad(pt(u, a), pt(u, b), new V(u, b, 0.105), new V(u, a, 0.105), new M(0x787165));
    }
  }
  for (let y of [-13.36, -19.73]) {
    B(224, y - 0.009, receivingFloor(y) - 0.004, 235.3, y + 0.009, receivingFloor(y) + 0.002, new M(0x787065));
  }
  B(223.931, -16.886, 0.105, 235.3, -16.752, 0.113, duplicate(black));
  for (let y of [-16.878, -16.758]) {
    B(225.97, y - 0.009, 0.106, 234.139, y + 0.009, 0.146, duplicate(cast));
  }
  for (let i = 0; i < 9; i++) {
    let a = 225.97 + i * 0.899;
    B(a, -16.886, 0.105, a + 0.016, -16.752, 0.147, duplicate(cast));
    for (let k = 0; k < 19; k++) {
      let x = a + 0.029 + k * 0.0464;
      B(x, -16.881, 0.116, x + 0.017, -16.758, 0.147, new M(k % 3 ? 0x756b5f : 0x5f5b57, 0.32));
    }
    for (let y of [-16.865, -16.772]) {
      pole(a + 0.021, y, 0.106, 0.149, 0.012, new M(0x6d685f), 6);
    }
  }
  for (let x of [226.136, 233.905]) {
    pole(x, -16.69, 0.14, 0.211, 0.133, duplicate(cast), 10);
    for (let h of [0.238, 0.946, 1.084]) {
      pole(x, -16.69, h, h + 0.043, 0.097, duplicate(black), 12);
    }
    rod(new V(x, -16.69, 1.17), new V(x, -16.69, 1.196), 0.095, duplicate(amber), 12, 0.071);
    for (let i = 0; i < 4; i++) {
      let a = (i * PI) / 2;
      pole(x + 0.11 * Math.cos(a), -16.69 + 0.11 * Math.sin(a), 0.209, 0.226, 0.014, new M(0x514d49), 6);
    }
  }
  for (let d of [0.77, 3.553, 7.428, 11.174, 14.013]) {
    f.part(226.013, 233.864, d - 0.088, d + 0.088, 3.711, 3.789, duplicate(rack));
    for (let x of [227.183, 232.749]) {
      f.line(x, d, 3.778, x, d, 3.586, 0.012, duplicate(cast), 6);
      f.part(x - 0.167, x + 0.167, d - 0.019, d + 0.019, 3.591, 3.63, duplicate(cast));
    }
  }
  for (let x of [227.089, 227.192, 232.747]) {
    f.line(x, 0.78, 3.676, x, 14.872, 3.676, 0.037, x < 227.12 ? new M(0x933c2b, 0.302) : duplicate(rack), 7);
    for (let d of [2.236, 5.321, 9.114, 12.502]) {
      f.line(x, d, 3.676, x, d + 0.082, 3.676, 0.049, duplicate(cast), 7);
    }
  }
  for (let x of [226.23, 229.9, 233.58]) {
    for (let d of [4.68, 9.9]) {
      f.part(x - 0.245, x + 0.245, d - 0.243, d + 0.245, 0.179, 0.263, duplicate(cast));
      for (let z of [0.302, 0.473, 0.645]) {
        f.part(x - 0.206, x + 0.206, d - 0.236, d - 0.211, z, z + 0.097, duplicate(amber));
        for (let a = x - 0.192; a < x + 0.12; a += 0.145) {
          quad(
            f.p(a, d - 0.237, z),
            f.p(a + 0.069, d - 0.237, z),
            f.p(a + 0.123, d - 0.237, z + 0.097),
            f.p(a + 0.054, d - 0.237, z + 0.097),
            duplicate(black),
          );
        }
      }
    }
  }
  for (let x of [227.384, 233.742]) {
    f.part(x - 0.062, x + 0.062, 14.821, 15.132, 0.186, 3.534, duplicate(rack));
    f.part(x - 0.036, x + 0.035, 14.817, 14.837, 0.206, 3.51, duplicate(black));
  }
  f.part(227.316, 233.817, 14.627, 15.132, 3.314, 3.71, duplicate(cast));
  f.part(227.41, 233.711, 14.827, 14.99, 0.191, 0.257, duplicate(black));
}

// Ivey Library. The long bench is in front of a fixed glass screen.
// The outside pair of timber leaves is under the separate number 20.
export function seating(p, a0, a1) {
  let hide = new M(0xb69659, 0.111),
    piping = new M(0xc8aa6c, 0.079),
    trim = new M(0x958670, 0.21);
  let at = (j, r, h) => {
    let a = a0 + ((a1 - a0) * j) / 7;
    return p.add(new V(Math.cos(a) * r, Math.sin(a) * r, h));
  };
  for (let j = 0; j < 7; j++) {
    let step = (r1, z1, r2, z2, m) => {
      quad(at(j, r1, z1), at(j + 1, r1, z1), at(j + 1, r2, z2), at(j, r2, z2), m);
    };
    step(0.362, 0.212, 0.35, 0.361, duplicate(hide));
    step(0.35, 0.361, 0.382, 0.389, duplicate(piping));
    step(0.382, 0.389, 0.859, 0.389, duplicate(hide));
    step(0.859, 0.389, 0.883, 0.692, duplicate(hide));
    step(0.883, 0.692, 0.903, 0.711, duplicate(piping));
    step(0.903, 0.711, 1.016, 0.711, duplicate(hide));
    step(1.016, 0.711, 1.014, 0.208, duplicate(hide));
    step(1.014, 0.208, 0.362, 0.212, trim);
  }
  for (let j of [0, 7]) {
    quad(at(j, 0.362, 0.212), at(j, 1.014, 0.208), at(j, 0.859, 0.389), at(j, 0.361, 0.381), duplicate(hide));
    quad(at(j, 0.859, 0.389), at(j, 1.014, 0.208), at(j, 1.016, 0.711), at(j, 0.883, 0.699), duplicate(hide));
    for (let r of [0.479, 0.93]) {
      rod(at(j, r, 0.241), at(j, r * 1.038, 0.001), 0.024, new M(0x504e48, 0.31), 6, 0.017);
    }
  }
}

export function library(f) {
  let iron = new M(0x393a39, 0.287),
    bronze = new M(0x7b6c58, 0.435),
    pale = new M(0xb6afaa, 0.0214),
    cedar = new M(0x724528, 0.0218);
  let pin = new M(0xabab9e, 0.57),
    maple = new M(0xaa7c4c, 0.0218),
    plaster = new M(0xb7af9e, -1.42);
  place(new V(247.092, 18.126, 0), Y.clone(), () => {
    let w = new Wall(0, 1);
    w.part(0.013, 3.087, -0.011, 0.529, 3.603, 3.703, duplicate(pale));
    w.glass(0.012, 3.193, 0.463, 3.678, 5.574, 3, 0.048, 0x433f39, true);
    w.part(-0.02, 3.831, 2.482, 2.632, 3.609, 5.559, new M(0x675d50));
    for (let i = 0; i < 7; i++) {
      let x = 0.046 + i * 0.462;
      w.part(x, x + 0.083, -0.049, 0.389, 3.684, 5.578, duplicate(pale));
    }
  });
  for (let h of [3.714, 5.463]) {
    f.part(247.044, 254.333, 0.417, 0.467, h, h + 0.042, duplicate(iron));
    f.part(247.063, 254.349, -0.453, -0.252, h - 0.022, h + 0.019, duplicate(bronze));
    for (let j = 0; j < 15; j++) {
      let x = 247.073 + j * 0.483;
      f.part(x - 0.076, x + 0.076, 0.322, 0.491, h - 0.039, h + 0.075, duplicate(bronze));
      for (let t of [x - 0.058, x + 0.058]) {
        f.line(t, 0.332, h + 0.017, t, 0.287, h + 0.017, 0.012, duplicate(pin), 6);
      }
    }
  }
  for (let h of [3.051, 5.559]) {
    f.part(247.034, 254.962, -0.726, -0.674, h, h + 0.035, new M(0x726960));
    f.part(247.061, 254.97, -0.651, -0.636, h - 0.014, h + 0.008, new M(0x554d42));
    for (let x of [248.669, 250.274, 251.879, 253.484]) {
      f.part(x - 0.005, x + 0.005, -0.724, -0.692, h + 0.031, h + 0.629, new M(0x91877d));
    }
  }
  let p = f.p(248.132, 0.693, 0.23),
    q = f.p(250.538, 0.693, 1.411);
  let rise = Z.scale(0.204),
    thick = Y.scale(0.103);
  quad(p.sub(rise), q.sub(rise), q.clone(), p.clone(), duplicate(pale));
  quad(p.clone(), q.clone(), q.add(thick), p.add(thick), duplicate(maple));
  quad(p.add(thick), p.sub(rise).add(thick), q.sub(rise).add(thick), q.add(thick), duplicate(pale));
  quad(p.sub(rise), q.sub(rise), q.sub(rise).add(thick), p.sub(rise).add(thick), new M(0x796c5e));
  for (let i = 0; i < 6; i++) {
    let a = p.add(q.sub(p).scale(0.112 + i * 0.161));
    rod(a.sub(Z.scale(0.109)), a.sub(Z.scale(0.109)).sub(Y.scale(0.004)), 0.015, new M(0x746c61), 6);
  }
  for (let i = 0; i < 3; i++) {
    let x = 248.663 + i * 2.394,
      y = f.y + 1.243,
      h = i == 1 ? 2.335 : 2.451;
    pole(x, y, h + 0.383, 3.057, 0.008, duplicate(iron), 6);
    pole(x, y, 3.017, 3.057, 0.07, duplicate(iron), 9);
    pole(x, y, h - 0.009, h + 0.413, 0.188, new M(0xffdaa2, 1.79), 16);
    for (let j = 0; j < 7; j++) {
      pole(x, y, h + 0.058 * j, h + 0.058 * j + 0.043, 0.195, duplicate(cedar), 16);
    }
  }
  let d = new Dice(713316);
  for (let i = 0; i < 6; i++) {
    let x = 248.361 + i * 0.86;
    for (let u of [x + 0.111, x + 0.519]) {
      for (let v of [2.295, 2.554]) {
        f.part(u, u + 0.024, v, v + 0.026, 0.171, 0.571, duplicate(bronze));
      }
    }
    f.part(x - 0.03, x + 0.706, 2.208, 2.277, 0.907, 1.183, duplicate(maple));
    if (i % 2 == 0) {
      f.part(x - 0.029, x + 0.019, 1.693, 2.309, 0.9, 1.261, duplicate(maple));
    }
    if (i != 0 && i != 4) {
      f.part(x + 0.152, x + 0.49, 1.739, 1.974, 0.902, 0.923, duplicate(bronze));
      let p = f.p(x + 0.159, 1.963, 0.923);
      quad(
        p.clone(),
        p.add(X.scale(0.327)),
        p.add(new V(0.327, 0.052, 0.196)),
        p.add(new V(0, 0.052, 0.196)),
        duplicate(iron),
      );
      quad(
        p.add(new V(0.017, -0.003, 0.011)),
        p.add(new V(0.31, -0.003, 0.011)),
        p.add(new V(0.31, 0.043, 0.184)),
        p.add(new V(0.017, 0.043, 0.184)),
        new M(0x9aa8ad, -1.26),
      );
    } else {
      for (let k = 0; k < 4; k++) {
        let l = x + d.sample(0.067, 0.174),
          h = 0.905 + k * 0.029;
        f.part(l, l + 0.159, 1.802, 2.034, h, h + 0.029, new M(d.pick([0x49566d, 0x764431, 0x777052])));
        f.part(l + 0.009, l + 0.152, 1.799, 2.019, h + 0.003, h + 0.026, duplicate(plaster));
      }
    }
  }
  for (let i = 0; i < 3; i++) {
    let a = i * 1.0472 + 0.05 + PI;
    seating(f.p(253.37, 1.321, 0.181), a, a + 1.019);
  }
  f.part(248.143, 252.314, -0.49, -0.437, 0.173, 0.204, new M(0x71695f));
  for (let s of [-1, 1]) {
    let x = 250.23 + s * 2.313;
    f.part(x - 0.012, x + 0.012, -0.567, -0.095, 0.481, 0.58, duplicate(bronze));
    f.part(x - 0.069, x + 0.069, -0.564, -0.096, 0.471, 0.486, duplicate(iron));
    for (let t of [-0.516, -0.143]) {
      f.line(x, t, 0.532, x + s * 0.019, t, 0.532, 0.012, duplicate(pin), 7);
    }
    let j = 257.615 + s * 1.089;
    f.part(j - 0.042, j + 0.042, 0.501, 0.714, 0.158, 2.665, duplicate(iron));
    f.part(257.615 + s * 0.028, j - s * 0.056, 0.567, 0.6, 0.236, 0.378, duplicate(bronze));
    for (let z of [0.409, 1.361, 2.399]) {
      let t = j - 0.063 * s;
      f.part(t - 0.042, t + 0.042, 0.553, 0.619, z, z + 0.113, duplicate(bronze));
      f.line(j, 0.553, z, j, 0.553, z + 0.114, 0.016, duplicate(pin), 7);
    }
  }
  f.part(256.495, 258.733, -0.032, 0.929, 0.144, 0.182, duplicate(pale));
  f.part(256.493, 258.737, 0.498, 0.896, 2.624, 2.861, duplicate(iron));
  f.part(256.507, 258.731, 0.491, 0.517, 2.644, 2.758, duplicate(cedar));
  f.part(256.44, 256.53, -0.624, 0.663, 0.149, 2.862, duplicate(pale));
  f.part(258.716, 258.842, -0.589, 0.669, 0.149, 2.862, duplicate(pale));
}
