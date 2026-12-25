import { V, clamp, duplicate } from '../../../engine/geometry/math.js';
import { Z, Y, X } from '../../../simulation/campus/coordinates.js';
import { blendColour } from '../../../modeling/cast/campus/portrait.js';
import { PI, quad, rod, box } from '../core/geometry.js';
import { scene, M, block } from '../../../engine/geometry/context.js';
import { catenary } from '../streets/lights.js';
import { Dice } from './design.js';
import { wcGrade } from '../../../simulation/campus/grade.js';
import { strap } from '../streets/crossing.js';

export const n = 76;

export class Cedar {
  constructor(foot = new V(), lean = new V(), h = 0, seed = 0) {
    this.foot = foot;
    this.lean = lean;
    this.h = h;
    this.seed = seed;
  }
  centre(v) {
    return this.foot.add(Z.scale(v)).add(this.lean.scale((0.049 * v) / this.h));
  }
  yaw(a, v) {
    return a + 0.009 * Math.sin(a * 7 + v * 3.89) + 0.018 * Math.sin(2 * a - v * 0.77) + 0.014 * v;
  }
  radius(a, v) {
    let r = 0.157 - 0.065 * (v / this.h);
    r += 0.0034 * Math.sin(5 * a + v * 0.527) + 0.0021 * Math.cos(13 * a - v * 0.481);
    r += 0.0007 * Math.sin(a * 37 + v * 3.81 + this.seed) + 0.0013 * Math.cos(a * 21 + v * 2.63);
    return r;
  }
  at(a, v, offset = 0) {
    let b = this.yaw(a, v);
    return this.centre(v).add(new V(Math.cos(b), Math.sin(b), 0).scale(this.radius(a, v) + offset));
  }
  grain(a, v, bleach, tint) {
    let edge = 1.709 + 0.177 * Math.sin(a * 3 + this.seed) + 0.107 * Math.sin(a * 11 - this.seed) + 0.16 * bleach;
    let worn = clamp((v - edge + 0.203) / 0.605, 0, 1);
    let stain = clamp(1 - v / 0.867, 0, 1);
    let untreated = blendColour(0x795f4c, 0xb69f8a, clamp(0.198 + 0.209 * bleach, 0.0, 0.47));
    let wet = blendColour(0x281f1f, 0x7b6857, stain * 0.92);
    let col = blendColour(wet, untreated, worn * worn * (3 - 2 * worn));
    let k = 0.083 * tint + 0.031 * Math.sin(a * 24 + this.seed + v * 3.51) + 0.018 * bleach;
    return blendColour(col, k > 0 ? 0xc9b8a4 : 0x211e20, Math.abs(k));
  }
  shaft(r) {
    let phase = Array(76).fill(0),
      colour = Array(76).fill(0),
      split = Array(76).fill(0),
      bleach = Array(76).fill(0);
    for (let i = 0; i < n; i++) {
      phase[i] = ((i + r.sample(-0.28, 0.28)) * 2 * PI) / n;
      colour[i] = r.sample(-1.451, 0.687);
      split[i] = i % 9 == 4 ? r.sample(0.0031, 0.0063) : 0;
      bleach[i] = r.sample(-1.3, 1);
    }
    let section = (k, z) => {
      let slit = 0.5 + 0.5 * Math.cos(phase[k] * 3 - z * 1.155 - this.seed);
      return this.at(phase[k], z, -split[k] * slit);
    };
    for (let i = 0; i < n; i++) {
      let k = (i + 1) % n;
      let lo = -0.086;
      for (let j = 0; j < 32; j++) {
        let hi = j < 22 ? 0.088 + 0.1334 * j : 2.8894 + (this.h - 2.8894) * (j - 21) * 0.1;
        let a = section(i, lo),
          b = section(k, lo),
          c = section(k, hi),
          d = section(i, hi);
        let start = scene.v.length;
        let t = colour[i] - (split[i] + split[k]) * 157;
        let tint = this.grain(phase[i], lo, bleach[i], t);
        quad(a.clone(), b.clone(), c.clone(), d.clone(), new M(tint, -0.718));
        for (let j = start; j < scene.v.length; j++) {
          let p = scene.v[j].p.clone();
          let index = p.sub(b).len() < 0.0001 || p.sub(c).len() < 0.0001 ? k : i;
          scene.v[j].rgb = this.grain(phase[index], p.z - this.foot.z, bleach[index], t) >>> 0;
          scene.v[j].v = (p.z - this.foot.z + 0.086) / (this.h + 0.086);
        }
        lo = hi;
      }
      let top = this.centre(this.h);
      quad(section(i, this.h), section(k, this.h), top.clone(), top.clone(), new M(0x695144));
    }
  }
  grainChecks(r) {
    for (let i = 0; i < 332; i++) {
      let a = r.sample(0, 2 * PI),
        z = r.sample(0.025, 3.966),
        w = r.sample(0.0034, 0.021);
      let run = i < 26 ? r.sample(0.218, 1.913) : r.sample(0.027, 0.369);
      let count = i < 26 ? 8 : 2;
      let y = z;
      let point = this.at(a, z, 0.002),
        l = point.clone(),
        t = point.clone();
      let base = this.grain(a, z, 0, 0);
      for (let j = 1; j <= count; j++) {
        let f = j / count,
          d = w * Math.sin(f * PI);
        a += r.sample(-0.011, 0.011);
        y = z + f * run;
        let u = this.at(a - d, y, 0.0023),
          v = this.at(a + d * 0.61, y, 0.0021);
        quad(l.clone(), t.clone(), v.clone(), u.clone(), new M(blendColour(base, 0x221c1b, r.sample(0.393, 0.762))));
        if (i < 26 && j > 1 && j < count) {
          quad(
            t.clone(),
            this.at(a + d, y - run / count, 0.0007),
            this.at(a + d * 1.4, y, 0.0011),
            v.clone(),
            new M(blendColour(base, 0xaf8971, 0.447)),
          );
        }
        l = u;
        t = v;
      }
    }
    for (let i = 0; i < 14; i++) {
      let a = r.sample(0.012, 6.28),
        z = r.sample(0.592, 3.239);
      let sx = r.sample(0.021, 0.107),
        sz = sx * r.sample(0.187, 0.327);
      let weathered = blendColour(this.grain(a, z, 0, 0), 0x79604a, 0.447);
      let mark = (j, k, lift) => {
        let t = (2 * PI * j) / 11;
        return this.at(a + sx * Math.cos(t) * k, z + sz * Math.sin(t) * k, lift);
      };
      for (let j = 0; j < 11; j++) {
        let a = mark(j, 0.787, 0.0031),
          b = mark(j + 1, 0.787, 0.0031);
        quad(a.clone(), b.clone(), mark(j + 1, 1.1, 0.0016), mark(j, 1.1, 0.0016), new M(r.tint(weathered, 0.047)));
        let centre = mark(j, 0, 0.0003);
        quad(a.clone(), b.clone(), centre.clone(), centre.clone(), new M(0x35231a, -0.718));
      }
    }
    for (let i = 0; i < 143; i++) {
      let a = r.sample(-2.97, 3.13),
        z = r.sample(0.861, 2.124);
      let size = r.sample(0.0008, 0.0047),
        f = size * 7.52;
      let base = this.at(a, z, 0.0019);
      let left = this.at(a - f, z - size, 0.0011),
        right = this.at(a + f * 0.51, z - size * 1.4, 0.0018);
      let upper = this.at(a + f, z + size, 0.0021),
        cap = this.at(a - f * 0.64, z + size * 1.8, 0.0019);
      let shade = new M(r.pick([0x1d1c1e, 0x5a4e41, 0x312720, 0x614b40]), -0.718);
      quad(left.clone(), right.clone(), upper.clone(), cap.clone(), duplicate(shade));
      if (i % 6) {
        continue;
      }
      let torn = base.add(Z.scale(size * 2.3)).add(new V(Math.cos(a), Math.sin(a), 0).scale(0.0036));
      quad(cap.clone(), upper.clone(), torn.clone(), torn.clone(), new M(r.pick([0x9f9892, 0xc3bdaf, 0x91857e])));
    }
    for (let i = 0; i < 46; i++) {
      let a = r.sample(-2.87, 3.11),
        z = r.sample(0.764, 2.187);
      let l = this.at(a - 0.043, z, 0.0035),
        t = this.at(a + 0.046, z + r.sample(-0.008, 0.008), 0.0057);
      let steel = new M(r.pick([0x8d837b, 0x453a32, 0x7f6959, 0x976954]), 0.32);
      if (i % 3) {
        rod(l.clone(), t.clone(), 0.00138, duplicate(steel), 4);
        rod(l.clone(), this.at(a - 0.043, z, -0.008), 0.00141, duplicate(steel), 4);
        if (i % 7) {
          rod(t.clone(), this.at(a + 0.046, z, -0.008), 0.00139, duplicate(steel), 4);
        }
      } else {
        rod(this.at(a, z, -0.013), this.at(a, z, 0.0056), 0.0041, duplicate(steel), 7, 0.0063);
      }
    }
  }
}

// A service loop falls below the insulator and turns back into a bored
// wall sleeve. The stand-off leaves a clear working gap in front of the
// brick and keeps the top of the wire away from the eave.
export function service(from, face, side, slack) {
  let front = Y.scale(side),
    head = face.add(front.scale(0.188));
  let iron = new M(0x595552, 0.27),
    ceramic = new M(0x685244, 0.391),
    wire = new M(0x242328, 0.218);
  box(
    face.sub(X.scale(0.063)).sub(Z.scale(0.119)).sub(front.scale(0.027)),
    face.add(X.scale(0.063)).add(Z.scale(0.118)).add(front.scale(0.044)),
    duplicate(iron),
  );
  for (let z of [-0.084, 0.082]) {
    let a = face.add(Z.scale(z)).add(front.scale(0.041));
    rod(a.clone(), a.add(front.scale(0.026)), 0.015, new M(0x756d62), 6);
  }
  rod(face.add(front.scale(0.039)), head.clone(), 0.026, duplicate(iron), 7);
  rod(head.sub(Z.scale(0.048)), head.add(Z.scale(0.064)), 0.029, duplicate(ceramic), 8);
  for (let u of [-0.046, 0.031]) {
    rod(head.add(Z.scale(u)), head.add(Z.scale(u + 0.021)), 0.047, duplicate(ceramic), 9);
  }
  catenary(from.clone(), head.clone(), slack, 0.0083, duplicate(wire), 15);
  let p = head.clone();
  for (let i = 1; i <= 14; i++) {
    let t = i / 14;
    let q = head
      .add(X.scale(0.083 * Math.sin(t * PI)))
      .add(front.scale(0.038 * Math.sin(t * PI) - 0.142 * t * t))
      .sub(Z.scale(0.286 * t + 0.198 * Math.sin(PI * t)));
    rod(p.clone(), q.clone(), 0.0088, duplicate(wire), 5);
    p = q;
  }
  rod(face.sub(Z.scale(0.286)).sub(front.scale(0.057)), p.add(front.scale(0.027)), 0.026, duplicate(iron), 8, 0.039);
  rod(
    face.sub(Z.scale(0.286)).sub(front.scale(0.027)),
    face.sub(Z.scale(0.286)).add(front.scale(0.019)),
    0.062,
    new M(0x62594e),
    8,
  );
}

export function equipmentTimber(x, y, h, turn) {
  let r = new Dice((x * 461 + 10241) >>> 0);
  let pole = new Cedar(new V(x, y, wcGrade(x, y)), new V(Math.cos(turn), Math.sin(turn), 0), h, r.sample(0.1, 6.28));
  pole.shaft(r);
  pole.grainChecks(r);
  for (let t of [2.327, 3.96, 5.874, 6.031]) {
    strap(pole.centre(t), 0.1707 - t * 0.0057, 2);
  }
  block(x - 0.134, y - 0.136, x + 0.137, y + 0.131);
}
