import { blendColour } from '../../../modeling/cast/campus/portrait.js';
import { V, duplicate } from '../../../engine/geometry/math.js';
import { PI, quad, B, rod, pole, ring, face } from '../core/geometry.js';
import { M, block, scene, group } from '../../../engine/geometry/context.js';
import { Z, Y, X } from '../../../simulation/campus/coordinates.js';
import { patchMesh, loft, Slice, oval, sqsign } from '../core/shapes.js';
import { axis as _axis } from '../../../simulation/campus/plan.js';
import { place, Dice, Wall, label } from '../buildings/design.js';
import { glazing, upperPane } from '../buildings/interiors.js';

export const pipe = 0x28272a;

export const midnight = 0x1a1b20;

// Local losses along worn edges. Each mark consists of an uneven
// enamel rim and a recessed patch of slightly oxidised metal.
export function scuff(a, b, across, width, paint, substrate, rng, chips = 73) {
  let axis = b.sub(a).unit(),
    n = axis.cross(across).unit();
  for (let i = 0; i < chips; i++) {
    let m = a
      .add(b.sub(a).scale(rng.sample()))
      .add(across.scale((rng.sample() > 0.88 ? 0.79 : 0.28) * rng.sample(-width, width)));
    let size = width * rng.sample(0.061, 0.49),
      depth = rng.sample(0.0004, 0.00135);
    let color = blendColour(paint, substrate, rng.sample(0.135, 0.527));
    let sides = 5 + Math.trunc(rng.sample() * 3);
    let spin = rng.sample(-0.65, 0.65);
    let edge = new V(),
      first = new V();
    for (let j = 0; j <= sides; j++) {
      let t = (j * 2 * PI) / sides;
      let d = axis.scale(Math.cos(t) * size).add(across.scale((Math.sin(t) * 0.417 + Math.cos(t) * spin) * size));
      d = j == sides ? first.clone() : d.scale(rng.sample(0.38, 1.38));
      if (j) {
        quad(
          m.add(edge).add(n.scale(depth)),
          m.add(d).add(n.scale(depth)),
          m.add(d.scale(0.68)),
          m.add(edge.scale(0.68)),
          new M(color),
        );
        quad(
          m.add(edge.scale(0.68)),
          m.add(d.scale(0.68)),
          m.clone(),
          m.clone(),
          new M(rng.tint(substrate, 0.125), 0.216),
        );
      } else {
        first = d;
      }
      edge = d;
    }
  }
}

export function chain(start, end, drop, scale = 1) {
  let count = Math.max(2, Math.trunc(Math.ceil((end.sub(start).len() + drop * 0.27) / (0.041 * scale))));
  let at = (t) => {
    return start.add(end.sub(start).scale(t)).sub(Z.scale(4 * t * (1 - t) * drop));
  };
  for (let i = 0; i < count; i++) {
    let a = at(i / count),
      b = at((i + 1) / count),
      p = a.add(b).scale(0.5);
    let s = b.sub(a).unit(),
      l = s.cross((Math.abs(s.z) > 0.81 ? Y : Z).clone()).unit();
    if (i % 2) {
      l = l.cross(s);
    }
    let h = b.sub(a).len() * 0.5;
    patchMesh(
      8,
      4,
      new M(i % 9 == 0 ? 0x685f54 : 0x73726b, 0.394),
      (u, v) => {
        let k = l.scale(Math.cos(u * 2 * PI)).add(s.scale(Math.sin(u * 2 * PI)));
        return p
          .add(l.scale(0.0118 * scale * Math.cos(u * 2 * PI)))
          .add(s.scale((h + 0.004 * scale) * Math.sin(u * 2 * PI)))
          .add(
            k
              .scale(Math.cos(v * 2 * PI))
              .add(l.cross(s).scale(Math.sin(v * 2 * PI)))
              .scale(0.00249 * scale),
          );
      },
      true,
    );
  }
}

export function hoop(x, d, angle) {
  let y = _axis(x) + d;
  place(new V(x, y, 0.138), new V(Math.cos(angle), Math.sin(angle), 0), () => {
    let coated = new M(0x18181d, 0.208),
      worn = new M(0x2b2c30, 0.28),
      alum = new M(0x8a8c8c, 0.441),
      redRim = new M(0xc1331d, 0.39);
    for (let s of [1, -1]) {
      let k = s * 0.365;
      B(-1.233, k - 0.033, 0.126, 0.371, k + 0.033, 0.204, duplicate(coated));
      B(-0.093, k - 0.047, 0.211, 0.098, k + 0.046, 0.721, duplicate(worn));
      for (let l of [-1.044, 0.198]) {
        rod(new V(l, k - 0.035, 0.086), new V(l, k + 0.035, 0.086), 0.089, new M(0x25252a), 15);
        rod(new V(l, k - 0.038, 0.086), new V(l, k + 0.038, 0.086), 0.052, duplicate(alum), 12);
        B(l - 0.037, k - 0.044, 0.084, l + 0.028, k + 0.044, 0.183, new M(0x605d5b));
      }
      rod(new V(-0.092, k, 1.131), new V(-1.08, k, 0.187), 0.021, duplicate(worn), 7);
      pole(0.312, k, -0.009, 0.172, 0.015, duplicate(alum), 7);
      pole(0.312, k, -0.004, 0.028, 0.059, duplicate(coated));
      for (let t of [1, -1]) {
        let a = t * 0.096;
        rod(new V(a, k * 0.67, 0.206), new V(0.936 + a, k * 0.38, 2.542), 0.059, duplicate(coated), 4);
        rod(new V(0.936 + a, k * 0.38, 2.542), new V(1.765, k * 0.38, 3.294 + a * 1.834), 0.048, duplicate(coated), 4);
        rod(
          new V(0.934 + a, k * 0.38 - 0.023, 2.536),
          new V(0.934 + a, k * 0.38 + 0.023, 2.536),
          0.018,
          duplicate(alum),
          8,
        );
      }
      rod(new V(0.59, k * 0.54, 1.395), new V(1.76, k * 0.38, 3.019), 0.046, duplicate(worn), 5);
      rod(new V(0.177, k * 0.606, 0.739), new V(1.119, k * 0.386, 2.861), 0.035, duplicate(worn), 5);
      for (let t of [0.29, 0.64]) {
        let a = 0.951 * t,
          h = 0.26 + t * 2.285;
        rod(
          new V(a - 0.105, k * (0.666 - 0.283 * t), h),
          new V(a + 0.106, k * (0.666 - 0.283 * t), h),
          0.031,
          duplicate(coated),
          5,
        );
      }
    }
    B(-1.231, -0.388, 0.189, 0.388, 0.388, 0.239, duplicate(coated));
    B(-1.223, -0.348, 0.241, -0.327, 0.348, 0.912, duplicate(coated));
    B(-1.237, -0.362, 0.923, -0.322, 0.362, 0.938, duplicate(worn));
    let wear = new Dice(311);
    scuff(new V(-1.221, -0.362, 0.922), new V(-0.341, -0.362, 0.922), Z.clone(), 0.016, pipe, 0x8c7863, wear);
    for (let k of [-0.312, 0.312]) {
      chain(new V(0.028, k, 0.672), new V(-1.249, k, 0.629), 0.282);
      rod(new V(-1.17, k, 0.252), new V(-1.19, k, 0.89), 0.018, new M(pipe));
    }
    loft(
      new V(0, 0, 0),
      1,
      new M(0x151519, 0.089),
      [
        new Slice(0.163, 0.078, 0, 0.349, 0.409),
        new Slice(0.585, 0.169, 0, 0.367, 0.411),
        new Slice(1.057, 0.38, 0, 0.246, 0.343),
        new Slice(1.554, 0.532, 0, 0.213, 0.218),
        new Slice(1.593, 0.526, 0, 0.188, 0.19),
      ],
      14,
      0.314,
    );
    B(0.286, -0.197, 1.523, 0.477, 0.198, 1.924, new M(0x171a1c));
    for (let j = 0; j < 3; j++) {
      let z = 1.757 + j * 0.063;
      B(0.477, -0.111, z, 0.479, 0.112, z + 0.014, new M(0xd9d3c1));
    }
    B(0.83, -0.172, 2.357, 1.095, 0.171, 2.637, duplicate(coated));
    for (let s of [-0.144, 0.144]) {
      B(1.706, s - 0.022, 2.938, 1.767, s + 0.022, 4.015, duplicate(worn));
    }
    place(new V(1.788, 0, 0), Y.clone(), () => {
      let f = new Wall(0, 1);
      f.frame(-0.913, 0.913, -0.054, 0.031, 2.9, 4.029, 0.043, duplicate(alum));
      f.panel(-0.875, 0.875, -0.004, 2.94, 3.988, glazing(upperPane));
      f.frame(-0.871, 0.871, -0.009, -0.007, 2.942, 3.988, 0.025, new M(0xd4d6ce));
      f.frame(-0.302, 0.302, -0.012, -0.009, 3.033, 3.501, 0.043, new M(0xdad7cf));
      f.part(-0.918, 0.918, -0.081, 0.043, 2.871, 2.951, duplicate(coated));
      for (let side of [-1, 1]) {
        f.part(side * 0.856, side * 0.918, -0.081, 0.041, 2.92, 3.297, duplicate(coated));
        f.line(side * 0.87, -0.059, 3.926, side * 0.87, 0.033, 3.926, 0.009, new M(0xa8a8aa), 6);
      }
    });
    B(1.798, -0.142, 2.934, 1.951, 0.142, 3.186, duplicate(redRim));
    B(1.944, -0.103, 3.023, 1.99, 0.103, 3.059, duplicate(redRim));
    for (let s of [-0.107, 0.107]) {
      rod(new V(1.898, s, 2.946), new V(2.113, s, 3.048), 0.011, duplicate(redRim));
    }
    let rim = new V(2.185, 0, 3.05);
    ring(rim.clone(), X.clone(), Y.clone(), 0.228, 0.0095, duplicate(redRim), 44);
    let knot = (k, row) => {
      let a = (2 * PI * k) / 12,
        f = row / 6;
      return rim
        .add(
          X.scale(Math.cos(a))
            .add(Y.scale(Math.sin(a)))
            .scale(0.228 - 0.118 * Math.min(1, f * 1.76) + 0.011 * Math.sin(a * 4) * f),
        )
        .sub(Z.scale(0.015 + 0.429 * f + f * 0.012 * Math.cos(3 * a)))
        .add(Y.scale(f * f * 0.027));
    };
    for (let i = 0; i < 12; i++) {
      let at = knot(i, 0);
      rod(at.clone(), at.add(Z.scale(0.019)), 0.004, duplicate(redRim), 5);
      for (let j = 0; j < 6; j++) {
        for (let s of [-1, 1]) {
          let a = i + (j & 1) * 0.5;
          rod(knot(a, j), knot(a + s * 0.5, j + 1), 0.00267, new M(0xd3d2c6, 0.046), 4);
        }
      }
      oval(knot(i, 6), new V(0.004, 0.004, 0.006), new M(0xc5c2ba), 5, 3);
    }
  });
  block(x - 1.279, y - 0.435, x + 0.611, y + 0.422);
}

export function bikeRing(x, y, z, yaw, green) {
  let tarnish = new M(green ? 0x447b75 : 0x828280, 0.316),
    galv = new M(green ? 0x396a61 : 0x9c9b94, 0.461);
  let at = new V(x, y, z);
  rod(at.sub(Z.scale(0.018)), at.add(Z.scale(0.936)), 0.032, duplicate(galv), 10);
  rod(at.sub(Z.scale(0.008)), at.add(Z.scale(0.018)), 0.053, new M(0x525352), 12);
  rod(at.add(Z.scale(0.928)), at.add(Z.scale(0.945)), 0.034, new M(0x65665f), 10);
  let along = new V(Math.cos(yaw), Math.sin(yaw), 0),
    dir = along.cross(Z);
  let m = at.add(Z.scale(0.578));
  patchMesh(
    32,
    8,
    duplicate(tarnish),
    (u, w) => {
      let out = along.scale(Math.cos(u * PI * 2)).add(Z.scale(Math.sin(u * PI * 2)));
      return m
        .add(out.scale(0.216 + 0.017 * sqsign(Math.cos(w * PI * 2), 0.57)))
        .add(dir.scale(0.022 * sqsign(Math.sin(w * PI * 2), 0.57)));
    },
    true,
  );
  for (let s of [1, -1]) {
    let c = m.add(Z.scale(s * 0.217));
    rod(c.sub(Z.scale(0.03)), c.add(Z.scale(0.03)), 0.041, duplicate(tarnish), 8);
    rod(c.sub(dir.scale(0.043)), c.add(dir.scale(0.043)), 0.012, new M(0x6e695e, 0.31), 6);
  }
  if (green) {
    rod(m.add(Z.scale(0.29)), m.add(Z.scale(0.326)), 0.033, new M(0xc2cab9), 10);
    rod(
      m.add(Z.scale(0.29)).add(dir.scale(0.028)),
      m.add(Z.scale(0.29)).add(dir.scale(0.035)),
      0.017,
      new M(0x376665, 0.286),
      10,
    );
  }
  block(x - 0.081, y - 0.078, x + 0.081, y + 0.078);
}

export function waste(x, y, z, angle) {
  let r = new Dice((x * 767) >>> 0);
  place(new V(x, y, z), new V(Math.cos(angle), Math.sin(angle), 0), () => {
    let sheet = new M(0x83827e, 0.352),
      trim = new M(0x585956, 0.255);
    B(-0.723, -0.274, 0.044, 0.723, 0.306, 1.005, duplicate(sheet));
    B(-0.721, -0.272, 0.994, 0.725, 0.31, 1.165, trim);
    for (let i = 0; i < 3; i++) {
      let a = -0.717 + 0.479 * i;
      let panel = new M(r.tint(0x8a8984, 0.027), 0.32);
      B(a, -0.301, 0.087, a + 0.472, -0.272, 0.928, duplicate(panel));
      B(a + 0.37, -0.314, 0.834, a + 0.418, -0.298, 0.845, trim);
      rod(new V(a + 0.393, -0.314, 0.811), new V(a + 0.393, -0.317, 0.811), 0.009, new M(0x302e2d), 7);
      for (let s of [0.121, 0.823]) {
        B(a + 0.031, -0.31, s, a + 0.052, -0.296, s + 0.041, new M(0x525251));
      }
      let c = a + 0.23;
      let dw = X.scale(0.471),
        up = new V(0, 0.098, 0.057);
      let base = new V(a, -0.322, 0.934);
      face(base.clone(), dw.clone(), up.clone(), duplicate(panel));
      face(
        base.add(up.scale(0.18)).add(X.scale(0.036)).sub(Y.scale(0.002)),
        dw.scale(0.844),
        up.scale(0.76),
        new M(i == 2 ? 0xb62c31 : i == 1 ? 0x1d71a0 : 0x345774, 0.179),
      );
      let t = scene.v.length;
      label(
        i == 0 ? 'RECYCLING' : i == 1 ? 'RETURN' : 'LANDFILL',
        base.add(up.scale(0.56)).add(X.scale(0.234)),
        X.scale(0.99999),
        0.287,
        0.032,
        0.003,
        new M(0xeae8df),
      );
      for (let j = t; j < scene.v.length; j++) {
        let p = scene.v[j];
        p.p = p.p.add(Y.scale((p.p.z - 0.966) * 1.59 - 0.008));
        p.n = p.n.sub(Z.scale(1.59 * p.n.y)).unit();
      }
      B(a, -0.298, 1.075, a + 0.471, -0.277, 1.191, duplicate(panel));
      B(a, -0.302, 0.993, a + 0.471, -0.278, 1.075, duplicate(panel));
      if (i == 0) {
        rod(new V(c, -0.301, 1.085), new V(c, -0.307, 1.085), 0.086, new M(0x222223), 18);
      } else {
        B(c - 0.133, -0.306, 1.053, c + 0.132, -0.302, 1.129, new M(0x282626));
      }
      B(a, -0.047, 0, a + 0.456, 0.223, 0.059, trim);
    }
    B(-0.761, -0.303, 1.194, 0.756, 0.332, 1.213, new M(0xa19f99, 0.418));
    face(new V(-0.748, 0.332, 1.209), X.scale(1.501), new V(0, -0.272, 0.148), duplicate(sheet));
    B(-0.752, 0.049, 1.328, 0.751, 0.089, 1.367, trim);
    B(-0.749, -0.303, 0.004, -0.724, 0.335, 1.219, duplicate(sheet));
    B(0.723, -0.303, 0.004, 0.749, 0.335, 1.219, duplicate(sheet));
  });
  block(x - 0.74, y - 0.328, x + 0.74, y + 0.327);
}

export function promenade() {
  group('Willcocks Common / two regulation basketball goals and tied nets');
  hoop(340.216, -1.751, 0.019);
  hoop(343.016, -1.728, -0.036);
  group('Willcocks Common / bicycle rings and sorting stations');
  for (let l of [376.681, 394.391]) {
    let count = l < 380 ? 3 : 4;
    for (let j = 0; j < count; j++) {
      for (let k = 0; k < 2; k++) {
        let x = l + 1.43 * j;
        let y = _axis(x) + 0.04 - k * 2.286;
        bikeRing(x, y, 0.145, 1.571 + 0.07 * Math.cos(2.71 * x), (j + k) % 3 == 0);
      }
    }
  }
  waste(377.478, -4.115, 0.149, PI);
  waste(438.35, -1.202, 0.145, PI);
  for (let x of [426.528, 427.984, 429.474, 430.94, 432.429, 433.89, 435.37]) {
    bikeRing(x, -1.128, 0.145, 1.512, false);
  }
}
