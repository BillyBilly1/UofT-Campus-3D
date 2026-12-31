import { offLane } from '../streets/survey-cuts.js';
import { group, M, scene } from '../../../engine/geometry/context.js';
import {
  planting,
  Hydrangea,
  Hosta,
  Box,
  Striped,
  Spirea,
  Lily,
  Violet,
  Sedge,
  Yew,
  housesRadial,
  housesPlace,
  GrassA,
  GrassB,
  Clipped,
  Ivy,
} from './house-flora.js';
import { spadina, axis } from '../../../simulation/campus/plan.js';
import { V, duplicate, clamp } from '../../../engine/geometry/math.js';
import { quad, face, PI, rod, tile } from '../core/geometry.js';
import { X, Y, Z } from '../../../simulation/campus/coordinates.js';
import { Random, housesTone, housesWall } from '../buildings/house-joinery.js';
import { Porch } from '../buildings/house-porches.js';
import { lots } from '../buildings/house-lots.js';

export function parcels() {
  group('Willcocks / front gardens and mews');
  planting.length = 0;
  for (let side of [-1, 1]) {
    for (let section of [
      [7.78, 64.305],
      [64.305, 90.974],
      [90.974, spadina - 16],
    ]) {
      let [l, r] = section;
      let a = new V(l, axis(l) + side * 10.25, 0.133),
        b = new V(r, axis(r) + side * 10.25, 0.133);
      let c = new V(r, side * 54.5, 0.133),
        d = new V(l, side * 54.5, 0.133);
      let lawn = new M(0x47582b, -0.693);
      if (side > 0) {
        offLane([a,b,c,d],duplicate(lawn),true);
      } else {
        offLane([d,c,b,a],duplicate(lawn),true);
      }
    }
  }
  offLane([new V(-51,-54,.133),new V(-7.78,-54,.133),new V(-7.78,54,.133),new V(-51,54,.133)],
    new M(0x49592f,-.693));
}

export const Portland = 0;

export const Brick = 1;

export const Limestone = 2;

export const Setts = 3;

export const None = 4;

export const Timber = 5;

export const Iron = 6;

export const LowStone = 7;

export class Style {
  constructor(path = 0, edge = 0, shrub = 0, herb = 0, beds = false) {
    this.path = path;
    this.edge = edge;
    this.shrub = shrub;
    this.herb = herb;
    this.beds = beds;
  }
}

export function scheme(p) {
  switch (p.no) {
    case 101:
      return new Style(Brick, None, Hydrangea, Hosta, true);
    case 99:
      return new Style(Brick, None, Box, Striped, true);
    case 97:
      return new Style(Limestone, LowStone, Spirea, Lily);
    case 95:
      return new Style(Portland, Iron, Box, Hosta);
    case 93:
      return new Style(Setts, None, Hydrangea, Violet, true);
    case 91:
      return new Style(Portland, None, Box, Sedge);
    case 89:
      return new Style(Limestone, None, Spirea, Hosta);
    case 87:
      return new Style(Brick, None, Hydrangea, Striped);
    case 85:
      return new Style(Limestone, LowStone, Spirea, Sedge);
    case 83:
      return new Style(Portland, None, Yew, Lily);
    case 81:
      return new Style(Setts, Iron, Box, Hosta, true);
    case 100:
      return new Style(Brick, Iron, Box, Violet);
    case 98:
      return new Style(Brick, LowStone, Spirea, Striped, true);
    case 96:
      return new Style(Brick, None, Hydrangea, Hosta);
    case 94:
      return new Style(Portland, None, Hydrangea, Hosta, true);
    case 92:
      return new Style(Limestone, None, Box, Striped);
    case 90:
      return new Style(Limestone, LowStone, Box, Violet);
    case 88:
      return new Style(Setts, None, Spirea, Lily);
    case 86:
      return new Style(Brick, Timber, Hydrangea, Sedge, true);
    case 84:
      return new Style(Setts, Iron, Box, Hosta, true);
    case 82:
      return new Style(Portland, None, Hydrangea, Hosta);
    case 80:
      return new Style(Limestone, LowStone, Box, Sedge);
    case 78:
      return new Style(Brick, None, Spirea, Striped);
    case 76:
      return new Style(Portland, None, Hydrangea, Violet);
    case 74:
      return new Style(Limestone, Iron, Box, Striped, true);
    case 592:
      return new Style(Brick, Iron, Hydrangea, Lily, true);
  }
  return new Style(
    p.no % 4 ? Portland : Limestone,
    p.no == 124 ? Timber : None,
    p.no % 3 ? Box : Spirea,
    p.no % 6 ? Hosta : Sedge,
  );
}

export function divider(w, a, b, d, type, seed) {
  if (b - a < 0.171 || type == None) {
    return;
  }
  let r = new Random((4119 + seed) >>> 0);
  if (type == LowStone) {
    for (let x = a; x < b; ) {
      let t = Math.min(b, x + r.sample(0.286, 0.729));
      w.slab(
        x + 0.003,
        t - 0.004,
        d - 0.103,
        d + 0.112,
        0.119,
        r.sample(0.25, 0.324),
        new M(housesTone(0x9b8570, r.sample(0.77, 1.16)), -0.694),
      );
      x = t;
    }
    return;
  }
  let picket = type == Timber;
  let paint = picket ? 0xd0c8b8 : 0x2f3432;
  let h = picket ? 1.026 : seed % 2 ? 0.952 : 1.028;
  w.obstacle(a, b, d - 0.059, d + 0.059);
  let count = Math.max(1, Math.trunc(Math.ceil((b - a) / 1.52)));
  for (let i = 0; i <= count; i++) {
    let x = a + ((b - a) * i) / count;
    w.slab(x - 0.047, x + 0.047, d - 0.046, d + 0.046, 0.126, h + 0.082, new M(paint, 0.139));
    w.slab(x - 0.062, x + 0.062, d - 0.061, d + 0.061, h + 0.066, h + 0.111, new M(housesTone(paint, 1.122), 0.144));
    if (!picket) {
      w.wallEdge(x, d, h + 0.094, h + 0.171, 0.038, new M(0x555344), 6);
    }
  }
  for (let z of [0.296, h - 0.143]) {
    w.slab(a, b, d - 0.024, d + 0.027, z, z + (picket ? 0.082 : 0.041), new M(paint, 0.118));
  }
  let n = Math.max(2, Math.trunc(Math.round((b - a) / (picket ? 0.122 : 0.134))));
  for (let i = 0; i < n; i++) {
    let x = a + ((b - a) * (i + 0.5)) / n;
    if (picket) {
      let top = h + 0.044 - 0.12 * Math.sin(PI * ((((i + 0.5) * count) / n) % 1)) + r.sample(-0.011, 0.011);
      let col = housesTone(paint, r.sample(0.879, 1.074));
      w.slab(x - 0.039, x + 0.039, d + 0.023, d + 0.045, 0.212, top, new M(col));
      let p = w.at(x - 0.039, d + 0.046, top),
        q = w.at(x + 0.039, d + 0.046, top),
        c = w.at(x, d + 0.046, top + 0.063);
      quad(p.clone(), q.clone(), c.clone(), c.clone(), new M(col));
      face(p.clone(), c.sub(p), w.out.scale(-0.021), new M(col));
      face(q.clone(), c.sub(q), w.out.scale(-0.021), new M(col));
    } else {
      w.slab(x - 0.012, x + 0.012, d - 0.011, d + 0.011, 0.209, h, new M(paint, 0.176));
      if (i % 2 == 0) {
        let z = h + 0.089;
        let tip = w.at(x, d, z);
        for (let k = 0; k < 4; k++) {
          let a = w.at(x, d, h).add(housesRadial(PI * k * 0.5).scale(0.028)),
            b = w.at(x, d, h).add(housesRadial(PI * (k + 1) * 0.5).scale(0.028));
          quad(a.clone(), b.clone(), tip.clone(), tip.clone(), new M(0x4e4940, 0.171));
        }
        w.slab(x - 0.024, x + 0.024, d - 0.022, d + 0.022, h - 0.062, h - 0.03, new M(0x494436));
      }
    }
  }
}

export function pot(w, x, d, z, seed, scale = 1) {
  let earth = seed % 3 ? 0x965c42 : 0x46463d;
  let p = w.at(x, d, z);
  let stem = (a, b, r, t, tint) => {
    rod(p.add(Z.scale(a * scale)), p.add(Z.scale(b * scale)), r * scale, new M(tint, 0.08), 12, t * scale);
  };
  stem(0, 0.041, 0.153, 0.155, earth);
  stem(0.039, 0.311, 0.146, 0.226, earth);
  stem(0.287, 0.364, 0.245, 0.238, housesTone(earth, 1.127));
  stem(0.362, 0.37, 0.21, 0.21, 0x49372a);
  housesPlace(
    seed % 3 == 0 ? Violet : seed % 3 == 1 ? Lily : Striped,
    p.add(Z.scale(scale * 0.366)),
    seed * 0.71,
    0.862 * scale,
    0.824 * scale,
  );
}

export function approach(w, centre, width, toe, end, slope, type, seed) {
  if (end <= toe + 0.01) {
    return;
  }
  let r = new Random((seed + 2783) >>> 0);
  let left = centre - width * 0.5;
  let across = type == Brick ? 5 : type == Setts ? 6 : type == Limestone ? 2 : 1;
  let course = type == Brick ? 0.117 : type == Setts ? 0.205 : type == Limestone ? 0.714 : 1.236;
  let count = Math.max(1, Math.trunc(Math.round((end - toe) / course)));
  let pt = (x, u, z) => {
    return w.at(x, toe + (end + slope * (x - centre) - toe) * u, z);
  };
  quad(pt(left, 0, 0.14), pt(left, 1, 0.14), pt(left + width, 1, 0.14), pt(left + width, 0, 0.14), new M(0x6b5a47));
  for (let j = 0; j < count; j++) {
    let stagger = across > 2 && j % 2;
    let lo = (j + 0.003 / course) / count,
      hi = (j + 1 - 0.003 / course) / count;
    for (let i = 0; i < across + Math.trunc(stagger); i++) {
      let x = left + (width * (i - (stagger ? 0.5 : 0))) / across;
      let a = Math.max(left, x) + 0.003,
        b = Math.min(left + width, x + width / across) - 0.003;
      let height = 0.147 + (j + 1 == count ? 0 : r.sample(-0.0021, 0.0041));
      let mat = new M();
      if (type == Brick) {
        mat = new M(housesTone(seed % 2 ? 0x975d46 : 0xa16c52, r.sample(0.84, 1.17)), -0.694);
      }
      if (type == Setts) {
        mat = new M(housesTone(0x907f6d, r.sample(0.82, 1.15)), -0.694);
      }
      if (type == Limestone) {
        mat = tile('bed', 2.6, housesTone(0xd2c5ad, r.sample(0.94, 1.06)));
      }
      if (type == Portland) {
        mat = tile('sidewalk', 2.1, housesTone(0xe2d9cc, r.sample(0.88, 1.09)));
      }
      let u = pt(a, lo, height),
        v = pt(a, hi, height),
        s = pt(b, hi, height),
        t = pt(b, lo, height);
      quad(u.clone(), v.clone(), s.clone(), t.clone(), mat);
      face(v.sub(Z.scale(0.012)), s.sub(v), Z.scale(0.012), new M(type == Brick ? 0x6d402f : 0x655547, -0.694));
      face(s.sub(Z.scale(0.012)), t.sub(s), Z.scale(0.012), new M(type == Brick ? 0x84503b : 0x776758, -0.694));
      if (across <= 2) {
        face(u.sub(Z.scale(0.012)), v.sub(u), Z.scale(0.012), mat);
        face(t.sub(Z.scale(0.012)), u.sub(t), Z.scale(0.012), mat);
      }
    }
  }
}

export function mixTone(a, b, t) {
  let result = 0;
  for (let i of [0, 8, 16]) {
    result += Math.trunc(((a >> i) & 255) * (1 - t) + ((b >> i) & 255) * t + 0.5) << i;
  }
  return result;
}

export class PlotGarden {
  constructor(plot) {
    this.p = plot;
    this.style = scheme(this.p);
    this.t = new Porch(this.p);
    this.w = this.p.facing();
    this.rng = new Random((this.p.no * 37) >>> 0);
    this.width = 0;
    this.c = 0;
    this.gate = 0;
    this.start = 0;
    this.end = 0;
    {
      this.width = this.p.width();
      this.c = this.t.centre;
      this.gate = Math.min(0.675, this.t.half + 0.041);
      this.start = this.t.full ? this.t.deck + 0.076 : this.p.bayOut + 0.041;
      this.end = this.p.limit(this.c, this.p.west() ? 9.836 : 10.25);
    }
  }
  border(u) {
    return this.p.west() ? this.end : this.p.limit(u, 10.25);
  }
  growth(x, d) {
    let inward = this.border(x) - d;
    let distance = Math.abs(x - this.c) - this.gate;
    let edge = Math.min(x, this.width - x, inward, d - this.start, distance);
    let base = this.style.beds ? 0.83 : 0.432;
    let irregular = 0.261 * Math.sin(x * 2.11 + d + this.p.no) + 0.124 * Math.sin(d * 3.57);
    return clamp((edge - base - irregular) * 3.284 + 0.523, 0, 1);
  }
  ground(x, d) {
    let taper = clamp(Math.min(x, this.width - x, this.border(x) - d, Math.abs(x - this.c) - this.gate) * 4.1, 0, 1);
    let z = 0.138 + taper * (0.026 + 0.013 * Math.sin(x * 2.32 + 1.66 * d) + 0.007 * Math.sin(d * 3.54 - 1.09 * x));
    return this.w.at(x, d, z);
  }
  lawn() {
    let step = this.p.simple() ? 0.428 : 0.252;
    let nx = Math.trunc(Math.ceil(this.width / step)),
      ny = Math.max(1, Math.trunc(Math.ceil((this.end - this.start) / step)));
    let front = Array.from({ length: nx + 1 }, () => new V()),
      back = Array.from({ length: nx + 1 }, () => new V());
    for (let j = 0; j <= ny; j++) {
      for (let i = 0; i <= nx; i++) {
        let x = (this.width * (i + (i && i < nx ? this.rng.sample(-0.149, 0.149) : 0))) / nx;
        let d =
          this.start + ((this.border(x) - this.start) * (j + (j && j < ny ? this.rng.sample(-0.149, 0.149) : 0))) / ny;
        let point = this.ground(x, d);
        front[i] = point;
        if (i && j) {
          let turf = (world) => {
            let q = world.sub(this.w.root.clone());
            let x = q.x * this.w.u.x + q.y * this.w.u.y,
              d = q.x * this.w.out.x + q.y * this.w.out.y;
            let patch = 0.112 * Math.sin(4.47 * x + d) + 0.058 * Math.sin(9.2 * x - 5.9 * d);
            let shade = clamp(this.growth(x, d) + patch, 0, 1);
            let green = this.p.no % 4 == 1 ? 0x5d7132 : 0x47652d;
            let soil = this.p.no % 2 ? 0x4a3729 : 0x4c4030;
            let wear = 1 - 0.107 * Math.max(0, 1 - Math.abs(x - this.c - this.gate) * 3.2);
            return housesTone(mixTone(soil, green, shade), wear * (1 + patch * 0.676));
          };
          let first = scene.v.length;
          quad(back[i - 1].clone(), front[i - 1].clone(), point.clone(), back[i].clone(), new M(0x48532c, -0.693));
          for (let k = first; k < scene.v.length; k++) {
            scene.v[k].rgb = turf(scene.v[k].p.clone()) >>> 0;
          }
        }
      }
      [front, back] = [back, front];
    }
    for (let s of [-1, 1]) {
      let a = s < 0 ? 0.07 : this.c + this.gate + 0.104,
        b = s < 0 ? this.c - this.gate - 0.104 : this.width - 0.07;
      if (b - a < 0.66) {
        continue;
      }
      let x = (a + b) * 0.5,
        last = this.border(x);
      if (last - this.start < 0.69) {
        continue;
      }
      let nx = Math.max(1, Math.trunc(Math.round((b - a) / 1.29))),
        ny = Math.max(1, Math.trunc(Math.round((last - this.start) / 1.068)));
      let size = Math.min((b - a) / nx, (last - this.start) / ny);
      for (let i = 0; i < nx; i++) {
        for (let j = 0; j < ny; j++) {
          let u = a + ((b - a) * (i + 0.5)) / nx,
            d = this.start + ((last - this.start) * (j + 0.5)) / ny;
          if (this.growth(u, d) < 0.503) {
            continue;
          }
          housesPlace(
            this.rng.index(2) ? GrassA : GrassB,
            this.ground(u, d),
            this.rng.sample(-0.061, 0.06),
            size,
            this.rng.sample(0.69, 0.86),
          );
        }
      }
      let shortYard = last - this.start < 1.955;
      let front = last - 0.449;
      let back = this.start + 0.481;
      let n = Math.max(2, Math.trunc((b - a) / (this.p.simple() ? 1.36 : 1.047)));
      if (!shortYard) {
        for (let j = 0; j < n; j++) {
          let u = a + ((b - a) * (j + 0.5)) / n;
          let d = back + this.rng.sample(-0.095, 0.126);
          let type = j == 0 && this.p.no % 4 == 1 ? Yew : this.style.shrub;
          let scale = this.rng.sample(0.72, 1.26);
          housesPlace(type, this.ground(u, d), this.rng.sample(0, 6.28), scale, scale * this.rng.sample(0.91, 1.29));
        }
      }
      if (this.p.simple() && this.p.no < 120) {
        continue;
      }
      let trimmed = this.p.no == 101 || this.p.no == 92 || this.p.no == 85 || this.p.no == 100;
      if (trimmed) {
        let height = this.p.no == 101 ? 1.176 : this.p.no == 100 ? 0.716 : this.p.no == 85 ? 0.899 : 0.672;
        let segments = Math.max(2, Math.trunc(Math.round((b - a) / 0.829)));
        let yaw = Math.atan2(this.w.u.y, this.w.u.x);
        for (let j = 0; j < segments; j++) {
          let u = a + ((b - a) * (j + 0.5)) / segments;
          housesPlace(
            Clipped,
            this.ground(u, front),
            yaw,
            (b - a) / (segments * 0.801),
            this.rng.sample(0.914, 1.055) * height,
          );
        }
      }
      n = Math.max(2, Math.trunc((b - a) / 0.591));
      for (let j = 0; j < n; j++) {
        if (!this.style.beds && j % 4 == 1) {
          continue;
        }
        if (trimmed && (j % 2 || shortYard)) {
          continue;
        }
        let u = a + ((b - a) * (j + 0.5)) / n + this.rng.sample(-0.077, 0.084);
        let d = front + this.rng.sample(-0.313, 0.051) - (trimmed ? 0.553 : 0);
        let type = (j + this.p.no) % 4 ? this.style.herb : this.style.beds ? this.style.shrub : Sedge;
        let scale = this.rng.sample(0.593, 1.167);
        housesPlace(type, this.ground(u, d), this.rng.sample(0, 6.28), scale, scale * this.rng.sample(0.78, 1.173));
      }
      if (shortYard || this.p.simple()) {
        continue;
      }
      let outer = s > 0 ? b - 0.401 : a + 0.401,
        inner = s > 0 ? a + 0.386 : b - 0.386;
      for (let d = back + 0.864; d < front - 0.426; d += this.rng.sample(0.645, 1.069)) {
        let kind =
          this.p.no == 99 || this.p.no == 92 || this.p.no == 95
            ? Yew
            : this.rng.index(2)
              ? this.style.shrub
              : this.style.herb;
        let x = outer + this.rng.sample(-0.167, 0.161),
          scale = this.rng.sample(0.72, 1.19);
        if (this.p.no == 99 || this.p.no == 94 || this.p.no == 91) {
          scale *= 1.271;
        }
        housesPlace(kind, this.ground(x, d), this.rng.sample(-3, 3), scale, scale * this.rng.sample(0.89, 1.49));
        if (!this.style.beds || this.rng.sample() < 0.132) {
          continue;
        }
        x = inner + this.rng.sample(-0.019, 0.132);
        housesPlace(
          this.rng.index(2) ? this.style.herb : Sedge,
          this.ground(x, d - 0.028),
          this.rng.sample(0, 6.28),
          this.rng.sample(0.52, 0.944),
          this.rng.sample(0.7, 1.078),
        );
      }
    }
  }
  garden() {
    this.lawn();
    let end = this.p.limit(this.c),
      slope = this.p.limit(this.c + 0.5) - this.p.limit(this.c - 0.5);
    approach(this.w, this.c, this.gate * 2, this.t.toe - 0.092, end, slope, this.style.path, this.p.no);
    let front = this.border(this.c) - 0.148;
    if (this.style.edge != None) {
      divider(this.w, 0.064, this.c - this.gate - 0.073, front, this.style.edge, this.p.no);
      divider(this.w, this.c + this.gate + 0.073, this.width - 0.064, front, this.style.edge, this.p.no);
      for (let i = 0; i < 2; i++) {
        if (this.p.exposed & (1 << i) && this.p.no != 592 && this.p.no != 100) {
          let side = new housesWall(this.w.at(i ? this.width - 0.082 : 0.082, 0, 0), this.w.out.clone());
          divider(side, this.start, front, 0, this.style.edge, this.p.no);
        }
      }
    }
    if (this.p.no == 74 || this.p.no == 81 || this.p.no == 84 || this.p.no == 592) {
      for (let s of [-1, 1]) {
        let x = this.c + (this.gate + 0.305) * s;
        if (x < 0.221 || x > this.width - 0.221) {
          continue;
        }
        pot(this.w, x, this.t.toe + 0.321, 0.157, this.p.no + Math.trunc((s + 1) / 2), 0.934);
      }
    }
    if (this.p.no == 84) {
      for (let y of [15.991, 16.517, 16.787, 17.672, 18.121, 18.432, 19.351, 20.025, 20.831, 21.88]) {
        let slope = 0.857 / 1.74;
        let x = y < 17.18 ? 62.158 - (17.18 - y) * slope : 62.337;
        housesPlace(
          Ivy,
          new V(x, y, 0.116),
          -1.571 - (y < 17.18 ? Math.atan(slope) : 0),
          y < 17.18 ? 0.769 : this.rng.sample(0.83, 1.173),
          this.rng.sample(1.26, 2.37),
        );
        if (y > 17.96) {
          housesPlace(Ivy, new V(x, y, 1.387), -1.571, this.rng.sample(0.92, 1.16), this.rng.sample(1.29, 2.04));
        }
        if (y > 19.15 && y < 21) {
          housesPlace(Ivy, new V(x, y, 3.031), -1.571, 1.068, this.rng.sample(0.961, 2.118));
        }
      }
    }
  }
}

export function gardens() {
  group('Willcocks / graded gardens, masonry and fences');
  for (let p of lots) {
    new PlotGarden(p).garden();
  }
}
