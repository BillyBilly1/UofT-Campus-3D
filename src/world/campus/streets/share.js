import { place, label, Dice, Wall } from '../buildings/design.js';
import { V, duplicate } from '../../../engine/geometry/math.js';
import { wheel, saddle as _saddle } from '../../../modeling/vehicles/campus/cycles.js';
import { M, block, group } from '../../../engine/geometry/context.js';
import { patchMesh } from '../core/shapes.js';
import { PI, rod, quad, box as _box, B, pole, cream, face, ring } from '../core/geometry.js';
import { X, Z, Y } from '../../../simulation/campus/coordinates.js';
import { pipe, scuff, waste } from './equipment.js';
import { axis as _axis } from '../../../simulation/campus/plan.js';

export function stepThrough(origin, axis, r) {
  place(origin.clone(), axis.clone(), () => {
    let rear = new V(-0.548, 0, 0.339),
      front = new V(0.548, 0, 0.339);
    wheel(rear.clone(), false, true, true);
    wheel(front.clone(), true, true, false);
    let frame = new M(r.pick([0x292e2c, 0x2a2828, 0x212322]), 0.311),
      silver = new M(0x989b96, 0.483),
      pad = new M(0x1a1c1c, 0.118);
    let colour = new M(r.pick([0xcb342d, 0xd0342b, 0xaf2926, 0xb62f25]), 0.35);
    let crank = new V(-0.075, 0, 0.327),
      seat = new V(-0.217, 0, 0.861),
      head = new V(0.38, 0, 0.915);
    for (let hub of [rear.clone(), front.clone()]) {
      let aft = hub.x < 0;
      patchMesh(37, 8, duplicate(aft ? colour : frame), (u, t) => {
        let a = aft ? -0.152 + 3.351 * u : 0.678 + 2.632 * u;
        let b = (t - 0.5) * PI;
        return hub
          .add(
            X.scale(Math.cos(a))
              .add(Z.scale(Math.sin(a)))
              .scale(0.344 + 0.037 * Math.cos(b)),
          )
          .add(Y.scale(0.046 * Math.sin(b)));
      });
      for (let sign of [-1, 1]) {
        let a = hub.add(Y.scale(sign * 0.068));
        if (aft) {
          rod(a.clone(), seat.sub(Y.scale(0.013 * sign)), 0.017, duplicate(frame), 7);
          rod(a.clone(), crank.clone(), 0.013, duplicate(frame));
          for (let i = 0; i < 28; i++) {
            let at = (k, radius) => {
              let t = 0.127 + (2.917 * k) / 28;
              return a.add(
                X.scale(Math.cos(t))
                  .add(Z.scale(Math.sin(t)))
                  .scale(radius),
              );
            };
            quad(at(i, 0.096), at(i, 0.36), at(i + 1, 0.36), at(i + 1, 0.096), duplicate(colour));
          }
          let q = a.add(Y.scale(sign * 0.0031)).add(Z.scale(0.206));
          label('TORONTO', q.clone(), X.scale(-sign), 0.293, 0.045, 0.001, new M(0xe9ddcc));
          rod(a.add(Z.scale(0.298)), a.add(Z.scale(0.302)).add(Y.scale(sign * 0.007)), 0.027, new M(0xe4d4c3), 9);
        } else {
          let u = new V(0.419, 0.054 * sign, 0.734);
          rod(a.clone(), u.clone(), 0.019, duplicate(frame), 7, 0.024);
          rod(u.clone(), head.clone(), 0.02, duplicate(frame));
        }
      }
    }
    rod(crank.clone(), seat.clone(), 0.028, duplicate(frame), 10);
    rod(crank.sub(X.scale(0.06)), crank.add(X.scale(0.156)).add(Z.scale(0.08)), 0.041, duplicate(frame), 9);
    rod(crank.add(X.scale(0.126)).add(Z.scale(0.071)), head.sub(Z.scale(0.158)), 0.047, duplicate(frame), 9, 0.056);
    rod(head.sub(Z.scale(0.205)), head.clone(), 0.042, duplicate(frame), 9, 0.032);
    rod(crank.sub(Y.scale(0.094)), crank.add(Y.scale(0.094)), 0.026, duplicate(pad));
    rod(crank.sub(Y.scale(0.078)), crank.sub(Y.scale(0.051)), 0.114, new M(0x232626), 16);
    rod(crank.sub(Y.scale(0.059)), rear.sub(Y.scale(0.064)), 0.039, new M(pipe), 7, 0.071);
    let turn = r.sample(-1.51, 1.51);
    for (let s of [1, -1]) {
      let x = crank.add(Y.scale(0.097 * s)),
        p = x.add(new V(Math.cos(turn), 0, Math.sin(turn)).scale(0.164 * s));
      rod(x.clone(), p.clone(), 0.012, duplicate(silver));
      _box(
        p.sub(X.scale(0.04)).sub(Z.scale(0.016)),
        p
          .add(X.scale(0.037))
          .add(Y.scale(s * 0.089))
          .add(Z.scale(0.016)),
        duplicate(pad),
      );
      _box(
        p
          .sub(X.scale(0.031))
          .sub(Z.scale(0.007))
          .add(Y.scale(s * 0.09)),
        p
          .add(X.scale(0.032))
          .add(Y.scale(s * 0.092))
          .add(Z.scale(0.007)),
        new M(0xe8892f),
      );
    }
    let saddle = seat.add(seat.sub(crank).scale(r.sample(0.138, 0.45)));
    rod(seat.clone(), saddle.clone(), 0.017, duplicate(silver));
    rod(seat.sub(Z.scale(0.021)), seat.add(Z.scale(0.024)), 0.032, new M(0x404442));
    _saddle(saddle.clone(), false);
    let bar = head.add(new V(-0.039, 0, 0.178));
    rod(head.clone(), bar.clone(), 0.017, duplicate(silver));
    for (let s of [1, -1]) {
      let p = bar.add(new V(-0.02, s * 0.182, 0.073)),
        q = p.add(new V(-0.073, s * 0.112, 0.028));
      rod(bar.clone(), p.clone(), 0.013, duplicate(silver));
      rod(p.clone(), q.clone(), 0.019, new M(0x1e2022), 9);
      rod(p.clone(), p.add(new V(-0.03, 0.097 * s, -0.039)), 0.009, duplicate(silver), 5);
      let last = p.clone();
      for (let i = 1; i <= 7; i++) {
        let t = i / 7;
        let next = p
          .scale(1 - t)
          .add(head.scale(t))
          .add(new V(0.097, 0.064 * s, -0.028).scale(Math.sin(t * PI)));
        rod(last.clone(), next.clone(), 0.004, new M(pipe), 4);
        last = next;
      }
      let a = new V(0.39, s * 0.149, 0.784),
        b = new V(0.766, s * 0.149, 0.784);
      rod(a.clone(), b.clone(), 0.012, duplicate(frame));
      rod(b.clone(), b.add(Z.scale(0.196)), 0.013, duplicate(frame));
      rod(b.add(Z.scale(0.196)), a.add(Z.scale(0.166)), 0.014, duplicate(frame));
      rod(a.clone(), a.add(Z.scale(0.166)), 0.01, duplicate(frame));
      rod(a.add(Z.scale(0.08)), a.add(X.scale(0.26)), 0.01, duplicate(frame), 6);
    }
    B(0.383, -0.142, 0.767, 0.775, 0.143, 0.788, duplicate(frame));
    B(0.722, -0.151, 0.788, 0.771, 0.152, 0.852, duplicate(pad));
    for (let i = -2; i <= 2; i++) {
      rod(new V(0.752, 0.065 * i, 0.843), new V(0.764, 0.065 * i, 0.976), 0.006, new M(pipe), 5);
    }
    rod(new V(0.765, -0.15, 0.982), new V(0.765, 0.15, 0.982), 0.013, duplicate(frame), 7);
    B(0.764, -0.041, 0.86, 0.796, 0.042, 0.907, new M(0xdad4c2, 0.596));
  });
}

export function dockLine(x, y, axis, n, full, level = 0.145) {
  let r = new Dice((53 * x + 19 * y) >>> 0);
  let pitch = 0.824;
  let normal = axis.cross(Z);
  let start = new V(x, y, level);
  for (let j = 0; j < n; j++) {
    let o = start.add(axis.scale(pitch * j));
    let bike = full ? j % 6 != 1 && j % 5 != 2 : j == 1 || j == 5;
    place(o.clone(), axis.clone(), () => {
      B(-0.414, -0.228, -0.002, 0.408, 0.209, 0.027, new M(0x454342));
      B(-0.396, -0.217, 0.028, 0.392, 0.194, 0.043, new M(0x686762, 0.263));
      for (let t of [-0.318, 0.32]) {
        for (let s of [-0.176, 0.143]) {
          pole(t, s, 0.042, 0.054, 0.014, new M(0x393332), 6);
        }
      }
      let casework = new M(r.tint(0x474948, 0.058), 0.35);
      for (let k of [-0.137, 0.137]) {
        B(k - 0.048, -0.121, 0.043, k + 0.048, 0.124, 0.744, duplicate(casework));
        B(k - 0.047, -0.131, 0.427, k + 0.049, -0.123, 0.701, new M(0x888a84, 0.246));
      }
      B(-0.119, 0.043, 0.044, 0.097, 0.107, 0.683, duplicate(casework));
      B(-0.179, -0.113, 0.727, 0.174, 0.123, 0.829, new M(0x252625));
      B(-0.094, -0.118, 0.706, 0.096, -0.113, 0.797, new M(0x171818));
      B(-0.036, -0.124, 0.768, 0.029, -0.119, 0.779, new M(bike ? 0xa8b09d : 0x74b786, bike ? 0.194 : 1.15));
      for (let k = 0; k < 3; k++) {
        B(0.122, -0.132, 0.653 - 0.014 * k, 0.159, -0.13, 0.661 - 0.014 * k, new M(0x242625));
      }
      for (let s of [-0.182, 0.178]) {
        B(s - 0.009, -0.129, 0.69, s + 0.011, 0.141, 0.822, new M(0x212421, 0.316));
      }
      B(-0.191, -0.144, 0.829, 0.196, 0.155, 0.854, new M(0x222522, 0.211));
      scuff(new V(-0.165, -0.145, 0.834), new V(0.174, -0.145, 0.834), Z.clone(), 0.011, 0x202323, 0xa09887, r, 24);
    });
    block(o.x - 0.182, o.y - 0.168, o.x + 0.182, o.y + 0.168);
    if (bike) {
      let p = o.add(normal.scale(0.901));
      stepThrough(p.clone(), normal.scale(-1), r);
      let a = p.add(normal.scale(0.815)).add(axis.scale(0.222)),
        b = p.sub(normal.scale(0.738)).sub(axis.scale(0.222));
      block(a.x, a.y, b.x, b.y);
    }
  }
}

export function mapCard(f, a, b, z, top) {
  f.panel(a, b, -0.008, z, top, new M(0xd3cbb6));
  let r = new Dice(7252);
  let w = (b - a) / 13,
    h = (top - z) / 19;
  for (let i = 0; i < 13; i++) {
    for (let j = 0; j < 19; j++) {
      let x = a + i * w,
        y = z + j * h;
      let lawn = (i > 6 && i < 10 && j > 6 && j < 11) || (i == 4 && j > 7 && j < 13);
      f.panel(
        x + 0.004,
        x + w - 0.006,
        -0.009,
        y + 0.005,
        y + h - 0.004,
        new M(lawn ? 0x6a8965 : r.pick([0xada997, 0xc2baa7, 0xa69c8d, 0xb6a99b])),
      );
      if (!lawn) {
        f.panel(x + 0.009, x + w * 0.81, -0.011, y + 0.017, y + h * 0.49, new M(0xb1ab9d));
      }
    }
  }
  for (let i of [3, 6, 11]) {
    f.part(a + i * w - 0.003, a + i * w + 0.002, -0.012, -0.011, z, top, new M(0x726d65));
  }
  f.part(a + w * 2, a + w * 11, -0.014, -0.012, z + h * 9, z + h * 9 + 0.008, new M(0x164965));
  f.line(a + 11 * w, -0.011, z + 9 * h, a + 11 * w, -0.015, z + 9 * h, 0.019, new M(0xbd4026, 0.12), 8);
  f.part(a + 9 * w - 0.161, a + 9 * w + 0.061, -0.015, -0.014, z + h * 9.32, z + h * 9.96, new M(0xbe462d));
  f.text('YOU ARE HERE', a + 9 * w - 0.051, -0.017, z + h * 9.634, 0.18, 0.018, 0.001, new M(cream));
}

export function terminal(x, y, ad) {
  place(new V(x, y, 0.145), Y.clone(), () => {
    let edge = new M(0x232627, 0.346),
      side = new M(0x414343, 0.237);
    B(-0.538, -0.313, -0.001, 0.541, 0.31, 0.068, duplicate(side));
    B(-0.489, -0.126, 0.056, 0.49, 0.127, 2.263, duplicate(edge));
    B(-0.504, -0.149, 0.146, 0.502, 0.147, 2.239, duplicate(side));
    B(-0.489, -0.156, 0.138, 0.491, -0.147, 2.261, duplicate(edge));
    pole(0, 0, 2.258, 3.11, 0.054, duplicate(edge));
    let a = new V(-0.583, -0.443, 2.808),
      up = new V(0, 0.865, 0.631);
    face(a.clone(), X.scale(1.16), up.clone(), new M(0x23262b, 0.43));
    face(a.sub(Z.scale(0.038)), X.scale(1.16), up.clone(), new M(0x41403d));
    for (let j = 0; j <= 5; j++) {
      face(a.sub(Z.scale(0.041)).add(X.scale(0.229 * j)), X.scale(0.009), up.clone(), new M(0x5f6361, 0.341));
    }
    for (let k of [0, 0.966]) {
      face(a.sub(Z.scale(0.044)).add(up.scale(k)), X.scale(1.159), up.scale(0.031), new M(0x757169));
    }
    let f = new Wall(-0.158, 1);
    f.text('Willcocks St /', -0.231, -0.006, 2.149, 0.366, 0.061, 0.004, new M(cream));
    f.text('St. George St', -0.247, -0.006, 2.068, 0.337, 0.052, 0.004, new M(cream));
    f.line(0.341, 0, 2.129, 0.341, -0.007, 2.129, 0.059, new M(0x1a8067), 18);
    if (ad) {
      f.part(-0.444, 0.443, -0.006, 0, 0.527, 1.989, new M(0xc45024, 0.148));
      f.text('Bike Share Toronto', -0.038, -0.01, 1.838, 0.687, 0.083, 0.003, new M(0xf6dabb));
      f.text('Willcocks Common', -0.021, -0.012, 1.57, 0.701, 0.071, 0.003, new M(0xffe4c1));
      for (let k of [-0.182, 0.182]) {
        ring(f.p(k, -0.012, 1.041), X.clone(), Z.clone(), 0.129, 0.012, new M(cream), 19);
      }
      for (let path of [
        [-0.18, 1.04, 0, 1.04],
        [-0.18, 1.04, -0.057, 1.24],
        [0, 1.04, -0.057, 1.24],
        [-0.057, 1.24, 0.094, 1.214],
        [0.094, 1.214, 0.18, 1.04],
        [0.094, 1.214, 0, 1.04],
      ]) {
        f.line(path[0], -0.014, path[1], path[2], -0.014, path[3], 0.008, new M(cream), 6);
      }
      f.text('TORONTO', 0, -0.012, 0.733, 0.407, 0.061, 0.004, new M(0xffd9b2));
    } else {
      f.panel(-0.439, 0.447, -0.011, 0.54, 1.93, new M(0x202c30));
      f.text('Bike Share Toronto', 0, -0.016, 1.77, 0.767, 0.093, 0.004, new M(0xf7f3ea));
      f.part(-0.249, 0.242, -0.051, 0, 1.182, 1.589, new M(0x404844));
      f.panel(-0.213, 0.202, -0.053, 1.216, 1.564, new M(0x98754f, 1.053));
      f.text('RETURN BIKE', 0.013, -0.059, 1.393, 0.301, 0.049, 0.003, new M(cream));
      f.part(-0.203, 0.205, -0.071, -0.012, 0.922, 1.116, new M(0x131412));
      for (let i = 0; i < 10; i++) {
        f.part(-0.158 + i * 0.033, -0.134 + i * 0.033, -0.083, -0.06, 1.025, 1.058, new M(0x6e716f));
      }
    }
    f = new Wall(0.149, -1);
    f.panel(-0.439, 0.438, -0.005, 0.445, 2.077, new M(0x667268));
    f.text('Bike Share Toronto', 0, -0.007, 1.982, 0.721, 0.079, 0.002, new M(cream));
    mapCard(f, -0.392, 0.383, 0.625, 1.819);
  });
  block(x - 0.229, y - 0.501, x + 0.225, y + 0.496);
}

export function mail() {
  group('St George / worn postal box and pedestrian zone');
  place(new V(449.935, -3.347, 0.143), Y.clone(), () => {
    let ink = new M(0xac2130, 0.251),
      black = new M(0x2a2c2c, 0.23);
    let r = new Dice(875461);
    B(-0.324, -0.306, 0, 0.317, 0.308, 0.434, duplicate(black));
    for (let i = -9; i <= 9; i++) {
      B(-0.316, i * 0.032, 0.003, 0.322, i * 0.032 + 0.011, 0.437, new M(0x525350, 0.374));
      B(i * 0.033, -0.32, 0.007, i * 0.033 + 0.013, -0.304, 0.433, new M(0x535456, 0.293));
    }
    B(-0.333, -0.327, 0.437, 0.328, 0.323, 1.267, ink);
    B(-0.339, -0.353, 1.183, 0.34, 0.334, 1.278, ink);
    B(-0.337, -0.377, 1.226, 0.336, 0.34, 1.281, new M(0xb1272b, 0.336));
    for (let j = 0; j < 29; j++) {
      let z = 0.464 + j * 0.028;
      for (let i = -7; i <= 7; i++) {
        let u = 0.04 * i + 0.024 * (j & 1);
        let col = r.pick([0x87202d, 0xb6363e, 0x771522, 0x993540, 0xd64b42]);
        for (let k = 0; k < 3; k++) {
          let w = r.sample(0.004, 0.01),
            t = z + k * 0.006;
          B(u, -0.3281, t, u + w, -0.3272, t + 0.004, new M(col));
          B(0.329, u, t, 0.33, u + w, t + 0.0037, new M(col));
        }
      }
    }
    B(-0.291, -0.356, 1.066, 0.28, -0.329, 1.17, duplicate(black));
    B(-0.279, -0.383, 1.117, 0.274, -0.353, 1.182, new M(0x737073));
    B(-0.268, -0.373, 0.964, 0.278, -0.329, 1.014, new M(cream));
    let f = new Wall(-0.334, 1);
    f.text('CANADA', -0.153, -0.043, 0.984, 0.184, 0.035, 0.002, new M(0xb31b2a));
    f.text('POST', 0.153, -0.043, 0.984, 0.13, 0.035, 0.002, new M(0x213654));
    f.part(-0.225, 0.191, -0.001, 0.003, 0.521, 0.884, new M(0xe0dacc));
    f.text('MAIL', 0.031, -0.006, 0.81, 0.154, 0.039, 0.002, duplicate(black));
    for (let j = 0; j < 12; j++) {
      f.panel(-0.173, r.sample(0.013, 0.146), -0.006, 0.556 + 0.017 * j, 0.562 + 0.017 * j, new M(0x524e46));
    }
    for (let n = 0; n < 34; n++) {
      let u = r.sample(-0.234, 0.23),
        k = r.sample(0.47, 1.27);
      scuff(
        new V(0.333, u, k),
        new V(0.334, u + r.sample(-0.117, 0.107), k + r.sample(-0.06, 0.07)),
        Z.clone(),
        0.041,
        0x8c2936,
        0x3f3f3d,
        r,
        14,
      );
    }
    scuff(new V(-0.322, -0.38, 1.252), new V(0.318, -0.38, 1.252), Z.clone(), 0.029, 0xb1272b, 0x573d34, r, 166);
  });
  block(449.616, -3.692, 450.271, -3.014);
}

export function equipmentSeating(x, y) {
  let cast = new M(0x242625, 0.291);
  let at = new V(x, y, 0.145);
  for (let h of [0.409, 0.452, 0.641]) {
    let radius = h > 0.55 ? 0.572 : h > 0.45 ? 0.996 : 0.76;
    ring(at.add(Z.scale(h)), X.clone(), Y.clone(), radius, 0.022, duplicate(cast), 48);
  }
  for (let i = 0; i < 68; i++) {
    let t = (PI * 2 * i) / 68;
    let u = new V(Math.cos(t), Math.sin(t), 0),
      w = u.cross(Z);
    let p = (k, h) => {
      return at.add(u.scale(k)).add(Z.scale(h));
    };
    if (i % 4 == 0) {
      rod(p(0.427, 0.012), p(0.427, 0.431), 0.018, duplicate(cast), 6);
      rod(p(0.912, 0.013), p(0.912, 0.425), 0.018, duplicate(cast), 6);
      rod(p(0.416, 0.42), p(0.991, 0.411), 0.018, duplicate(cast), 6);
    }
    let a = p(0.994, 0.446);
    for (let [k, h] of [
      [1.003, 0.467],
      [0.972, 0.484],
      [0.705, 0.466],
      [0.641, 0.507],
      [0.591, 0.654],
      [0.484, 0.827],
    ]) {
      let b = p(k, h);
      quad(a.sub(w.scale(0.023)), a.add(w.scale(0.023)), b.add(w.scale(0.023)), b.sub(w.scale(0.023)), duplicate(cast));
      quad(
        a.sub(w.scale(0.023)).sub(Z.scale(0.012)),
        a.sub(w.scale(0.023)),
        b.sub(w.scale(0.023)),
        b.sub(w.scale(0.023)).sub(Z.scale(0.012)),
        duplicate(cast),
      );
      a = b;
    }
    if (i % 17 == 0) {
      rod(p(0.661, 0.487), p(0.762, 0.722), 0.019, duplicate(cast));
      rod(p(0.762, 0.722), p(0.969, 0.713), 0.02, duplicate(cast));
      rod(p(0.969, 0.713), p(0.969, 0.479), 0.017, duplicate(cast));
    }
  }
  ring(at.add(Z.scale(0.816)), X.clone(), Y.clone(), 0.49, 0.016, duplicate(cast), 44);
  block(x - 0.77, y - 0.765, x + 0.779, y + 0.774);
}

export function equipmentBoard(x, y, z, dir) {
  place(new V(x, y, z), dir.clone(), () => {
    for (let s of [1, -1]) {
      pole(0.452 * s, 0, -0.028, 1.895, 0.024, new M(0x4e4e4c, 0.271), 7);
      B(0.452 * s - 0.078, -0.087, 0.013, 0.452 * s + 0.082, 0.089, 0.052, new M(0x343331));
    }
    B(-0.49, -0.047, 0.25, 0.492, 0.049, 1.942, new M(0x73716d, 0.319));
    for (let s of [1, -1]) {
      let panel = new Wall(-0.051 * s, s);
      panel.text('Campus Map', -0.17 * s, -0.003, 1.823, 0.48, 0.069, 0.002, new M(cream));
      mapCard(panel, -0.427, 0.427, 0.65, 1.727);
      panel.text('Willcocks Common', -0.018 * s, -0.007, 0.531, 0.743, 0.075, 0.003, new M(0xedeadd));
      panel.text('University of Toronto', 0.062 * s, -0.006, 0.39, 0.558, 0.052, 0.002, new M(cream));
    }
  });
  block(x - 0.229, y - 0.463, x + 0.227, y + 0.472);
}

export function equipmentPlaza() {
  group('Willcocks Common / campus map and circular benches');
  equipmentBoard(336.51, _axis(336.51) + 5.514, 0.132, Y.clone());
  equipmentSeating(448.5, 6.68);
  equipmentSeating(449.8, 21.4);
  waste(451.246, 4.894, 0.145, 0);
  mail();
  group('St George / docked bicycles at Willcocks Street');
  dockLine(455.36, 13.961, Y.scale(-1), 11, false);
  dockLine(455.376, 30.53, Y.scale(-1), 16, true);
  dockLine(445.911, -2.134, X.scale(-1), 2, false);
  terminal(455.36, 4.638, false);
  terminal(446.888, -1.43, true);
}
