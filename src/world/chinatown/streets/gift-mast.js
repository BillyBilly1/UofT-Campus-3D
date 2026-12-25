import { V, duplicate } from '../../../engine/geometry/math.js';
import { pole, ring, box, rod, quad, PI, tile } from '../core/geometry.js';
import { Z, X, Y } from '../../../simulation/chinatown/coordinates.js';
import { M, block } from '../../../engine/geometry/context.js';
import { faded, Variation } from '../buildings/shopfit.js';
import { patchMesh } from '../core/shapes.js';

export class Pipe {
  constructor(p = new V(), radius = 0) {
    this.p = p;
    this.radius = radius;
  }
  at(s, z, depth = 0) {
    let theta = s / this.radius;
    return this.p.add(new V(-(this.radius + depth) * Math.cos(theta), -(this.radius + depth) * Math.sin(theta), z));
  }
  collar(z, width, metal) {
    pole(this.p.x, this.p.y, z, z + width, this.radius + 0.004, metal, 28);
    for (let q of [z + 0.002, z + width - 0.002]) {
      ring(this.p.add(Z.scale(q)), X.clone(), Y.clone(), this.radius + 0.005, 0.0027, metal, 24);
    }
    let c = this.at(0.003, z + width * 0.47, 0.007);
    box(
      c.sub(X.scale(0.008)).sub(Y.scale(0.017)).sub(Z.scale(0.009)),
      c.add(X.scale(0.004)).add(Y.scale(0.011)).add(Z.scale(0.007)),
      metal,
    );
    rod(
      c.sub(X.scale(0.005)).sub(Y.scale(0.015)),
      c.sub(X.scale(0.005)).add(Y.scale(0.018)),
      0.005,
      new M(0x85807b),
      6,
    );
  }
  scrap(r, s, z, width, height, col, depth, torn = true) {
    let count = Math.min(17, Math.max(4, Math.trunc((2.1 * width) / this.radius) + Math.trunc(width * 77)));
    let turn = r.sample(-0.18, 0.18) * width,
      taper = r.sample(0.05, 0.27),
      lift = r.sample(0.001, 0.009);
    let prevL = new V(),
      prevH = new V();
    for (let i = 0; i <= count; i++) {
      let t = i / count;
      let a = s + width * (t - 0.5),
        q = z + t * turn;
      let curl = depth + lift * Math.pow(t, 12) * Math.min(1, width * 19);
      let left = torn ? r.sample(0, 0.216) : 0.009,
        right = torn ? r.sample(0, 0.297) : 0;
      if (torn && (i == 0 || i == count)) {
        left += taper;
        right += 0.064;
      }
      let lo = this.at(a, q + height * left, curl),
        hi = this.at(a, q + height * (1 - right), curl);
      if (i) {
        quad(prevL.clone(), lo.clone(), hi.clone(), prevH.clone(), new M(col, 0.046));
        let fold = this.at(a, q + height * left, 0)
          .sub(lo)
          .scale(0.626);
        quad(prevL.clone(), prevL.add(fold), lo.add(fold), lo.clone(), new M(faded(col, 0.57)));
      }
      prevL = lo;
      prevH = hi;
    }
  }
  weather(r, n, brown) {
    let glue = [0x786653, 0x766b63, 0xb1a7a4, 0x726c67, 0x545155, 0x483f39, 0x9e9390];
    for (let i = 0; i < n; i++) {
      let s = this.radius * r.sample(-2.484, 2.594),
        z = r.sample(0.178, 3.307),
        ratio = r.sample(0, 1);
      let w = r.sample(0.004, 0.014) + ratio * ratio * ratio * (brown ? 0.053 : 0.026);
      let h = w * r.sample(0.29, 2.079);
      if (i % 9 == 0) {
        h *= 2.07;
      }
      let col = faded(glue[Math.trunc(r.sample(0, 6.999))], brown ? r.sample(0.845, 1.086) : r.sample(0.68, 1.104));
      if (i % 7 == 0 && w > 0.018) {
        this.scrap(r, s, z, w, h, col, 0.0013 + r.sample(0.0001, 0.0011));
      } else {
        let a = this.at(s - 0.5 * w, z + h * 0.126, 0.0017),
          b = this.at(s, z, 0.0025),
          c = this.at(s + w * 0.42, z + h * r.sample(0.3, 0.7), 0.0017);
        let d = this.at(s + w * 0.207, z + h * 0.963, 0.0017),
          e = this.at(s - w * 0.39, z + h * 0.677, 0.0018);
        quad(a.clone(), b.clone(), c.clone(), d.clone(), new M(col));
        quad(a.clone(), d.clone(), e.clone(), e.clone(), new M(faded(col, 0.94)));
      }
    }
  }
  sticker(r, s, z, w, h, style) {
    let base = style % 3 == 0 ? 0x312d2f : style % 3 == 1 ? 0xd7d3c6 : 0x969797;
    let ink = style % 3 == 0 ? 0xd4cfc8 : 0x2d2929;
    this.scrap(r, s, z, w, h, base, 0.0036, false);
    let glyph = (a, b, x, y, col) => {
      let n = Math.max(1, Math.trunc((((x - a) * w) / this.radius) * 9));
      let q = (u, v) => {
        return this.at(s + w * (u - 0.5), z + h * v, 0.0046);
      };
      for (let k = 0; k < n; k++) {
        let l = a + ((x - a) * k) / n,
          u = a + ((x - a) * (k + 1)) / n;
        quad(q(l, b), q(u, b), q(u, y), q(l, y), new M(col, 0.134));
      }
    };
    for (let i = 0; i < 4; i++) {
      let t = 0.097 + 0.204 * i;
      glyph(t, 0.708, t + 0.037, 0.892, ink);
      glyph(t, 0.855, t + 0.154, 0.892, ink);
      glyph(t + 0.118, 0.762, t + 0.156, 0.886, ink);
      if ((i + style) % 3 != 0) {
        glyph(t, 0.772, t + 0.133, 0.798, ink);
      }
      if ((i * 3 + style) % 4 < 2) {
        glyph(t + 0.118, 0.709, t + 0.156, 0.798, ink);
      }
      if (i == style % 4) {
        glyph(t - 0.007, 0.711, t + 0.175, 0.734, ink);
      }
      if (i % 2) {
        glyph(t, 0.704, t + 0.105, 0.732, ink);
      }
    }
    if (style % 2) {
      let pt = (t, scale) => {
        return this.at(s + 0.318 * w * Math.cos(t) * scale, z + 0.411 * h + 0.217 * h * Math.sin(t) * scale, 0.0046);
      };
      for (let i = 0; i < 23; i++) {
        let t = (i * 2 * PI) / 23,
          q = t + (2 * PI) / 23;
        quad(pt(t, 0.79), pt(t, 1), pt(q, 1), pt(q, 0.79), new M(ink));
        if (i % 3 == 0) {
          quad(pt(t, 0.32), pt(t, 0.83), pt(q, 0.83), pt(q, 0.32), new M(ink));
        }
      }
    } else {
      for (let i = 0; i < 4; i++) {
        let q = 0.22 + i * 0.111;
        glyph(0.079, q, r.sample(0.646, 0.937), q + 0.069, ink);
      }
    }
    glyph(0.118, 0.09, 0.876, 0.132, ink);
  }
}

export function winch(x, y) {
  let a = new V(x - 0.071, y + 0.158, 1.153);
  let rust = new M(0x5d4537, 0.234),
    chipped = new M(0x433a38, 0.221),
    steel = new M(0x716961, 0.348);
  for (let sign of [-1, 1]) {
    let p = a.add(X.scale(sign * 0.059));
    box(p.sub(new V(0.007, 0.057, 0.103)), p.add(new V(0.008, 0.112, 0.135)), duplicate(rust));
    rod(p.add(Y.scale(0.024)), p.add(Y.scale(0.024)).add(X.scale(sign * 0.013)), 0.084, duplicate(chipped), 19);
    for (let j = 0; j < 13; j++) {
      let w = (2 * PI * j) / 13;
      let q = p.add(Y.scale(0.022 + 0.081 * Math.cos(w))).add(Z.scale(0.081 * Math.sin(w)));
      box(q.sub(new V(0.011, 0.012, 0.011)), q.add(new V(0.012, 0.012, 0.011)), duplicate(rust));
    }
    for (let dz of [-0.071, 0.094]) {
      let t = p.add(Z.scale(dz)).add(Y.scale(0.082));
      rod(t.clone(), t.add(X.scale(sign * 0.013)), 0.016, duplicate(steel), 6);
    }
  }
  let c = a.add(Y.scale(0.019));
  for (let i = -5; i <= 5; i++) {
    let t = c.add(X.scale(0.009 * i));
    rod(t.sub(X.scale(0.005)), t.add(X.scale(0.005)), 0.053, new M(0x3c3534), 17);
  }
  let hub = c.sub(X.scale(0.104));
  rod(c.add(X.scale(0.084)), hub.clone(), 0.028, duplicate(steel), 10);
  let elbow = hub.add(new V(-0.03, 0.035, -0.219)),
    tip = elbow.sub(X.scale(0.107));
  rod(hub.clone(), elbow.clone(), 0.013, duplicate(rust), 7);
  rod(hub.sub(X.scale(0.015)), hub.add(X.scale(0.014)), 0.021, duplicate(chipped), 6);
  rod(elbow.add(X.scale(0.012)), tip.clone(), 0.011, duplicate(steel), 9);
  rod(elbow.sub(X.scale(0.03)), tip.sub(X.scale(0.014)), 0.017, new M(0x3e3029), 10);
  rod(tip.sub(X.scale(0.018)), tip.sub(X.scale(0.01)), 0.019, duplicate(steel), 9);
  let cable = c.add(Y.scale(0.049));
  rod(cable.clone(), cable.add(Z.scale(3.906)), 0.0053, new M(0x73655d), 6);
  for (let y0 of [-0.161, 0.097]) {
    rod(c.add(Y.scale(y0)).sub(Z.scale(0.112)), c.add(Y.scale(y0)).add(Z.scale(0.143)), 0.009, new M(0x6c5e52), 6);
  }
}

export function weatheredPole(x, y) {
  let r = new Variation(285.411);
  let mast = new Pipe(new V(x, y, 0), 0.134),
    one = new Pipe(new V(x - 0.168, y - 0.042, 0), 0.036),
    two = new Pipe(new V(x - 0.082, y - 0.169, 0), 0.039);
  let zinc = new M(0xc1c0bc, 0.31),
    brass = new M(0x847770, 0.262),
    brown = new M(0x977e73, 0.147);
  patchMesh(
    44,
    24,
    duplicate(brown),
    (u, t) => {
      return mast.at(u * 2 * PI * mast.radius, 0.135 + t * 3.546, 0.00042 * Math.sin(23.51 * u + 1.8 * t));
    },
    true,
  );
  patchMesh(27, 8, tile('conduit', 0, 0xfff7f3, 0.117), (u, t) => {
    return mast.at((u - 0.861) * 0.269, 0.541 + t * 1.823, 0.00082);
  });
  mast.weather(r, 1172, true);
  for (let z of [1.127, 1.337, 2.784, 3.459]) {
    mast.collar(z, 0.031, duplicate(brass));
  }
  for (let i = 0; i < 2; i++) {
    let p = i ? one : two;
    pole(p.p.x, p.p.y, 0.115, 5.725, p.radius, duplicate(zinc), 23);
    pole(p.p.x, p.p.y, 0.149, 0.321, p.radius + 0.009, duplicate(brass), 19);
    p.weather(r, 397, false);
    for (let k = 0; k < 90; k++) {
      let z = r.sample(0.371, 3.444),
        theta = r.sample(-0.054, 0.051),
        h = r.sample(0.025, 0.197),
        w = r.sample(0.0003, 0.0026);
      let a = p.at(theta, z, 0.0009),
        b = p.at(theta + w, z + 0.012, 0.0012);
      quad(
        a.clone(),
        b.clone(),
        b.add(Z.scale(h * 0.851)),
        a.add(Z.scale(h)),
        new M(k % 3 ? 0x928d88 : 0xd4d0c8, 0.34),
      );
    }
    for (let z of [0.217, 0.473, 1.171, 2.72, 3.52, 4.544]) {
      p.collar(z + i * 0.043, 0.024, duplicate(zinc));
    }
    for (let k = 0; k < 9; k++) {
      let z = 0.638 + k * 0.267 + r.sample(-0.07, 0.061);
      p.sticker(r, r.sample(-0.015, 0.022), z, r.sample(0.058, 0.083), r.sample(0.062, 0.158), k + 2 * i);
      p.scrap(
        r,
        r.sample(-0.028, 0.045),
        z + 0.167,
        0.074,
        r.sample(0.039, 0.097),
        k % 3 == 1 ? 0xb4b7b3 : 0x4c4646,
        0.0031,
      );
    }
  }
  mast.scrap(r, -0.145, 0.592, 0.117, 0.102, 0xb5c9af, 0.0042);
  mast.scrap(r, -0.092, 0.921, 0.081, 0.089, 0xb6b49b, 0.0043);
  for (let i = 0; i < 37; i++) {
    let s = r.sample(-0.204, 0.17),
      z = r.sample(0.382, 3.44);
    mast.scrap(r, s, z, r.sample(0.015, 0.082), r.sample(0.005, 0.055), i % 3 ? 0xc1bdb1 : 0x6a6966, 0.003);
  }
  mast.scrap(r, -0.141, 0.549, 0.159, 0.096, 0xb2b998, 0.0047);
  mast.scrap(r, -0.129, 1.926, 0.134, 0.073, 0xc4bbb6, 0.0047);
  mast.sticker(r, -0.104, 1.541, 0.098, 0.154, 2);
  mast.sticker(r, -0.133, 2.341, 0.122, 0.186, 3);
  let a = mast.at(-0.129, 0.156);
  pole(a.x, a.y, 0.13, 0.336, 0.024, duplicate(brass), 11);
  pole(a.x, a.y, 0.336, 0.34, 0.021, new M(0x151515), 11);
  winch(x, y);
  block(x - 0.14, y - 0.14, x + 0.14, y + 0.14);
  block(x - 0.2, y - 0.214, x - 0.049, y - 0.031);
  block(x - 0.145, y + 0.093, x + 0.014, y + 0.209);
  block(x - 0.144, y + 0.184, x - 0.004, y + 0.27);
  block(x - 0.081, y + 0.249, x - 0.061, y + 0.284);
  block(x - 0.333, y + 0.145, x - 0.139, y + 0.234);
}
