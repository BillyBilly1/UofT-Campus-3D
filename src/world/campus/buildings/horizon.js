import { stationBase } from './site-ground.js';
import { group, M, block } from '../../../engine/geometry/context.js';
import { Dice, place, emitter } from './design.js';
import { B, face, rod, PI, quad, steel, iron2 } from '../core/geometry.js';
import { duplicate, V, clamp } from '../../../engine/geometry/math.js';
import { X, Z, Y } from '../../../simulation/campus/coordinates.js';
import { southParked } from './assets.js';
import { southStrip } from './campus.js';

// Out-of-bounds continuations of the approach streets, at lower geometric
// density. No new navigable area. Endpoints follow Toronto Centreline.
export function spadinaReturns() {
  group('Spadina south / shop bays, parapets and loading lane returns');
  let sill = new M(0xaba292, 0.0214),
    frame = new M(0x383938, 0.312),
    bronze = new M(0x635748, 0.289),
    lead = new M(0x555456, 0.218);
  let d = new Dice(771513);
  let wrap = (a, b, high, count, colour, floors) => {
    let w = b.sub(a).len(),
      step = w / count;
    let brick = new M(colour, 0.0215);
    place(a.clone(), b.sub(a).unit(), () => {
      B(0.029, -0.338, 0.068, w - 0.029, 0.224, high - 0.056, duplicate(brick));
      B(0.011, -0.543, 0.073, w - 0.011, -0.141, 0.49, duplicate(sill));
      B(0.011, -0.583, high - 0.246, w - 0.011, 0.14, high - 0.032, duplicate(sill));
      B(0.022, -0.69, high - 0.045, w - 0.022, 0.38, high + 0.107, duplicate(lead));
      for (let j = 0; j < count; j++) {
        let x = (j + 0.5) * step,
          half = step * 0.5 - 0.205;
        let hue = d.pick([0x773938, 0x444740, 0x4e5c59, 0x2a3338, 0x675345]);
        let canopy = new M(hue, 0.177);
        let glass = new M(d.pick([0x394046, 0x373a3b, 0x3a4141]), 0.3791 + 0.00001 * (d.next() % 64));
        B(x - half, -0.427, 0.431, x + half, -0.31, 3.27, duplicate(glass));
        B(x - half, -0.601, 3.065, x + half, -0.27, 3.484, duplicate(canopy));
        B(x - half, -0.656, 3.43, x + half, -0.315, 3.531, duplicate(bronze));
        for (let i = 0; i < 5; i++) {
          let p = x - half + i * half * 0.5;
          B(p - 0.047, -0.536, 0.411, p + 0.047, -0.41, 3.11, duplicate(frame));
        }
        B(x - half, -0.529, 2.446, x + half, -0.411, 2.517, duplicate(frame));
        if (j % 3 != 1) {
          let p = new V(x - half, -0.621, 3.184),
            t = X.scale(half * 2);
          let drop = new V(0, -0.906, -0.462);
          face(p.clone(), drop.clone(), t.clone(), duplicate(canopy));
          B(x - half, -1.559, 2.58, x + half, -1.491, 2.733, duplicate(canopy));
          for (let s of [-1, 1]) {
            let edge = p.add(X.scale((s + 1) * half));
            rod(edge.add(Z.scale(-0.761)), edge.add(drop), 0.043, duplicate(frame), 4);
          }
        }
        for (let k = 0; k < floors; k++) {
          let z = 4.089 + k * 3.01;
          for (let s of [-1, 1]) {
            let cx = x + step * 0.227 * s,
              r = step * 0.147;
            let tint = new M(d.pick([0x384448, 0x484947, 0x313b43]), 0.3791 + 0.00001 * (d.next() % 64));
            B(cx - r, -0.403, z, cx + r, -0.29, z + 1.951, tint);
            B(cx - r - 0.118, -0.614, z - 0.124, cx + r + 0.118, -0.282, z + 0.054, duplicate(sill));
            B(cx - r - 0.085, -0.491, z + 1.94, cx + r + 0.085, -0.29, z + 2.112, duplicate(sill));
            face(new V(cx - 0.04, -0.447, z + 0.032), X.scale(0.08), Z.scale(1.924), duplicate(frame));
            face(new V(cx - r, -0.445, z + 1.294), X.scale(r * 2), Z.scale(0.076), duplicate(frame));
          }
        }
      }
      for (let i = 0; i <= count; i++) {
        let x = clamp(i * step, 0.167, w - 0.167);
        B(x - 0.164, -0.552, 0.088, x + 0.164, -0.24, high - 0.172, duplicate(brick));
        B(x - 0.188, -0.629, 0.026, x + 0.188, -0.21, 0.672, duplicate(sill));
      }
      for (let j = 1; j < count; j += 3) {
        let x = j * step;
        B(x - 0.795, 1.078, high - 0.181, x + 0.795, 2.44, high + 0.646, duplicate(lead));
        B(x - 0.849, 1.016, high + 0.619, x + 0.849, 2.5, high + 0.728, duplicate(sill));
      }
    });
  };
  wrap(new V(126.58, -413.68), new V(126.62, -396.43), 10.3, 3, 0x8b5746, 2);
  wrap(new V(126.87, -454.21), new V(126.58, -413.68), 10.3, 7, 0x814638, 2);
  wrap(new V(127.17, -492.86), new V(126.87, -454.21), 10.3, 7, 0x89513d, 2);
  wrap(new V(167.08, -408.93), new V(167.4, -427.54), 7.42, 3, 0x884c3a, 1);
  wrap(new V(167.4, -427.54), new V(167.11, -444.54), 7.42, 3, 0x93654f, 1);
  wrap(new V(166.63, -447.74), new V(166.5, -472.15), 10.4, 4, 0x844335, 2);
  wrap(new V(166.5, -472.15), new V(166.35, -501.27), 7.39, 5, 0xab785c, 1);
  group('Spadina south / curb parking and streetcar reservation');
  for (let [y, s, paint] of [
    [-413.76, 1, 0xd9d8ce],
    [-422.03, 1, 0x6f2926],
    [-430.34, -1, 0x474b54],
    [-438.79, 1, 0x334249],
    [-451.13, 1, 0x474b54],
    [-454.83, -1, 0xb1b0ad],
    [-464.52, -1, 0x202b39],
    [-476.16, 1, 0xb1b0ad],
  ]) {
    let x = 146.2 + Math.abs(y + 439) * (y < -439 ? 0.00549 : 0.00611) + s * 12.48;
    southParked(new V(x, y, y < -439 ? 0.012 : 0.021), s * PI * 0.5 + d.sample(-0.019, 0.016), paint);
    block(x - 0.99, y - 2.39, x + 0.99, y + 2.39);
  }
  let tangent = new V(1.11, -202.33, 0).unit(),
    normal = Z.cross(tangent);
  for (let s of [-1, 1]) {
    let at = (t, r, z) => {
      return new V(146.2, -439, z).add(tangent.scale(t)).add(normal.scale(s * r));
    };
    southStrip(at(0, 19, 0.112), at(66, 19, 0.112), 2.34, new M(0xaea69b, 0.0214));
    for (let j = 0; j < 14; j++) {
      let a = j * 5,
        b = a + 4.98;
      let p = at(a, 3.454, 0.016),
        q = at(b, 3.454, 0.016);
      let h = Z.scale(0.213),
        span = normal.scale(0.221);
      quad(p.sub(span), q.sub(span), q.sub(span).add(h), p.sub(span).add(h), duplicate(sill));
      quad(q.add(span), p.add(span), p.add(span).add(h), q.add(span).add(h), duplicate(sill));
      quad(p.sub(span).add(h), q.sub(span).add(h), q.add(span).add(h), p.add(span).add(h), new M(0xb7aa91, 0.0214));
      quad(p.add(span), p.sub(span), p.sub(span).add(h), p.add(span).add(h), duplicate(sill));
      quad(q.sub(span), q.add(span), q.add(span).add(h), q.sub(span).add(h), duplicate(sill));
    }
    let base = at(0.713, 3.45, 0.222);
    rod(base.clone(), base.add(Z.scale(1.435)), 0.058, new M(steel), 6);
    for (let j = 0; j < 4; j++) {
      rod(
        base.add(Z.scale(j * 0.183)),
        base.add(Z.scale((j + 1) * 0.183)),
        0.104,
        new M(j % 2 ? 0xe1ac47 : 0x363532),
        6,
      );
    }
    for (let t = 13; t < 115; t += 31.31) {
      let tip = at(t, 14.184 - 2.111, 8.728);
      B(tip.x - 0.38, tip.y - 0.217, tip.z - 0.139, tip.x + 0.38, tip.y + 0.217, tip.z + 0.06, duplicate(lead));
      B(tip.x - 0.305, tip.y - 0.176, tip.z - 0.175, tip.x + 0.305, tip.y + 0.176, tip.z - 0.13, new M(0xf1e0bc, 1.38));
      emitter(tip.sub(Z.scale(0.23)), 16.5, 76, 0xffdbad);
    }
  }
}

export function roadReturns() {
  group('Horizon / College and south approach streets');
  let road = (a, b, half, rail) => {
    let u = b.sub(a).unit(),
      n = Z.cross(u);
    let at = (x, y, z) => {
      return a.add(u.scale(x)).add(n.scale(y)).add(Z.scale(z));
    };
    let len = b.sub(a).len();
    southStrip(at(-0.116, 0, 0.012), at(len + 0.126, 0, 0.012), half * 2, new M(0x666568, 0.0213));
    for (let s of [1, -1]) {
      let t = s * half;
      southStrip(at(0, t + s * 2.06, 0.114), at(len + 0.01, t + s * 2.06, 0.114), 4.121, new M(0xb4ac9f, 0.0214));
      quad(at(0, t, -0.154), at(len, t, -0.154), at(len, t, 0.116), at(0, t, 0.116), new M(0x8e8a86));
      if (rail) {
        southStrip(at(0, s * 1.65, 0.013), at(len, s * 1.65, 0.013), 3.26, new M(0x85817f, 0.0214));
        rod(at(0, s * 1.65, 5.94), at(len, s * 1.65, 5.94), 0.022, new M(iron2), 5);
        for (let w of [-0.7475, 0.7475]) {
          let y = s * 1.65 + w;
          southStrip(at(0, y, 0.022), at(len, y, 0.022), 0.157, new M(0x343337));
          southStrip(at(0, y, 0.029), at(len, y, 0.029), 0.069, new M(0xa0a2a1, 0.59));
        }
      }
      for (let x = 13; x < len - 4; x += 31.31) {
        let p = at(x, t + s * 0.434, 0.111);
        rod(p.clone(), p.add(Z.scale(8.515)), 0.143, new M(0x666561), 7, 0.072);
        rod(p.add(Z.scale(8.49)), p.add(Z.scale(8.617)).sub(n.scale(2.111 * s)), 0.063, new M(steel), 6);
        if (rail && s > 0) {
          rod(p.add(Z.scale(6.131)), p.add(Z.scale(6.131)).sub(n.scale(2 * half + 0.868)), 0.018, new M(iron2), 5);
        }
      }
      for (let x = 2; x < len - 3.8; x += 6.1) {
        southStrip(at(x, s * half * 0.417, 0.023), at(x + 3.35, s * half * 0.417, 0.023), 0.127, new M(0xd8d6ca));
      }
    }
  };
  road(new V(96, -381.28), new V(-187.3, -378.23), 10.1, true);
  road(new V(644.94, -400.74), new V(947.15, -399.343), 10.1, true);
  road(new V(146.2, -439), new V(147.31, -641.33), 13.75, true);
  road(new V(301, -431), new V(303.318, -601.827), 4.2, false);
  road(new V(398.35, -441), new V(399.961, -602.031), 4.2, false);
  road(new V(494, -450), new V(497.803, -602.648), 5.88, false);
  road(new V(592.8, -450), new V(594.902, -602.83), 4.14, false);
  stationBase(-239, -723, 1042, -274, -0.237, new M(0x918a7b, 0.0214));
  spadinaReturns();
}
