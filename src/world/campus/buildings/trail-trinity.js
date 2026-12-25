import { trinityWestCourt, trinityWestReturns } from './trinity-return.js';
import { group, M } from '../../../engine/geometry/context.js';
import { B, pole, PI, rod, ring, quad as _quad, face } from '../core/geometry.js';
import { duplicate, V } from '../../../engine/geometry/math.js';
import {
  soft,
  quarryBand,
  quarryTrim,
  bone,
  deep,
  finial,
  quarryWindow,
  blocks,
  quarryGable,
  quarryChimney,
  mullion,
  quarryField,
  quarryLead,
  quarryHip,
} from './trail-stone.js';
import { polar } from './botany.js';
import { Z, X, Y } from '../../../simulation/campus/coordinates.js';
import { place, label } from './design.js';

// 6 Hoskin. A shared rhythm of paired lights and carved hoods wraps the
// quadrangle. Gabled bays, lanterns and chimney stacks set its skyline.
export function trinityCollege() {
  group('Trinity / south front, octagonal turrets and copper lanterns');
  let rock = new M(0x6e675d, 0.0216),
    course = new M(0x948975, 0.0216),
    carved = new M(0xb1a491, 0.0216),
    roof = new M(0x727775, 0.263),
    copper = new M(0x527a71, 0.31),
    pale = new M(0x6e978a, 0.315),
    glass = new M(0x373834, 0.34),
    edge = new M(0x635f59, 0.231);
  let light = (x, y, z, h, r, divisions, oriel = false) => {
    B(x - r - 0.139, y - 0.241, z - 0.1, x + r + 0.139, y + 0.013, h + 0.183, duplicate(soft));
    let span = (r * 2) / divisions;
    for (let i = 0; i < divisions; i++) {
      let a = x - r + span * i,
        b = a + span;
      B(a + 0.024, y - 0.283, z, b - 0.015, y - 0.213, h, duplicate(glass));
      B(a - 0.073, y - 0.419, z - 0.086, a + 0.072, y - 0.242, h + 0.118, duplicate(carved));
      B(a + 0.086, y - 0.325, h - 0.346, b - 0.032, y - 0.271, h - 0.316, duplicate(edge));
      B(a + 0.091, y - 0.319, z + 0.083, b - 0.078, y - 0.267, z + 0.127, duplicate(edge));
      B((a + b) * 0.5 - 0.013, y - 0.299, z, (a + b) * 0.5 + 0.012, y - 0.241, h, duplicate(edge));
      if (oriel) {
        quarryBand(
          (a + b) * 0.5,
          y - 0.386,
          h - 0.379,
          span * 0.421,
          0.361,
          0.057,
          0.102,
          duplicate(quarryTrim),
          true,
          10,
        );
      }
    }
    if (oriel || h - z > 2.4) {
      B(x - r - 0.017, y - 0.419, h - 0.918, x + r + 0.073, y - 0.229, h - 0.804, duplicate(carved));
    }
    B(x + r - 0.064, y - 0.402, z - 0.113, x + r + 0.098, y - 0.227, h + 0.116, duplicate(carved));
    for (let a of [z - 0.156, h + 0.042]) {
      B(x - r - 0.204, y - 0.449, a, x + r + 0.22, y - 0.016, a + 0.126, duplicate(carved));
      B(x - r - 0.234, y - 0.482, a + 0.113, x + r + 0.24, y - 0.183, a + 0.173, duplicate(bone));
    }
  };
  let pinnacle = (x, y, base, h, r, high) => {
    pole(x, y, base, h - 1.85, r, duplicate(rock), 8);
    for (let z = base + 1.54; z < h - 1.3; z += 3.641) {
      pole(x, y, z, z + 0.17, r + 0.071, duplicate(quarryTrim), 8);
    }
    for (let k = 0; k < 8; k++) {
      let u = polar(k * PI * 0.25),
        out = u.cross(Z);
      let p = new V(x, y, 0);
      p = p.add(out.scale(r * 0.927));
      rod(p.add(Z.scale(base)), p.add(Z.scale(h - 2.102)), r * 0.075, duplicate(course), 5);
      if (high) {
        place(p.clone(), u.clone(), () => {
          B(-r * 0.197, -0.017, h - 5.113, r * 0.192, 0.126, h - 2.883, duplicate(deep));
          quarryBand(0, -0.092, h - 2.912, r * 0.195, 0.479, 0.045, 0.123, duplicate(quarryTrim), true, 8);
        });
      }
    }
    for (let z of [h - 2.194, h - 1.932]) {
      pole(x, y, z, z + 0.191, r * 1.136, duplicate(quarryTrim), 8);
    }
    rod(new V(x, y, h - 1.747), new V(x, y, h + 0.409), r * 1.061, duplicate(roof), 8, 0.073);
    finial(x, y, h + 0.238, 1.263);
  };
  let lantern = (x, y, z, size) => {
    let p = (h) => {
      return new V(x, y, z + h * size);
    };
    rod(p(-4), p(2.744), 2.431 * size, duplicate(rock), 8);
    rod(p(2.611), p(2.924), 2.644 * size, duplicate(carved), 8);
    rod(p(2.887), p(4.378), 2.142 * size, duplicate(deep), 8);
    for (let j = 0; j < 8; j++) {
      let n = polar(j * PI * 0.25),
        c = n.scale(2.287 * size);
      rod(p(-2.04).add(c), p(4.969).add(c), 0.252 * size, duplicate(course), 6);
      rod(p(3.818).add(c), p(5.367).add(c), 0.297 * size, duplicate(copper), 6, 0.036);
      let u = Z.cross(n);
      place(p(0).add(c), u.clone(), () => {
        if (j % 2 == 0) {
          quarryWindow(0, -0.167, -0.821 * size, 1.183 * size, 0.537 * size, 1.131 * size, 0.133 * size, true);
        }
      });
    }
    for (let j = 0; j < 6; j++) {
      let a = (j * PI) / 12,
        b = ((j + 1) * PI) / 12;
      let q = (a) => {
        return p(4.137 + 2.318 * Math.sin(a));
      };
      rod(
        q(a),
        q(b),
        size * (2.237 * Math.cos(a) + 0.117),
        duplicate(j % 2 ? pale : copper),
        12,
        size * (2.237 * Math.cos(b) + 0.117),
      );
    }
    finial(x, y, z + 6.32 * size, 1.739 * size);
  };
  let flank = (len, n, inner, seed) => {
    B(0, -0.181, 0.132, len, 0.29, 12.717, duplicate(rock));
    blocks(0, len, -0.191, 0.59, 11.862, 0x706659, seed, 0.346);
    for (let z of [0.392, 1.473, 11.791, 12.346]) {
      B(-0.089, -0.384, z, len + 0.092, 0.055, z + 0.193, duplicate(course));
      B(-0.131, -0.447, z + 0.147, len + 0.112, 0.121, z + 0.276, duplicate(quarryTrim));
    }
    for (let j = 0; j < n; j++) {
      let w = len / n,
        x = (j + 0.5) * w;
      for (let k = 0; k < 3; k++) {
        let z = 2.061 + 3.363 * k;
        light(x, -0.222, z, z + 2.205, w * (j % 3 == 1 ? 0.323 : 0.266), w > 3.8 ? 3 : 2);
      }
      if (j % 2 == 1) {
        B(x - 0.938, -0.372, 12.612, x + 0.942, 2.847, 14.527, duplicate(rock));
        quarryGable(x, -0.416, 2.176, 3.18, 14.481, 15.533, duplicate(soft));
        light(x, -0.389, 12.871, 14.162, 0.636, 2);
        finial(x, -0.435, 15.431, 0.769);
      }
      if (j % 4 == 2 && !inner) {
        quarryChimney(x - w * 0.311, 3.759, 11.764, 18.751, 3);
      }
      if (j % 4 == 0) {
        B(x - w * 0.484, -0.469, 0.286, x - w * 0.403, 0.121, 12.608, duplicate(course));
      }
    }
  };
  let bay = (w, depth, z, passage, front, quadReturn = false) => {
    let a = w * 0.5;
    if (passage) {
      B(-a, -0.353, 4.715, a, depth * 0.48, z, duplicate(rock));
      for (let s of [-1, 1]) {
        B(s * 1.962, -0.351, 0.104, s * a, depth * 0.478, z, duplicate(rock));
        blocks(s > 0 ? 1.972 : -a, s > 0 ? a : -1.972, -0.367, 0.326, 4.852, 0x756c61, 71 + s, 0.272);
      }
      for (let j = 0; j < 4; j++) {
        let r = 1.851 + j * 0.176;
        quarryBand(
          0,
          -0.735 - j * 0.091,
          2.961,
          r,
          1.863 + j * 0.176,
          0.186,
          0.948,
          duplicate(j & 1 ? carved : quarryTrim),
          false,
          22,
        );
        for (let s of [-1, 1]) {
          mullion(s * (r + 0.08), -0.693 - j * 0.091, 0.223, 2.973, 0.121, duplicate(carved));
        }
      }
      B(-2.867, -1.001, 5.214, 2.856, -0.327, 5.671, duplicate(quarryTrim));
      for (let s of [-1, 1]) {
        B(s * 2.47, -0.851, 0.196, s * 2.856, -0.107, 5.347, duplicate(carved));
        B(s * 2.413, -1.033, 0.138, s * 2.961, -0.032, 1.151, duplicate(quarryTrim));
      }
    } else {
      B(-a, -0.366, 0.132, a, quadReturn ? depth - .961 : depth, z, duplicate(rock));
      blocks(-a, a, -0.371, 0.337, 5.612, 0x655e53, 128);
      light(0, -0.494, 1.459, 4.992, a * 0.553, 4, true);
    }
    blocks(-a, a, -0.374, 5.568, z, 0x706a60, 259, 0.299);
    quarryGable(0, -0.43, w + 0.064, quadReturn ? depth+.43 : depth, z, z + w * 0.49, duplicate(quarryField));
    for (let j = 0; j < 2; j++) {
      let top = j ? z - 0.815 : z - 4.931;
      let hh = top - (j ? 2.863 : 3.454),
        r = a * (j ? 0.446 : 0.561);
      light(0, -0.467, hh, top, r, j ? 4 : 5, true);
      for (let s of [-1, 1]) {
        light(s * (a - 1.061), -0.463, hh, top, 0.402, 1);
      }
    }
    light(0, -0.52, z + 0.346, z + 1.883, a * 0.297, 3);
    for (let s of [-1, 1]) {
      pinnacle(s * (a - 0.053), -0.363, 0.27, z + 3.252, 0.583, true);
      rod(new V(0, -0.593, z + w * 0.49), new V(a * s, -0.593, z), 0.133, duplicate(carved), 6);
    }
    B(-a - 0.177, -0.729, 5.674, a + 0.176, -0.09, 5.927, duplicate(quarryTrim));
    if (front) {
      label('Trinity College', new V(0, -1.06, 5.434), X.clone(), 3.598, 0.254, 0.018, new M(0x443e35, 0.23));
    }
    finial(0, -0.423, z + w * 0.493, 1.442);
  };
  place(new V(715.94, 271.309, 0), X.clone(), () => {
    bay(10.29, 19.758, 15.627, true, true);
  });
  place(new V(715.94, 291.048, 0), X.scale(-1), () => {
    bay(10.29, 19.758, 15.627, true, false);
  });
  lantern(715.84, 278.736, 22.14, 1.295);
  for (let y = 273.45; y < 290; y += 3.099) {
    quarryBand(715.944, y, 3.03, 1.768, 1.614, 0.173, 0.183, duplicate(course), false, 17);
    B(715.45, y + 1.042, 4.333, 716.419, y + 1.547, 4.645, duplicate(quarryLead));
    B(715.776, y + 1.156, 4.31, 716.132, y + 1.409, 4.33, new M(0xffe4be, 1.131));
    for (let s of [-1, 1]) {
      mullion(715.941 + s * 1.837, y, 0.143, 3.075, 0.128);
    }
  }
  for (let s of [-1, 1]) {
    let x = s > 0 ? 743.681 : 697.341,
      y = s > 0 ? 272.941 : 272.27;
    place(new V(x, y, 0), X.clone(), () => {
      bay(8.763, 16.141, 14.279, false, false, s < 0);
    });
    lantern(x, y + 6.731, 18.381, 0.942);
  }
  let wall = (p, u, length, n, key, inner = false) => {
    place(p.clone(), u.clone(), () => {
      flank(length, n, inner, key);
    });
  };
  wall(new V(681.534, 274.353, 0), X.clone(), 11.453, 3, 31);
  wall(new V(701.472, 274.228, 0), X.clone(), 9.484, 2, 122);
  wall(new V(721.132, 273.842, 0), X.clone(), 18.269, 5, 213);
  wall(new V(747.878, 275.554, 0), X.clone(), 11.539, 3, 41);
  quarryHip(719.357, 281.301, 80.443, 13.495, 12.69, 17.264, 6.11, duplicate(roof));
  for (let x of [683.1, 706.45, 726.472, 737.384, 754.151]) {
    quarryChimney(x, 277.888, 11.954, 19.362, 3);
  }
  group('Trinity / inner quad, carved porch and wall walks');
  trinityWestCourt();
  trinityWestReturns();
  wall(new V(730.897, 288.892, 0), X.scale(-1), 9.538, 2, 342, true);
  place(new V(680.413, 317.614, 0), Y.clone(), () => {
    quarryHip(0, 0, 64.291, 17.911, 12.728, 17.541, 7.913, duplicate(roof));
  });
  place(new V(737.632, 318.519, 0), Y.clone(), () => {
    quarryHip(0, 0, 65.778, 14.226, 12.774, 17.249, 5.641, duplicate(roof));
  });
  quarryHip(706.752, 350.013, 81.271, 12.491, 12.613, 17.773, 7.052, duplicate(roof));
  wall(new V(689.947, 303.732, 0), Y.clone(), 25.645, 7, 81, true);
  wall(new V(689.986, 287.524, 0), Y.clone(), 7.616, 2, 25, true);
  wall(new V(730.637, 319.722, 0), Y.scale(-1), 30.611, 8, 429, true);
  wall(new V(730.951, 342.258, 0), Y.scale(-1), 14.622, 4, 822, true);
  wall(new V(692.54, 343.31, 0), X.clone(), 38.661, 10, 37, true);
  wall(new V(688.261, 355.821, 0), X.scale(-1), 22.011, 6, 61);
  wall(new V(746.171, 356.304, 0), X.scale(-1), 54.03, 14, 63);
  wall(new V(666.153, 355.641, 0), Y.scale(-1), 48.344, 13, 199);
  wall(new V(744.441, 288.421, 0), Y.clone(), 30.98, 8, 411);
  wall(new V(744.273, 328.551, 0), Y.clone(), 15.941, 4, 1141);
  for (let v of [new V(736.557, 325.957, 0), new V(690.217, 349.746, 0)]) {
    place(v.clone(), (v.x > 720 ? Y : X).clone(), () => {
      for (let y of [-5.694, 5.691]) {
        quarryBand(0, y, 2.866, 1.641, 1.848, 0.236, 0.432, duplicate(quarryTrim), true);
      }
    });
  }
  place(new V(676.657, 244.782, 0), X.clone(), () => {
    B(-4.984, 0.32, 0.073, 4.978, 35.181, 15.324, duplicate(rock));
    quarryGable(0, 0.086, 10.426, 35.424, 15.305, 22.404, duplicate(rock));
    blocks(-4.91, 4.91, 0.31, 1.247, 15.297, 0x74695c, 563);
    for (let s of [-1, 1]) {
      pinnacle(4.66 * s, 0.037, 0.226, 18.627, 0.463, true);
      place(new V(s * 5.053, s > 0 ? 0.623 : 34.961, 0), Y.scale(s), () => {
        for (let i = 0; i < 7; i++) {
          let x = 2.273 + i * 4.801;
          quarryWindow(x, -0.118, 4.613, 11.74, 1.332, 2.273, 0.21, true);
          for (let s of [-1, 1]) {
            mullion(x + 0.442 * s, -0.451, 4.728, 12.893, 0.063);
          }
          B(x - 2.172, -0.861, 0.191, x - 1.682, 0.227, 14.481, duplicate(soft));
          for (let z of [2.389, 7.398, 13.673]) {
            B(x - 2.277, -0.934, z, x - 1.598, 0.23, z + 0.162, duplicate(quarryTrim));
          }
        }
      });
    }
    quarryWindow(0, 0.106, 4.665, 12.572, 3.26, 4.891, 0.33, true);
    for (let i = -3; i <= 3; i++) {
      mullion(i * 0.839, -0.241, 4.739, 13.177 + 2.117 * (1 - Math.abs(i) / 3), 0.088);
    }
    quarryBand(0, -0.294, 12.573, 3.694, 5.281, 0.217, 0.498, duplicate(quarryTrim), true);
    for (let i = -2; i <= 2; i++) {
      ring(
        new V(i * 0.924, -0.394, 15.813 - 0.701 * Math.abs(i)),
        X.clone(),
        Z.clone(),
        0.431,
        0.078,
        duplicate(bone),
        15,
      );
    }
    B(-5.132, -0.258, 3.061, 5.148, 0.639, 3.33, duplicate(carved));
  });
}

export function knotGarden() {
  group('Trinity / knotted limestone garden walks');
  let limestone = new M(0xb1a792, 0.0214),
    iron = new M(0x423e37, 0.267),
    teak = new M(0x816447, 0.0218);
  for (let d of [-1, 1]) {
    for (let s of [-1, 1]) {
      let o = new V(709.92 + 7.241 * d, 319.689 + 4.751 * s, 0.127);
      for (let l = 0; l < 2; l++) {
        let c = o.add(X.scale(l ? 2.343 : -2.343));
        for (let j = 0; j < 34; j++) {
          let pt = (j, r) => {
            let a = (j * 2 * PI) / 34;
            let y = Math.sin(a) * r;
            return c.add(X.scale((r + 0.61) * Math.cos(a))).add(Y.scale(y));
          };
          _quad(pt(j, 2.361), pt(j + 1, 2.361), pt(j + 1, 1.978), pt(j, 1.978), duplicate(limestone));
        }
      }
      for (let side of [-1, 1]) {
        let x = o.x + side * 6.221;
        face(new V(x, o.y - 3.767, 0.129), X.scale(0.417), Y.scale(7.534), duplicate(limestone));
        face(new V(o.x - 6.207, o.y + 3.577 * side, 0.132), X.scale(12.693), Y.scale(0.427), duplicate(limestone));
      }
      place(new V(o.x + 1.61, 319.85 + s * 13.31, 0.143), X.scale(s), () => {
        for (let j = -3; j <= 3; j++) {
          B(-1.136, j * 0.078, 0.417, 1.131, j * 0.078 + 0.069, 0.461, duplicate(teak));
          if (j < 2) {
            B(-1.148, 0.226, 0.876 + j * 0.084, 1.156, 0.274, 0.939 + j * 0.084, duplicate(teak));
          }
        }
        for (let s of [-1, 1]) {
          for (let j of [-1, 1]) {
            let x = 0.942 * s;
            B(x - 0.036, j * 0.197, -0.041, x + 0.033, j * 0.197 + 0.043, j > 0 ? 1.062 : 0.414, duplicate(iron));
          }
        }
      });
    }
  }
}
