import { Shop } from '../../core/geometry.js';
export const parcel = { a: 103.13, b: 116.16, y: 3.52, h: 9.57, name: 'bank', brick: 'coal', trim: 0x37383c };
export default function site(p = parcel) {
  return new Shop(p.a, p.b, p.y, p.h, p.name, p.brick, p.trim, p.step, p.floors);
}
