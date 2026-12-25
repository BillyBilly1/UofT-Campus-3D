import { Shop } from '../../core/geometry.js';
export const parcel = { a: 91.43, b: 94.15, y: 4.85, h: 10.94, name: 'hair', brick: 'wine', trim: 0x5e3730, step: 0.3 };
export default function site(p = parcel) {
  return new Shop(p.a, p.b, p.y, p.h, p.name, p.brick, p.trim, p.step, p.floors);
}
