import { Shop } from '../../core/geometry.js';
export const parcel = { a: 127.55, b: 133.65, y: 4.34, h: 8.32, name: 'gold', brick: 'wine', trim: 0x8c2d26 };
export default function site(p = parcel) {
  return new Shop(p.a, p.b, p.y, p.h, p.name, p.brick, p.trim, p.step, p.floors);
}
