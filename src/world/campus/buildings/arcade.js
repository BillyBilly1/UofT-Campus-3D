import { group, M, block } from '../../../engine/geometry/context.js';
import { B, pole, quad } from '../core/geometry.js';
import { duplicate, V, clamp } from '../../../engine/geometry/math.js';
import { label, Dice } from './design.js';
import { Y } from '../../../simulation/campus/coordinates.js';

// At Bancroft both massing records cross the street above pedestrian level.
// The bridge and soffit belong to the building, the paving runs through it.
export function passage() {
  group('Bancroft / covered passage at Huron, public brick way');
  let ash = new M(0xc5ad87, 0.0216),
    white = new M(0xd9ceba, 0.0214),
    steel = new M(0x878681, 0.46),
    frame = new M(0x484d48, 0.29);
  let w = 3.391,
    z = 4.346;
  for (let s of [-1, 1]) {
    let y = -99.151 + w * s;
    B(291.687, y, -0.109, 309.319, y + 0.423 * s, z, duplicate(ash));
    B(291.72, y - 0.069 * s, 0.011, 309.315, y + 0.302 * s, 0.528, new M(0x847967));
    for (let i = 0; i < 4; i++) {
      let x = 292.12 + 5.527 * i;
      B(x - 0.213, y - s * 0.167, 0.012, x + 0.24, y + s * 0.162, z, duplicate(white));
      B(x - 0.234, y - s * 0.186, 0.035, x + 0.262, y + s * 0.179, 0.48, new M(0x857f74));
      B(x - 0.123, y - s * 0.275, 2.704, x + 0.123, y, 3.318, duplicate(frame));
      B(x - 0.064, y - s * 0.286, 2.797, x + 0.064, y - s * 0.266, 3.226, new M(0xffdfa9, 1.75));
    }
    let b = s > 0 ? -89.795 : -106.845;
    B(291.707, y, -0.098, 293.124, b, z, duplicate(ash));
    B(291.621, y, 0.036, 292.02, y + 0.582 * s, z, duplicate(white));
    let e = s > 0 ? -91.815 : -103.479;
    B(307.891, y, -0.026, 309.292, e, z, duplicate(ash));
    B(309.127, y, 0.123, 309.443, y + 0.364 * s, z, duplicate(ash));
    block(291.59, y - 0.131 * s, 309.399, y + 0.554 * s);
    for (let k = 0; k < 4; k++) {
      let t = 292.812 + k * 4.41;
      B(t - 0.773, y - 0.093 * s, 1.211, t + 0.773, y - 0.068 * s, 2.239, duplicate(frame));
      B(t - 0.712, y - 0.101 * s, 1.283, t + 0.711, y - 0.088 * s, 2.175, new M(0x59696a, 0.51));
      for (let h of [0.482, 1.133, 2.318]) {
        B(t - 1.152, y - 0.076 * s, h, t + 1.155, y - 0.011 * s, h + 0.061, duplicate(white));
      }
    }
  }
  B(291.676, -106.86, z - 0.026, 309.345, -91.769, z + 0.314, duplicate(white));
  for (let i = 0; i < 6; i++) {
    let x = 291.92 + 3.378 * i;
    B(x - 0.086, -102.63, z - 0.159, x + 0.083, -95.691, z, new M(0x9c9281));
    B(x + 0.133, -100.527, z - 0.114, x + 0.222, -97.784, z, new M(0xffe7bf, 1.73));
  }
  for (let s of [-1, 1]) {
    let x = s > 0 ? 309.361 : 291.609;
    B(x, -102.61, 3.917, x - s * 0.154, -95.683, 4.694, duplicate(white));
    label('BANCROFT AVENUE', new V(x + s * 0.009, -99.133, 4.274), Y.scale(s), 3.985, 0.241, 0.031, duplicate(frame));
  }
  for (let x of [290.99, 310.12]) {
    for (let t of [-2.735, 2.735]) {
      let y = -99.18 + t;
      pole(x, y, 0.017, 0.964, 0.087, duplicate(steel), 10);
      pole(x, y, 0.763, 0.842, 0.089, new M(0xe7bc54, 0.28), 10);
      block(x - 0.083, y - 0.083, x + 0.083, y + 0.083);
    }
  }
  let dye = new Dice(871912);
  let L = 111.648,
    H = 3.204,
    unit = 0.10516;
  let vertex = (a, b) => {
    return new V(203.1 + a, -99.637 + b + 0.00505 * a, 0.0234);
  };
  for (let i = -23; i < 786; i++) {
    for (let j = i - 49; j < i + 49; j++) {
      let k = (i - j + 512) % 4;
      if (k != 0 && k != 3) {
        continue;
      }
      let x = (i + j) * unit * 0.70710678,
        y = (i - j) * unit * 0.70710678;
      if (x < -0.331 || x > L || Math.abs(y) > H + 0.331) {
        continue;
      }
      let u = (unit * (k == 0 ? 2 : 1) - 0.0052) * 0.70710678,
        v = (unit * (k == 0 ? 1 : 2) - 0.0052) * 0.70710678;
      let p = (x, y) => {
        return vertex(clamp(x, 0.0, L), clamp(y, -H, H));
      };
      let a = p(x, y),
        b = p(x + v, y - v),
        c = p(x + v + u, y - v + u),
        d = p(x + u, y + u);
      if (c.x - a.x < 0.004 || d.y - b.y < 0.004) {
        continue;
      }
      let col = dye.tint(dye.pick([0x9a8372, 0x957d6c, 0x927e71, 0x9f8c79, 0x977e6b]), 0.069);
      if (b.sub(a).cross(c.sub(a)).z < 0.000003) {
        quad(a.clone(), c.clone(), d.clone(), d.clone(), new M(col, 0.0214));
      } else {
        if (c.sub(a).cross(d.sub(a)).z < 0.000003) {
          quad(a.clone(), b.clone(), c.clone(), c.clone(), new M(col, 0.0214));
        } else {
          quad(a.clone(), b.clone(), c.clone(), d.clone(), new M(col, 0.0214));
        }
      }
    }
  }
}
