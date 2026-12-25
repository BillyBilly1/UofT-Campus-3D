import { M, block, group } from '../../../engine/geometry/context.js';
import { rod, PI, quad, face, B, ring } from '../core/geometry.js';
import { Z, Y, X } from '../../../simulation/campus/coordinates.js';
import { duplicate, V } from '../../../engine/geometry/math.js';
import { wcGrade } from '../../../simulation/campus/grade.js';
import { Dice, place, Wall } from '../buildings/design.js';
import { midnight } from './equipment.js';
import { spadina, george } from '../../../simulation/campus/plan.js';

export const yellowCab = 0xdc8c21;

export function strap(p, radius = 0.108, bolts = 0) {
  let alloy = new M(0x858483, 0.434);
  rod(p.sub(Z.scale(0.013)), p.add(Z.scale(0.015)), radius, duplicate(alloy), 12);
  for (let j = 0; j < bolts; j++) {
    let a = (j * PI * 2) / bolts;
    let n = new V(Math.cos(a), Math.sin(a), 0);
    rod(p.add(n.scale(radius)), p.add(n.scale(radius + 0.021)), 0.013, new M(0x5c5954), 6);
  }
}

export function equipmentMast(x, y, h, k) {
  let z = wcGrade(x, y);
  let p = new V(x, y, z);
  let galv = new M(k ? 0x93887c : 0x847e77, 0.391);
  rod(p.sub(Z.scale(0.066)), p.add(Z.scale(h)), 0.108, duplicate(galv), 12, 0.062);
  rod(p.sub(Z.scale(0.018)), p.add(Z.scale(0.064)), 0.205, new M(0x686665, 0.318), 8);
  for (let i = 0; i < 4; i++) {
    let a = 0.25 * PI + i * PI * 0.5;
    let t = p.add(new V(Math.cos(a), Math.sin(a), 0).scale(0.16));
    rod(t.add(Z.scale(0.046)), t.add(Z.scale(0.093)), 0.019, new M(0x393938), 6);
  }
  strap(p.add(Z.scale(0.081)), 0.154, 4);
  strap(p.add(Z.scale(0.27)), 0.123);
  for (let t of [0.364, 0.669, 1.971, 2.414, 3.308, 3.892, h - 0.324]) {
    let r = 0.111 - (0.041 * t) / h;
    strap(p.add(Z.scale(t)), r, 1);
  }
  rod(p.add(Z.scale(h)), p.add(Z.scale(h + 0.091)), 0.076, new M(0x5b5953, 0.462), 8, 0.039);
  let rng = new Dice((x * 8711 + y * 394 + 7832) >>> 0);
  for (let j = 0; j < (k ? 34 : 7); j++) {
    let low = rng.sample(0.197, 2.55),
      height = rng.sample(0.035, 0.37),
      phase = rng.sample(-3.1, 3.1),
      width = rng.sample(0.369, 2.88);
    let paint = rng.pick([0xc4bbb3, 0xcdc4b7, 0x9c9998, 0x332e31, 0xb8b0ac, 0x304158, 0xd2d3c6]);
    let at = (u, v) => {
      let t = phase + u * width,
        h = low + v * height + 0.025 * u;
      let r = 0.11 - (0.041 * h) / (p.z + 5.89) + 0.00039 * j + 0.017 * Math.pow(u, 9) * Math.pow(v, 3);
      return p.add(Z.scale(h)).add(new V(Math.cos(t), Math.sin(t), 0).scale(r));
    };
    for (let i = 0; i < 10; i++) {
      let u = i * 0.1,
        t = u + 0.1;
      quad(at(u, rng.sample(0.04, 0.28)), at(t, rng.sample(0, 0.28)), at(t, 1), at(u, 1), new M(paint));
      if (i % 4 != 0 && height > 0.153) {
        for (let h of [0.37, 0.512, 0.668, 0.85]) {
          let b = at(u, h),
            rise = b
              .sub(p)
              .sub(Z.scale(b.z - p.z))
              .scale(0.013);
          face(b.add(rise), at(t, h).sub(b), Z.scale(0.011), new M(0x44403c));
        }
      }
    }
  }
  block(x - 0.114, y - 0.114, x + 0.114, y + 0.114);
}

export function equipmentBlade(p, across, title, w = 1.077) {
  place(p.clone(), across.clone(), () => {
    B(-w, -0.019, -0.092, -0.086, 0.021, 0.098, new M(0x161e28));
    for (let x of [-0.277, -0.154]) {
      B(x - 0.022, -0.048, -0.117, x + 0.023, 0.051, 0.114, new M(0x858177, 0.42));
      rod(new V(x, -0.059, 0), new V(x, 0.065, 0), 0.013, new M(0x423e38), 6);
    }
    for (let k of [-1, 1]) {
      let f = new Wall(-0.052 * k, k);
      f.part(-w, 0.002, -0.012, 0.002, -0.102, 0.102, new M(0x51585a, 0.297));
      f.part(-w + 0.012, -0.009, -0.016, -0.012, -0.089, 0.091, new M(0xeaeadf));
      f.text(title, -0.5 * w, -0.02, 0.001, w - 0.086, 0.105, 0.004, new M(0x20242a));
      for (let x of [-w + 0.022, -0.026]) {
        f.line(x, -0.016, 0.012, x, -0.021, 0.012, 0.009, new M(0x898277), 6);
      }
    }
  });
}

export function aspect(p, tangent, secondary) {
  place(p.clone(), tangent.clone(), () => {
    let casing = new M(yellowCab, 0.167);
    B(-0.151, -0.155, -0.461, 0.151, 0.148, 0.469, duplicate(casing));
    for (let h of [0.429, -0.427]) {
      B(-0.072, 0.137, h - 0.056, 0.063, 0.219, h + 0.061, duplicate(casing));
      B(-0.124, 0.152, h - 0.025, 0.112, 0.17, h + 0.014, new M(0x805725));
    }
    for (let j = 0; j < 3; j++) {
      let z = 0.318 * (j - 1);
      B(-0.155, -0.167, z - 0.147, 0.155, -0.151, z + 0.147, new M(0x705229));
      let a = new V(0, -0.164, z);
      let led = new M(j == 0 ? 0x39df91 : j == 1 ? 0xffad12 : 0xf33421, -2 - j - (secondary ? 0.1 : 0));
      rod(a.clone(), a.sub(Y.scale(0.012)), 0.132, new M(0x211f1c), 20);
      rod(a.sub(Y.scale(0.012)), a.sub(Y.scale(0.023)), 0.114, duplicate(led), 24);
      ring(a.sub(Y.scale(0.024)), X.clone(), Z.clone(), 0.118, 0.009, new M(0x262628), 18);
      for (let i = 0; i < 18; i++) {
        let pt = (k, radius, s) => {
          let t = ((k * PI) / 18) * 1.21 - 0.326;
          return a.add(new V(radius * Math.cos(t), -0.012 - (0.072 + 0.187 * Math.sin(t)) * s, radius * Math.sin(t)));
        };
        quad(pt(i, 0.124, 0), pt(i + 1, 0.124, 0), pt(i + 1, 0.124, 1), pt(i, 0.124, 1), new M(0x171717));
        quad(pt(i, 0.129, 0), pt(i + 1, 0.129, 0), pt(i + 1, 0.129, 1), pt(i, 0.129, 1), duplicate(casing));
        quad(pt(i, 0.124, 1), pt(i + 1, 0.124, 1), pt(i + 1, 0.129, 1), pt(i, 0.129, 1), new M(0x523f2d));
      }
      for (let side of [-0.142, 0.142]) {
        rod(new V(side, -0.164, z + 0.123), new V(side, -0.173, z + 0.123), 0.008, new M(midnight), 6);
      }
    }
  });
}

export function countdown(p, across, side) {
  place(p.clone(), across.clone(), () => {
    let f = new Wall(0, 1);
    let shell = new M(yellowCab, 0.307);
    for (let h of [-0.169, 0.167]) {
      B(-0.173, -0.113, h - 0.166, 0.173, 0.139, h + 0.162, duplicate(shell));
      B(-0.167, -0.128, h - 0.163, 0.165, -0.111, h + 0.155, new M(0x232121));
      f.frame(-0.174, 0.174, -0.143, -0.127, h - 0.168, h + 0.162, 0.018, new M(0x373433));
      f.part(-0.174, 0.173, -0.278, -0.121, h + 0.145, h + 0.162, new M(0x2a2826));
    }
    let hand = new M(0xff5511, side ? -4.23 : -4.21),
      person = new M(0xfffbec, side ? -4.22 : -4.2);
    let arm = (a, b, c, d, r, m) => {
      f.line(a, -0.139, b, c, -0.139, d, r, m, 6);
    };
    f.line(0.067, -0.135, 0.269, 0.067, -0.149, 0.269, 0.021, duplicate(person), 9);
    arm(0.055, 0.245, 0.031, 0.149, 0.016, duplicate(person));
    arm(0.033, 0.15, -0.008, 0.054, 0.013, duplicate(person));
    arm(0.037, 0.148, 0.084, 0.097, 0.012, duplicate(person));
    arm(0.084, 0.097, 0.09, 0.044, 0.012, duplicate(person));
    arm(0.05, 0.229, 0.092, 0.186, 0.011, duplicate(person));
    arm(0.092, 0.186, 0.131, 0.178, 0.009, duplicate(person));
    arm(0.05, 0.229, 0.005, 0.202, 0.009, duplicate(person));
    arm(0.005, 0.202, 0.003, 0.154, 0.01, duplicate(person));
    f.part(-0.113, -0.02, -0.145, -0.127, 0.087, 0.183, duplicate(hand));
    for (let i = 0; i < 4; i++) {
      let a = -0.104 + 0.024 * i;
      arm(a, 0.172, a - 0.002, 0.262 - (i == 1 ? 0 : i == 0 ? 0.038 : 0.017), 0.0095, duplicate(hand));
    }
    arm(-0.02, 0.119, 0.004, 0.184, 0.011, duplicate(hand));
    arm(-0.084, 0.118, -0.074, 0.069, 0.028, duplicate(hand));
    for (let j = 0; j < 2; j++) {
      let x = j ? -0.064 : 0.064,
        z = -0.167;
      for (let i = 0; i < 7; i++) {
        let segment = new M(0xff5414, -(side ? 4.6 : 4.4) - 0.07 * j - i * 0.01);
        if (i % 3 == 0) {
          let top = z + (i == 3 ? -0.101 : i == 0 ? 0.101 : 0);
          B(x - 0.037, -0.149, top - 0.008, x + 0.037, -0.139, top + 0.009, duplicate(segment));
        } else {
          let u = x + (i < 3 ? 0.046 : -0.046),
            v = z + (i == 1 || i == 5 ? 0.051 : -0.051);
          B(u - 0.009, -0.15, v - 0.041, u + 0.009, -0.141, v + 0.04, duplicate(segment));
        }
      }
    }
  });
}

export function intersectionPost(x, y, faceDir, cross, ped, lid, stGeorge) {
  equipmentMast(x, y, 6.081, Math.trunc(stGeorge));
  let a = new V(x, y, 0);
  let along = Z.cross(faceDir);
  let k = x > spadina && x < george - 2 ? -1 : 1;
  if (stGeorge) {
    k = x > george ? -1 : 1;
  }
  let arm = (z, u, length) => {
    let p = a.add(Z.scale(z));
    rod(p.clone(), p.add(u.scale(length)), 0.028, new M(0x736e67, 0.354), 8);
    rod(p.add(u.scale(length - 0.066)), p.add(u.scale(length + 0.029)), 0.047, new M(0x454541), 7);
  };
  if (lid) {
    for (let z of [4.411, 5.25]) {
      arm(z, X.scale(k), 0.424);
    }
    aspect(a.add(X.scale(k * 0.398)).add(Z.scale(4.849)), along.clone(), false);
  }
  if (cross) {
    let u = y > 0 ? Y.scale(-1) : Y.clone();
    for (let z of [4.433, 5.283]) {
      arm(z, u.clone(), 0.401);
    }
    aspect(a.add(u.scale(0.392)).add(Z.scale(4.844)), Y.scale(k), true);
  }
  if (ped) {
    let u = y > 0 ? Y.scale(-1) : Y.clone();
    for (let z of [2.563, 3.041]) {
      arm(z, u.clone(), 0.41);
    }
    countdown(a.add(u.scale(0.405)).add(Z.scale(2.801)), Y.scale(k), false);
    B(x - 0.101, y - 0.094, 1.102, x + 0.098, y + 0.111, 1.425, new M(0xe9a02c));
    let d = a.add(Z.scale(1.248));
    rod(d.add(X.scale(0.102).scale(k)), d.add(X.scale(0.131).scale(k)), 0.067, new M(0x141718), 14);
    rod(d.add(X.scale(0.132).scale(k)), d.add(X.scale(0.145).scale(k)), 0.041, new M(0xc5bfb7), 15);
    if (!stGeorge) {
      for (let z of [2.563, 3.041]) {
        arm(z, X.scale(k), 0.439);
      }
      countdown(a.add(X.scale(k).scale(0.438)).add(Z.scale(2.801)), Z.cross(u), true);
    }
    equipmentBlade(a.add(Z.scale(3.769)), Y.scale(-k), stGeorge ? 'St George St' : 'Spadina Ave', 1.196);
    equipmentBlade(a.add(Z.scale(3.996)), X.scale(-k), 'Willcocks St', 1.154);
  }
}

export function crossings() {
  group('Spadina / protected pedestrian crossings and transit signals');
  for (let s of [-1, 1]) {
    let y = s < 0 ? -9.497 : 12.606;
    for (let k of [-1, 1]) {
      let x = spadina + k * 14.697;
      intersectionPost(x, y, Y.scale(-s), true, true, true, false);
    }
    let x = spadina - s * 5.254;
    intersectionPost(x, y, Y.scale(-s), false, false, true, false);
  }
  group('St George / pedestrian signals');
  intersectionPost(455.65, 3.579, Y.clone(), false, true, true, true);
  intersectionPost(469.347, 3.682, Y.scale(-1), false, true, true, true);
}
