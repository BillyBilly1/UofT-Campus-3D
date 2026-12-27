import { polar, tri, prototype, hosta, softscapeBloom, sedge, chips } from './botany.js';
import { Z, X, Y } from '../../../simulation/campus/coordinates.js';
import { M } from '../../../engine/geometry/context.js';
import { duplicate, V, clamp } from '../../../engine/geometry/math.js';
import { quad, PI, B } from '../core/geometry.js';
import { Dice } from './design.js';
import { rootGround } from '../landscape/garden-soil.js';
import { put as _put, Leaf, Grit } from './debris.js';
import { Tree } from '../landscape/grove.js';
import { blendColour } from '../../../modeling/cast/campus/portrait.js';

export function annual(d, phase, fine) {
  let palette = [0xde8162, 0xdb7652, 0xeb9b8b, 0xdc7784, 0xcd6254];
  let tint = palette[Math.trunc(phase) % 5];
  for (let i = 0; i < (fine ? 7 : 3); i++) {
    let u = polar(i * 2.39996 + phase),
      side = Z.cross(u);
    let root = u.scale(0.044).sub(Z.scale(0.004)),
      tip = u.scale(d.sample(0.033, 0.137)).add(Z.scale(d.sample(0.128, 0.223)));
    let leaf = new M(d.tint(i % 2 ? 0x475e30 : 0x3a532e, 0.062), -0.76);
    tri(root.sub(side.scale(0.005)), root.add(side.scale(0.005)), tip.clone(), duplicate(leaf));
    for (let j = 0; j < (fine ? 6 : 3); j++) {
      let q = root.add(tip.sub(root).scale(0.31 + 0.099 * j));
      let dir = polar(phase + i + j * 2.39996),
        w = Z.cross(dir).scale(fine ? 0.024 : 0.044);
      let reach = q.add(dir.scale(d.sample(0.059, 0.092))).add(Z.scale(d.sample(-0.016, 0.033)));
      let mid = q.add(reach).scale(0.5).add(Z.scale(0.027));
      quad(q.clone(), mid.sub(w), reach.clone(), mid.add(w), duplicate(leaf));
    }
    if (!fine) {
      quad(
        tip.sub(side.scale(0.026)),
        tip.sub(u.scale(0.023)).add(Z.scale(0.017)),
        tip.add(side.scale(0.026)),
        tip.add(u.scale(0.024)),
        new M(tint),
      );
      continue;
    }
    let across = side.scale(0.017),
      along = u.add(Z.scale(0.31)).scale(0.017);
    for (let j = 0; j < 5; j++) {
      let a = (j * 2 * PI) / 5;
      let dir = across.scale(Math.cos(a)).add(along.scale(Math.sin(a)));
      let w = along
        .scale(Math.cos(a))
        .sub(across.scale(Math.sin(a)))
        .scale(0.694);
      let q = tip.add(dir).add(Z.scale(d.sample(0.002, 0.008)));
      let col = new M(d.tint(tint, 0.089));
      quad(tip.clone(), q.sub(w), q.add(dir.scale(0.53)).sub(w.scale(0.4)), q.clone(), duplicate(col));
      quad(tip.clone(), q.clone(), q.add(dir.scale(0.53)).add(w.scale(0.4)), q.add(w), duplicate(col));
    }
    tri(
      tip.sub(X.scale(0.004)).add(Z.scale(0.004)),
      tip.add(X.scale(0.004)).add(Z.scale(0.004)),
      tip.add(Y.scale(0.005)).add(Z.scale(0.006)),
      new M(0xedba73),
    );
  }
}

export class Nursery {
  constructor(garden) {
    this.g = garden;
    this.singles = 0;
    this.turf = 0;
    this.perennial = 0;
    this.wash = 0;
    this.litter = 0;
    this.hedgeBase = 0;
    this.d = new Dice(0xf20b4251);
    {
      this.singles = this.g.high.length >>> 0;
      for (let k = 0; k < 7; k++) {
        prototype(this.g, (fine) => {
          let r = new Dice((371129 + (Math.imul(20137, k >>> 0) >>> 0)) >>> 0);
          if (k < 4) {
            hosta(new V(0, 0, 0), r, 1, fine, k);
            if (k != 1) {
              for (let i = 0; i < 2; i++) {
                softscapeBloom(polar(i * 2.4 + k).scale(0.063), r, 1, fine, k ? 0x9784ad : 0xe1d7b6);
              }
            }
          } else {
            for (let i = 0; i < (fine ? 6 : 3); i++) {
              let p = polar(2.4 * i + k).scale(r.sample(0.04, 0.166));
              sedge(p.clone(), r, 0.159, r.sample(0.191, 0.354), fine ? 23 : 8, fine);
              if (k == 5) {
                softscapeBloom(p.clone(), r, 0.91, fine, 0xd2ba75);
              }
            }
          }
          if (fine) {
            for (let i = 0; i < 12; i++) {
              chips(
                polar(2.4 * i)
                  .scale(r.sample(0.037, 0.279))
                  .add(Z.scale(0.001)),
                r,
                0.8,
              );
            }
          }
        });
      }
      this.perennial = this.g.high.length >>> 0;
      for (let k = 0; k < 4; k++) {
        prototype(this.g, (fine) => {
          let r = new Dice((43711821 + (Math.imul(52331, k >>> 0) >>> 0)) >>> 0);
          annual(r, k, fine);
        });
      }
      this.turf = this.g.high.length >>> 0;
      for (let k = 0; k < 5; k++) {
        prototype(this.g, (fine) => {
          let r = new Dice((741022 + (Math.imul(2533, k >>> 0) >>> 0)) >>> 0);
          for (let i = 0; i < (fine ? 64 : 6); i++) {
            let a = i * 2.39996;
            let p = polar(a).scale(Math.sqrt(r.sample(0.001, 0.32)));
            let high = r.sample(0.022, 0.049) * (k == 3 ? 1.29 : 1);
            sedge(p.clone(), r, r.sample(0.022, 0.045), high, fine ? 5 : 2, fine, true);
          }
        });
      }
      this.wash = this.g.high.length >>> 0;
      for (let k = 0; k < 3; k++) {
        prototype(this.g, (fine) => {
          rootGround(k, fine);
        });
      }
      this.litter = this.g.high.length >>> 0;
      for (let k = 0; k < 5; k++) {
        prototype(this.g, (fine) => {
          let r = new Dice((275331 + (Math.imul(589213, k >>> 0) >>> 0)) >>> 0);
          for (let i = 0; i < (fine ? 26 : 4); i++) {
            let p = new V(r.sample(-0.48, 0.48), r.sample(-0.062, 0.062), 0.0007);
            if (fine) {
              _put(p.clone(), r.next(), i % 4 ? Leaf : Grit);
            } else {
              tri(
                p.sub(X.scale(0.03)),
                p.add(X.scale(0.03)),
                p.add(Y.scale(0.02)).add(Z.scale(0.008)),
                new M(0x675a37),
              );
            }
          }
        });
      }
    }
  }
  put(id, p, s, z, far, yaw) {
    this.g.placements.push(new Tree(id, p.clone(), yaw, s, z, far));
  }
  soil(p, radius) {
    this.put((this.wash + (this.d.next() % 3)) >>> 0, p.clone(), radius / 0.68, 1, 23, this.d.sample(0, 2 * PI));
  }
  clump(p, type, size) {
    this.put(
      (this.singles + (type >>> 0)) >>> 0,
      p.clone(),
      size,
      size * this.d.sample(0.817, 1.19),
      19,
      this.d.sample(0, 2 * PI),
    );
  }
  static mound(x, y, w, h) {
    let edge = Math.min(x, y, w - x, h - y);
    return 0.073 * clamp(edge / 0.59, 0, 1) + 0.003 * Math.sin(x * 5.1 + y * 1.17);
  }
  lawn(x, y, w, h, grade, density = 1, opening = null) {
    // Preserve the distribution of plants on either side of a new
    // threshold, even when regenerating the rest of the street.
    const gap=(a,b)=>opening && x+b>opening[0] && x+a<opening[1];
    let id = prototype(this.g, (fine) => {
      let m = Math.max(3, Math.trunc(Math.ceil(w / (fine ? 0.42 : 0.87)))),
        n = Math.max(3, Math.trunc(Math.ceil(h / (fine ? 0.42 : 0.87))));
      let pt = (i, j) => {
        let a = (w * i) / m,
          b = (h * j) / n;
        return new V(a, b, Nursery.mound(a, b, w, h));
      };
      let bank = new M(0x726551, 0.0217);
      for (let i = 0; i < m; i++) {
        if (gap(i*w/m,(i+1)*w/m)) continue;
        for (let j = 0; j < n; j++) {
          let a = pt(i, j),
            b = pt(i + 1, j),
            c = pt(i + 1, j + 1),
            e = pt(i, j + 1);
          let wavy = 0.091 + 0.069 * Math.sin(a.x * 2.13 + a.y * 0.837) + 0.043 * Math.cos(5.78 * a.x + 2.93 * a.y);
          let grass = new M(blendColour(0x364d2c, 0x8e7941, wavy), -0.693);
          quad(a.clone(), b.clone(), c.clone(), e.clone(), duplicate(grass));
          let skirt = (p, q) => {
            quad(p.clone(), p.sub(Z.scale(0.264)), q.sub(Z.scale(0.264)), q.clone(), duplicate(bank));
            let u = q.sub(p).unit(),
              out = Z.cross(u).scale(-1);
            let r = p.add(out.scale(0.081)),
              s = q.add(out.scale(0.081));
            quad(p.clone(), r.clone(), s.clone(), q.clone(), new M(0x807661, 0.0214));
            quad(r.clone(), r.sub(Z.scale(0.242)), s.sub(Z.scale(0.242)), s.clone(), new M(0x645b50));
          };
          if (!i || gap((i-1)*w/m,i*w/m)) {
            skirt(e.clone(), a.clone());
          }
          if (i == m - 1 || gap((i+1)*w/m,(i+2)*w/m)) {
            skirt(b.clone(), c.clone());
          }
          if (!j) {
            skirt(a.clone(), b.clone());
          }
          if (j == n - 1) {
            skirt(c.clone(), e.clone());
          }
        }
      }
    });
    this.put(id, new V(x, y, grade), 1, 1, 48, 0);
    for (let i = 0.31; i < w - 0.16; i += this.d.sample(0.56, 0.861) / density) {
      for (let j = 0.358; j < h - 0.17; j += this.d.sample(0.563, 0.809) / density) {
        let a = clamp(i + this.d.sample(-0.158, 0.163), 0.26, w - 0.241),
          b = clamp(j + this.d.sample(-0.158, 0.163), 0.231, h - 0.216);
        let e = Math.min(a, b, w - a, h - b);
        let scale = clamp(e / 0.52, 0.58, 1) * this.d.sample(0.705, 1.091);
        const z = grade + Nursery.mound(a, b, w, h);
        const turf = (this.turf + (this.d.next() % 5)) >>> 0;
        const depth = this.d.sample(0.714, 1.19),yaw=this.d.sample(0,2*PI);
        if(!gap(a-0.232,a+0.232)) this.put(turf,new V(x+a,y+b,z-0.008),scale,depth,13,yaw);
      }
    }
  }
  ribbon(start, end, width, raise, flowers = false, density = 1) {
    let len = end.sub(start).len();
    let axis = end.sub(start).unit(),
      side = Z.cross(axis);
    let r = width * 0.5;
    let id = prototype(this.g, (fine) => {
      let earth = new M(0x513d2e, 0.0217),
        border = new M(0x7b776f, 0.0214),
        seam = new M(0x534f46);
      B(0, -r, -0.08, len, r, raise, duplicate(earth));
      let w = flowers ? 0.037 : 0.071;
      for (let s of [-1, 1]) {
        B(0.003, r * s, -0.048, len - 0.003, (r + w) * s, raise + 0.023, duplicate(border));
        if (fine) {
          for (let q = 0.58; q < len; q += 0.765) {
            B(q, r * s, raise + 0.022, q + 0.009, (r + w) * s, raise + 0.025, duplicate(seam));
          }
        }
      }
      for (let x of [0, len]) {
        B(x - 0.019, -r, -0.066, x + 0.019, r, raise + 0.026, duplicate(border));
      }
      if (fine) {
        let r1 = new Dice((34051 + ((len * 725) >>> 0)) >>> 0);
        for (let j = 0; j < len * width * 27; j++) {
          chips(new V(r1.sample(0.02, len - 0.02), r1.sample(-r, r), raise + 0.001), r1, 0.747);
        }
      }
    });
    this.put(id, start.clone(), 1, 1, 23, Math.atan2(axis.y, axis.x));
    if (flowers) {
      for (let a = 0.104; a < len - 0.065; a += this.d.sample(0.134, 0.222)) {
        for (let j of [-1, 1]) {
          let p = start
            .add(axis.scale(a + j * 0.036))
            .add(side.scale(j * r * 0.44))
            .add(Z.scale(raise));
          this.put(
            (this.perennial + (this.d.next() % 4)) >>> 0,
            p.clone(),
            this.d.sample(0.72, 0.97),
            this.d.sample(0.76, 1.07),
            17,
            this.d.sample(0, 2 * PI),
          );
        }
      }
    } else {
      for (let a = 0.251; a < len - 0.162; a += this.d.sample(0.304, 0.611) / density) {
        let p = start
          .add(axis.scale(a))
          .add(side.scale(this.d.sample(-r * 0.475, r * 0.475)))
          .add(Z.scale(raise));
        let k = this.d.next() % 7 | 0;
        this.clump(p.clone(), k, this.d.sample(0.635, 1.061) * Math.min(1, width));
        if (width > 1.29) {
          this.clump(p.add(side.scale(r * 0.49)), this.d.next() % 7 | 0, this.d.sample(0.79, 1.1));
        }
      }
    }
  }
}
