import { V, duplicate } from '../../../engine/geometry/math.js';
import { Y, X, Z } from '../../../simulation/campus/coordinates.js';
import {
  heritageLimestone,
  heritageBrick,
  lightStone,
  upright,
  heritageIronwork,
  heritageSlate,
  tin,
  brasswork,
  heritageTuft,
} from './heritage.js';
import { quad, B, face, PI, rod, pole } from '../core/geometry.js';
import { M, block, group } from '../../../engine/geometry/context.js';
import { glazing, upperPane, shopPane } from './interiors.js';
import { place, label, Dice } from './design.js';

// Gothic masonry in local coordinates. Positive depth is always into the room.
// The wall is cut at the true pointed head, and each voussoir has a soffit,
// a weathered outer edge and a separate vertical return towards the sash.
export const cx = 145.49;

export class Arch {
  constructor(x = 0, y = 0, z = 0, r = 0, rise = 0) {
    this.x = x;
    this.y = y;
    this.z = z;
    this.r = r;
    this.rise = rise;
  }
  pt(side, t, extra = 0, d = 0) {
    let a = 1.236;
    let lateral = (Math.cos(a * t) - Math.cos(a)) / (1 - Math.cos(a)),
      h = Math.sin(a * t) / Math.sin(a);
    return new V(this.x + side * (this.r + extra) * lateral, this.y + d, this.z + (this.rise + extra) * h);
  }
  surround(band, depth, paint, count = 7) {
    for (let s of [-1, 1]) {
      for (let i = 0; i < count; i++) {
        let t = i / count,
          b = (i + 1) / count;
        let a = this.pt(s, t),
          e = this.pt(s, b),
          c = this.pt(s, b, band),
          d = this.pt(s, t, band);
        let l = Y.scale(depth);
        let stone = duplicate(i % 4 == 2 ? heritageLimestone : paint);
        quad(a.clone(), e.clone(), e.sub(l), a.sub(l), stone);
        quad(d.sub(l), c.sub(l), c.clone(), d.clone(), stone);
        quad(a.sub(l), e.sub(l), c.sub(l), d.sub(l), stone);
        if (i) {
          quad(
            a.sub(l).sub(Y.scale(0.002)),
            d.sub(l).sub(Y.scale(0.002)),
            this.pt(s, t + 0.009, band)
              .sub(l)
              .sub(Y.scale(0.002)),
            this.pt(s, t + 0.009)
              .sub(l)
              .sub(Y.scale(0.002)),
            new M(0x80705f),
          );
        }
      }
    }
  }
  fill(mat) {
    for (let s of [-1, 1]) {
      for (let i = 0; i < 7; i++) {
        let a = this.pt(s, i / 7),
          b = this.pt(s, (i + 1) / 7),
          mid = new V(this.x, this.y, this.z);
        quad(mid.clone(), a.clone(), b.clone(), b.clone(), mat);
      }
    }
  }
}

export function heritageSash(x, y, w, base, top, louver = false) {
  let r = w * 0.5;
  let rise = louver ? 1.91 * r : 1.239 * r;
  let shoulder = top - rise;
  let arch = new Arch(x, y, shoulder, r, rise);
  let wood = new M(0x312c28, 0.28),
    shadow = new M(0x5f5446, -1.42);
  let reveal = 0.263;
  for (let s of [-1, 1]) {
    for (let i = 0; i < 7; i++) {
      let p = arch.pt(s, i / 7),
        q = arch.pt(s, (i + 1) / 7);
      quad(p.clone(), q.clone(), new V(q.x, y, top), new V(p.x, y, top), duplicate(heritageBrick));
      quad(p.clone(), p.add(Y.scale(reveal)), q.add(Y.scale(reveal)), q.clone(), duplicate(heritageLimestone));
    }
    let a = x + s * r;
    B(a, y - 0.038, base, a + s * 0.086, y + 0.31, shoulder, duplicate(heritageLimestone));
    B(a, y + 0.169, base, a - s * 0.069, y + 0.324, shoulder, duplicate(wood));
  }
  arch.surround(0.109, 0.091, duplicate(lightStone));
  let cap = arch;
  cap.y += reveal;
  cap.r -= 0.055;
  cap.rise -= 0.071;
  cap.fill(louver ? new M(0x333236) : glazing(upperPane));
  cap.surround(0.067, 0.086, duplicate(wood), 7);
  if (!louver) {
    face(new V(x - r, y + reveal, base), X.scale(w), Z.scale(shoulder - base), glazing(upperPane));
    let shade = Math.sin(x * 62 + base * 44) < -0.416 ? new M(0x90795b, -1.42) : duplicate(shadow);
    B(x - r - 0.031, y + 1.26, base - 0.031, x + r + 0.034, y + 1.36, top + 0.12, duplicate(shade));
    for (let s of [-1, 1]) {
      let p = x + r * s;
      face(new V(p, y + 0.26, base), Y.scale(1.015), Z.scale(top - base), duplicate(shadow));
    }
    B(x - r, y + 0.224, top, x + r, y + 1.29, top + 0.096, duplicate(heritageLimestone));
    B(x - r, y + 0.177, base, x + r, y + 1.27, base + 0.063, duplicate(heritageLimestone));
    let split = base + (shoulder - base) * 0.46;
    B(x - r, y + 0.164, split, x + r, y + 0.288, split + 0.057, duplicate(wood));
    B(x - r, y + 0.166, shoulder - 0.031, x + r, y + 0.298, shoulder + 0.041, duplicate(wood));
    if (w > 1.031) {
      B(x - 0.018, y + 0.193, base, x + 0.018, y + 0.269, top - 0.062, duplicate(wood));
    }
    if (Math.sin(x * 26 + base * 17) > 0.08) {
      B(x - r + 0.069, y + 0.431, split + 0.106, x + r - 0.068, y + 0.481, shoulder - 0.021, new M(0x877a64, 0.12));
    }
    if (base < 10) {
      B(x - r - 0.032, y + 0.571, base + 0.021, x + r + 0.016, y + 1.222, base + 0.111, new M(0x946344));
      B(x - 0.193, y + 0.752, base + 0.117, x + 0.196, y + 1.071, base + 0.197, new M(0x93744a));
    }
  } else {
    B(x - r, y + 0.543, base, x + r, y + 0.683, shoulder + 0.018, new M(0x211f1f));
    let blades = Math.max(5, Math.trunc((shoulder - base) / 0.323));
    for (let i = 0; i < blades; i++) {
      let h = base + ((shoulder - base) * (i + 0.33)) / blades;
      face(new V(x - r + 0.031, y + 0.087, h), X.scale(w - 0.062), Y.scale(0.256).add(Z.scale(0.117)), new M(0x554d45));
      B(x - r + 0.031, y + 0.066, h - 0.046, x + r - 0.031, y + 0.117, h + 0.028, new M(0x413b36));
    }
  }
  B(x - r - 0.143, y - 0.196, base - 0.116, x + r + 0.143, y + 0.065, base, duplicate(lightStone));
  B(x - r - 0.103, y - 0.104, base - 0.193, x + r + 0.103, y + 0.038, base - 0.112, duplicate(heritageLimestone));
}

// A module fills one bay of a masonry elevation, including its solid piers.
// Paired sashes remain separated by masonry, not a drawn centre bar.
export function heritageBay(x, y, width, bottom, head, sill, tip, clear, count, eyebrow = false, louver = false) {
  let r = width * 0.5,
    post = 0.193,
    half = (clear * count + post * (count - 1)) * 0.5;
  B(x - r, y, bottom, x + r, y + 1.439, sill, duplicate(heritageBrick));
  B(x - r, y, tip, x + r, y + 1.439, head, duplicate(heritageBrick));
  for (let side of [-1, 1]) {
    B(x + side * half, y, sill, x + side * r, y + 1.438, tip, duplicate(heritageBrick));
  }
  for (let k = 0; k < count; k++) {
    let p = x - half + (post + clear) * k;
    if (k > 0) {
      B(p - post, y, sill, p, y + 1.43, tip, duplicate(heritageLimestone));
    }
    heritageSash(p + 0.5 * clear, y, clear, sill, tip, louver);
  }
  if (eyebrow) {
    let spring = tip - 0.826 * half;
    let hood = new Arch(x, y - 0.045, spring, half + 0.169, half * 0.872 + 0.191);
    hood.surround(0.139, 0.142, duplicate(lightStone));
    for (let side of [-1, 1]) {
      let p = x + side * (half + 0.234);
      B(p - 0.077, y - 0.172, sill, p + 0.077, y + 0.01, spring, duplicate(heritageLimestone));
      B(p - 0.127, y - 0.221, spring - 0.038, p + 0.127, y + 0.037, spring + 0.104, duplicate(lightStone));
    }
    B(x - half - 0.347, y - 0.247, sill - 0.147, x + half + 0.347, y + 0.014, sill - 0.046, duplicate(lightStone));
  }
}

export function dial(x, y, z, r, open = false) {
  for (let i = 0; i < 20; i++) {
    let a = (PI * i) / 10,
      b = a + PI / 10;
    let q = (t, k, depth) => {
      return new V(x + r * k * Math.cos(t), y - depth, z + r * k * Math.sin(t));
    };
    quad(
      q(a, 0.807, 0.153),
      q(b, 0.807, 0.153),
      q(b, 1, 0.153),
      q(a, 1, 0.153),
      duplicate(i % 4 ? heritageLimestone : lightStone),
    );
    quad(q(a, 0.807, 0.153), q(b, 0.807, 0.153), q(b, 0.807, 0.009), q(a, 0.807, 0.009), new M(0x534a41));
    quad(q(a, 1, 0.153), q(b, 1, 0.153), q(b, 1, -0.023), q(a, 1, -0.023), duplicate(heritageBrick));
    if (!open && i % 5 == 1) {
      let p = q(a, 0.384, 0.13),
        o = new V(x, y - 0.13, z);
      upright(o.clone(), p.clone(), r * 0.241, 0.099, duplicate(heritageLimestone));
    }
  }
  rod(new V(x, y - 0.003, z), new V(x, y - 0.038, z), r * 0.826, open ? new M(0x292c30, 0.41) : new M(0x615447), 20);
  if (open) {
    rod(new V(x, y - 0.036, z), new V(x, y - 0.057, z), r * 0.534, new M(0x56616e, 0.597), 20);
    for (let i = 0; i < 20; i++) {
      let a = PI * i * 0.1,
        b = PI * (i + 1) * 0.1;
      let u = new V(Math.cos(a), 0, Math.sin(a)),
        v = new V(Math.cos(b), 0, Math.sin(b)),
        p = new V(x, y - 0.093, z);
      rod(p.add(u.scale(r * 0.56)), p.add(v.scale(r * 0.56)), 0.027, duplicate(heritageIronwork), 5);
      rod(p.add(u.scale(r * 0.769)), p.add(v.scale(r * 0.769)), 0.034, duplicate(heritageIronwork), 5);
      if (i % 2 == 0) {
        rod(p.add(u.scale(r * 0.561)), p.add(u.scale(r * 0.799)), 0.022, duplicate(heritageIronwork), 5);
      }
    }
  }
}

// Hip roofs use square courses and raised metal corner seams, including the
// vented lantern under the tall central spire.
export function hip(x, y, z, a, b, h, seam = true) {
  for (let side of [-1, 1]) {
    for (let u of [X.clone(), Y.clone()]) {
      let t = Z.cross(u),
        p = new V(x, y, z),
        q = p.add(Z.scale(h));
      let e = p.add(u.scale(a * side)),
        f = q.add(u.scale(b * side));
      quad(e.sub(t.scale(a)), e.add(t.scale(a)), f.add(t.scale(b)), f.sub(t.scale(b)), duplicate(heritageSlate));
      rod(e.add(t.scale(a)), f.add(t.scale(b)), 0.041, duplicate(tin), 5);
      if (seam) {
        for (let i = -2; i <= 2; i++) {
          let v = i * 0.324;
          rod(e.add(t.scale(a * v)), f.add(t.scale(b * v)), 0.022, duplicate(tin), 4);
        }
      }
    }
  }
}

export function pinnacle(x, y, edge, length) {
  B(x - 0.181, y - 0.179, edge - 0.198, x + 0.181, y + 0.179, edge + length * 0.423, duplicate(lightStone));
  B(
    x - 0.235,
    y - 0.227,
    edge + length * 0.36,
    x + 0.23,
    y + 0.22,
    edge + length * 0.429,
    duplicate(heritageLimestone),
  );
  hip(x, y, edge + length * 0.425, 0.265, 0.034, length * 0.575, false);
  pole(x, y, edge + length - 0.067, edge + length + 0.19, 0.024, duplicate(tin), 6);
}

export function gable(m, y, z, r, h, back) {
  let a = new V(m - r, y, z),
    b = new V(m + r, y, z),
    c = new V(m, y, z + h);
  quad(a.clone(), b.clone(), c.clone(), c.clone(), duplicate(heritageBrick));
  for (let p of [a.clone(), b.clone()]) {
    quad(p.clone(), c.clone(), c.add(Y.scale(back)), p.add(Y.scale(back)), duplicate(heritageSlate));
    upright(p.sub(Y.scale(0.068)), c.sub(Y.scale(0.068)), 0.157, 0.249, duplicate(lightStone));
    upright(
      p.sub(Y.scale(0.022)).add(Z.scale(0.12)),
      c.sub(Y.scale(0.022)).add(Z.scale(0.12)),
      0.074,
      0.27,
      duplicate(tin),
    );
    B(p.x - 0.193, y - 0.249, z - 0.17, p.x + 0.194, y + 0.246, z + 0.142, duplicate(heritageLimestone));
  }
  rod(c.clone(), c.add(Y.scale(back)), 0.085, duplicate(tin), 6);
}

export function heritageDrain(x, y, z) {
  let zinc = new M(0x757776, 0.39);
  pole(x, y, 0.348, z - 0.309, 0.058, duplicate(zinc), 9);
  rod(new V(x, y, 0.354), new V(x, y - 0.211, 0.17), 0.059, duplicate(zinc), 9);
  rod(new V(x, y, z - 0.323), new V(x, y - 0.249, z), 0.063, duplicate(zinc), 9);
  for (let h = 0.836; h < z - 0.428; h += 2.3) {
    B(x - 0.069, y - 0.081, h, x + 0.069, y + 0.282, h + 0.046, duplicate(zinc));
    pole(x, y, h - 0.085, h + 0.06, 0.069, duplicate(zinc), 9);
  }
}

export function pier(x, y, w, z) {
  B(x - w, y - 0.089, 0.021, x + w, y + 0.49, z, duplicate(heritageLimestone));
  for (let i = 0; i < 4; i++) {
    let r = w + 0.216 - i * 0.044,
      a = (z - 0.111) * i * 0.25,
      b = (z - 0.111) * (i + 1) * 0.25;
    let d = 0.384 - i * 0.059;
    B(x - r, y - d, a, x + r, y + 0.288, b, duplicate(heritageBrick));
    B(x - r - 0.043, y - d - 0.057, b - 0.053, x + r + 0.043, y + 0.309, b + 0.078, duplicate(lightStone));
    for (let j = 1; j < 5; j++) {
      let h = a + (b - a) * j * 0.2;
      B(
        x - r - 0.012,
        y - d - 0.022,
        h,
        x + r + 0.012,
        y - d + 0.044,
        h + 0.131,
        duplicate(j % 2 ? heritageLimestone : lightStone),
      );
    }
  }
  B(x - w - 0.227, y - 0.478, 0.029, x + w + 0.227, y + 0.381, 0.784, duplicate(heritageLimestone));
}

export function heritageVestibule() {
  let y = -224.145;
  let oak = new M(0x392e28, 0.0218),
    rim = new M(0x604b3a, 0.0218),
    bronze = new M(0xa68654, 0.5);
  for (let s of [-1, 1]) {
    B(cx + 1.203 * s, y - 0.867, 0.104, cx + 2.13 * s, y + 0.148, 5.176, duplicate(heritageLimestone));
    B(cx + 1.192 * s, y - 0.923, 0.594, cx + 1.309 * s, y + 1.467, 3.437, duplicate(rim));
  }
  B(cx - 1.312, y - 0.981, 0.546, cx + 1.312, y + 1.459, 0.596, duplicate(heritageLimestone));
  B(cx - 1.291, y + 0.981, 0.596, cx + 1.296, y + 1.431, 4.262, new M(0xaa885e, -1.42));
  B(cx - 1.291, y - 0.218, 4.261, cx + 1.291, y + 0.986, 4.36, duplicate(heritageLimestone));
  B(cx - 0.876, y - 0.032, 4.195, cx + 0.878, y + 0.444, 4.267, new M(0xffe8bd, 1.79));
  for (let t of [-1, 1]) {
    let u = cx + t * 0.601;
    B(u - 0.607, y + 0.891, 0.592, u + 0.582, y + 1.037, 3.306, duplicate(oak));
    B(u - 0.501, y + 0.872, 1.18, u + 0.487, y + 0.941, 2.981, new M(0xb69464, -1.327));
    B(u - 0.024, y + 0.847, 1.183, u + 0.026, y + 0.889, 2.986, duplicate(rim));
    B(u - 0.498, y + 0.856, 2.675, u + 0.492, y + 0.889, 2.724, duplicate(rim));
  }
  gable(cx, y - 0.927, 5.16, 2.175, 1.874, 1.052);
  for (let side of [-1, 1]) {
    B(cx + side * 1.215, y - 1.121, 0.154, cx + side * 2.067, y - 0.595, 3.52, duplicate(lightStone));
    for (let i = 0; i < 3; i++) {
      let x = cx + side * (1.293 + i * 0.177),
        d = y - 1.183 + i * 0.061;
      pole(x, d, 0.603, 3.513, 0.112, duplicate(lightStone), 10);
      for (let h of [0.708, 0.841, 3.368, 3.526]) {
        pole(x, d, h, h + 0.092, 0.156, duplicate(h < 1 ? heritageLimestone : lightStone), 10);
      }
    }
  }
  let head = new Arch(cx, y - 0.959, 3.499, 1.202, 1.668);
  for (let s of [-1, 1]) {
    for (let i = 0; i < 8; i++) {
      let a = head.pt(s, i / 8),
        b = head.pt(s, (i + 1) / 8);
      let cap = new V(0, 0, 5.172);
      quad(a.clone(), b.clone(), new V(b.x, b.y, cap.z), new V(a.x, a.y, cap.z), duplicate(heritageBrick));
      quad(a.clone(), a.add(Y.scale(0.914)), b.add(Y.scale(0.914)), b.clone(), duplicate(heritageLimestone));
    }
  }
  B(cx - 1.223, y - 0.052, 4.311, cx + 1.223, y + 0.012, 5.175, duplicate(oak));
  head.fill(glazing(shopPane));
  let inner = head;
  inner.y -= 0.07;
  inner.r -= 0.092;
  inner.rise -= 0.12;
  inner.surround(0.105, 0.089, duplicate(rim));
  for (let k = 0; k < 3; k++) {
    let ring = head;
    ring.r += 0.191 * k;
    ring.rise += 0.186 * k;
    ring.surround(0.189, 0.25 + 0.054 * k, duplicate(k == 0 ? heritageLimestone : lightStone), 9);
  }
  for (let s of [-1, 1]) {
    let small = new Arch(cx + s * 0.532, y - 1.108, 3.509, 0.48, 0.581);
    small.surround(0.062, 0.059, duplicate(lightStone), 6);
  }
  let centre = new Arch(cx, y - 1.097, 4.085, 0.562, 0.694);
  centre.surround(0.052, 0.083, duplicate(lightStone), 6);
  B(cx - 1.289, y - 1.224, 3.397, cx + 1.289, y - 0.876, 3.521, duplicate(rim));
  B(cx - 0.013, y - 1.022, 0.596, cx + 0.013, y - 0.831, 3.42, duplicate(oak));
  for (let s of [-1, 1]) {
    let x = cx + s * 0.594;
    B(x - 0.586, y - 0.978, 0.592, x + 0.586, y - 0.887, 1.523, duplicate(oak));
    B(x - 0.586, y - 0.978, 2.956, x + 0.586, y - 0.887, 3.412, duplicate(oak));
    for (let i of [-1, 1]) {
      B(x + i * 0.256, y - 0.978, 1.521, x + i * 0.586, y - 0.887, 2.961, duplicate(oak));
    }
    for (let dx of [-0.509, 0.509]) {
      B(x + dx - 0.068, y - 1.026, 0.597, x + dx + 0.068, y - 0.971, 3.405, duplicate(rim));
    }
    for (let h of [0.64, 1.409, 2.965, 3.265]) {
      B(x - 0.471, y - 1.029, h, x + 0.471, y - 0.966, h + 0.117, duplicate(rim));
    }
    for (let t of [-0.22, 0.22]) {
      B(x + t - 0.174, y - 0.993, 0.818, x + t + 0.174, y - 0.979, 1.369, new M(0x4b372d, 0.0218));
      B(x + t - 0.184, y - 1.008, 0.816, x + t + 0.184, y - 0.984, 0.852, duplicate(rim));
    }
    for (let dx of [-0.293, 0.293]) {
      B(x + dx - 0.042, y - 1.057, 1.53, x + dx + 0.042, y - 0.973, 2.96, duplicate(rim));
    }
    for (let sign of [-1, 1]) {
      B(x + sign * 0.251, y - 1.043, 1.518, x + sign * 0.266, y - 0.953, 2.962, duplicate(heritageIronwork));
    }
    face(new V(x - 0.259, y - 1.021, 1.518), X.scale(0.518), Z.scale(1.446), glazing(shopPane));
    for (let h of [1.516, 2.944]) {
      B(x - 0.26, y - 1.048, h, x + 0.259, y - 0.967, h + 0.025, duplicate(oak));
    }
    for (let t of [-0.219, 0.219]) {
      for (let k of [-1, 1]) {
        let u = x + t + k * 0.174;
        B(u - 0.019, y - 1.01, 0.819, u + 0.012, y - 0.984, 1.368, duplicate(rim));
      }
    }
    B(x - 0.492, y - 1.051, 0.593, x + 0.492, y - 1.024, 0.719, duplicate(bronze));
    for (let h of [0.902, 2.907]) {
      B(x + s * 0.581, y - 1.05, h, x + s * 0.121, y - 1.031, h + 0.061, duplicate(heritageIronwork));
      for (let i = 0; i < 3; i++) {
        let a = x + s * (0.186 + 0.132 * i);
        rod(new V(a, y - 1.064, h + 0.029), new V(a, y - 1.047, h + 0.029), 0.017, duplicate(brasswork), 6);
      }
    }
    let a = x - 0.422 * s;
    pole(a, y - 1.139, 1.412, 1.974, 0.021, duplicate(brasswork), 8);
    for (let z of [1.429, 1.965]) {
      rod(new V(a, y - 1.144, z), new V(a, y - 1.017, z), 0.029, duplicate(brasswork));
    }
    let q = cx + 2.343 * s;
    B(q - 0.124, y - 0.316, 2.781, q + 0.124, y + 0.016, 3.189, duplicate(heritageIronwork));
    B(q - 0.095, y - 0.354, 2.829, q + 0.095, y - 0.302, 3.122, new M(0xffdda3, 1.514));
  }
  for (let k = 0; k < 3; k++) {
    let edge = -226.799 + k * 0.377,
      h = 0.286 + k * 0.151;
    B(143.403, edge, 0.078, 147.569, -224.96, h, duplicate(heritageLimestone));
    B(143.361, edge - 0.028, h - 0.043, 147.598, edge + 0.079, h + 0.008, duplicate(lightStone));
  }
  for (let x of [143.54, 147.425]) {
    B(x - 0.147, -226.778, 0.131, x + 0.148, -225.49, 0.32, duplicate(heritageLimestone));
    B(x - 0.147, -226.38, 0.311, x + 0.148, -225.481, 0.48, duplicate(lightStone));
    B(x - 0.147, -226.013, 0.473, x + 0.148, -225.29, 0.642, duplicate(heritageLimestone));
  }
  block(143.23, -225.431, 147.741, -224.118);
}

export function belfry() {
  let y = -224.143,
    x = cx,
    z = 26.291;
  B(x - 2.939, y + 1.456, 0.045, x + 2.94, y + 5.936, z, duplicate(heritageBrick));
  for (let s of [-1, 1]) {
    B(x + s * 1.312, y, 0.041, x + s * 2.967, y + 1.461, 5.667, duplicate(heritageBrick));
  }
  B(x - 1.32, y, 4.36, x + 1.32, y + 1.462, 5.667, duplicate(heritageBrick));
  heritageBay(x, y, 5.938, 5.598, 10.89, 6.102, 9.728, 1.936, 1, true);
  heritageBay(x, y, 5.938, 10.89, 15.699, 11.306, 14.221, 0.773, 3, false);
  heritageBay(x, y, 5.938, 15.699, 24.388, 16.871, 23.601, 1.336, 2, false, true);
  B(x - 2.969, y, 24.388, x + 2.969, y + 1.492, z, duplicate(heritageBrick));
  for (let s of [-1, 1]) {
    let t = x + s * 0.765;
    let hood = new Arch(t, y - 0.112, 22.335, 0.702, 1.46);
    hood.surround(0.176, 0.121, duplicate(lightStone));
    B(t - 0.769, y - 0.253, 21.998, t + 0.769, y + 0.017, 22.224, duplicate(lightStone));
    B(x + s * 1.811 - 0.201, y - 0.113, 15.753, x + s * 1.811 + 0.201, y + 0.263, 22.256, duplicate(heritageLimestone));
    B(x + s * 2.747 - 0.29, y - 0.293, 0.069, x + s * 2.747 + 0.29, y + 0.495, 15.17, duplicate(heritageBrick));
    for (let h of [0.281, 5.336, 10.548, 14.688]) {
      let t = x + s * 2.756;
      B(t - 0.369, y - 0.43, h, t + 0.369, y + 0.469, h + 0.227, duplicate(lightStone));
    }
  }
  for (let i = -1; i <= 1; i++) {
    dial(x + i * 1.58, y, 24.097, 0.236, false);
  }
  for (let h of [10.53, 15.581, 16.385, 26.128]) {
    B(x - 3.037, y - 0.23, h, x + 3.037, y + 6.122, h + 0.172, duplicate(lightStone));
  }
  for (let i = -5; i <= 5; i++) {
    let q = x + i * 0.506;
    for (let h of [10.33, 15.339, 16.132, 25.898]) {
      B(q - 0.133, y - 0.184, h, q + 0.133, y + 0.152, h + 0.291, duplicate(heritageLimestone));
    }
    let arc = new Arch(q, y - 0.218, 25.695, 0.174, 0.178);
    arc.surround(0.071, 0.038, duplicate(lightStone), 4);
    B(q - 0.072, y - 0.211, 24.942, q + 0.072, y + 0.081, 25.717, duplicate(heritageLimestone));
  }
  let h = -221.167;
  B(x - 3.191, h - 3.176, z - 0.155, x + 3.191, h + 3.176, z + 0.275, duplicate(heritageSlate));
  B(x - 3.298, h - 3.265, z + 0.179, x + 3.298, h + 3.265, z + 0.301, duplicate(tin));
  hip(x, h, z + 0.262, 2.977, 1.468, 2.424);
  B(x - 1.499, h - 1.499, 28.87, x + 1.499, h + 1.499, 30.977, new M(0x638980, 0.4));
  for (let i = 0; i < 4; i++) {
    let u = new V(Math.cos(PI * i * 0.5), Math.sin(PI * i * 0.5), 0);
    place(new V(x, h, 0), u.clone(), () => {
      for (let j = -1; j <= 1; j++) {
        let x = j * 0.839;
        B(x - 0.276, -1.517, 29.16, x + 0.276, -1.489, 30.091, new M(0x22282c));
        let opening = new Arch(x, -1.518, 30.091, 0.273, 0.38);
        opening.fill(new M(0x21262a));
        opening.surround(0.073, 0.064, new M(0x79a198, 0.29));
        for (let s of [-1, 1]) {
          B(x + s * 0.307 - 0.042, -1.579, 29.136, x + s * 0.307 + 0.042, -1.471, 30.114, new M(0x79a198));
        }
      }
      for (let z of [28.816, 30.581, 30.863]) {
        B(-1.616, -1.631, z, 1.618, -1.397, z + 0.145, new M(0x4a6762));
      }
    });
  }
  hip(x, h, 30.935, 1.628, 0.064, 6.464);
  pole(x, h, 37.301, 37.706, 0.081, duplicate(tin), 7);
  for (let s of [-1, 1]) {
    for (let t of [-1, 1]) {
      pinnacle(x + s * 2.767, h + 2.779 * t, 26.463, 2.336);
    }
  }
  gable(x, -224.113, 26.529, 0.754, 0.994, 0.979);
  let hatch = new Arch(x, -224.209, 26.626, 0.27, 0.461);
  hatch.fill(new M(0x332f2c));
  hatch.surround(0.092, 0.067, duplicate(tin), 5);
  heritageVestibule();
}

export function southWall() {
  group('One Spadina / Knox College 1875, southern front and lantern');
  B(117.908, -220.508, 0.092, 173.05, -202.818, 13.856, duplicate(heritageBrick));
  B(137.762, -220.513, 13.741, 153.206, -206.03, 15.616, duplicate(heritageBrick));
  block(116.367, -222.13, 174.583, -202.809);
  block(142.511, -224.39, 148.478, -221.97);
  for (let z of [0.613, 4.855, 9.296, 13.726]) {
    B(116.328, -222.163, z - 0.119, 174.634, -221.681, z, duplicate(lightStone));
  }
  for (let side of [-1, 1]) {
    let edge = new V(120.621, -212.463 + side * 9.807, 13.851);
    let rise = Y.scale(-side * 9.807).add(Z.scale(5.254));
    quad(
      edge.clone(),
      edge.add(X.scale(49.728)),
      edge.add(X.scale(49.728)).add(rise),
      edge.add(rise),
      duplicate(heritageSlate),
    );
    for (let j = 1; j < 34; j++) {
      let p = edge.add(rise.scale(j / 34)).add(Z.scale(0.016));
      face(p.clone(), X.scale(49.728), rise.scale(0.0034), j % 3 ? new M(0x36373a, 0.22) : new M(0x48484a, 0.29));
    }
    rod(edge.clone(), edge.add(X.scale(49.728)), 0.102, duplicate(tin), 8);
  }
  rod(new V(120.617, -212.463, 19.114), new V(170.351, -212.463, 19.114), 0.126, duplicate(tin), 8);
  for (let side of [-1, 1]) {
    let x = cx + side * 24.869;
    let y = -222.349;
    for (let k = -1; k <= 1; k++) {
      let m = x + k * 2.718;
      heritageBay(m, y, 2.727, 0, 4.821, 1.104, 4.113, 1.103, 1);
      heritageBay(m, y, 2.727, 4.821, 9.257, 5.554, 8.378, 1.132, 1);
      heritageBay(m, y, 2.727, 9.257, 13.907, 9.918, 12.812, 1.147, 1);
    }
    B(x - 4.104, y, 13.907, x + 4.104, y + 1.92, 14.352, duplicate(heritageBrick));
    gable(x, y, 14.352, 4.102, 5.923, 6.21);
    for (let dx of [-0.59, 0.59]) {
      heritageSash(x + dx, y - 0.368, 0.846, 14.655, 17.35);
    }
    for (let i = 0; i < 5; i++) {
      let q = cx + side * (4.784 + 3.514 * i);
      heritageBay(q, -222.015, 3.519, 0, 4.854, 0.981, 4.053, 1.073, 2, true);
      heritageBay(q, -222.015, 3.519, 4.854, 9.288, 5.392, 8.217, 1.019, 2, false);
      heritageBay(q, -222.015, 3.519, 9.288, 13.856, 9.941, 12.926, 0.936, 2, i == 0);
      if (i == 0 || i == 2) {
        let z = i == 0 ? 16.176 : 14.683;
        B(q - 1.779, -222.014, 13.839, q + 1.779, -220.369, z, duplicate(heritageBrick));
        gable(q, -222.226, z, 1.801, 2.527, 4.192);
        for (let dx of [-0.486, 0.486]) {
          heritageSash(q + dx, -222.644, 0.732, z - 0.913, z + 0.969);
        }
        dial(q, -222.232, z + 1.319, 0.212);
        pinnacle(q + side * 1.765, -222.417, z, 1.821);
      }
    }
    for (let off of [6.536, 13.577, 20.565, 28.851]) {
      let x = cx + side * off;
      pier(x, -222.337, 0.139, off < 8 ? 16.262 : 13.853);
      if (off > 20) {
        heritageDrain(x - side * 0.578, -222.563, 13.823);
      }
    }
    let a = cx + side * 7.586;
    B(a - 0.327, -216.513, 15.689, a + 0.327, -215.611, 18.86, duplicate(heritageBrick));
    B(a - 0.423, -216.617, 18.52, a + 0.419, -215.517, 18.93, duplicate(lightStone));
  }
  belfry();
  B(143.822, -250.47, 0.096, 147.156, -226.69, 0.154, new M(0x9f998b, 0.0214));
  for (let i = 0; i < 15; i++) {
    B(143.827, -249.48 + i * 1.517, 0.153, 147.148, -249.466 + i * 1.517, 0.156, new M(0x837a6e));
  }
  B(149.59, -232.703, 0.117, 152.719, -232.432, 0.963, new M(0x393c3a));
  B(149.578, -232.722, 0.947, 152.742, -232.393, 1.006, duplicate(tin));
  label('1 SPADINA CRESCENT', new V(151.146, -232.719, 0.589), X.clone(), 2.668, 0.168, 0.026, new M(0xd7d5cb));
  block(149.562, -232.71, 152.75, -232.39);
  let d = new Dice(64917412);
  for (let s of [-1, 1]) {
    for (let k = 0; k < 709; k++) {
      let t = d.sample(2.67, 22.661),
        a = d.sample(-2.41, 2.41);
      let y = -230.319 + 2.081 * Math.sin(t * 0.418) + a;
      if (s > 0 && t < 7.72 && y < -231.641) {
        continue;
      }
      heritageTuft(new V(cx + t * s, y, 0.105), d, d.sample(0.162, 0.542), d.sample() < 0.576);
    }
  }
}
