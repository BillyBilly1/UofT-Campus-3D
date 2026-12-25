import { Front } from './context-skin.js';
import { streetFront } from './front.js';
import { M } from '../../../engine/geometry/context.js';

// Cut out a facade interval before adding its own door or projecting bay.
// The backing, plinth and trim must stop at the same two planes.
export function reserveBay(f, id, l, h, seed) {
  let p = f.at(f.width * 0.5, 0);
  let mid = 0,
    r = 0,
    top = 0;
  if (id == 137745 && f.n.y > 0.99 && p.y > -202.2) {
    mid = (327.91 - f.o.x) / f.u.x;
    r = 4.171;
    top = 3.992;
  }
  if (id == 138841 && f.n.y < -0.99 && p.y < -89.41) {
    mid = (260.71 - f.o.x) / f.u.x;
    r = 2.65;
    top = 3.97;
  }
  if (id == 138334 && f.n.x < -0.7 && f.n.y < -0.64) {
    mid = (204.815 - f.o.x) / f.u.x;
    r = 2.32;
    top = 4.655;
  }
  if (id == 138837 && f.n.x > 0.98 && p.x > 307.67 && p.y < -109) {
    mid = (-118.472 - f.o.y) / f.u.y;
    r = 2.782;
    top = h;
  }
  if (id == 138721 && f.n.x > 0.98 && p.x > 441.88) {
    mid = (-218.812 - f.o.y) / f.u.y;
    r = 2.904;
    top = h;
  }
  if (r == 0 || mid + r <= 0 || mid - r >= f.width || l >= top) {
    return false;
  }
  let segment = (a, b, low) => {
    if (b - a < 0.004 || low >= h - 0.01) {
      return;
    }
    let span = new Front(f.at(a, 0), f.at(b, 0));
    if (!streetFront(span, id, low, h, seed)) {
      span.ledge(
        0,
        b - a,
        low - 0.018,
        h,
        -0.326,
        0,
        new M(id == 138837 ? 0xc6b18f : 0x975447, id == 138837 ? 0.0216 : 0.0215),
      );
    }
  };
  segment(0, mid - r, l);
  segment(Math.max(0, mid - r), Math.min(f.width, mid + r), top);
  segment(mid + r, f.width, l);
  return true;
}
