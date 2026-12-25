import { M, group } from '../../../engine/geometry/context.js';
import { quad, B, PI, ring, rod, pole, tile } from '../core/geometry.js';
import { Y, X, Z } from '../../../simulation/campus/coordinates.js';
import { V, duplicate } from '../../../engine/geometry/math.js';
import { place, Wall } from './design.js';
import { roof, wing, playhouseChimney } from './playhouse.js';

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
    B(-3.807, -3.53, 7.708, 3.807, 3.53, 34.568, duplicate(masonry));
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
      for (let x of [-1.369, 0, 1.369]) {
        belfryArch(f, x, -0.151, 10.063, 15.379, 0.921, 1.035, 0.174, 0x403d3a);
      }
    }
    for (let k = 0; k < 4; k++) {
      let a = k * PI * 0.5;
      place(new V(0, 0, 0), new V(Math.cos(a), Math.sin(a), 0), () => {
        let f = new Wall(k % 2 ? -3.827 : -3.562, 1);
        for (let z of [8.804, 17.8, 24.36, 33.517, 35.847]) {
          f.part(-3.551, 3.551, -0.407, 0.168, z, z + 0.294, new M(rim, 0.0216));
        }
        f.part(-3.537, 3.537, -0.171, 0.241, 34.458, 36.892, duplicate(masonry));
        f.part(-3.545, 3.545, -0.303, 0.244, 36.771, 36.994, new M(rim));
        for (let j = -3; j <= 3; j++) {
          let x = j * 0.891;
          f.part(x - 0.294, x + 0.294, -0.224, 0.217, 36.814, 37.404, new M(rim));
          f.panel(x - 0.242, x + 0.242, -0.237, 34.261, 35.569, new M(0x746252));
          belfryArch(f, x, -0.263, 34.182, 35.157, 0.381, 0.476, 0.087, shadow);
        }
        belfryArch(f, 0, -0.064, 25.131, 29.86, 4.412, 2.927, 0.273, 0x776452);
        for (let j = 0; j < 4; j++) {
          let x = -1.483 + j * 0.99;
          belfryArch(f, x, -0.216, 25.661, 28.574, 0.639, 0.666, 0.113, 0x3e3936);
          for (let i = 0; i < 11; i++) {
            f.panel(x - 0.317, x + 0.311, -0.268, 25.707 + i * 0.259, 25.81 + i * 0.259, new M(0x635748));
          }
        }
        for (let x of [-1.021, 0, 1.021]) {
          ring(f.p(x, -0.218, 29.976 - 0.512 * Math.abs(x)), X.clone(), Z.clone(), 0.373, 0.071, new M(rim), 10);
        }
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
          B(x - l, y - l, z - 0.022, x + l, y + l, z + 6.281, duplicate(masonry));
          B(x - l - 0.075, y - l - 0.075, z + 5.813, x + l + 0.075, y + l + 0.075, z + 6.097, new M(rim));
        }
        rod(new V(x, y, 36.791), new V(x, y, 41.892), 0.879, duplicate(masonry), 8, 0.142);
        pole(x, y, 41.79, 43.46, 0.057, new M(0x49463f, 0.35), 6);
        for (let j = 0; j < 6; j++) {
          let z = 37.061 + j * 0.765,
            r = 0.942 - j * 0.106;
          rod(new V(x, y, z), new V(x, y, z + 0.188), r, new M(rim), 8, r * 0.939);
        }
        pole(x, y, 42.278, 42.715, 0.161, new M(0x665d55), 8);
        for (let side of [-1, 1]) {
          pole(x + side * 0.49, y, 36.451, 39.541, 0.066, new M(0x7e6855), 6);
        }
      }
    }
  });
}

export function college() {
  group('Back Campus / limestone and red brick perimeter');
  let northSide = (x, r, y, z, n) => {
    let f = new Wall(y, -1);
    let step = (r - x) / n;
    f.part(x, r, 0.03, 2.47, 0.034, z, tile('grit', 3.41, 0xaa9075));
    f.part(x - 0.127, r + 0.138, -0.227, 1.476, z - 0.241, z + 0.063, new M(rim));
    for (let i = 0; i < n; i++) {
      let a = x + step * (i + 0.5);
      for (let j = 0; j < 2; j++) {
        let low = 1.641 + j * 5.446;
        belfryArch(f, a, -0.083, low, low + 2.277, step * 0.538, 0.746, 0.162, 0x483e3b);
        f.part(a - 0.056, a + 0.063, -0.189, 0.143, low, low + 2.92, new M(rim));
      }
      f.part(a - step * 0.491, a - step * 0.419, -0.346, 0.226, 0.062, z - 0.314, new M(0xb29a7e));
    }
    roof(x - 0.24, r + 0.216, y - 13.373, y + 0.216, z + 0.021, z + 5.906, 4.62);
  };
  northSide(563.722, 582.396, 93.991, 13.76, 5);
  northSide(583.302, 606.371, 87.282, 14.252, 6);
  B(696.283, 162.263, 0.013, 716.435, 184.437, 14.326, tile('wine', 3.011, 0x914633));
  place(new V(696.227, 0, 0), Y.clone(), () => {
    wing(new Wall(0, -1), 162.25, 184.548, 14.286, 6, 0x893c2d, true);
  });
  roof(695.736, 717.474, 161.769, 185.084, 14.513, 22.873, 6.04);
  playhouseChimney(699.34, 166.81, 14.115, 21.5);
  playhouseChimney(699.73, 178.99, 14.053, 21.5);
  B(683.202, 91.98, -0.478, 713.724, 229.004, 0.133, new M(0x44582a, -0.693));
  B(554.263, 205.24, -0.569, 685.234, 228.197, 0.113, new M(0x394729, -0.693));
}
