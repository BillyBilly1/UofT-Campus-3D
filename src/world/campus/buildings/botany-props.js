import { Dice, place } from './design.js';
import { M, scene, block } from '../../../engine/geometry/context.js';
import { V, duplicate } from '../../../engine/geometry/math.js';
import { polar, tri, prototype } from './botany.js';
import { Z, X, Y } from '../../../simulation/campus/coordinates.js';
import { PI, quad, rod, B, face } from '../core/geometry.js';
import { blendColour } from '../../../modeling/cast/campus/portrait.js';
import { put, Can, Cup, Paper, Wrap, Grit } from './debris.js';

// Six short woody leaders form a clipped broadleaf hedge. Each terminal
// spray forks into four opposing pairs. Distant geometry keeps the outer
// volume open below the leaf mass to preserve the shadow on the mulch.
export function softscapeHedge(variety, fine) {
  let d = new Dice((2772021 + (Math.imul(variety >>> 0, 23093) >>> 0)) >>> 0);
  let bark = new M(0x4a3e2e, -0.75);
  for (let stem = 0; stem < 6; stem++) {
    let p = new V(((stem % 3) - 1) * 0.367, (Math.trunc(stem / 3) - 0.5) * 0.297, -0.032);
    let c = p.add(polar(2.4 * stem + variety).scale(0.028)).add(Z.scale(0.403 + 0.031 * Math.cos(stem + variety)));
    let at = (j, z) => {
      let a = (2 * PI * j) / 5 + stem * 0.943;
      let radius = fine ? 0.155 : 0.264;
      return c
        .add(polar(a).scale(radius + 0.017 * Math.cos(a * 3 + z * 9) - z * z * 0.63))
        .add(Z.scale(z * (fine ? 0.63 : 1)));
    };
    for (let i = 0; i < 5; i++) {
      let hue = new M(d.tint(0x314623, 0.039), -0.76);
      let a = at(i, -0.177),
        b = at(i + 1, -0.177),
        e = at(i, 0.172),
        f = at(i + 1, 0.172);
      quad(a.clone(), b.clone(), f.clone(), e.clone(), duplicate(hue));
      tri(e.clone(), f.clone(), c.add(Z.scale(fine ? 0.128 : 0.207)), new M(0x475939, -0.76));
    }
    if (!fine) {
      tri(p.sub(X.scale(0.028)), p.add(X.scale(0.028)), c.clone(), duplicate(bark));
      tri(p.sub(Y.scale(0.026)), p.add(Y.scale(0.026)), c.clone(), duplicate(bark));
      let ankle = p.add(c.sub(p).scale(0.23));
      for (let side of [-1, 1]) {
        let end = c.add(Y.scale(0.175 * side)).sub(Z.scale(0.096));
        tri(ankle.sub(X.scale(0.016)), ankle.add(X.scale(0.016)), end.clone(), duplicate(bark));
        let end2 = end
          .add(Y.scale(0.047 * side))
          .add(X.scale(0.091))
          .sub(Z.scale(0.139));
        tri(end.sub(X.scale(0.093)), end.add(X.scale(0.092)), end2.clone(), new M(0x364a28, -0.76));
      }
      continue;
    }
    rod(p.clone(), c.clone(), 0.026, duplicate(bark), 5, 0.009);
    for (let j = 0; j < 4; j++) {
      let u = polar(1.701 * j + stem + variety),
        w = Z.cross(u);
      let ankle = p.add(c.sub(p).scale(d.sample(0.198, 0.253))),
        elbow = p.add(u.scale(0.124)).add(Z.scale(0.131));
      let tip = elbow.add(u.scale(0.087)).add(Z.scale(d.sample(0.073, 0.157)));
      rod(ankle.clone(), elbow.clone(), 0.008, duplicate(bark), 4, 0.0056);
      tri(elbow.sub(w.scale(0.006)), elbow.add(w.scale(0.006)), tip.clone(), duplicate(bark));
      for (let k = 0; k < 5; k++) {
        let start = elbow.add(tip.sub(elbow).scale(0.17 * k));
        let end = start
          .add(w.scale(k % 2 ? 0.047 : -0.049))
          .add(u.scale(0.046))
          .add(Z.scale(d.sample(-0.035, 0.048)));
        let side = end.sub(start).cross(Z).unit().scale(0.014);
        let mid = start.add(end).scale(0.5).add(Z.scale(0.009));
        quad(start.clone(), mid.add(side), end.clone(), mid.sub(side), new M(d.tint(0x344828, 0.056), -0.76));
      }
    }
    for (let k = 0; k < 48; k++) {
      let a = 2.39996 * k + variety * 1.39,
        q = k / 48;
      let u = polar(a),
        w = Z.cross(u);
      let start = p.add(c.sub(p).scale(0.297 + q * 0.558));
      let tip = c
        .add(u.scale(d.sample(0.203, 0.319) * (1 - 0.32 * q * q)))
        .add(Z.scale(d.sample(-0.22, -0.15) + 0.413 * q));
      let h = d.pick([0x3e5227, 0x435b2d, 0x4d632f, 0x374f26, 0x45542b]);
      tri(start.sub(w.scale(0.006)), start.add(w.scale(0.006)), tip.clone(), duplicate(bark));
      for (let j = 0; j < 4; j++) {
        let bud = start.add(tip.sub(start).scale(0.66 + j * 0.111));
        for (let s of [-1, 1]) {
          let end = bud
            .add(u.scale(d.sample(0.026, 0.06)))
            .add(w.scale(s * d.sample(0.024, 0.063)))
            .add(Z.scale(d.sample(-0.011, 0.047)));
          let side = end.sub(bud).cross(Z).unit().scale(d.sample(0.019, 0.038));
          let mid = bud.add(end).scale(0.5).add(Z.scale(0.009));
          let leaf = new M(blendColour(h, 0x8c9a49, (q > 0.647 ? 0.229 : 0.097) + j * 0.017), -0.76);
          quad(bud.clone(), mid.add(side), end.clone(), mid.sub(side), duplicate(leaf));
        }
      }
    }
  }
}

export function boxwood(nursery) {
  let g = nursery.g;
  let hedgeBase = (nursery.hedgeBase = g.high.length >>> 0);
  for (let n = 0; n < 3; n++) {
    prototype(g, (fine) => {
      softscapeHedge(n, fine);
    });
  }
  for (let [a, b] of [
    [221.1, 234.76],
    [248.42, 277.81],
  ]) {
    let n = Math.trunc(Math.ceil((b - a) / 1.113));
    let step = (b - a) / n;
    for (let k = 0; k < n; k++) {
      let y = -378.59 + 0.038 * Math.sin(k * 0.713);
      nursery.put(
        (hedgeBase + (nursery.d.next() % 3)) >>> 0,
        new V(a + step * (k + 0.5), y, 0.19),
        step * 0.946,
        nursery.d.sample(0.971, 1.075),
        28,
        (k % 2 ? PI : 0) + nursery.d.sample(-0.062, 0.062),
      );
    }
  }
  let d = new Dice(873161);
  for (let s of [-1, 1]) {
    let center = -164.581 + 11.39 * s;
    let treeY = s > 0 ? -155.46 : -174.22;
    for (let j = 0; j < 9; j++) {
      let y = center + (j - 4) * 0.872;
      let x = 477.411 + d.sample(-0.084, 0.119);
      nursery.put(
        (hedgeBase + (d.next() % 3)) >>> 0,
        new V(x, y, 0.497),
        d.sample(0.738, 0.853),
        d.sample(0.628, 0.818),
        26,
        PI * 0.5 + d.sample(-0.121, 0.121) + (j % 2) * PI,
      );
      for (let k = 0; k < 2; k++) {
        let a = y + (k - 0.5) * 0.447 + d.sample(-0.051, 0.051);
        let b = 475.996 + d.sample(-0.094, 0.084);
        nursery.put(
          (((nursery.singles + 4) >>> 0) + (d.next() % 3)) >>> 0,
          new V(b, a, 0.497),
          d.sample(0.612, 0.913),
          d.sample(0.58, 0.898),
          16,
          d.sample(0, 2 * PI),
        );
        if (d.sample() < 0.74 && Math.abs(a - treeY) > 0.492) {
          nursery.put(
            (nursery.singles + (d.next() % 4)) >>> 0,
            new V(476.553 + d.sample(-0.106, 0.093), a, 0.497),
            d.sample(0.56, 0.878),
            d.sample(0.6, 0.983),
            18,
            d.sample(0, 2 * PI),
          );
        }
        nursery.put(
          (nursery.litter + (d.next() % 5)) >>> 0,
          new V(476.19, a, 0.499),
          0.459,
          0.75,
          14,
          d.sample(0, 2 * PI),
        );
      }
    }
  }
}

// Thin crumpled polyethylene, cinched below the tie. Keep the gathered
// shoulder, a clear knot and a weighted bottom in both meshes.
export function refuse(p, size, k, fine) {
  let n = fine ? 38 : 8;
  let body = new M(k == 1 ? 0x29312b : 0x202025, 0.376);
  let at = (j, row) => {
    let a = (2 * PI * j) / n,
      t = row / 6;
    let u = polar(a);
    let z = [0, 0.039, 0.203, 0.318, 0.439, 0.466, 0.502][row];
    let r = [0.137, 0.194, 0.219, 0.197, 0.124, 0.041, 0.024][row];
    let wrinkle =
      0.087 * Math.cos(7 * a + k + 1.88 * t) +
      0.071 * Math.sin(11 * a - k + t * 2.73) +
      0.149 * Math.sin(2 * a - 0.57) +
      0.057 * Math.cos(15 * a + k * 0.36 + t * 1.7);
    let q = u
      .scale(r * (1 + wrinkle))
      .add(new V(0.08 * t * t, 0.03 * Math.sin(t * 3.67), z * (1 + 0.056 * Math.sin(a * 3 + k))));
    return p.add(q.scale(size));
  };
  for (let j = 0; j < n; j++) {
    for (let i = 0; i < 6; i++) {
      let a = at(j, i),
        b = at(j + 1, i),
        c = at(j + 1, i + 1),
        e = at(j, i + 1);
      let off = scene.v.length;
      tri(a.clone(), b.clone(), c.clone(), duplicate(body));
      tri(a.clone(), c.clone(), e.clone(), duplicate(body));
      if (fine) {
        let n0 = at(j + 1, i)
          .sub(at(j - 1, i))
          .cross(at(j, i + 1).sub(at(j, i)))
          .unit();
        let n1 = at(j + 2, i)
          .sub(at(j, i))
          .cross(at(j + 1, i + 1).sub(at(j + 1, i)))
          .unit();
        for (let m = off; m < scene.v.length; m++) {
          let pt = scene.v[m];
          let soft = (pt.p.sub(b).len() < 0.0001 || pt.p.sub(c).len() < 0.0001 ? n1 : n0).clone();
          pt.n = pt.n.scale(0.53).add(soft.scale(0.47)).unit();
        }
      }
    }
    tri(at(j, 6), at(j + 1, 6), p.add(new V(0.08, -0.01, 0.531).scale(size)), duplicate(body));
  }
  let top = p.add(new V(0.08, -0.01, 0.501).scale(size));
  rod(top.sub(Z.scale(0.013)), top.add(Z.scale(0.011)), 0.036 * size, k ? new M(0x4b4946) : new M(0x805e46), 8);
  for (let s of [-1, 1]) {
    let dir = polar(k).scale(s),
      side = Z.cross(dir);
    let loop = top.add(dir.scale(0.063).add(Z.scale(0.067)).scale(size));
    quad(
      top.clone(),
      loop.add(side.scale(0.029)),
      loop.add(dir.scale(0.017)),
      loop.sub(side.scale(0.027)),
      duplicate(body),
    );
  }
}

export function carton(p, fine) {
  let kraft = new M(0x967247, 0.0218),
    inner = new M(0x726143, 0.0218);
  for (let i = 0; i < 4; i++) {
    let c = p.add(Z.scale(0.019 * i));
    place(c.clone(), polar(0.046 + i * 0.083), () => {
      B(-0.266, -0.142, 0, 0.24, 0.138, 0.017, duplicate(kraft));
      if (fine) {
        for (let j = -5; j < 5; j++) {
          B(j * 0.041, -0.144, 0.003, j * 0.041 + 0.012, -0.141, 0.012, duplicate(inner));
        }
      }
    });
  }
  let a = p.sub(X.scale(0.166)).sub(Y.scale(0.105)).add(Z.scale(0.076));
  for (let i = 0; i < 4; i++) {
    let u = polar(i * PI * 0.5).scale(i % 2 ? 0.196 : 0.342),
      w = u.cross(Z).unit();
    let b = a.add(u),
      top = a.add(Z.scale(0.183));
    let lift = w.scale(0.041).add(Z.scale(i == 3 ? -0.048 : 0.068));
    face(a.clone(), u.clone(), Z.scale(0.183), duplicate(kraft));
    face(a.sub(w.scale(0.003)), u.clone(), Z.scale(0.183), duplicate(inner));
    quad(top.clone(), top.add(u), top.add(u).add(lift), top.add(lift).add(Z.scale(0.017)), duplicate(kraft));
    a = b;
  }
}

export function laneway(nursery) {
  let g = nursery.g;
  for (let k = 0; k < 3; k++) {
    let x = 168.994 + [0, 2, 5][k] * 4.62;
    let y = -336.06 - 0.026 * (x - 168);
    let id = prototype(g, (fine) => {
      if (k != 1) {
        refuse(new V(0.031, 0.026, 0), k ? 0.779 : 0.963, k, fine);
      }
      if (k == 0) {
        refuse(new V(0.302, -0.221, 0), 0.712, 1, fine);
      }
      if (k != 0) {
        carton(new V(k == 1 ? 0.065 : 0.401, 0.177, 0.001), fine);
      }
      if (fine) {
        put(new V(-0.102, -0.54, 0.0008), (226 + k) >>> 0, k == 1 ? Can : Cup);
        put(new V(0.243, -0.426, 0.0008), (369 + k) >>> 0, Paper);
        put(new V(-0.494, -0.44, 0.0008), (273 + k) >>> 0, Wrap);
        for (let i = 0; i < 27; i++) {
          let p = polar(2.4 * i + k).scale(0.27 + i * 0.009);
          put(p.add(Z.scale(0.001)), (813234 + i + k * 367) >>> 0, Grit);
        }
      }
    });
    nursery.put(id, new V(x + 0.923, y - 0.302, 0.156), 1, 1, 19, 0);
    block(x + 0.739, y - 0.631, x + 1.411, y + 0.027);
  }
}
