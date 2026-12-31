import { memorialCrown, pinnacle } from './circle-north-soldiers.js';
import { M, group } from '../../../engine/geometry/context.js';
import { quad, B, PI } from '../core/geometry.js';
import { Y } from '../../../simulation/campus/coordinates.js';
import { V, duplicate } from '../../../engine/geometry/math.js';
import { place, Wall } from './design.js';

export const belfryStone = 0x82786c;

export const rim = 0xab9c88;

export const shadow = 0x64574c;

export const lead = 0x474349;

export function belfryArch(f, x, d, z, h, w, rise, trim, fill) {
  let r = w * 0.5;
  let at = (t, inset) => {
    let s = t * 2 - 1;
    return f.p(
      x + s * (r + inset),
      d,
      h + (rise + inset) * Math.sqrt(Math.max(0, 1 - Math.abs(s))) * (1 + 0.125 * Math.abs(s)),
    );
  };
  if (fill != shadow || h > 25) {
    f.panel(x - r, x + r, d + 0.02, z, h, new M(fill));
  }
  for (let k of [-1, 1]) {
    let a = x + r * k;
    f.part(a, a + trim * k, d - 0.022, d + 0.136, z, h, new M(rim));
  }
  for (let i = 0; i < 14; i++) {
    let a = i / 14,
      b = (i + 1) / 14;
    quad(at(a, 0), at(b, 0), at(b, trim), at(a, trim), new M(i & 1 ? rim : 0xbca58c));
    let p = f.p(x, d + 0.02, h);
    if (fill != shadow || h > 25) {
      quad(at(a, 0), at(b, 0), p.clone(), p.clone(), new M(fill));
    } else {
      let A = at(a, 0),
        D = at(b, 0),
        U = A.clone(),
        VV = D.clone();
      U.z = VV.z = h + rise + 0.12;
      quad(A.clone(), D.clone(), VV.clone(), U.clone(), new M(belfryStone));
      quad(A.clone(), D.clone(), D.add(Y.scale(3.575 * f.s)), A.add(Y.scale(3.575 * f.s)), new M(rim));
    }
  }
}

export function belfryTower() {
  group("Hart House / Soldiers' Tower");
  let site = new V(693.264, 101.229, 0);
  place(site.clone(), new V(0.999657, -0.026177, 0), () => {
    let masonry = new M(belfryStone, 0.0216);
    // Leave a deep reveal at the two memorial lights, four clock slits
    // and the louvres on all four faces. The core remains solid within.
    B(-2.81, -2.56, 7.708, 2.81, 2.56, 33.326, masonry);
    for (const s of [-1, 1]) {
      B(-2.59, s * 2.51, 7.708, 2.59, s * 3.53, 8.51, masonry);
      B(s * 2.786, -3.53, 7.708, s * 3.807, 3.53, 24.6, masonry);
      B(s * 2.523, -3.53, 8.47, s * 2.836, 3.53, 24.6, masonry);
      for (const d of [-1, 1]) B(s * 2.599, d * 2.511, 24.57, s * 3.807, d * 3.53, 33.326, masonry);
    }
    for (let x of [-3.805, 2.446]) {
      B(x, -3.529, 0.012, x + 1.359, 3.529, 7.87, duplicate(masonry));
    }
    for (let s of [-1, 1]) {
      let f = new Wall(-s * 3.539, s);
      belfryArch(f, 0, -0.022, 0.134, 4.418, 4.961, 3.494, 0.474, shadow);
      for (let x of [-2.614, 2.614]) {
        f.part(x - 0.187, x + 0.188, -0.177, 0.122, 8.436, 33.416, new M(0x93816d));
        f.part(x - 0.128, x + 0.131, -0.417, -0.136, 24.371, 31.845, new M(rim));
      }
    }
    for (let k = 0; k < 4; k++) {
      let a = k * PI * 0.5;
      place(new V(0, 0, 0), new V(Math.cos(a), Math.sin(a), 0), () => {
        let f = new Wall(k % 2 ? -3.827 : -3.562, 1);
        f.part(-3.551, 3.551, -0.307, 0.168, 8.804, 9.026, new M(rim, 0.0216));
        memorialCrown(f.y, k % 2);
        if (k % 2) {
          for (let x of [-1.764, 1.764]) {
            f.part(x - 0.115, x + 0.115, -0.167, 0.018, 8.086, 24.507, new M(rim));
          }
        }
        for (let x of [-2.682, 2.682]) {
          f.part(x - 0.127, x + 0.127, -0.419, 0.111, 24.395, 33.548, new M(0xa99582));
        }
      });
    }
    for (let x of [-3.419, 3.419]) {
      for (let y of [-3.286, 3.286]) {
        for (let i = 0; i < 6; i++) {
          let l = 1.273 - i * 0.125,
            z = i * 6.243;
          B(x - l, y - l, z - 0.022, x + l, y + l, Math.min(z + 6.281, 35.477), duplicate(masonry));
          if (i === 5) continue;
          B(x - l - 0.075, y - l - 0.075, z + 5.813, x + l + 0.075, y + l + 0.075, z + 6.097, new M(rim));
        }
        pinnacle(x, y);
      }
    }
  });
}

export function college() {
  group('Back Campus / limestone and red brick perimeter');
  // Bissell House and the former dining room now belong to quad-west.
  // The stone Leonard Library on Tower Road is part of Wycliffe
  // College (138593). Its survey wall and roof now live in park-west.
  // This is the backing below the surveyed turf (.095), paths and
  // Tower Road service returns (.129). Keep the wall foundation, not a
  // raised rectangular top intruding into all three approaches.
  B(683.202,91.98,-.478,713.724,229.004,.094,new M(0x44582a,-.693));
  B(554.263, 205.24, -0.569, 685.234, 228.197, 0.113, new M(0x394729, -0.693));
}
