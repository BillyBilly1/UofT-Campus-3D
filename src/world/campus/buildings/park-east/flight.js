import { block } from '../../../../engine/geometry/context.js';
import { landing } from '../../../../simulation/campus/civic-stairs.js';
import { rod, shadow, metal, light } from './common.js';
export function flight(f, mid, p, colour, rails) {
  const l = mid - p.width * 0.5,
    r = mid + p.width * 0.5,
    top = landing(p);
  const length = p.depth + p.tread * p.count;
  f.ledge(l, r, 0.099, top, p.dx === -1 ? -0.36 : -3.07, p.depth, colour);
  for (let j = 0; j < p.count; j++) {
    const d = p.depth + p.tread * j,
      h = top - p.rise * j;
    f.ledge(l, r, 0.089, h - 0.028, d, d + p.tread, colour);
    f.ledge(l, r, h - 0.036, h, d, d + p.tread + 0.015, light);
  }
  for (const t of rails) {
    const x = mid + t;
    const high = f.at(x, top + 0.938, p.depth + p.tread * 0.46),
      low = f.at(x, p.base + 1.02, length - 0.019);
    rod(f.at(x, top + 0.938, 0.133), high, 0.042, metal, 7);
    rod(high, low, 0.045, metal, 7);
    rod(low, f.at(x, p.base + 1.02, length + 0.32), 0.043, metal, 7);
    for (const d of [0.17, p.depth + 0.12, length - 0.02]) {
      const h = d > p.depth + 0.2 ? p.base + 0.064 : top;
      rod(f.at(x, h, d), f.at(x, h + 0.95, d), 0.036, metal, 7);
    }
    for (let d = 0.22; d < length; d += 0.31) {
      const q = f.at(x, 0, d);
      block(q.x - 0.09, q.y - 0.09, q.x + 0.09, q.y + 0.09);
    }
  }
}
