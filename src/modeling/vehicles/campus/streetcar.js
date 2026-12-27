import { M, scene, group, block } from '../../../engine/geometry/context.js';
import {
  length,
  noseX,
  centreY,
  gap,
  axleHalf,
  firstDoor,
  hinges,
  halfWidth,
} from '../../../simulation/campus/traffic.js';
import { V, duplicate, clamp, RandomStream } from '../../../engine/geometry/math.js';
import {
  box,
  quad,
  PI,
  face as _face,
  rod,
  steel,
  black,
  iron2,
  pole,
  front,
  ring as _ring,
} from '../../../world/campus/core/geometry.js';
import { X, Z, Y } from '../../../simulation/campus/coordinates.js';
import { patchMesh, oval } from '../../../world/campus/core/shapes.js';
import { glazing, railPane } from '../../../world/campus/buildings/interiors.js';
import { riderAt } from '../../../simulation/campus/riders.js';
import { blendColour } from '../../cast/campus/portrait.js';
import { weatherBay, warningStrip, roofOptics } from './door-markings.js';
import { rolled } from '../../../world/campus/core/craft.js';
import { doorway, cabinTrim } from './carriage.js';
import { coach, cuff } from '../../../simulation/campus/articulation.js';

export const scarlet = new M(0xc4142c, 0.666);

export const enamel = new M(0xf4f1ea, 0.823);

export const rubber = new M(0x19181c, 0.18);

export const frit = new M(0x16171c, 0.64);

export const alloy = new M(0x898887, 0.43);

export const skirt = new M(0xaf1226, 0.57);

export const nose = 1.52;

export const tail = length - 1.19;

export const sill = 1.132;

export const header = 2.684;

export const belt = 2.997;

export function at(x, y, z) {
  return new V(noseX + x, centreY + y, z);
}

export function panel(l, r, near, far, z, h, finish) {
  box(at(l, near, z), at(r, far, h), duplicate(finish));
}

export function ease(x) {
  x = clamp(x, 0, 1);
  return x * x * (3 - 2 * x);
}

export function sweep(x) {
  return 0.286 + 0.483 * ease((x - nose + 0.522) / 1.926);
}

export function fleetNumber(map, width, height, mat) {
  let point = (x, z) => {
    return map((x / 4.4 - 0.5) * width, z * height);
  };
  for (let i = 0; i < 4; i++) {
    let base = i * 1.135;
    let band = (a, b, c, d, e, f, g, h) => {
      quad(point(base + a, b), point(base + c, d), point(base + e, f), point(base + g, h), mat);
    };
    let rect = (x, z, w, h) => {
      band(x, z, x + w, z, x + w, z + h, x, z + h);
    };
    if (i == 0 || i == 2) {
      rect(0.55, 0, 0.22, 1);
      rect(0.035, 0.207, 0.899, 0.178);
      band(0.035, 0.385, 0.258, 0.385, 0.575, 0.813, 0.575, 0.997);
    } else {
      if (i == 1) {
        let loop = (t, k) => {
          return point(base + 0.481 + (0.455 - k * 0.208) * Math.cos(t), 0.35 + (0.35 - k * 0.161) * Math.sin(t));
        };
        for (let j = 0; j < 20; j++) {
          let t = (j * PI) / 10,
            u = ((j + 1) * PI) / 10;
          quad(loop(t, 0), loop(u, 0), loop(u, 1), loop(t, 1), mat);
        }
        let arc = (t, k) => {
          return point(base + 0.501 + (0.475 - 0.209 * k) * Math.cos(t), 0.407 + (0.593 - 0.175 * k) * Math.sin(t));
        };
        for (let j = 0; j < 11; j++) {
          let t = PI - (2.42 * j) / 11,
            u = t - 2.42 / 11;
          quad(arc(t, 0), arc(t, 1), arc(u, 1), arc(u, 0), mat);
        }
      } else {
        rect(0.04, 0, 0.89, 0.18);
        band(0.04, 0.18, 0.341, 0.18, 0.865, 0.557, 0.662, 0.622);
        let arc = (t, k) => {
          return point(base + 0.47 + (0.439 - 0.22 * k) * Math.cos(t), 0.694 + (0.306 - 0.165 * k) * Math.sin(t));
        };
        for (let j = 0; j < 13; j++) {
          let t = PI - (3.63 * j) / 13,
            u = t - 3.63 / 13;
          quad(arc(t, 0), arc(t, 1), arc(u, 1), arc(u, 0), mat);
        }
      }
    }
  }
}

let destinationFont;
export function destination(pos, pitch, shortSign) {
  let font = (destinationFont ??= Object.fromEntries([
    ['Q', [14, 17, 17, 17, 21, 18, 13]],
    ['6', [14, 16, 16, 30, 17, 17, 14]],
    ['C', [15, 16, 16, 16, 16, 16, 15]],
    ['R', [30, 17, 17, 30, 20, 18, 17]],
    ['L', [16, 16, 16, 16, 16, 16, 31]],
    ['0', [14, 17, 19, 21, 25, 17, 14]],
    ['5', [31, 16, 30, 1, 1, 17, 14]],
    [' ', Array(7).fill(0)],
    ['1', [4, 12, 4, 4, 4, 4, 14]],
    ['O', [14, 17, 17, 17, 17, 17, 14]],
    ['I', [31, 4, 4, 4, 4, 4, 31]],
    ['P', [30, 17, 17, 30, 16, 16, 16]],
    ['D', [30, 17, 17, 17, 17, 17, 30]],
    ['U', [17, 17, 17, 17, 17, 17, 14]],
    ['N', [17, 25, 25, 21, 19, 19, 17]],
    ['A', [14, 17, 17, 31, 17, 17, 17]],
    ['S', [15, 16, 16, 14, 1, 1, 30]],
    ['W', [17, 17, 17, 21, 21, 21, 10]],
    ['E', [31, 16, 16, 30, 16, 16, 31]],
    ['T', [31, 4, 4, 4, 4, 4, 4]],
  ]));
  let word = scene.dundasRun ? (shortSign ? '505' : '505 DUNDAS') : scene.queenRun ? (shortSign ? '501' : '501 QUEEN') : scene.carltonRun ? (shortSign ? '506' : '506 CARLTON') : shortSign ? '510' : '510 SPADINA';
  let left = -0.5 * (word.length * 6 - 1) * pitch;
  for (let letter of word) {
    let rows = font[letter];
    for (let i = 0; i < 7; i++) {
      for (let j = 0; j < 5; j++) {
        if (rows[i] & (16 >> j)) {
          let l = left + j * pitch,
            b = (6 - i) * pitch * 1.22;
          let w = 0.82 * pitch,
            h = 0.98 * pitch;
          quad(pos(l, b), pos(l + w, b), pos(l + w, b + h), pos(l, b + h), new M(0xffbc56, 3.9));
        }
      }
    }
    left += 6 * pitch;
  }
}

// The side badge consists of a stepped wing, an enamel shield and raised Ts.
export function badge(x, side, z) {
  let mid = at(x, side * 1.262, z);
  let paint = (a, b, c, d, m, height = 0) => {
    _face(
      mid
        .add(X.scale(a * -side))
        .add(Z.scale(b))
        .add(Y.scale(side * height)),
      X.scale(-side * (c - a)),
      Z.scale(d - b),
      m,
    );
  };
  for (let s of [-1, 1]) {
    for (let k = 0; k < 3; k++) {
      let w = 0.215 - 0.023 * k,
        h = -0.009 - 0.016 * k;
      paint(s * 0.051, h, s * w, h + 0.012, duplicate(scarlet));
    }
  }
  let corner = (a, b) => {
    return mid.sub(X.scale(a * side)).add(Z.scale(b));
  };
  quad(corner(-0.091, 0.083), corner(-0.047, -0.071), corner(0.047, -0.071), corner(0.091, 0.083), duplicate(scarlet));
  paint(-0.05, -0.082, 0.05, -0.069, duplicate(scarlet));
  paint(-0.039, 0.044, 0.039, 0.056, duplicate(enamel), 0.002);
  paint(-0.005, -0.054, 0.005, 0.044, duplicate(enamel), 0.002);
  for (let s of [-1, 1]) {
    paint(0.018 * s, 0.024, 0.061 * s, 0.032, duplicate(enamel), 0.002);
    if (s < 0) {
      paint(-0.044, -0.024, -0.036, 0.026, duplicate(enamel), 0.002);
    } else {
      paint(0.018, -0.024, 0.026, 0.026, duplicate(enamel), 0.002);
      paint(0.018, -0.024, 0.055, -0.016, duplicate(enamel), 0.002);
    }
  }
}

export class End {
  constructor(driver) {
    this.cab = driver;
    this.sign = this.cab ? -1 : 1;
    this.a = this.cab ? nose : tail;
    this.reach = this.cab ? nose : length - tail;
    {
    }
  }
  outward() {
    return X.scale(this.sign);
  }
  shell(q, z, f, r = 1.261) {
    let theta = q * PI * 0.5,
      c = Math.cos(theta),
      s = Math.sin(theta);
    return at(this.a + this.sign * f * c * (1 + 0.186 * s * s), this.sign * r * s * (1 + 0.079 * c * c), z);
  }
  arch(q) {
    if (!this.cab) {
      return 2.823 - 0.139 * ease((Math.abs(q) - 0.52) / 0.48);
    }
    return 2.952 - 0.092 * q * q - 0.176 * ease((Math.abs(q) - 0.61) / 0.39);
  }
  rake(h) {
    return this.reach - 0.119 - h * (this.cab ? 0.43 : 0.185) + 0.044 * h * (1 - h);
  }
  wind(q, h) {
    return this.shell(q, sill + h * (this.arch(q) - sill), this.rake(h), 1.248);
  }
  post(t) {
    return this.cab ? 0.661 + 0.091 * t + 0.092 * Math.pow(t, 6) : 0.766;
  }
  base() {
    let band = (lo, hi, z0, z1, f0, f1, r0, r1, m) => {
      let n = Math.max(3, Math.trunc(Math.ceil((hi - lo) * 26)));
      patchMesh(n, 1, m, (u, t) => {
        return this.shell(lo + (hi - lo) * u, z0 + (z1 - z0) * t, f0 + t * (f1 - f0), r0 + t * (r1 - r0));
      });
    };
    band(-1, 1, 0.149, 0.183, this.reach - 0.247, this.reach - 0.211, 1.17, 1.226, duplicate(skirt));
    for (let j = 0; j < 2; j++) {
      patchMesh(64, 1, duplicate(j ? enamel : scarlet), (u, t) => {
        let q = u * 2 - 1;
        let curve = this.cab
          ? sweep(this.shell(q, 0.286, this.reach - 0.187).x - noseX)
          : 0.286 + 0.483 * ease((Math.abs(q) - 0.57) / 0.43);
        let height = j ? curve + (0.615 - curve) * t : 0.183 + (curve - 0.183) * t;
        if (!this.cab) {
          height = j ? curve + (0.847 - curve) * t : height;
        }
        let f = j ? this.reach - 0.187 + 0.042 * t : this.reach - 0.211 + 0.024 * t;
        return this.shell(q, height, f, j ? 1.252 + 0.009 * t : 1.226 + 0.026 * t);
      });
    }
    if (this.cab) {
      band(-1, 1, 0.615, 0.635, this.reach - 0.145, this.reach - 0.135, 1.261, 1.261, duplicate(rubber));
    }
    if (this.cab) {
      band(-1, 1, 0.635, 0.846, this.reach - 0.135, this.reach - 0.134, 1.261, 1.261, duplicate(enamel));
    }
    band(-1, 1, 0.846, sill, this.reach - 0.134, this.rake(0), 1.261, 1.261, duplicate(enamel));
    band(-0.76, 0.76, 0.846, sill, this.reach - 0.119, this.reach - 0.104, 1.266, 1.266, duplicate(scarlet));
    band(-0.83, 0.83, 0.629, 0.659, this.reach - 0.14, this.reach - 0.017, 1.262, 1.269, duplicate(skirt));
    band(-0.83, 0.83, 0.659, 0.801, this.reach - 0.017, this.reach, 1.269, 1.269, duplicate(scarlet));
    band(-0.83, 0.83, 0.801, 0.835, this.reach, this.reach - 0.011, 1.269, 1.267, duplicate(scarlet));
    band(-0.83, 0.83, 0.835, 0.846, this.reach - 0.011, this.reach - 0.119, 1.267, 1.266, duplicate(skirt));
    band(-0.76, 0.76, sill, sill + 0.009, this.reach - 0.104, this.rake(0) - 0.005, 1.266, 1.246, duplicate(rubber));
    for (let s of [-1, 1]) {
      let q = 0.83 * s;
      quad(
        this.shell(q, 0.63, this.reach - 0.14),
        this.shell(q, 0.659, this.reach - 0.017, 1.269),
        this.shell(q, 0.835, this.reach - 0.011, 1.267),
        this.shell(q, 0.846, this.reach - 0.134),
        duplicate(skirt),
      );
      quad(
        this.shell(s * 0.76, 0.846, this.reach - 0.134),
        this.shell(s * 0.76, 0.846, this.reach - 0.119, 1.266),
        this.shell(s * 0.76, sill, this.reach - 0.104, 1.266),
        this.shell(s * 0.76, sill, this.rake(0)),
        duplicate(skirt),
      );
      for (let z of [0.312, 0.591]) {
        let p = this.shell(0.607 * s, z, this.reach - 0.17 + (z - 0.286) * 0.13);
        rod(p.sub(this.outward().scale(0.016)), p.add(this.outward().scale(0.009)), 0.009, new M(steel), 8);
      }
      rod(
        this.shell(0.56 * s, 0.288, this.reach - 0.184),
        this.shell(0.56 * s, 0.619, this.reach - 0.143),
        0.0034,
        new M(0x61565a),
        6,
      );
    }
    panel(this.a - 0.58, this.a + 0.58, -0.88, 0.88, 0.188, 0.342, new M(black));
    patchMesh(40, 1, new M(black), (u, t) => {
      return this.shell(2 * u - 1, 0.154, (this.reach - 0.248) * (1 - t), 1.172);
    });
    let p = this.shell(0, 0.493, this.reach - 0.153);
    rod(p.sub(this.outward().scale(0.04)), p.clone(), 0.036, duplicate(alloy), 18);
    rod(p.clone(), p.add(this.outward().scale(0.002)), 0.026, duplicate(rubber), 18);
    rod(p.add(this.outward().scale(0.002)), p.add(this.outward().scale(0.004)), 0.015, new M(steel), 12);
  }
  glass() {
    patchMesh(48, 16, glazing(railPane), (u, t) => {
      return this.wind((2 * u - 1) * this.post(t), t);
    });
    for (let s of [-1, 1]) {
      let edge = (t, k) => {
        let q = this.post(t) + k;
        return this.wind(s * q, t).add(Y.scale(s * this.sign).scale(0.013 * ease(k / 0.032)));
      };
      patchMesh(3, 16, duplicate(frit), (u, t) => {
        return edge(t, 0.016 * u);
      });
      patchMesh(6, 16, duplicate(enamel), (u, t) => {
        return edge(t, 0.016 + u * 0.089);
      });
      patchMesh(2, 16, duplicate(frit), (u, t) => {
        return edge(t, 0.105 + 0.019 * u).sub(Y.scale(s * this.sign * 0.013 * u));
      });
      patchMesh(12, 16, glazing(railPane), (u, t) => {
        let q = this.post(t) + 0.124;
        return this.wind(s * (q + u * (1 - q)), t);
      });
      for (let h of [0, 1]) {
        patchMesh(32, 1, duplicate(rubber), (u, w) => {
          return this.wind(s * u, h)
            .add(Y.scale(0.014 * s * this.sign * w))
            .add(Z.scale((h * 2 - 1) * 0.008 * w));
        });
      }
      if (this.cab) {
        let pt = (q, t) => {
          return this.wind(q, t).add(this.outward().scale(0.037));
        };
        if (s < 0) {
          let hub = pt(-0.23, 0.018),
            joint = pt(-0.45, 0.224),
            blade = pt(-0.52, 0.398);
          rod(hub.sub(this.outward().scale(0.05)), hub.clone(), 0.028, duplicate(rubber), 16);
          rod(hub.clone(), joint.clone(), 0.013, duplicate(rubber));
          rod(hub.add(Y.scale(0.023)), joint.add(Y.scale(0.023)), 0.008, duplicate(rubber));
          rod(joint.clone(), blade.clone(), 0.011, new M(iron2));
          for (let j = 0; j < 8; j++) {
            let tip = (v) => {
              return pt(-0.585 + 0.136 * v, 0.115 + v * 0.621);
            };
            rod(tip(j / 8), tip((j + 1) / 8), 0.012, duplicate(rubber), 6);
          }
        }
      }
    }
  }
  cap() {
    let shoulder = (q) => {
      return belt + 0.073 * (this.cab ? 1 : 0.65) * (1 - ease((Math.abs(q) - 0.56) / 0.44));
    };
    let rim = (q, h) => {
      return this.shell(q, this.arch(q) + h * (shoulder(q) - this.arch(q)), this.rake(1) + 0.023 - 0.026 * h, 1.261);
    };
    patchMesh(56, 1, duplicate(rubber), (u, h) => {
      let q = u * 2 - 1;
      return this.wind(q, 1)
        .scale(1 - h)
        .add(rim(q, 0).scale(h));
    });
    let cut = this.cab ? 0.858 : 0;
    for (let s of [-1, 1]) {
      patchMesh(18, 14, duplicate(enamel), (u, h) => {
        let q = cut + (this.cab ? 0.134 : 0) * (1 - Math.sqrt(Math.max(0, 1 - h * h)));
        return rim(s * (q + (1 - q) * u), h);
      });
    }
    if (this.cab) {
      patchMesh(36, 14, duplicate(scarlet), (u, h) => {
        return rim((2 * u - 1) * (cut + 0.134 * (1 - Math.sqrt(Math.max(0, 1 - h * h)))), h);
      });
    }
    let dome = (q, h) => {
      let angle = h * PI * 0.5;
      let z = shoulder(q) + (3.446 - shoulder(q)) * Math.sin(angle);
      return this.shell(q, z, (this.rake(1) - 0.003) * Math.cos(angle), 1.261 - 0.331 * (1 - Math.cos(angle)));
    };
    patchMesh(56, 14, duplicate(scarlet), (u, h) => {
      return dome(u * 2 - 1, h);
    });
    if (this.cab) {
      let stamp = (x, z) => {
        let u = Math.asin(x / 1.135) * 0.63661977 * 0.833;
        let t = (z + 0.023) / 0.118;
        return rim(u, t).add(this.outward().scale(0.004));
      };
      fleetNumber(stamp, 0.391, 0.086, duplicate(enamel));
    }
    for (let s of [-1, 1]) {
      let led = dome(s * 0.394, 0.145);
      let dir = this.outward()
        .add(Y.scale(s * this.sign * 0.453))
        .add(Z.scale(0.32))
        .unit();
      rod(led.sub(dir.scale(0.035)), led.add(dir.scale(0.012)), 0.059, duplicate(skirt), 20);
      rod(led.add(dir.scale(0.012)), led.add(dir.scale(0.016)), 0.044, new M(black), 20);
      rod(
        led.add(dir.scale(0.016)),
        led.add(dir.scale(0.023)),
        0.033,
        this.cab ? new M(0x365bff, 2.83) : new M(0xd81928, 1.75),
        20,
      );
      for (let j = -1; j <= 1; j++) {
        rod(
          led.add(dir.scale(0.022)).add(Z.scale(j * 0.012)),
          led.add(dir.scale(0.026)).add(Z.scale(j * 0.012)),
          0.004,
          this.cab ? new M(0x94b9ff, 3.51) : duplicate(scarlet),
          6,
        );
      }
    }
  }
  lamps() {
    for (let s of [-1, 1]) {
      let bar = (start, end, z, h, height, m) => {
        patchMesh(12, 1, m, (u, t) => {
          let zz = z + h * t;
          return this.shell(
            s * (start + (end - start) * u),
            zz,
            this.reach - 0.119 + (0.015 * (zz - 0.846)) / 0.286 + height,
            1.266 + height,
          );
        });
      };
      bar(0.047, 0.236, 0.96, 0.036, 0.004, duplicate(rubber));
      bar(0.051, 0.233, 0.969, 0.019, 0.006, this.cab ? new M(0xffedd7, 2.78) : new M(0xff2722, 3.14));
      bar(0.461, 0.684, 0.96, 0.031, 0.004, duplicate(skirt));
      bar(0.472, 0.674, 0.966, 0.015, 0.006, new M(0xff9a38, 1.49));
      for (let j = 0; j < 2; j++) {
        let q = (j ? 0.404 : 0.306) * s;
        let p = this.shell(q, 0.979, this.reach - 0.112, 1.266);
        let axis = this.shell(q + 0.0005, 0.979, this.reach - 0.112, 1.266)
          .sub(this.shell(q - 0.0005, 0.979, this.reach - 0.112, 1.266))
          .cross(Z)
          .unit();
        let lens = (start, end, r, m) => {
          rod(p.add(axis.scale(start)), p.add(axis.scale(end)), r, m, 24);
        };
        lens(-0.028, 0.007, 0.087, duplicate(skirt));
        lens(0.007, 0.01, 0.075, duplicate(rubber));
        lens(0.01, 0.013, 0.065, duplicate(this.cab ? alloy : skirt));
        lens(0.013, 0.016, 0.055, this.cab ? (j ? new M(0xa96137, 0.58) : new M(0xfff3db, 5)) : new M(0xf30e23, 3.7));
        if (!j) {
          lens(0.016, 0.022, 0.034, this.cab ? new M(0xfff8eb, 5.2) : new M(0xe2101c, 2.55));
        }
      }
    }
  }
  cabin() {
    let liner = (q, h, depth) => {
      let p = this.wind(q, h).sub(at(this.a, 0, 0));
      return at(this.a, 0, p.z).add(new V(p.x, p.y, 0).scale(depth));
    };
    patchMesh(52, 2, duplicate(rubber), (u, t) => {
      let q = u * 2 - 1;
      return liner(q, 1 - t * 0.094, 0.993);
    });
    patchMesh(52, 3, duplicate(rubber), (u, t) => {
      let q = u * 2 - 1;
      return liner(q, 0.907, 0.997)
        .scale(1 - t)
        .add(at(this.a, (u * 2 - 1) * this.sign * 1.14, 2.474).scale(t));
    });
    patchMesh(52, 2, new M(iron2), (u, t) => {
      let q = u * 2 - 1;
      return liner(q, 0.055, 1)
        .scale(1 - t)
        .add(at(this.a, q * this.sign * 1.162, 1.166).scale(t));
    });
    patchMesh(52, 2, duplicate(rubber), (u, t) => {
      let q = u * 2 - 1;
      return liner(q, 0.057 * t, 0.997);
    });
    for (let s of [-1, 1]) {
      patchMesh(5, 16, duplicate(rubber), (u, t) => {
        return liner(s * (this.post(t) + u * 0.124), t, 0.966);
      });
      patchMesh(16, 1, duplicate(rubber), (u, t) => {
        return liner(s * this.post(u), u, 1 - t * 0.037);
      });
    }
    let edge = this.a + this.sign * (this.cab ? 0.453 : 0.393);
    panel(edge, edge - this.sign * 0.17, -0.745, 0.745, 2.411, 2.701, new M(black));
    destination(
      (x, z) => {
        return at(edge + 0.004 * this.sign, this.sign * x, 2.478 + z);
      },
      0.0142,
      !this.cab,
    );
    panel(this.a - this.sign * 0.232, this.a + this.sign * 0.64, -0.795, 0.795, 0.295, 1.124, new M(0x34363b));
    panel(this.a - this.sign * 0.26, this.a + this.sign * 0.647, -0.946, 0.946, 1.099, 1.167, duplicate(rubber));
    if (!this.cab) {
      for (let s of [-1, 1]) {
        panel(this.a + this.sign * 0.02, this.a - this.sign * 1.1, s * 0.697, s * 1.115, 0.39, 0.838, new M(iron2));
        panel(this.a + this.sign * 0.02, this.a - this.sign * 1.1, s * 0.627, s * 1.084, 0.838, 0.916, new M(0x941629));
        panel(this.a + this.sign * 0.02, this.a - this.sign * 1.1, s * 1.023, s * 1.084, 0.916, 1.484, new M(0x991724));
        rod(
          at(this.a - this.sign * 0.97, s * 0.62, 0.4),
          at(this.a - this.sign * 0.97, s * 0.62, 2.62),
          0.021,
          new M(0xd9a737),
        );
      }
      return;
    }
    panel(this.a + 0.072, this.a + 0.179, -1.17, 1.17, 0.36, 0.739, new M(iron2));
    panel(this.a - 0.024, this.a + 1.25, -1.219, 1.219, 2.434, 2.619, duplicate(rubber));
    panel(this.a + 1.221, this.a + 1.232, -0.441, 0.441, 1.037, 2.239, new M(0x28292f));
    for (let s of [-1, 1]) {
      panel(this.a - 0.023, this.a + 0.036, s * 1.121, s * 1.24, 1.13, 2.681, new M(black));
    }
    panel(this.a + 1.23, this.a + 1.287, -1.19, 1.19, 0.378, 1.038, new M(0x3c393e));
    panel(this.a + 1.23, this.a + 1.287, -1.19, 1.19, 2.238, 2.67, new M(0x3c393e));
    for (let s of [-1, 1]) {
      panel(this.a + 1.23, this.a + 1.282, s * 0.43, s * 1.192, 1.038, 2.238, new M(0x39373a));
      panel(this.a - 0.45, this.a - 0.067, s * 0.11, s * 0.535, 1.162, 1.303, new M(black));
      panel(this.a - 0.065, this.a - 0.057, s * 0.127, s * 0.497, 1.174, 1.287, new M(0x224970, 1.21));
      for (let k = 0; k < 6; k++) {
        panel(
          this.a - 0.057,
          this.a - 0.052,
          s * (0.156 + 0.048 * k),
          s * (0.182 + 0.048 * k),
          1.205,
          1.226,
          new M(k % 2 ? 0x52748c : 0x589977),
        );
      }
      panel(this.a - 0.312, this.a + 0.156, s * 0.65, s * 0.754, 1.168, 1.245, new M(iron2));
      rod(at(this.a + 0.049, s * 0.704, 1.23), at(this.a + 0.099, s * 0.704, 1.407), 0.024, new M(black), 10);
    }
    panel(this.a + 0.436, this.a + 0.875, -0.25, 0.25, 0.404, 1.05, new M(iron2));
    panel(this.a + 0.847, this.a + 0.929, -0.259, 0.259, 1.012, 1.878, new M(0x323237));
    panel(this.a - 0.11, this.a + 0.34, -0.353, 0.353, 0.537, 0.583, duplicate(rubber));
    riderAt(at(this.a + 0.666, 0, 1.137), 2, true);
  }
  spray() {
    let specks = new RandomStream((this.cab ? 4642 : 517) >>> 0);
    let rnd = () => {
      return specks.fraction();
    };
    for (let k = 0; k < 520; k++) {
      let q = (rnd() - 0.5) * 1.46;
      let y = rnd(),
        z = 0.297 + 0.298 * y * y;
      let x = this.shell(q, z, this.reach - 0.15).x - noseX;
      let lo = this.cab ? sweep(x) : 0.286 + 0.483 * ease((Math.abs(q) - 0.57) / 0.43);
      if (z < lo + 0.003) {
        continue;
      }
      let radius = 0.0011 + 0.006 * Math.pow(rnd(), 5);
      let point = (u, v) => {
        let j = Math.floor(32 * u) / 32,
          f = 32 * (u - j);
        let side = (t) => {
          let edge = this.cab
            ? sweep(this.shell(t, 0.286, this.reach - 0.187).x - noseX)
            : 0.286 + 0.483 * ease((Math.abs(t) - 0.57) / 0.43);
          let h = (v - edge) / ((this.cab ? 0.615 : 0.847) - edge);
          return this.shell(t, v, this.reach - 0.1861 + 0.042 * h, 1.253 + 0.009 * h);
        };
        return side(j)
          .scale(1 - f)
          .add(side(j + 1 / 32).scale(f));
      };
      let patina = new M(blendColour(0xbdb8ac, 0x4f4540, Math.pow(rnd(), 3)));
      for (let j = 0; j < 5; j++) {
        let edge = (id) => {
          let th = (2 * PI * id) / 5;
          return point(q + radius * 0.49 * Math.cos(th), z + radius * Math.sin(th));
        };
        let p = point(q, z).add(this.outward().scale(0.00042));
        quad(p.clone(), edge(j), edge(j + 1), edge(j + 1), duplicate(patina));
      }
    }
  }
  build() {
    this.base();
    this.glass();
    this.cap();
    this.lamps();
    this.cabin();
    this.spray();
  }
}

// EPDM bellows. Each valley follows the sides, two rounded shoulders and
// the roof. Short inner cuffs close the gaps without closing the passage.
export function jointCover(center) {
  let a = center - gap * 0.5,
    b = center + gap * 0.5;
  panel(a, b, -1.088, 1.088, 0.215, 0.416, new M(iron2));
  panel(a, b, -1.07, 1.07, 2.614, 2.803, duplicate(rubber));
  for (let s of [-1, 1]) {
    panel(a, b, 1.06 * s, 1.098 * s, 0.329, 2.722, duplicate(rubber));
    for (let x of [a, b]) {
      panel(x - 0.018, x + 0.018, s * 1.18, s * 1.267, 0.199, 3.013, duplicate(rubber));
      rod(at(x, 1.157 * s, 3.005), at(x, 0.989 * s, 3.392), 0.055, duplicate(rubber), 10);
    }
  }
  let rib = (x, h, r) => {
    let pi = PI * 0.5;
    let side = h < 0.5 ? -1 : 1;
    let u = Math.min(h, 1 - h) * 2;
    let z = 0.19,
      y = 0.979;
    if (u < 0.08) {
      let t = (u / 0.08) * pi;
      z += 0.139 * (1 - Math.cos(t));
      y = 1.047 + (0.137 + r) * Math.sin(t);
    } else {
      if (u < 0.63) {
        z = 0.329 + ((u - 0.08) / 0.55) * 2.71;
        y = 1.184 + r;
      } else {
        if (u < 0.82) {
          let t = ((u - 0.63) / 0.19) * pi;
          z = 3.039 + (0.34 + r) * Math.sin(t);
          y += (0.205 + r) * Math.cos(t);
        } else {
          z = 3.379 + r;
          y *= 1 - (u - 0.82) / 0.18;
        }
      }
    }
    return at(x, side * y, z);
  };
  for (let j = 0; j < 9; j++) {
    let strip = (from, to, r, t, m) => {
      patchMesh(1, 36, m, (u, h) => {
        return rib(a + ((j + from + (to - from) * u) * gap) / 9, h, r + (t - r) * u);
      });
    };
    strip(0, 0.424, 0, 0.064, new M(0x252328));
    strip(0.424, 0.57, 0.064, 0.065, new M(0x36343b));
    strip(0.57, 1, 0.065, 0, new M(0x222126));
  }
}

export function truck(x) {
  panel(x - 1.22, x + 1.22, -0.61, 0.61, 0.099, 0.325, duplicate(rubber));
  let tyre = new M(0x686262, 0.148),
    face = new M(0x474343, 0.123),
    wear = new M(0xaaa49b, 0.148);
  class Band {
    constructor(lateral = 0, radius = 0, finish = new M()) {
      this.lateral = lateral;
      this.radius = radius;
      this.finish = finish;
    }
  }
  let bands = [
    new Band(0.771, 0.087, new M(iron2)),
    new Band(0.763, 0.132, new M(iron2)),
    new Band(0.767, 0.213, new M(iron2)),
    new Band(0.739, 0.237, duplicate(face)),
    new Band(0.723, 0.26, duplicate(face)),
    new Band(0.721, 0.306, duplicate(tyre)),
    new Band(0.722, 0.316, duplicate(tyre)),
    new Band(0.726, 0.321, duplicate(tyre)),
    new Band(0.731, 0.322, duplicate(tyre)),
    new Band(0.736, 0.32, duplicate(tyre)),
    new Band(0.739, 0.314, duplicate(wear)),
    new Band(0.74, 0.305, duplicate(wear)),
    new Band(0.743, 0.301, duplicate(wear)),
    new Band(0.747, 0.3, duplicate(tyre)),
    new Band(0.758, 0.3, duplicate(wear)),
    new Band(0.784, 0.3, duplicate(tyre)),
    new Band(0.814, 0.299, duplicate(tyre)),
    new Band(0.835, 0.296, duplicate(face)),
    new Band(0.84, 0.29, duplicate(face)),
    new Band(0.84, 0.257, duplicate(tyre)),
    new Band(0.835, 0.252, duplicate(rubber)),
    new Band(0.824, 0.239, new M(iron2)),
    new Band(0.829, 0.216, new M(iron2)),
    new Band(0.84, 0.199, duplicate(face)),
    new Band(0.84, 0.106, new M(iron2)),
    new Band(0.85, 0.086, new M(iron2)),
  ];
  for (let w of [x - axleHalf, x + axleHalf]) {
    rod(at(w, -0.865, 0.321), at(w, 0.865, 0.321), 0.09, new M(iron2), 12);
    for (let s of [-1, 1]) {
      let steps = 48;
      let ring = (i, b) => {
        let a = (i % steps) * ((2 * PI) / steps);
        return at(w + b.radius * Math.sin(a), s * b.lateral, 0.321 - b.radius * Math.cos(a));
      };
      for (let i = 1; i < bands.length; i++) {
        let a = bands[i - 1],
          b = bands[i];
        for (let j = 0; j < steps; j++) {
          let k = s > 0 ? j : j + 1,
            l = s > 0 ? j + 1 : j;
          quad(ring(k, a), ring(k, b), ring(l, b), ring(l, a), duplicate(a.finish));
        }
      }
      rod(at(w, s * 0.839, 0.321), at(w, s * 0.86, 0.321), 0.207, new M(0x535056, 0.38), 24);
      rod(at(w, s * 0.86, 0.321), at(w, s * 0.98, 0.321), 0.109, duplicate(rubber), 16);
      panel(w - 0.286, w + 0.286, s * 0.98, s * 1.044, 0.092, 0.304, new M(0x29272c));
      for (let j of [-0.23, 0.23]) {
        rod(at(w + j, s * 0.92, 0.263), at(w + j, s * 0.92, 0.564), 0.079, new M(steel), 10);
      }
    }
  }
}

export function deck(a, b, body) {
  panel(a, b, -1.166, 1.166, 0.171, 0.382, new M(0x27252b));
  panel(a, b, -1.137, 1.137, 0.382, 0.412, new M(0x454347));
  panel(a, b, -1.18, 1.18, 2.593, 2.738, new M(0xaaa6a0, -1.33));
  panel(a, b, -1.148, 1.148, 2.738, 3.047, new M(0x55545a));
  panel(a, b, -0.941, 0.941, 3.047, 3.436, duplicate(scarlet));
  for (let s of [-1, 1]) {
    patchMesh(1, 12, duplicate(scarlet), (u, t) => {
      let angle = PI * 0.5 * t;
      return at(a + (b - a) * u, s * (0.93 + 0.331 * Math.cos(angle)), belt + 0.449 * Math.sin(angle));
    });
    panel(a, b, 1.081 * s, 1.257 * s, header, belt, duplicate(enamel));
    panel(a, b, 0.97 * s, 1.2 * s, 2.53, header, new M(black));
    panel(a + 0.046, b - 0.046, 0.783 * s, 0.876 * s, 2.572, 2.591, new M(0xffefd7, 1.67));
    panel(a + 0.045, b - 0.045, 0.732 * s, 0.761 * s, 2.505, 2.592, new M(0xa5a3a0));
    rod(
      at(a + (body == 0 ? 1.32 : 0.066), 0.487 * s, 2.179),
      at(b - (body == 4 ? 1.21 : 0.066), 0.487 * s, 2.179),
      0.018,
      new M(0x959698, 0.62),
    );
    for (let x of [a + 0.075, b - 0.075]) {
      if ((body == 0 && x < a + 0.2) || (body == 4 && x > b - 0.2)) {
        continue;
      }
      rod(at(x, 0.487 * s, 0.407), at(x, 0.487 * s, 2.58), 0.018, new M(0xe8a331));
      rod(at(x, 0.487 * s, 2.18), at(x, 1.157 * s, 2.18), 0.015, new M(steel));
    }
    if (body == 1 && s > 0) {
      badge(a + 0.556, s, 2.842);
    }
  }
  let c = (a + b) * 0.5;
  for (let s of [-1, 1]) {
    panel(a + 0.12, b - 0.12, 0.61 * s, 0.724 * s, 3.42, 3.542, new M(black));
    panel(a + 0.144, b - 0.144, 0.722 * s, 0.771 * s, 3.463, 3.59, new M(0x75716d));
  }
  if (body != 1) {
    panel(c - 1.215, c + 1.215, -0.791, 0.791, 3.494, 3.739, new M(0x746e69));
    panel(c - 1.225, c + 1.225, -0.796, 0.796, 3.738, 3.766, duplicate(alloy));
    for (let s of [-1, 1]) {
      panel(c - 0.98, c + 0.98, s * 0.792, s * 0.798, 3.528, 3.693, new M(iron2));
      for (let k = 0; k < 5; k++) {
        panel(c - 0.98, c + 0.98, s * 0.799, s * 0.817, 3.542 + k * 0.032, 3.553 + k * 0.032, new M(0x888480));
      }
      pole(c + 0.562 * s + noseX, centreY, 3.765, 3.796, 0.417, new M(iron2), 24);
      for (let k = -6; k <= 6; k++) {
        let d = Math.sqrt(0.167 - k * k * 0.004);
        panel(c + 0.562 * s + 0.063 * k - 0.009, c + 0.562 * s + 0.063 * k + 0.009, -d, d, 3.795, 3.81, new M(steel));
      }
    }
  }
}

export function paintBay(l, r, s) {
  let w = r - l;
  let strip = (lower, upper, y0, y1, m) => {
    patchMesh(l < 2.81 ? 18 : 1, 1, m, (u, t) => {
      let x = l + w * u;
      let lo = lower < 0 ? sweep(x) : lower,
        high = upper < 0 ? sweep(x) : upper;
      return at(x, s * (y0 + (y1 - y0) * t), lo + (high - lo) * t);
    });
  };
  strip(0.149, 0.183, 1.17, 1.226, duplicate(skirt));
  strip(0.183, -1, 1.226, 1.252, duplicate(scarlet));
  strip(-1, sill, 1.252, 1.261, duplicate(enamel));
  panel(l, r, s * 1.081, s * 1.189, 0.269, 1.134, new M(0x8b8883, -1.33));
  panel(l, r, s * 1.066, s * 1.236, sill, 1.168, duplicate(frit));
  panel(l, r, s * 1.144, s * 1.251, 2.547, header, duplicate(frit));
  for (let x of [l + 0.014, r - 0.014]) {
    panel(x - 0.017, x + 0.017, s * 1.089, s * 1.258, 1.13, header, duplicate(frit));
    panel(x - 0.003, x + 0.003, s * 1.257, s * 1.262, header, belt, new M(0x545357));
  }
  panel(l + 0.001, l + 0.009, 1.226 * s, 1.255 * s, 0.206, 0.766, new M(0x671823));
  panel(l + 0.001, l + 0.009, 1.248 * s, 1.261 * s, 0.769, sill, new M(0x665d5c));
  front(noseX + (l + r) * 0.5, centreY + s * 1.248, 1.157, w - 0.048, 1.409, glazing(railPane), -s);
  for (let x of [l + 0.036, r - 0.036]) {
    panel(x - 0.004, x + 0.004, s * 1.246, s * 1.254, 1.146, 2.646, duplicate(rubber));
  }
  panel(l, r, 1.237 * s, 1.256 * s, 2.526, 2.562, duplicate(frit));
  panel(l, r, 1.231 * s, 1.255 * s, 1.132, 1.173, duplicate(frit));
  if (l == nose && s > 0) {
    panel(r - 0.14, r - 0.026, s * 1.247, s * 1.265, 0.805, 1.096, new M(0xaca4a3));
    panel(r - 0.137, r - 0.029, s * 1.265, s * 1.266, 0.812, 1.092, duplicate(enamel));
    panel(r - 0.129, r - 0.04, 1.266, 1.268, 1.055, 1.073, new M(0x635c54));
    for (let j = 0; j < 4; j++) {
      for (let i = 0; i < 4; i++) {
        let x = r - 0.123 + i * 0.021,
          z = 0.968 + j * 0.018;
        rod(at(x, 1.266, z), at(x, 1.269, z), 0.0055, new M(0x484242), 7);
      }
    }
    for (let i = 0; i < 4; i++) {
      panel(r - 0.124, r - 0.043, 1.266, 1.268, 0.831 + i * 0.014, 0.837 + i * 0.014, new M(0x5c5855));
    }
    for (let f of [0.062, 0.102]) {
      rod(at(r - f, 1.266, 0.902), at(r - f, 1.269, 0.902), 0.017, new M(0x282329), 8);
    }
  }
  weatherBay(l, r, s, l > 2.88 && w > 1.35);
  if (l > 2.88 && w > 1.35) {
    let m = (l + r) * 0.5;
    panel(l + 0.079, r - 0.079, s * 1.243, s * 1.258, 0.229, 0.721, new M(0x861326));
    rolled(
      at(l + 0.086, Math.min(s * 1.23, s * 1.266), 0.221),
      at(r - 0.086, Math.max(s * 1.23, s * 1.266), 0.707),
      0.017,
      duplicate(scarlet),
      2,
    );
    for (let x of [l + 0.137, r - 0.137]) {
      rod(at(x, s * 1.263, 0.271), at(x, s * 1.268, 0.271), 0.013, new M(0x76141c), 8);
      rod(at(x, s * 1.268, 0.271), at(x, s * 1.269, 0.271), 0.006, duplicate(alloy), 6);
    }
    panel(m - 0.096, m + 0.096, s * 1.256, s * 1.263, 0.915, 1.059, new M(0x655e60));
    panel(m - 0.089, m + 0.089, s * 1.262, s * 1.266, 0.922, 1.052, duplicate(enamel));
    panel(m - 0.037, m + 0.037, s * 1.266, s * 1.268, 0.943, 0.952, new M(0x9d9894));
  }
}

export function door(a, b, count, ramp) {
  let width = (b - a) / count;
  doorway(a, b, count == 1 ? (a < 15 ? 0 : 4) : a < 15 ? 1 : 3);
  panel(a, b, 1.097, 1.215, 0.164, 0.349, duplicate(rubber));
  panel(a, b, 1.086, 1.248, 2.501, header, duplicate(frit));
  panel(a + 0.025, b - 0.025, 1.104, 1.268, 0.333, 0.375, duplicate(alloy));
  panel(a + 0.027, b - 0.027, 1.121, 1.269, 0.373, 0.384, new M(0xc99741));
  for (let k = 0; k < count; k++) {
    scene.joint = (firstDoor + (count == 1 ? (a < 15 ? 0 : 5) : (a < 15 ? 1 : 3) + k)) >>> 0;
    let l = a + width * k,
      r = l + width,
      m = (l + r) * 0.5;
    for (let x of [l + 0.026, r - 0.026]) {
      panel(x - 0.026, x + 0.026, 1.117, 1.265, 0.362, 2.585, duplicate(rubber));
    }
    panel(l, r, 1.137, 1.259, 0.37, 0.456, new M(black));
    panel(l, r, 1.147, 1.261, 0.855, 0.991, new M(black));
    panel(l, r, 1.146, 1.255, 2.451, 2.59, duplicate(frit));
    front(noseX + m, centreY + 1.247, 0.446, width - 0.089, 0.418, glazing(railPane), -1);
    front(noseX + m, centreY + 1.247, 0.982, width - 0.089, 1.483, glazing(railPane), -1);
    for (let z of [0.402, 0.872, 0.952, 2.501]) {
      panel(l + 0.048, r - 0.048, 1.249, 1.262, z, z + 0.006, new M(iron2));
    }
    let loc = m + (k == 0 ? -0.18 : 0.18) * width;
    rod(at(loc, 1.109, 0.674), at(loc, 1.109, 2.476), 0.019, new M(0xf0a934));
    for (let { x: x, y: z, z: rad } of [new V(loc, 1.214, 0.045), new V(m, 1.705, 0.054)]) {
      rod(at(x, 1.23, z), at(x, 1.268, z), rad, duplicate(rubber), 16);
      rod(at(x, 1.268, z), at(x, 1.269, z), rad * 0.913, new M(0xb81d2c), 16);
      rod(at(x, 1.269, z), at(x, 1.27, z), rad * 0.395, z < 1.4 ? new M(0x8fb88c, 1.74) : duplicate(enamel), 12);
    }
    panel(m - 0.057, m + 0.057, 1.246, 1.253, 1.439, 1.593, new M(ramp ? 0x25518b : 0xe0dacf));
    if (ramp) {
      _ring(at(m - 0.008, 1.256, 1.493), X.clone(), Z.clone(), 0.032, 0.004, duplicate(enamel), 12);
      rod(at(m - 0.011, 1.256, 1.498), at(m - 0.004, 1.256, 1.555), 0.006, duplicate(enamel), 6);
      rod(at(m - 0.004, 1.256, 1.557), at(m - 0.004, 1.263, 1.557), 0.013, duplicate(enamel), 12);
      rod(at(m - 0.008, 1.256, 1.51), at(m + 0.029, 1.256, 1.51), 0.005, duplicate(enamel), 6);
      rod(at(m + 0.029, 1.256, 1.51), at(m + 0.045, 1.256, 1.477), 0.005, duplicate(enamel), 6);
    } else {
      rod(at(m - 0.031, 1.255, 1.537), at(m + 0.032, 1.255, 1.489), 0.009, new M(iron2));
      panel(m - 0.046, m + 0.046, 1.254, 1.256, 1.457, 1.464, new M(black));
      for (let z = 0; z < 3; z++) {
        panel(m - 0.045, m + 0.045, 1.253, 1.256, 1.56 + z * 0.009, 1.564 + z * 0.009, new M(0x534a4a));
      }
    }
    if (!k) {
      warningStrip(m, 2.121, count == 1, ramp);
    }
  }
  scene.joint = 1;
  for (let j = 0; j < 7; j++) {
    let d = 1.145 + 0.016 * j;
    panel(a + 0.031, b - 0.031, d, d + 0.009, 0.381, 0.386, new M(j == 6 ? 0xb29039 : 0x878580, 0.264));
  }
  for (let side of [a - 0.023, b + 0.023]) {
    panel(side - 0.027, side + 0.027, 1.072, 1.242, 0.385, 2.539, duplicate(rubber));
  }
  for (let x of [a - 0.184, b + 0.184]) {
    rod(at(x, 1.247, 0.971), at(x, 1.266, 0.971), 0.047, new M(0x9a9690), 16);
    rod(at(x, 1.266, 0.971), at(x, 1.269, 0.971), 0.033, new M(0x631620, 0.72), 16);
  }
  let x = (a + b) * 0.5;
  rod(at(x, 1.249, 2.837), at(x, 1.268, 2.837), 0.077, duplicate(enamel), 20);
  oval(at(x, 1.257, 2.819), new V(0.041, 0.012, 0.04), new M(0x302d34, 0.83), 12, 8);
}

export function pantograph() {
  let hinge = hinges[1] - 0.79;
  panel(hinge - 2.418, hinge + 0.129, -0.677, 0.677, 3.453, 3.542, new M(iron2));
  for (let s of [-1, 1]) {
    for (let x of [hinge - 0.211, hinge - 2.214]) {
      for (let j = 0; j < 4; j++) {
        pole(noseX + x, centreY + 0.433 * s, 3.54 + j * 0.05, 3.582 + j * 0.05, 0.082, new M(0x5a4240), 12);
      }
    }
    panel(hinge - 2.266, hinge - 0.114, s * 0.369, s * 0.499, 3.719, 3.792, new M(iron2));
  }
  let low = at(hinge - 0.13, 0, 3.778),
    elbow = at(hinge + 1.004, 0, 4.662),
    top = at(hinge - 0.908, 0, 5.548);
  rod(low.clone(), elbow.clone(), 0.066, new M(iron2), 12, 0.051);
  for (let p of [low.clone(), elbow.clone(), top.clone()]) {
    rod(p.sub(Y.scale(0.493)), p.add(Y.scale(0.493)), 0.059, new M(0x494544), 12);
  }
  for (let s of [-1, 1]) {
    rod(low.add(Y.scale(0.325 * s)), elbow.add(Y.scale(0.307 * s)), 0.021, new M(steel));
    rod(elbow.add(Y.scale(0.377 * s)), top.add(Y.scale(0.453 * s)), 0.034, new M(iron2), 10);
    rod(
      elbow.add(Y.scale(0.359 * s)).sub(Z.scale(0.054)),
      top.add(Y.scale(0.385 * s)).sub(Z.scale(0.063)),
      0.012,
      new M(0x918982),
    );
    for (let d of [-0.188, 0.188]) {
      let tip = top.add(X.scale(d)).add(Z.scale(0.156));
      rod(top.add(Y.scale(0.434 * s)), tip.add(Y.scale(0.534 * s)), 0.021, new M(iron2));
      rod(tip.clone(), tip.add(Y.scale(0.718 * s)), 0.019, duplicate(rubber));
      rod(tip.add(Y.scale(0.718 * s)), tip.add(Y.scale(0.898 * s)).sub(Z.scale(0.038)), 0.014, new M(iron2));
      rod(
        tip.add(Y.scale(0.898 * s)).sub(Z.scale(0.038)),
        tip.add(Y.scale(0.985 * s)).sub(Z.scale(0.17)),
        0.013,
        new M(iron2),
      );
    }
  }
}

export function seat(x, s, rider, seatPair) {
  let outer = s * 0.868;
  let number = seatPair ? 2 : 1;
  let inner = outer - s * 0.413 * (number - 1);
  let blue = (x > 7 && x < 10.4) || (x > 19 && x < 21.9);
  let cloth = new M(blue ? 0x345580 : 0xa81e34, -0.16);
  panel(x - 0.087, x + 0.126, s * 0.67, s * 1.054, 0.423, 0.762, new M(0x747275));
  panel(x - 0.128, x + 0.141, s * 0.642, s * 1.059, 0.413, 0.453, new M(iron2));
  panel(x - 0.124, x + 0.126, inner - 0.122 * s, s * 1.061, 0.706, 0.763, new M(0x524d50));
  for (let j = 0; j < 6; j++) {
    panel(x - 0.058, x + 0.104, 0.665 * s, 0.673 * s, 0.509 + j * 0.023, 0.517 + j * 0.023, new M(iron2));
  }
  for (let i = 0; i < number; i++) {
    let y = outer - 0.413 * i * s;
    rolled(at(x - 0.232, y - 0.201, 0.762), at(x + 0.233, y + 0.201, 0.838), 0.033, new M(0xaaa9a7, 0.28), 2);
    oval(at(x - 0.03, y, 0.844), new V(0.217, 0.194, 0.065), duplicate(cloth), 16, 8, 0.41);
    oval(at(x + 0.189, y, 1.167), new V(0.058, 0.205, 0.37), new M(0xb4b5b4, 0.31), 16, 10, 0.37);
    for (let sign of [-1, 1]) {
      rod(at(x + 0.235, y + sign * 0.119, 1.333), at(x + 0.249, y + sign * 0.119, 1.333), 0.011, duplicate(alloy), 8);
      rod(at(x + 0.237, y + sign * 0.119, 0.946), at(x + 0.249, y + sign * 0.119, 0.946), 0.011, duplicate(alloy), 8);
    }
    panel(x + 0.244, x + 0.249, y - 0.089, y + 0.089, 1.269, 1.296, new M(blue ? 0x4269a2 : 0x832135));
    for (let j = 0; j < 4; j++) {
      panel(
        x + 0.248,
        x + 0.251,
        y - 0.084,
        y + 0.084 - j * 0.027,
        1.229 + j * 0.009,
        1.232 + j * 0.009,
        new M(0x787374),
      );
    }
    oval(at(x + 0.138, y, 1.166), new V(0.042, 0.188, 0.31), duplicate(cloth), 16, 10, 0.4);
  }
  for (let q of [inner - 0.176 * s, inner + 0.096 * s]) {
    rod(at(x + 0.194, q, 1.486), at(x + 0.194, q, 1.587), 0.014, new M(iron2), 6);
  }
  rod(at(x + 0.194, inner - 0.176 * s, 1.587), at(x + 0.194, inner + 0.096 * s, 1.587), 0.016, new M(iron2), 8);
  if (rider < 0) {
    return;
  }
  riderAt(at(x + 0.002, outer - 0.049 * s, 0.985), rider);
}

export function module(i) {
  let a = i ? hinges[i - 1] + gap * 0.5 : nose,
    b = i < 4 ? hinges[i] - gap * 0.5 : tail;
  let c = (a + b) * 0.5;
  deck(a, b, i);
  cabinTrim(a, b, i);
  if (i % 2 == 0) {
    truck(i == 0 ? 4.97 : i == 2 ? length * 0.5 : length - 4.97);
  }
  for (let s of [-1, 1]) {
    let bay = (l, r) => {
      paintBay(l, r, s);
    };
    if (i == 0 || i == 4) {
      let l = i == 0 ? 2.933 : length - 3.315,
        r = l + 1.048;
      bay(a, l);
      if (s > 0) {
        door(l, r, 1, false);
      } else {
        bay(l, r);
      }
      bay(r, b);
      let x = i == 0 ? 1.912 : length - 1.694;
      fleetNumber(
        (u, z) => {
          return at(x - s * u, s * 1.264, z + 0.955);
        },
        0.36,
        0.116,
        duplicate(rubber),
      );
      let q = i ? b - 0.123 : a + 0.129;
      panel(q - 0.127, q + 0.127, s * 1.244, s * 1.268, 2.641, 2.699, duplicate(enamel));
      panel(q - 0.085, q + 0.085, s * 1.251, s * 1.269, 2.621, 2.644, duplicate(alloy));
      roofOptics(q, s, 2.672);
      for (let j = 0; j < 3; j++) {
        seat((i ? a + 0.58 : r + 0.53) + j * 0.788, s, j == 1 && s < 0 ? i * 3 : -1, true);
      }
      if (s < 0) {
        seat((l + r) * 0.5, s, i ? 9 : -1, false);
      }
    } else {
      if (i == 2) {
        bay(a, c);
        bay(c, b);
        if (s > 0) {
          fleetNumber(
            (u, z) => {
              return at(b - 0.252 - u, 1.264, z + 0.957);
            },
            0.357,
            0.112,
            duplicate(rubber),
          );
        }
        for (let j = 0; j < 5; j++) {
          seat(a + 0.569 + j * 0.774, s, j == (s > 0 ? 2 : 0) ? (s > 0 ? 5 : 7) : -1, true);
        }
      } else {
        if (s > 0) {
          let center = c + (i == 1 ? 0.39 : -0.378);
          bay(a, center - 0.774);
          door(center - 0.774, center + 0.774, 2, i == 1);
          bay(center + 0.774, b);
          if (i == 3) {
            seat(b - 0.64, s, 8, false);
          }
        } else {
          bay(a, c);
          bay(c, b);
          for (let j = 0; j < 5; j++) {
            seat(a + 0.639 + j * 0.907, s, j == 2 ? i * 3 + 1 : -1, j < 2);
          }
        }
      }
    }
    if ((i == 0 || i == 2 || i == 4) && s > 0) {
      let signX = i == 0 ? b - 1.35 : b - 1.082;
      if (i == 4) {
        signX = a + 1.12;
      }
      panel(signX - 0.758, signX + 0.758, s * 1.121, s * 1.194, 2.294, 2.535, new M(black));
      destination((u, z) => {
        return at(signX - u, 1.202, z + 2.35);
      }, 0.0153);
    }
    for (let j = 0; j < 5; j++) {
      let x = a + 0.53 + (j * (b - a - 1.06)) / 4;
      if ((i == 0 && x < a + 1.32) || (i == 4 && x > b - 1.26)) {
        continue;
      }
      if (j % 3 == 0) {
        rod(at(x, 0.491 * s, 2.173), at(x, 0.491 * s, 2.583), 0.018, new M(0x767775));
      }
      for (let q of [-0.056, 0.056]) {
        rod(at(x + q, 0.487 * s, 2.184), at(x, 0.487 * s, 2.024), 0.01, new M(iron2), 6);
      }
      _ring(at(x, 0.487 * s, 1.966), X.clone(), Z.clone(), 0.061, 0.011, new M(0xcd8d2d), 10);
    }
  }
}

export function tram() {
  group(scene.dundasRun ? 'TTC / 505 Dundas at Yonge' : scene.carltonRun && scene.stopped ? 'TTC / 506 College at Yonge' : scene.queenRun ? 'TTC / 501 Queen' : 'TTC / 510 Spadina - unit 4642');
  let rig = (car, bellows, build) => {
    let start = scene.v.length;
    build();
    for (let k = start; k < scene.v.length; k += 3) {
      let a = scene.v[k];
      if (a.joint != 1) {
        continue;
      }
      let bone = coach(car) >>> 0;
      if (bellows) {
        bone = cuff(car, a.p.y + scene.v[k + 1].p.y + scene.v[k + 2].p.y < 3 * centreY) >>> 0;
      }
      for (let q = 0; q < 3; q++) {
        scene.v[k + q].joint = bone;
      }
    }
  };
  for (let i = 0; i < 5; i++) {
    if (i) {
      rig(i - 1, true, () => {
        jointCover(hinges[i - 1]);
      });
    }
    rig(i, false, () => {
      module(i);
    });
  }
  rig(0, false, () => {
    new End(true).build();
  });
  rig(4, false, () => {
    new End(false).build();
  });
  rig(1, false, () => {
    pantograph();
  });
  block(noseX, centreY - halfWidth, noseX + length, centreY + halfWidth);
}
