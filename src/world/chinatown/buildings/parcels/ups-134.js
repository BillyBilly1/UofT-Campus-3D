import { Shop } from '../../core/geometry.js';
export const parcel = { a: 134.6, b: 139.6, y: -15.42, h: 7.15, name: 'ups', brick: 'buff', trim: 0x583928 };
export default function site(p = parcel) {
  return new Shop(p.a, p.b, p.y, p.h, p.name, p.brick, p.trim, p.step, p.floors);
}
