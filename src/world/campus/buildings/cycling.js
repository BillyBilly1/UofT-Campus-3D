import { place, label } from './design.js';
import { M, block } from '../../../engine/geometry/context.js';
import { pole, rod, PI, B, silver, quad, iron2 } from '../core/geometry.js';
import { duplicate, V } from '../../../engine/geometry/math.js';
import { X, Z } from '../../../simulation/campus/coordinates.js';
import { southStrip } from './campus.js';
import { edge } from '../../../simulation/campus/paths.js';
import { ramps } from '../../../simulation/campus/plan.js';

// Street fittings in local coordinates. All dimensions are in metres.
export function postAndRing(p, axis) {
  place(p.clone(), axis.clone(), () => {
    let metal = new M(0x898f90, 0.58),
      cast = new M(0x656968, 0.33);
    pole(0, 0, -0.007, 0.036, 0.112, duplicate(cast), 14);
    pole(0, 0, 0.004, 0.881, 0.038, metal, 12);
    rod(new V(0, 0, 0.863), new V(0, 0, 0.893), 0.045, duplicate(cast), 14, 0.039);
    for (let j = 0; j < 24; j++) {
      let rim = (k) => {
        return new V(0.287 * Math.cos((k * PI) / 12), -0.041, 0.555 + 0.287 * Math.sin((k * PI) / 12));
      };
      rod(rim(j), rim(j + 1), 0.023, metal, 7);
    }
    for (let z of [0.272, 0.836]) {
      B(-0.058, -0.062, z - 0.037, 0.058, 0.043, z + 0.037, duplicate(cast));
      for (let s of [1, -1]) {
        rod(new V(0.031 * s, -0.071, z), new V(0.031 * s, -0.059, z), 0.014, new M(silver), 6);
      }
    }
  });
}

export function streetBin(p, axis) {
  place(p.clone(), axis.clone(), () => {
    let green = new M(0x454c45, 0.0219),
      trim = new M(0x252a2a, 0.16),
      rim = new M(0x777f7b, 0.39);
    B(-0.379, -0.26, 0.017, 0.379, 0.267, 0.891, duplicate(green));
    B(-0.384, -0.265, 0.019, 0.385, 0.268, 0.089, trim);
    for (let j = -3; j <= 3; j++) {
      B(j * 0.109 - 0.011, -0.272, 0.113, j * 0.109 + 0.011, -0.26, 0.81, new M(0x383f39));
    }
    for (let s of [-1, 1]) {
      B(s * 0.373, -0.26, 0.68, s * 0.421, 0.263, 1.046, duplicate(green));
      B(s * 0.38, -0.206, 0.124, s * 0.387, 0.191, 0.589, trim);
      let x = s * 0.196;
      B(x - 0.182, -0.269, 0.711, x + 0.184, -0.26, 0.991, trim);
      B(x - 0.16, -0.274, 0.758, x + 0.16, -0.266, 0.927, new M(0x171b1c));
      B(x - 0.149, -0.282, 0.755, x + 0.146, -0.27, 0.798, duplicate(rim));
      B(x - 0.132, -0.276, 0.596, x + 0.132, -0.268, 0.686, new M(s > 0 ? 0x285783 : 0x27282a));
      label(s > 0 ? 'RECYCLE' : 'LITTER', new V(x, -0.279, 0.642), X.clone(), 0.218, 0.035, 0.004, new M(0xe5e3dc));
      B(x - 0.092, -0.371, 0.059, x + 0.091, -0.256, 0.107, trim);
    }
    for (let i = -4; i < 4; i++) {
      let q = (x, y) => {
        return new V(x, y, 1.093 - y * y * 1.095);
      };
      let a = i * 0.082,
        b = a + 0.082;
      quad(q(-0.43, a), q(0.43, a), q(0.43, b), q(-0.43, b), trim);
      for (let x of [-0.43, 0.43]) {
        quad(q(x, a), q(x, b), new V(x, b, 0.961), new V(x, a, 0.961), duplicate(green));
      }
    }
  });
}

export function cycleStamp(p, axis) {
  let ink = new M(0xd5d1c0, 0.0219);
  place(p.clone(), axis.clone(), () => {
    let paint = (a, b, x, y, width = 0.051) => {
      southStrip(new V(a, b, 0), new V(x, y, 0), width, ink);
    };
    for (let x of [-0.512, 0.512]) {
      for (let i = 0; i < 16; i++) {
        let wheel = (j) => {
          return new V(x + Math.cos(j * PI * 0.125) * 0.282, 0.207 * Math.sin(j * PI * 0.125), 0);
        };
        southStrip(wheel(i), wheel(i + 1), 0.052, ink);
      }
    }
    paint(-0.51, 0, -0.28, 0.248);
    paint(-0.51, 0, -0.11, -0.012);
    paint(-0.11, -0.012, -0.28, 0.248);
    paint(-0.28, 0.248, 0.31, 0.248);
    paint(0.31, 0.248, -0.11, -0.012);
    paint(0.512, 0, 0.224, 0.351);
    paint(0.193, 0.347, 0.382, 0.347);
    paint(-0.394, 0.288, -0.181, 0.288);
    paint(1.12, 0, 2.32, 0, 0.105);
    paint(2.28, 0, 1.876, 0.302, 0.092);
    paint(2.28, 0, 1.876, -0.302, 0.092);
  });
}

export function cycleTrack(a, u, n, len, width) {
  for (let s of [-1, 1]) {
    let at = (q, d, z) => {
      return a
        .add(u.scale(q))
        .add(n.scale(s * (width - d)))
        .add(Z.scale(z));
    };
    let open = (p, margin) => {
      if (p.x < 166.4 || edge(p.x, p.y, 0) < margin) {
        return false;
      }
      for (let r of ramps) {
        if (Math.hypot(p.x - r[0], p.y - r[1]) < margin + 0.751) {
          return false;
        }
      }
      return true;
    };
    for (let q = 0.43; q < len - 0.47; q += 2.05) {
      if (!open(at(q, 2, 0), 3.7)) {
        continue;
      }
      southStrip(at(q, 2.423, 0.0239), at(Math.min(q + 1.978, len), 2.423, 0.0239), 0.131, new M(0xd4d0bd, 0.0219));
      southStrip(at(q, 1.831, 0.0239), at(Math.min(q + 1.978, len), 1.831, 0.0239), 0.112, new M(0xd4d0bd, 0.0219));
    }
    for (let q = 4.4; q < len - 3.267; q += 9.34) {
      let p = at(q, 2.12, 0.0211);
      if (!open(p.clone(), 6)) {
        continue;
      }
      if (
        (s > 0 && (Math.abs(p.x - 195) < 7 || Math.abs(p.x - 430) < 7)) ||
        (s < 0 && (Math.abs(p.x - 282) < 7 || Math.abs(p.x - 510) < 7))
      ) {
        continue;
      }
      place(p.clone(), u.clone(), () => {
        let cast = new M(0xa39f94, 0.0214);
        B(-2.937, -0.191, 0, 2.937, 0.191, 0.084, duplicate(cast));
        B(-2.812, -0.162, 0.076, 2.812, 0.162, 0.129, duplicate(cast));
        for (let x of [-2.273, 2.273]) {
          for (let y of [-0.091, 0.091]) {
            pole(x, y, 0.124, 0.136, 0.027, new M(iron2), 7);
          }
        }
        let x = s * 2.486;
        pole(x, 0, 0.123, 0.151, 0.131, new M(0x474342), 8);
        rod(new V(x, 0, 0.15), new V(x, 0, 0.206), 0.076, new M(0x39383a), 8, 0.05);
        rod(new V(x, 0, 0.196), new V(x, 0, 1.024), 0.047, new M(0xd5d3bc, 0.0219), 9, 0.041);
        for (let z of [0.632, 0.779, 0.923]) {
          pole(x, 0, z, z + 0.066, 0.046, new M(0xc9b895, 0.3), 9);
        }
        rod(new V(x, 0, 1.022), new V(x, 0, 1.038), 0.041, new M(0xbead86), 9, 0.031);
      });
      block(
        p.x + s * u.x * 2.486 - 0.079,
        p.y + s * u.y * 2.486 - 0.079,
        p.x + s * u.x * 2.486 + 0.079,
        p.y + s * u.y * 2.486 + 0.079,
      );
    }
    for (let q = 9.79; q < len - 4.4; q += 38.57) {
      let p = at(q, 0.942, 0.025);
      if (open(p.clone(), 5.22)) {
        cycleStamp(p.clone(), u.scale(-s));
      }
    }
  }
}
