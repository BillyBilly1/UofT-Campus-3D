import { M, group } from '../../../engine/geometry/context.js';
import { tile, B, pole } from '../core/geometry.js';
import { duplicate, V } from '../../../engine/geometry/math.js';
import { glazing, upperPane } from './interiors.js';
import { Dice, place, Wall, hedge, slabs } from './design.js';
import { Y } from '../../../simulation/campus/coordinates.js';
import { spadina, axis } from '../../../simulation/campus/plan.js';
import { campusLawn } from '../landscape/turf.js';

export function westWingWindow(f, a, b, z, h, n, r) {
  let sash = new M(0x372f2c, 0.286),
    seal = new M(0x212329, 0.116);
  f.part(a - 0.138, b + 0.138, -0.263, 0.016, z - 0.173, z - 0.044, tile('grit', 2.2, 0xb9b1a5));
  f.part(a - 0.071, b + 0.069, -0.094, 0.017, h, h + 0.087, new M(0x4a3936));
  f.part(a - 0.049, b + 0.049, -0.221, -0.015, z - 0.039, h + 0.009, duplicate(seal));
  let pitch = (b - a) / n;
  for (let j = 0; j < n; j++) {
    let l = a + j * pitch + 0.027,
      t = l + pitch - 0.049;
    let shade = r.pick([0xa59987, 0x85776c, 0x9b9080, 0x7b7063, 0x65584f]);
    f.panel(l, t, -0.226, z, h, r.sample() < 0.142 ? new M(0xae9367, -1.361) : new M(0x24282b, 0.187));
    let high = h - r.sample(0.05, h - z - 0.181);
    if (r.sample() > 0.24) {
      f.panel(l, t, -0.234, high, h, new M(shade));
      f.panel(l, t, -0.239, high, high + 0.024, new M(0x4c4b42));
      for (let i = 1; i < 24 && high + 0.044 * i < h; i++) {
        f.panel(l, t, -0.237, high + 0.044 * i - 0.009, high + 0.044 * i, new M(r.tint(shade, 0.127)));
      }
    }
    f.panel(l, t, -0.254, z, h, glazing(upperPane));
    f.part(l - 0.055, l + 0.005, -0.278, -0.016, z - 0.024, h + 0.015, duplicate(sash));
  }
  for (let t of [z - 0.022, h - 0.039]) {
    f.part(a - 0.029, b + 0.038, -0.274, -0.126, t, t + 0.063, duplicate(sash));
  }
  f.part(b - 0.027, b + 0.043, -0.277, -0.012, z - 0.015, h + 0.01, duplicate(sash));
  if (h - z > 1.22) {
    f.part(a, b, -0.281, -0.208, z + 0.297, z + 0.338, duplicate(sash));
  }
}

export function wastePipe(f, x, top) {
  let bronze = new M(0x49433d, 0.191);
  f.line(x, -0.107, 0.29, x, -0.107, top, 0.065, duplicate(bronze), 9);
  for (let z = 0.673; z < top; z += 2.513) {
    f.part(x - 0.068, x + 0.068, -0.118, 0.01, z, z + 0.062, new M(0x343433));
    f.line(x, -0.107, z, x, -0.107, z + 0.062, 0.074, new M(0x5b5752, 0.246), 9);
  }
  f.line(x, -0.107, 0.304, x, -0.327, 0.184, 0.067, duplicate(bronze), 8);
}

export function westWingBuild() {
  group('New College / Spadina-facing returns');
  let d = new Dice(1541686);
  place(new V(175.2, 39.7, 0), Y.scale(-1), () => {
    let f = new Wall(0, 1);
    let cement = tile('grit', 2.12, 0xb9aea8);
    f.part(0, 24.03, -0.171, 0.482, 14.471, 14.693, new M(0x635d5c, 0.23));
    f.part(10.47, 24.027, -0.091, 0.046, 0.093, 0.617, duplicate(cement));
    for (let i = 0; i < 7; i++) {
      for (let j = i < 3 ? 2 : 0; j < 4; j++) {
        let l = i < 3 ? 0.719 + 3.17 * i : 11.013 + 3.152 * (i - 3);
        let z = 1.733 + 3.11 * j;
        if (i < 3 && j == 2) {
          z = 8.54;
        }
        westWingWindow(f, l, l + 1.786, z, z + 1.361, 2, d);
      }
    }
    for (let i = 0; i < 5; i++) {
      let l = 10.664 + 3.132 * i;
      f.part(l, l + 0.021, -0.025, 0.013, 1.1, 14.446, new M(0x512d29));
    }
    wastePipe(f, 23.583, 14.579);
    f.part(20.14, 22.69, -0.169, 0.016, 0.795, 1.24, new M(0x423838));
    for (let j = 0; j < 7; j++) {
      let t = 0.836 + j * 0.054;
      f.part(20.192, 22.641, -0.206, -0.118, t, t + 0.024, new M(0x645c56, 0.322));
    }
  });
  place(new V(172.57, 67.71, 0), Y.scale(-1), () => {
    let f = new Wall(0, 1);
    let trim = tile('grit', 2.39, 0xbfb0a3);
    f.part(0, 38.48, -0.184, 0.651, 7.939, 8.119, new M(0x78706b, 0.317));
    f.part(0, 38.48, -0.075, 0.034, 0.098, 0.623, trim);
    for (let i = 0; i < 6; i++) {
      let a = 0.293 + 6.298 * i;
      f.part(a, a + 0.171, -0.081, 0.03, 0.62, 7.958, tile('wine', 3.1, 0xae9787));
      westWingWindow(f, a + 0.336, a + 5.939, 5.197, 6.812, 5, d);
      if (i == 1 || i == 4) {
        f.part(a + 1.87, a + 4.808, -0.087, 0.044, 1.039, 2.933, new M(0x363234));
        for (let j = 0; j < 18; j++) {
          f.part(a + 1.934, a + 4.731, -0.146, -0.052, 1.089 + j * 0.097, 1.135 + j * 0.097, new M(0x696565, 0.231));
        }
      } else {
        if (i != 2) {
          westWingWindow(f, a + 1.916, a + 5.696, 2.112, 2.96, 4, d);
        }
      }
    }
    for (let x of [0.877, 19.423, 37.916]) {
      wastePipe(f, x, 8.006);
    }
    f.part(14.179, 16.722, -0.112, 0.018, 0.124, 2.796, new M(0x473f3b));
    for (let l of [14.238, 15.427]) {
      f.part(l, l + 1.157, -0.184, -0.047, 0.141, 2.727, new M(0x5a514a, 0.227));
      f.part(l + 0.042, l + 1.117, -0.193, -0.116, 0.239, 2.66, new M(0x5e554f, 0.173));
      f.part(l + 0.836, l + 0.971, -0.227, -0.189, 0.811, 1.176, new M(0x918c7f, 0.391));
    }
    f.part(13.912, 16.966, -1.161, 0.066, 2.937, 3.095, new M(0x585654, 0.31));
    f.part(13.881, 16.985, -1.201, -1.154, 2.892, 3.101, new M(0x494647));
    f.panel(14.988, 15.946, -0.248, 2.764, 2.833, new M(0xffe6ba, 1.32));
  });
  B(172.522, 29.146, 7.952, 175.292, 29.753, 8.115, new M(0x736c6b));
  B(172.539, 29.145, 0.086, 175.213, 29.291, 0.623, tile('grit', 2.2, 0xbfb0a3));
  let edge = spadina + 16;
  B(edge, 14.986, 0.064, 175.23, 29.225, 0.122, new M(0x54672e, -0.693));
  B(edge, 29.225, 0.063, 172.61, 68.001, 0.122, new M(0x4c5f2d, -0.693));
  // #93, 63–80 s. The raised grass meets the Spadina sidewalk, and
  // covers a remnant of the old north–south paving in the survey.
  B(edge, -64.734, 0.06, 166.52, -23.42, 0.178, new M(0x536530, -0.693));
  B(edge, -66.943, 0.06, 163.529, -64.725, 0.141, new M(0x536530, -0.693));
  campusLawn(edge, 170.836, 14.99 - axis(edge), 50.745 - axis(170.836), 0.135);
  campusLawn(170.836, 173.464, 14.99 - axis(edge), 29.032 - axis(173.464), 0.135);
  campusLawn(edge, 170.836, 53.75 - axis(edge), 63.782 - axis(edge), 0.135);
  campusLawn(edge, 165.3, -63.14 - axis(165.3), -23.51 - axis(edge), 0.189);
  B(edge, -23.42, 0.058, 160.749, -8.54, 0.132, tile('sidewalk', 2.1, 0xb8b5ad));
  for (let y of [15.601, 23.17, 32.648, 41.283, 56.971, 62.2]) {
    let x = y > 29 ? 171.673 : 174.273;
    let length = y == 23.17 ? 3.56 : y == 15.601 ? 5.24 : 4.026;
    B(x - 0.625, y - 0.041, 0.102, x + 0.728, y + length + 0.041, 0.182, new M(0x413126));
    B(x - 0.672, y - 0.086, 0.127, x - 0.587, y + length + 0.071, 0.213, tile('grit', 1.91, 0xa59e8f));
    hedge(
      new V(x, y, 0.177),
      new V(x, y + length, 0.177),
      1.062,
      d.sample(0.633, 0.944),
      d.pick([0x3b561f, 0x4d6a20, 0x6b7f28]),
      17,
    );
  }
  slabs(edge, 172.482, 50.853, 53.547, 0.147, 1.282, 1.34, 0xb0aaa3);
  for (let y of [51.391, 53.029]) {
    pole(170.348, y, 0.132, 0.851, 0.076, new M(0x454646, 0.307), 8);
  }
}
