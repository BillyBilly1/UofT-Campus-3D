import { Shop, red } from '../../core/geometry.js';
export const parcel = { a: 116.16, b: 122.55, y: 4.62, h: 7.66, name: 'gifts', brick: 'wine', trim: red };
export default function site(p = parcel) {
  return new Shop(p.a, p.b, p.y, p.h, p.name, p.brick, p.trim, p.step, p.floors);
}
