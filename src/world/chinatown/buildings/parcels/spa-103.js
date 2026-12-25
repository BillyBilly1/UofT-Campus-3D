import { Shop } from '../../core/geometry.js';
export const parcel = { a: 103, b: 109, y: -15.39, h: 9.4, name: 'spa', brick: 'terracotta', trim: 0x20315b };
export default function site(p = parcel) {
  return new Shop(p.a, p.b, p.y, p.h, p.name, p.brick, p.trim, p.step, p.floors);
}
