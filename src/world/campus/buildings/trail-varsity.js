import { group, M, scene } from '../../../engine/geometry/context.js';
import { label } from './design.js';
import { V, duplicate } from '../../../engine/geometry/math.js';
import { X, Z, Y } from '../../../simulation/campus/coordinates.js';
import { B, PI, quad, pole, rod, face } from '../core/geometry.js';
import { southStrip } from './campus.js';
import { stands } from './varsity-stand.js';
export { stadiumSeats } from './varsity-stand.js';

// Varsity. The centreline of the turf is the datum. All track turns and
// lane edges derive from a single radius, including the staggered starts.
export function varsity() {
  group('Varsity / blue lanes, Canadian football and light standards');

  let cx = 642.12,
    cy = 525.05,
    L = 42.12,
    r = 36.52;
  let blue = new M(0x325f96, 0.192),
    navy = new M(0x1f3863, 0.209),
    chalk = new M(0xd3d7cb, 0.231),
    gold = new M(0xcb9b38, 0.198),
    pitch = new M(0x416137, 0.0217),
    paint = new M(0x406792, 0.249),
    rail = new M(0x828685, 0.36),
    dark = new M(0x2c3036, 0.285);
  let mark = (name, p, u, w, h) => {
    let first = scene.v.length;
    label(name, new V(), X.clone(), w, h, 0.004, new M(0xe7e5da));
    let t = (q) => {
      return u.scale(q.x).add(Z.cross(u).scale(q.z)).sub(Z.scale(q.y));
    };
    for (let i = first; i < scene.v.length; i++) {
      scene.v[i].p = p.add(t(scene.v[i].p.clone()));
      scene.v[i].n = t(scene.v[i].n.clone());
    }
  };
  B(cx - r, cy - L, 0.091, cx + r, cy + L, 0.169, duplicate(pitch));
  for (let s of [-1, 1]) {
    let y = cy + L * s;
    let turn = (radius, other, z, m) => {
      let a = (j, rr) => {
        let t = (j * PI) / 96;
        return new V(cx + s * Math.cos(t) * rr, y + s * Math.sin(t) * rr, z);
      };
      for (let j = 0; j < 96; j++) {
        quad(a(j, radius), a(j, other), a(j + 1, other), a(j + 1, radius), m);
      }
    };
    turn(0, r, 0.169, duplicate(pitch));
    for (let k = 0; k < 8; k++) {
      let a = r + 1.209 * k,
        b = a + 1.209;
      turn(a, b, 0.171, duplicate(k % 2 ? blue : paint));
      B(cx + s * a, cy - L, 0.122, cx + s * b, cy + L, 0.171, duplicate(k % 2 ? blue : paint));
    }
    for (let k = 0; k <= 8; k++) {
      let a = r + 1.209 * k;
      turn(a - 0.032, a + 0.032, 0.176, duplicate(chalk));
      B(cx + s * (a - 0.032), cy - L, 0.138, cx + s * (a + 0.032), cy + L, 0.176, duplicate(chalk));
      for (let t of [-32, -2, 23.42, 31.56]) {
        B(cx + s * a, cy + t - 0.021, 0.171, cx + s * (a + 1.172), cy + t + 0.025, 0.178, duplicate(chalk));
      }
    }
    for (let k = 0; k < 8; k++) {
      let angle = (k * 3.798 + 2.91) / r;
      let a = new V(cx, y, 0.179),
        dir = new V(s * Math.cos(angle), s * Math.sin(angle), 0);
      southStrip(a.add(dir.scale(r + 1.21 * k)), a.add(dir.scale(r + 1.21 * k + 1.188)), 0.061, duplicate(chalk));
    }
    B(cx - 29.79, cy + s * 50.278, 0.129, cx + 29.79, cy + s * 60.217, 0.176, duplicate(navy));
    mark(
      s > 0 ? 'VARSITY BLUES' : 'TORONTO',
      new V(cx, cy + s * 55.121, 0.18),
      X.scale(s),
      s > 0 ? 40.71 : 32.77,
      4.014,
    );
    for (let u of [29.78, 31.772]) {
      B(cx + s * u, cy - 60.32, 0.159, cx + s * (u + 0.112), cy + 60.32, 0.182, duplicate(u > 30 ? gold : chalk));
    }
    for (let t of [50.295, 60.24]) {
      B(cx - 29.846, cy + s * t, 0.146, cx + 29.853, cy + s * (t + 0.106), 0.179, duplicate(chalk));
    }
    let base = new V(cx, cy + s * 52.214, 0.155);
    pole(base.x, base.y, 0.137, 1.976, 0.207, duplicate(navy), 12);
    let c = base.add(Z.scale(2.337)),
      u = new V(cx, cy + s * 50.41, 3.197);
    rod(base.clone(), c.clone(), 0.106, duplicate(gold), 9);
    rod(c.clone(), u.clone(), 0.097, duplicate(gold), 9);
    rod(u.sub(X.scale(2.819)), u.add(X.scale(2.819)), 0.071, duplicate(gold), 8);
    for (let a of [-2.819, 2.819]) {
      let v = u.add(X.scale(a));
      rod(v.clone(), v.add(Z.scale(8.81)), 0.071, duplicate(gold), 8, 0.051);
      face(v.add(Z.scale(8.753)), X.scale(0.331), Z.scale(0.191), new M(0xd48837));
    }
    for (let a of [-3.652, 3.652]) {
      let p = new V(cx + a, cy + 48.123 * s, 0.161);
      rod(p.clone(), p.add(Z.scale(2.44)), 0.057, duplicate(chalk), 8);
      rod(p.add(Z.scale(2.44)), p.add(Z.scale(2.44)).add(Y.scale(s * 0.886)), 0.041, duplicate(chalk), 6);
      rod(p.add(Z.scale(2.44)).add(Y.scale(s * 0.886)), p.add(Y.scale(s * 1.848)), 0.04, duplicate(chalk), 6);
      rod(p.clone(), p.add(Y.scale(s * 1.848)), 0.046, duplicate(chalk), 6);
    }
    let p = new V(cx - 3.652, cy + 48.123 * s, 2.601);
    rod(p.clone(), p.add(X.scale(7.304)), 0.061, duplicate(chalk), 9);
    for (let i = 0; i <= 33; i++) {
      let q = p.add(X.scale((i * 7.304) / 33));
      rod(q.clone(), q.add(Y.scale(s * 0.886)), 0.008, duplicate(chalk), 4);
      rod(q.add(Y.scale(s * 0.886)), q.add(Y.scale(s * 1.848)).sub(Z.scale(2.44)), 0.008, duplicate(chalk), 4);
    }
    for (let j = 0; j <= 13; j++) {
      let a = p.add(Y.scale(s * (0.886 + (0.962 * j) / 13))).sub(Z.scale((2.44 * j) / 13));
      rod(a.clone(), a.add(X.scale(7.304)), 0.008, duplicate(chalk), 4);
    }
  }
  for (let i = -55; i <= 55; i++) {
    let y = cy + i * 0.9144;
    if (i % 5 == 0) {
      B(cx - 29.72, y - 0.044, 0.139, cx + 29.758, y + 0.044, 0.18, duplicate(chalk));
    }
    for (let a of [-28.943, -7.181, 7.181, 28.943]) {
      B(cx + a - 0.361, y - 0.051, 0.155, cx + a + 0.381, y + 0.041, 0.183, duplicate(chalk));
    }
    if (i % 10 == 5 || i % 10 == -5) {
      let outside = 55 - Math.abs(i);
      if (outside <= 0) {
        continue;
      }
      let title = outside == 10 ? '10' : outside == 20 ? '20' : outside == 30 ? '30' : outside == 40 ? '40' : '50';
      for (let s of [-1, 1]) {
        mark(title, new V(cx + s * 21.199, y - 1.206, 0.177), Y.scale(s), 2.489, 1.773);
      }
    }
  }
  stands();
  group('Varsity / video scoreboard and field lighting');
  const side = new M(0x696e78, 0.292);
  for (let x of [635.319, 648.964]) {
    B(x - 0.214, 610.672, 0.021, x + 0.223, 611.07, 10.179, duplicate(dark));
  }
  B(632.664, 610.072, 3.334, 651.667, 611.171, 11.296, duplicate(navy));
  B(634.866, 609.973, 4.113, 649.764, 610.14, 9.866, duplicate(dark));
  label('Varsity Stadium', new V(642.195, 609.962, 10.52), X.clone(), 11.18, 0.807, 0.034, new M(0xe5e3e1, -1.286));
  label('TORONTO', new V(642.19, 609.882, 7.112), X.clone(), 10.62, 1.492, 0.033, new M(0x426382));
  for (let x of [598, 688]) {
    for (let y of [467, 582]) {
      pole(x, y, 0.091, 26.82, 0.218, duplicate(rail), 9);
      for (let k = -3; k <= 3; k++) {
        for (let j = 0; j < 3; j++) {
          let p = new V(x, y + k * 0.743, 25.262 + j * 0.822),
            a = p.add(X.scale(x > 610 ? -0.58 : 0.58)).sub(Z.scale(0.227));
          rod(p.clone(), a.clone(), 0.291, duplicate(side), 8, 0.386);
          rod(a.clone(), a.sub(Z.scale(0.041)), 0.356, new M(0xe7e6d8, -1.731), 9);
        }
      }
    }
  }
}
