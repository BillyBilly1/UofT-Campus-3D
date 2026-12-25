import { Shop, black } from '../../core/geometry.js';
export const parcel = { a: 76.5, b: 81.8, y: 4.91, h: 8.4, name: 'spice', brick: 'coal', trim: black, step: 0.62 };
export default function site(p = parcel) {
  return new Shop(p.a, p.b, p.y, p.h, p.name, p.brick, p.trim, p.step, p.floors);
}
