import { concrete, brick, section } from './china-blocks.js';
import { B, pole, iron, steel, rod, face } from '../core/geometry.js';
import { duplicate, V } from '../../../engine/geometry/math.js';
import { M, group } from '../../../engine/geometry/context.js';
import { X, Z } from '../../../simulation/chinatown/coordinates.js';
import { rainpipe, dundasEast, distant as _distant } from './china-return.js';

// The horizon buildings from context() retain their original position and
// height, with a separate podium, recessed window runs and mechanical roofs.
// These are distant silhouettes rather than surveyed shop fronts.
export function tower(x, y, h, style) {
  let castTone = concrete(style == 0 ? 0x898077 : style == 1 ? 0x918c84 : 0x797b7c);
  let north = y > 0;
  let front = north ? y - 0.028 : y + 12.028;
  B(x - 9, y, 0, x + 9, y + 12, h, duplicate(castTone));
  B(x - 9.18, y - 0.24, h - 0.267, x + 9.181, y + 12.24, h + 0.201, new M(0x5e5d59));
  B(x - 6 + style, y + 0.85, h + 0.017, x + 2.1 + style, y + 7.75, h + 1.482, new M(0x787877));
  for (let j = 0; j < 3; j++) {
    B(x - 5.1 + j * 1.22, y + 8.64, h + 0.17, x - 4.17 + j * 1.22, y + 10.18, h + 0.96, new M(0x626562));
    pole(x - 4.69 + j * 1.22, y + 9.34, h + 0.96, h + 1.213, 0.294, new M(iron), 6);
  }
  if (style == 2) {
    pole(x - 2, y + 4.2, h, h + 5.27, 0.054, new M(steel), 5);
    for (let s of [-1, 1]) {
      rod(new V(x - 2, y + 4.2, h + 4), new V(x - 2 + s * 2.69, y + 4.2, h + 1.49), 0.024, new M(iron), 4);
    }
  }
  let a = north ? x - 9 : x + 9,
    b = north ? x + 9 : x - 9;
  let wall = (w) => {
    let floors = Math.max(3, Math.trunc((h - 3.231) / 3.021)),
      cols = w > 14 ? 7 : 5;
    let rise = (h - 3.231) / floors,
      span = w / cols;
    B(0, -0.214, 0.14, w, 0.108, 3.242, brick(style ? 0x716051 : 0x584134));
    B(0, -0.519, 3.194, w, 0.124, 3.406, new M(0x9d9891));
    for (let k = 0; k < cols; k++) {
      let l = k * span + 0.111,
        r = l + span - 0.252;
      B(l, -0.235, 0.465, r, -0.22, 2.813, new M(0x2e383f));
      if (k % 3 == style) {
        B(l - 0.096, -0.117, 3.344, l + 0.077, 0.032, h - 0.172, new M(0x6a635b));
      }
      for (let j = 0; j < floors; j++) {
        let z = 3.492 + j * rise,
          t = z + rise - 0.794;
        let c = [0x55626e, 0x4d5a67, 0x828b8f, 0x45494c, 0x7e7a6e, 0x66747e][(j * 7 + k * 3 + style * 11 + k * j) % 6];
        face(new V(l, -0.103, z), X.scale(r - l), Z.scale(t - z), new M(c, 0.352));
        let q = l + (r - l) * (k % 2 ? 0.337 : 0.648);
        face(new V(q, -0.145, z), X.scale(0.064), Z.scale(t - z), new M(0x505559));
        if (k == style + 1 || k == cols - 2) {
          B(l - 0.072, -0.507, z - 0.131, r + 0.077, 0.024, z + 0.014, duplicate(castTone));
          B(l - 0.044, -0.506, z, r + 0.049, -0.471, z + 0.722, new M(0x4b5964, 0.28));
        }
      }
    }
  };
  section(new V(a, front, 0), new V(b, front, 0), wall);
  let side = x < (Math.abs(y) > 130 && x > 80 ? 157 : 4) ? x + 9.03 : x - 9.03;
  section(new V(side, side > x ? y : y + 12, 0), new V(side, side > x ? y + 12 : y, 0), wall);
  const back = north ? y+12.028 : y-.028;
  section(new V(b,back),new V(a,back),wall);
  const reverse = side>x ? x-9.03 : x+9.03;
  section(new V(reverse,reverse>x ? y:y+12), new V(reverse,reverse>x ? y+12:y),wall);
}

// Keep one set of fascia panels. The bilingual row is surveyed in #164.
export function furtherShops() {
  group('East Dundas / articulated bays beyond the surveyed corner');
  for (let side of [1, -1]) {
    for (let i = 3; i < 6; i++) {
      let x = 164 + i * 8.25,
        y = side == 1 ? 5 : -16.6;
      section(new V(side > 0 ? x : x + 8.25, y, 0), new V(side > 0 ? x + 8.25 : x, y, 0), (w) => {
        dundasEast(w, i - 3, side);
        for (let x of [0.139, w - 0.189]) {
          rainpipe(x, 6.715);
        }
        B(0.167, -0.093, 4.349, w - 0.133, 0.016, 4.411, concrete(0x938471));
      });
    }
  }
  _distant(new V(145.045, -33.334, 0), new V(145.045, -15.469, 0), 7.15, 141349);
}
