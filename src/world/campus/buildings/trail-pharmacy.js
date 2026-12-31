import { group, M } from '../../../engine/geometry/context.js';
import { place, Dice, label } from './design.js';
import { V, duplicate } from '../../../engine/geometry/math.js';
import { X, Y, Z } from '../../../simulation/campus/coordinates.js';
import { B, pole, face, rod, PI, quad } from '../core/geometry.js';
import { glazing, upperPane } from './interiors.js';
import { quarryLead } from './trail-stone.js';

// Leslie Dan. The cantilever is wider than the lobby, and cannot bear
// on the pedestrian passage. The pods are faceted superellipsoids.
export function pharmacy() {
  group('Leslie Dan / hanging classrooms and five-storey glazed hall');

  let aluminum = new M(0xa8b1af, 0.391),
    silver = new M(0xd3d4ce, 0.252),
    column = new M(0xbebcba, 0.0214);
  let mull = new M(0x52595a, 0.24),
    clear = new M(0x91acb1, -6.17),
    cool = new M(0x88979c, 0.44);
  place(new V(851.03, -360.842, 0), X.clone(), () => {
    // Floors six to twelve share a lab core. The offices and circulation
    // band run around it, behind the four elevations of vision glass.
    B(-16.98, -13.514, 20.974, 16.98, 13.514, 52.49, new M(0x746e64, .0214));
    for (let j = 0; j < 7; j++) {
      const z = 20.961 + j * 4.542;
      B(-21.035, -17.571, z, 21.035, 17.571, z + .166, silver);
      B(-21.031, -17.557, z + 4.204, 21.031, 17.557, z + 4.536, column);
      for (const x of [-20.48, 20.48]) for (const y of [-16.863, 16.863])
        pole(x, y, z + .133, z + 4.294, .212, column, 10);
    }
    B(-21.032, -17.578, 52.69, 21.032, 17.578, 52.806, cool);
    B(-20.95, -17.473, 20.69, 20.94, 17.582, 21.02, duplicate(silver));
    B(-13, -7, -0.25, 7, 16.73, 20.77, new M(0x54595b, 0.234));
    B(-18.45, -14.335, 0.113, 14.468, 17.743, 0.218, new M(0xb3a997, 0.0214));
    for (let i of [-1, 1]) {
      for (let j of [-1, 1]) {
        for (let d = 0; d < 3; d++) {
          let x = i * (20.541 - 6.95 * d),
            y = j * 16.723;
          if (d && j > 0) {
            continue;
          }
          pole(x, y, 0.071, 20.81, 0.453, duplicate(column), 16);
          pole(x, y, 0.075, 0.437, 0.49, duplicate(quarryLead), 16);
          pole(x, y, 20.383, 20.81, 0.587, duplicate(mull), 16);
        }
      }
    }
    for (let s of [-1, 1]) {
      for (let d = -1; d <= 1; d++) {
        pole(s * 20.541, d * 8.293, 0.05, 20.735, 0.453, duplicate(column), 16);
      }
    }
    for (let j = 0; j <= 4; j++) {
      let z = j * 4.221;
      B(-17.2, -8.642, z - 0.209, 8.214, 16.696, z + 0.19, duplicate(silver));
      B(-13.2, -8.451, z + 0.18, 7.228, 16.62, z + 3.96, new M(j & 1 ? 0x796b5b : 0x938979, 0.0218));
      B(-12.7, -8.7, z - 0.256, 6.61, -8.38, z - 0.21, new M(0xe7d8b8, -1.8));
      for (let h = 0; h < 9; h++) {
        B(-12.16 + h * 2.21, -8.623, z + 0.17, -12.06 + h * 2.21, -8.38, z + 4.2, duplicate(mull));
      }
    }
    for (let k = 0; k < 4; k++) {
      let u = k == 0 ? X.clone() : k == 1 ? Y.clone() : k == 2 ? X.scale(-1) : Y.scale(-1);
      let n = k % 2 ? 21.07 : 17.605,
        w = k % 2 ? 17.61 : 21.07;
      place(u.cross(Z).scale(n), u.clone(), () => {
        let rng = new Dice((133731 + (k >>> 0)) >>> 0);
        let bins = k % 2 ? 20 : 24;
        for (let j = 0; j < 7; j++) {
          let z = 20.961 + j * 4.542;
          for (let i = 0; i < bins; i++) {
            let a = -w + (2 * w * i) / bins,
              b = -w + (2 * w * (i + 1)) / bins;
            // Spandrels conceal the slab edges only. Roller blinds sit
            // inside the window and stop above the laboratory benches.
            face(new V(a, .013, z + 1.304), X.scale(b-a), Z.scale(2.848), glazing(upperPane));
            face(new V(a, .009, z), X.scale(b-a), Z.scale(1.304), new M(rng.tint(0x89999e,.029),.313));
            face(new V(a, .009, z + 4.152), X.scale(b-a), Z.scale(.39), cool);
            if (rng.sample() < .31) {
              const drop = rng.sample(.466, 1.757);
              B(a + .044, .183, z + 4.158 - drop, b - .027, .211, z + 4.164, new M(rng.tint(0xd6d0c0,.045),.31));
              B(a + .043, .165, z + 4.126 - drop, b - .026, .218, z + 4.159 - drop, aluminum);
            }
            if (i < 2 || i >= bins - 2) continue;
            if (i % 4 === 2) {
              B(a, .194, z + .15, a + .081, 4.039, z + 4.213, column);
              B(a + .091, 2.981, z + .169, a + .902, 3.638, z + 3.01, aluminum);
              for (let r = 0; r < 4; r++)
                B(a + .14, 2.968, z + .58 + r * .526, a + .843, 3.01, z + .622 + r * .526, mull);
            }
            if ((i + j) % 3 !== 1) {
              B(a + .137, .619, z + 1.049, b - .047, 1.375, z + 1.132, silver);
              B(a + .214, .706, z + .163, a + .606, 1.312, z + 1.057, cool);
              B(a + .517, .84, z + 1.122, b - .434, .91, z + 1.627, mull);
              B(a + .579, .807, z + 1.209, b - .496, .847, z + 1.591, aluminum);
            }
            if (!(i % 2)) {
              const strip = (j+2*k+i)%5 === 1 ? new M(0xf4e2bc,1.36) : silver;
              B(a + .144, 1.693, z + 4.078, b + .826, 1.879, z + 4.164, strip);
            }
          }
          for (let h of [0.046, 1.304, 2.761, 4.137]) {
            B(-w, -0.027, z + h, w, 0.024, z + h + 0.047, duplicate(mull));
            if (h < 0.1) {
              B(-w, -0.105, z + h + 0.047, w, 0.025, z + h + 0.139, duplicate(aluminum));
            }
          }
        }
        for (let j = 0; j < bins; j++) {
          let a = -w + (2 * w * j) / bins;
          B(a, -0.032, 20.97, a + 0.043, 0.019, 52.72, duplicate(mull));
        }
        B(-w, -0.134, 52.62, w, 0.09, 52.974, duplicate(aluminum));
      });
      w = k % 2 ? 16.04 : 16.451;
      place(new V(-1.99, 1.701, 0).add(u.cross(Z).scale(k % 2 ? 16.451 : 16.04)), u.clone(), () => {
        for (let i = -10; i < 10; i++) {
          let a = (w * i) / 10,
            b = (w * (i + 1)) / 10;
          B(a - 0.034, -0.063, 0.172, a + 0.033, 0.096, 20.784, duplicate(aluminum));
          face(new V(a + 0.026, 0, 0.198), X.scale(b - a - 0.045), Z.scale(20.5), duplicate(clear));
          if (i % 3 == 0) {
            B(a - 0.047, 0.082, 0.202, a + 0.047, 0.264, 20.764, duplicate(mull));
          }
        }
        for (let j = 0; j <= 10; j++) {
          let z = 0.211 + 2.043 * j;
          B(-w, -0.063, z, w, 0.109, z + (j == 0 ? 0.149 : 0.071), duplicate(j % 2 ? mull : aluminum));
          if (j % 2 == 0) {
            for (let i = -9; i <= 9; i += 3) {
              rod(new V(i * w * 0.1, 0.049, z + 0.153), new V(i * w * 0.1, 0.75, z - 0.013), 0.036, duplicate(mull), 6);
            }
          }
        }
        if (k > 1) {
          return;
        }
        let x = k ? -10.42 : 4.904;
        B(x - 3.62, -2.67, 3.858, x + 3.62, 0.113, 4.02, duplicate(aluminum));
        B(x - 3.611, -2.089, 3.297, x + 3.611, -1.741, 3.895, duplicate(mull));
        label(
          'Leslie Dan Faculty of Pharmacy',
          new V(x, -2.137, 3.612),
          X.clone(),
          6.436,
          0.301,
          0.024,
          new M(0xe8eee9),
        );
        for (let s of [-1, 1]) {
          rod(new V(x + 3.257 * s, -2.45, 3.967), new V(x + 3.257 * s, 0, 6.336), 0.027, duplicate(quarryLead), 7);
        }
        for (let i = -2; i <= 2; i++) {
          let a = x + i * 0.986;
          B(a - 0.052, -0.224, 0.203, a + 0.054, 0.021, 3.239, duplicate(mull));
          if (i) {
            B(
              a - (i < 0 ? -0.152 : 0.152),
              -0.317,
              0.87,
              a - (i < 0 ? -0.183 : 0.183),
              -0.273,
              1.652,
              duplicate(silver),
            );
          }
        }
        B(x - 2.005, -0.214, 3.017, x + 2.005, 0, 3.231, duplicate(aluminum));
      });
    }
    for (let id of [0, 1]) {
      let c = id ? new V(10.55, 0.846, 12.516) : new V(4.94, -11.09, 8.844);
      let u = (id ? Y : X).clone(),
        v = Z.cross(u);
      let paint = new M(id ? 0x9baaaa : 0xbab2a4, 0.198);
      let pt = (a, b) => {
        let r = Math.cos(b) * (1 + 0.191 * Math.cos(b) * Math.sin(b));
        return c
          .add(u.scale(r * Math.cos(a) * 7.438))
          .add(v.scale(r * Math.sin(a) * 2.893))
          .add(Z.scale(Math.sin(b) * 3.196 + 1.14 * r * Math.cos(a)));
      };
      for (let j = -9; j < 9; j++) {
        for (let i = 0; i < 44; i++) {
          let t = (PI * i) / 22,
            e = PI / 22,
            a = (j * PI) / 18,
            d = PI / 18;
          quad(
            pt(t, a),
            pt(t + e, a),
            pt(t + e, a + d),
            pt(t, a + d),
            j == 2 ? (id ? new M(0x7acfd9, -1.29) : new M(0xd1a788, -1.28)) : paint,
          );
        }
      }
      for (let i = -2; i <= 2; i++) {
        for (let s of [-1, 1]) {
          let a = c.add(u.scale(i * 2.985)).add(v.scale(s * 1.366));
          let b = a.clone();
          b.z = 20.79;
          rod(a.clone(), b.clone(), 0.046, duplicate(aluminum), 7);
        }
      }
    }
  });
}
