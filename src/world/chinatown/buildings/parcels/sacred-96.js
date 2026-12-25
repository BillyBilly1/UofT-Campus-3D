import { Shop } from '../../core/geometry.js';
export const parcel = { a: 96, b: 103, y: -15.59, h: 9.4, name: 'sacred', brick: 'terracotta', trim: 0x623638 };
export default function site(p = parcel) {
  return new Shop(p.a, p.b, p.y, p.h, p.name, p.brick, p.trim, p.step, p.floors);
}
