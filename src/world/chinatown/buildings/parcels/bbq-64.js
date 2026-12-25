import { Shop } from '../../core/geometry.js';
export const parcel = { a: 64, b: 71.4, y: 4.91, h: 7.9, name: 'bbq', brick: 'buff', trim: 0x817773, step: 0.46 };
export default function site(p = parcel) {
  return new Shop(p.a, p.b, p.y, p.h, p.name, p.brick, p.trim, p.step, p.floors);
}
