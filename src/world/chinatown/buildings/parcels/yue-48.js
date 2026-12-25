import { Shop, red } from '../../core/geometry.js';
export const parcel = { a: 48.17, b: 52.78, y: 4.65, h: 15.68, name: 'yue', brick: 'sand', trim: red };
export default function site(p = parcel) {
  return new Shop(p.a, p.b, p.y, p.h, p.name, p.brick, p.trim, p.step, p.floors);
}
