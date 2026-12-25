import { Shop } from '../../core/geometry.js';
export const parcel = { a: 122.55, b: 127.55, y: 4.62, h: 7.66, name: 'hot', brick: 'sand', trim: 0x96654b };
export default function site(p = parcel) {
  return new Shop(p.a, p.b, p.y, p.h, p.name, p.brick, p.trim, p.step, p.floors);
}
