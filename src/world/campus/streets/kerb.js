import { wcGrade } from '../../../simulation/campus/grade.js';
import { M, block, group, scene } from '../../../engine/geometry/context.js';
import { place, Wall, label } from '../buildings/design.js';
import { B, rod, ring, red as _red, steel, PI, quad, face, iron2, cream, black } from '../core/geometry.js';
import { duplicate, V } from '../../../engine/geometry/math.js';
import { X, Z, Y } from '../../../simulation/campus/coordinates.js';
import { equipmentTimber, service as _service } from '../buildings/timber.js';
import { axis, halfRoad } from '../../../simulation/campus/plan.js';
import { equipmentBlade } from './crossing.js';
import { catenary } from './lights.js';
import { car } from '../../../modeling/vehicles/campus/vehicle.js';

export function parkingPost(p, right, paid, ban = false) {
  let z = wcGrade(p.x, p.y);
  p.z = z;
  let zinc = new M(0x94918b, 0.383),
    rim = new M(0x675e54, 0.308),
    dark = new M(0x1a2023, 0.069),
    green = new M(0x145234, 0.161);
  place(p.clone(), right.clone(), () => {
    B(-0.031, -0.022, -0.107, 0.031, -0.016, 2.759, duplicate(zinc));
    for (let s of [-0.028, 0.028]) {
      B(s - 0.003, -0.017, -0.087, s + 0.003, 0.023, 2.761, duplicate(rim));
      B(s, 0.019, -0.091, s + (s < 0 ? -0.017 : 0.017), 0.024, 2.762, duplicate(zinc));
    }
    for (let j = 0; j < 82; j++) {
      let h = 0.081 + j * 0.032;
      rod(new V(0, -0.023, h), new V(0, -0.02, h), 0.0065, new M(0x3c3c3c), 7);
    }
    for (let s of [-1, 1]) {
      let a = s > 0 ? -0.028 : 0.031;
      let f = new Wall(a, s);
      f.part(-0.165, 0.165, -0.002, 0.005, 1.933, 2.782, duplicate(zinc));
      f.part(-0.161, 0.161, -0.005, -0.002, 1.94, 2.779, new M(0xe6e5dc));
      f.part(-0.159, 0.159, -0.008, -0.006, 2.512, 2.516, new M(0x333b33));
      f.part(-0.157, 0.157, -0.007, -0.006, 2.091, 2.096, new M(0x3a413a));
      let center = 2.641;
      ring(f.p(0, -0.009, center), X.clone(), Z.clone(), 0.088, 0.012, new M(_red), 25);
      f.text('P', 0, -0.011, center, 0.066, 0.086, 0.003, duplicate(dark));
      rod(f.p(-0.063, -0.015, center + 0.063), f.p(0.063, -0.015, center - 0.063), 0.011, new M(_red), 6);
      if (!ban) {
        f.text(paid ? 'PAY PARKING' : '3h', 0, -0.009, 2.452, paid ? 0.279 : 0.107, 0.058, 0.003, duplicate(green));
        f.text(paid ? 'Mon - Sat' : 'Mon - Fri', 0, -0.009, 2.369, 0.215, 0.05, 0.003, duplicate(dark));
        f.text(paid ? '9AM - 9PM' : '9AM - 6PM', 0, -0.009, 2.306, 0.21, 0.042, 0.002, duplicate(dark));
        f.text(paid ? 'PAY BY PLATE' : 'Except by Permit', 0, -0.009, 2.196, 0.254, 0.038, 0.002, duplicate(green));
        f.text(paid ? '3406' : '12:01AM - 7AM', 0, -0.009, 2.141, paid ? 0.114 : 0.235, 0.043, 0.002, duplicate(dark));
      } else {
        f.text('NO PARKING', 0, -0.009, 2.409, 0.272, 0.053, 0.003, duplicate(dark));
        f.text('LOADING ZONE', 0, -0.009, 2.283, 0.287, 0.042, 0.003, duplicate(dark));
        f.text('TOW AWAY', 0, -0.009, 2.197, 0.206, 0.036, 0.003, new M(_red));
      }
      for (let h of [2.228, 2.746]) {
        rod(f.p(0, -0.005, h), f.p(0, -0.021, h), 0.009, duplicate(zinc), 6);
      }
      for (let sign of [-1, 1]) {
        let b = f.p(0, -0.008, 2.019);
        rod(b.clone(), b.add(X.scale(0.114 * sign)), 0.008, duplicate(dark), 5);
        for (let h of [-0.033, 0.033]) {
          rod(b.add(X.scale(0.114 * sign)), b.add(X.scale(0.077 * sign)).add(Z.scale(h)), 0.008, duplicate(dark), 5);
        }
      }
    }
  });
  block(p.x - 0.047, p.y - 0.047, p.x + 0.047, p.y + 0.047);
}

export function stop(root, normal, wood) {
  root.z = wcGrade(root.x, root.y);
  if (wood) {
    equipmentTimber(root.x, root.y, 9.327, 3.627);
  } else {
    rod(root.sub(Z.scale(0.127)), root.add(Z.scale(3.753)), 0.056, new M(0x98948a, 0.233), 12, 0.041);
    rod(root.clone(), root.add(Z.scale(0.109)), 0.091, new M(steel), 12);
    block(root.x - 0.077, root.y - 0.077, root.x + 0.077, root.y + 0.077);
  }
  let along = Z.cross(normal),
    centre = root.add(Z.scale(2.622)).add(normal.scale(wood ? 0.182 : 0.077));
  let enamel = new M(0xecebe5, 0.157),
    red = new M(0xac141e, 0.136),
    silver = new M(0x827e74, 0.287);
  let disk = (p, radius, tint) => {
    let point = (k) => {
      let t = PI * (k + 0.5) * 0.25;
      return p.add(along.scale(radius * Math.cos(t))).add(Z.scale(radius * Math.sin(t)));
    };
    for (let j = 0; j < 8; j++) {
      quad(point(j), point(j + 1), p.clone(), p.clone(), tint);
    }
  };
  disk(centre.clone(), 0.399, duplicate(silver));
  disk(centre.add(normal.scale(0.006)), 0.396, duplicate(enamel));
  disk(centre.add(normal.scale(0.009)), 0.375, duplicate(red));
  for (let i = 0; i < 8; i++) {
    let a = PI * (i + 0.5) * 0.25,
      b = a + PI * 0.25;
    let p = centre.add(along.scale(0.399 * Math.cos(a))).add(Z.scale(0.399 * Math.sin(a)));
    let q = centre.add(along.scale(0.399 * Math.cos(b))).add(Z.scale(0.399 * Math.sin(b)));
    quad(p.clone(), q.clone(), q.add(normal.scale(0.006)), p.add(normal.scale(0.006)), duplicate(silver));
  }
  label('STOP', centre.add(normal.scale(0.012)), along.clone(), 0.632, 0.218, 0.003, duplicate(enamel));
  let sub = centre.sub(Z.scale(0.475));
  face(sub.sub(along.scale(0.17)).sub(Z.scale(0.066)), along.scale(0.34), Z.scale(0.132), duplicate(silver));
  face(
    sub.sub(along.scale(0.164)).sub(Z.scale(0.061)).add(normal.scale(0.005)),
    along.scale(0.328),
    Z.scale(0.122),
    duplicate(red),
  );
  label('ALL-WAY', sub.add(normal.scale(0.008)), along.clone(), 0.278, 0.063, 0.002, duplicate(enamel));
  for (let z of [-0.475, -0.296, 0.296]) {
    let q = centre.add(Z.scale(z));
    rod(q.sub(normal.scale(0.063)), q.add(normal.scale(0.017)), 0.0121, duplicate(silver), 6);
    rod(q.add(normal.scale(0.017)), q.add(normal.scale(0.023)), 0.0076, new M(iron2), 6);
  }
}

export function noEntry(x, y, east) {
  let u = east ? Y.clone() : Y.scale(-1),
    c = new V(x, y, wcGrade(x, y));
  rod(c.sub(Z.scale(0.053)), c.add(Z.scale(3.197)), 0.041, new M(0x99999b, 0.383), 12);
  rod(c.sub(Z.scale(0.008)), c.add(Z.scale(0.037)), 0.099, new M(steel), 12);
  block(x - 0.066, y - 0.066, x + 0.066, y + 0.066);
  place(c.clone(), u.clone(), () => {
    let f = new Wall(-0.053, 1);
    f.part(-0.329, 0.329, 0, 0.009, 2.39, 3.139, new M(0x908d8a, 0.312));
    f.part(-0.325, 0.325, -0.004, 0, 2.398, 3.132, new M(0xeeeeea));
    rod(new V(0, -0.004, 2.765), new V(0, -0.067, 2.765), 0.281, new M(0xb0171a, 0.091), 54);
    f.part(-0.201, 0.201, -0.017, -0.011, 2.706, 2.822, new M(cream));
    f.part(-0.329, 0.329, 0, 0.009, 1.783, 2.351, new M(0x6f716e, 0.184));
    f.part(-0.323, 0.323, -0.002, 0, 1.791, 2.344, new M(0xdedbd3));
    f.text('Pedestrian', 0, -0.006, 2.211, 0.561, 0.101, 0.004, new M(black));
    f.text('Zone', 0, -0.006, 2.076, 0.245, 0.101, 0.004, new M(black));
    f.text('Authorized Vehicles Only', 0, -0.006, 1.887, 0.591, 0.047, 0.002, new M(black));
    for (let z of [1.817, 2.312, 2.438, 3.096]) {
      rod(new V(0, -0.064, z), new V(0, -0.037, z), 0.011, new M(0x74716b), 6);
    }
  });
}

export function equipmentSigns() {
  group('Street furniture / Robert and Huron stop controls');
  stop(new V(306.755, axis(306.755) - 4.86, 0), X.scale(-1), true);
  stop(new V(313.725, 8.394, 0), Y.clone(), false);
  stop(new V(323.601, -9.811, 0), Y.scale(-1), false);
  equipmentBlade(new V(313.725, 8.394, 3.449), Y.clone(), 'Huron St', 0.933);
  equipmentBlade(new V(313.725, 8.394, 3.696), X.scale(-1), 'Willcocks St', 1.194);
  stop(new V(7.82, axis(7.82) + 4.112, 0), X.clone(), false);
  equipmentBlade(new V(7.82, axis(7.82) + 4.112, 3.652), X.clone(), 'Willcocks St', 1.197);
  equipmentBlade(new V(7.82, axis(7.82) + 4.112, 3.404), Y.clone(), 'Robert St', 0.942);
  parkingPost(new V(33.06, axis(33.06) - 4.291, 0), Y.scale(-1), false);
  parkingPost(new V(85.3, axis(85.3) + 4.385, 0), Y.clone(), false);
  parkingPost(new V(118.26, axis(118.26) - 4.288, 0), Y.scale(-1), false, true);
  parkingPost(new V(179.274, axis(179.274) - 5.32, 0), Y.scale(-1), false, true);
  parkingPost(new V(247.03, axis(247.03) - 5.192, 0), Y.scale(-1), true);
  parkingPost(new V(266.771, axis(266.771) - 5.064, 0), Y.scale(-1), true);
  parkingPost(new V(292.181, axis(292.181) - 5.116, 0), Y.scale(-1), true);
  noEntry(324.941, -0.897, false);
  noEntry(450.642, -3.854, true);
  group('Huron / timber service poles and cable drops');
  let a = new V(306.755, axis(306.755) - 4.86, 0);
  let b = new V(307.34, -33.46, 0),
    c = new V(304.49, 26.782, 0);
  equipmentTimber(b.x, b.y, 9.527, 1.274);
  equipmentTimber(c.x, c.y, 9.368, 0.531);
  for (let z of [6.121, 8.641]) {
    let t = new V(a.x, a.y, z);
    catenary(t.clone(), new V(b.x, b.y, z + 0.247), 0.48, 0.012, new M(0x28282a, 0.241));
    catenary(t.clone(), new V(c.x, c.y, z + 0.122), 0.435, 0.009, new M(0x292732));
  }
  _service(a.add(Z.scale(6.128)), new V(291.196, -15.581, 5.632), 1, 0.226);
}

export function equipmentParked(x, side, gap, turn, paint) {
  let d = side * (halfRoad(x) - 1.03 - gap),
    y = axis(x) + d;
  let angle = Math.atan2(axis(x + 1) - axis(x - 1), 2) + turn + (side > 0 ? PI : 0);
  let dir = new V(Math.cos(angle), Math.sin(angle), 0),
    across = Z.cross(dir);
  let h = 0,
    dx = 0,
    dy = 0;
  for (let i of [-1, 1]) {
    for (let j of [-1, 1]) {
      let q = new V(x, y, 0).add(dir.scale(i * 1.411)).add(across.scale(0.784 * j));
      let z = wcGrade(q.x, q.y);
      h += z * 0.25;
      dx += (z * i) / (4 * 1.411);
      dy += (z * j) / (4 * 0.784);
    }
  }
  dir = dir.add(Z.scale(dx)).unit();
  across = across.add(Z.scale(dy)).unit();
  let up = dir.cross(across).unit();
  across = up.cross(dir);
  let start = scene.v.length;
  car(0, -7.04, paint);
  scene.obstacles.pop();
  let rotate = (p) => {
    return dir.scale(p.x).add(across.scale(p.y)).add(up.scale(p.z));
  };
  for (let i = start; i < scene.v.length; i++) {
    let a = scene.v[i];
    a.p = new V(x, y, h - 0.001).add(rotate(a.p.add(Y.scale(7.04))));
    a.n = rotate(a.n.clone());
  }
  block(x - 2.396, y - 1.062, x + 2.396, y + 1.062);
}

export function equipmentKerb() {
  equipmentSigns();
  group('Robert to Spadina / neighbourhood parking');
  equipmentParked(28.26, -1, 0.193, 0.016, 0x394652);
  equipmentParked(44.482, 1, 0.107, -0.014, 0xbebcb6);
  equipmentParked(52.81, 1, 0.146, 0.011, 0x35262a);
  equipmentParked(72.61, -1, 0.18, -0.012, 0x283447);
  equipmentParked(88.16, -1, 0.128, 0.005, 0x8b3628);
  equipmentParked(117.24, 1, 0.104, -0.013, 0x474b54);
  group('New College / Green P curbside row');
  equipmentParked(256.984, -1, 0.205, 0.011, 0x972732);
  equipmentParked(272.768, -1, 0.176, -0.018, 0x353943);
  equipmentParked(291.221, -1, 0.171, 0.008, 0xd9d8ce);
  equipmentParked(302.64, -1, 0.216, -0.011, 0x292e34);
}
