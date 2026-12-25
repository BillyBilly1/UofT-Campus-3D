import { iron, rod, silver, B, xf, steel } from '../core/geometry.js';
import { rolled } from '../core/craft.js';
import { V } from '../../../engine/geometry/math.js';
import { M } from '../../../engine/geometry/context.js';

export function blade(x, y, z, w, h, k, edge = iron, s = 1, offset = 0.391) {
  let mid = y - s * (w * 0.5 + offset);
  let l = mid - w * 0.5,
    r = mid + w * 0.5;
  if (z < 2.24 || w <= 0 || h <= 0 || offset < (k === 'branch' ? 0.205 : 0.35)) {
    throw new Error('invalid hanging sign ' + k);
  }
  if (k === 'branch' && z - 0.04 < 3.47 && offset - 0.04 < 0.516) {
    throw new Error('RBC soffit collision');
  }
  if (k === 'gifts' && z - 0.04 < 3.11) {
    throw new Error('gift canopy collision');
  }
  for (let t of [z - 0.021, z + h + 0.021]) {
    rolled(new V(x - 0.087, l - 0.035, t - 0.018), new V(x + 0.087, r + 0.035, t + 0.018), 0.008, new M(edge, 0.39), 2);
  }
  for (let t of [l - 0.018, r + 0.018]) {
    rolled(
      new V(x - 0.088, t - 0.016, z - 0.016),
      new V(x + 0.088, t + 0.016, z + h + 0.016),
      0.006,
      new M(edge, 0.37),
      2,
    );
  }
  for (let t of [z - 0.017, z + h + 0.014]) {
    for (let a = l + 0.026; a < r; a += 0.189) {
      rod(new V(x - 0.087, a, t), new V(x - 0.091, a, t), 0.005, new M(silver, 0.76), 7);
    }
  }
  B(x - 0.072, mid - w * 0.5 - 0.035, z - 0.035, x + 0.072, mid + w * 0.5 + 0.035, z + h + 0.035, new M(edge));
  xf(x - 0.075, mid, z, w, h, k, -1);
  xf(x + 0.075, mid, z, w, h, k, 1);
  for (let t of [z + 0.06, z + h - 0.06]) {
    B(x - 0.035, y, t, x + 0.035, mid, t + 0.042, new M(steel));
  }
  rod(new V(x, y, z + h + 0.34), new V(x, mid - s * w * 0.33, z + h), 0.012, new M(iron));
}
