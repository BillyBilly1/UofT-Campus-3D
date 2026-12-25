import { group, M, scene, block } from '../../../engine/geometry/context.js';
import { place, label as _label } from './design.js';
import { V, duplicate } from '../../../engine/geometry/math.js';
import { B, PI, quad, rod } from '../core/geometry.js';
import { foyer, curtain } from './portals.js';
import { X, Y, Z } from '../../../simulation/campus/coordinates.js';

// The two wings frame the 4.85 m setback in municipal outline 140883.
// The letters follow the voussoirs. Both wings and beaks are modelled.
export function library239() {
  group('239 College / library entrance and bronze guardians');
  place(new V(275.925, -409.887, 0), new V(-1, 0.0117, 0).unit(), () => {
    let buff = new M(0xd1b387, 0.0215),
      stone = new M(0xe5cfa8, 0.0216),
      brass = new M(0xaa8556, 0.57),
      dark = new M(0x373b3c, 0.38),
      green = new M(0x4d635a, 0.44);
    B(-4.07, -1.761, 0.019, 4.069, 2.642, 0.158, new M(0xb0a696, 0.0214));
    foyer(2.397, 0.164, 6.171, 5.103);
    for (let j = -2; j < 2; j++) {
      curtain(1.185 * j, 1.185, 0.912, 0.157, 3.128, duplicate(dark), j == -1 || j == 0, j == -1);
      curtain(1.185 * j, 1.185, 0.922, 3.136, 6.113, duplicate(dark), false, false);
    }
    B(-2.408, 0.831, 2.504, 2.41, 0.967, 3.122, duplicate(dark));
    _label('239', new V(0, 0.813, 2.827), X.clone(), 1.031, 0.371, 0.043, new M(0xe4d7b0));
    B(-2.448, 0.924, 5.643, 2.448, 2.578, 7.423, duplicate(buff));
    for (let s of [1, -1]) {
      B(s * 2.34, -0.457, 0.068, s * 3.251, 1.178, 3.349, duplicate(buff));
      B(s * 2.263, -0.62, 2.859, s * 3.329, 0.708, 3.148, stone);
      B(s * 2.276, -0.652, 0.158, s * 3.324, 0.977, 0.513, stone);
      for (let i = 0; i < 6; i++) {
        B(s * 2.304, -0.512, 0.579 + i * 0.377, s * 3.267, 0.218, 0.646 + i * 0.377, stone);
      }
      for (let dx of [-2.331, 2.331]) {
        B(dx - 0.039, -0.698, 0.199, dx + 0.039, 0.377, 3.371, duplicate(brass));
      }
    }
    let ring = (inner, outer, depth, mat) => {
      for (let i = 0; i < 38; i++) {
        let a = PI * (i / 38 - 0.5),
          b = a + PI / 38;
        let pt = (u, r, y) => {
          return new V(r * Math.sin(u), y, 3.139 + r * Math.cos(u));
        };
        quad(pt(a, inner, depth), pt(b, inner, depth), pt(b, outer, depth), pt(a, outer, depth), mat);
        for (let r of [inner, outer]) {
          quad(pt(a, r, depth), pt(a, r, 0.938), pt(b, r, 0.938), pt(b, r, depth), mat);
        }
        if (inner == 2.318) {
          quad(
            pt(a, inner, depth - 0.003),
            pt(a + 0.003, inner, depth - 0.003),
            pt(a + 0.003, outer, depth - 0.003),
            pt(a, outer, depth - 0.003),
            new M(0x87745e),
          );
        }
      }
    };
    ring(2.318, 3.245, -0.493, duplicate(buff));
    ring(2.291, 2.406, -0.651, stone);
    ring(3.212, 3.351, -0.57, stone);
    let arcText = (label, radius, span) => {
      let first = scene.v.length;
      _label(label, new V(0, -0.517, 0), X.clone(), span, 0.224, 0.039, duplicate(dark));
      for (let j = first; j < scene.v.length; j++) {
        let p = scene.v[j].p,
          n = scene.v[j].n;
        let a = p.x / radius,
          co = Math.cos(a),
          sn = Math.sin(a);
        scene.v[j].p = new V((radius + p.z) * sn, p.y, 3.139 + (radius + p.z) * co);
        n = new V(co * n.x + sn * n.z, n.y, co * n.z - sn * n.x);
      }
    };
    arcText('TORONTO PUBLIC LIBRARY', 3.014, 6.543);
    arcText('LILLIAN H. SMITH BRANCH', 2.634, 5.721);
    for (let s of [-1, 1]) {
      let x = s * 2.727;
      B(x - 0.593, -1.59, 0.092, x + 0.612, -0.432, 1.057, duplicate(buff));
      B(x - 0.661, -1.644, 0.997, x + 0.667, -0.41, 1.185, stone);
      let hip = new V(x, -0.933, 1.513),
        chest = hip.add(new V(-0.174 * s, -0.341, 0.397));
      rod(hip.add(Y.scale(0.106)), chest.clone(), 0.364, duplicate(green), 11, 0.311);
      let neck = chest.add(new V(-0.081 * s, -0.029, 0.347));
      rod(chest.clone(), neck.clone(), 0.217, duplicate(green), 11, 0.156);
      rod(neck.add(Y.scale(0.125)), neck.sub(Y.scale(0.168)), 0.202, duplicate(green), 11, 0.157);
      rod(neck.sub(Y.scale(0.139)), neck.sub(Y.scale(0.382)).sub(Z.scale(0.066)), 0.117, duplicate(brass), 8, 0.011);
      for (let side of [1, -1]) {
        let foot = new V(x + side * 0.193, -1.424, 1.241),
          knee = foot.add(Z.scale(0.249)).add(Y.scale(0.08));
        rod(chest.add(X.scale(side * 0.174)), knee.clone(), 0.116, duplicate(green), 8, 0.074);
        rod(knee.clone(), foot.clone(), 0.071, duplicate(green), 8);
        for (let i = -1; i < 2; i++) {
          rod(
            foot.add(X.scale(0.047 * i)),
            foot.sub(Y.scale(0.131)).add(X.scale(0.054 * i)),
            0.037,
            duplicate(green),
            6,
            0.021,
          );
        }
        let shoulder = hip.add(X.scale(side * 0.228)).add(Z.scale(0.211));
        let tip = shoulder.add(new V(side * 0.38, 0.141, 1.04));
        for (let k = 0; k < 8; k++) {
          let q = tip
            .add(Z.scale(-0.077 * k))
            .add(Y.scale(k * 0.084))
            .add(X.scale(side * k * 0.034));
          rod(shoulder.add(Y.scale(k * 0.034)), q.clone(), 0.073, duplicate(green), 7, 0.017);
        }
        rod(
          neck.add(X.scale(0.116 * side)),
          neck.add(X.scale(0.173 * side)).add(Z.scale(0.287)),
          0.062,
          duplicate(green),
          8,
          0.003,
        );
      }
    }
  });
  block(272.497, -409.604, 273.901, -408.298);
  block(277.986, -409.556, 279.317, -408.204);
}
