import { Dice } from '../buildings/design.js';
import { PI, rod, quad } from '../core/geometry.js';
import { V, duplicate } from '../../../engine/geometry/math.js';
import { scene, M, block } from '../../../engine/geometry/context.js';
import { tri, polar, prototype } from '../buildings/botany.js';
import { blendColour } from '../../../modeling/cast/campus/portrait.js';
import { Z } from '../../../simulation/campus/coordinates.js';
import { siteSeed } from './garden-ground.js';

import { softscapeBanks, bankTop, groundAt } from '../../../simulation/campus/corridor.js';
export { Bank, softscapeBanks, bankTop, groundAt } from '../../../simulation/campus/corridor.js';

export function slopes() {
  let d = new Dice(1009237);
  for (let q of softscapeBanks) {
    let count = 36;
    let at = (i, j) => {
      let a = (2 * PI * (i % count)) / count,
        t = j / 10;
      let y = q.y + t * Math.sin(a) * q.length,
        x = q.x + q.lean * (y - q.y) + t * Math.cos(a) * q.width;
      return new V(x, y, bankTop(q, x, y));
    };
    let face = (a, b, c) => {
      let first = scene.v.length;
      tri(a.clone(), b.clone(), c.clone(), new M(0x5b7039, 0.0217));
      for (let i = first; i < scene.v.length; i++) {
        let w = scene.v[i];
        let p = w.p.clone();
        let dx = bankTop(q, p.x - 0.087, p.y) - bankTop(q, p.x + 0.087, p.y);
        let dy = bankTop(q, p.x, p.y - 0.087) - bankTop(q, p.x, p.y + 0.087);
        w.n = new V(dx, dy, 0.174).unit();
        let shade = 0.48 + 0.128 * Math.cos(p.x * 2.28 - p.y) + 0.193 * Math.sin(p.y * 1.211 + p.x * 0.376);
        w.rgb = blendColour(0x405321, 0x6b773c, shade) >>> 0;
      }
    };
    for (let i = 0; i < count; i++) {
      for (let j = 0; j < 10; j++) {
        let a = at(i, j),
          b = at(i, j + 1),
          c = at(i + 1, j + 1),
          e = at(i + 1, j);
        face(a.clone(), b.clone(), c.clone());
        if (j) {
          face(c.clone(), e.clone(), a.clone());
        }
      }
    }
  }
}

// Branchlets in the raised beds spill over the granite edge in late May.
// Lilac, forsythia and flowering fruit trees share this construction but
// have different branch angles, flower clusters and spring leaf colour.
export function flowering(k, fine) {
  let tree = k > 1;
  let flower = k == 0 ? 0x986595 : k == 1 ? 0xd9be47 : k == 2 ? 0xe4a8ad : 0xeae3cf;
  let foliage = k == 0 ? 0x455b34 : k == 1 ? 0x777737 : k == 2 ? 0x584739 : 0x557131;
  let d = new Dice((2939247 + (Math.imul(k >>> 0, 33872) >>> 0)) >>> 0);
  let bark = new M(tree ? 0x716456 : 0x5b5032, -0.75);
  let heel = new V(0, 0, -0.066),
    upper = tree ? new V(0.02, 0.024, 1.437) : Z.scale(0.092);
  rod(heel.clone(), upper.clone(), tree ? 0.064 : 0.041, duplicate(bark), fine ? 8 : 4, tree ? 0.048 : 0.023);
  let count = tree ? 15 : 13;
  for (let i = 0; i < count; i++) {
    let t = (i + 0.24) / count;
    let u = polar(i * 2.399 + k),
      w = Z.cross(u);
    let p = upper.sub(Z.scale(tree ? 0.476 * (1 - t) : 0.082));
    let height = tree ? 1.124 + 1.7 * t : 0.194 + 1.071 * t;
    let r = (tree ? 1.196 : 0.676) * (1 - 0.61 * t * t);
    let e = p.add(u.scale(r)).add(Z.scale(height));
    let c = p
      .add(e)
      .scale(0.5)
      .add(w.scale(d.sample(-0.176, 0.154)))
      .add(Z.scale(tree ? 0.14 : 0.224));
    rod(p.clone(), c.clone(), tree ? 0.027 : 0.017, duplicate(bark), fine ? 5 : 3, tree ? 0.019 : 0.008);
    rod(c.clone(), e.clone(), tree ? 0.019 : 0.009, duplicate(bark), fine ? 4 : 3, 0.0036);
    for (let j = -2; j <= 2; j++) {
      let start = c.add(e.sub(c).scale(0.407 + 0.113 * j));
      let side = u.scale(0.433).add(w.scale(j * 0.467));
      let tip = e.add(side.scale(tree ? 0.337 : 0.193)).add(Z.scale(d.sample(-0.222, 0.138)));
      let rib = tip
        .sub(start)
        .cross(Z)
        .unit()
        .scale(fine ? 0.0039 : 0.0082);
      tri(start.sub(rib), start.add(rib), tip.clone(), duplicate(bark));
      let leaves = fine ? 13 : 5;
      for (let m = 0; m < leaves; m++) {
        let a = m * 2.399;
        let dir = polar(a),
          root = start.add(tip.sub(start).scale((m + 0.42) / leaves));
        let len = (tree ? 0.158 : 0.131) * (fine ? 1 : 1.861);
        let end = root.add(dir.scale(len)).add(Z.scale(len * Math.cos(3.981 * m + i)));
        let mid = root
            .add(end)
            .scale(0.5)
            .add(Z.scale(len * 0.167)),
          wing = Z.cross(dir).scale(0.36 * len);
        let leaf = new M(d.tint(foliage, 0.157), -0.76);
        quad(root.clone(), mid.sub(wing), end.clone(), mid.add(wing), duplicate(leaf));
      }
      if ((i + j + 9) % 4 == 0) {
        continue;
      }
      let size = tree ? 0.192 : 0.128;
      let top = tip.add(Z.scale(size));
      for (let n = 0; n < (fine ? 9 : 3); n++) {
        let dir = polar(2.399 * n + j),
          side = Z.cross(dir);
        let f = (n + 0.41) / (fine ? 9 : 3);
        let bud = tip.add(top.sub(tip).scale(f)).add(dir.scale(size * 0.474 * (1 - f)));
        let radius = size * (fine ? 0.216 : 0.46);
        let edge = dir.scale(radius).add(Z.scale(0.202 * radius));
        let axis = side.scale(radius);
        let petal = new M(d.tint(flower, 0.122), -0.76);
        quad(bud.sub(edge), bud.add(axis), bud.add(edge), bud.sub(axis).add(Z.scale(radius)), duplicate(petal));
        if (fine) {
          tri(
            bud.sub(axis),
            bud.add(axis),
            bud.add(Z.scale(1.42 * radius)),
            new M(blendColour(flower, 0xedd5a9, 0.235), -0.76),
          );
        }
      }
    }
  }
}

export function corridor(garden) {
  let n = garden.n;
  let d = new Dice(812353);
  let flowerBase = n.g.high.length >>> 0;
  for (let k = 0; k < 4; k++) {
    prototype(n.g, (fine) => {
      flowering(k, fine);
    });
  }
  let axis = new V(0.972, 0.229, 0).unit(),
    orth = Z.cross(axis),
    origin = new V(793.914, 258.376, 0.095);
  for (let s of [-1, 1]) {
    let local = (x, y) => {
      return origin.add(axis.scale(x * s)).add(orth.scale(y + x * 0.164));
    };
    for (let i = 0; i < 8; i++) {
      let t = 2.733 + 0.814 * i;
      let p = local(t, 0.141 + d.sample(-0.043, 0.052));
      if (t > 6.17 && t < 6.96) {
        continue;
      }
      if (!garden.clear(p.clone(), 0.185, 0.47)) {
        continue;
      }
      n.put(
        (n.hedgeBase + (d.next() % 3)) >>> 0,
        p.clone(),
        d.sample(0.912, 1.142),
        d.sample(1.497, 1.788),
        25,
        0.229 + s * 0.151 + (i % 2) * PI,
      );
    }
    for (let i = 0; i < 56; i++) {
      let t = d.sample(1.931, 4.324);
      let p = local(t, d.sample(0.573, 1.717));
      if (!garden.clear(p.clone(), 0.067, 0.196)) {
        continue;
      }
      n.put(
        (((n.singles + 4) >>> 0) + (d.next() % 3)) >>> 0,
        p.clone(),
        d.sample(0.728, 1.099),
        d.sample(0.813, 1.242),
        17,
        d.sample(0, 2 * PI),
      );
    }
    for (let i = 0; i < 3; i++) {
      n.put((flowerBase + (i % 2 >>> 0)) >>> 0, local(3.366 + i * 1.274, 0.487), 0.949, 1.219, 21, d.sample(0, 2 * PI));
    }
  }
  garden.edge(new V(790.279, 266.658, 0.095), new V(792.377, 259.53, 0.095), 0.676, -1, 1);
  let p = new V(799.01, 347.04, 0.166),
    u = new V(16.52, -0.09, 0).unit(),
    w = Z.cross(u);
  for (let s of [-1, 1]) {
    for (let k = 0; k < 6; k++) {
      let h = 0.945 + 0.457 * Math.sin(k * 0.551) + 0.119;
      for (let j = 0; j < 4; j++) {
        let t = 6.492 + (k + (j + 0.48) / 4) * 1.67135;
        let q = p
          .add(u.scale(t))
          .add(w.scale(s * d.sample(2.297, 2.996)))
          .add(Z.scale(h));
        if (j % 2 == 0) {
          n.put((n.hedgeBase + (d.next() % 3)) >>> 0, q.clone(), 1.171, 1.071, 23, d.sample(-0.22, 0.225));
        }
        if (j % 2 == 1) {
          n.put(
            (flowerBase + ((s == 1 || k == 4 ? 0 : 1) >>> 0)) >>> 0,
            q.clone(),
            d.sample(0.927, 1.326),
            d.sample(0.946, 1.347),
            23,
            d.sample(0, 2 * PI),
          );
        }
        let e = p
          .add(u.scale(t))
          .add(w.scale(s * 2.099))
          .add(Z.scale(h));
        n.put((n.singles + (d.next() % 4)) >>> 0, e.clone(), d.sample(0.679, 0.843), 0.876, 19, d.sample(0, 2 * PI));
      }
    }
    for (let j = 0; j < 5; j++) {
      let q = p
        .add(u.scale(5.179 + j * 0.287))
        .add(w.scale(s * d.sample(2.047, 2.868)))
        .add(Z.scale(0.956));
      n.put(
        (flowerBase + (s == 1 ? 0 : 1)) >>> 0,
        q.clone(),
        d.sample(0.779, 0.946),
        d.sample(0.726, 1.062),
        23,
        d.sample(0, 2 * PI),
      );
    }
  }
  for (let j = 0; j < 6; j++) {
    let y = 307.88 + j * 4.712;
    let x = 802.372 + 0.035 * (y - 317) + d.sample(-0.441, 0.47);
    let p = new V(x, y, groundAt(x, y) - 0.021);
    if (!garden.clear(p.clone(), 0.216, 1.61)) {
      continue;
    }
    n.put(
      (((flowerBase + 2) >>> 0) + (j % 2 >>> 0)) >>> 0,
      p.clone(),
      d.sample(0.884, 1.128),
      d.sample(0.896, 1.132),
      24,
      d.sample(0, 2 * PI),
    );
    n.put((n.wash + (d.next() % 3)) >>> 0, p.sub(Z.scale(0.022)), 0.622, 0.667, 17, d.sample(0, 2 * PI));
    // Match the woody stem of flowering(2/3), leaving the canopy permeable.
    const radius = n.g.placements.at(-2).scaleXY * 0.055;
    block(p.x - radius, p.y - radius, p.x + radius, p.y + radius);
    garden.remember(p.clone(), 0.107);
  }
  garden.edge(new V(806.184, 295.214, 0.096), new V(806.078, 336.865, 0.096), 0.581, 1, 1);
  for (let q of softscapeBanks) {
    for (let j = 0; j < 31; j++) {
      let a = j * 2.3999,
        r = d.sample(0.253, 0.956);
      let y = q.y + Math.sin(a) * q.length * r,
        x = q.x + q.lean * (y - q.y) + Math.cos(a) * q.width * r;
      let p = new V(x, y, groundAt(x, y) - 0.014);
      if (!garden.clear(p.clone(), 0.084, 0.223)) {
        continue;
      }
      let choice = d.next() % 5;
      if (j % 6 == 1 && q.rise > 0.8) {
        n.put((((n.singles + 4) >>> 0) + (d.next() % 3)) >>> 0, p.clone(), 0.841, 0.862, 16, a);
      } else {
        n.put((n.turf + choice) >>> 0, p.clone(), 0.512, 0.823, 13, a);
      }
    }
  }
  for (let [cell, sites] of Object.entries(garden.roots)) {
    for (let t of sites) {
      let p = t.p.clone();
      if (p.x < 755 || p.x > 805 || p.y < 283 || p.y > 602 || t.r < 0.097 || p.z > 0.16) {
        continue;
      }
      let r = new Dice(siteSeed(p.clone(), 1764));
      if (r.sample() < 0.411) {
        continue;
      }
      let start = r.sample(0, 2 * PI);
      for (let j = 0; j < 4; j++) {
        let a = start + 0.741 * j;
        let q = p.add(polar(a).scale(r.sample(0.351, 0.792)));
        q.z = groundAt(q.x, q.y) - 0.008;
        if (!garden.clear(q.clone(), 0.051, 0.237)) {
          continue;
        }
        if (j == 1) {
          n.put((n.litter + (r.next() % 5)) >>> 0, q.add(Z.scale(0.009)), 0.593, 0.783, 14, a);
        } else {
          n.put(
            (((n.singles + 4) >>> 0) + (r.next() % 3)) >>> 0,
            q.clone(),
            r.sample(0.51, 0.986),
            r.sample(0.571, 0.857),
            17,
            a,
          );
        }
      }
    }
  }
}
