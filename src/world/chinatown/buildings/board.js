import { V } from '../../../engine/geometry/math.js';
import { stand, chinatownHinges } from './china-signs.js';
import { Y } from '../../../simulation/chinatown/coordinates.js';
import { rod, black, steel } from '../core/geometry.js';
import { M, block } from '../../../engine/geometry/context.js';

export function board(x, y, k, w = 0.55, h = 0.91) {
  for (let q of [-1, 1]) {
    let a = new V(x + q * 0.265, y - q * w * 0.5, 0.18),
      b = new V(-0.261 * q, 0, h);
    stand(a.clone(), Y.scale(w * q), b.clone(), k);
    for (let t of [y - w * 0.5, y + w * 0.5]) {
      rod(new V(x + q * 0.26, t, 0.15), new V(x, t, 0.21 + h), 0.019, new M(black));
    }
  }
  rod(new V(x, y - w * 0.54, 0.185 + h), new V(x, y + w * 0.54, 0.185 + h), 0.016, new M(steel));
  chinatownHinges(x, y, w, h);
  block(x - 0.26, y - w * 0.5, x + 0.26, y + w * 0.5);
}
