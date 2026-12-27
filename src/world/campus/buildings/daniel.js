import { southElevation } from './circle-west-daniel.js';
import { passageWall, vault } from './daniel-passage.js';
import { Wall, Dice, place, slabs, hedge } from './design.js';
import { M, group, block } from '../../../engine/geometry/context.js';
import { soffit, campusBronze } from './college.js';
import { tile, face, quad, pole, cream, box, PI, rod, B } from '../core/geometry.js';
import { X, Y, Z } from '../../../simulation/campus/coordinates.js';
import { V, duplicate } from '../../../engine/geometry/math.js';
import { oval } from '../core/shapes.js';
import { clubTurned } from './faculty.js';

export const centre = 43.8;

export const danielWest = new Wall(0, -1);

export const ashlar = 0xc5b5a2;

export const clay = 0xac9379;

export const offwhite = 0xdbd6c9;

export function danielLight(x, z, top, span, d, attic, r) {
  let f = danielWest;
  let a = x - span * 0.5,
    b = a + span;
  if (attic) {
    f.part(a - 0.13, b + 0.13, d - 0.042, d + 1.22, z - 0.13, top + 0.112, new M(0x64675f, 0.246));
    f.part(a - 0.164, b + 0.164, d - 0.136, d + 1.22, top + 0.113, top + 0.19, new M(0x55554e));
  }
  f.part(a - 0.093, b + 0.093, d - 0.111, d + 0.276, z - 0.091, z + 0.014, new M(r.tint(ashlar, 0.074)));
  f.part(a - 0.048, b + 0.048, d - 0.071, d + 0.097, z - 0.119, z - 0.091, new M(0x948374));
  for (let k of [a, b]) {
    f.part(k - 0.036, k + 0.032, d + 0.016, d + 0.194, z, top, new M(0x8f785e));
  }
  if (!attic) {
    for (let k = -5; k <= 5; k++) {
      let u = (span + 0.063) / 11;
      f.part(
        x + u * (k - 0.48),
        x + u * (k + 0.48),
        d + 0.004,
        d + 0.208,
        top,
        top + 0.212,
        new M(r.tint(0xab8e6e, 0.134)),
      );
    }
  }
  f.glass(a, b, d + 0.155, z, top, 1, 0.058, offwhite, true);
  let m = (top + z) * 0.5;
  f.part(a + 0.046, b - 0.053, d + 0.09, d + 0.147, m - 0.024, m + 0.023, new M(offwhite));
  for (let k of [0.336, 0.665]) {
    f.part(a + span * k - 0.008, a + span * k + 0.008, d + 0.132, d + 0.152, m, top - 0.052, new M(offwhite));
  }
  f.part(a + 0.043, b - 0.043, d + 0.131, d + 0.146, (top + m) * 0.5 - 0.01, (top + m) * 0.5 + 0.013, new M(offwhite));
  let q = r.sample();
  let blind = r.pick([0x80725f, 0x796450, 0x554837, 0x7d7869, 0xac9883]);
  if (q < 0.75) {
    let stop = z + (top - z) * (0.2 + q);
    f.part(a, b, d + 0.28, d + 0.32, stop, top, new M(blind));
    f.part(a, b, d + 0.264, d + 0.325, stop - 0.021, stop + 0.014, new M(0x534d45));
  }
  if (!attic && q > 0.764) {
    soffit(f.p(x, 1.2, top - 0.109), 0.71, 0.238);
  }
}

export function facade(a, b, count, north) {
  let r = new Dice((34948 + ((50 + a) >>> 0)) >>> 0);
  let f = danielWest;
  let pitch = (b - a) / count;
  // The part of this return facing the south lane now has glazing and rooms.
  f.part(north ? a : 0.441, b, 2.66, 11.934, 0.106, 8.13, new M(0x55483c));
  f.part(a, b, 0.016, 2.67, 0.06, 1.454, tile('buff', 2.4, 0xb4a396));
  f.bond(a, b, 0.245, 1.454, -0.013, 0x9e8267);
  f.part(a, b, -0.065, 2.67, 1.285, 1.365, new M(0x9b8067));
  for (let z of [3.357, 6.633]) {
    f.part(a, b, 0.017, 2.69, z, z + 1.438, tile('buff', 2.4, 0xc7b198));
    f.bond(a, b, z, z + 1.438, -0.013, clay);
    f.part(a, b, 0.217, 3.02, z + 0.525, z + 0.684, new M(0x9b8e82));
  }
  for (let j = 0; j < count; j++) {
    let l = a + j * pitch,
      x = l + 0.5 * pitch,
      h = l + pitch;
    let door = (!north && j == 6) || (north && j == count - 4);
    for (let floor = 0; floor < 2; ++floor) {
      let z = floor ? 4.795 : 1.454,
        top = floor ? 6.633 : 3.357;
      let radius = door && floor == 0 ? 0.521 : 0.514;
      for (let side of [-1, 1]) {
        let u = x + side * pitch * 0.5,
          t = x + side * radius;
        f.part(u, t, 0.016, 1.028, z, top, new M(0x8f7860));
        f.bond(Math.min(u, t), Math.max(u, t), z, top, -0.013, clay);
      }
      if (door && floor == 0) {
        f.part(x - radius, x + radius, -0.018, 0.18, 0.392, top, new M(0x4a3e37));
        f.frame(x - 0.574, x + 0.574, -0.113, 0.091, 0.29, top, 0.078, new M(offwhite));
        for (let k = -1; k < 2; k++) {
          for (let i = 0; i < 4; ++i) {
            let shift = k * 0.302,
              zz = 0.57 + i * 0.637;
            f.frame(x + shift - 0.124, x + shift + 0.124, -0.058, -0.013, zz, zz + 0.552, 0.023, new M(0x251f1c));
          }
        }
        f.line(x + 0.39, -0.064, 1.35, x + 0.39, -0.185, 1.35, 0.035, new M(0xb5985f, 0.56));
        for (let i = 0; i < 3; i++) {
          f.part(x - 0.74, x + 0.74, -0.331 * (3 - i), 0.11, 0.212, 0.297 + i * 0.101, new M(ashlar));
        }
      } else {
        danielLight(x, z, top, radius * 2, 0, false, r);
      }
    }
    if (j % 2 == 0) {
      let u = l + 0.14;
      f.part(u - 0.041, u + 0.047, 0.059, 1.463, 1.368, 7.71, new M(0x716056));
    }
    if (j > 0 && j % 5 == 0) {
      f.line(l, -0.069, 0.275, l, -0.069, 7.924, 0.046, new M(0x715543, 0.314), 7);
    }
    if (j > 0 && j < count - 1) {
      danielLight(x, 8.512, 10.31, 0.915, -0.008, true, r);
    }
  }
  for (let [z, rad] of [
    [7.45, 0.051],
    [7.62, 0.134],
    [7.73, 0.107],
    [7.885, 0.227],
    [8.01, 0.264],
  ]) {
    f.part(a, b, -rad, 1, z, z + 0.158, new M(r.tint(0xc3ae90, 0.085)));
  }
  for (let j = 0; j < 18; j++) {
    let p = (k) => {
      return f.p(a, 0.021 + k * 0.084, 8.142 + k * 0.176);
    };
    let base = p(j),
      hi = p(j + 1);
    hi.y -= 0.014;
    face(base.clone(), X.scale(b - a), hi.sub(base), new M(r.tint(0x515950, 0.064), 0.224));
    face(base.clone(), X.scale(b - a), Y.scale(-0.065), new M(0x383e3a));
  }
  f.part(north ? a : 0.719, b, 1.5, 10.54, 8.12, 11.35, new M(0x57514b));
  f.part(north ? a : 0.719, b, 1.43, 10.62, 11.35, 11.443, new M(0x855644, 0.211));
  for (let x of [a + 0.239, b - 0.236]) {
    f.part(x - 0.228, x + 0.234, 0.009, !north && x < a + 1 ? 2.698 : 10.69, 0.186, 8.04, tile('buff', 2.41, 0xb29e8a));
  }
  for (let x of [a + 2.49, b - 2.5]) {
    f.part(x - 0.44, x + 0.44, 1.847, 2.61, 10.78, 12.75, tile('buff', 2.41, 0xa99273));
    f.part(x - 0.523, x + 0.523, 1.75, 2.69, 12.7, 12.882, new M(0x665b4f));
  }
}

export function danielTower() {
  group('University College / Sir Daniel Wilson · arched passage');
  let f = danielWest;
  let c = centre,
    a = c - 5.77,
    b = c + 5.77;
  let r = new Dice(12488);
  for (let side of [-1, 1]) {
    let l = side < 0 ? a : c + 1.53,
      h = side < 0 ? c - 1.53 : b;
    passageWall(f, c, side, l, h);
    f.bond(l, h, 0.428, 0.935, -0.197, 0x92795f);
    f.part(l, h, -0.198, 0.018, 0.933, 1.044, new M(0xb39d84));
    f.bond(l, h, 1.071, 4.807, -0.178, clay, 0.222, 0.075);
    let x = c + side * 3.435;
    f.part(x - 0.582, x + 0.582, -0.216, 0.24, 0.635, 3.194, new M(0x312b29));
    f.frame(x - 0.644, x + 0.644, -0.272, 0.021, 0.636, 3.254, 0.066, new M(offwhite));
    for (let j = 0; j < 2; j++) {
      let shift = j ? 0.261 : -0.261;
      f.frame(x + shift - 0.218, x + shift + 0.218, -0.241, -0.218, 0.935, 2.914, 0.038, new M(0x211c1a));
    }
    f.line(x + 0.41, -0.246, 1.551, x + 0.41, -0.348, 1.551, 0.044, new M(0x9c8149, 0.61));
    f.part(x - 0.813, x + 0.813, -0.592, 0, 0.607, 0.661, new M(0xaf9e87));
  }
  f.part(a, b, 3.12, 11.982, 4.81, 11.34, tile('buff', 2.06, 0xb7a18d));
  f.part(a, b, -0.162, 3.25, 4.81, 4.949, new M(clay));
  f.bond(a, b, 4.811, 4.949, -0.18, clay);
  for (let i = 0; i < 25; i++) {
    let t = i / 25,
      u = (i + 1) / 25;
    let soff = (t, d, r) => {
      let k = (t - 0.5) * 1.402;
      return f.p(c + (2.372 + r) * Math.sin(k), d, 1.973 + (2.372 + r) * Math.cos(k));
    };
    let p = soff(t, -0.18, 0),
      q = soff(u, -0.18, 0),
      h = soff(t, -0.18, 0.247),
      k = soff(u, -0.18, 0.247);
    quad(p.clone(), q.clone(), soff(u, 11.98, 0), soff(t, 11.98, 0), new M(0x77634e));
    quad(p.clone(), q.clone(), k.clone(), h.clone(), new M(r.tint(0xb29270, 0.16)));
    quad(h.clone(), k.clone(), f.p(k.x, -0.18, 4.81), f.p(h.x, -0.18, 4.81), new M(clay));
    quad(soff(t, 11.98, 0), soff(u, 11.98, 0), f.p(q.x, 11.98, 4.81), f.p(p.x, 11.98, 4.81), new M(0xa29077));
  }
  for (let j = -1; j <= 1; j++) {
    let x = c + 3.431 * j;
    f.part(x - 1.71, x - 0.624, -0.168, 1.035, 4.948, 7.242, tile('buff', 2.38, 0xbca283));
    f.part(x + 0.624, x + 1.71, -0.168, 1.035, 4.948, 7.242, tile('buff', 2.38, 0xbca283));
    f.bond(x - 1.716, x - 0.624, 4.948, 7.242, -0.186, clay);
    f.bond(x + 0.624, x + 1.716, 4.948, 7.242, -0.186, clay);
    danielLight(x, 4.949, 7.242, 1.248, -0.179, false, r);
    f.part(x - 0.081, x + 0.081, -0.218, 0.012, 7.242, 7.611, new M(0xc4b49f));
    for (let k = -8; k <= 8; k++) {
      let p = x + k * 0.074,
        z = 7.955 + 0.257 * Math.pow(k / 8, 2);
      oval(f.p(p, -0.209, z), new V(0.083, 0.055, 0.069), new M(r.tint(0xb29f88, 0.18)), 5, 3);
    }
  }
  for (let side of [-1, 1]) {
    f.part(c + 5.134 * side, c + 5.771 * side, -0.167, 1.22, 4.948, 8.83, new M(clay));
  }
  f.part(a, b, -0.173, 3.247, 7.242, 8.88, new M(clay));
  f.bond(a, b, 7.242, 8.59, -0.189, clay);
  f.part(a, b, -0.278, 3.184, 8.578, 8.695, new M(0xa9977e));
  f.part(a, b, -0.349, 3.171, 8.695, 8.835, new M(0xc7b79e));
  f.part(a, b, -0.37, 3.159, 8.836, 8.965, new M(0x69594a, 0.35));
  for (let side of [-1, 1]) {
    let p = f.p(c + side * 5.88, -0.25, 8.96),
      q = f.p(c, -0.25, 11.432);
    quad(p.clone(), q.clone(), f.p(c, -0.25, 8.96), f.p(c, -0.25, 8.96), new M(0xb29773));
    face(p.add(Y.scale(0.155)), q.sub(p), Y.scale(-3.638), new M(0x605b51));
    face(p.add(Y.scale(0.153)), q.sub(p), Z.scale(0.146), new M(0xc7b695));
    face(p.add(Y.scale(0.101)).sub(Z.scale(0.083)), q.sub(p), Z.scale(0.085), new M(0x938373));
  }
  vault(f, c);
  for (let d of [2.047, 5.96, 9.882]) {
    f.line(c, d, 3.891, c, d, 4.345, 0.017, new M(campusBronze));
    pole(c, -d, 3.863, 3.957, 0.192, new M(campusBronze));
    pole(c, -d, 3.644, 3.872, 0.119, new M(0xffc381, 2.35));
    pole(c, -d, 3.616, 3.665, 0.156, new M(campusBronze));
  }
  slabs(c - 1.542, c + 1.542, -12.1, -0.754, 0.635, 0.748, 0.866, 0x998d7e);
  f.part(c - 0.186, c + 0.186, -0.209, -0.17, 4.624, 4.811, new M(0x242526));
  f.text('73', c, -0.212, 4.712, 0.184, 0.129, 0.005, new M(cream));
}

export function danielLantern() {
  group('University College / patinated cupola');
  let copper = new M(0x528175, 0.315),
    crest = new M(0x476b5f, 0.381);
  let m = new V(centre, -5.88, 0);
  let trim = (width, z, top, paint) => {
    box(m.sub(new V(width, width, 0)).add(Z.scale(z)), m.add(new V(width, width, top)), paint);
  };
  trim(1.987, 11.219, 12.681, tile('buff', 2.12, 0xb49b7e));
  trim(2.084, 12.6, 12.933, new M(0xbeb1a2));
  trim(2.176, 12.923, 13.071, duplicate(crest));
  trim(1.746, 13.068, 15.696, new M(0x9b8e7c));
  for (let j = 0; j < 4; j++) {
    let a = j * PI * 0.5;
    let u = new V(Math.cos(a), Math.sin(a), 0),
      w = u.cross(Z);
    let p = m.add(w.scale(1.763)).add(Z.scale(14.331));
    for (let side of [-1, 1]) {
      let pos = m.add(w.scale(1.771)).add(u.scale(side * 1.481));
      clubTurned(pos.x, pos.y, 13.016, 1, new M(0xdfcfb1), [
        [0, 0.22],
        [0.153, 0.22],
        [0.187, 0.17],
        [0.227, 0.18],
        [0.28, 0.15],
        [2.25, 0.129],
        [2.291, 0.172],
        [2.331, 0.154],
        [2.411, 0.207],
        [2.507, 0.218],
      ]);
    }
    rod(p.clone(), p.add(w.scale(0.036)), 0.909, new M(0x473e31), 36);
    rod(p.add(w.scale(0.041)), p.add(w.scale(0.055)), 0.845, new M(0xdad0b6), 36);
    for (let i = 0; i < 12; i++) {
      let t = (i * PI) / 6;
      let k = u.scale(Math.sin(t)).add(Z.scale(Math.cos(t)));
      rod(
        p.add(w.scale(0.061)).add(k.scale(0.66)),
        p.add(w.scale(0.061)).add(k.scale(0.786)),
        0.029,
        new M(0x443c2f),
        4,
      );
    }
    rod(
      p.add(w.scale(0.072)),
      p.add(w.scale(0.072)).sub(u.scale(0.453)).add(Z.scale(0.283)),
      0.035,
      new M(0x2c302d),
      6,
    );
    rod(
      p.add(w.scale(0.086)),
      p.add(w.scale(0.086)).add(u.scale(0.332)).add(Z.scale(0.555)),
      0.022,
      new M(0x2c302d),
      6,
    );
  }
  trim(1.841, 15.564, 15.783, new M(0xdbc8ae));
  trim(2.072, 15.774, 15.885, new M(0xb69d80));
  trim(2.135, 15.885, 16.025, duplicate(crest));
  clubTurned(
    m.x,
    m.y,
    16,
    1,
    duplicate(copper),
    [
      [0, 2.017],
      [0.091, 2.092],
      [0.181, 1.97],
      [0.47, 1.765],
      [0.867, 1.587],
      [1.311, 1.171],
      [1.55, 0.581],
      [1.636, 0.205],
      [1.76, 0.203],
      [1.819, 0.113],
      [1.896, 0.101],
    ],
    40,
  );
  for (let i = 0; i < 16; i++) {
    let a = i * PI * 0.125;
    let k = new V(Math.cos(a), Math.sin(a), 0),
      p = m.add(k.scale(2.091)).add(Z.scale(16.105));
    for (let [h, r] of [
      [0.181, 1.986],
      [0.47, 1.778],
      [0.867, 1.6],
      [1.311, 1.184],
      [1.55, 0.595],
      [1.636, 0.223],
    ]) {
      let q = m.add(k.scale(r)).add(Z.scale(16 + h));
      rod(p.clone(), q.clone(), 0.019, duplicate(crest), 5);
      p = q;
    }
  }
  pole(m.x, m.y, 17.77, 19.093, 0.053, duplicate(crest));
  oval(m.add(Z.scale(18.028)), new V(0.184, 0.184, 0.181), new M(0x987038, 0.472), 14);
}

export function danielBuild() {
  group('University College / Sir Daniel Wilson Residence · two dormitory wings');
  southElevation();
  place(new V(479.732, 0, 0), Y.clone(), () => {
    facade(-2, 38.03, 14, false);
    facade(49.57, 89.82, 14, true);
    danielTower();
    danielLantern();
    let f = danielWest;
    // Leave the depth of the new rooms on the south side of the wing.
    f.part(0.441, 10.179, 11.59, 64.35, 0.128, 8.11, tile('buff', 2.44, 0xb59979));
    f.part(0.719, 8.523, 11.74, 63.43, 8.109, 11.311, new M(0x625b52));
    f.part(77.914, 89.931, 11.72, 62.53, 0.144, 8.097, tile('buff', 2.61, 0xafa088));
    for (let s of [1, -1]) {
      for (let k = 0; k < 14; k++) {
        for (let j = 0; j < 2; j++) {
          let x = s > 0 ? 10.23 : 77.87,
            y = -14.69 - 3.254 * k,
            z = 1.398 + j * 3.274;
          B(x, y - 0.496, z, x + s * 0.06, y + 0.496, z + 1.7, new M(0x383834, 0.31));
          B(x, y - 0.622, z - 0.119, x + s * 0.128, y + 0.622, z, new M(0xbaa68b));
        }
      }
    }
  });
  block(479.46, 36.12, 491.714, centre - 1.53);
  block(479.46, centre + 1.53, 491.714, 51.16);
  block(479.716, 87.31, 491.714, 89.82);
  group('St George / University College courtyard');
  B(479.32, -2.04, 0.073, 506.32, 91.002, 0.21, new M(0x506736, -0.702));
  B(479.85, -11.02, 0.058, 529.41, -2.031, 0.14, tile('sidewalk', 2.638, 0xad9b85));
  for (let x of [501.98, 506.73, 511.984, 517.81]) {
    for (let s of [1, -1]) {
      let y = centre + s * 4.86;
      hedge(new V(x - 2.81, y, 0.613), new V(x + 2.013, y, 0.613), 1.8, 0.729, 0x466330, 39);
    }
  }
  group('St George / blue enamel identification');
  let s = new Wall(0, -1);
  place(new V(472.21, 34.7, 0), Y.clone(), () => {
    s.part(-0.644, 0.644, -0.037, 0.023, 0.715, 1.921, new M(0x142852, 0.283));
    s.text('73', 0.397, -0.039, 1.744, 0.154, 0.129, 0.003, new M(offwhite));
    s.text('St George St', 0.323, -0.039, 1.622, 0.3, 0.046, 0.003, new M(offwhite));
    s.text('University of', -0.343, -0.039, 1.808, 0.357, 0.04, 0.004, new M(offwhite));
    s.text('TORONTO', -0.342, -0.039, 1.747, 0.354, 0.048, 0.003, new M(offwhite));
    s.text('Sir Daniel Wilson', 0.051, -0.039, 1.332, 1.026, 0.083, 0.003, new M(offwhite));
    s.text('Residence', 0.238, -0.039, 1.216, 0.647, 0.083, 0.003, new M(offwhite));
    for (let h of [0.772, 1.877]) {
      for (let k of [-0.589, 0.589]) {
        s.line(k, -0.04, h, k, -0.045, h, 0.009, new M(0x9c998a, 0.45));
      }
    }
  });
}
