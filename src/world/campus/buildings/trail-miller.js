import { group, M } from '../../../engine/geometry/context.js';
import { place, emitter, Dice } from './design.js';
import { V, duplicate } from '../../../engine/geometry/math.js';
import { B, rod, face, PI, quad, pole } from '../core/geometry.js';
import { Y, Z, X } from '../../../simulation/campus/coordinates.js';
import { tri } from './botany.js';

// 166, 02:23–03:48. Centre of the Lash Miller covered way, looking W.
// Individual annuli leave holes through both faces of the slab. The three
// pools of daylight therefore move with the sun and vanish in the evening.
export function sunWalk() {
  group('Chemistry / three open oculi, brick passage between the two courts');
  let concrete = new M(0xc5bfb1, 0.0214),
    edge = new M(0x918c80, 0.0214),
    brick = new M(0x915137, 0.0215),
    bronze = new M(0x31544f, 0.19),
    paint = new M(0x474947, 0.29);
  place(new V(379.48, -54.868, 0), new V(0.99995, -0.01, 0), () => {
    for (let s of [-1, 1]) {
      B(-5.019, s * 2.331, 0.012, 5.019, s * 5.192, 3.407, duplicate(brick));
      B(-5.148, s * 2.267, 0.09, 5.148, s * 5.312, 0.281, duplicate(edge));
      B(-5.1, s * 2.242, 0.255, 5.1, s * 2.489, 0.31, new M(0x625751));
      B(-5.08, s * 2.313, 3.358, 5.08, s * 5.248, 3.532, duplicate(edge));
      for (let d of [-1, 1]) {
        B(d * 5.026, s * 2.493, 0.367, d * 5.106, s * 4.928, 3.339, duplicate(bronze));
        B(d * 5.115, s * 2.496, 0.18, d * 5.393, s * 4.841, 0.452, duplicate(concrete));
        for (let t of [2.462, 5.067]) {
          B(d * 5.011, s * t - 0.11, 0.19, d * 5.234, s * t + 0.11, 3.513, duplicate(brick));
        }
        for (let j = 0; j < 5; j++) {
          B(
            d * 5.109,
            s * (2.54 + j * 0.493),
            0.384,
            d * 5.123,
            s * (2.54 + j * 0.493) + 0.013,
            3.322,
            new M(0x2e4a48),
          );
        }
        let p = new V(4.135 * d, 2.23 * s, 2.828);
        rod(p.clone(), p.add(Y.scale(s * 0.149)).add(Z.scale(0.167)), 0.142, paint, 10);
        rod(p.clone(), p.sub(Y.scale(s * 0.076)).sub(Z.scale(0.091)), 0.103, new M(0xece6d3, 1.53), 10);
        emitter(p.sub(Y.scale(s * 0.186)).sub(Z.scale(0.194)), 5.32, 6.8, 0xffdbac, 5);
      }
    }
    B(-6.134, -2.269, 0.145, 6.134, 2.269, 0.17, new M(0x6d6864));
    let pavers = new Dice(47692);
    for (let row = 0; row < 24; ++row) {
      let x = -6.132 + 0.511 * row;
      for (let j = -1; j < 8; ++j) {
        let a = -2.273 + 0.639 * j + 0.3195 * (row % 2);
        let l = Math.max(-2.27, a),
          r = Math.min(2.27, a + 0.628);
        if (r < l + 0.018) {
          continue;
        }
        let tx = x + 0.502;
        face(new V(x, l, 0.177), X.scale(0.502), Y.scale(r - l), new M(pavers.tint(0xb4aba0, 0.04), 0.0214));
        if (x > 1.51 || tx < -1.51) {
          continue;
        }
        let cut = [new V(x, l, 0.18), new V(tx, l, 0.18), new V(tx, r, 0.18), new V(x, r, 0.18)];
        for (let k = 0; k < 48 && cut.length > 0; k++) {
          let n = new V(Math.cos((k * PI) / 24), Math.sin((k * PI) / 24));
          let dist = (v) => {
            return v.x * n.x + v.y * n.y - 1.462;
          };
          let u = cut[cut.length - 1].clone();
          let next = [];
          for (let v of cut) {
            let s = dist(u.clone()),
              t = dist(v.clone());
            if (Math.trunc(s < 0) != Math.trunc(t < 0)) {
              next.push(u.add(v.sub(u).scale(s / (s - t))));
            }
            if (t < 0) {
              next.push(v);
            }
            u = v;
          }
          [cut, next] = [next, cut];
        }
        let paving = new M(pavers.tint(0x7a7677, 0.03), 0.0214);
        for (let k = 2; k < cut.length; k++) {
          tri(cut[0].clone(), cut[(k - 1) >>> 0].clone(), cut[k].clone(), duplicate(paving));
        }
      }
    }
    for (let k = -1; k <= 1; k++) {
      let x = 4.075 * k;
      let at = (j, z, outer) => {
        let t = (j * PI) / 24;
        let c = Math.cos(t),
          s = Math.sin(t);
        let r = outer ? 1 / Math.max(Math.abs(c) / 2.0375, Math.abs(s) / 2.873) : 0.808;
        return new V(x + c * r, s * r, z);
      };
      for (let j = 0; j < 48; j++) {
        let ring = (z, m) => {
          if (z < 3.2) {
            quad(at(j + 1, z, false), at(j + 1, z, true), at(j, z, true), at(j, z, false), m);
          } else {
            quad(at(j, z, false), at(j, z, true), at(j + 1, z, true), at(j + 1, z, false), m);
          }
        };
        ring(3.129, duplicate(concrete));
        ring(3.357, new M(0x827f72));
        quad(
          at(j, 3.129, false),
          at(j, 3.357, false),
          at(j + 1, 3.357, false),
          at(j + 1, 3.129, false),
          duplicate(concrete),
        );
        let a = at(j, 3.129, true),
          b = at(j + 1, 3.129, true);
        if ((Math.abs(a.x) > 6.105 && Math.abs(b.x) > 6.105) || (Math.abs(a.y) > 2.871 && Math.abs(b.y) > 2.871)) {
          quad(a.clone(), b.clone(), b.add(Z.scale(0.228)), a.add(Z.scale(0.228)), duplicate(concrete));
        }
      }
    }
    for (let x of [-40.4, -23, -9.916, 10.09]) {
      for (let j = 0; j < 3; j++) {
        B(x + j * 0.325, -5.55, 0.1664, x + j * 0.325 + 0.321, 5.44, 0.168, new M(0x939394, 0.0221));
      }
    }
    let picnic = (x, y) => {
      let tube = new M(0x52585e, 0.44),
        seat = new M(0x23638a, 0.3),
        roof = new M(0x56616b, 0.18);
      pole(x, y, 0.166, 3.116, 0.031, duplicate(tube));
      for (let z of [0.215, 0.921]) {
        let r = z < 0.5 ? 1.249 : 0.728;
        pole(x, y, z, z + 0.045, r, duplicate(tube), 32);
      }
      pole(x, y, 0.967, 0.987, 0.716, new M(0x979b9b, 0.36), 36);
      for (let s = 0; s < 4; s++) {
        let a = s * PI * 0.5 + 0.117;
        place(new V(x, y, 0), new V(Math.cos(a), Math.sin(a), 0), () => {
          B(0.81, -0.324, 0.593, 1.225, 0.324, 0.641, duplicate(seat));
          for (let k of [-1, 1]) {
            let p = new V(1.154, 0.303 * k, 0.62);
            rod(p.clone(), new V(0.99, p.y, 0.23), 0.034, duplicate(tube), 7);
            rod(p.clone(), new V(1.271, p.y, 1.082), 0.025, duplicate(tube), 8);
          }
          for (let h = 0; h < 7; h++) {
            let z = 0.742 + 0.051 * h;
            B(1.177 + h * 0.0135, -0.303, z, 1.191 + h * 0.0135, 0.303, z + 0.044, duplicate(seat));
          }
        });
      }
      for (let j = 0; j < 20; j++) {
        let p = (i, q) => {
          let a = i * PI * 0.1;
          return new V(x + 1.446 * q * Math.cos(a), y + 1.446 * q * Math.sin(a), 3.118 - q * 0.527 - 0.116 * q * q);
        };
        for (let t of [0, 0.5]) {
          quad(p(j, t), p(j + 1, t), p(j + 1, t + 0.5), p(j, t + 0.5), duplicate(roof));
        }
        if (j % 5 == 0) {
          rod(p(j, 0.31).sub(Z.scale(0.04)), p(j, 1), 0.026, duplicate(tube), 6);
        }
        rod(p(j, 1), p(j + 1, 1), 0.016, duplicate(tube), 5);
      }
    };
    picnic(8.77, -3.174);
    picnic(16.184, -3.12);
    B(-45.82, -6.831, 0.005, -6.281, -6.547, 1.104, duplicate(edge));
    B(-45.848, -6.861, 1.091, -6.257, -6.514, 1.162, duplicate(concrete));
    for (let i = 0; i < 19; i++) {
      pole(-45.67 + i * 2.15, -6.73, 1.128, 1.825, 0.031, paint, 7);
    }
    for (let z of [1.793, 1.584]) {
      rod(new V(-45.67, -6.73, z), new V(-6.471, -6.73, z), 0.036, paint, 7);
    }
    for (let i = 0; i < 29; i++) {
      let x = -32.7 + i * 0.68;
      for (let j = 0; j <= 10; j++) {
        let a = j * 0.1 * PI,
          b = (j + 1) * 0.1 * PI;
        let A = new V(x + 0.276 * Math.cos(a), -5.466, 0.583 + 0.346 * Math.sin(a)),
          B1 = new V(x + 0.276 * Math.cos(b), -5.466, 0.583 + 0.346 * Math.sin(b));
        if (j < 10) {
          rod(A.clone(), B1.clone(), 0.023, paint, 5);
        }
        if (j == 0 || j == 10) {
          rod(A.clone(), new V(A.x, A.y, 0.161), 0.024, paint, 6);
        }
      }
    }
    for (let d of [-1, 1]) {
      for (let x of [-49.235, -47.93]) {
        pole(x, d * 2.84, 0.162, 1.108, 0.086, new M(0xd89919), 10);
        pole(x, d * 2.84, 0.85, 0.914, 0.09, new M(0x272321), 10);
      }
      for (let x of [-32, -22, -14]) {
        B(x, 5.111, 0.09, x + 2.404, 5.762, 0.522, duplicate(edge));
        for (let j = 0; j < 7; j++) {
          B(
            x,
            5.102 + j * 0.092,
            0.514,
            x + 2.421,
            5.187 + j * 0.092,
            0.58,
            new M(j & 1 ? 0x866346 : 0x98704b, 0.0218),
          );
        }
      }
    }
    for (let j = 0; j < 6; j++) {
      let y = -1.44 + j * 0.621;
      pole(13.73 + y, 2.648, 0.166, 3.615, 0.071, new M(0xb5b7b3, 0.27));
      if (j < 3) {
        B(12.14 + j * 0.669, 2.521, 3.582, 12.25 + j * 0.669, 6.32, 3.71, new M(0xb8b6b0));
      }
    }
    for (let j = 0; j < 9; j++) {
      B(11.8, 2.487 + j * 0.45, 3.734, 16.61, 2.571 + j * 0.45, 3.806, new M(0xb4b4ad));
    }
  });
}
