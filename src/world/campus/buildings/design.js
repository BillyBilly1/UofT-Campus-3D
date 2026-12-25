import { Lettering } from '../../../engine/geometry/library.js';
import { scene, M } from '../../../engine/geometry/context.js';
import { Z as _Z, X as _X, Y } from '../../../simulation/campus/coordinates.js';
import { quad, box, face, rod, steel, cream, black, B, tile, PI } from '../core/geometry.js';
import { Emitter } from '../core/city.js';
import { blendColour } from '../../../modeling/cast/campus/portrait.js';
import { V, duplicate } from '../../../engine/geometry/math.js';
import { glazing, upperPane, shopPane } from './interiors.js';
import { oval } from '../core/shapes.js';

export class LetteringPoint {
  constructor(u = 0, v = 0, d = 0) {
    this.u = u;
    this.v = v;
    this.d = d;
  }
}

export class Run {
  constructor(p = [], aspect = 0) {
    this.p = p;
    this.aspect = aspect;
  }
}

let labelLibrary;
export function label(words, center, along, w, h, depth, paint) {
  let library = (labelLibrary ??= new Lettering(scene.sourceDir + '/../type.mesh'));
  let found = library.labels[words];
  if (found === undefined) {
    throw new Error('No inscription for ' + words);
  }
  let run = found;
  if (h <= 0) {
    h = w / run.aspect;
  }
  if (w <= 0) {
    w = h * run.aspect;
  }
  let normal = along.cross(_Z).unit();
  let point = (p) => {
    return center
      .add(along.scale((p.u / 65535 - 0.5) * w))
      .add(_Z.scale((p.v / 65535 - 0.5) * h))
      .add(normal.scale((p.d / 65535) * depth));
  };
  for (let i = 0; i < run.p.length; i += 3) {
    let a = point(run.p[i]),
      b = point(run.p[i + 1]),
      c = point(run.p[i + 2]);
    quad(a.clone(), b.clone(), c.clone(), c.clone(), paint);
  }
}

// A local piece of masonry may be authored on a straight baseline and
// then rotated into the surveyed corner. Normals and all reveals follow.
export function emitter(p, radius, candela, tint, kind = 0) {
  scene.currentCity.lights.push(new Emitter(p.clone(), radius, candela, tint, kind));
}

export function place(where, right, make) {
  let back = _Z.cross(right);
  let firstLight = scene.currentCity.lights.length;
  let first = scene.v.length;
  make();
  let rotate = (p) => {
    return right.scale(p.x).add(back.scale(p.y)).add(_Z.scale(p.z));
  };
  for (let k = firstLight; k < scene.currentCity.lights.length; k++) {
    let p = scene.currentCity.lights[k].bulb;
    scene.currentCity.lights[k].bulb = where.add(rotate(p.clone()));
  }
  for (let k = first; k < scene.v.length; ++k) {
    scene.v[k].p = where.add(rotate(scene.v[k].p.clone()));
    scene.v[k].n = rotate(scene.v[k].n.clone());
  }
}

export class Dice {
  constructor(seed = 0) {
    this.seed = seed;
  }
  next() {
    this.seed ^= (this.seed << 13) >>> 0;
    this.seed ^= this.seed >>> 17;
    this.seed ^= (this.seed << 5) >>> 0;
    return this.seed >>> 0;
  }
  sample(a = 0, b = 1) {
    return a + (b - a) * ((this.next() >>> 8) / 16777216);
  }
  pick(ink) {
    return ink[this.next() % ink.length];
  }
  tint(col, amount) {
    let k = this.sample(-amount, amount);
    return blendColour(col, k < 0 ? 0x161621 : 0xfff2ce, Math.abs(k));
  }
}

// A wall's positive depth is towards the room. X and Z remain world
// coordinates for measured bays, and negative depth projects into the street.
export class Wall {
  constructor(y = 0, s = 0) {
    this.y = y;
    this.s = s;
  }
  p(x, d, z) {
    return new V(x, this.y + this.s * d, z);
  }
  part(l, r, a, b, z, h, m) {
    box(this.p(l, a, z), this.p(r, b, h), m);
  }
  panel(l, r, d, z, h, m) {
    let at = this.p(this.s > 0 ? l : r, d, z);
    face(at.clone(), _X.scale((r - l) * this.s), _Z.scale(h - z), m);
  }
  text(name, x, d, z, width, h, thick, paint) {
    label(name, this.p(x, d, z), _X.scale(this.s), width, h, thick, paint);
  }
  line(x1, d1, z1, x2, d2, z2, r, m, n = 10, r2 = -1) {
    rod(this.p(x1, d1, z1), this.p(x2, d2, z2), r, m, n, r2);
  }
  frame(l, r, a, b, z, top, w, m) {
    this.part(l, l + w, a, b, z, top, m);
    this.part(r - w, r, a, b, z, top, m);
    this.part(l + w, r - w, a, b, z, z + w, m);
    this.part(l + w, r - w, a, b, top - w, top, m);
  }
  glass(l, r, d, z, h, panes, bar, tint, upper = false) {
    let span = (r - l) / panes;
    let frameMat = new M(tint, 0.356),
      seal = new M(0x292b2d, 0.12);
    this.frame(l, r, d - 0.069, d + 0.083, z, h, bar, duplicate(frameMat));
    for (let i = 0; i < panes; i++) {
      let a = l + span * i + (i ? 0.5 : 1) * bar,
        b = l + span * (i + 1) - (i + 1 == panes ? 1 : 0.5) * bar;
      if (i) {
        this.part(a - bar, a, d - 0.058, d + 0.046, z + bar, h - bar, duplicate(frameMat));
      }
      this.panel(a + 0.009, b - 0.009, d, z + bar + 0.008, h - bar - 0.008, glazing(upper ? upperPane : shopPane));
      if (!upper) {
        this.frame(a, b, d - 0.016, d + 0.009, z + bar, h - bar, 0.011, duplicate(seal));
        this.part(a - 0.007, b + 0.007, d - 0.058, d - 0.043, z + bar - 0.014, z + bar - 0.007, new M(0x807e79, 0.56));
      }
    }
  }
  doors(x, d, z, leaf, height, trim, count = 2) {
    let l = x - leaf * count * 0.5;
    this.part(l - 0.044, l, d - 0.074, d + 0.086, z, z + height + 0.048, new M(trim, 0.43));
    this.part(
      l + count * leaf,
      l + count * leaf + 0.044,
      d - 0.074,
      d + 0.086,
      z,
      z + height + 0.048,
      new M(trim, 0.43),
    );
    this.part(l, l + count * leaf, d - 0.062, d + 0.077, z + height, z + height + 0.048, new M(trim, 0.45));
    for (let j = 0; j < count; j++) {
      let a = l + j * leaf + 0.004,
        b = a + leaf - 0.008;
      this.glass(a, b, d, z, z + height, 1, 0.052, trim);
      this.part(a + 0.045, b - 0.045, d - 0.055, d + 0.054, z + 0.045, z + 0.165, new M(trim, 0.39));
      let hand = j % 2 ? a + 0.133 : b - 0.133;
      for (let dz of [0.806, 1.389]) {
        this.line(hand, d - 0.04, z + dz, hand, d - 0.147, z + dz, 0.014, new M(0x8d8880, 0.56), 7);
      }
      this.line(hand, d - 0.139, z + 0.753, hand, d - 0.139, z + 1.437, 0.017, new M(0xc0bcb3, 0.616));
      this.part(a + 0.081, b - 0.081, d + 0.048, d + 0.091, z + 0.961, z + 1.015, new M(0x686a6c, 0.46));
      for (let h of [0.28, 1.15, 1.976]) {
        let side = j % 2 ? b : a;
        this.line(side, d - 0.058, z + h, side, d - 0.058, z + h + 0.144, 0.013, new M(0x686969, 0.45), 7);
      }
      this.part(a + 0.091, a + 0.39, d + 0.049, d + 0.106, z + height - 0.139, z + height - 0.056, new M(steel));
    }
    this.part(l, l + count * leaf, d - 0.146, d + 0.077, z - 0.009, z + 0.022, new M(0xadaa9a, 0.63));
  }
  col(x, d, z, h, w, length, m, courses = 3) {
    let zStep = (h - z) / courses;
    for (let i = 0; i < courses; i++) {
      let b = z + i * zStep;
      this.part(x - w / 2, x + w / 2, d, d + length, b + 0.004, b + zStep - 0.004, m);
      if (i) {
        this.part(
          x - w / 2 + 0.006,
          x + w / 2 - 0.006,
          d + 0.008,
          d + length - 0.008,
          b - 0.005,
          b + 0.005,
          new M(0x605b56),
        );
      }
      if (b < 6) {
        for (let t of [-0.28, 0.28]) {
          let u = x + w * t;
          this.line(u, d - 0.002, b + 0.65 * zStep, u, d + 0.003, b + 0.65 * zStep, 0.012, new M(0x64615e), 7);
        }
      }
    }
  }
  bond(l, r, base, high, d, hue, brick = 0.218, row = 0.077) {
    let rng = new Dice((7141 + Math.trunc(l * 1049) + Math.trunc(base * 97)) >>> 0);
    let count = Math.max(1, Math.trunc(Math.round((high - base) / row)));
    row = (high - base) / count;
    this.panel(l, r, d + 0.012, base, high, new M(blendColour(hue, 0xd8c8b2, 0.49)));
    for (let k = 0; k < count; k++) {
      let z = base + k * row + 0.004;
      let header = k % 7 == 6;
      let step = (header ? 0.5 : 1) * brick;
      for (let x = l - (k & 1 ? 0.5 * step : 0); x < r; x += step) {
        let a = Math.max(l, x + 0.004),
          b = Math.min(r, x + step - 0.004);
        if (b - a < 0.014) {
          continue;
        }
        let h = z + row - 0.008,
          front = d + rng.sample(-0.0028, 0.0041);
        let tint = rng.tint(hue, rng.sample() > 0.95 ? 0.236 : 0.126);
        this.panel(a, b, front, z, h, new M(tint));
        face(
          this.p(a, front, h),
          _X.scale(b - a),
          Y.scale(this.s * (d + 0.013 - front)),
          new M(blendColour(tint, cream, 0.064)),
        );
        face(
          this.p(a, front, z),
          Y.scale(this.s * (d + 0.013 - front)),
          _Z.scale(h - z),
          new M(blendColour(tint, black, 0.17)),
        );
        face(
          this.p(b, front, z),
          Y.scale(this.s * (d + 0.013 - front)),
          _Z.scale(h - z),
          new M(blendColour(tint, black, 0.14)),
        );
      }
    }
  }
}

export function slabs(l, r, y0, y1, z, w, b, hue, gap = 0.009, alternate = false) {
  let rng = new Dice((l * 616 + 80041) >>> 0);
  let ny = Math.max(1, Math.trunc(Math.round((y1 - y0) / b))),
    nx = Math.max(1, Math.trunc(Math.round((r - l) / w)));
  b = (y1 - y0) / ny;
  w = (r - l) / nx;
  B(l, y0, z - 0.051, r, y1, z - 0.013, new M(0x635e55));
  for (let j = 0; j < ny; j++) {
    let y = y0 + j * b;
    for (let x = l - (alternate && j & 1 ? 0.5 * w : 0); x < r; x += w) {
      let a = Math.max(l, x + gap * 0.51),
        c = Math.min(r, x + w - gap * 0.49);
      if (c - a <= 0.005) {
        continue;
      }
      B(
        a,
        y + gap * 0.51,
        z - 0.014,
        c,
        y + b - gap * 0.49,
        z + rng.sample(-0.0019, 0.0011),
        tile('sidewalk', 2.1, rng.tint(hue, 0.088)),
      );
    }
  }
}

// Arched foliage. Each blade has a folded midrib, narrowing tips and
// successive cross sections so the silhouette changes at grazing angles.
export function rosette(p, scale, count, rng, dried = false) {
  for (let j = 0; j < count; ++j) {
    let a = 2.39996323 * j + rng.sample(-0.246, 0.246);
    let u = new V(Math.cos(a), Math.sin(a), 0),
      w = u.cross(_Z);
    let s = Math.sqrt((j + 0.35) / count),
      length = scale * rng.sample(0.299, 0.625) * (0.36 + 0.64 * s);
    let rise = scale * rng.sample(0.183, 0.396) * (1.21 - 0.52 * s),
      droop = length * s * rng.sample(0.324, 0.91);
    let width = rng.sample(0.026, 0.083) * scale,
      lean = rng.sample(-0.196, 0.196);
    let base = p.add(u.scale(scale * rng.sample(0, 0.127) * s));
    let hue = dried
      ? rng.pick([0x817e34, 0x5c742d, 0x7a8b3b, 0x8f8634, 0xa7963c])
      : rng.pick([0x40652c, 0x447039, 0x536d36, 0x53773c, 0x739546]);
    let n = base.clone(),
      left = n.clone(),
      right = n.clone();
    for (let i = 1; i <= 6; ++i) {
      let t = i / 6,
        r = width * Math.pow(Math.sin(PI * Math.min(0.99999, t)), 0.611);
      let m = base
        .add(u.scale(length * (0.239 * t + 0.761 * t * t)))
        .add(w.scale(lean * length * t * t))
        .add(_Z.scale(rise * (2 * t - t * t) - droop * t * t * t * 0.78));
      let l = m.add(w.sub(_Z.scale(0.312 + s * 0.204)).scale(r)),
        b = m.sub(w.add(_Z.scale(0.116 + s * 0.332)).scale(r));
      quad(n.clone(), left.clone(), l.clone(), m.clone(), new M(hue, -0.76));
      quad(n.clone(), m.clone(), b.clone(), right.clone(), new M(blendColour(hue, 0xffde87, 0.089), -0.76));
      n = m;
      left = l;
      right = b;
    }
  }
}

// Volumetric shrubs with dark, articulated branches and folded leaves.
// The hidden base captures the colour of close packed lower foliage.
export function hedge(start, end, width, high, hue = 0x538032, density = 92) {
  let u = end.sub(start).unit(),
    w = u.cross(_Z);
  let run = end.sub(start).len();
  let rng = new Dice((10523 + Math.abs(Math.trunc(start.x * 5419 + start.y * 1662))) >>> 0);
  let n = Math.max(1, Math.trunc(Math.ceil(run / 0.36)));
  let stride = run / n;
  for (let i = 0; i < n; i++) {
    let p = start.add(u.scale((i + 0.5) * stride));
    let h = high + rng.sample(-0.085, 0.064);
    let delta = new V(
      (Math.abs(u.x) * stride + Math.abs(w.x) * width) * 0.492,
      (Math.abs(u.y) * stride + Math.abs(w.y) * width) * 0.492,
      h * 0.41,
    );
    oval(
      p.add(_Z.scale(h * 0.539)),
      delta.clone(),
      new M(rng.tint(blendColour(hue, 0x142210, 0.51), 0.091)),
      8,
      5,
      0.556,
    );
    for (let side of [-1, 1]) {
      let b = p.add(w.scale(side * 0.15 * width));
      rod(p.clone(), b.add(_Z.scale(h * 0.55)), 0.017, new M(0x453b2d), 4, 0.006);
    }
    let buds = Math.trunc(stride * density * 2.31);
    if (i == 0 || i == n - 1) {
      let twig = new Dice((rng.seed + 2891) >>> 0);
      for (let end of [-1, 1]) {
        if (end < 0 ? i > 0 : i < n - 1) {
          continue;
        }
        for (let k = 0; k < Math.trunc(width * h * 118); k++) {
          let base = p
            .add(w.scale(twig.sample(-0.5 * width, 0.5 * width)))
            .add(_Z.scale(twig.sample(0.16 * h, 0.928 * h)))
            .add(u.scale(stride * 0.41 * end));
          let tip = base.add(u.scale(end * twig.sample(0.043, 0.11))).add(_Z.scale(twig.sample(0.02, 0.08)));
          for (let j = 0; j < 4; j++) {
            let az = 1.57 * j + twig.sample(-0.32, 0.41);
            let centre = base.add(tip.sub(base).scale(0.31 * j));
            let d = w
                .scale(Math.cos(az))
                .add(u.scale(Math.sin(az)))
                .scale(twig.sample(0.061, 0.115)),
              side = _Z.cross(d).scale(0.31);
            let ridge = centre.add(d.scale(0.6)).add(_Z.scale(twig.sample(0.008, 0.031)));
            quad(
              centre.clone(),
              ridge.sub(side),
              centre.add(d).add(_Z.scale(twig.sample(0.003, 0.052))),
              ridge.add(side),
              new M(twig.tint(hue, 0.179), -0.76),
            );
          }
        }
      }
    }
    for (let j = 0; j < buds; j++) {
      let r = rng.sample(-0.5, 0.5),
        c = rng.sample(0.19, 0.945),
        s = rng.sample() > 0.5 ? 1 : -1;
      let top = rng.sample() < 0.41;
      let bud = p
        .add(u.scale(r * stride))
        .add(w.scale(s * width * (top ? rng.sample(0.02, 0.56) : rng.sample(0.45, 0.614))))
        .add(_Z.scale(h * (top ? rng.sample(0.871, 1.07) : c)));
      let q = bud.add(_Z.scale(rng.sample(0.056, 0.131))).add(u.scale(rng.sample(-0.061, 0.061)));
      if (j % 4 == 0) {
        rod(bud.sub(_Z.scale(0.105)), q.clone(), 0.003, new M(0x67522e), 3, 0.001);
      }
      for (let k = 0; k < 4; k++) {
        let a = (k + rng.sample(0, 0.45)) * 1.571;
        let b = u.scale(Math.cos(a)).add(w.scale(Math.sin(a))),
          l = bud.add(q.sub(bud).scale(k * 0.3));
        let mid = l.add(b.scale(rng.sample(0.034, 0.067))).add(_Z.scale(rng.sample(0.005, 0.058)));
        let half = b.cross(_Z).scale(rng.sample(0.017, 0.043));
        let leaf = new M(rng.tint(hue, 0.152), -0.76);
        quad(
          l.clone(),
          mid.add(half),
          l.add(mid.sub(l).scale(1.86)).sub(_Z.scale(0.012)),
          mid.sub(half),
          duplicate(leaf),
        );
      }
    }
  }
}
