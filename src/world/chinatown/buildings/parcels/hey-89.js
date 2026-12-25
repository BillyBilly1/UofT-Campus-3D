import { Shop, yellow } from '../../core/geometry.js';
export const parcel = { a: 89.2, b: 91.43, y: 4.5, h: 7.45, name: 'hey', brick: 'sand', trim: yellow };
export default function site(p = parcel) {
  return new Shop(p.a, p.b, p.y, p.h, p.name, p.brick, p.trim, p.step, p.floors);
}
