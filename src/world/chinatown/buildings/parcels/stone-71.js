import { Shop, cream } from '../../core/geometry.js';
export const parcel = { a: 71.4, b: 76.5, y: 4.91, h: 7.55, name: 'stone', brick: 'sand', trim: cream, step: 0.3 };
export default function site(p = parcel) {
  return new Shop(p.a, p.b, p.y, p.h, p.name, p.brick, p.trim, p.step, p.floors);
}
