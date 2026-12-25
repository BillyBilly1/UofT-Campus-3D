import { V, duplicate, copySign, clamp, resize, append } from '../../../engine/geometry/math.js';
import {
  diameter,
  BlueSpruce,
  Fir,
  Whip,
  Willow,
  Veteran,
  Budding,
  Plane,
  Broad,
  Oak,
  Crimson,
  Amber,
  Chestnut,
  Norway,
  Sugar,
  Spreading,
  Spring,
  Linden,
  Elm,
  Birch,
  CedarA,
  CedarB,
  modelCount,
  sites,
} from './tree-sites.js';
import { Vertex, VertexBuffer } from '../../../engine/geometry/buffer.js';
import { Z, Y, X } from '../../../simulation/campus/coordinates.js';
import { blendColour } from '../../../modeling/cast/campus/portrait.js';
import { Grove, Tree } from './grove.js';
import { axis as _axis } from '../../../simulation/campus/plan.js';

export const botanyTau = 6.28318530718;

export const golden = 2.39996323;

export const bark = -0.75;

export const blade = -0.76;

export const needle = -0.77;

export const twig = -0.78;

export const cedar = -0.79;

export function botanyRadial(a) {
  return new V(Math.cos(a), Math.sin(a), 0);
}

export function dot(p, q) {
  return p.x * q.x + p.y * q.y + p.z * q.z;
}

export function lerp(a, b, t) {
  return a.add(b.sub(a).scale(t));
}

export function sq(x) {
  return x * x;
}

export function botanyTone(rgb, gain) {
  let channel = (s) => {
    return (Math.min(255, ((((rgb >>> s) & 255) >>> 0) * gain + 0.5) >>> 0) << s) >>> 0;
  };
  return (((channel(16) | channel(8)) >>> 0) | channel(0)) >>> 0;
}

export class Seed {
  constructor(n = 0) {
    this.n = n;
  }
  sample(a = 0, b = 1) {
    this.n ^= (this.n << 13) >>> 0;
    this.n ^= this.n >>> 17;
    this.n ^= (this.n << 5) >>> 0;
    return a + (b - a) * (this.n >>> 8) * (1 / 16777216);
  }
}

// Height, crown reach, lowest major branch, leaf length and width, branch
// counts, leaf pairs per spray, shaded/sunlit foliage and bark.
export class Habit {
  constructor(
    height = 0,
    reach = 0,
    clean = 0,
    length = 0,
    width = 0,
    limbs = 0,
    sprays = 0,
    pairs = 0,
    green = 0,
    fresh = 0,
    wood = 0,
  ) {
    this.height = height;
    this.reach = reach;
    this.clean = clean;
    this.length = length;
    this.width = width;
    this.limbs = limbs;
    this.sprays = sprays;
    this.pairs = pairs;
    this.green = green;
    this.fresh = fresh;
    this.wood = wood;
  }
}

export const habit = [
  new Habit(12.4, 6.12, 2.46, 0.194, 0.171, 11, 5, 5, 0x4a891c, 0x9acb36, 0x746653),
  new Habit(10.7, 5.28, 2.17, 0.163, 0.144, 10, 4, 4, 0x608326, 0xb1bd3a, 0x7b7063),
  new Habit(10.8, 4.94, 2.43, 0.181, 0.158, 10, 5, 5, 0x682b31, 0xa2592e, 0x6e574b),
  new Habit(10.9, 4.57, 2.55, 0.169, 0.148, 10, 5, 5, 0x508a22, 0xa7d336, 0x80715c),
  new Habit(15.4, 5.93, 3.04, 0.171, 0.141, 12, 5, 6, 0x5c8422, 0xb2d737, 0x6b5948),
  new Habit(14.6, 6.4, 2.87, 0.211, 0.103, 12, 5, 6, 0x51832c, 0x9abc39, 0x705c49),
  new Habit(13.9, 5.95, 3.01, 0.21, 0.165, 11, 5, 5, 0x637c25, 0xb5c948, 0x958a70),
  new Habit(14.2, 5.63, 3.27, 0.188, 0.154, 10, 5, 5, 0x4c7727, 0x9ebe44, 0x807662),
  new Habit(8.8, 3.46, 2.51, 0.137, 0.101, 8, 4, 4, 0x6a882b, 0xb8cc45, 0x88745c),
  new Habit(5.0, 1.59, 1.66, 0.115, 0.081, 6, 3, 3, 0x648933, 0xb1c849, 0x84705c),
  new Habit(12.8, 3.21, 0.63, 0.103, 0.041, 20, 0, 0, 0x2d4441, 0x728482, 0x716259),
  new Habit(16.3, 3.66, 3.21, 0.109, 0.044, 22, 0, 0, 0x2a391c, 0x696e32, 0x8c736d),
  new Habit(16.3, 7.92, 3.72, 0.188, 0.069, 12, 4, 5, 0x4b8721, 0x92b637, 0x765e4f),
  new Habit(11.7, 5.46, 2.45, 0.138, 0.094, 11, 4, 3, 0x697526, 0xb18a3c, 0x7b695c),
  new Habit(13.9, 6.26, 3.15, 0.072, 0.044, 12, 5, 1, 0x658241, 0xa5b34c, 0x685d4c),
  new Habit(16.4, 6.97, 3.22, 0.182, 0.128, 12, 5, 5, 0x4d651a, 0x8faa39, 0x493d34),
  new Habit(9.1, 3.39, 2.28, 0.145, 0.117, 9, 4, 4, 0xb88c30, 0xe5c745, 0x71604f),
  new Habit(11.9, 6.34, 2.27, 0.171, 0.146, 11, 5, 4, 0x668b22, 0xc6d639, 0x695a49),
  new Habit(1.8, 0.45, 0.06, 0.098, 0.031, 0, 0, 0, 0x214016, 0x638338, 0x4f4033),
  new Habit(1.7, 0.46, 0.08, 0.099, 0.029, 0, 0, 0, 0x213b1c, 0x648337, 0x5b4835),
  new Habit(9.2, 2.63, 3.45, 0.141, 0.106, 10, 4, 4, 0x468221, 0xb3cf44, 0x776954),
  new Habit(17.8, 8.48, 3.38, 0.132, 0.11, 13, 4, 2, 0x68872a, 0x9dbb51, 0x645956),
];

export class Specimen {
  constructor(out, k, simple) {
    this.mesh = out;
    this.kind = k;
    this.h = duplicate(habit[k]);
    this.low = simple;
    this.radius = 0.005 * diameter[k];
    this.phase = golden * k;
    this.wall = 1e3;
    this.rng = new Seed((483503 + (Math.imul(39179, k >>> 0) >>> 0)) >>> 0);
    this.detail = new Seed((97101 + (Math.imul(991, k >>> 0) >>> 0)) >>> 0);
    {
    }
  }
  alongWall() {
    return this.wall < 10;
  }
  veranda(limit) {
    this.wall = limit;
    this.h.clean = Math.max(this.h.clean, 2.72);
    this.h.limbs -= 1;
    this.h.reach *= 0.854;
  }
  turn(branch, next) {
    if (!this.alongWall() || next.y < this.wall - 0.31) {
      return next;
    }
    let over = next.y - (this.wall - 0.31);
    next.y = this.wall - 0.31 + (0.176 * over) / (over + 0.176);
    next.x += copySign(0.487 * over, next.x - branch.x);
    next.z += 0.231 * over;
    return next;
  }
  fan(a) {
    if (!this.alongWall()) {
      return a;
    }
    let turn = a / botanyTau;
    return -0.087 - (turn - Math.floor(turn)) * 2.95;
  }
  static vert(p, n, rgb, g, u = 0, v = 0) {
    return new Vertex(p.clone(), n.clone(), u, v, rgb, 0, g, 0);
  }
  tri(a, b, c) {
    let cr = b.p.sub(a.p.clone()).cross(c.p.sub(a.p.clone()));
    if (dot(cr.clone(), cr.clone()) < 1e-17) {
      return;
    }
    this.mesh.push(a);
    this.mesh.push(b);
    this.mesh.push(c);
  }
  flat(a, b, c, color, tag) {
    let n = b.sub(a).cross(c.sub(a)).unit();
    this.tri(
      Specimen.vert(a.clone(), n.clone(), color, tag, 0, 0),
      Specimen.vert(b.clone(), n.clone(), color, tag, -1, 0.43),
      Specimen.vert(c.clone(), n.clone(), color, tag, 0, 1),
    );
  }
  quad(a, b, c, d) {
    this.tri(duplicate(a), duplicate(b), duplicate(c));
    this.tri(duplicate(c), duplicate(d), duplicate(a));
  }
  shaft(z) {
    let t = z / this.h.height;
    let bend =
      this.kind >>> 0 == BlueSpruce >>> 0 || this.kind >>> 0 == Fir >>> 0
        ? 0.03
        : this.kind >>> 0 == Whip >>> 0
          ? 0.038
          : this.kind >>> 0 == Willow >>> 0
            ? 0.15
            : 0.098;
    if (this.kind >>> 0 == Veteran >>> 0) {
      let arc = clamp(z * 0.18, 0, 1);
      return new V((0.13 - 0.23 * arc) * z + 0.123 * Math.sin(0.29 * z), 0.064 * z + 0.103 * Math.sin(0.79 * z), z);
    }
    if (this.alongWall()) {
      if (this.kind >>> 0 == Whip >>> 0) {
        let up = Math.max(0, z - 1.42);
        return new V(0.013 * Math.sin(z * 1.813) + 0.011 * up, 0.014 * Math.sin(1.232 * z) - 0.137 * up, z);
      }
      let t = clamp(z * 0.592, 0, 1);
      let shoulder = t * t * (3 - 2 * t);
      let lean = this.wall < 0 ? 0.22 * z + 0.257 * shoulder : 0.067 * z;
      return new V(Math.sin(this.phase + 0.441 * z) * 0.052 * z, 0.028 * Math.sin(1.981 * z) - lean, z);
    }
    return Z.scale(z)
      .add(
        botanyRadial(this.phase)
          .scale(0.49 + 0.33 * Math.sin(7 * t))
          .add(botanyRadial(this.phase + 1.8).scale(0.39 * Math.sin(z * 0.79 + 2)))
          .scale(bend * z),
      )
      .add(botanyRadial(this.phase + 4.7).scale(0.075 * this.radius * Math.sin(z * 3.3)));
  }
  girth(a, z) {
    let twist = a + 0.027 * Math.sin(2 * z + this.phase) + 0.028 * z;
    let flute =
      0.046 * Math.sin(twist * 7 + this.phase) +
      0.021 * Math.sin(twist * 11 - 0.6 * z) +
      0.022 * Math.sin(19 * twist + this.phase);
    if (this.kind >>> 0 == Budding >>> 0) {
      flute *= 0.336;
    }
    let toe = 0.27 + 0.42 * Math.pow(0.5 + 0.5 * Math.cos(7 * twist + this.phase), 3);
    let spread = toe * Math.exp(-Math.max(z, 0) / (0.13 + this.radius * 0.93));
    if (this.kind >>> 0 == Veteran >>> 0) {
      let u = Math.max(0, z);
      let flare = Math.pow(0.5 + 0.5 * Math.cos(7 * twist + this.phase), 4);
      spread = 0.273 * Math.exp(-u / 0.413) + 0.473 * flare * Math.exp(-u / 0.335);
    }
    let upper = clamp((z - this.h.clean * 0.92) / (this.h.height * 0.85 - this.h.clean * 0.92), 0, 1);
    let taper = 1 - 0.88 * upper;
    return this.radius * taper * (1 + spread + flute - 0.023 * Math.min(3, z - 1.3));
  }
  trunkPoint(a, z, lift = 0) {
    return this.shaft(z).add(botanyRadial(a).scale(this.girth(a, z) + lift));
  }
  trunk() {
    let evergreen = this.kind >>> 0 == Fir >>> 0 || this.kind >>> 0 == BlueSpruce >>> 0;
    let top = this.h.height * (evergreen ? 0.99 : 0.841);
    let around = this.low
      ? 10
      : this.kind >>> 0 == Willow >>> 0
        ? 112
        : this.radius > 0.2
          ? 76
          : this.radius > 0.1
            ? 64
            : 36;
    let rows = this.low
      ? 12
      : this.kind >>> 0 == Willow >>> 0
        ? 68
        : this.radius > 0.2
          ? 58
          : this.radius > 0.1
            ? 52
            : 34;
    if (this.kind >>> 0 == Veteran >>> 0) {
      around = this.low ? 31 : 181;
      rows = this.low ? 34 : 108;
    }
    if (this.kind >>> 0 == Budding >>> 0) {
      rows = this.low ? 32 : 103;
      if (this.low) {
        around = 15;
      }
    }
    class Knot {
      constructor(ridge = 0, groove = 0, tint = 0, skin = 0, p = new V()) {
        this.ridge = ridge;
        this.groove = groove;
        this.tint = tint;
        this.skin = skin;
        this.p = p;
      }
    }
    let relief = Array.from({ length: around * (rows + 1) }, () => new Knot());
    let node = (i, j) => {
      return relief[j * around + ((i + around) % around)];
    };
    let height = (j) => {
      let t = j / rows;
      if (this.kind >>> 0 == Veteran >>> 0) {
        if (t < 0.79) {
          return -0.105 + 5.54 * t;
        }
        return 4.2716 + ((top - 4.2716) * (t - 0.79)) / 0.21;
      }
      if (this.kind >>> 0 == Budding >>> 0) {
        if (t < 0.762) {
          return -0.105 + 4.72 * t;
        }
        return 3.49164 + ((top - 3.49164) * (t - 0.762)) / 0.238;
      }
      return -0.105 + (top + 0.105) * Math.pow(t, 1.92);
    };
    let scales =
      this.kind >>> 0 == Plane >>> 0 || this.kind >>> 0 == Broad >>> 0 || this.kind >>> 0 == Budding >>> 0 || evergreen;
    if (!this.low && this.radius > 0.05) {
      let growth = new Seed(((Math.imul(235173, this.kind >>> 0) >>> 0) + 3145197) >>> 0);
      let count =
        this.kind >>> 0 == Veteran >>> 0
          ? 1167
          : this.kind >>> 0 == Willow >>> 0
            ? 734
            : scales
              ? 327
              : this.radius > 0.14
                ? 364
                : 203;
      for (let k = 0; k < count; k++) {
        let a = growth.sample(0, botanyTau),
          z = growth.sample(0.013, Math.min(top, 5.72));
        let half = growth.sample(0.084, scales ? 0.215 : this.kind >>> 0 == Willow >>> 0 ? 0.465 : 0.366);
        let drift = growth.sample(-0.044, 0.044),
          buckle = growth.sample(-0.013, 0.013);
        let width = growth.sample(0.014, scales ? 0.068 : this.kind >>> 0 == Willow >>> 0 ? 0.058 : 0.036);
        let ridge = growth.sample(0.0027, 0.0097) * (this.kind >>> 0 == Willow >>> 0 ? 1.66 : scales ? 0.44 : 0.87);
        let value = growth.sample(-0.119, scales ? 0.227 : 0.107);
        let reach = Math.trunc(Math.ceil((width * 1.4 * around) / (botanyTau * this.radius))) + 1;
        for (let j = 0; j <= rows; j++) {
          let t = (height(j) - z) / half;
          if (t <= -1 || t >= 1) {
            continue;
          }
          let centre = (a + (t * drift + buckle * Math.sin(t * 4.7)) / this.radius) * (around / botanyTau);
          let scale = width * (1 - 0.62 * t * t);
          let start = Math.trunc(Math.floor(centre));
          for (let i = start - reach; i <= start + reach; i++) {
            let d = (Math.abs(i - centre) * ((botanyTau * this.radius) / around)) / scale;
            if (d >= 1.4) {
              continue;
            }
            let edge = 1 - t * t,
              depth = ridge * edge;
            let bulge = depth * Math.max(0, 1 - d * d);
            let fissure = 0.54 * depth * Math.max(0, 1 - Math.abs(d - 1) * 2.5);
            let f = node(i, j);
            f.groove = Math.max(f.groove, fissure);
            if (bulge > f.ridge) {
              f.ridge = bulge;
              f.tint = value * edge;
            }
          }
        }
      }
    }
    if (this.kind >>> 0 == Veteran >>> 0) {
      let years = new Seed(9338157);
      for (let k = 0; k < 57; k++) {
        let a = (botanyTau * (k + years.sample(-0.23, 0.23))) / 57;
        let curvature = years.sample(-0.083, 0.053),
          period = years.sample(2.12, 7.11),
          shift = years.sample(0, botanyTau);
        let width = years.sample(0.028, 0.056),
          ridge = years.sample(0.004, 0.014);
        let nextBreak = years.sample(0.034, 0.385),
          shade = years.sample(-0.073, 0.042);
        for (let j = 0; j <= rows; j++) {
          let z = height(j);
          if (z > 7.1) {
            break;
          }
          let decay = Math.min(1, (7.1 - z) * 0.53);
          let chip = z > nextBreak;
          if (chip) {
            nextBreak = z + years.sample(0.107, 0.48);
            shade = years.sample(-0.108, 0.093);
          }
          let bend = a + z * curvature + 0.045 * Math.sin(z * period + shift) + 0.013 * Math.sin(z * 19.1 + shift);
          let first = Math.trunc(Math.floor((bend * around) / botanyTau));
          let span = this.low ? 1 : 4;
          for (let i = first - span; i <= first + span; i++) {
            let d = Math.abs(bend - (i * botanyTau) / around) / width;
            if (d > 1.16) {
              continue;
            }
            let f = node(i, j);
            let trench = Math.max(0, 1 - Math.abs(0.876 - d) * 3.12);
            let scale = ridge * decay * (chip ? 0.39 : 1);
            f.groove = Math.max(f.groove, decay * (0.011 * trench + (chip ? 0.005 : 0)));
            f.tint += decay * (shade * (1 - d * 0.74) - trench * 0.157 + (chip ? -0.156 : 0.019));
            f.ridge = Math.max(f.ridge, scale * Math.max(0, 1 - d * d * 0.86));
          }
        }
      }
    }
    if (this.kind >>> 0 == Budding >>> 0) {
      let scab = new Seed(0x7a6c0189);
      for (let f of relief) {
        f.skin = 0xd1d1b4;
      }
      for (let k = 0; k < 126; k++) {
        let arc = scab.sample(0, botanyTau),
          cz = scab.sample(0.11, 5.49),
          h = scab.sample(0.076, 0.48),
          w = scab.sample(0.045, 0.147);
        let spin = scab.sample(-0.173, 0.184),
          wave = scab.sample(0, botanyTau);
        let color = (scab.sample() < 0.44 ? 0x8b8e72 : scab.sample() < 0.54 ? 0x686553 : 0x9f9c7c) >>> 0;
        for (let j = 0; j <= rows; j++) {
          let v = (height(j) - cz) / h;
          if (Math.abs(v) > 1.14) {
            continue;
          }
          for (let i = 0; i < around; i++) {
            let a = (i * botanyTau) / around;
            let d = a - arc + spin * v - Math.round((a - arc + spin * v) / botanyTau) * botanyTau;
            let u = (this.radius * d) / w;
            if (Math.abs(u) > 1.46) {
              continue;
            }
            let border = 1 + 0.139 * Math.sin(4 * u + 7.63 * v + wave) + 0.091 * Math.cos(15.3 * u - 9.23 * v);
            let depth = border - u * u - v * v;
            if (depth < 0) {
              continue;
            }
            let f = node(i, j);
            f.skin = botanyTone(color, 0.93 + 0.149 * Math.cos(2.62 * v + wave));
            f.ridge += 0.0017 + 0.0041 * Math.max(0, 1 - depth * 2.01);
            if (depth < 0.18) {
              f.tint -= 0.158;
            }
          }
        }
      }
    }
    for (let j = 0; j <= rows; j++) {
      let z = height(j);
      for (let i = 0; i < around; i++) {
        let a = (i * botanyTau) / around;
        let f = node(i, j);
        let lens = clamp(1 - z / 6.8, 0, 1);
        let ridges = Math.sin(a * Math.round(around * 0.304) + 0.81 * Math.sin(7 * a + z * 2.46) + 0.76 * z);
        let waviness = this.low ? 0 : this.radius * lens * (scales ? 0.006 : 0.019) * ridges;
        if (!this.low && this.radius > 0.131 && this.kind >>> 0 != Budding >>> 0) {
          let sweep = a + 0.037 * Math.sin(z * 1.86 + this.phase) + 0.016 * z;
          waviness += this.radius * lens * 0.013 * Math.cos(13 * sweep - this.phase);
        }
        f.p = this.trunkPoint(a, z, f.ridge - f.groove + waviness);
      }
    }
    let prev = Array.from({ length: around + 1 }, () => new Vertex()),
      next = Array.from({ length: around + 1 }, () => new Vertex());
    for (let j = 0; j <= rows; j++) {
      let z = height(j);
      for (let i = 0; i <= around; i++) {
        let a = (i * botanyTau) / around;
        let f = node(i, j);
        let tangent = node(i + 1, j).p.sub(node(i - 1, j).p.clone());
        let rise = node(i, Math.min(rows, j + 1)).p.sub(node(i, Math.max(0, j - 1)).p.clone());
        let n = tangent.cross(rise).unit();
        let value = 0.948 + 0.063 * Math.cos(a * 11 + this.phase + z * 0.43) + 0.038 * Math.cos(a * 7 - z * 0.72);
        value += f.tint + 5.71 * f.ridge - 23.8 * f.groove - 0.24 * Math.exp(-z * 3.27);
        let skin = this.h.wood;
        if (this.kind >>> 0 != Budding >>> 0 && this.kind >>> 0 != Whip >>> 0) {
          let streak = Math.sin(5 * a + 0.37 * z + 0.77 * Math.sin(4 * a + z * 0.74) + this.phase);
          let pale = clamp(0.179 + 0.074 * streak + 0.074 * Math.cos(3 * a - this.phase + z * 0.887), 0.041, 0.321);
          skin = blendColour(this.h.wood | 0, this.kind >>> 0 == Oak >>> 0 ? 0x585451 : 0x777876, pale) >>> 0;
          let patch = Math.sin(a * 7 + 0.65 * Math.sin(z * 3) + this.phase) + 0.54 * Math.cos(5 * a - z * 3.43);
          let damp = clamp((patch - 0.46) * 0.224, 0, 0.245) * clamp(1.93 - z * 1.78, 0, 1);
          skin = blendColour(skin | 0, 0x53603b, damp) >>> 0;
          value += 0.045 * streak - 0.057 * Math.exp(-2.17 * z);
        }
        if (this.kind >>> 0 == Budding >>> 0) {
          let fresh = clamp(1.31 - z * 0.081, 0, 1);
          if (z < 5.41) {
            skin = f.skin;
          } else {
            skin = 0x9c947f;
          }
          value *= 0.95 + 0.067 * fresh;
        }
        next[i] = Specimen.vert(f.p.clone(), n.clone(), botanyTone(skin, value), bark, a * this.radius, z);
        if (i && j) {
          this.quad(duplicate(prev[i - 1]), duplicate(prev[i]), duplicate(next[i]), duplicate(next[i - 1]));
        }
      }
      [prev, next] = [next, prev];
    }
    if (this.kind >>> 0 == Veteran >>> 0) {
      if (!this.low) {
        let lift = new Seed(598351);
        for (let i = 0; i < 762; i++) {
          let c = Math.trunc(lift.sample(0, around)),
            j = Math.trunc(lift.sample(3, 84)),
            wide = lift.sample() < 0.42 ? 1 : 2;
          let reach = Math.trunc(lift.sample(2, 7));
          let depth = lift.sample(0.005, 0.012),
            slant = lift.sample(-0.022, 0.024);
          let outer = botanyTone(this.h.wood, lift.sample(0.844, 1.18));
          let outward = botanyRadial((botanyTau * (c + 0.5 * wide)) / around);
          let aa = node(c, j).p.clone(),
            bb = node(c + wide, j).p.clone(),
            pa = aa.clone(),
            pb = bb.clone();
          for (let k = 1; k <= reach; k++) {
            let a = node(c, j + k).p.clone(),
              b = node(c + wide, j + k).p.clone();
            let turn = k / reach;
            let shift = outward.scale(depth * Math.sqrt(turn));
            let l = lerp(a.clone(), b.clone(), 0.118 + 0.097 * Math.cos(i + 1.4 * k)).add(shift);
            let r = lerp(a.clone(), b.clone(), 0.854 + 0.088 * Math.sin(2.73 * i + k)).add(shift.scale(1.28));
            if (k == reach) {
              l.z += slant;
              r.z -= 0.48 * slant;
            }
            this.flat(pa.clone(), pb.clone(), r.clone(), outer, bark);
            this.flat(r.clone(), l.clone(), pa.clone(), outer, bark);
            this.flat(aa.clone(), pa.clone(), l.clone(), 0x483b34, bark);
            this.flat(l.clone(), a.clone(), aa.clone(), 0x453c35, bark);
            this.flat(pb.clone(), bb.clone(), b.clone(), 0x51433a, bark);
            this.flat(b.clone(), r.clone(), pb.clone(), 0x443a31, bark);
            if (k == reach) {
              this.flat(l.clone(), r.clone(), b.clone(), 0x4f453d, bark);
              this.flat(b.clone(), a.clone(), l.clone(), 0x5b5044, bark);
            }
            pa = l;
            pb = r;
            aa = a;
            bb = b;
          }
        }
      }
      let mulch = new Seed(231514);
      let n = this.low ? 27 : 61;
      for (let k = 0; k < n; k++) {
        let soil = (i, j) => {
          let t = (i * botanyTau) / n,
            a = (j + 0.03) / 6.03;
          let r = 0.319 + a * (0.69 + 0.047 * Math.sin(7 * t + 1.3) + 0.039 * Math.cos(13 * t));
          let z =
            0.058 -
            0.021 * a -
            0.101 * Math.pow(a, 5) +
            0.008 * Math.sin(t * 7 + 1.3) +
            0.004 * Math.sin(13 * t + 3.4 * j);
          return botanyRadial(t).scale(r).add(Z.scale(z));
        };
        for (let j = 0; j < 6; j++) {
          let a = soil(k, j),
            b = soil(k, j + 1),
            c = soil(k + 1, j + 1),
            d = soil(k + 1, j);
          let tint = botanyTone(0x594331, mulch.sample(0.71, 1.21));
          this.flat(a.clone(), b.clone(), c.clone(), tint, -0.693);
          this.flat(c.clone(), d.clone(), a.clone(), tint, -0.693);
          if (j < 2 || j >= 5) {
            continue;
          }
          for (let q = 0; q < (this.low ? 1 : 5); q++) {
            let v = mulch.sample(0.08, 0.92),
              u = mulch.sample(0.02, 0.97);
            let p = (
              u > v
                ? a
                    .scale(1 - u)
                    .add(b.scale(u - v))
                    .add(c.scale(v))
                : a
                    .scale(1 - v)
                    .add(d.scale(v - u))
                    .add(c.scale(u))
            ).add(Z.scale(0.003));
            let x = botanyRadial(mulch.sample(0, botanyTau)).scale(mulch.sample(0.009, 0.031)),
              y = x.cross(Z).scale(mulch.sample(0.23, 0.91));
            let chip = botanyTone((q % 4 ? 0x896342 : 0xab945a) >>> 0, mulch.sample(0.59, 1.28));
            this.flat(p.sub(x), p.add(x), p.sub(y).add(Z.scale(0.004)), chip, -0.693);
            this.flat(p.add(x), p.sub(x), p.add(y).add(Z.scale(0.007)), chip, -0.693);
          }
        }
      }
      return;
    }
    if (this.kind >>> 0 == Budding >>> 0) {
      for (let i = 0; i < 5; i++) {
        let a = this.phase + i * golden,
          z = 1.291 + i * 0.523;
        let dir = botanyRadial(a)
          .add(Z.scale(0.35 + 0.25 * Math.sin(4 * a)))
          .unit();
        this.stump(this.trunkPoint(a, z, -0.027), dir.clone(), 0.017 + 0.003 * Math.cos(i * 3.1));
      }
    }
    for (let i = 0; i < 7; i++) {
      let a = (botanyTau * i - this.phase) / 7 + 0.08 * Math.sin(this.phase + 5 * i),
        r = this.radius * this.detail.sample(1.9, 3.33);
      let d = botanyRadial(a),
        e = botanyRadial(a + 1.57);
      let path = [
        d.scale(this.radius * 0.73).add(Z.scale(this.radius * 1.56)),
        d.scale(this.radius * 1.04).add(Z.scale(this.radius * 0.6)),
        d.scale(this.radius * 1.42).add(Z.scale(0.13 * this.radius)),
        d
          .scale(r * 0.86)
          .add(e.scale(this.detail.sample(-0.08, 0.08)))
          .sub(Z.scale(0.036 + 0.094 * this.radius)),
        d
          .scale(r)
          .add(e.scale(this.detail.sample(-0.13, 0.13)))
          .sub(Z.scale(0.083 + 0.23 * this.radius)),
      ];
      this.tube(path, this.radius * 0.43, this.radius * 0.047, this.low ? 4 : 8, botanyTone(this.h.wood, 0.91), bark);
    }
  }
  stump(p, dir, r) {
    let end = p.add(dir.scale(r * 2.21)),
      u = dir.cross(Z).unit(),
      v = dir.cross(u).unit();
    this.tube([p.clone(), end.clone()], r * 1.21, r, this.low ? 5 : 12, this.h.wood, bark);
    if (this.low) {
      return;
    }
    let centre = end.add(dir.scale(0.0005));
    for (let i = 0; i < 13; i++) {
      let at = (k, s) => {
        let a = (botanyTau * k) / 13;
        return centre.add(
          u
            .scale(Math.cos(a))
            .add(v.scale(Math.sin(a)))
            .scale(r * s),
        );
      };
      let a = at(i, 1),
        b = at(i + 1, 1),
        c = at(i, 0.71),
        d = at(i + 1, 0.71);
      this.flat(a.clone(), b.clone(), c.clone(), 0x534238, bark);
      this.flat(b.clone(), d.clone(), c.clone(), 0x634e40, bark);
      this.flat(c.clone(), d.clone(), centre.clone(), 0x8a7057, bark);
    }
  }
  leaf(base, dir, length, width, roll, rgb, lobed, tag = blade, occluded = false) {
    let axis = dir.unit(),
      u = axis.cross((Math.abs(axis.z) > 0.94 ? Y : Z).clone()).unit();
    let normal = axis.cross(u);
    let transverse = u.scale(Math.cos(roll)).add(normal.scale(Math.sin(roll)));
    normal = axis.cross(transverse);
    let fold = this.detail.sample(-0.24, 0.37),
      mid = this.detail.sample(0.34, 0.55);
    if (occluded) {
      return;
    }
    let point = base.add(axis.scale(length));
    if (!this.low && base.z < 4.942 && length > 0.105) {
      let stalk = axis.scale(length * 0.095);
      let margin = transverse.scale(0.0012);
      this.flat(base.sub(margin), base.add(margin), base.add(stalk.scale(1.38)), 0x72602e, twig);
      base = base.add(stalk);
    }
    let edge = (x, y) => {
      let depth = Math.abs(x) * width * 0.5;
      let curl = (0.061 + 0.034 * roll) * length * 4 * y * (1 - y);
      let p = lerp(base.clone(), point.clone(), y)
        .add(transverse.scale(width * 0.5 * x))
        .add(normal.scale(fold * depth + curl));
      return Specimen.vert(
        p.clone(),
        normal
          .add(transverse.scale(-x * fold))
          .add(axis.scale((y - 0.5) * 0.17))
          .unit(),
        botanyTone(rgb, 0.86 + 0.22 * y),
        tag,
        x,
        y,
      );
    };
    let a = edge(0, 0),
      e = edge(0, 1);
    for (let sign of [-1, 1]) {
      let b = edge(sign, mid);
      if (!lobed) {
        if (this.low || base.z > 5.087) {
          this.tri(duplicate(a), duplicate(b), duplicate(e));
        } else {
          let c = edge(0.63 * sign, 0.218),
            d = edge(0.74 * sign, 0.751);
          this.tri(duplicate(a), duplicate(c), duplicate(b));
          this.tri(duplicate(a), duplicate(b), duplicate(d));
          this.tri(duplicate(a), duplicate(d), duplicate(e));
        }
      } else {
        let c = edge(0.47 * sign, mid + 0.029),
          d = edge(0.86 * sign, 0.721);
        let notch = edge(0.239 * sign, 0.671);
        this.tri(duplicate(a), duplicate(b), duplicate(c));
        this.tri(duplicate(a), duplicate(c), duplicate(notch));
        this.tri(duplicate(c), duplicate(d), duplicate(notch));
        this.tri(duplicate(a), duplicate(notch), duplicate(e));
      }
    }
  }
  shoot(a, b, opposite) {
    let early = this.detail.sample(),
      light = clamp(0.2 + (0.51 * b.z) / this.h.height + this.detail.sample(-0.33, 0.32), 0.13, 1.2);
    let freshCut = clamp(0.679 + 0.126 * (1 - b.z / this.h.height) - 0.127 * light, 0.462, 0.807);
    let leafColor = early > freshCut ? this.h.fresh : this.h.green;
    if (this.kind >>> 0 != Crimson >>> 0 && this.kind >>> 0 != Amber >>> 0) {
      let shade = clamp(
        0.237 + 0.136 * (1 - b.z / this.h.height) + 0.068 * Math.cos(b.x * 1.61 + b.y * 0.68),
        0.16,
        0.478,
      );
      let young = early > freshCut;
      let accent = young ? 0x6e8849 : 0x314c38;
      leafColor = blendColour(leafColor | 0, accent, shade + (young ? 0.073 : 0.034)) >>> 0;
      let inner = clamp((0.72 - b.z / this.h.height) * 0.184 + 0.064 * Math.cos(b.y + b.x * 1.34), 0, 0.164);
      leafColor = blendColour(leafColor | 0, 0x3e6033, inner) >>> 0;
    }
    let dir = b.sub(a).unit();
    let lateral = dir.cross((Math.abs(dir.z) > 0.93 ? Y : Z).clone()).unit(),
      cross = dir.cross(lateral);
    let angle = this.detail.sample(0, botanyTau);
    let q = lateral.scale(this.low ? 0.014 : 0.0046);
    this.flat(a.sub(q), a.add(q), b.clone(), this.h.wood, twig);
    if (!this.low) {
      q = cross.scale(0.004);
      this.flat(a.sub(q), a.add(q), b.clone(), this.h.wood, twig);
    }
    let count = this.low ? Math.min(2, this.h.pairs) : this.h.pairs;
    if (this.kind >>> 0 == Budding >>> 0 && this.detail.sample() < 0.614) {
      return;
    }
    if (this.kind >>> 0 == Veteran >>> 0 && this.detail.sample() < 0.397) {
      return;
    }
    for (let i = 0; i < count; i++) {
      let f = 0.24 + (0.76 * (i + 1)) / count;
      let p = lerp(a.clone(), b.clone(), f);
      let ang = angle + i * (opposite ? 1.570796 : golden) + this.detail.sample(-0.3, 0.3);
      let radial = lateral.scale(Math.cos(ang)).add(cross.scale(Math.sin(ang)));
      let number = this.kind >>> 0 == Chestnut >>> 0 && !this.low ? 5 : 2;
      if (number == 5 && i % 2) {
        continue;
      }
      for (let j = 0; j < number; j++) {
        let hand = j ? 1 : -1;
        let spread = this.detail.sample(0.44, 1.3);
        let aim = dir
          .scale(spread)
          .add(radial.scale(hand))
          .add(Z.scale(this.detail.sample(-0.78, 0.22)));
        if (number == 5) {
          aim = dir
            .scale(0.64)
            .add(radial.scale(j * 0.44 - 0.88))
            .add(Z.scale(this.detail.sample(-0.42, -0.09)));
        }
        let gain = this.detail.sample(0.856, 1.129) * (0.709 + light * 0.391);
        let scale = [
          2.85, 2.67, 2.75, 2.83, 3.116, 3.334, 2.91, 2.941, 2.59, 2.0, 1, 1, 3.58, 2.43, 2.712, 3.093, 2.58, 2.786, 1,
          1, 1.985, 2.179,
        ];
        let size = this.detail.sample(0.72, 1.197) * (this.low ? scale[this.kind] : 0.958);
        let lobed =
          !this.low &&
          (this.kind >>> 0 == Norway >>> 0 ||
            this.kind >>> 0 == Crimson >>> 0 ||
            this.kind >>> 0 == Sugar >>> 0 ||
            this.kind >>> 0 == Plane >>> 0 ||
            this.kind >>> 0 == Broad >>> 0 ||
            this.kind >>> 0 == Spreading >>> 0) &&
          p.z < 5.29 &&
          this.detail.sample() > (this.kind >>> 0 == Spreading >>> 0 ? 0.17 : 0.49);
        let crown = !this.low && count >= 4 && p.z > 5.388;
        let hide = crown && i == 0;
        if (crown) {
          size *= this.kind >>> 0 == Chestnut >>> 0 ? 1.214 : 1.123;
        }
        this.leaf(
          p.clone(),
          aim.clone(),
          this.h.length * size,
          this.h.width * size,
          this.detail.sample(-0.86, 0.86),
          botanyTone(leafColor, gain),
          lobed,
          blade,
          hide,
        );
      }
    }
  }
  curtain(p, length) {
    let stems = this.low ? 2 : 4;
    for (let k = 0; k < stems; k++) {
      let a = this.detail.sample(0, botanyTau),
        f = this.detail.sample(0.67, 1.23);
      let north = p.x * Math.sin(5.24) + p.y * Math.cos(5.24);
      let clearance = 2.62 + 1.38 * clamp((north - 0.24) / 1.64, 0, 1);
      let reach = Math.min(length * f, Math.max(0.27, p.z - clearance));
      let last = p.clone(),
        side = botanyRadial(a),
        out = side.cross(Z);
      let n = this.low ? 5 : 11;
      for (let j = 1; j <= n; j++) {
        let t = (j + 0.22 * this.detail.sample(-1, 1)) / n;
        let next = p
          .sub(Z.scale(t * reach))
          .add(side.scale((0.19 + 0.32 * f) * Math.sqrt(t)))
          .add(out.scale(0.19 * t * Math.sin(t * 5.32 + a)));
        let edge = side.scale(this.low ? 0.016 : 0.003);
        this.flat(last.sub(edge), last.add(edge), next.clone(), 0x5a5427, twig);
        let size = this.detail.sample(0.79, 1.28) * (this.low ? 2.938 : 1.108);
        for (let s of [-1, 1]) {
          let aim = side
            .scale(s)
            .add(out.scale(this.detail.sample(-1.31, 1.26)))
            .sub(Z.scale(this.detail.sample(0.48, 1.63)));
          if (!this.low && s < 0) {
            let tip = next.add(aim.unit().scale(this.h.length * size));
            let cross = aim
              .cross(Z)
              .unit()
              .scale(this.h.width * size * 0.48);
            this.flat(next.sub(cross), next.add(cross), tip.clone(), botanyTone(this.h.green, 1.12), blade);
            continue;
          }
          this.leaf(
            next.clone(),
            aim.clone(),
            this.h.length * size,
            this.h.width * size,
            this.detail.sample(-1.6, 1.6),
            botanyTone(this.detail.sample() > 0.53 ? this.h.green : this.h.fresh, 0.87 + 0.21 * t),
            false,
          );
        }
        last = next;
      }
    }
  }
  broadleaf() {
    this.trunk();
    if (this.kind >>> 0 != Whip >>> 0 && this.kind >>> 0 != Veteran >>> 0) {
      for (let i = 0; i < 3; i++) {
        let z = this.h.clean + this.detail.sample(-0.61, 0.73);
        let d = botanyRadial(this.phase + i * golden)
          .add(Z.scale(this.detail.sample(0.23, 1.16)))
          .unit();
        this.stump(
          this.shaft(z).add(d.scale(this.radius * 0.72)),
          d.clone(),
          this.radius * this.detail.sample(0.23, 0.46),
        );
      }
    }
    if (this.kind >>> 0 == Veteran >>> 0) {
      for (let i = 0; i < 4; i++) {
        let a = -2.32 + 1.26 * i,
          z = 2.163 + i * 0.312;
        let d = botanyRadial(a),
          w = d.cross(Z),
          at = this.trunkPoint(a, z, -0.051);
        this.stump(at.clone(), d.add(Z.scale(0.514)).unit(), 0.038 + 0.008 * i);
        for (let j = 0; j < (this.low ? 2 : 8); j++) {
          let end = at
            .add(d.scale(this.detail.sample(0.227, 0.407)))
            .add(Z.scale(this.detail.sample(0.114, 0.597)))
            .add(w.scale(this.detail.sample(-0.258, 0.258)));
          this.tube([at.clone(), end.clone()], 0.008, 0.002, 3, this.h.wood);
          for (let k = 0; k < (this.low ? 2 : 6); k++) {
            let root = lerp(at.clone(), end.clone(), (k + 1) / (this.low ? 2 : 6));
            this.shoot(
              root.clone(),
              root
                .add(d.scale(0.071))
                .add(Z.scale(0.118))
                .add(w.scale(this.detail.sample(-0.11, 0.11))),
              true,
            );
          }
        }
      }
    }
    let crown = this.h.height - this.h.clean;
    let paired =
      this.kind >>> 0 == Norway >>> 0 ||
      this.kind >>> 0 == Sugar >>> 0 ||
      this.kind >>> 0 == Crimson >>> 0 ||
      this.kind >>> 0 == Spring >>> 0;
    for (let i = 0; i < this.h.limbs; i++) {
      let t = i / (this.h.limbs - 1),
        a = this.phase + golden * i + this.rng.sample(-0.42, 0.42);
      a = this.fan(a);
      let z = this.h.clean + crown * (0.74 * Math.pow(t, 1.38));
      if (this.kind >>> 0 == Spreading >>> 0) {
        z += i == 0 ? 0.13 : i == 1 ? 0.49 : i == 2 ? 0.35 : 0;
      }
      if (this.kind >>> 0 == Veteran >>> 0 && i < 4) {
        let bearing = [3.136, 0.89, 4.731, 2.022];
        a = bearing[i];
        z += i * 0.326;
      }
      let spread = 1 - sq(t) * 0.54;
      if (this.kind >>> 0 == Spreading >>> 0) {
        let leaders = [1.59, 4.29, 2.69, 6.08];
        if (i < 4) {
          a = leaders[i];
        }
        spread = 1.106 - 0.67 * sq(t);
      }
      if (this.kind >>> 0 == Linden >>> 0 || this.kind >>> 0 == Fir >>> 0) {
        spread = 1 - 0.56 * t;
      }
      if (this.kind >>> 0 == Elm >>> 0) {
        spread = 0.65 + 0.37 * Math.sin(2.6 * t);
      }
      let fraction = (this.kind >>> 0 == Elm >>> 0 ? 0.41 : 0.21) + t * (this.kind >>> 0 == Elm >>> 0 ? 0.46 : 0.67);
      let lower =
        (this.kind >>> 0 == Willow >>> 0
          ? 0.103
          : this.kind >>> 0 == Spreading >>> 0
            ? 0.153
            : this.kind >>> 0 == Elm >>> 0
              ? 0.0
              : 0.041) *
        (1 - t);
      let targetZ = this.h.clean + crown * (fraction - lower + this.rng.sample(-0.048, 0.053));
      if (this.kind >>> 0 == Spreading >>> 0 && i < 4) {
        targetZ += i == 0 ? 0.57 : i == 1 ? 0.62 : i == 2 ? 1.35 : 0.76;
      }
      let mainEnd = this.shaft(z)
        .add(botanyRadial(a).scale(this.h.reach * this.rng.sample(0.43, 0.68) * spread))
        .add(Z.scale(targetZ - z));
      if (this.kind >>> 0 == Veteran >>> 0 && i < 4) {
        let run = i == 0 ? 5.38 : i == 1 ? 5.016 : 3.314;
        mainEnd = this.shaft(z)
          .add(botanyRadial(a).scale(run))
          .add(Z.scale(3.123 + 0.77 * i));
      }
      let r = this.radius * (0.52 - 0.264 * t) * this.rng.sample(0.84, 1.12);
      if (this.kind >>> 0 == Veteran >>> 0) {
        r *= i < 3 ? 1.052 : 0.68;
      }
      if (this.kind >>> 0 == Spreading >>> 0 && i < 3) {
        r *= 1.28;
      }
      let limb = this.arch(
        8,
        this.shaft(z),
        mainEnd.clone(),
        this.rng.sample(-0.29, 0.25),
        this.h.reach * 0.053,
        this.rng,
      );
      for (let j = 1; j < 7; j++) {
        let t = j / 7;
        let rise = this.kind >>> 0 == Willow >>> 0 ? 0.61 : this.kind >>> 0 == Spreading >>> 0 ? 0.13 : 0.24;
        limb[j].z += rise * Math.sin(3.14159 * t);
        if (this.kind >>> 0 == Veteran >>> 0 && i < 4) {
          limb[j].z += 0.293 * Math.sin(5.774 * t) + 0.103 * Math.sin(9.45 * t);
          limb[j] = limb[j].add(botanyRadial(a - 1.571).scale(0.33 * Math.sin(6.28 * t)));
        }
        if (this.kind >>> 0 == Spreading >>> 0 && i == 0) {
          limb[j].z += 0.19 * Math.sin(6.28 * t) - 0.13 * Math.sin(4.71 * t);
          limb[j] = limb[j].add(botanyRadial(a - 1.5708).scale(0.173 * Math.sin(5.83 * t)));
        }
      }
      this.leader(limb, r, this.h.wood);
      for (let j = 0; j < 4; j++) {
        let start = 2 + Math.trunc((j * 5) / 3);
        let a2 = a + (j % 2 ? -1 : 1) * this.rng.sample(0.26, 1.27);
        let bSpread = this.h.reach * this.rng.sample(0.19, 0.41) * spread;
        let p = limb[start].clone();
        let target = lerp(p.clone(), mainEnd.clone(), 0.47)
          .add(botanyRadial(a2).scale(bSpread))
          .add(Z.scale(crown * this.rng.sample(-0.011, 0.168)));
        target = this.turn(p.clone(), target.clone());
        let arm = this.arch(6, p.clone(), target.clone(), this.rng.sample(-0.18, 0.13), this.h.reach * 0.046, this.rng);
        if (this.kind >>> 0 == Veteran >>> 0) {
          this.leader(arm, r * 0.468, botanyTone(this.h.wood, 1.04));
        } else {
          if (this.low) {
            for (let v = 1; v < arm.length; v++) {
              let e = arm[v].sub(arm[v - 1].clone()),
                w = e
                  .cross((Math.abs(e.unit().z) > 0.91 ? X : Z).clone())
                  .unit()
                  .scale(r * (0.56 - 0.052 * v));
              let l = arm[v - 1].clone(),
                b = arm[v].clone();
              this.flat(l.sub(w), l.add(w), b.add(w.scale(0.78)), this.h.wood, twig);
              this.flat(l.sub(w), b.add(w.scale(0.78)), b.sub(w.scale(0.78)), this.h.wood, twig);
            }
          } else {
            this.tube(arm, r * 0.42, r * 0.104, 5, botanyTone(this.h.wood, 1.08));
          }
        }
        let units = this.kind >>> 0 == Whip >>> 0 ? 3 : 4;
        for (let k = 0; k < units; k++) {
          let a3 = a2 + this.rng.sample(-1.42, 1.51);
          let base = arm[k + 2].clone(),
            end = lerp(base.clone(), target.clone(), 0.49)
              .add(botanyRadial(a3).scale(this.h.reach * this.rng.sample(0.102, 0.232)))
              .add(Z.scale(crown * this.rng.sample(-0.037, 0.097)));
          end = this.turn(base.clone(), end.clone());
          let twigPath = this.arch(
            4,
            base.clone(),
            end.clone(),
            this.rng.sample(-0.074, 0.074),
            this.h.reach * 0.03,
            this.rng,
          );
          if (!this.low && base.z < 5.19) {
            this.tube(twigPath, r * 0.144, 0.0041, 3, botanyTone(this.h.wood, 1.13));
          } else {
            for (let t = 1; t < 4; t++) {
              let u = twigPath[t].sub(twigPath[t - 1].clone()),
                w = Z.cross(u)
                  .unit()
                  .scale(0.023 - 0.0038 * t);
              this.flat(twigPath[t - 1].sub(w), twigPath[t - 1].add(w), twigPath[t].clone(), this.h.wood, twig);
            }
          }
          for (let m = 0; m < 4; m++) {
            let angle = a3 + m * golden + this.rng.sample(-0.55, 0.48);
            let p0 = twigPath[1 + Math.min(2, m)].clone();
            let tip = lerp(p0.clone(), end.clone(), 0.44)
              .add(botanyRadial(angle).scale(this.h.reach * this.rng.sample(0.056, 0.157)))
              .add(Z.scale(crown * this.rng.sample(-0.044, 0.097)));
            tip = this.turn(p0.clone(), tip.clone());
            if (this.kind >>> 0 == Willow >>> 0 && tip.z < this.h.height * 0.81) {
              let wide = botanyRadial(angle + 1.5708).scale(0.015);
              this.flat(p0.sub(wide), p0.add(wide), tip.clone(), this.h.wood, twig);
              if (!this.low || m % 2 == 0) {
                this.curtain(tip.clone(), this.detail.sample(1.82, 4.51));
              }
              continue;
            }
            if (this.low && m % 2) {
              continue;
            }
            let wide = botanyRadial(angle + 1.5708).scale(this.low ? 0.022 : 0.009);
            this.flat(p0.sub(wide), p0.add(wide), tip.clone(), this.h.wood, twig);
            if (!this.low) {
              this.flat(p0.sub(Z.scale(0.008)), p0.add(Z.scale(0.008)), tip.clone(), this.h.wood, twig);
            }
            let sprays = this.low ? 2 : this.h.sprays;
            for (let n = 0; n < sprays; n++) {
              let ang = angle + n * golden + this.detail.sample(-0.45, 0.45);
              let len = this.h.reach * this.detail.sample(0.034, 0.086);
              let q = lerp(p0.clone(), tip.clone(), 0.24 + (0.76 * (n + 1)) / sprays);
              let up = Z.scale(this.detail.sample(0.19, 1.13));
              let reach = botanyRadial(ang).add(botanyRadial(angle).scale(0.34)).add(up);
              this.shoot(q.clone(), this.turn(q.clone(), q.add(reach.scale(len))), paired);
            }
          }
        }
      }
    }
  }
  feather(base, end, size, tint, tag) {
    let d = end.sub(base).unit(),
      side = d.cross((Math.abs(d.z) > 0.94 ? X : Z).clone()).unit(),
      up = d.cross(side);
    if (this.low) {
      this.flat(base.sub(side.scale(size)), base.add(side.scale(size)), end.clone(), tint, tag);
      this.flat(base.sub(up.scale(size)), base.add(up.scale(size)), end.clone(), tint, tag);
      return;
    }
    let angle = this.detail.sample(0, botanyTau);
    for (let i = 0; i < 6; i++) {
      let t = i / 6,
        a = angle + i * golden;
      let p = lerp(base.clone(), end.clone(), t),
        radial = side.scale(Math.cos(a)).add(up.scale(Math.sin(a)));
      let aim = lerp(p.clone(), end.clone(), 0.34 + 0.33 * t).add(radial.scale(size * (1 - 0.37 * t)));
      let cross = radial.cross(d).scale(size * 0.44);
      let n = aim.sub(p).cross(cross).unit();
      let c = botanyTone(tint, this.detail.sample(0.82, 1.19));
      this.tri(
        Specimen.vert(p.sub(cross), n.clone(), botanyTone(c, 0.79), tag, -1, 0),
        Specimen.vert(p.add(cross), n.clone(), botanyTone(c, 0.83), tag, 1, 0),
        Specimen.vert(aim.clone(), n.clone(), c, tag, 0, 1),
      );
    }
  }
  fascicle(from, to, width, tint, count) {
    let axis = to.sub(from).unit(),
      across = axis.cross((Math.abs(axis.z) > 0.94 ? X : Z).clone()).unit(),
      up = axis.cross(across);
    let length = to.sub(from).len(),
      theta = this.detail.sample(0, botanyTau);
    let spine = botanyTone(tint, 0.85);
    let edge = across.scale(width * (this.low ? 0.81 : 0.48));
    this.tri(
      Specimen.vert(from.sub(edge), up.clone(), spine, needle, -1, 0),
      Specimen.vert(from.add(edge), up.clone(), spine, needle, 1, 0),
      Specimen.vert(to.clone(), up.clone(), tint, needle, 0, 1),
    );
    for (let i = 1; i < count; i++) {
      let t = (i - 0.83) / (count - 1);
      let a = theta + i * golden;
      let offset = across.scale(Math.cos(a)).add(up.scale(Math.sin(a)));
      let p = lerp(from.clone(), to.clone(), t * (this.low ? 0.52 : 0.84));
      let radial = length * (this.low ? this.detail.sample(0.23, 0.43) : this.detail.sample(0.142, 0.271));
      let tip = p
        .add(axis.scale(length * (this.low ? 0.749 : 0.455) * this.detail.sample(0.67, 1.12)))
        .add(offset.scale(radial));
      let cross = offset.cross(axis).scale(width * this.detail.sample(0.62, 1.21));
      let n = tip.sub(p).cross(cross).unit();
      let c = botanyTone(tint, this.detail.sample(0.74, 1.14) + 0.16 * t);
      this.tri(
        Specimen.vert(p.sub(cross), n.clone(), botanyTone(c, 0.65), needle, -1, 0),
        Specimen.vert(p.add(cross), n.clone(), botanyTone(c, 0.81), needle, 1, 0),
        Specimen.vert(tip.clone(), n.clone(), botanyTone(c, this.detail.sample(1.03, 1.36)), needle, 0, 1),
      );
    }
  }
  conifer() {
    this.trunk();
    let weeping = this.kind >>> 0 == Fir >>> 0;
    for (let j = 0; j < this.h.limbs; j++) {
      let t = (j + 0.28) / this.h.limbs,
        z = this.h.clean + t * (this.h.height - this.h.clean);
      for (let i = 0; i < 8; i++) {
        let a = (botanyTau * i) / 8 + this.phase + j * golden * 0.47 + this.rng.sample(-0.24, 0.27);
        let length =
          this.h.reach * (0.051 + 0.949 * Math.pow(1 - t, weeping ? 0.68 : 0.89)) * this.rng.sample(0.72, 1.15);
        let skirt = Math.min(1, Math.max(0, (z - 3.65) * 0.44));
        if (!weeping) {
          length = Math.min(
            length * (0.621 + 0.172 * t),
            (0.907 + 0.74 * skirt) * (0.971 + 0.059 * Math.sin(1.34 * i + 2.44 * j)),
          );
        }
        if (weeping && j < 4 && i % 2) {
          length *= 0.52;
        }
        if (weeping && j >= 7) {
          length *= 1 - 0.19 * t;
          if ((i + j * 3) % 8 == 0 || (j % 3 == 1 && i % 4 == 0)) {
            length *= 0.51;
          }
        }
        let axis = botanyRadial(a),
          side = axis.cross(Z);
        let rise = length * (this.rng.sample(-0.19, 0.13) + (weeping ? 1.04 : 0.55) * t * t) + 0.21 * t;
        if (!weeping) {
          rise += 0.137 * (1 - skirt) + 0.11 * Math.sin(1.31 * i + 2.23 * j);
        }
        let start = this.shaft(z + this.rng.sample(-0.158, 0.19));
        if (!weeping) {
          start.z += 0.094 * Math.cos(2.1 * i + 3.6 * j);
        }
        let b = this.arch(
          7,
          start.clone(),
          start.add(axis.scale(length)).add(Z.scale(rise)),
          -0.137 * length,
          0.049 * length,
          this.rng,
        );
        if (this.low) {
          for (let v = 1; v <= 6; v++) {
            let w = side.scale(this.radius * (0.169 - 0.014 * v));
            this.flat(b[v - 1].sub(w), b[v - 1].add(w), b[v].clone(), this.h.wood, twig);
          }
        } else {
          this.tube(b, this.radius * (0.17 - 0.087 * t), 0.004, 4, this.h.wood);
        }
        for (let m = 1; m <= 6; m++) {
          let f = m / 6;
          let pendulous = weeping ? 1 - 0.92 * t : 0;
          let mid = lerp(b[m - 1].clone(), b[m].clone(), 0.63);
          let shoots = this.low ? 2 : 5;
          for (let sign of [-1, 1]) {
            let p = (sign > 0 ? b[m] : mid).clone();
            let sag = this.detail.sample(0.13, 0.58) + pendulous * this.detail.sample(0.51, 1.42);
            let length2 = 0.122 + 0.184 * length * (1 - 0.62 * f);
            let q = p.add(
              side
                .scale(sign)
                .add(axis.scale(this.detail.sample(0.11, 0.83)))
                .sub(Z.scale(sag))
                .scale(length2),
            );
            this.flat(p.sub(Z.scale(0.008)), p.add(Z.scale(0.008)), q.clone(), this.h.wood, twig);
            for (let k = 0; k < shoots; k++) {
              let ratio = (k + 1) / shoots;
              let origin = lerp(p.clone(), q.clone(), ratio);
              let reach =
                (this.low ? 0.538 : 0.392) * this.detail.sample(0.76, 1.14) * (0.719 + 0.112 * Math.sqrt(length));
              if (!weeping) {
                reach *= 0.716 + 0.284 * skirt;
              }
              let d = axis.scale(k % 2 ? 0.92 : -0.43).add(side.scale(sign * this.detail.sample(0.27, 0.71)));
              d = d.add(Z.scale(this.detail.sample(-0.61, 0.68) - pendulous * (1.05 + ratio * 1.49)));
              let width = this.low ? (weeping ? 0.091 : 0.085) : weeping ? 0.028 : 0.0318;
              width *= this.detail.sample(0.76, 1.12);
              if (!weeping) {
                width *= 0.783 + 0.217 * skirt;
              }
              if (weeping && j >= 7) {
                width *= 1 - 0.52 * t;
              }
              let tint = this.detail.sample() > 0.69 ? this.h.fresh : this.h.green;
              let gain = 0.914 + 0.103 * f + 0.153 * ratio + 0.148 * t;
              let tip = origin.add(d.unit().scale(reach * (weeping ? 1.23 : 1.08)));
              this.fascicle(origin.clone(), tip.clone(), width, botanyTone(tint, gain), this.low ? 2 : 7);
            }
          }
        }
      }
    }
  }
  hedge() {
    for (let j = 0; j < 5; j++) {
      let x = -0.77 + j * 0.385,
        y = this.detail.sample(-0.11, 0.11);
      let high = this.h.height * this.detail.sample(0.81, 1.11);
      let foot = new V(x, y, -0.039),
        top = new V(x + this.detail.sample(-0.13, 0.13), y, high);
      let main = this.arch(7, foot.clone(), top.clone(), 0, 0.051, this.rng);
      this.tube(main, 0.046, 0.008, this.low ? 3 : 6, this.h.wood);
      for (let k = 0; k < 34; k++) {
        let t = k / 34;
        let p = lerp(foot.clone(), top.clone(), 0.04 + 0.82 * t);
        let a = k * golden + j,
          reach = this.h.reach * this.detail.sample(0.89, 1.21) * (1 - 0.51 * Math.pow(t, 4));
        let d = botanyRadial(a),
          side = d.cross(Z);
        let tip = p.add(d.scale(reach)).add(Z.scale(0.149 + 0.132 * t));
        this.flat(p.sub(Z.scale(0.022)), p.add(Z.scale(0.022)), tip.clone(), this.h.wood, twig);
        let n = this.low ? 9 : 20;
        for (let m = 0; m < n; m++) {
          let q = lerp(p.clone(), tip.clone(), (m + 1) / n);
          let endpoint = q
            .add(side.scale(this.detail.sample(-0.21, 0.21)))
            .add(Z.scale(this.detail.sample(0.032, 0.22)))
            .add(d.scale(this.detail.sample(0.032, 0.125)));
          let tint = this.detail.sample() > 0.56 ? this.h.fresh : this.h.green;
          this.feather(q.clone(), endpoint.clone(), this.low ? 0.1 : 0.075, botanyTone(tint, 0.83 + 0.29 * t), cedar);
        }
      }
    }
  }
  birch() {
    for (let k = 0; k < 4; k++) {
      let angle = 0.418 + 1.574 * k,
        lean = k == 2 ? 0.111 : 0.184;
      let out = botanyRadial(angle),
        side = out.cross(Z);
      let height = this.h.height + this.rng.sample(-0.71, 0.76),
        width = 0.052 + 0.004 * k;
      let centre = (z) => {
        let offset = 0.094 + lean * (z * 0.58 + 0.081 * Math.sin(z * 2.13));
        let base = out
          .scale(offset)
          .add(side.scale(0.024 * Math.sin(1.44 * z + 0.487 * k) * z))
          .add(Z.scale(z));
        if (this.alongWall()) {
          base.y -= 0.099 * z;
        }
        return base;
      };
      let skin = (a, z, lift = 0) => {
        let r = width * (1 - (0.81 * z) / height + 0.271 * Math.exp(-6.13 * Math.abs(z)));
        return centre(z).add(botanyRadial(a).scale(r + lift));
      };
      let rings = this.low ? 18 : 35,
        sides = this.low ? 7 : 13;
      let point = (i, j) => {
        let u = i / sides,
          a = u * botanyTau,
          z = ((height + 0.05) * j) / rings - 0.05;
        let age = clamp(
          0.92 + 0.039 * Math.sin(a * 3 + z * 8) + 0.04 * Math.cos(z * 11) - 0.33 * Math.pow(z / height, 2),
          0.4,
          1,
        );
        return Specimen.vert(skin(a, z), botanyRadial(a), botanyTone(0xfaf6f2, age), bark, z, u * botanyTau * width);
      };
      for (let j = 0; j < rings; j++) {
        for (let i = 0; i < sides; i++) {
          this.quad(point(i, j), point(i + 1, j), point(i + 1, j + 1), point(i, j + 1));
        }
      }
      for (let j = 0; j < (this.low ? 22 : 79); j++) {
        let a = this.detail.sample(0, botanyTau),
          z = this.detail.sample(0.12, 5.87),
          l = this.detail.sample(0.081, 0.63);
        let w = j % 5 ? this.detail.sample(0.0018, 0.0052) : this.detail.sample(0.008, 0.022);
        let p = (u, v) => {
          return skin(a + u * l, z + w * (v + 0.32 * u), 0.0016);
        };
        this.flat(p(-1, 0), p(0, -1), p(0.05, 1), 0x564942, twig);
        this.flat(p(0, -1), p(1, 0.24), p(0.05, 1), 0x756760, twig);
        if (j % 5 == 0) {
          this.flat(p(-0.77, 0.39), p(0.06, 1.16), skin(a, z + w * 0.32, 0.005), 0xe8d6b6, twig);
        }
      }
      for (let j = 0; j < 10; j++) {
        let u = j / 9,
          a = angle + golden * j + this.rng.sample(-0.27, 0.34);
        let z = 3.44 + u * (height - 3.764) + this.rng.sample(-0.21, 0.18);
        a = this.fan(a);
        let base = centre(z),
          end = base
            .add(
              botanyRadial(a)
                .scale(this.rng.sample(0.97, 1.57))
                .scale(1 - 0.41 * u),
            )
            .add(Z.scale(this.rng.sample(0.63, 1.633)));
        let arm = this.arch(6, base.clone(), end.clone(), 0.26, 0.072, this.rng);
        this.tube(arm, 0.021, 0.0052, this.low ? 3 : 5, 0x94887b);
        for (let m = 0; m < 4; m++) {
          let from = arm[m + 2].clone(),
            aim = botanyRadial(a + this.rng.sample(-1.56, 1.56));
          let target = from.add(aim.scale(this.rng.sample(0.33, 0.91))).add(Z.scale(this.rng.sample(-0.086, 0.77)));
          target = this.turn(from.clone(), target.clone());
          let limb = this.arch(4, from.clone(), target.clone(), 0.13, 0.041, this.rng);
          if (!this.low) {
            this.tube(limb, 0.0067, 0.0017, 3, 0x796557);
          } else {
            this.flat(from.sub(X.scale(0.012)), from.add(X.scale(0.012)), target.clone(), 0x776651, twig);
          }
          for (let e = 0; e < 4; e++) {
            let root = limb[1 + Math.min(e, 2)].clone(),
              tip = root
                .add(botanyRadial(a + e * golden + this.rng.sample(-0.42, 0.42)).scale(this.rng.sample(0.24, 0.53)))
                .add(Z.scale(this.rng.sample(-0.68, 0.158)));
            if (!this.low || e % 2 == 0) {
              this.shoot(root.clone(), this.turn(root.clone(), tip.clone()), false);
            }
          }
        }
      }
    }
  }
  grow() {
    if (this.kind >>> 0 == BlueSpruce >>> 0 || this.kind >>> 0 == Fir >>> 0) {
      this.conifer();
    } else {
      if (this.kind >>> 0 == Birch >>> 0) {
        this.birch();
      } else {
        if (this.kind >>> 0 == CedarA >>> 0 || this.kind >>> 0 == CedarB >>> 0) {
          this.hedge();
        } else {
          this.broadleaf();
        }
      }
    }
    if (this.alongWall()) {
      for (let v of this.mesh) {
        let u = v.p.y - (this.wall - 0.136);
        if (u <= 0 || v.p.z < 1.82) {
          continue;
        }
        let slope = 1 + u / 0.136;
        v.p.y = this.wall - 0.136 + u / slope;
        v.n = new V(v.n.x, v.n.y * slope * slope, v.n.z).unit();
      }
    }
  }
  tube(path, base, tip, sides, rgb, tag = twig) {
    const N = path.length;
    let last = Array.from({ length: 15 }, () => new Vertex()),
      next = Array.from({ length: 15 }, () => new Vertex());
    let tangent = path[1].sub(path[0].clone()).unit();
    let u = tangent.cross((Math.abs(tangent.z) > 0.8 ? Y : Z).clone()).unit();
    let dist = 0;
    for (let j = 0; j < N; j++) {
      if (j) {
        dist += path[j].sub(path[j - 1].clone()).len();
      }
      let axis = path[Math.min(j + 1, N - 1)].sub(path[Math.max(0, j - 1)].clone()).unit();
      let v = axis.cross(u).unit();
      u = v.cross(axis).unit();
      let t = j / (N - 1),
        r = base + (tip - base) * t;
      let leader = tag == bark && N > 6;
      if (leader) {
        let offset = (dist - 1.23 * base) / Math.max(0.001, base);
        r *= 1 + 0.39 * Math.exp(-offset * offset * 0.68);
      } else {
        if (!j) {
          r *= 1.12;
        }
      }
      for (let i = 0; i <= sides; i++) {
        let f = i / sides;
        let n = u.scale(Math.cos(f * botanyTau)).add(v.scale(Math.sin(f * botanyTau)));
        let flare = 1 + 0.047 * Math.sin(f * botanyTau * 3 + dist * 2);
        if (leader) {
          flare += (0.069 * Math.sin(7 * f * botanyTau + dist * 2) + 0.11 * Math.max(-n.z, 0)) * (1 - t);
        }
        next[i] = Specimen.vert(
          path[j].add(n.scale(r * flare)),
          n.clone(),
          botanyTone(rgb, 0.94 + 0.106 * t + 0.045 * Math.sin(f * botanyTau * 4 + this.phase)),
          tag,
          f * botanyTau * base,
          dist,
        );
        if (j && i) {
          this.quad(duplicate(last[i - 1]), duplicate(last[i]), duplicate(next[i]), duplicate(next[i - 1]));
        }
      }
      last = next.slice();
    }
  }
  arch(N, a, b, bend, wobble, seed) {
    let path = Array.from({ length: N }, () => new V());
    let delta = b.sub(a),
      side = delta.cross(Z).unit();
    let wave = seed.sample(-wobble, wobble),
      off = seed.sample(-wobble, wobble);
    for (let j = 0; j < N; j++) {
      let t = j / (N - 1),
        hump = Math.sin(3.141593 * t);
      path[j] = lerp(a.clone(), b.clone(), t).add(
        Z.scale(bend + 0.33 * off * Math.sin(t * botanyTau))
          .add(side.scale(wave + off * Math.cos(9.41 * t)))
          .add(botanyRadial(1.3 + 2.43 * j + this.phase).scale(0.18 * wobble))
          .scale(hump),
      );
    }
    return path;
  }
  leader(path, r, rgb) {
    const N = path.length;
    if (this.low || path[0].z > 5.8) {
      this.tube(path, r, r * 0.22, this.low ? 4 : 7, rgb, bark);
      return;
    }
    let smooth = Array.from({ length: 2 * N - 1 }, () => new V());
    for (let j = 0; j < N; j++) {
      smooth[2 * j] = path[j];
      if (j == 0) {
        continue;
      }
      let a = path[Math.max(0, j - 2)].clone(),
        d = path[Math.min(N - 1, j + 1)].clone();
      smooth[2 * j - 1] = path[j - 1].add(path[j].clone()).scale(0.5625).sub(a.add(d).scale(0.0625));
    }
    this.tube(smooth, r, r * 0.226, 12, rgb, bark);
  }
}

export function build(out) {
  Object.assign(out, new Grove());
  resize(out.high, modelCount, () => new VertexBuffer());
  resize(out.low, modelCount, () => new VertexBuffer());
  for (let i = 0; i < modelCount >>> 0; i++) {
    new Specimen(out.high[i], i, false).grow();
    new Specimen(out.low[i], i, true).grow();
  }
  for (let site of sites()) {
    let p = { ...site };
    if (p.model == Whip >>> 0 && p.x > 540) {
      p.model = out.high.length >>> 0;
      append(out.high, new VertexBuffer());
      append(out.low, new VertexBuffer());
      for (let low of [false, true]) {
        let mesh = (low ? out.low : out.high)[p.model];
        let sapling = new Specimen(mesh, Whip, low);
        sapling.veranda(0.255);
        sapling.h.clean = 1.982;
        sapling.h.limbs = 7;
        sapling.grow();
      }
    } else {
      if (p.x > 486 && p.x < 531 && p.y > 123 && p.y < 126) {
        let limit = p.x < 500 ? 124.475 : 125.47;
        let model = p.model;
        if (p.model != Birch >>> 0) {
          model = out.high.length >>> 0;
          append(out.high, new VertexBuffer());
          append(out.low, new VertexBuffer());
        }
        for (let low of [false, true]) {
          let mesh = (low ? out.low : out.high)[model];
          mesh.length = 0;
          let specimen = new Specimen(mesh, p.model, low);
          specimen.veranda((limit - p.y) / p.scaleXY);
          specimen.grow();
        }
        p.yaw = 0;
        p.model = model;
      }
    }
    out.placements.push(new Tree(p.model, new V(p.x, p.y, p.grade), p.yaw, p.scaleXY, p.scaleZ, 0));
  }
  for (let i = 0; i < 3; i++) {
    let x = 186.18 + i * 1.12;
    out.placements.push(
      new Tree(
        (i == 1 ? CedarA : CedarB) >>> 0,
        new V(x, _axis(x) - 6.56, 0.133),
        i == 2 ? 3.129 : -0.013,
        0.776,
        i == 1 ? 0.553 : 0.584,
      ),
    );
  }
  for (let i = 0; i < 12; i++) {
    let x = 379.92 + i * 1.82;
    out.placements.push(
      new Tree(
        (i % 3 ? CedarA : CedarB) >>> 0,
        new V(x, _axis(x) + 4.062, 0.128),
        i % 2 ? 0.021 : 3.13159,
        1,
        0.97 + 0.124 * Math.sin(i * 4.3),
      ),
    );
  }
}
