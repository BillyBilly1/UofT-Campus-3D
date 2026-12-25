import { M } from '../../../engine/geometry/context.js';
import { duplicate, V } from '../../../engine/geometry/math.js';
import { glazing, upperPane } from './interiors.js';
import { Front } from './context-skin.js';
import { quad, face, rod, B, tile } from '../core/geometry.js';
import { Z, Y, X } from '../../../simulation/campus/coordinates.js';
import { campusLawn } from '../landscape/turf.js';
import { axis } from '../../../simulation/campus/plan.js';
import { hedge, label, Dice } from './design.js';
import { cityscapeRoof } from './context.js';

export const graduateSill = new M(0xc0b29d, 0.09);

export const graduateTrim = new M(0xe3d9c8, -0.719);

export const graduateSlate = new M(0x464a51, 0.184);

export const graduateIron = new M(0x2d302f, 0.25);

export function graduateSash(w, x, z, h, span, dice) {
  let a = x - span * 0.5,
    b = a + span;
  w.ledge(a - 0.132, b + 0.132, z - 0.137, z - 0.032, -0.011, 0.217, duplicate(graduateSill));
  w.ledge(a - 0.119, b + 0.119, h + 0.039, h + 0.188, -0.012, 0.144, duplicate(graduateTrim));
  w.panel(a - 0.049, b + 0.049, z - 0.044, h + 0.043, 0.012, new M(0x382f2b));
  w.panel(a, b, z, h, 0.021, dice.sample() < 0.18 ? new M(0xae8662, -1.34) : new M(0x25282c, 0.142));
  if (dice.sample() < 0.632) {
    let l = h - (h - z) * dice.sample(0.192, 0.894);
    w.panel(a, b, l, h, 0.039, new M(dice.pick([0x8a8370, 0x655f5a, 0x908673, 0x675f50])));
    w.panel(a, b, l, l + 0.044, 0.049, new M(0xab9e89));
  }
  w.panel(a, b, z, h, 0.071, glazing(upperPane));
  for (let t of [a - 0.025, b + 0.025]) {
    w.ledge(t - 0.046, t + 0.046, z - 0.039, h + 0.048, 0.022, 0.132, duplicate(graduateTrim));
  }
  for (let t of [z, (z + h) * 0.5, h]) {
    w.ledge(a, b, t - 0.037, t + 0.031, 0.048, 0.128, duplicate(graduateTrim));
  }
  w.panel(x - 0.017, x + 0.017, z, h, 0.112, duplicate(graduateTrim));
}

export function oriel(w, x, dice) {
  let a = w.at(x - 1.812, 0),
    b = w.at(x - 0.83, 0, 1.15),
    c = w.at(x + 0.83, 0, 1.15),
    d = w.at(x + 1.812, 0);
  for (let f of [new Front(a.clone(), b.clone()), new Front(b.clone(), c.clone()), new Front(c.clone(), d.clone())]) {
    let W = f.width;
    f.panel(0, W, 0.116, 7.318, 0, duplicate(graduateTrim));
    f.ledge(-0.07, W + 0.07, 0.311, 1.264, -0.053, 0.051, duplicate(graduateSill));
    for (let h of [1.244, 4.173, 7.277]) {
      f.ledge(-0.071, W + 0.071, h, h + 0.178, -0.06, 0.189, duplicate(graduateTrim));
    }
    for (let h of [1.524, 4.722]) {
      graduateSash(f, W * 0.5, h, h + 2.215, W - 0.438, dice);
    }
  }
  quad(
    a.add(Z.scale(7.415)),
    b.add(Z.scale(7.415)),
    c.add(Z.scale(7.415)),
    d.add(Z.scale(7.415)),
    duplicate(graduateSlate),
  );
}

export function graduateDormer(w, x, dice) {
  let a = x - 0.731,
    b = x + 0.731;
  w.ledge(a, b, 7.977, 9.771, -1.037, 0.018, duplicate(graduateTrim));
  w.wedge(a, b, 9.77, 10.279, 0.02, duplicate(graduateTrim));
  for (let t of [a - 0.129, b + 0.129]) {
    let p = w.at(t, 9.746, 0.155),
      q = w.at(x, 10.373, 0.155);
    quad(p.clone(), q.clone(), q.sub(w.n.scale(1.341)), p.sub(w.n.scale(1.341)), duplicate(graduateSlate));
    face(p.clone(), q.sub(p), Z.scale(0.099), duplicate(graduateTrim));
  }
  graduateSash(w, x, 8.229, 9.571, 0.926, dice);
}

export function graduateEntrance(w, x) {
  let walnut = new M(0x482d22, -0.718);
  w.ledge(x - 1.031, x + 1.031, 1.165, 3.914, -0.012, 0.083, duplicate(graduateTrim));
  w.panel(x - 0.815, x + 0.815, 1.165, 3.815, 0.101, duplicate(walnut));
  w.panel(x - 0.713, x + 0.713, 3.319, 3.706, 0.114, glazing(upperPane));
  w.ledge(x - 1.462, x + 1.462, 0.102, 1.164, -0.072, 1.992, duplicate(graduateSill));
  for (let j = 0; j < 6; j++) {
    w.ledge(x - 1.141, x + 1.141, 0.125, 0.315 + 0.1415 * j, 3.482 - 0.307 * j, 3.807 - 0.307 * j, new M(0x91887b));
  }
  for (let s of [-1, 1]) {
    let c = x + s * 0.397;
    w.ledge(c - 0.306, c + 0.306, 1.343, 1.944, 0.034, 0.134, new M(0x634336));
    w.panel(c - 0.295, c + 0.295, 2.061, 3.176, 0.133, glazing(upperPane));
    rod(w.at(c - s * 0.243, 2.008, 0.104), w.at(c - s * 0.243, 2.008, 0.203), 0.049, new M(0xb6996e), 7);
    for (let u of [0.196, 1.731]) {
      let t = x + 1.241 * s;
      w.ledge(t - 0.151, t + 0.151, 1.144, 1.819, u - 0.149, u + 0.148, duplicate(graduateTrim));
      rod(w.at(t, 1.73, u), w.at(t, 3.927, u), 0.101, duplicate(graduateTrim), 8, 0.077);
      w.ledge(t - 0.176, t + 0.176, 3.811, 4.042, u - 0.164, u + 0.163, duplicate(graduateTrim));
    }
    for (let j = 0; j < 6; j++) {
      let t = x + s * 1.094,
        d = 3.685 - j * 0.307,
        z = 0.315 + 0.1415 * j;
      rod(w.at(t, z, d), w.at(t, z + 0.828, d), 0.021, duplicate(graduateIron), 5);
    }
    rod(w.at(x + s * 1.094, 1.144, 3.685), w.at(x + s * 1.094, 2.049, 1.72), 0.035, duplicate(graduateIron), 6);
  }
  w.ledge(x - 1.455, x + 1.455, 4.023, 4.254, -0.048, 1.972, duplicate(graduateTrim));
  w.ledge(x - 1.538, x + 1.538, 4.254, 4.363, -0.052, 2.077, duplicate(graduateSlate));
}

export function frontGarden() {
  B(472.276, -67, 0.021, 517.75, -36, 0.125, new M(0x536636, -0.693));
  campusLawn(472.346, 481.218, -41.01 - axis(472.346), -36.237 - axis(481.218), 0.138);
  campusLawn(472.346, 481.218, -50.827 - axis(472.346), -44.562 - axis(481.218), 0.138);
  let path = (u, side) => {
    let y = -42.117 - 0.842 * u * u * (3 - 2 * u) + 1.154 * side;
    return new V(472.272 + 10.712 * u, y, 0.145);
  };
  for (let j = 0; j < 14; j++) {
    let a = j / 14,
      b = (j + 1) / 14;
    quad(path(a, -1), path(b, -1), path(b, 1), path(a, 1), tile('grit', 2.227, 0xb8ada4));
    for (let s of [-1, 1]) {
      face(path(a, s), path(b, s).sub(path(a, s)), Z.scale(-0.043), duplicate(graduateSill));
    }
    if (j % 2) {
      face(path(a, -1).add(Z.scale(0.0015)), Y.scale(2.308), X.scale(0.017), new M(0x6f6761));
    }
  }
  let fence = (a, b) => {
    B(472.332, a, 0.071, 472.57, b, 0.289, new M(0x989189));
    let n = Math.trunc(Math.ceil((b - a) / 1.887));
    for (let i = 0; i <= n; i++) {
      let y = a + ((b - a) * i) / n;
      B(472.404, y - 0.032, 0.236, 472.486, y + 0.034, 1.384, duplicate(graduateIron));
      if (i == n) {
        break;
      }
      for (let j = 1; j <= 11; j++) {
        let v = y + ((b - a) * j) / (12 * n);
        B(472.431, v - 0.011, 0.333, 472.458, v + 0.011, 1.258, duplicate(graduateIron));
      }
    }
    for (let z of [0.398, 1.173]) {
      B(472.427, a, z, 472.465, b, z + 0.043, duplicate(graduateIron));
    }
  };
  fence(-40.82, -36.042);
  fence(-50.59, -43.429);
  hedge(new V(473.124, -50.413, 0.118), new V(473.124, -44.431, 0.118), 0.752, 0.714, 0x405324, 19);
  hedge(new V(481.216, -38.912, 0.112), new V(481.216, -36.753, 0.112), 1.179, 1.143, 0x33451f, 17);
  hedge(new V(483.319, -53.711, 0.109), new V(483.319, -45.331, 0.109), 1.17, 1.309, 0x42591e, 17);
  let navy = new M(0x1d3049, 0.2);
  for (let y of [-40.445, -39.029]) {
    B(473.146, y - 0.047, 0.112, 473.232, y + 0.044, 1.934, duplicate(navy));
  }
  B(473.087, -40.519, 0.767, 473.238, -38.937, 1.893, duplicate(navy));
  label('63', new V(473.078, -39.245, 1.624), Y.scale(-1), 0.274, 0.195, 0.009, new M(0xedece6));
  label(
    'School of Graduate Studies',
    new V(473.079, -39.729, 1.318),
    Y.scale(-1),
    1.372,
    0.104,
    0.009,
    new M(0xe9e7e0),
  );
  label('Student Services', new V(473.078, -39.563, 1.057), Y.scale(-1), 1.037, 0.102, 0.009, new M(0xdddcd7));
}

export function graduateHouse(p) {
  let rng = new Dice(8816);
  let clay = tile('buff', 2.76, 0xe4c9a3);
  for (let j = 0; j < p.p.length; j++) {
    let w = new Front(p.p[j].clone(), p.p[(j + 1) % p.p.length].clone());
    let W = w.width;
    w.panel(0, W, -0.083, 7.774, 0, duplicate(clay));
    w.ledge(-0.03, W + 0.03, 0.126, 1.202, -0.018, 0.077, tile('grit', 2.21, 0xa19380));
    for (let h of [1.176, 4.199, 7.414]) {
      w.ledge(-0.034, W + 0.034, h, h + 0.122, -0.021, 0.155, duplicate(graduateSill));
    }
    w.ledge(-0.193, W + 0.193, 7.615, 7.875, -0.021, 0.327, duplicate(graduateTrim));
    if (j == 2 || j == 3 || j == 4 || j == 16 || W < 1.901) {
      continue;
    }
    let n = Math.max(1, Math.trunc(Math.round(W / 2.541)));
    if (w.n.x < -0.8 || w.n.y > 0.85) {
      for (let i = 0; i < n * 4; i++) {
        let x = (W * (i + 0.5)) / (4 * n);
        w.ledge(x - 0.066, x + 0.066, 7.414, 7.686, 0.084, 0.256, duplicate(graduateTrim));
      }
    }
    if (j == 15) {
      oriel(w, 4.211, rng);
      for (let x of [1.27, W - 1.27]) {
        for (let z of [1.65, 4.836]) {
          graduateSash(w, x, z, z + 2.162, 1.117, rng);
        }
      }
      for (let x of [1.27, 4.211, W - 1.27]) {
        graduateDormer(w, x, rng);
      }
    } else {
      if (j == 17) {
        graduateEntrance(w, 1.532);
        graduateSash(w, 1.532, 4.877, 7.05, 1.203, rng);
        oriel(w, 4.921, rng);
        graduateDormer(w, 1.532, rng);
        graduateDormer(w, 4.921, rng);
      } else {
        for (let i = 0; i < n; i++) {
          for (let z of [1.65, 4.836]) {
            graduateSash(w, (W * (i + 0.5)) / n, z, z + 2.162, 1.154, rng);
          }
        }
      }
    }
  }
  cityscapeRoof(duplicate(p.p), 7.758, duplicate(graduateSlate));
  let edge = [
    new V(486.216, -37.199),
    new V(502.817, -36.984),
    new V(503.221, -55.101),
    new V(492.41, -55.287),
    new V(492.366, -53.011),
    new V(485.575, -53.072),
    new V(485.411, -44.263),
    new V(486.291, -44.249),
  ];
  let inner = [
    new V(487.414, -38.367),
    new V(501.573, -38.284),
    new V(501.986, -53.882),
    new V(493.567, -54.107),
    new V(493.551, -51.893),
    new V(486.769, -51.937),
    new V(486.641, -45.337),
    new V(487.513, -45.332),
  ];
  cityscapeRoof(duplicate(inner), 10.3, duplicate(graduateSlate));
  for (let i = 0; i < 8; i++) {
    let j = (i + 1) % 8;
    quad(
      edge[j].add(Z.scale(7.779)),
      edge[i].add(Z.scale(7.779)),
      inner[i].add(Z.scale(10.3)),
      inner[j].add(Z.scale(10.3)),
      duplicate(graduateSlate),
    );
  }
  B(493.508, -37.833, 7.703, 495.59, -35.811, 10.74, duplicate(clay));
  for (let x of [489.881, 499.222]) {
    B(x, -50.118, 9.048, x + 0.916, -48.83, 11.293, duplicate(clay));
    B(x - 0.113, -50.231, 11.263, x + 1.013, -48.731, 11.408, duplicate(graduateSill));
    for (let y of [-49.751, -49.137]) {
      rod(new V(x + 0.468, y, 11.365), new V(x + 0.468, y, 11.852), 0.194, new M(0x87523f), 7, 0.151);
    }
  }
  B(493.433, -37.923, 10.726, 495.682, -35.729, 10.871, duplicate(graduateSill));
  for (let x of [493.976, 494.991]) {
    let a = new V(x, -36.429, 10.852),
      b = a.add(Z.scale(0.495));
    rod(a.clone(), b.clone(), 0.264, new M(0x865846), 8, 0.218);
    rod(b.clone(), b.add(Z.scale(0.077)), 0.254, new M(0x935e45), 8);
  }
  frontGarden();
}
