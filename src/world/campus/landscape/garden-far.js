import { V, clamp, duplicate, partitionRange } from '../../../engine/geometry/math.js';
import { VertexBuffer, Vertex } from '../../../engine/geometry/buffer.js';
import { diameter, CedarA, CedarB, BlueSpruce, Fir, Birch, modelCount } from './tree-sites.js';
import { Z, Y, X } from '../../../simulation/campus/coordinates.js';

export const tau = 6.28318530718;

export function radial(a) {
  return new V(Math.cos(a), Math.sin(a), 0);
}

export function color(c) {
  let s = (x) => {
    return clamp(Math.trunc(x + 0.5), 0, 255) >>> 0;
  };
  return (((((s(c.x) << 16) >>> 0) | ((s(c.y) << 8) >>> 0)) >>> 0) | s(c.z)) >>> 0;
}

export function pigment(c) {
  return new V(((c >>> 16) & 255) >>> 0, ((c >>> 8) & 255) >>> 0, (c & 255) >>> 0);
}

export class Tip {
  constructor(p = new V(), tint = new V(), area = 0) {
    this.p = p;
    this.tint = tint;
    this.area = area;
  }
}

export class Cluster {
  constructor(points, a, b) {
    this.mean = new V();
    this.spread = new V();
    this.rgb = new V();
    {
      let sum = 0;
      for (let i = a; i < b; i++) {
        let t = points[i];
        this.mean = this.mean.add(t.p.scale(t.area));
        this.rgb = this.rgb.add(t.tint.scale(t.area));
        sum += t.area;
      }
      this.mean = this.mean.scale(1 / sum);
      this.rgb = this.rgb.scale(1 / sum);
      for (let i = a; i < b; i++) {
        let t = points[i].p.sub(this.mean.clone());
        this.spread = this.spread.add(new V(t.x * t.x, t.y * t.y, t.z * t.z).scale(points[i].area));
      }
      this.spread = new V(
        Math.sqrt(this.spread.x / sum),
        Math.sqrt(this.spread.y / sum),
        Math.sqrt(this.spread.z / sum),
      );
    }
  }
}

export class TreeHull {
  constructor(input, k) {
    this.out = new VertexBuffer();
    this.points = [];
    this.id = k;
    this.leaf = -0.76;
    this.top = 0;
    this.lowest = 10000;
    this.radius = diameter[k] * 0.005;
    this.rootTint = new V();
    this.trunk = [];
    this.hedge = k >>> 0 == CedarA >>> 0 || k >>> 0 == CedarB >>> 0;
    this.needles = k >>> 0 == BlueSpruce >>> 0 || k >>> 0 == Fir >>> 0;
    {
      for (let i = 0; i + 2 < input.length; i += 3) {
        let a = input[i],
          b = input[i + 1],
          c = input[i + 2];
        if (
          Math.abs(a.gloss + 0.76) > 0.0001 &&
          Math.abs(a.gloss + 0.77) > 0.0001 &&
          Math.abs(a.gloss + 0.79) > 0.0001
        ) {
          continue;
        }
        this.leaf = a.gloss;
        let area = b.p.sub(a.p.clone()).cross(c.p.sub(a.p.clone())).len();
        if (area < 1e-9) {
          continue;
        }
        let centre = a.p
          .add(b.p.clone())
          .add(c.p.clone())
          .scale(1 / 3);
        let tint = pigment(a.rgb)
          .add(pigment(b.rgb))
          .add(pigment(c.rgb))
          .scale(1 / 3);
        this.points.push(new Tip(centre.clone(), tint.clone(), area));
        this.top = Math.max(this.top, centre.z);
        this.lowest = Math.min(this.lowest, centre.z);
      }
      if (!this.points.length) {
        this.out = input;
        return;
      }
      this.rootTint = pigment(input[0].rgb).scale(1.28);
      if (!this.hedge && k >>> 0 != Birch >>> 0) {
        let ring = new V();
        let count = 0;
        for (let i = 0; i + 5 < input.length; i += 6) {
          let pt = input[i];
          if (Math.abs(pt.gloss + 0.75) > 0.001 || Math.abs(pt.p.z - pt.v) > 0.0001) {
            break;
          }
          if (count && Math.abs(pt.p.z - ring.z / count) > 0.0001) {
            this.trunk.push(ring.scale(1 / count));
            ring = new V();
            count = 0;
          }
          ring = ring.add(pt.p.clone());
          ++count;
        }
        if (count) {
          this.trunk.push(ring.scale(1 / count));
        }
      }
      if (!this.trunk.length) {
        this.trunk.push(new V(0, 0, -0.06));
        this.trunk.push(new V(0, 0, this.top * 0.79));
      }
      if (this.hedge) {
        this.rootTint = new V(71, 57, 44);
        for (let i = -2; i <= 2; i++) {
          let root = new V(0.375 * i, 0, -0.04);
          this.branch(root.clone(), root.add(Z.scale(0.76)), 0.038, 0.019, 3);
        }
      } else {
        if (k >>> 0 == Birch >>> 0) {
          this.rootTint = new V(184, 175, 164);
          for (let i = 0; i < 4; i++) {
            let u = radial(0.418 + i * 1.574),
              p = u.scale(0.15).sub(Z.scale(0.054));
            this.branch(
              p.clone(),
              p.add(
                u
                  .scale(0.131)
                  .add(Z)
                  .scale(this.top * 0.756),
              ),
              0.055,
              0.016,
              4,
            );
          }
        } else {
          let last = this.trunk[0].clone();
          let width = this.radius * 1.34;
          for (let i = 1; i <= 5; i++) {
            let index = Math.trunc(Math.round((this.trunk.length - 1) * i * 0.2));
            let head = this.trunk[index].clone();
            let r = this.radius * (1.143 - 0.87 * clamp((head.z - 0.3 * this.top) / (0.54 * this.top), 0, 1));
            this.branch(last.clone(), head.clone(), width, r, 5);
            last = head;
            width = r;
          }
        }
      }
      this.partition(0, this.points.length, 0, new V());
    }
  }
  emit(a, b, c) {
    if (b.p.sub(a.p.clone()).cross(c.p.sub(a.p.clone())).len() < 1e-8) {
      return;
    }
    this.out.push(a);
    this.out.push(b);
    this.out.push(c);
  }
  branch(a, b, start, finish, n) {
    let d = b.sub(a).unit();
    if (d.len() < 0.9) {
      return;
    }
    let u = d.cross((Math.abs(d.z) > 0.81 ? Y : Z).clone()).unit(),
      v = d.cross(u);
    let ring = (p, width, j) => {
      let alpha = (tau * j) / n;
      let normal = u.scale(Math.cos(alpha)).add(v.scale(Math.sin(alpha)));
      return new Vertex(
        p.add(normal.scale(width)),
        normal.clone(),
        alpha * width,
        p.z,
        color(this.rootTint.clone()),
        0,
        -0.75,
        0,
      );
    };
    for (let j = 0; j < n; j++) {
      let x = ring(a.clone(), start, j),
        y = ring(a.clone(), start, j + 1),
        z = ring(b.clone(), finish, j + 1),
        w = ring(b.clone(), finish, j);
      this.emit(duplicate(x), duplicate(y), duplicate(z));
      this.emit(duplicate(x), duplicate(z), duplicate(w));
    }
  }
  junction(end) {
    if (this.hedge) {
      return new V(end.x * 0.93, 0, 0.42);
    }
    if (this.id >>> 0 == Birch >>> 0) {
      return new V(end.x, end.y, 0)
        .unit()
        .scale(0.13 + 0.083 * end.z)
        .add(Z.scale(end.z * 0.61));
    }
    let height = Math.min(end.z * 0.804, Math.max(end.z * 0.64, end.z - Math.hypot(end.x, end.y) * 0.351));
    for (let i = 1; i < this.trunk.length; i++) {
      if (this.trunk[i].z >= height) {
        let a = this.trunk[i - 1].clone(),
          b = this.trunk[i].clone();
        return a.add(b.sub(a).scale(clamp((height - a.z) / Math.max(0.0001, b.z - a.z), 0, 1)));
      }
    }
    return this.trunk[this.trunk.length - 1].clone();
  }
  partition(a, b, depth, fork) {
    if (a >= b) {
      return;
    }
    let cloud = new Cluster(this.points, a, b);
    if (depth == 3) {
      let p = this.junction(cloud.mean.clone()),
        q = cloud.mean.clone();
      fork = p.add(q.sub(p).scale(0.674));
      this.branch(
        p.clone(),
        fork.clone(),
        Math.max(0.014, this.radius * 0.479),
        Math.max(0.009, this.radius * 0.123),
        3,
      );
    }
    if (depth < 6 && b - a >= 8) {
      let r = cloud.spread.clone();
      let dim = r.x > r.y ? (r.x > r.z ? 0 : 2) : r.y > r.z ? 1 : 2;
      let mid = Math.trunc((a + b) / 2);
      let axis = (p) => {
        return dim == 0 ? p.x : dim == 1 ? p.y : p.z;
      };
      partitionRange(this.points, a, b, (a, b) => {
        return axis(a.p.clone()) < axis(b.p.clone());
      });
      this.partition(a, mid, depth + 1, fork.clone());
      this.partition(mid, b, depth + 1, fork.clone());
      return;
    }
    let m = cloud.mean.clone();
    let branchAxis = m.sub(fork);
    let side = branchAxis
      .cross((Math.abs(branchAxis.unit().z) > 0.86 ? X : Z).clone())
      .unit()
      .scale(this.hedge ? 0.017 : 0.034);
    let normal = branchAxis.cross(side).unit();
    let twig = (p) => {
      return new Vertex(p.clone(), normal.clone(), 0, p.z, color(this.rootTint.clone()), 0, -0.78, 0);
    };
    this.emit(twig(fork.sub(side)), twig(fork.add(side)), twig(m.clone()));
    let density = [
      1.686, 1.552, 1.743, 1.734, 1.664, 1.687, 1.728, 1.591, 1.563, 1.48, 2.261, 1.677, 1.433, 1.174, 0.661, 1.431,
      1.616, 1.556, 2.264, 2.392, 1.214, 0.782,
    ];
    let w = cloud.spread.add(new V(0.017, 0.017, 0.017)).scale(density[this.id]);
    let phase = 2.399963 * a + 0.71 * this.id;
    // Cover the sampled tips with staggered sprays. Each cluster has a
    // pair of hanging side sprays and a smaller sunlit crown. Avoid large
    // closed diamonds against the sky when the crown is viewed edge on.
    const spray = (j, rise, extent) => {
      const angle = phase + j * 2.168;
      const forward = radial(angle);
      const across = radial(angle + 0.5 * Math.PI);
      const middle = forward.scale(j === 2 ? 0.175 : 0.356).add(Z.scale(rise));
      const roll = (j === 2 ? 0.75 : 0.23) + Math.cos(phase * 1.34 + j) * 0.287;
      const up = Z.scale(Math.cos(roll)).sub(forward.scale(Math.sin(roll)));
      const origin = forward.scale(Math.cos(roll)).add(Z.scale(Math.sin(roll)));
      const vertex = (u, v, depth, brightness) => {
        const dir = middle
          .add(across.scale(u * extent))
          .add(up.scale(v * extent))
          .add(origin.scale(depth));
        const p = m.add(new V(dir.x * w.x, dir.y * w.y, dir.z * w.z));
        const n = dir.add(origin.scale(0.41)).add(Z.scale(0.35)).unit();
        const tint = (0.904 + dir.z * 0.121 + 0.06 * Math.sin(6.19 * a + j)) * brightness;
        return new Vertex(p, n, u, v, color(cloud.rgb.scale(tint)), 0, this.leaf, 0);
      };
      const centre = vertex(-0.085, 0.11, 0.42, 0.904);
      const ring = [];
      for (let k = 0; k < 7; ++k) {
        const t = (2 * Math.PI * k) / 7 + phase * 0.871;
        const s = 0.997 + 0.303 * Math.sin(phase + k * 4.19 + j * 2.7);
        const u = s * Math.cos(t);
        const v = s * Math.sin(t);
        ring.push(vertex(u, v, 0.268 * Math.cos(k * 2.16 + angle), 1 + 0.095 * Math.sin(t + phase * 1.7)));
      }
      for (let k = 0; k < 7; ++k) this.emit(centre, ring[k], ring[(k + 1) % 7]);
    };
    spray(0, -0.255, 0.886);
    spray(1, -0.173, 0.836);
    spray(2, 0.445, 0.752);
  }
}

let farCanopyMeshes;
export function farCanopy(g) {
  let meshes = (farCanopyMeshes ??= (() => {
    let result = [];

    for (let i = 0; i >>> 0 < modelCount >>> 0; ++i) {
      result.push(new TreeHull(g.low[i], i).out);
    }
    return result;
  })());
  return meshes;
}
