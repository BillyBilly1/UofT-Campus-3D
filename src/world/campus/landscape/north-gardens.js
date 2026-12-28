import { V, clamp, duplicate } from '../../../engine/geometry/math.js';
import { Elm, Spring, Chestnut, Plane, Norway, Sugar, Crimson, Birch, Linden, Broad, diameter } from './tree-sites.js';
import { Z, X, Y } from '../../../simulation/campus/coordinates.js';
import { quad, PI, rod, B, face, pole } from '../core/geometry.js';
import { M, block, group } from '../../../engine/geometry/context.js';
import { Dice, place } from '../buildings/design.js';
import { paths } from '../../../simulation/campus/north-routes.js';
import {
  quadstone,
  buff,
  brick,
  sidneybank,
  stone,
  locate,
  quadGrade,
  pavement,
} from '../../../simulation/campus/north-walk.js';
import { borders } from '../buildings/north-borders.js';
import { Tree } from './grove.js';

export class gardensSpecimen {
  constructor(p = new V(), type = 0, width = 0, height = 0) {
    this.p = p;
    this.type = type;
    this.width = width;
    this.height = height;
  }
}

export const population = [
  new gardensSpecimen(new V(198.83, 35.997, 0.126), Elm >>> 0, 0.641, 0.741),
  new gardensSpecimen(new V(208.34, 37.96, 0.127), Spring >>> 0, 0.683, 0.713),
  new gardensSpecimen(new V(215.57, 48.46, 0.126), Chestnut >>> 0, 1.167, 1.147),
  new gardensSpecimen(new V(207.33, 63.81, 0.125), Plane >>> 0, 1.077, 1.13),
  new gardensSpecimen(new V(223.26, 58.83, 0.124), Norway >>> 0, 0.928, 1.026),
  new gardensSpecimen(new V(231.37, 65.47, 0.124), Elm >>> 0, 0.738, 0.889),
  new gardensSpecimen(new V(237.28, 54.84, 0.125), Sugar >>> 0, 0.882, 0.974),
  new gardensSpecimen(new V(243.86, 48.01, 0.124), Crimson >>> 0, 0.643, 0.781),
  new gardensSpecimen(new V(252.57, 61.35, 0.126), Birch >>> 0, 0.859, 0.873),
  new gardensSpecimen(new V(263.61, 70.8, 0.127), Linden >>> 0, 0.856, 0.939),
  new gardensSpecimen(new V(274.87, 53.56, 0.124), Broad >>> 0, 0.942, 0.946),
  new gardensSpecimen(new V(282.57, 65.38, 0.126), Norway >>> 0, 0.781, 0.939),
  new gardensSpecimen(new V(274.35, 45.26, 0.124), Spring >>> 0, 0.787, 0.835),
  new gardensSpecimen(new V(265.38, 39.56, 0.124), Elm >>> 0, 0.58, 0.687),
  new gardensSpecimen(new V(166.62, 76.1, 0.054), Broad >>> 0, 0.913, 0.892),
  new gardensSpecimen(new V(168.02, 94.39, 0.054), Plane >>> 0, 0.791, 1.017),
  new gardensSpecimen(new V(183.13, 101.15, 0.047), Sugar >>> 0, 0.851, 0.942),
  new gardensSpecimen(new V(202.85, 101.33, 0.046), Norway >>> 0, 0.854, 0.943),
  new gardensSpecimen(new V(267.5, 101.12, 0.067), Linden >>> 0, 0.801, 0.897),
  new gardensSpecimen(new V(299.83, 99.28, 0.067), Broad >>> 0, 0.789, 0.989),
  new gardensSpecimen(new V(330.48, 13.37, 0.125), Elm >>> 0, 0.613, 0.693),
  new gardensSpecimen(new V(331.31, 24.101, 0.123), Spring >>> 0, 0.543, 0.618),
  new gardensSpecimen(new V(331.14, 38.61, 0.109), Norway >>> 0, 0.895, 0.989),
  new gardensSpecimen(new V(330.23, 56.44, 0.108), Plane >>> 0, 0.943, 0.977),
  new gardensSpecimen(new V(331.76, 70.19, 0.106), Sugar >>> 0, 0.772, 0.871),
  new gardensSpecimen(new V(331.3, 88.07, 0.122), Linden >>> 0, 0.822, 0.906),
  new gardensSpecimen(new V(330.61, 101.34, 0.121), Elm >>> 0, 0.984, 1.119),
  new gardensSpecimen(new V(505.24, 30.17, 0.613), Norway >>> 0, 1.057, 1.112),
  new gardensSpecimen(new V(517.93, 23.44, 0.611), Plane >>> 0, 0.846, 0.923),
  new gardensSpecimen(new V(530.17, 27.28, 0.613), Elm >>> 0, 0.937, 1.024),
  new gardensSpecimen(new V(536.26, 36.5, 0.613), Sugar >>> 0, 0.732, 0.864),
  new gardensSpecimen(new V(503.54, 58.67, 0.611), Chestnut >>> 0, 0.91, 0.957),
  new gardensSpecimen(new V(523.95, 62.58, 0.613), Broad >>> 0, 1.012, 1.109),
  new gardensSpecimen(new V(531.86, 52.03, 0.611), Birch >>> 0, 0.817, 0.874),
  new gardensSpecimen(new V(539.05, 66.92, 0.611), Spring >>> 0, 0.923, 1.107),
  // Inside the narrow court between the refectory and Morrison.
  new gardensSpecimen(new V(510.198, 102.493, 0.18), Linden, 0.325, 0.473),
  new gardensSpecimen(new V(516.084, 102.493, 0.18), Birch, 0.421, 0.594),
  new gardensSpecimen(new V(520.736, 102.493, 0.18), Spring, 0.392, 0.552),
  new gardensSpecimen(new V(527.392, 102.493, 0.18), Linden, 0.364, 0.492),
  new gardensSpecimen(new V(532.174, 102.493, 0.18), Birch, 0.414, 0.535),
];

export function normal(a) {
  return new V(Math.cos(a), Math.sin(a));
}

export function gardensChip(p, d, paper = false) {
  let a = d.sample(0, 6.28),
    len = paper ? d.sample(0.047, 0.098) : d.sample(0.021, 0.073);
  let u = normal(a).scale(len),
    w = Z.cross(u).scale(d.sample(0.37, 0.632));
  let ridge = p.add(Z.scale(d.sample(0.003, 0.016)));
  let hue = paper ? d.pick([0xc9c5ae, 0xafa994, 0x8d9e99]) : d.pick([0x97804b, 0x725535, 0x80754a, 0x53402e, 0x82814b]);
  quad(p.sub(u), p.sub(w), ridge.clone(), p.add(w), new M(hue, 0.0218));
  quad(ridge.clone(), p.sub(w), p.add(u).add(Z.scale(0.003)), p.add(w), new M(d.tint(hue, 0.095), 0.0218));
}

export function gardensSprig(p, d, blades) {
  for (let k = 0; k < blades; k++) {
    let axis = normal(d.sample(0, 6.28)),
      side = Z.cross(axis);
    let foot = p.add(axis.scale(d.sample(0.011, 0.099))),
      width = side.scale(d.sample(0.005, 0.011));
    let tip = foot.add(axis.scale(d.sample(0.018, 0.062))).add(Z.scale(d.sample(0.025, 0.104)));
    let mid = foot.add(tip.sub(foot).scale(0.66)).add(Z.scale(0.009));
    quad(
      foot.sub(width),
      foot.add(width),
      mid.add(width.scale(0.48)),
      tip.clone(),
      new M(d.pick([0x536d2d, 0x556b35, 0x62763e, 0x708041]), -0.692),
    );
  }
}

export function roots(t, d) {
  let spread = diameter[t.type] * t.width * 0.005;
  let width = clamp(0.368 + spread * 2.271, 0.339, 1.09);
  block(t.p.x - spread, t.p.y - spread, t.p.x + spread, t.p.y + spread);
  let q = t.p.add(Z.scale(0.009));
  let begin = d.sample(0, 2.16);
  let first = normal(begin).scale(width),
    prev = first.clone();
  for (let i = 0; i < 18; ++i) {
    let u =
      i == 17
        ? first.clone()
        : normal(begin + ((i + 1) * PI) / 9)
            .scale(d.sample(0.867, 1.13))
            .scale(width);
    quad(q.clone(), q.add(prev), q.add(u), q.add(u), new M(d.tint(0x5e4c38, 0.12), -0.693));
    if (i % 3 == 0) {
      let a = q.add(prev.unit().scale(spread).scale(0.61)).add(Z.scale(0.082)),
        b = q.add(prev.scale(d.sample(0.61, 0.881)));
      rod(a.clone(), b.clone(), 0.043, new M(0x70604a), 5, 0.013);
    }
    gardensSprig(q.add(u), d, 4);
    gardensChip(q.add(u.scale(d.sample(0.54, 1.46))).add(Z.scale(0.003)), d);
    prev = u;
  }
}

export function fringe() {
  let d = new Dice(12733819);
  for (let s of paths) {
    if (s.kind != quadstone && s.kind != buff && s.kind != brick && s.kind != sidneybank && s.kind != stone) {
      continue;
    }
    let a = new V(s.x, s.y),
      b = new V(s.u, s.v),
      u = b.sub(a).unit(),
      n = Z.cross(u);
    let run = b.sub(a).len();
    for (let edge of [-1, 1]) {
      for (let f = d.sample(0.12, 0.382); f < run; f += d.sample(0.36, 1.071)) {
        let p = a.add(u.scale(f)).add(n.scale(edge * (s.radius + d.sample(0.048, 0.198))));
        if (locate(p.x, p.y, -0.019)) {
          continue;
        }
        if (s.kind == buff) {
          if (p.y < 32.47 || p.x < 193.32) {
            continue;
          }
          p.z = 0.128;
        } else {
          if (s.kind == quadstone) {
            if (p.x < 492 || p.x > 548.02 || p.y < 10.34 || p.y > 77.81) {
              continue;
            }
            p.z = quadGrade(p.x) - 0.02;
          } else {
            if (s.kind == sidneybank) {
              if (p.x < 325.78 || p.x > 336.88 || p.y > 25.5) {
                continue;
              }
              p.z = 0.128;
            } else {
              if (s.kind == stone) {
                if (p.y < 10.234 || p.x > 554.09 || p.x < 548.15 || p.y > 77.7) {
                  continue;
                }
                p.z = 0.135;
              } else {
                if (p.x > 337.0 || p.x < 325.93 || p.y > 108 || p.y < 73.15) {
                  continue;
                }
                p.z = 0.124;
              }
            }
          }
        }
        gardensSprig(p.clone(), d, 6);
        if (d.sample() < 0.513) {
          gardensChip(p.add(Z.scale(0.005)), d);
        }
        if (d.sample() < 0.099) {
          let q = a.add(u.scale(f)).add(n.scale(edge * (s.radius - d.sample(0.15, 0.45))));
          q.z = pavement(s, q.x, q.y) + 0.0045;
          if (q.x < 539 || q.x > 548.19) {
            gardensChip(q.clone(), d, d.sample() < 0.085);
          }
        }
      }
    }
  }
}

export function gardensBench(p, u, back = true) {
  let n = Z.cross(u);
  place(p.clone(), u.clone(), () => {
    let iron = new M(0x414746, 0.277),
      steel = new M(0x7d817d, 0.42);
    for (let x of [-0.707, 0.707]) {
      for (let y of [-0.183, 0.177]) {
        B(x - 0.064, y - 0.07, 0, x + 0.065, y + 0.069, 0.049, duplicate(iron));
        rod(new V(x, y, 0.024), new V(x, y * 0.61, 0.402), 0.032, duplicate(iron), 7);
        rod(new V(x - 0.028, y, 0.046), new V(x - 0.028, y, 0.062), 0.011, duplicate(steel), 6);
      }
      rod(new V(x, -0.261, 0.394), new V(x, 0.232, 0.394), 0.039, duplicate(iron), 7);
      if (!back) {
        continue;
      }
      rod(new V(x, 0.134, 0.358), new V(x, 0.316, 0.871), 0.027, duplicate(iron), 7);
      rod(new V(x, -0.161, 0.409), new V(x, -0.193, 0.645), 0.021, duplicate(iron), 7);
      rod(new V(x, -0.193, 0.645), new V(x, 0.231, 0.645), 0.021, duplicate(iron), 7);
    }
    for (let j = 0; j < 6; ++j) {
      let y = -0.254 + j * 0.0831;
      B(-0.975, y, 0.396, 0.975, y + 0.078, 0.452, new M(j % 2 ? 0x917459 : 0x957c5e, 0.0218));
      for (let x of [-0.706, 0.706]) {
        rod(new V(x, y + 0.031, 0.451), new V(x, y + 0.031, 0.457), 0.009, duplicate(steel), 6);
      }
    }
    if (back) {
      for (let j = 0; j < 4; ++j) {
        let a = new V(-0.957, 0.149 + 0.027 * j, 0.538 + 0.082 * j),
          b = a.add(X.scale(1.914));
        let k = new V(0, 0.024, 0.077);
        quad(a.clone(), b.clone(), b.add(k), a.add(k), new M(0x967b5e, 0.0218));
        face(a.add(k), X.scale(1.914), Y.scale(0.051), new M(0xb4936f, 0.0218));
        quad(
          a.add(Y.scale(0.049)),
          b.add(Y.scale(0.049)),
          b.add(k).add(Y.scale(0.049)),
          a.add(k).add(Y.scale(0.049)),
          new M(0x896f52, 0.0218),
        );
      }
    }
  });
  let dx = 0.96 * Math.abs(u.x) + 0.254 * Math.abs(n.x),
    dy = 0.96 * Math.abs(u.y) + 0.254 * Math.abs(n.y);
  block(p.x - dx, p.y - dy, p.x + dx, p.y + dy);
}

export function picnic(p, a) {
  let u = normal(a),
    n = Z.cross(u);
  place(p.clone(), u.clone(), () => {
    let frame = new M(0x53615d, 0.315);
    for (let x of [-0.634, 0.634]) {
      for (let sign of [-1, 1]) {
        rod(new V(x, 0.581 * sign, 0.011), new V(x, -0.235 * sign, 0.746), 0.037, duplicate(frame), 7);
        rod(new V(x, 0, 0.398), new V(x, 0.907 * sign, 0.398), 0.033, duplicate(frame), 7);
      }
    }
    for (let j = 0; j < 6; j++) {
      let y = -0.448 + j * 0.149;
      B(-1.011, y, 0.724, 1.011, y + 0.137, 0.786, new M(j % 2 ? 0x988264 : 0x816d4e, 0.0218));
    }
    for (let sign of [-1, 1]) {
      for (let j = 0; j < 2; j++) {
        let y = 0.564 + 0.161 * j;
        B(-1, y * sign, 0.394, 1, (y + 0.15) * sign, 0.446, new M(0x8a7656, 0.0218));
      }
    }
  });
  let r = Math.abs(u.x) + Math.abs(n.x);
  block(p.x - r, p.y - r, p.x + r, p.y + r);
}

export function gardensLight(x, y, z) {
  let dark = new M(0x353635, 0.37);
  pole(x, y, z, z + 0.197, 0.108, duplicate(dark), 8);
  pole(x, y, z + 0.113, z + 3.733, 0.062, duplicate(dark), 8);
  pole(x, y, z + 3.692, z + 3.808, 0.188, duplicate(dark), 10);
  pole(x, y, z + 3.783, z + 4.116, 0.137, new M(0xffdfad, 1.414), 10);
  pole(x, y, z + 4.087, z + 4.15, 0.224, duplicate(dark), 10);
  rod(new V(x, y, z + 4.148), new V(x, y, z + 4.333), 0.221, duplicate(dark), 10, 0.033);
  block(x - 0.105, y - 0.105, x + 0.105, y + 0.105);
}

export function gardensBuild() {
  group('North campus / garden edges, lawns, benches and tables');
  let d = new Dice(932875);
  for (let q of population) {
    roots(q, d);
  }
  fringe();
  borders();
  for (let p of [
    new V(206.35, 42.72, 0.127),
    new V(219.22, 45.75, 0.127),
    new V(244.08, 67.55, 0.127),
    new V(266.024, 49.88, 0.127),
    new V(275.81, 64.29, 0.127),
  ]) {
    gardensBench(p.clone(), (p.x > 260 ? Y : X).clone());
  }
  picnic(new V(213.21, 54.23, 0.127), 0.12);
  picnic(new V(217.03, 54.99, 0.127), -0.382);
  picnic(new V(225.46, 65.31, 0.127), -0.251);
  gardensBench(new V(507.11, 41.158, 0.614), X.scale(-1));
  gardensBench(new V(510.49, 46.51, 0.614), X.clone());
  gardensBench(new V(501.51, 16.13, 0.614), X.scale(-1));
  gardensBench(new V(522.77, 69.54, 0.614), X.clone());
  for (let y of [184.216, 188.451]) {
    for (let x of [499.564, 502.124, 504.432]) {
      gardensBench(new V(x, y, 0.163), y > 186 ? X.clone() : X.scale(-1));
    }
  }
  for (let p of [
    new V(227.3, 52.51, 0.126),
    new V(254.08, 67.74, 0.126),
    new V(274.6, 33.42, 0.126),
    new V(201.73, 45.77, 0.126),
    new V(500.23, 41.03, 0.614),
    new V(518.85, 46.78, 0.614),
    new V(535.81, 41.09, 0.614),
    new V(327.18, 82.66, 0.122),
    new V(167.87, 101.27, 0.054),
    new V(267.81, 104.54, 0.066),
  ]) {
    gardensLight(p.x, p.y, p.z);
  }
}

export function gardensPlant(grove) {
  let rng = new Dice(278535);
  grove.placements.push(new Tree(Broad >>> 0, new V(449.33, 71.74, 0.153), 1.26, 0.786, 0.667, 0));
  grove.placements.push(new Tree(Crimson >>> 0, new V(449.33, 79.21, 0.153), 2.55, 0.752, 0.721, 0));
  for (let p of population) {
    grove.placements.push(new Tree(p.type, p.p.clone(), rng.sample(0, 6.283), p.width, p.height, 0));
  }
}
