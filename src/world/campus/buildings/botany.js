import { resize, append, V, duplicate } from '../../../engine/geometry/math.js';
import { Vertex } from '../../../engine/geometry/buffer.js';
import { scene, M } from '../../../engine/geometry/context.js';
import { quad, PI, rod, B as _B, pole, steel, face } from '../core/geometry.js';
import { Z, X, Y } from '../../../simulation/campus/coordinates.js';
import { blendColour } from '../../../modeling/cast/campus/portrait.js';
import { Dice, place as _place } from './design.js';
import { put, Leaf, Grit } from './debris.js';

// Instance prototypes never pass through the static mesh cleaner. Some
// low meshes still contain the second, collapsed half of a triangular
// panel. Compact those vertices in place and repair the paired high mesh
// where a smoothed wheel or corner has a zero normal.
export function repairInstances(g) {
  let clean = (points) => {
    let write = 0;
    let adjusted = false;
    for (let i = 0; i + 2 < points.length; i += 3) {
      let a = points[i].p.clone(),
        b = points[i + 1].p.clone(),
        c = points[i + 2].p.clone();
      let n = b.sub(a).cross(c.sub(a));
      let area2 = n.x * n.x + n.y * n.y + n.z * n.z;
      let same = (a, b) => {
        return a.x == b.x && a.y == b.y && a.z == b.z;
      };
      if (!(area2 > 1e-18) || same(a.clone(), b.clone()) || same(a.clone(), c.clone()) || same(b.clone(), c.clone())) {
        adjusted = true;
        continue;
      }
      for (let j = i; j < i + 3; j++) {
        let t = points[j].n;
        let len2 = t.x * t.x + t.y * t.y + t.z * t.z;
        if (!(len2 > 0.99 && len2 < 1.01)) {
          points[j].n = len2 > 1e-12 ? t.scale(1 / Math.sqrt(len2)) : n.scale(1 / Math.sqrt(area2));
          adjusted = true;
        }
        if (write != j) {
          points[write] = points[j];
        }
        ++write;
      }
    }
    resize(points, write, () => new Vertex());
    return adjusted;
  };
  for (let i = 0; i < g.low.length; i++) {
    if (clean(g.low[i])) {
      clean(g.high[i]);
    }
  }
}

export function prototype(g, draw) {
  let id = g.high.length >>> 0;
  for (let fine of [true, false]) {
    let dest = fine ? g.high : g.low;
    let first = scene.v.length;
    draw(fine);
    append(dest, scene.v.slice(first));
    resize(scene.v, first, () => new Vertex());
  }
  return id;
}

export function polar(a) {
  return new V(Math.cos(a), Math.sin(a), 0);
}

export function tri(a, b, c, m) {
  let first = scene.v.length;
  quad(a.clone(), b.clone(), c.clone(), c.clone(), m);
  if (scene.v.length > first + 3) {
    resize(scene.v, first + 3, () => new Vertex());
  }
}

export function chips(p, d, span = 1) {
  let u = polar(d.sample(0, 2 * PI))
      .scale(d.sample(0.009, 0.055))
      .scale(span),
    w = Z.cross(u).scale(d.sample(0.19, 0.57));
  let ridge = p.add(u.scale(0.11)).add(Z.scale(d.sample(0.002, 0.009)));
  let colour = d.pick([0x5e402c, 0x765438, 0x705344, 0x624b36, 0x917159, 0x533829]);
  tri(p.sub(u), p.sub(w), ridge.clone(), new M(colour));
  tri(p.sub(w), p.add(u), ridge.clone(), new M(colour));
  tri(p.add(u), p.add(w), ridge.clone(), new M(colour));
  tri(p.add(w), p.sub(u), ridge.clone(), new M(colour));
}

// Bending blades spiral outward around a dense crown. Sedges near a tree
// radiate away from it. Small turf tufts use the same flight with less bend.
export function sedge(p, d, span, high, count, fine, turf = false) {
  let hue = turf
    ? d.pick([0x4a622c, 0x4a662f, 0x324c28, 0x748041, 0x586f2c])
    : d.pick([0x5d6b39, 0x6e7933, 0x42512b, 0x4c662c, 0x637238]);
  let az = d.sample(0, 2 * PI);
  for (let k = 0; k < count; k++) {
    let s = (k + 0.42) / count,
      a = az + k * 2.39996 + d.sample(-0.253, 0.26);
    let u = polar(a),
      side = Z.cross(u);
    let length = span * d.sample(0.81, 1.23) * Math.sqrt(s);
    let h = high * d.sample(0.76, 1.18) * (1 - 0.44 * s);
    let width = (turf ? d.sample(0.0019, 0.0041) : d.sample(0.0042, 0.0086)) * (fine ? 1 : 1.62);
    let root = p.add(u.scale(length * 0.08)).sub(Z.scale(turf ? 0.004 : 0.007));
    let bend = p.add(u.scale(length * 0.39)).add(Z.scale(h * 0.78));
    let tip = p
      .add(u.scale(length))
      .add(Z.scale(h * (1 - s * (turf ? 0.06 : 0.49))))
      .add(side.scale(length * d.sample(-0.22, 0.22)));
    let tint = new M(d.tint(hue, 0.096), -0.692);
    let w = side.scale(width);
    if (!fine) {
      tri(root.sub(w), root.add(w), tip.clone(), tint);
      continue;
    }
    let k1 = side.scale(width * 0.74).add(Z.scale(width * 0.31));
    quad(
      root.sub(w),
      root.add(w),
      bend.add(k1),
      bend.sub(k1),
      new M(blendColour(tint.col | 0, 0x18200f, 0.19), -0.692),
    );
    tri(bend.sub(k1), bend.add(k1), tip.clone(), tint);
  }
}

// Heart-shaped folded blades. The leaf narrows to a stalk before reaching
// the basal rosette. A few creamy margins distinguish the shaded cultivars.
export function hosta(p, d, size, fine, variety) {
  let hue = [0x48653b, 0x385435, 0x4d6f44, 0x536d3a][variety % 4];
  let n = fine ? 17 : 8;
  for (let j = 0; j < n; j++) {
    let a = j * 2.39996 + d.sample(-0.14, 0.17);
    let axis = polar(a),
      side = Z.cross(axis);
    let f = j / n,
      width = size * d.sample(0.045, 0.089) * (fine ? 1 : 1.27);
    let length = size * d.sample(0.29, 0.418) * (0.44 + 0.66 * f);
    let height = size * d.sample(0.21, 0.369) * (1 - 0.43 * f);
    let root = p.sub(Z.scale(0.006)).add(axis.scale(length * 0.085));
    let start = p.add(axis.scale(length * 0.34)).add(Z.scale(height * 0.74));
    let back = p.add(axis.scale(length * 0.61)).add(Z.scale(height));
    let tip = p.add(axis.scale(length)).add(Z.scale(height * (1 - 0.59 * f)));
    let w = side.scale(width).add(Z.scale(d.sample(-0.016, 0.016)));
    let color = d.tint(hue, 0.073);
    if (!fine) {
      quad(root.clone(), back.sub(w), tip.clone(), back.add(w), new M(color, -0.76));
      continue;
    }
    quad(
      root.sub(side.scale(0.006)),
      root.add(side.scale(0.006)),
      start.add(side.scale(0.004)),
      start.sub(side.scale(0.004)),
      new M(0x586236, -0.692),
    );
    for (let s of [-1, 1]) {
      let at = (x, y, sag) => {
        return p
          .add(axis.scale(length * x))
          .add(w.scale(y * s))
          .add(Z.scale(height * sag));
      };
      let shoulder = at(0.36, 0.74, 0.71),
        edge = at(0.62, 1, 0.92),
        toe = at(0.84, 0.66, 0.949 - 0.29 * f);
      let leaf = new M(s > 0 ? color : blendColour(color, 0x33431e, 0.134), -0.76);
      let notch = at(0.32, 0.438, 0.667),
        curve = at(0.479, 0.987, 0.818),
        taper = at(0.728, 0.917, 0.94 - 0.11 * f);
      tri(start.clone(), notch.clone(), shoulder.clone(), duplicate(leaf));
      quad(start.clone(), shoulder.clone(), curve.clone(), back.clone(), duplicate(leaf));
      tri(back.clone(), curve.clone(), edge.clone(), duplicate(leaf));
      quad(back.clone(), edge.clone(), taper.clone(), tip.clone(), duplicate(leaf));
      tri(tip.clone(), taper.clone(), toe.clone(), duplicate(leaf));
      if (variety == 2 || j % 7 == 0) {
        let o = w.scale(s * 0.069);
        let lining = new M(variety == 2 ? 0xa8af68 : 0x849558, -0.76);
        quad(shoulder.clone(), shoulder.add(o), curve.add(o), curve.clone(), duplicate(lining));
        quad(curve.clone(), curve.add(o), edge.add(o), edge.clone(), duplicate(lining));
        quad(edge.clone(), edge.add(o), taper.add(o), taper.clone(), duplicate(lining));
        quad(taper.clone(), taper.add(o), toe.add(o), toe.clone(), duplicate(lining));
        tri(toe.clone(), toe.add(o), tip.clone(), duplicate(lining));
      }
    }
  }
}

export function softscapeBloom(p, d, size, fine, colour) {
  let head = p
    .add(polar(d.sample(0, 2 * PI)).scale(size * d.sample(0.056, 0.188)))
    .add(Z.scale(size * d.sample(0.312, 0.543)));
  if (!fine) {
    let w = X.scale(0.03);
    tri(p.sub(w.scale(0.1)), p.add(w.scale(0.1)), head.clone(), new M(0x526239));
    tri(head.sub(w), head.add(Z.scale(0.034)), head.add(w), new M(colour));
    return;
  }
  rod(p.sub(Z.scale(0.006)), head.clone(), 0.0027, new M(0x506238), 4, 0.0017);
  let flowers = colour == 0xe1d7b6 ? 3 : 6;
  for (let i = 0; i < flowers; i++) {
    let a = i * 2.39996,
      spread = i ? d.sample(0.012, 0.039) : 0;
    let stem = head.sub(Z.scale(i * 0.013)),
      center = stem.add(polar(a).scale(spread)).add(Z.scale(0.011));
    tri(stem.sub(X.scale(0.002)), stem.add(X.scale(0.002)), center.clone(), new M(0x576037));
    let tint = d.tint(colour, 0.088);
    let r = size * (flowers > 3 ? 0.012 : 0.017);
    for (let j = 0; j < 5; j++) {
      let u = polar(a + j * PI * 0.4).scale(r),
        w = Z.cross(u).scale(0.416);
      let q = center.add(u).add(Z.scale(r * d.sample(0.11, 0.36)));
      quad(center.clone(), q.sub(w), q.add(u.scale(0.41)), q.add(w), new M(tint));
    }
    tri(
      center.sub(X.scale(0.003)).add(Z.scale(0.003)),
      center.add(X.scale(0.004)).add(Z.scale(0.003)),
      center.add(Y.scale(0.006)).add(Z.scale(0.004)),
      new M(0xb5892f),
    );
  }
}

// Cross-section of cast grating, mulched bed or slotted circular segments.
// The inner clearance leaves the trunk flare and its buttress roots visible.
export function softscapeTreePit(style, fine) {
  let d = new Dice((7211 + (Math.imul(style >>> 0, 10567) >>> 0)) >>> 0);
  let iron = new M(0x41413e, 0.0219),
    soil = new M(0x4b3829, 0.0217),
    lip = new M(0x79766c, 0.0214);
  _B(-0.708, -0.708, -0.014, 0.708, 0.708, 0.008, duplicate(soil));
  for (let k = 0; k < 4; k++) {
    _place(new V(0, 0, 0), polar(PI * k * 0.5), () => {
      _B(-0.731, 0.694, -0.024, 0.731, 0.735, 0.022, duplicate(lip));
      _B(-0.691, 0.656, 0.005, 0.691, 0.696, 0.026, duplicate(iron));
      if (fine) {
        _B(-0.693, 0.687, 0.023, 0.689, 0.693, 0.029, new M(0x777366));
        for (let i = -1; i <= 1; i++) {
          pole(i * 0.557, 0.674, 0.024, 0.033, 0.012, new M(steel), 6);
        }
      }
      if (style == 0) {
        let n = fine ? 13 : 5;
        let d = 0.37 / n;
        for (let j = 0; j < n; j++) {
          let a = 0.284 + j * d;
          if (fine) {
            _B(-a, a, 0.007, a, a + 0.014, 0.021, duplicate(iron));
          } else {
            face(new V(-a, a, 0.019), X.scale(a * 2), Y.scale(d * 0.604), duplicate(iron));
          }
        }
        for (let i of [-1, 0, 1]) {
          let a = new V(i * 0.277, 0.277, 0.017),
            b = new V(i * 0.651, 0.651, 0.017);
          if (fine) {
            rod(a.clone(), b.clone(), 0.014, duplicate(iron), 5);
          } else {
            face(a.sub(X.scale(0.016)), X.scale(0.032), b.sub(a), duplicate(iron));
          }
        }
      } else {
        if (style == 1) {
          for (let i = 0; i < (fine ? 6 : 3); i++) {
            let y = d.sample(0.34, 0.581);
            sedge(
              new V(d.sample(-y, y), y, 0.009),
              d,
              d.sample(0.085, 0.174),
              d.sample(0.129, 0.262),
              fine ? 17 : 4,
              fine,
            );
          }
          if (fine) {
            for (let i = 0; i < 37; i++) {
              let y = d.sample(0.281, 0.648);
              chips(new V(d.sample(-y, y), y, 0.008), d);
            }
          }
        } else {
          let count = fine ? 14 : 6;
          let delta = (PI * 0.5) / count;
          for (let j = 0; j < count; j++) {
            let a = PI * 0.25 + j * delta;
            let u = polar(a),
              w = Z.cross(u);
            let r = 0.658 / u.y;
            if (fine) {
              let A = u.scale(0.299).add(Z.scale(0.022)),
                B = u.scale(r).add(Z.scale(0.022)),
                C = w.scale(0.013);
              quad(A.sub(C), B.sub(C), B.add(C), A.add(C), duplicate(iron));
              quad(A.sub(C), A.sub(C).sub(Z.scale(0.013)), B.sub(C).sub(Z.scale(0.013)), B.sub(C), duplicate(iron));
              quad(A.add(C), A.add(C).sub(Z.scale(0.013)), B.add(C).sub(Z.scale(0.013)), B.add(C), duplicate(iron));
            } else {
              face(
                u.scale(0.298).sub(w.scale(0.035)).add(Z.scale(0.022)),
                u.scale(r - 0.298),
                w.scale(0.07),
                duplicate(iron),
              );
            }
            let dir = polar(a + delta);
            for (let rad of [0.292, 0.449, 0.601]) {
              let point = (p, add) => {
                return p.scale(rad + add).add(Z.scale(0.0244));
              };
              quad(
                point(u.clone(), -0.016),
                point(u.clone(), 0.016),
                point(dir.clone(), 0.016),
                point(dir.clone(), -0.016),
                duplicate(iron),
              );
              if (fine) {
                quad(
                  point(u.clone(), 0.016),
                  point(u.clone(), 0.016).sub(Z.scale(0.014)),
                  point(dir.clone(), 0.016).sub(Z.scale(0.014)),
                  point(dir.clone(), 0.016),
                  duplicate(iron),
                );
              }
            }
          }
        }
      }
    });
  }
  if (fine) {
    for (let j = 0; j < 44; j++) {
      chips(
        polar(j * 2.4)
          .scale(d.sample(0.146, 0.27))
          .add(Z.scale(0.008)),
        d,
        0.713,
      );
    }
    for (let k = 0; k < 13; k++) {
      let u = polar(d.sample(0, 2 * PI)),
        p = u.scale(d.sample(0.424, 0.627)).add(Z.scale(style == 1 ? 0.009 : 0.025));
      put(p.clone(), d.next(), k % 4 ? Leaf : Grit);
    }
    if (style == 1) {
      pole(0.565, 0.476, 0.007, 0.081, 0.046, new M(0x333430), 12);
      pole(0.565, 0.476, 0.081, 0.091, 0.053, new M(0x56534c), 12);
      pole(0.565, 0.476, 0.091, 0.092, 0.038, new M(0x292a25), 12);
    }
  }
}
