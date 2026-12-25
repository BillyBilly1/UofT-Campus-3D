import { Shop } from '../../core/geometry.js';
export const parcel = { a: 133.65, b: 143.15, y: 4.34, h: 7.66, name: 'tea', brick: 'terracotta', trim: 0x15503f };
export default function site(p = parcel) {
  return new Shop(p.a, p.b, p.y, p.h, p.name, p.brick, p.trim, p.step, p.floors);
}
