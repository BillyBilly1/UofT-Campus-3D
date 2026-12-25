import { clamp, V } from '../../../engine/geometry/math.js';
import { blendColour } from './portrait.js';
import { walkers, firstWalker, jointsPerPerson } from '../../../simulation/chinatown/traffic.js';
import { scene, M } from '../../../engine/geometry/context.js';
import { Vertex } from '../../../engine/geometry/buffer.js';
import { X, Y, Z } from '../../../simulation/chinatown/coordinates.js';
import { looseHair, lids, forelock, hairline } from '../../../world/chinatown/buildings/portrait-detail.js';
import { PI, quad, rod } from '../../../world/chinatown/core/geometry.js';

// Sleeve end and the centre of the neckline in the measured bind poses.
// A raised wrist on a bare arm must use the face material, not a shiny cuff.
export const sleeve = [1.205, 1.275, 0.863, 0.855, 0.854, 1.016, 0.875, 1.28, 0.865, 1.287, 0.857, 0.852, 1.269, 1.274];

export const throat = [
  1.413, 1.346, 1.423, 1.377, 1.428, 1.424, 1.383, 1.401, 1.437, 1.379, 1.441, 1.365, 1.432, 1.379,
];

export function tone(rgb, k) {
  let c = 0;
  for (let b of [0, 8, 16]) {
    c |= clamp(Math.trunc(((rgb >> b) & 255) * k + 0.5), 0, 255) << b;
  }
  return c;
}

export function value(rgb) {
  return ((rgb >> 16) & 255) * 0.28 + ((rgb >> 8) & 255) * 0.58 + (rgb & 255) * 0.14;
}

export function dye(c, finish, id, w, p, s) {
  if (s.surface == 1) {
    if (s.uv[1] < 8500 && s.uv[0] > 13000 && s.uv[0] < 21400 && p.z > 1.6 && p.z < 1.65) {
      let shadow = clamp((p.z - 1.624) * 75, 0, 1);
      c = blendColour(0xf0e3d2, 0x9e8977, 0.26 + 0.42 * shadow) >>> 0;
    } else {
      if (Math.abs(p.x) > 0.074 && p.z > 1.54 && p.z < 1.62) {
        let line = [1566, 1570, 1567, 1568, 1568, 1570, 1564, 1566, 1562, 1566, 1570, 1570, 1568, 1568];
        let y = Math.abs(p.y) * 1000,
          z = p.z * 1000;
        let bell = (t) => {
          return Math.exp(-t * t);
        };
        let cheek = bell((y - 47) / 24) * bell((z - 1599) / 17);
        let lip = bell(y / 23) * bell((z - line[id]) / 6.7);
        let flushed = tone(0xf0957c, value(c | 0) / 160);
        c = blendColour(c | 0, flushed, 0.15 * cheek + 0.12 * lip) >>> 0;
      }
    }
    return;
  }
  if (s.surface == 2) {
    let base = id == 9 ? 0x967655 : id == 13 ? 0x745036 : id == 6 ? 0x483021 : id == 8 ? 0x1d130f : 0x251c17;
    c = blendColour(c | 0, base, id == 5 ? 0.57 : 0.27) >>> 0;
    return;
  }
  let part = s.primary % 5;
  let arm = s.primary == 4 || s.primary == 5 || s.primary == 9 || s.primary == 10;
  let leg = !arm && s.primary != 0 && s.primary < 11;
  let skin = (arm && p.z < sleeve[id] - 0.008) || (id == 0 && leg && p.z > 0.093 && p.z < 0.39);
  if (skin) {
    finish = 0.12;
    return;
  }
  if (leg && (part == 3 || p.z < 0.083)) {
    if (id == 8 && p.z < 0.091 && value(c | 0) > 91) {
      c = blendColour(c | 0, 0xbcb9ad, 0.71) >>> 0;
    }
    finish = -0.27;
    return;
  }
  if (id == 8 && p.z > 0.873 && p.z < 1.551) {
    let light = clamp(((((c >>> 8) & 255) >>> 0) - 58) / 46, 0, 1);
    c = blendColour(c | 0, 0x782726, light * 0.956) >>> 0;
  }
  if (w < 14 || w == 20) {
    return;
  }
  let outfit = walkers[w];
  let coatL = [188, 123, 151, 41, 45, 157, 86, 41, 65, 68, 59, 175, 46, 127];
  let legL = [115, 61, 31, 53, 55, 43, 26, 95, 41, 57, 83, 82, 80, 134];
  let jacket = (arm && sleeve[id] < 1.2) || (s.primary == 0 && p.z > 0.908 && p.z < 1.49);
  if (jacket) {
    let k = clamp(value(c | 0) / coatL[id], 0.41, 1.33);
    let f = arm ? 1 : clamp((p.z - 0.908) * 37, 0, 1) * clamp((1.49 - p.z) * 29, 0, 1);
    if (id == 5 && !arm && p.z > 1.383) {
      f *= clamp((1.44 - p.z) / 0.057, 0, 1);
    }
    if (id == 5 && arm) {
      return;
    }
    c = blendColour(c | 0, tone(outfit.coat, k), 0.623 * f) >>> 0;
  } else {
    if (id != 0 && (leg || (!s.primary && p.z < 0.908)) && p.z > 0.094) {
      let k = clamp(value(c | 0) / legL[id], 0.39, 1.47);
      let f = clamp((p.z - 0.094) * 23, 0, 1) * clamp((0.908 - p.z) * 19, 0, 1);
      c = blendColour(c | 0, tone(outfit.pants, k), 0.672 * f) >>> 0;
    }
  }
}

// A small set of ray sections traces the actual mesh, including folds.
// Reconstruct the two strongest interpolated bone weights at each hit
// so the same surface follows moving legs, rolled cuffs and the neck.
export class Facet {
  constructor(a = new V(), e = new V(), f = new V(), point = Array.from({ length: 3 }, () => null)) {
    this.a = a;
    this.e = e;
    this.f = f;
    this.point = point;
  }
}

export class Sew {
  constructor(p = new V(), n = new V(), rgb = 0, part = 0) {
    this.p = p;
    this.n = n;
    this.rgb = rgb;
    this.part = part;
  }
  shift(v) {
    return new Sew(this.p.add(v), this.n.clone(), this.rgb, this.part);
  }
}

export function dp(a, b) {
  return a.x * b.x + a.y * b.y + a.z * b.z;
}

export function trace(area, o, r, far) {
  let depth = 0.001;
  let src = null;
  let u = 0,
    v = 0;
  for (let f of area) {
    let h = r.cross(f.f.clone());
    let det = dp(f.e.clone(), h.clone());
    if (Math.abs(det) < 1e-11) {
      continue;
    }
    let q = o.sub(f.a.clone());
    let b = dp(q.clone(), h.clone()) / det;
    if (b < 0 || b > 1) {
      continue;
    }
    let k = q.cross(f.e.clone());
    let c = dp(r.clone(), k.clone()) / det;
    if (c < 0 || b + c > 1) {
      continue;
    }
    let d = dp(f.f.clone(), k.clone()) / det;
    if (d < depth || d > far) {
      continue;
    }
    depth = d;
    src = f;
    u = b;
    v = c;
  }
  if (!src) {
    return new Sew(new V(), new V());
  }
  let A = src.point[0],
    B = src.point[1],
    C = src.point[2];
  let a = 1 - u - v;
  let base = (A.joint - (((A.joint - (firstWalker >>> 0)) >>> 0) % (jointsPerPerson >>> 0))) >>> 0;
  let weight = Array(12).fill(0);
  let add = (point, f) => {
    let other = (((point.rgb >>> 24) & 15) >>> 0) / 30;
    weight[(point.joint - base) >>> 0] += f * (1 - other);
    weight[point.rgb >>> 28] += f * other;
  };
  add(A, a);
  add(B, u);
  add(C, v);
  let first = 0,
    second = 1;
  if (weight[second] > weight[first]) {
    [first, second] = [second, first];
  }
  for (let i = 2; i < jointsPerPerson; i++) {
    if (weight[i] > weight[first]) {
      second = first;
      first = i;
    } else {
      if (weight[i] > weight[second]) {
        second = i;
      }
    }
  }
  let packed =
    ((((second >>> 0) << 28) >>> 0) |
      (((Math.round((30 * weight[second]) / (weight[first] + weight[second])) >>> 0) << 24) >>> 0)) >>>
    0;
  let n = A.n.scale(a).add(B.n.scale(u)).add(C.n.scale(v)).unit();
  if (dp(n.clone(), r.clone()) < 0) {
    n = n.scale(-1);
  }
  let rgb = blendColour(blendColour(A.rgb | 0, B.rgb | 0, u / Math.max(0.000001, a + u)), C.rgb | 0, v) >>> 0;
  return new Sew(o.add(r.scale(depth)), n.clone(), (rgb | packed) >>> 0, (base + (first >>> 0)) >>> 0);
}

// Each trim surface has its own material. Keep the packed skinning byte.
export function tailorStrip(a, b, c, d, tint, tag = -0.17) {
  if (!a.part || !b.part || !c.part || !d.part) {
    return;
  }
  if (
    Math.max(
      a.p.sub(b.p.clone()).len(),
      b.p.sub(c.p.clone()).len(),
      c.p.sub(d.p.clone()).len(),
      d.p.sub(a.p.clone()).len(),
    ) > 0.089
  ) {
    return;
  }
  let emit = (a, b, c) => {
    let n = b.p.sub(a.p.clone()).cross(c.p.sub(a.p.clone()));
    if (n.len() < 1e-8) {
      return;
    }
    n = n.unit();
    if (dp(n.clone(), a.n.add(b.n.clone()).add(c.n.clone())) < 0) {
      [b, c] = [c, b];
      n = n.scale(-1);
    }
    for (let x of [a, b, c]) {
      let N = n.scale(0.694).add(x.n.scale(0.306)).unit();
      scene.v.push(
        new Vertex(x.p.clone(), N.clone(), 0, 0, (((x.rgb & 0xff000000) >>> 0) | (tint >>> 0)) >>> 0, 0, tag, x.part),
      );
    }
  };
  emit(a, b, c);
  emit(a, c, d);
}

export function fit(p, d, id, walker, a, mesh) {
  let fore = X.scale(d),
    left = Y.scale(d);
  let torso = [],
    neck = [],
    hair = [],
    arms = Array(2).fill(0),
    feet = Array(2).fill(0),
    eyes = [],
    forehead = [];
  let xlo = [1, 1],
    xhi = [-1, -1],
    ylo = [1, 1],
    yhi = [-1, -1];
  for (let i = 0; i < a.elements.length; i += 3) {
    let A = mesh[a.elements[i]],
      B = mesh[a.elements[i + 1]],
      C = mesh[a.elements[i + 2]];
    let q = A.p
      .add(B.p.clone())
      .add(C.p.clone())
      .scale(1 / 3)
      .sub(p);
    let f = new Facet(A.p.clone(), B.p.sub(A.p.clone()), C.p.sub(A.p.clone()), [A, B, C]);
    let side = q.y * d > 0 ? 1 : 0;
    if (A.gloss == 0.12 && q.z > 1.592 && q.z < 1.76 && q.x * d > 0) {
      if (A.v < 0.13) {
        eyes.push(f);
      } else {
        forehead.push(f);
      }
      continue;
    }
    if (A.gloss == -0.22) {
      if (q.z > 1.49 && !looseHair(q.clone(), d, id)) {
        hair.push(f);
      }
      continue;
    }
    if (A.gloss != -0.16 && A.gloss != -0.27) {
      continue;
    }
    if (q.z < 0.17) {
      feet[side].push(f);
      if (q.z < 0.068) {
        xlo[side] = Math.min(xlo[side], q.x * d);
        xhi[side] = Math.max(xhi[side], q.x * d);
        ylo[side] = Math.min(ylo[side], q.y * d);
        yhi[side] = Math.max(yhi[side], q.y * d);
      }
    }
    if (q.z > 0.81 && q.z < 1.481 && q.x * d > 0 && Math.abs(q.y) < 0.062) {
      torso.push(f);
    }
    if (q.z > 1.28 && Math.abs(q.y) < 0.164) {
      neck.push(f);
    }
    if (Math.abs(q.z - sleeve[id]) < 0.101 && Math.abs(q.y) > 0.159) {
      let arm = (w) => {
        let k = ((w.joint - (firstWalker >>> 0)) >>> 0) % 12;
        return k == (side ? 9 : 4) >>> 0 || k == (side ? 10 : 5) >>> 0;
      };
      if (arm(A) && arm(B) && arm(C)) {
        arms[side].push(f);
      }
    }
  }
  for (let side of [0, 1]) {
    let s = side ? 1 : -1;
    let z = sleeve[id] + 0.019;
    let mid = p
      .add(Z.scale(z))
      .add(left.scale((z < 1 ? 0.255 : z > 1.2 ? 0.229 : 0.241) * s))
      .add(fore.scale(z < 1 ? 0.013 : 0));
    let a = new Sew(),
      b = new Sew();
    for (let i = 0; i <= 17; i++) {
      let t = (2 * PI * i) / 17;
      let r = fore.scale(Math.cos(t)).add(left.scale(Math.sin(t)));
      let l = trace(arms[side], mid.clone(), r.clone(), 0.098);
      let h = trace(arms[side], mid.add(Z.scale(0.026)), r.clone(), 0.098);
      l = l.shift(r.scale(0.0042));
      h = h.shift(r.scale(0.0031));
      if (i && l.part && h.part) {
        let cuff = blendColour(l.rgb | 0, h.rgb | 0, 0.57);
        tailorStrip(a, l, h, b, tone(cuff, 0.81));
        tailorStrip(
          a.shift(Z.scale(-0.004).sub(a.n.scale(0.006))),
          l.shift(Z.scale(-0.004).sub(r.scale(0.006))),
          l,
          a,
          tone(cuff, 0.46),
        );
        tailorStrip(
          b,
          h,
          h.shift(Z.scale(0.003).sub(r.scale(0.004))),
          b.shift(Z.scale(0.003).sub(b.n.scale(0.004))),
          tone(cuff, 1.09),
        );
      }
      a = l;
      b = h;
    }
    let x = 0.5 * (xlo[side] + xhi[side]),
      y = 0.5 * (ylo[side] + yhi[side]);
    if (xhi[side] - xlo[side] < 0.17) {
      continue;
    }
    let center = p.add(fore.scale(x)).add(left.scale(y));
    let trainer = id == 4 || id == 7 || id == 8 || id == 10 || id >= 12;
    let trim = trainer ? 0xb2afa2 : id == 8 ? 0x4b4141 : 0x534539;
    for (let i = 0; i <= 20; i++) {
      let t = (2 * PI * i) / 20;
      let r = fore
        .scale(2.36 * Math.cos(t))
        .add(left.scale(Math.sin(t)))
        .unit();
      let lift = 0.012 + 0.009 * Math.max(0, Math.cos(t));
      let l = trace(feet[side], center.add(Z.scale(lift)), r.clone(), 0.199);
      let h = trace(feet[side], center.add(Z.scale(lift + (trainer ? 0.014 : 0.009))), r.clone(), 0.199);
      l = l.shift(r.scale(0.0035));
      h = h.shift(r.scale(0.004));
      if (i) {
        tailorStrip(a, l, h, b, trim, -0.29);
        tailorStrip(
          a.shift(Z.scale(-0.005).sub(a.n.scale(0.004))),
          l.shift(Z.scale(-0.005).sub(r.scale(0.004))),
          l,
          a,
          0x211f1c,
          -0.29,
        );
        tailorStrip(
          b,
          h,
          h.shift(Z.scale(0.003).sub(r.scale(0.005))),
          b.shift(Z.scale(0.003).sub(b.n.scale(0.005))),
          tone(trim, 1.13),
          -0.27,
        );
      }
      a = l;
      b = h;
    }
    if (id == 0 || id == 1 || id == 6 || id == 9 || id == 11) {
      continue;
    }
    for (let j = 0; j < 5; j++) {
      let prev = new Sew();
      for (let i = 0; i < 4; i++) {
        let u = i / 3;
        let across = (u * 2 - 1) * (j % 2 ? 1 : -1);
        let base = center
          .add(fore.scale(0.017 + 0.01 * j + 0.007 * u))
          .add(left.scale(0.022 * across + s * (0.009 + 0.002 * j)));
        let w = trace(feet[side], base.add(Z.scale(0.031)), Z.clone(), 0.108);
        w = w.shift(Z.scale(0.002 + u * (1 - u) * 0.008));
        let width = fore.scale(0.0021);
        if (i) {
          tailorStrip(
            prev.shift(width.clone()),
            prev.shift(width.scale(-1)),
            w.shift(width.scale(-1)),
            w.shift(width.clone()),
            trainer ? 0xd2cbbc : 0x736452,
          );
        }
        prev = w;
      }
    }
  }
  let tailored = id == 2 || id == 3 || id == 5 || id == 6 || id == 8 || id == 10 || id == 11;
  {
    let a = new Sew(),
      b = new Sew();
    for (let i = 0; i <= 39; i++) {
      let t = (2 * PI * i) / 39;
      let r = fore.scale(Math.cos(t)).add(left.scale(Math.sin(t)));
      let height = 1.479 + (throat[id] - 1.479) * Math.pow(Math.max(0, Math.cos(t)), 2.5);
      let src = p.add(Z.scale(1.239)).add(fore.scale(0.009));
      let up = r.scale(0.438 + (1.473 - height) * 2.53).add(Z);
      let l = trace(neck, src.clone(), up.clone(), 0.299);
      let h = trace(neck, src.clone(), up.add(r.scale(tailored ? 0.092 : 0.068)), 0.299);
      l = l.shift(l.n.scale(0.0052));
      h = h.shift(h.n.scale(0.0035));
      if (i && (!tailored || (i > 2 && i < 38))) {
        let cloth = blendColour(blendColour(l.rgb | 0, h.rgb | 0, 0.5), blendColour(a.rgb | 0, b.rgb | 0, 0.5), 0.5);
        tailorStrip(a, l, h, b, tone(cloth, 0.83));
        tailorStrip(
          a.shift(Z.scale(0.002).sub(a.n.scale(0.007))),
          l.shift(Z.scale(0.002).sub(l.n.scale(0.007))),
          l,
          a,
          tone(cloth, 0.57),
        );
        tailorStrip(
          b,
          h,
          h.shift(Z.scale(-0.002).sub(h.n.scale(0.0044))),
          b.shift(Z.scale(-0.002).sub(b.n.scale(0.0044))),
          tone(cloth, 1.17),
        );
      }
      a = l;
      b = h;
    }
  }
  if (tailored) {
    let a = new Sew(),
      b = new Sew();
    let zip = id == 3 || id == 8 || id == 10;
    let width = zip ? 0.0068 : 0.013;
    let first = id == 5 ? 0.911 : 0.963;
    for (let i = 0; i <= 19; i++) {
      let t = i / 19;
      let base = p
        .add(Z.scale(first + t * (throat[id] - first)))
        .add(left.scale(0.002 * Math.sin(7.4 * t + 0.75 * id)));
      let l = trace(torso, base.sub(left.scale(width)), fore.clone(), 0.219);
      let h = trace(torso, base.add(left.scale(width)), fore.clone(), 0.219);
      l = l.shift(fore.scale(0.005));
      h = h.shift(fore.scale(0.003));
      if (i) {
        let body = blendColour(l.rgb | 0, h.rgb | 0, 0.559);
        tailorStrip(a, l, h, b, tone(body, zip ? 0.51 : 0.912));
        tailorStrip(
          b,
          h,
          h.shift(left.scale(0.0031).sub(fore.scale(0.0036))),
          b.shift(left.scale(0.0031).sub(fore.scale(0.0036))),
          tone(body, 0.52),
        );
        if (zip) {
          tailorStrip(
            a.shift(left.scale(0.004).add(fore.scale(0.0003))),
            l.shift(left.scale(0.004).add(fore.scale(0.0003))),
            l.shift(left.scale(0.008).add(fore.scale(0.0003))),
            a.shift(left.scale(0.008).add(fore.scale(0.0003))),
            0x736962,
            -0.27,
          );
        } else {
          if (i % 4 == 2) {
            let button = trace(torso, base.clone(), fore.clone(), 0.219);
            if (button.part) {
              let c = button.n.scale(0.007);
              for (let j = 0; j < 6; j++) {
                let t = (j * PI) / 3;
                let r = left.scale(0.005 * Math.cos(t)).add(Z.scale(0.005 * Math.sin(t)));
                let s = left.scale(0.005 * Math.cos(t + PI / 3)).add(Z.scale(0.005 * Math.sin(t + PI / 3)));
                tailorStrip(
                  button.shift(c.add(r)),
                  button.shift(c.add(s)),
                  button.shift(c.add(button.n.scale(0.0021))),
                  button.shift(c.add(r)),
                  0xb6a88e,
                  -0.27,
                );
              }
            }
          }
        }
      }
      a = l;
      b = h;
    }
  }
  let narrow = id == 1 || id == 3 || id == 6 || id == 9 || id == 11 || id == 13;
  for (let s of [-1, 1]) {
    let eye = narrow ? 0.03169 : 0.0339;
    let mid = p.add(left.scale(s * eye)).add(Z.scale(narrow ? 1.62456 : 1.62412));
    let sample = (q, lift) => {
      let a = trace(eyes, q.clone(), fore.clone(), 0.145);
      return a.shift(fore.scale(lift));
    };
    let centre = sample(mid.clone(), 0.00084);
    let prev = Array.from({ length: 3 }, () => new Sew());
    let iris = id == 4 || id == 11 ? 0x493024 : id == 9 ? 0x54574a : id == 5 || id == 13 ? 0x514836 : 0x50392a;
    for (let j = 0; j <= 18; j++) {
      let t = (2 * PI * j) / 18;
      let r = left.scale(Math.cos(t)).add(Z.scale(Math.sin(t)));
      if (narrow) {
        r = r.scale(0.926);
      }
      let ring = [
        sample(mid.add(r.scale(0.00225)), 0.00089),
        sample(mid.add(r.scale(0.00498)), 0.00066),
        sample(mid.add(r.scale(0.0058)), 0.00031),
      ];
      if (j) {
        tailorStrip(centre, prev[0], ring[0], centre, 0x171317, 0.31);
        tailorStrip(
          prev[0],
          prev[1],
          ring[1],
          ring[0],
          tone(iris, 1.07 - 0.226 * Math.sin(t) + 0.097 * Math.cos(7 * t)),
          0.31,
        );
        tailorStrip(prev[1], prev[2], ring[2], ring[1], 0x35241f, 0.31);
      }
      for (let k = 0; k < 3; k++) {
        prev[k] = ring[k];
      }
    }
    let glint = mid.sub(left.scale(0.00172)).add(Z.scale(0.00151));
    let shine = sample(glint.clone(), 0.00124);
    let last = new Sew();
    for (let j = 0; j <= 8; j++) {
      let angle = (j * PI) / 4;
      let rim = sample(
        glint.add(left.scale(0.00068 * Math.cos(angle))).add(Z.scale(0.00079 * Math.sin(angle))),
        0.00094,
      );
      if (j) {
        tailorStrip(shine, last, rim, shine, 0xccc9bd, 0.41);
      }
      last = rim;
    }
    let strand = id == 9 ? 0x846147 : id == 13 ? 0x65402b : 0x3c251b;
    lids(forehead, eyes, mid.clone(), fore.clone(), left.scale(s), strand);
    let a = new Sew(),
      b = new Sew();
    for (let j = 0; j <= 16; j++) {
      let t = j / 16;
      let h =
        0.00032 + (0.0044 + 0.00054 * Math.cos(j * 2.39 + id)) * Math.sqrt(1 - t) * (0.22 + 0.78 * Math.min(1, t * 6));
      let z = 1.6402 + (0.0051 + 0.0014 * Math.sin(id)) * Math.sin(PI * t * 0.93) - 0.004 * t * t + 0.00052 * s * t;
      let src = p.add(Z.scale(z)).add(left.scale(s * (0.0128 + t * eye * 1.31)));
      let q = trace(forehead, src.clone(), fore.clone(), 0.179),
        r = trace(forehead, src.add(Z.scale(h)), fore.clone(), 0.179);
      q = q.shift(fore.scale(0.00112));
      r = r.shift(fore.scale(0.00065));
      if (j) {
        let colour = blendColour(strand, q.rgb | 0, 0.203 + 0.23 * t + 0.16 * (1 - Math.min(1, t * 4)));
        tailorStrip(a, q, r, b, colour, -0.22);
        tailorStrip(
          a.shift(a.n.scale(-0.0015).sub(Z.scale(0.0005))),
          q.shift(q.n.scale(-0.0015).sub(Z.scale(0.0005))),
          q,
          a,
          tone(colour, 0.84),
          -0.22,
        );
      }
      a = q;
      b = r;
    }
  }
  let cap = walker == 1 || walker == 23;
  if (id == 11 && !cap) {
    forelock(p.clone(), fore.clone(), left.clone(), (firstWalker + walker * jointsPerPerson + 11) >>> 0);
  }
  if (!cap) {
    hairline(forehead, hair, p.clone(), fore.clone(), left.clone(), id);
  }
  if (hair.length > 0) {
    let center = p.add(Z.scale(1.63)).add(fore.scale(0.017));
    let n = cap ? 36 : 118;
    let diagonal = 2.39996323;
    for (let j = 0; j < n; j++) {
      let t = j * diagonal + 0.731 * id;
      let elev = cap ? -0.57 + (0.684 * j) / n : -0.62 + (2.131 * j) / n;
      let r = fore.scale(Math.cos(t)).add(left.scale(Math.sin(t))),
        w = left.scale(Math.cos(t)).sub(fore.scale(Math.sin(t)));
      let unit = r.scale(Math.cos(elev)).add(Z.scale(Math.sin(elev)));
      let x = trace(hair, center.clone(), unit.clone(), 0.189);
      if (!x.part) {
        continue;
      }
      let len = 0.024 + 0.009 * Math.sin(j * 9.63);
      let tilt = r
        .scale(Math.sin(elev))
        .sub(Z.scale(Math.cos(elev)))
        .scale(0.76)
        .sub(fore.scale(0.39))
        .add(w.scale(0.31))
        .unit();
      let axis = w.scale(0.0034 + 0.0011 * Math.cos(j * 4.1));
      let lift = unit.scale(0.0034 + 0.0017 * Math.cos(t * 3));
      let root = x.shift(tilt.scale(-len * 0.41).sub(unit.scale(0.0028)));
      let tip = x.shift(
        tilt
          .scale(len * 0.59)
          .add(lift.scale(0.23))
          .sub(axis.scale(0.47)),
      );
      let ridge = x.shift(lift.clone()),
        leftEdge = x.shift(axis.add(lift.scale(0.21))),
        rightEdge = x.shift(lift.scale(0.21).sub(axis));
      let strand = tone(x.rgb | 0, 0.96 + 0.121 * Math.sin(t * 6.2));
      tailorStrip(root, leftEdge, tip, ridge, tone(strand, 1.17), -0.22);
      tailorStrip(root, ridge, tip, rightEdge, tone(strand, 0.77), -0.22);
    }
  }
}

export function cap(o, d, rgb) {
  let at = (x, y, z) => {
    return o.add(new V(d * x, d * y, z));
  };
  let seam = blendColour(rgb, 0x857d6b, 0.29);
  for (let k = 0; k < 6; k++) {
    let a = ((k + 0.5) * PI) / 3;
    let r = new V(d * 0.1217 * Math.cos(a), d * 0.1068 * Math.sin(a), 0);
    let t = new V(-d * Math.sin(a), d * Math.cos(a), 0).scale(0.00135);
    let p = at(0.013, 0, 1.673).add(r);
    for (let [z, w] of [
      [1.692, 1],
      [1.726, 0.958],
      [1.751, 0.845],
      [1.771, 0.615],
      [1.783, 0.365],
      [1.788, 0.014],
    ]) {
      let q = at(0.013, 0, z).add(r.scale(w));
      quad(p.sub(t), p.add(t), q.add(t), q.sub(t), new M(seam, -0.17));
      p = q;
    }
  }
  let last = new V();
  for (let i = 0; i <= 24; i++) {
    let a = i / 12 - 1;
    let w = at(0.132 + 0.088 * Math.sqrt(1 - 0.92 * a * a), 0.091 * a, 1.664 - 0.014 * a * a);
    if (i) {
      quad(last.clone(), w.clone(), w.sub(Z.scale(0.0042)), last.sub(Z.scale(0.0042)), new M(seam, -0.17));
    }
    last = w;
  }
}

export function pack(o, d, nylon) {
  let at = (x, y, z) => {
    return o.add(new V(d * x, d * y, z));
  };
  for (let s of [-1, 1]) {
    let h = at(-0.278, 0.077 * s, 1.193);
    let tip = at(-0.282, 0.069 * s, 1.159);
    rod(h.clone(), tip.clone(), 0.0031, new M(0x807768, 0.41), 5);
    rod(tip.clone(), at(-0.281, 0.066 * s, 1.139), 0.004, new M(nylon, -0.17), 5, 0.005);
  }
}
