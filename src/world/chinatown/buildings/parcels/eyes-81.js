import { Shop } from '../../core/geometry.js';
export const parcel = { a: 81.8, b: 85.7, y: 4.91, h: 7.5, name: 'eyes', brick: 'wine', trim: 0x6e2522, step: 0.15 };
export default function site(p = parcel) {
  return new Shop(p.a, p.b, p.y, p.h, p.name, p.brick, p.trim, p.step, p.floors);
}
