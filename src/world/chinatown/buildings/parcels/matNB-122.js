import { Shop } from '../../core/geometry.js';
export const parcel = { a: 122.1, b: 127.8, y: -15.22, h: 8.4, name: 'matNB', brick: 'terracotta', trim: 0x68251b };
export default function site(p = parcel) {
  return new Shop(p.a, p.b, p.y, p.h, p.name, p.brick, p.trim, p.step, p.floors);
}
