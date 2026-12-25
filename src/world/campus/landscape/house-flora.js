import { V, copyRows, append } from '../../../engine/geometry/math.js';
import { scene, M } from '../../../engine/geometry/context.js';
import { Vertex, VertexBuffer } from '../../../engine/geometry/buffer.js';
import { housesTone, Random } from '../buildings/house-joinery.js';
import { Z, X, Y } from '../../../simulation/campus/coordinates.js';
import { PI, rod, quad } from '../core/geometry.js';
import { Tree } from './grove.js';

export const GrassA = 0;

export const GrassB = 1;

export const Hosta = 2;

export const Striped = 3;

export const Sedge = 4;

export const Box = 5;

export const Spirea = 6;

export const Hydrangea = 7;

export const Yew = 8;

export const Lily = 9;

export const Violet = 10;

export const Ivy = 11;

export const Clipped = 12;

export const Varieties = 13;

export class GardenPlant {
  constructor(species = 0, at = new V(), yaw = 0, reach = 0, height = 0) {
    this.species = species;
    this.at = at;
    this.yaw = yaw;
    this.reach = reach;
    this.height = height;
  }
}

export const planting = [];

export function housesPlace(type, at, yaw, width, height) {
  planting.push(new GardenPlant(type, at.clone(), yaw, width, height));
}

export function housesRadial(a) {
  return new V(Math.cos(a), Math.sin(a), 0);
}

export function leafTri(a, b, c, ua, va, ub, vb, uc, vc, color, tag = -0.76) {
  let n = b.sub(a).cross(c.sub(a));
  let len = n.len();
  if (len < 1e-7) {
    return;
  }
  n = n.scale(1 / len);
  let vertex = (p, x, y) => {
    scene.v.push(new Vertex(p.clone(), n.clone(), x, y, color >>> 0, 0, tag, 0));
  };
  vertex(a.clone(), ua, va);
  vertex(b.clone(), ub, vb);
  vertex(c.clone(), uc, vc);
}

export function folded(base, tip, wing, fold, shade, fine, tag = -0.76) {
  let mid = base.add(tip).scale(0.5).add(fold);
  let right = mid.add(wing),
    left = mid.sub(wing);
  if (!fine) {
    leafTri(base.clone(), right.clone(), tip.clone(), 0, 0, 1, 0.5, 0, 1, shade, tag);
    leafTri(base.clone(), tip.clone(), left.clone(), 0, 0, 0, 1, -1, 0.5, housesTone(shade, 0.947), tag);
    return;
  }
  mid = mid.add(Z.scale(wing.len() * 0.224));
  leafTri(base.clone(), right.clone(), mid.clone(), 0, 0, 1, 0.5, 0, 0.5, shade, tag);
  leafTri(base.clone(), mid.clone(), left.clone(), 0, 0, 0, 0.5, -1, 0.5, housesTone(shade, 0.9), tag);
  leafTri(mid.clone(), right.clone(), tip.clone(), 0, 0.5, 1, 0.5, 0, 1, housesTone(shade, 1.066), tag);
  leafTri(mid.clone(), tip.clone(), left.clone(), 0, 0.5, 0, 1, -1, 0.5, housesTone(shade, 0.956), tag);
}

export function gardenTurf(r, type, fine) {
  let n = fine ? 147 : 16;
  for (let j = 0; j < n; j++) {
    let x = r.sample(-0.497, 0.497),
      y = r.sample(-0.493, 0.493),
      lean = r.sample(0, 6.28);
    let root = new V(x, y, -0.021);
    let length = r.sample(0.043, 0.118) * (1 + 0.203 * Math.sin(12 * x + 4 * y));
    let tint = housesTone(type == GrassA ? 0x647c37 : 0x778445, r.sample(0.74, 1.175));
    let stems = fine ? r.index(4) + 2 : 2;
    for (let i = 0; i < stems; i++) {
      let angle = lean + i * 2.4;
      let d = housesRadial(angle),
        u = Z.cross(d);
      let base = root.add(d.scale(0.004)),
        tip = root.add(Z.scale(length * r.sample(0.56, 1.09))).add(d.scale(length * r.sample(0.12, 0.63)));
      let half = u.scale(fine ? r.sample(0.0018, 0.0048) : 0.008);
      leafTri(base.sub(half), base.add(half), tip.clone(), -1, 0, 1, 0, 0, 1, tint, -0.692);
    }
  }
}

export function housesRosette(r, type, fine) {
  let tuft = type == Sedge,
    striped = type == Striped;
  let count = tuft ? (fine ? 78 : 26) : fine ? 24 : 15;
  for (let i = 0; i < count; i++) {
    let fraction = (i + 0.5) / count,
      angle = 2.39996 * i + r.sample(-0.21, 0.21);
    let out = housesRadial(angle),
      lateral = Z.cross(out);
    let reach = (0.093 + 0.364 * Math.sqrt(fraction)) * r.sample(0.76, 1.07);
    let rise = (tuft ? 0.639 : 0.353) * (1 - 0.76 * fraction) * r.sample(0.86, 1.16);
    let droop = (tuft ? 0.071 : 0.143) * Math.sqrt(fraction);
    let shade = housesTone(tuft ? 0x7e8d36 : striped ? 0x718f3e : 0x436b36, r.sample(0.68, 1.21));
    let tip = striped ? 0xb7bc78 : housesTone(shade, 1.096);
    if (!fine) {
      folded(
        out.scale(0.031).sub(Z.scale(0.025)),
        out.scale(reach).add(Z.scale(rise)),
        lateral.scale(tuft ? 0.018 : 0.094),
        Z.scale(droop * 0.617),
        shade,
        false,
      );
      continue;
    }
    let width = tuft ? r.sample(0.0041, 0.0152) : r.sample(0.058, 0.119);
    let n = tuft ? 3 : 6;
    let old = Array.from({ length: 5 }, () => new V());
    for (let j = 0; j <= n; j++) {
      let t = j / n;
      let arc = t * rise + droop * 4 * t * (1 - t) + 0.014 * Math.sin(PI * t * 4 + angle);
      let fan = tuft ? 1 - 0.996 * t : 0.089 + 0.911 * Math.pow(Math.max(0, Math.sin(PI * Math.pow(t, 1.68))), 0.566);
      let heart = out
        .scale(reach * (0.046 + 0.954 * t * t))
        .add(Z.scale(arc - 0.018 * (1 - t)))
        .add(lateral.scale(t * t * 0.038 * Math.sin(angle)));
      let pt = Array.from({ length: 5 }, () => new V());
      let uv = [-1, -0.806, 0, 0.806, 1];
      let stride = tuft ? 4 : striped ? 1 : 2;
      for (let k = 0; k < 5; k += stride) {
        let u = uv[k];
        pt[k] = heart
          .add(lateral.scale(u * fan * width))
          .add(Z.scale(Math.abs(u) * fan * width * (-0.124 + 0.19 * Math.cos(t * 7))));
      }
      if (j) {
        for (let k = 0; k < 4; k += stride) {
          let m = k + stride;
          let prev = t - 1 / n;
          let col =
            striped && (k == 0 || m == 4) ? tip : housesTone(shade, 0.69 + 0.351 * t + 0.046 * Math.trunc(k == 2));
          leafTri(old[k].clone(), old[m].clone(), pt[m].clone(), uv[k], prev, uv[m], prev, uv[m], t, col);
          leafTri(old[k].clone(), pt[m].clone(), pt[k].clone(), uv[k], prev, uv[m], t, uv[k], t, col);
        }
      }
      copyRows(pt, 5, old);
    }
  }
}

export function bloom(r, centre, span, tint, fine) {
  let petals = fine ? 7 : 4;
  for (let i = 0; i < petals; i++) {
    let d = housesRadial((i * 2 * PI) / petals),
      wing = Z.cross(d);
    let tip = centre.add(d.scale(span * r.sample(0.84, 1.14))).add(Z.scale(span * r.sample(0.18, 0.61)));
    folded(
      centre.clone(),
      tip.clone(),
      wing.scale(span * 0.348),
      Z.scale(-0.002),
      housesTone(tint, r.sample(0.89, 1.098)),
      false,
      -0.692,
    );
  }
  if (fine) {
    leafTri(
      centre.add(X.scale(0.007)),
      centre.add(Y.scale(0.008)),
      centre.sub(X.scale(0.007)),
      0,
      0,
      1,
      0,
      1,
      1,
      0xc29235,
      -0.692,
    );
  }
}

export function perennial(r, kind, fine) {
  let yellow = kind == Lily;
  let stems = fine ? 11 : 7;
  for (let i = 0; i < stems; i++) {
    let angle = i * 2.39;
    let d = housesRadial(angle),
      base = d.scale(r.sample(0.02, 0.116)).sub(Z.scale(0.016));
    let top = d.scale(r.sample(0.073, 0.263)).add(Z.scale(r.sample(yellow ? 0.277 : 0.32, yellow ? 0.51 : 0.59)));
    let t = Z.cross(d);
    leafTri(base.sub(t.scale(0.004)), base.add(t.scale(0.004)), top.clone(), 0, 0, 1, 0, 0, 1, 0x667631, -0.692);
    for (let j = 0; j < (fine ? 9 : 3); j++) {
      let along = housesRadial(angle + j * 2.06);
      let a = j / (fine ? 12 : 4);
      let p = base.add(top.sub(base).scale(a));
      folded(
        p.clone(),
        p.add(along.scale(0.149 - 0.086 * a)).add(Z.scale(0.078)),
        Z.cross(along).scale(yellow ? 0.021 : 0.033),
        Z.scale(0.051),
        housesTone(yellow ? 0x4a6c28 : 0x436939, r.sample(0.79, 1.21)),
        fine && j % 2 == 0,
      );
    }
    if (yellow) {
      bloom(r, top.clone(), 0.046, 0xd8ad34, fine);
    } else {
      for (let j = 0; j < (fine ? 10 : 5); j++) {
        let axis = housesRadial(angle + j * 1.79),
          p = top.add(Z.scale(j * (fine ? 0.011 : 0.024)));
        folded(
          p.clone(),
          p.add(axis.scale(fine ? 0.029 : 0.043)).add(Z.scale(0.014)),
          Z.cross(axis).scale(0.012),
          Z.scale(0.012),
          0x9064a8,
          false,
          -0.692,
        );
      }
    }
  }
}

export function shrub(r, kind, fine) {
  let deep = kind == Box,
    blooming = kind == Hydrangea;
  let branches = fine ? 12 : 8;
  let greens = [0x426021, 0x375c21, 0x62872c, 0x789a32, 0x618541, 0x345d2d];
  let leaf = deep ? greens[0] : blooming ? greens[5] : 0x714033;
  for (let k = 0; k < branches; k++) {
    let angle = k * 2.39996,
      t = (k + 0.189) / branches;
    let out = housesRadial(angle),
      base = out.scale(r.sample(0.011, 0.115)).sub(Z.scale(0.018));
    let shoulder = out.scale(0.329 * Math.sqrt(t)).add(Z.scale(0.38 - 0.21 * t));
    if (fine) {
      rod(base.clone(), shoulder.clone(), 0.009, new M(0x615139, -0.78), 4, 0.004);
    } else {
      leafTri(base.sub(X.scale(0.018)), base.add(X.scale(0.018)), shoulder.clone(), 0, 0, 1, 0, 0, 1, 0x66523f, -0.78);
    }
    let shoots = fine ? 4 : 2;
    for (let i = 0; i < shoots; i++) {
      let yaw = angle + r.sample(-1.16, 1.163);
      let arm = housesRadial(yaw);
      let skew = r.sample(0.127, 0.209);
      let end = shoulder.add(arm.scale(skew)).add(Z.scale(r.sample(0.079, 0.322)));
      let color = housesTone(!deep && blooming && i % 2 ? greens[4] : leaf, r.sample(0.78, 1.23));
      if (fine) {
        leafTri(
          shoulder.sub(arm.scale(0.005)),
          shoulder.add(arm.scale(0.005)),
          end.clone(),
          0,
          0,
          1,
          0,
          0,
          1,
          0x574f36,
          -0.78,
        );
      }
      let count = fine ? 9 : 6;
      for (let j = 0; j < count; j++) {
        let dir = housesRadial(yaw + 2.399963 * j);
        let root = shoulder.add(end.sub(shoulder).scale((j + 0.639) / count));
        let width = fine ? r.sample(0.026, 0.059) : r.sample(0.064, 0.102);
        let tip = root.add(dir.scale(r.sample(0.083, 0.15))).add(Z.scale(r.sample(-0.066, 0.065)));
        folded(
          root.clone(),
          tip.clone(),
          Z.cross(dir).scale(width),
          Z.scale(0.034),
          housesTone(color, r.sample(0.74, 1.22)),
          fine && j % 3 == 0,
        );
      }
      if (blooming && i == 0) {
        let heads = fine ? 7 : 2;
        for (let j = 0; j < heads; j++) {
          let p = end
            .add(housesRadial(j * 2.4).scale(0.062 * Math.sqrt(j / heads)))
            .add(Z.scale(0.05 * (1 - j / heads)));
          bloom(r, p.clone(), fine ? 0.026 : 0.051, k % 3 ? 0xd7cdac : 0xc3ada5, false);
        }
      }
    }
  }
}

export function housesHedge(r, fine) {
  let arms = fine ? 58 : 26;
  rod(new V(0, 0, -0.034), new V(0, 0, 1.214), 0.03, new M(0x463b28, -0.78), 5, 0.004);
  for (let i = 0; i < arms; i++) {
    let t = i / arms,
      angle = i * 2.4;
    let base = Z.scale(0.09 + t * 1.169),
      d = housesRadial(angle);
    let width = (0.398 - 0.319 * t) * r.sample(0.86, 1.11);
    let end = base.add(d.scale(width)).add(Z.scale(0.206 - 0.103 * t));
    folded(
      base.clone(),
      end.clone(),
      Z.cross(d).scale(fine ? 0.051 : 0.115),
      Z.scale(-0.046),
      housesTone(0x315923, r.sample(0.71, 1.08)),
      false,
      -0.79,
    );
    let count = fine ? 11 : 4;
    for (let j = 0; j < count; j++) {
      let shoot = housesRadial(angle + (j % 2 ? 1 : -1) * r.sample(0.327, 1.61));
      let p = base.add(end.sub(base).scale(j / count));
      let span = fine ? 0.034 : 0.07;
      folded(
        p.clone(),
        p.add(shoot.scale(span).scale(1.74)).add(Z.scale(0.127)),
        Z.cross(shoot).scale(span),
        Z.scale(0.021),
        housesTone(0x447028, r.sample(0.71, 1.11)),
        false,
        -0.79,
      );
    }
  }
}

export function climber(r, fine) {
  for (let i = 0; i < 6; i++) {
    let prev = new V(i * 0.136 - 0.334, 0.01, 0);
    let height = r.sample(0.75, 1.63);
    let count = fine ? 31 : 14;
    for (let j = 1; j <= count; j++) {
      let t = j / count;
      let tip = new V(i * 0.136 - 0.334 + 0.197 * Math.sin(5 * t + i), r.sample(0.007, 0.033), height * t);
      if (fine) {
        leafTri(prev.sub(X.scale(0.004)), prev.add(X.scale(0.004)), tip.clone(), 0, 0, 1, 0, 0, 1, 0x594534, -0.78);
      }
      let side = j % 2 ? -1 : 1;
      let end = tip.add(new V(r.sample(0.033, 0.098) * side, r.sample(0.014, 0.087), r.sample(-0.102, -0.063)));
      folded(
        tip.clone(),
        end.clone(),
        X.scale(fine ? 0.056 : 0.089).add(Z.scale(0.029 * side)),
        Y.scale(0.014),
        housesTone(0x36612a, r.sample(0.83, 1.25)),
        fine,
      );
      prev = tip;
    }
  }
}

// A clipped boxwood specimen. Short shoots emerge from the sides of the
// previous season's growth. The outer silhouette stays porous in sunlight.
export function clipped(r, fine) {
  let w = 0.414,
    d = 0.269,
    h = 0.857;
  let rows = fine ? 4 : 2,
    cols = fine ? 6 : 3;
  for (let k = 0; k < 5; k++) {
    let a = [new V(-w, -d, 0.073), new V(w, d, 0.073), new V(-w, d, 0.073), new V(w, -d, 0.073), new V(-w, -d, h)];
    let along = [X.scale(2 * w), X.scale(-2 * w), Y.scale(-2 * d), Y.scale(2 * d), X.scale(2 * w)];
    let through = k == 4 ? Y.scale(2 * d) : Z.scale(h - 0.073);
    let normal = along[k].cross(through).unit();
    let prev = Array.from({ length: cols + 1 }, () => new V()),
      next = Array.from({ length: cols + 1 }, () => new V());
    for (let j = 0; j <= rows; j++) {
      for (let i = 0; i <= cols; i++) {
        let q = a[k].add(along[k].scale(i / cols)).add(through.scale(j / rows));
        q = q.add(normal.scale(r.sample(-0.049, 0.036)));
        if (k != 4 && j == 0) {
          q = q.sub(normal.scale(0.071));
        }
        next[i] = q;
        if (j && i) {
          let color = housesTone(k == 4 ? 0x4b6421 : 0x254817, r.sample(0.77, 1.13));
          quad(prev[i - 1].clone(), prev[i].clone(), next[i].clone(), next[i - 1].clone(), new M(color, -0.79));
          let count = fine ? 5 : k == 4 ? 4 : 2;
          for (let leaf = 0; leaf < count; leaf++) {
            let edge = prev[i].sub(prev[i - 1].clone()),
              rise = next[i - 1].sub(prev[i - 1].clone());
            let p = prev[i - 1].add(edge.scale(r.sample(0.02, 1.055))).add(rise.scale(r.sample(-0.059, 1.02)));
            let tip = p
              .add(normal.scale(r.sample(0.014, 0.068)))
              .add(Z.scale(r.sample(-0.019, 0.052)))
              .add(edge.scale(r.sample(-0.117, 0.252)));
            let wing = along[k].unit().scale(r.sample(fine ? 0.021 : 0.042, fine ? 0.044 : 0.076));
            folded(
              p.clone(),
              tip.clone(),
              wing.clone(),
              Z.scale(0.027),
              housesTone(k == 4 ? 0x577a22 : 0x487225, r.sample(0.76, 1.187)),
              false,
              -0.79,
            );
          }
        }
      }
      [prev, next] = [next, prev];
    }
  }
  for (let j = 0; j < 3; j++) {
    rod(
      X.scale(0.246 * (j - 1)).sub(Z.scale(0.016)),
      X.scale(0.228 * (j - 1)).add(Z.scale(0.256)),
      0.017,
      new M(0x665344),
      4,
      0.008,
    );
  }
}

export function plant(target) {
  let start = target.high.length >>> 0;
  let preserve = new VertexBuffer();
  [scene.v, preserve] = [preserve, scene.v];
  for (let kind = 0; kind < Varieties; kind++) {
    for (let fine of [true, false]) {
      let r = new Random((715390 + ((kind * 47) >>> 0)) >>> 0);
      let type = kind;
      switch (type) {
        case GrassA:
        case GrassB:
          gardenTurf(r, type, fine);
          break;
        case Hosta:
        case Striped:
        case Sedge:
          housesRosette(r, type, fine);
          break;
        case Box:
        case Spirea:
        case Hydrangea:
          shrub(r, type, fine);
          break;
        case Yew:
          housesHedge(r, fine);
          break;
        case Violet:
        case Lily:
          perennial(r, type, fine);
          break;
        case Ivy:
          climber(r, fine);
          break;
        case Clipped:
          clipped(r, fine);
          break;
        case Varieties:
          break;
      }
      let mesh = fine ? target.high : target.low;
      append(mesh, new VertexBuffer());
      [mesh[mesh.length - 1], scene.v] = [scene.v, mesh[mesh.length - 1]];
    }
  }
  [scene.v, preserve] = [preserve, scene.v];
  for (let p of planting) {
    target.placements.push(
      new Tree(
        (start + (p.species >>> 0)) >>> 0,
        p.at.clone(),
        p.yaw,
        p.reach,
        p.height,
        p.species <= GrassB ? 22 : p.species == Ivy ? 24 : 29,
      ),
    );
  }
}
