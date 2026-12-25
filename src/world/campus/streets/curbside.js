import { wcGrade } from '../../../simulation/campus/grade.js';
import { Dice, place, label, Wall } from '../buildings/design.js';
import { V, duplicate, nearest } from '../../../engine/geometry/math.js';
import { M, block, group } from '../../../engine/geometry/context.js';
import { pole, PI, rod, quad, B, face } from '../core/geometry.js';
import { patchMesh } from '../core/shapes.js';
import { Z, X, Y } from '../../../simulation/campus/coordinates.js';
import { chain, scuff } from './equipment.js';
import { axis as _axis } from '../../../simulation/campus/plan.js';

export function hydrant(x, y, direction = 0, campusRed = false) {
  let z = wcGrade(x, y);
  let rng = new Dice((x * 991) >>> 0);
  place(new V(x, y, z), new V(Math.cos(direction), Math.sin(direction), 0), () => {
    let paint = new M(rng.tint(campusRed ? 0xab3127 : 0xe2b558, 0.079), 0.178),
      base = new M(0x2f302f, 0.269),
      old = new M(0x795434, 0.163);
    let nozzle = new M(campusRed ? 0xba3d2f : 0x183b80, 0.257);
    pole(0, 0, -0.129, 0.181, 0.137, duplicate(base), 17);
    pole(0, 0, 0.142, 0.196, 0.181, new M(0x5c5141), 21);
    let shape = (m, profile, seg) => {
      patchMesh(
        seg,
        profile.length - 1,
        m,
        (u, t) => {
          let [z, r] = profile[nearest(t * (profile.length - 1))];
          return new V(r * Math.cos(u * 2 * PI), r * Math.sin(u * 2 * PI), z);
        },
        true,
      );
    };
    shape(
      paint,
      [
        [0.183, 0.184],
        [0.21, 0.184],
        [0.215, 0.156],
        [0.231, 0.139],
        [0.261, 0.126],
        [0.59, 0.122],
        [0.633, 0.141],
        [0.722, 0.144],
        [0.766, 0.129],
        [0.784, 0.119],
        [0.793, 0.118],
      ],
      28,
    );
    shape(
      paint,
      [
        [0.797, 0.117],
        [0.811, 0.121],
        [0.856, 0.107],
        [0.871, 0.095],
        [0.889, 0.072],
        [0.891, 0.003],
      ],
      24,
    );
    pole(0, 0, 0.758, 0.808, 0.117, new M(0x463f37), 16);
    pole(0, 0, 0.89, 0.933, 0.032, duplicate(base), 5);
    let n = 8;
    for (let j = 0; j < n; j++) {
      let k = (j * 2 * PI) / n;
      let a = new V(0.152 * Math.cos(k), 0.152 * Math.sin(k), 0.171);
      rod(a.sub(Z.scale(0.017)), a.add(Z.scale(0.054)), 0.016, duplicate(old), 6);
      rod(a.add(Z.scale(0.046)), a.add(Z.scale(0.061)), 0.021, paint, 6);
    }
    for (let i = 0; i < 3; i++) {
      let axis = i == 0 ? X.clone() : i == 1 ? X.scale(-1) : Y.scale(-1),
        u = axis.cross(Z);
      let at = new V(0, 0, i == 2 ? 0.592 : 0.629);
      let r = i == 2 ? 0.105 : 0.088;
      let cap = duplicate(i == 2 && !campusRed ? base : nozzle);
      rod(at.add(axis.scale(0.105)), at.add(axis.scale(0.163)), r + 0.003, paint, 18, r);
      rod(at.add(axis.scale(0.163)), at.add(axis.scale(0.191)), r + 0.007, duplicate(cap), 18);
      rod(at.add(axis.scale(0.191)), at.add(axis.scale(0.217)), r + 0.003, duplicate(cap), 18, r * 0.69);
      rod(at.add(axis.scale(0.218)), at.add(axis.scale(0.258)), 0.031, duplicate(i == 2 ? base : paint), 5);
      rod(at.add(axis.scale(0.161)), at.add(axis.scale(0.169)), r + 0.011, duplicate(cap), 20);
      rod(at.add(axis.scale(0.217)), at.add(axis.scale(0.219)), 0.058, duplicate(cap), 14);
      for (let j = 0; j < 13; j++) {
        let a = (j * PI * 2) / 13;
        let p = at.add(
          u
            .scale(Math.cos(a))
            .add(Z.scale(Math.sin(a)))
            .scale(r)
            .scale(0.96),
        );
        rod(p.add(axis.scale(0.173)), p.add(axis.scale(0.193)), 0.005, duplicate(cap), 4);
      }
      if (i == 2) {
        chain(
          at.add(axis.scale(0.197)).sub(Z.scale(0.09)),
          at.add(X.scale(0.101)).add(axis.scale(0.114)).sub(Z.scale(0.051)),
          0.142,
          0.442,
        );
      }
    }
    for (let j = 0; j < 7; j++) {
      let z = 0.243 + 0.012 * j;
      rod(new V(0, -0.123, z), new V(0, -0.127, z), 0.003, new M(0x7e622e), 5);
    }
    label('1983', new V(0, -0.128, 0.374), X.clone(), 0.067, 0.023, 0.002, new M(campusRed ? 0x932717 : 0xc49943));
    for (let j = 0; j < 344; j++) {
      let k = rng.sample(0, 2 * PI),
        z = rng.sample(0.235, 0.578),
        h = rng.sample(0.0007, 0.009),
        w = rng.sample(0.001, 0.007);
      let r = 0.128 - (z - 0.236) * 0.009;
      if (z < 0.263) {
        r += 0.011 * Math.max(0, (0.261 - z) / 0.028);
      }
      let u = new V(Math.cos(k), Math.sin(k), 0),
        a = u.scale(r).add(Z.scale(z)),
        b = u.cross(Z).scale(w);
      quad(
        a.sub(b),
        a.add(Z.scale(h)),
        a.add(b),
        a.sub(Z.scale(h).scale(0.7)),
        new M(rng.pick([0x9b743b, 0x816140, 0xa57d3b, 0xe7c062, 0xb49448])),
      );
    }
  });
  block(x - 0.186, y - 0.207, x + 0.19, y + 0.16);
}

export function pay() {
  group('Green P / Willcocks Street pay station 3406');
  let x = 242.373,
    y = _axis(x) - 6.89;
  place(new V(x, y, 0.145), X.clone(), () => {
    let shell = new M(0x191a1c, 0.294),
      rim = new M(0x393939, 0.314),
      alu = new M(0xa6a4a3, 0.331),
      white = new M(0xd9d8ce, 0.103);
    B(-0.279, -0.193, 0.016, 0.278, 0.185, 1.713, duplicate(shell));
    B(-0.284, -0.198, 0.021, 0.284, 0.196, 0.059, new M(0x242425));
    B(-0.244, -0.211, 0.137, 0.249, -0.191, 0.784, new M(0x0e0f11));
    B(-0.224, -0.215, 0.144, 0.223, -0.21, 0.766, duplicate(shell));
    B(-0.278, -0.234, 1.679, 0.279, 0.191, 1.734, new M(0x151519));
    B(-0.267, -0.212, 0.883, 0.263, -0.192, 1.638, new M(0x333336));
    let f = new Wall(-0.21, 1);
    f.frame(-0.232, 0.234, -0.012, 0.004, 0.919, 1.601, 0.012, new M(0x101113));
    f.part(-0.219, 0.219, -0.011, -0.003, 0.934, 1.59, duplicate(alu));
    f.part(-0.17, 0.174, -0.026, -0.011, 1.239, 1.55, new M(0x303232));
    f.part(-0.156, 0.155, -0.029, -0.025, 1.267, 1.537, new M(0x101211));
    f.panel(-0.123, 0.126, -0.031, 1.301, 1.488, new M(0x243739, 0.484));
    f.text('PAY BY PLATE', 0, -0.033, 1.415, 0.211, 0.031, 0.002, new M(0xafb9a3));
    for (let a of [-0.109, -0.068, -0.027, 0.014, 0.055, 0.096]) {
      f.part(a, a + 0.027, -0.034, -0.031, 1.321, 1.337, new M(0x54705c));
    }
    f.line(-0.137, -0.012, 1.124, -0.137, -0.047, 1.124, 0.018, new M(0x1b241f), 9);
    f.line(-0.143, -0.015, 1.114, -0.143, -0.039, 1.114, 0.036, new M(0x20383c, 0.497), 14);
    f.part(0.064, 0.178, -0.031, -0.011, 0.984, 1.041, new M(0x303a34));
    f.part(0.071, 0.167, -0.052, -0.031, 1.02, 1.051, new M(0x136044));
    f.part(0.093, 0.127, -0.042, -0.032, 0.989, 1.027, new M(0x161817));
    f.part(-0.064, 0.022, -0.019, -0.012, 0.963, 1.047, new M(0x1d2927));
    f.text('Tap', -0.022, -0.021, 1.018, 0.047, 0.023, 0.002, new M(0xe1e3db));
    f.text('RECEIPT', 0.124, -0.02, 0.954, 0.076, 0.011, 0.002, new M(0x262b29));
    B(-0.126, -0.245, 0.837, 0.125, -0.211, 0.875, new M(0x28282b));
    B(-0.108, -0.249, 0.856, 0.111, -0.245, 0.868, new M(0x131213));
    for (let i of [1, -1]) {
      let n = X.scale(i),
        t = Y.scale(i);
      rod(n.scale(0.281).add(Z.scale(1.562)), n.scale(0.285).add(Z.scale(1.562)), 0.109, duplicate(white), 20);
      rod(n.scale(0.286).add(Z.scale(1.562)), n.scale(0.289).add(Z.scale(1.562)), 0.098, new M(0x196343), 20);
      label('P', n.scale(0.29).add(Z.scale(1.563)), t.clone(), 0.086, 0.123, 0.001, new M(0xe6e7dc));
      face(n.scale(0.282).sub(t.scale(0.126)).add(Z.scale(0.832)), t.scale(0.252), Z.scale(0.582), duplicate(white));
      face(n.scale(0.283).sub(t.scale(0.127)).add(Z.scale(0.822)), t.scale(0.254), Z.scale(0.038), new M(0x236d51));
      label('LOCATION ID', n.scale(0.284).add(Z.scale(1.383)), t.clone(), 0.19, 0.029, 0.002, new M(0x212830));
      label('3406', n.scale(0.284).add(Z.scale(1.311)), t.clone(), 0.207, 0.076, 0.002, new M(0x112441));
      label('Park. Pay. Go.', n.scale(0.284).add(Z.scale(1.192)), t.clone(), 0.212, 0.032, 0.002, new M(0x293531));
      label('Payment Options', n.scale(0.284).add(Z.scale(1.127)), t.clone(), 0.204, 0.017, 0.002, new M(0x314038));
      for (let j = 0; j < 3; j++) {
        rod(
          n
            .scale(0.282)
            .add(t.scale(0.081))
            .add(Z.scale(1.026 - 0.062 * j)),
          n
            .scale(0.284)
            .add(t.scale(0.081))
            .add(Z.scale(1.026 - 0.062 * j)),
          0.021,
          new M(0x22684e),
          10,
        );
        face(
          n
            .scale(0.284)
            .sub(t.scale(0.08))
            .add(Z.scale(1.019 - 0.062 * j)),
          t.scale(0.121),
          Z.scale(0.007),
          new M(0x454e47),
        );
      }
    }
    let a = new V(-0.354, -0.279, 1.788),
      w = X.scale(0.715),
      h = new V(0, 0.529, 0.249);
    for (let u of [0.044, 0.643]) {
      let q = a.add(X.scale(u));
      rod(new V(q.x, 0.121, 1.69), q.add(h.scale(0.716)), 0.013, duplicate(rim));
      rod(new V(q.x, -0.113, 1.723), q.add(h.scale(0.22)), 0.014, duplicate(rim));
    }
    face(a.clone(), w.clone(), h.clone(), new M(0x172432, 0.641));
    face(a.sub(Z.scale(0.026)), w.clone(), h.clone(), duplicate(shell));
    face(a.sub(Z.scale(0.027)), w.clone(), Z.scale(0.027), duplicate(rim));
    for (let t of [0, 1]) {
      face(a.add(w.scale(t)).sub(Z.scale(0.027)), h.clone(), Z.scale(0.027), duplicate(rim));
    }
    face(a.add(h).sub(Z.scale(0.027)), w.clone(), Z.scale(0.027), duplicate(rim));
    for (let i = 0; i <= 5; i++) {
      face(a.add(X.scale(0.1415).scale(i)).add(Z.scale(0.002)), X.scale(0.004), h.clone(), new M(0x757879));
    }
    for (let j = 0; j <= 4; j++) {
      face(a.add(h.scale(0.246 * j)).add(Z.scale(0.002)), w.clone(), h.scale(0.006), new M(0x686968));
    }
    let r = new Dice(112143);
    scuff(new V(-0.234, -0.217, 0.148), new V(0.239, -0.217, 0.148), Z.clone(), 0.047, 0x161619, 0x7e7b74, r);
    scuff(new V(0.284, -0.183, 0.065), new V(0.284, -0.183, 1.6), Y.clone(), 0.034, 0x181a1a, 0x494444, r);
    scuff(new V(-0.266, -0.233, 1.706), new V(0.258, -0.233, 1.706), Z.clone(), 0.022, 0x181a1a, 0x766f62, r);
  });
  block(x - 0.292, y - 0.237, x + 0.293, y + 0.242);
}

export function keepers() {
  group('Waterworks / cast hydrants and chained caps');
  hydrant(183.092, _axis(183.092) - 4.998, 0.136);
  hydrant(237.481, _axis(237.481) - 5.33, -0.08);
  hydrant(281.136, _axis(281.136) + 5.346, 3.18);
  hydrant(68.061, _axis(68.061) + 4.317, 3.013);
  hydrant(24.641, _axis(24.641) - 4.449, -0.225);
  hydrant(469.527, 79.811, 1.642);
  pay();
}
