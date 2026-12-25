import { Z, Y } from '../../../simulation/campus/coordinates.js';
import { rod, B, PI, steel, pole } from '../core/geometry.js';
import { wcGrade } from '../../../simulation/campus/grade.js';
import { M, block, group } from '../../../engine/geometry/context.js';
import { V, duplicate } from '../../../engine/geometry/math.js';
import { oval } from '../core/shapes.js';
import { strap } from './crossing.js';
import { place } from '../buildings/design.js';
import { axis } from '../../../simulation/campus/plan.js';
import { equipmentTimber, service } from '../buildings/timber.js';

export function catenary(a, b, slack, radius, m, n = 11, twist = 0) {
  let last = a.clone(),
    u = b.sub(a).cross(Z).unit();
  for (let i = 1; i <= n; i++) {
    let t = i / n;
    let q = a.add(b.sub(a).scale(t)).sub(
      Z.scale(slack)
        .add(u.scale(twist))
        .scale(4 * t * (1 - t)),
    );
    rod(last.clone(), q.clone(), radius, m, 5);
    last = q;
  }
}

export function postLamp(x, y) {
  let z = wcGrade(x, y);
  let coating = new M(0x262627, 0.262);
  let a = new V(x, y, z);
  B(x - 0.144, y - 0.145, z - 0.006, x + 0.146, y + 0.145, z + 0.027, duplicate(coating));
  for (let k = 0; k < 4; k++) {
    let t = PI * (0.25 + 0.5 * k);
    let p = a.add(new V(Math.cos(t), Math.sin(t), 0).scale(0.165));
    rod(p.add(Z.scale(0.027)), p.add(Z.scale(0.054)), 0.014, new M(0x605e55), 6);
  }
  rod(a.add(Z.scale(0.019)), new V(x, y, 4.57), 0.076, duplicate(coating), 14, 0.052);
  for (let i = 0; i < 12; i++) {
    let t = (i * PI) / 6;
    let k = new V(Math.cos(t), Math.sin(t), 0);
    rod(a.add(k.scale(0.076)).add(Z.scale(0.183)), new V(x, y, 4.229).add(k.scale(0.054)), 0.006, new M(0x17191a), 4);
  }
  let cone = (b, h, r, f, m) => {
    rod(new V(x, y, b), new V(x, y, h), r, m, 18, f);
  };
  cone(z + 0.028, z + 0.087, 0.135, 0.126, duplicate(coating));
  cone(z + 0.088, z + 0.291, 0.119, 0.091, duplicate(coating));
  cone(4.196, 4.287, 0.068, 0.097, duplicate(coating));
  cone(4.28, 4.407, 0.094, 0.087, duplicate(coating));
  cone(4.407, 4.431, 0.108, 0.132, duplicate(coating));
  cone(4.431, 4.474, 0.127, 0.127, duplicate(coating));
  cone(4.475, 4.691, 0.122, 0.197, new M(0xffdbab, 6.031));
  cone(4.691, 4.732, 0.213, 0.201, duplicate(coating));
  oval(new V(x, y, 4.749), new V(0.196, 0.196, 0.087), duplicate(coating), 18, 5);
  cone(4.777, 4.884, 0.045, 0.04, duplicate(coating));
  for (let i = 0; i < 5; i++) {
    let t = i * PI * 0.4;
    let k = new V(Math.cos(t), Math.sin(t), 0);
    rod(new V(x, y, 4.47).add(k.scale(0.125)), new V(x, y, 4.725).add(k.scale(0.203)), 0.006, new M(0x3d3933), 5);
  }
  block(x - 0.113, y - 0.114, x + 0.112, y + 0.11);
}

export function cobra(p, tip, steelPole) {
  let alloy = new M(0xa9a39a, 0.37),
    base = new M(0x64605e, 0.265),
    cast = new M(0x8b877f, 0.334);
  let w = tip.sub(p).cross(Z).unit(),
    u = Z.cross(w);
  let span = tip.sub(p).cross(Z).len(),
    drop = steelPole ? 1.18 : 0.867;
  let root = p.add(Z.scale(tip.z - p.z - drop));
  let edge = tip.sub(u.scale(0.423)).add(Z.scale(0.173));
  let b = root.clone(),
    c = root.sub(Z.scale(0.447));
  for (let i = 1; i <= 14; i++) {
    let t = i / 14;
    let q = root
      .scale(1 - t)
      .add(edge.scale(t))
      .add(Z.scale((0.536 + 0.049 * span) * 4 * t * (1 - t)));
    let r = root
      .scale(1 - t)
      .add(edge.scale(t))
      .sub(Z.scale(0.447 * (1 - t)));
    rod(b.clone(), q.clone(), steelPole ? 0.046 : 0.034, duplicate(alloy), 8);
    if (i <= 10) {
      rod(c.clone(), r.clone(), steelPole ? 0.031 : 0.022, duplicate(cast), 6);
      if (i == 10) {
        rod(q.clone(), r.clone(), steelPole ? 0.027 : 0.019, duplicate(cast), 7);
      }
    }
    b = q;
    c = r;
  }
  for (let z of [root.z, root.z - 0.447]) {
    strap(new V(p.x, p.y, z), steelPole ? 0.139 : 0.126, 2);
    let t = new V(p.x, p.y, z);
    rod(t.clone(), t.add(u.scale(0.203)), 0.058, duplicate(base), 6);
    rod(t.sub(w.scale(0.163)), t.add(w.scale(0.163)), 0.022, new M(steel), 6);
  }
  place(tip.clone(), u.clone(), () => {
    oval(new V(0, 0, 0.192), new V(0.476, 0.198, 0.107), duplicate(alloy), 20, 6, 0.683);
    oval(new V(0.071, 0, 0.096), new V(0.347, 0.186, 0.036), duplicate(base), 18, 4, 0.72);
    oval(new V(0.061, 0, 0.079), new V(0.324, 0.174, 0.054), new M(0xffdfb0, 6.063), 20, 5, 0.81);
    pole(-0.159, 0, 0.256, 0.326, 0.041, new M(0x656467), 8);
    for (let i = -5; i <= 5; i++) {
      B(-0.279 + i * 0.027, -0.142, 0.13, -0.268 + i * 0.027, 0.144, 0.241, duplicate(cast));
    }
    B(-0.437, -0.076, 0.097, -0.318, 0.076, 0.243, new M(0x686860));
    for (let s of [1, -1]) {
      rod(new V(0.032, s * 0.189, 0.146), new V(0.179, s * 0.178, 0.141), 0.008, duplicate(base), 6);
    }
  });
}

export function overhead() {
  group('Willcocks Street / timber poles, curved arms, crossarms and services');
  let last = Array.from({ length: 5 }, () => new V());
  let i = 0;
  for (let [x, y] of [
    [16, 2.85],
    [48, 3.37],
    [77, 3.48],
    [110, 3.58],
    [166, 3.77],
    [202.4, 3.39],
    [232.8, 3.0],
    [266.9, 2.52],
    [301.5, 2.03],
  ]) {
    let d = x < 140 ? 4.338 : 4.876;
    let p = new V(x, axis(x) + d, wcGrade(x, axis(x) + d));
    equipmentTimber(p.x, p.y, 10.647, x);
    cobra(p.clone(), new V(x, y, 7.13), false);
    B(x - 0.059, p.y - 1.307, 9.971, x + 0.078, p.y + 1.307, 10.11, new M(0x644838));
    rod(p.add(Z.scale(8.786)), new V(x, p.y - 1.061, 9.997), 0.019, new M(0x645e5a), 6);
    rod(p.add(Z.scale(8.786)), new V(x, p.y + 1.061, 9.997), 0.019, new M(0x645e5a), 6);
    for (let j = 0; j < 5; j++) {
      let q = p.add(
        new V(
          0.015,
          j == 0 ? -1.136 : j == 1 ? 0.431 : j == 2 ? 1.104 : j == 3 ? -0.23 : 0.218,
          j < 3 ? 10.184 : j == 3 ? 8.691 : 5.373,
        ),
      );
      if (j >= 3) {
        rod(new V(x, p.y, q.z - 0.121), q.sub(Z.scale(0.121)), 0.021, new M(steel), 6);
      }
      for (let k = 0; k < 4; k++) {
        let m = q.sub(Z.scale(0.148 - k * 0.04));
        rod(m.clone(), m.add(Z.scale(0.029)), 0.056, new M(0x554038, 0.392), 8, 0.039);
      }
      rod(q.sub(Z.scale(0.138)), q.add(Z.scale(0.041)), 0.021, new M(0x322d2d), 6);
      if (i) {
        let h = i == 4 ? 0.87 : j == 4 ? 0.51 : 0.392;
        if (j == 4 && i == 4) {
          catenary(last[j].clone(), last[j].add(Z.scale(3.173)), 0.023, 0.018, new M(0x363332), 4);
          catenary(last[j].add(Z.scale(3.173)), q.add(Z.scale(3.173)), 0.564, 0.016, new M(0x363332));
          catenary(q.add(Z.scale(3.173)), q.clone(), 0.023, 0.018, new M(0x363332), 4);
        } else {
          catenary(last[j].clone(), q.clone(), h, j == 4 ? 0.021 : 0.0091, new M(0x373331), 11, 0.055 * (j - 2));
        }
      }
      last[j] = q;
    }
    if (i < 4) {
      let sockets = [
        new V(13.128, 18.28, 5.127),
        new V(24.004, 18.57, 5.194),
        new V(41.673, 18.63, 5.284),
        new V(55.243, 17.18, 5.398),
        new V(71.121, 15.67, 5.611),
        new V(84.068, 15.87, 4.943),
        new V(107.439, 15.09, 5.541),
        new V(116.219, 15.09, 5.842),
      ];
      for (let k = 0; k < 2; k++) {
        service(last[4].clone(), sockets[2 * i + k].clone(), -1, 0.314 + 0.038 * k);
      }
    }
    if (i == 1 || i == 6) {
      let core = p.add(new V(-0.35, 0, 7.443));
      rod(core.sub(Z.scale(0.373)), core.add(Z.scale(0.363)), 0.221, new M(0x737770, 0.184), 16);
      rod(core.add(Z.scale(0.353)), core.add(Z.scale(0.406)), 0.249, new M(0x494f4a), 16);
      for (let s of [-0.241, 0.238]) {
        rod(core.add(Z.scale(s)), p.add(Z.scale(7.443 + s)), 0.038, new M(0x423c37), 6);
      }
      for (let s of [-0.094, 0.093]) {
        let t = core.add(Z.scale(0.409)).add(Y.scale(s));
        rod(t.clone(), t.add(Z.scale(0.167)), 0.043, new M(0x635141), 7);
        catenary(t.add(Z.scale(0.167)), last[3].clone(), 0.185, 0.012, new M(0x251e18), 7, s * 3);
      }
    }
    i++;
  }
  group('Spadina / road luminaires');
  for (let side of [-1, 1]) {
    for (let y of [-15.5, 15.5]) {
      let x = side < 0 ? 129.421 : 160.573;
      let p = new V(x, y, 0.145);
      rod(p.sub(Z.scale(0.071)), p.add(Z.scale(9.07)), 0.154, new M(0x898480, 0.241), 12, 0.071);
      rod(p.sub(Z.scale(0.026)), p.add(Z.scale(0.25)), 0.184, new M(0x64635f), 8);
      cobra(p.clone(), new V(side < 0 ? 134.2 : 155.2, y, 7.9), true);
      block(p.x - 0.164, p.y - 0.164, p.x + 0.164, p.y + 0.164);
    }
  }
  group('Willcocks Common / pedestrian luminaires');
  for (let [x, y] of [
    [335, 3.79],
    [365, 3.87],
    [398, 3.98],
    [427, 4.1],
    [445.4, 6.83],
    [446.75, 22.04],
  ]) {
    postLamp(x, y);
  }
}
