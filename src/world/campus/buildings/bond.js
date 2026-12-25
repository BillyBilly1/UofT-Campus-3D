import { Z } from '../../../simulation/campus/coordinates.js';
import { quad } from '../core/geometry.js';
import { M } from '../../../engine/geometry/context.js';
import { Dice } from './design.js';
import { clamp } from '../../../engine/geometry/math.js';
import { blendColour } from '../../../modeling/cast/campus/portrait.js';

export class Course {
  constructor(p, along, dark) {
    this.o = p.clone();
    this.u = along.clone();
    this.outer = this.u.cross(Z);
    this.soot = dark;
    {
    }
  }
  at(x, z, d) {
    return this.o.add(this.u.scale(x)).add(this.outer.scale(d)).add(Z.scale(z));
  }
  lay(l, r, z0, z1, c = 0, radius = 0) {
    if (z1 <= z0 || r <= l) {
      return;
    }
    let clay = this.soot ? 0x463333 : 0x734b43,
      base = this.soot ? 0x736461 : 0xa19187;
    let height = this.soot ? 0.0769 : 0.0736,
      length = this.soot ? 0.218 : 0.211;
    let seed = (1029 * (this.o.x + this.o.y + 17)) >>> 0;
    let arch = radius > 0;
    let edge = (x) => {
      let dx = x - c;
      return arch ? z0 + Math.sqrt(Math.max(0, radius * radius - dx * dx)) : z0;
    };
    if (!arch) {
      quad(
        this.at(l, z0, -0.002),
        this.at(r, z0, -0.002),
        this.at(r, z1, -0.002),
        this.at(l, z1, -0.002),
        new M(base, -0.721),
      );
    }
    for (let j = Math.trunc(Math.floor(z0 / height)); j * height < z1; j++) {
      let width = j % 6 == 4 ? 0.5 * length : length;
      let shift = j % 2 ? width * 0.5 : 0;
      let edgeDrift = (i) => {
        return new Dice((seed + ((i * 271 + j * 593) >>> 0)) >>> 0).sample(-0.0041, 0.0041);
      };
      for (let i = Math.trunc(Math.floor((l + shift) / width)); i * width - shift < r; i++) {
        let d = new Dice(
          (((seed ^ (Math.imul(i >>> 0, 221713) >>> 0)) >>> 0) ^ (Math.imul(j >>> 0, 570991) >>> 0)) >>> 0,
        );
        if (!d.seed) {
          d.seed = 154781;
        }
        let a = Math.max(l, i * width - shift + edgeDrift(i) + d.sample(0.0028, 0.0051));
        let b = Math.min(r, (i + 1) * width - shift + edgeDrift(i + 1) - d.sample(0.0028, 0.0051));
        let bottom = Math.max(z0, j * height + d.sample(0.0034, 0.0054)),
          top = Math.min(z1, (j + 1) * height - d.sample(0.003, 0.0054));
        if (arch) {
          bottom = Math.max(bottom, Math.min(edge(a), edge(b)));
        }
        if (b - a < 0.004 || top - bottom < 0.006) {
          continue;
        }
        let f = d.sample(0.0017, 0.0059),
          h = d.sample(-0.0011, 0.0011);
        let erosion = Math.min(0.0019, 0.061 * (b - a));
        let nick = d.sample() < 0.104 ? Math.min(0.127 * (b - a), d.sample(0.003, 0.017)) : 0;
        let p = this.at(a, bottom, -0.002),
          q = this.at(b, bottom, -0.002),
          s = this.at(b, top, -0.002),
          t = this.at(a, top, -0.002);
        let P = this.at(a + erosion, bottom + erosion, f + h),
          Q = this.at(b - erosion, bottom + erosion * 0.81, f);
        let S = this.at(b - erosion, top - erosion, f - h),
          T = this.at(a + erosion + nick, top - erosion, f);
        let damp = clamp((0.84 - bottom + 0.21 * Math.sin(a * 3.8)) * 0.53, 0, 0.43);
        if (!this.soot && bottom > 1.72 && bottom < 1.89) {
          damp += 0.114;
        }
        let tone = blendColour(clay, 0x342a29, damp);
        if (d.sample() < 0.128) {
          tone = blendColour(tone, d.pick([0x2b262a, 0x856956, 0x9a6857]), 0.261);
        }
        let m = new M(d.tint(tone, 0.091), -0.721);
        quad(P.clone(), Q.clone(), S.clone(), T.clone(), m);
        quad(p.clone(), q.clone(), Q.clone(), P.clone(), m);
        if (bottom > 5.12) {
          continue;
        }
        quad(q.clone(), s.clone(), S.clone(), Q.clone(), m);
        quad(s.clone(), t.clone(), T.clone(), S.clone(), m);
        quad(t.clone(), p.clone(), P.clone(), T.clone(), m);
      }
    }
  }
}
