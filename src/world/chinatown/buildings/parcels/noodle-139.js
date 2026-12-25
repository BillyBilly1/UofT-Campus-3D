import { Shop, red } from '../../core/geometry.js';
export const parcel = { a: 139.6, b: 145, y: -15.45, h: 7.15, name: 'noodle', brick: 'buff', trim: red, step: 0.31 };
export default function site(p = parcel) {
  return new Shop(p.a, p.b, p.y, p.h, p.name, p.brick, p.trim, p.step, p.floors);
}
