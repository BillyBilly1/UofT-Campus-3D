import { mix as _mix, put, Leaf } from '../buildings/debris.js';
import { Dice } from '../buildings/design.js';
import { clamp, V, nearest } from '../../../engine/geometry/math.js';
import { blendColour } from '../../../modeling/cast/campus/portrait.js';
import { quad, PI, rod } from '../core/geometry.js';
import { M, scene } from '../../../engine/geometry/context.js';
import { sedge, polar, tri, chips } from '../buildings/botany.js';
import { Z, X, Y } from '../../../simulation/campus/coordinates.js';

export function siteSeed(p, type = 0) {
  let x = nearest(Math.fround(Math.fround(p.x) * 157)) >>> 0,
    y = nearest(Math.fround(Math.fround(p.y) * 191)) >>> 0;
  return (
    (_mix(((((Math.imul(x, 0x9e3779b9) >>> 0) ^ (Math.imul(y, 0x85ebca6b) >>> 0)) >>> 0) ^ (type >>> 0)) >>> 0) | 1) >>>
    0
  );
}

// The square path edges in the May 17 walk have an irregular strip of
// exposed soil between the last paver and the mown grass. The split
// between earth, worn turf and upright blades changes along each strip.
export function verge(kind, variant, fine) {
  let d = new Dice((5797201 + ((kind * 5083 + variant * 203) >>> 0)) >>> 0);
  let shade = kind == 1;
  let n = fine ? 31 : 6;
  let dirt = shade ? 0x574635 : 0x725d47;
  let bound = (a) => {
    let t = a * 2.59 + 1.62 * variant;
    return 0.011 + 0.033 * Math.sin(t * 3.16) + 0.038 * Math.sin(t * 7) + 0.014 * Math.sin(t * 13.3);
  };
  let p = (j, row) => {
    let x = (j * 2.4) / n - 1.2;
    let slump = bound(x);
    let edge = clamp(1.03 - Math.abs(x) * 0.85, 0, 1);
    let y0 = -0.085 + 0.24 * slump;
    let y =
      y0 + edge * (row == 0 ? 0 : row == 1 ? 0.118 + 0.53 * slump : row == 2 ? 0.201 + slump : 0.274 + 1.35 * slump);
    let lift = row == 0 ? -0.002 : row == 1 ? 0.006 : row == 2 ? 0.004 : -0.005;
    return new V(x, y, lift * 0.87);
  };
  for (let j = 0; j < n; j++) {
    for (let k = 0; k < 3; k++) {
      let hue = blendColour(dirt, shade ? 0x37462b : 0x49552c, k == 0 ? 0.033 : k == 1 ? 0.33 : 0.77);
      let a = p(j, k),
        b = p(j + 1, k),
        c = p(j + 1, k + 1),
        e = p(j, k + 1);
      quad(a.clone(), b.clone(), c.clone(), e.clone(), new M(d.tint(hue, 0.058), 0.0217));
    }
  }
  for (let k = 0; k < (fine ? (shade ? 42 : 52) : 6); k++) {
    let x = d.sample(-1.08, 1.08),
      y = d.sample(0.046, shade ? 0.39 : 0.326) + bound(x);
    let centre = new V(x, y, 0.0005);
    let scale = d.sample(0.75, 1.18);
    sedge(centre.clone(), d, 0.059 * scale, 0.068 * scale, fine ? 7 : 3, fine, true);
  }
  if (!fine) {
    return;
  }
  if (shade) {
    for (let i = 0; i < 3; i++) {
      let a = new V(d.sample(-0.96, 0.96), d.sample(0.13, 0.343), 0);
      sedge(a.clone(), d, d.sample(0.071, 0.133), d.sample(0.139, 0.22), 18, true);
    }
  }
  for (let j = 0; j < (shade ? 28 : 9); j++) {
    let a = new V(d.sample(-1.1, 1.1), d.sample(-0.047, 0.196), 0.0069);
    if (j % 5 == 2) {
      let u = polar(d.sample(0, 2 * PI)),
        w = Z.cross(u);
      let b = a.add(u.scale(d.sample(0.073, 0.139))).add(Z.scale(0.001)),
        c = b.add(u.scale(0.046)).add(w.scale(0.017));
      tri(a.sub(w.scale(0.002)), a.add(w.scale(0.002)), b.clone(), new M(0x4d3528));
      tri(c.clone(), b.add(w.scale(0.002)), b.sub(w.scale(0.002)), new M(0x6f5443));
    } else {
      if (j % 3) {
        chips(a.clone(), d, 0.54);
      } else {
        put(a.clone(), d.next(), Leaf);
      }
    }
  }
  if (variant % 3 == 0) {
    for (let n = 0; n < 2; n++) {
      let root = new V(-0.56 + 0.91 * n, d.sample(0.114, 0.27), 0);
      let head = root.add(X.scale(0.012)).add(Z.scale(d.sample(0.067, 0.1)));
      tri(root.sub(X.scale(0.002)), root.add(X.scale(0.002)), head.clone(), new M(0x456632, -0.692));
      for (let j = 0; j < 11; j++) {
        let u = polar(j * 2.4),
          w = Z.cross(u);
        let tip = root.add(u.scale(d.sample(0.057, 0.107))).add(Z.scale(d.sample(0.02, 0.053)));
        let hip = root.add(tip).scale(0.5).add(Z.scale(0.016));
        quad(
          root.clone(),
          hip.sub(w.scale(0.012)),
          tip.clone(),
          hip.add(w.scale(0.012)),
          new M(d.tint(0x496526, 0.109), -0.76),
        );
        tri(
          head.sub(w.scale(0.003)),
          head.add(w.scale(0.003)),
          head.add(u.scale(0.017)).add(Z.scale(d.sample(0.002, 0.011))),
          new M(j % 3 ? 0xf4bf2b : 0xd79222),
        );
      }
    }
  }
}

// Shredded bright mulch with two steel support stakes, observed beside
// the path fork in #171 at 419 seconds. Stakes use a fixed world diameter.
export function supportedTree(fine) {
  let d = new Dice(782837);
  let n = fine ? 35 : 14;
  let rim = (i, h, width) => {
    let a = (2 * PI * i) / n;
    return polar(a)
      .scale(width * (1 + 0.036 * Math.cos(9 * a) + 0.039 * Math.sin(5 * a)))
      .add(Z.scale(h));
  };
  for (let i = 0; i < n; i++) {
    let a = rim(i, 0.044, 0.336),
      b = rim(i + 1, 0.044, 0.336);
    let c = rim(i + 1, -0.006, 0.567),
      f = rim(i, -0.006, 0.567);
    let tint = new M(d.tint(0xb1784e, 0.083), 0.0217);
    tri(new V(0, 0, 0.052), a.clone(), b.clone(), tint);
    quad(a.clone(), f.clone(), c.clone(), b.clone(), tint);
  }
  if (fine) {
    for (let i = 0; i < 287; i++) {
      let r = Math.sqrt(d.sample(0.004, 0.277)),
        z = r < 0.336 ? 0.054 - 0.024 * r : 0.045 - 0.214 * (r - 0.336);
      let p = polar(d.sample(0, 2 * PI))
        .scale(r)
        .add(Z.scale(z));
      let u = polar(d.sample(0, 2 * PI)).scale(d.sample(0.016, 0.056)),
        side = Z.cross(u).scale(0.26);
      let ridge = p.add(Z.scale(d.sample(0.003, 0.011)));
      let colour = d.pick([0xc48a59, 0xaa693c, 0x895436, 0xb26c43, 0xd89e68]);
      tri(p.sub(u), p.sub(side), ridge.clone(), new M(colour));
      tri(p.sub(u), ridge.clone(), p.add(side), new M(colour));
      tri(p.add(u), ridge.clone(), p.sub(side), new M(colour));
      tri(p.add(u), p.add(side), ridge.clone(), new M(colour));
    }
  }
  for (let s of [-1, 1]) {
    let a = X.scale(s * 0.681).sub(Z.scale(0.018)),
      b = a.add(Z.scale(1.392));
    rod(a.clone(), b.clone(), 0.012, new M(0x243128, 0.184), fine ? 6 : 4);
    let attach = Z.scale(1.231).add(Y.scale(s * 0.016));
    let turn = b.sub(Z.scale(0.123));
    quad(attach.clone(), attach.add(Z.scale(0.014)), turn.add(Z.scale(0.014)), turn.clone(), new M(0x282a26, -0.16));
  }
}

// Granite erratics near the second basketball court (#170 and #171).
// Adjacent faces share positions and carry a mix of quartz and dark mica.
export function softscapeErratic(id, fine) {
  let d = new Dice((194377 + (Math.imul(id >>> 0, 31847) >>> 0)) >>> 0);
  let phase = 2.437 * id;
  let h = 0.538 + 0.071 * Math.cos(phase * 2.2);
  let n = fine ? 11 : 4;
  let shape = (q) => {
    let u = q.unit();
    let p = q.scale(0.267).add(u.scale(0.733));
    let cut = (normal, limit) => {
      let depth = p.x * normal.x + p.y * normal.y + p.z * normal.z - limit;
      if (depth > 0) {
        p = p.sub(normal.scale(depth / (normal.x * normal.x + normal.y * normal.y + normal.z * normal.z)));
      }
    };
    cut(new V(0.22, -0.34, 1), 0.926);
    cut(new V(-0.56, 0.11, 1), 0.987 + 0.076 * Math.cos(phase));
    for (let j = 0; j < 6; j++) {
      let n = polar(phase + j * 1.04719);
      cut(n.add(Z.scale(0.366)), 0.943 + 0.128 * Math.cos(j * 1.473 + phase));
    }
    let fault = 0.245 - Math.abs(p.x + 0.08 * Math.sin(phase) + p.y * 0.34 + p.z * 0.14);
    let grain =
      0.062 * Math.sin(5.44 * p.y + 2.6 * p.z + phase) * Math.cos(3.49 * p.x + phase) +
      0.022 * Math.cos(p.x * 21.8 + p.z * 15.1 - p.y * 24.3);
    let depth = Math.max(0, fault) * clamp(-p.y + 0.34 * p.z, 0, 1);
    p = p.add(u.scale(grain - (id % 2 ? 0.61 : 0.957) * depth));
    return new V(0.544 * p.x + 0.037 * p.z, 0.389 * p.y + 0.062 * p.x, h * (0.385 + 0.582 * p.z + 0.112 * p.y));
  };
  let stone = (a, b, c) => {
    let z = (a.z + b.z + c.z) / 3;
    let normal = b.sub(a).cross(c.sub(a)).unit();
    let first = scene.v.length;
    tri(a.clone(), b.clone(), c.clone(), new M(0x918783, -0.694));
    if (scene.v.length == first) {
      return;
    }
    for (let j = first; j < scene.v.length; j++) {
      let q = scene.v[j].p.clone();
      let radial = new V(q.x, q.y * 1.54, 1.74 * (q.z - 0.198)).unit();
      scene.v[j].n = normal.scale(0.73).add(radial.scale(0.27)).unit();
      let vein = Math.sin(q.z * 27 - q.x * 3.56 + 2.7 * Math.sin(q.y * 7.132 + id) + phase);
      let dark = 0.082 * Math.cos(q.y * 20.35 + q.z * 13.43) + 0.127 * vein;
      let lift = clamp(0.27 + 0.95 * q.z + dark, 0.167, 0.906);
      scene.v[j].rgb = blendColour(id == 2 ? 0x352e2d : 0x443434, id % 2 ? 0xada599 : 0xb29b99, lift) >>> 0;
    }
    if (!fine || z < 0) {
      return;
    }
    if (d.sample() < 0.67) {
      let u = d.sample(0.116, 0.614),
        t = d.sample(0.14, 0.831 - u);
      let p = a.add(b.sub(a).scale(u)).add(c.sub(a).scale(t)).add(normal.scale(0.00043));
      let e = b.sub(a).scale(d.sample(0.025, 0.108)),
        f = c.sub(a).scale(d.sample(0.034, 0.091));
      tri(p.sub(e), p.add(e), p.add(f), new M(d.sample() < 0.65 ? 0x453c39 : 0xc1b2a7));
    }
  };
  let axes = [X.clone(), Y.clone(), Z.clone()];
  for (let k = 0; k < 3; k++) {
    for (let sign of [-1, 1]) {
      let at = (i, j) => {
        let q = axes[k]
          .scale(sign)
          .add(axes[(k + 1) % 3].scale(((2 * i) / n - 1) * sign))
          .add(axes[(k + 2) % 3].scale((2 * j) / n - 1));
        return shape(q.clone());
      };
      for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
          let a = at(i, j),
            b = at(i + 1, j),
            c = at(i + 1, j + 1),
            e = at(i, j + 1);
          if (b.sub(e).len() < a.sub(c).len()) {
            stone(a.clone(), b.clone(), e.clone());
            stone(e.clone(), b.clone(), c.clone());
          } else {
            stone(a.clone(), b.clone(), c.clone());
            stone(a.clone(), c.clone(), e.clone());
          }
        }
      }
    }
  }
  if (fine) {
    for (let j = 0; j < 13; j++) {
      let p = polar((2 * PI * j) / 13);
      p = new V(p.x * 0.48, p.y * 0.379, -0.003);
      sedge(p.clone(), d, 0.061, 0.093, 9, true, true);
    }
  }
}
