import { group, M, block, scene } from '../../../engine/geometry/context.js';
import { Dice, place, label } from '../buildings/design.js';
import { V, nearest, duplicate, resize } from '../../../engine/geometry/math.js';
import { patchMesh } from '../core/shapes.js';
import { PI, pole, rod, quad, ring, B, iron2, face } from '../core/geometry.js';
import { Z, Y, X } from '../../../simulation/campus/coordinates.js';
import { Vertex } from '../../../engine/geometry/buffer.js';
import { line, walkwayHalf } from './walkway.js';

// Beside the north corner of the hall, seen at arm's length in the walk.
// The pumper port is offset from the two projecting hose connections.
export function fieldHydrant() {
  group('Ferguson / frost jacket and pumper port');
  let x = 543.215,
    y = 118.411;
  let r = new Dice(14224967);
  place(new V(x, y, 0.134), new V(-0.229, 0.97342, 0), () => {
    let paint = new M(0x97221a, 0.217),
      faded = new M(0xc46d5f, 0.182),
      rust = new M(0x76422b, 0.202);
    let cast = new M(0x1a1920, 0.27),
      rim = new M(0x29262a, 0.31);
    let lathe = (contour, m) => {
      patchMesh(
        48,
        contour.length - 1,
        m,
        (u, t) => {
          let [z, a] = contour[nearest(t * (contour.length - 1))];
          let b = u * PI * 2;
          let s = a + 0.00031 * Math.sin(11 * b + z * 47) * Math.cos(17 * b - z * 30);
          return new V(s * Math.cos(b), s * Math.sin(b), z);
        },
        true,
      );
    };
    lathe(
      [
        [-0.051, 0.149],
        [0.042, 0.15],
        [0.054, 0.156],
        [0.068, 0.153],
        [0.07, 0.143],
        [0.074, 0.141],
        [0.078, 0.123],
      ],
      duplicate(rust),
    );
    lathe(
      [
        [0.068, 0.125],
        [0.104, 0.128],
        [0.129, 0.127],
        [0.497, 0.13],
        [0.567, 0.143],
        [0.628, 0.149],
        [0.713, 0.152],
        [0.731, 0.157],
        [0.737, 0.164],
        [0.746, 0.164],
      ],
      paint,
    );
    lathe(
      [
        [0.745, 0.161],
        [0.748, 0.166],
        [0.765, 0.165],
        [0.773, 0.16],
        [0.851, 0.14],
        [0.87, 0.135],
        [0.876, 0.134],
        [0.877, 0.127],
        [0.883, 0.131],
        [0.89, 0.121],
        [0.908, 0.069],
        [0.914, 0.032],
        [0.915, 0.009],
      ],
      duplicate(faded),
    );
    pole(0, 0, 0.912, 0.925, 0.032, duplicate(rust), 20);
    pole(0, 0, 0.92, 0.964, 0.024, duplicate(rust), 5);
    for (let k = 0; k < 8; k++) {
      let p = new V(0.132 * Math.cos((PI * k) / 4), 0.132 * Math.sin((PI * k) / 4), 0.077);
      rod(p.sub(Z.scale(0.012)), p.add(Z.scale(0.009)), 0.012, duplicate(rust), 6);
    }
    for (let side of [0, 1, -1]) {
      let axis = side ? Y.scale(side) : X.clone(),
        u = Z.cross(axis),
        p = new V(0, 0, side ? 0.563 : 0.633);
      let radius = side ? 0.069 : 0.099;
      let section = (a, b, rr, end, m, n = 32) => {
        rod(p.add(axis.scale(a)), p.add(axis.scale(b)), radius * rr, m, n, radius * end);
      };
      section(0.092, 0.147, 1.25, 1.072, paint);
      section(0.145, 0.182, 1.074, 0.968, paint);
      section(0.18, 0.191, 0.918, 0.915, duplicate(rim));
      let cap = duplicate(side ? faded : cast);
      section(0.186, 0.2, 0.997, 1.033, duplicate(cap));
      section(0.199, 0.235, 1.031, side ? 0.811 : 0.946, duplicate(cap));
      section(0.234, 0.247, side ? 0.815 : 0.946, side ? 0.638 : 0.847, duplicate(cap));
      section(0.246, 0.249, 0.563, 0.567, duplicate(side ? faded : rim));
      section(0.248, 0.257, 0.52, 0.435, duplicate(cap));
      section(0.256, 0.292, 0.343, 0.309, duplicate(side ? paint : cast), 5);
      if (!side) {
        section(0.291, 0.296, 0.313, 0.282, duplicate(rim), 5);
      }
      for (let j = 0; j < 41; j++) {
        let a = r.sample(0, 2 * PI);
        let b = u.scale(Math.cos(a)).add(Z.scale(Math.sin(a))),
          e = p.add(axis.scale(0.198)).add(b.scale(1.033 * radius));
        let t = b.cross(axis).scale(r.sample(0.0007, 0.0036));
        quad(
          e.sub(t),
          e.add(t),
          e.add(axis.scale(r.sample(0.001, 0.006))),
          e.add(axis.scale(r.sample(0.001, 0.006))),
          new M(side ? 0xb04b36 : 0x423a36),
        );
      }
    }
    for (let i = 0; i < 1050; i++) {
      let t = r.sample(-PI, PI),
        s = r.sample(0.024, 0.127),
        w = r.sample(0.0008, 0.0064),
        h = r.sample(0.0009, 0.0081);
      let point = (a, k) => {
        let d = 0,
          z = 0;
        if (i < 470) {
          d = k;
          z = 0.9155 - 0.155 * (k - 0.031) - 0.183 * Math.max(k - 0.063, 0);
        } else {
          if (i < 770) {
            d = 0.1615 - 0.25 * (k - 0.773);
            z = k;
          } else {
            if (i < 882) {
              d = 0.1649;
              z = k;
            } else {
              d = 0.129 + 0.007 * (k - 0.127);
              z = k;
            }
          }
        }
        return new V(d * Math.cos(a), d * Math.sin(a), z);
      };
      if (i >= 470 && i < 770) {
        t = r.sample(-0.64, 0.47);
        s = r.sample(0.778, 0.851);
        if (i % 4) {
          t = t * 0.31 - 0.37;
          s = 0.812 + (s - 0.81) * 0.71;
        }
      }
      if (i >= 770) {
        s = i < 882 ? r.sample(0.74, 0.763) : r.sample(0.123, 0.48);
      }
      let a = point(t - w / 0.137, s),
        b = point(t, s - h),
        c = point(t + w / 0.137, s + 0.19 * h),
        d = point(t + 0.007, s + h);
      let col =
        i < 470
          ? r.pick([0x963e23, 0x894027, 0xd88a78, 0xb34832, 0x74402e])
          : i < 770
            ? r.pick([0xd49c84, 0xd4c2a9, 0xac6960, 0xc88b74])
            : r.pick([0x7e2e20, 0xa04b39, 0x953221]);
      quad(a.clone(), b.clone(), c.clone(), d.clone(), new M(col, 0.163));
    }
    for (let a of [0.284, 0.332]) {
      ring(new V(0, 0, a), X.clone(), Y.clone(), 0.1278, 0.00187, paint, 40);
    }
    pole(0.062, -0.104, 0.018, 0.054, 0.025, new M(0x266198, 0.231), 12);
    patchMesh(16, 1, new M(0x902215, 0.19), (u, t) => {
      let a = (u - 0.5) * 1.025;
      return new V(0.131 * Math.cos(a), 0.131 * Math.sin(a), 0.286 + t * 0.045);
    });
    label('1983', new V(0.1316, 0, 0.309), Y.clone(), 0.058, 0.023, 0.0018, new M(0x973021));
  });
  block(x - 0.187, y - 0.158, x + 0.224, y + 0.231);
}

export function emergency() {
  group('Back Campus / emergency phone and field light');
  let x = 544.896,
    y = 117.698;
  emergencyPost(x, y);
  let root = new V(544.505, 118.318, 0.124);
  let coat = new M(0x777573, 0.369);
  for (let j = 0; j < 29; j++) {
    let t = j * ((2 * PI) / 29);
    let a = new V(Math.cos(t), Math.sin(t), 0);
    let c = root.add(a.scale(0.117)),
      b = Z.cross(a).scale(0.008);
    quad(c.sub(b), c.add(b), c.add(b).add(Z.scale(0.198)), c.sub(b).add(Z.scale(0.198)), duplicate(coat));
  }
  for (let z of [0.027, 0.113, 0.197]) {
    ring(root.add(Z.scale(z)), X.clone(), Y.clone(), 0.118, 0.008, duplicate(coat), 28);
  }
  B(544.798, 118.424, 0.092, 545.121, 118.715, 0.201, new M(0x535456));
  B(544.79, 118.418, 0.198, 545.127, 118.722, 0.218, new M(0x8c94a5, 0.497));
  for (let a of [544.811, 545.104]) {
    for (let b of [118.441, 118.697]) {
      pole(a, b, 0.217, 0.222, 0.009, new M(0x585c61), 8);
      B(a - 0.006, b - 0.001, 0.222, a + 0.006, b + 0.001, 0.2227, new M(0x1a1818));
    }
  }
  let r = new Dice(200348);
  for (let j = 0; j < 1206; j++) {
    let a = r.sample(542.54, 545.762),
      b = line(a) - walkwayHalf(a) + r.sample(-0.074, 0.026);
    if (j % 4 == 0) {
      a = r.sample(545.615, 545.788);
      b = r.sample(117.95, 119.013);
    }
    let size = r.sample(0.0037, 0.0134),
      aspect = r.sample(0.41, 0.94),
      angle = r.sample(-PI, PI);
    let tilt = r.sample(-0.19, 0.21),
      rise = r.sample(0.29, 0.81);
    let colour = r.pick([0x8c8172, 0xbcb09a, 0xa89583, 0x9c8a72, 0x796a58, 0x625442]);
    let split = new Dice((35197 + j * 13721) >>> 0);
    let axis = new V(Math.cos(angle), Math.sin(angle), 0),
      side = Z.cross(axis);
    let base = new V(a, b, 0.129),
      low = Array.from({ length: 5 }, () => new V()),
      cap = Array.from({ length: 5 }, () => new V());
    let n = ((4 + ((split.next() & 1) >>> 0)) >>> 0) | 0;
    let h = (j % 4 == 0 ? 0.1342 : 0.1393) + size * rise;
    let bevel = split.sample(0.56, 0.82);
    for (let i = 0; i < n; i++) {
      let t = ((2 * PI) / n) * (i + split.sample(-0.094, 0.094));
      let u = Math.cos(t) * size * split.sample(0.81, 1.14),
        v = Math.sin(t) * aspect * size * split.sample(0.83, 1.17);
      let d = axis.scale(u).add(side.scale(v));
      low[i] = base.add(d);
      cap[i] = base.add(d.scale(bevel));
      cap[i].z = h + tilt * u + split.sample(-0.00047, 0.00047);
    }
    for (let i = 0; i < n; i++) {
      let k = (i + 1) % n;
      quad(low[i].clone(), low[k].clone(), cap[k].clone(), cap[i].clone(), new M(split.tint(colour, 0.115), 0.076));
    }
    for (let i = 1; i < n - 1; i++) {
      let quartz = i == 1 && split.sample() < 0.127;
      let chip = quartz ? split.pick([0xd1c7af, 0xcfc6bf, 0xbfb6a9]) : split.tint(colour, 0.086);
      quad(cap[0].clone(), cap[i].clone(), cap[i + 1].clone(), cap[i + 1].clone(), new M(chip, quartz ? 0.212 : 0.092));
      quad(low[0].clone(), low[i + 1].clone(), low[i].clone(), low[i].clone(), new M(0x635645));
    }
  }
  for (let i = 0; i < 713; i++) {
    let u = r.sample(542.505, 545.744),
      v = r.sample(117.413, 118.923);
    if (u > 544.754 && u < 545.169 && v > 118.351 && v < 118.8) {
      continue;
    }
    if (Math.hypot(u - x, v - y) < 0.257 || Math.hypot(u - 543.215, v - 118.411) < 0.161) {
      continue;
    }
    if (Math.hypot(u - root.x, v - root.y) < 0.171) {
      continue;
    }
    let base = new V(u, v, 0.131);
    for (let j = 0; j < 5; j++) {
      let a = r.sample(0, 2 * PI);
      let side = new V(Math.cos(a), Math.sin(a), 0).scale(r.sample(0.0017, 0.0058));
      let direction = Z.cross(side).scale(r.sample(4, 14));
      let tip = base.add(direction).add(Z.scale(r.sample(0.024, 0.102)));
      let middle = base.add(direction.scale(0.23)).add(Z.scale((tip.z - base.z) * 0.847));
      let tint = r.pick([0x2a471c, 0x48621b, 0x52682b, 0x193311, 0x506522, 0x3c4811]);
      quad(base.sub(side), base.add(side), middle.add(side.scale(0.66)), middle.sub(side.scale(0.66)), new M(tint));
      quad(
        middle.sub(side.scale(0.66)),
        middle.add(side.scale(0.66)),
        tip.clone(),
        tip.clone(),
        new M(r.tint(tint, 0.14)),
      );
    }
  }
}

// Sloping cap, opal sleeve and internal reflector of the field lamp.
export function lawnLight(a, b) {
  let lamp = new M(0x1d1c21, 0.276);
  pole(a, b, 0.124, 0.182, 0.221, new M(0xd1caba), 28);
  pole(a, b, 0.181, 0.214, 0.118, duplicate(lamp), 28);
  pole(a, b, 0.212, 3.458, 0.092, duplicate(lamp), 28);
  pole(a, b, 3.45, 4.039, 0.087, new M(0xc6d4e2, 1.071), 28);
  pole(a, b, 3.453, 3.506, 0.092, new M(0x313133), 28);
  pole(a, b, 4.023, 4.062, 0.091, new M(iron2), 28);
  let lid = (u) => {
    let t = u * 2 * PI;
    return new V(a + 0.093 * Math.cos(t), b + 0.093 * Math.sin(t), 4.298 + 0.063 * Math.cos(t));
  };
  patchMesh(
    32,
    1,
    duplicate(lamp),
    (u, t) => {
      let p = lid(u);
      p.z = 4.048 + (p.z - 4.048) * t;
      return p;
    },
    true,
  );
  for (let i = 0; i < 32; i++) {
    quad(lid(i / 32), lid((i + 1) / 32), new V(a, b, 4.298), new V(a, b, 4.298), duplicate(lamp));
  }
  block(a - 0.113, b - 0.114, a + 0.112, b + 0.11);
}

export function emergencyPost(x, y) {
  let paint = new M(0x9a151c, 0.244),
    gasket = new M(0x291d1e, 0.34),
    enamel = new M(0xe2d8cb, 0.126);
  pole(x, y, 0.06, 0.171, 0.239, new M(0xb4ad9b), 24);
  pole(x, y, 0.17, 0.199, 0.181, new M(0x561719), 40);
  pole(x, y, 0.193, 3.128, 0.173, paint, 56);
  pole(x, y, 3.121, 3.161, 0.177, duplicate(gasket), 56);
  pole(x, y, 3.155, 3.383, 0.168, new M(0x25426c, 0.69), 48);
  pole(x, y, 3.376, 3.426, 0.178, paint, 48);
  rod(new V(x, y, 3.425), new V(x, y, 3.446), 0.177, new M(0x79131a), 40, 0.012);
  for (let j = 0; j < 8; j++) {
    let q = new V(x + 0.166 * Math.cos((j * PI) / 4), y + 0.166 * Math.sin((j * PI) / 4), 3.15);
    rod(q.clone(), q.add(Z.scale(0.232)), 0.009, duplicate(gasket), 5);
  }
  pole(x, y, 3.266, 3.281, 0.169, new M(0x3071b5, 1.24), 48);
  for (let yaw of [2.018, 3.727, 0.309]) {
    let start = scene.v.length;
    label('EMERGENCY', new V(), X.clone(), 1.154, 0.126, 0.0012, duplicate(enamel));
    let flat = [];
    for (let i = start; i < scene.v.length; i++) {
      flat.push(scene.v[i].p.clone());
    }
    resize(scene.v, start, () => new Vertex());
    let wrap = (p) => {
      let a = yaw + p.z / 0.174;
      let out = new V(Math.cos(a), Math.sin(a), 0);
      return new V(x, y, 2.376).add(out.scale(0.1742 - p.y)).sub(Z.scale(p.x));
    };
    let split = (self, a, b, c) => {
      let ab = Math.abs(a.z - b.z),
        bc = Math.abs(b.z - c.z),
        ca = Math.abs(c.z - a.z);
      if (Math.max(ab, bc, ca) < 0.022) {
        let e = wrap(c.clone());
        quad(wrap(a.clone()), wrap(b.clone()), e.clone(), e.clone(), duplicate(enamel));
        return;
      }
      if (bc > ab && bc >= ca) {
        let tmp = a.clone();
        a = b;
        b = c;
        c = tmp;
      } else {
        if (ca > ab && ca > bc) {
          let tmp = c.clone();
          c = b;
          b = a;
          a = tmp;
        }
      }
      let m = a.add(b).scale(0.5);
      self(self, a.clone(), m.clone(), c.clone());
      self(self, m.clone(), b.clone(), c.clone());
    };
    for (let j = 0; j < flat.length; j += 3) {
      split(split, flat[j].clone(), flat[j + 1].clone(), flat[j + 2].clone());
    }
  }
  place(new V(x, y, 0), new V(-0.95233, -0.30506, 0), () => {
    B(-0.092, -0.188, 1.122, 0.092, -0.135, 1.628, duplicate(gasket));
    B(-0.084, -0.195, 1.132, 0.084, -0.186, 1.619, new M(0x7c8085, 0.46));
    for (let j = 0; j < 7; j++) {
      B(-0.041, -0.197, 1.47 + 0.013 * j, 0.041, -0.194, 1.477 + 0.013 * j, new M(0x303339));
    }
    rod(new V(0, -0.194, 1.268), new V(0, -0.2, 1.268), 0.042, new M(iron2), 28);
    rod(new V(0, -0.199, 1.268), new V(0, -0.212, 1.268), 0.033, new M(0xb5190c, 0.353), 28, 0.029);
    for (let a of [-0.073, 0.073]) {
      for (let h of [1.148, 1.6]) {
        rod(new V(a, -0.193, h), new V(a, -0.198, h), 0.004, duplicate(gasket), 6);
      }
    }
    for (let j = 0; j < 3; j++) {
      face(
        new V(-0.052, -0.1736, 0.34 + 0.011 * j),
        X.scale(j == 1 ? 0.115 : 0.083),
        Z.scale(0.004),
        duplicate(enamel),
      );
    }
  });
  block(x - 0.174, y - 0.174, x + 0.174, y + 0.181);
}
