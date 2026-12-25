import {
  streetBase,
  Random,
  corner,
  curb as _curb,
  sidewalk as _sidewalk,
  fittings,
  crackFill,
  crossing,
} from '../streets/paving.js';
import { scene, group, M, rnd, choose } from '../../../engine/geometry/context.js';
import { B, tile } from '../core/geometry.js';
import { depth, span } from '../../../simulation/chinatown/scene.js';

export function street() {
  streetBase();
  let r = new Random((scene.currentCity.detail.seed + 972) >>> 0);
  group('02 Paving / curbs and sidewalks');
  for (let s of [1, -1]) {
    let y = s > 0 ? 1.02 : -12;
    for (let p of [
      [-125, -21],
      [11.8, 146],
      [160.5, 348],
    ]) {
      let n = Math.trunc(Math.round((p[1] - p[0]) / 1.64));
      let w = (p[1] - p[0]) / n;
      let central = p[0] > 10 && p[0] < 15;
      const east = p[0] === 160.5;
      // Fit the first two pours to the circular Huron return. Keep the
      // other joints where they were, including the saw cut at the seam.
      if (east) {
        corner(p[0], y, 1, s);
        B(p[0], y + depth * s, -0.009, p[0] + span, y + 14 * s, 0.127, new M(0x5e5954));
        B(p[0] + span, y + 0.056 * s, -0.009, p[1], y + 14 * s, 0.127, new M(0x5e5954));
      } else if (central) {
        for (let dir of [-1, 1]) {
          let x = dir > 0 ? p[0] : p[1];
          B(x, y + depth * s, -0.009, x + 2 * w * dir, y + 14 * s, 0.127, new M(0x5e5954));
          corner(x, y, dir, Math.trunc(s));
        }
        B(p[0] + 2 * w, y + 0.056 * s, -0.009, p[1] - 2 * w, y + 14 * s, 0.127, new M(0x5e5954));
      } else {
        B(p[0], y + 0.056 * s, -0.009, p[1], y + 14 * s, 0.127, new M(0x5e5954));
      }
      for (let i = 0; i < n; i++) {
        let a = p[0] + i * w,
          b = a + w - 0.012;
        if (east && i === 2) a = p[0] + span;
        let ramp = (central && (i < 2 || i >= n - 2)) || (east && i < 2);
        if (central && !ramp) {
          _curb(r, a, b, y, Math.trunc(s));
        }
        if (!central && !ramp) {
          B(a, y, 0.025, b, y + s * 0.234, 0.145, tile('curb', 2.35));
        }
        for (let j = 0; j < 3; j++) {
          let z = 0.144 + rnd(0, 0.002);
          let tint = choose([0xf7f7f5, 0xf5f5f4, 0xf4f4f3, 0xf2f2f1]);
          if (ramp && j < 2) {
            continue;
          }
          let ya = y + s * (0.245 + 1.67 * j),
            yb = y + s * (1.901 + 1.67 * j);
          if (central) {
            _sidewalk(r, a, Math.min(ya, yb), z, tint, Math.trunc(s), j);
          } else {
            B(a, ya, 0.126, b, yb, z, tile('sidewalk', 1.91, tint));
          }
        }
      }
      B(p[0], y + s * 5.23, 0.02, p[1], y + s * 24, 0.14, tile('grit', 3.2));
    }
  }
  fittings();
  crackFill();
  crossing();
}
