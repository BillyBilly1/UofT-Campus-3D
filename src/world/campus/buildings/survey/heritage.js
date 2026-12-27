import { chapelHall } from '../park-east/emmanuel.js';
import { birgeFront } from '../park-east/library.js';
import { M } from '../../../../engine/geometry/context.js';
import { limestone } from '../reveals.js';
import { ashlar, masonry, cap } from './components.js';

const ivory = new M(0xd9cfb9, 0.0212),
  russet = new M(0x744236, 0.0215);

export function emmanuel(f, z, h, p) {
  if (Math.min(f.o.y, f.at(f.width, 0).y) > 424.2) return birgeFront(f, z, h, p);
  return chapelHall(f, z, h, p);
}

export function fitzgerald(f, z, h, p) {
  const w = f.width;
  if (w < 1.36 || h - z < 3) return f.panel(0, w, z, h, 0, russet);
  const n = Math.max(1, Math.round(w / 3.8));
  const baseHeight = Math.min(h, 3.57);
  if (z < 0.35) {
    masonry(f, z, baseHeight, p, limestone, ashlar, 1, n, 0.54);
    f.ledge(0, w, baseHeight - 0.25, baseHeight + 0.15, -0.12, 0.31, ivory);
    z = baseHeight;
  }
  if (h - z > 2) {
    const levels = Math.max(1, Math.round((h - z) / 4.2));
    masonry(f, z, h, p, russet, ivory, levels, n, 0.69, ivory);
    for (let i = 0; i <= n; i++) {
      const x = (w * i) / n;
      f.ledge(x - 0.232, x + 0.232, z, h, -0.07, 0.218, limestone);
      f.ledge(x - 0.301, x + 0.301, h - 0.76, h - 0.35, 0.021, 0.276, ivory);
    }
    for (let j = 1; j < levels; j++)
      f.ledge(0, w, z + ((h - z) * j) / levels - 0.143, z + ((h - z) * j) / levels + 0.15, 0, 0.163, limestone);
  } else f.panel(0, w, z, h, 0, russet);
  cap(f, h, limestone, 0.37);
}
