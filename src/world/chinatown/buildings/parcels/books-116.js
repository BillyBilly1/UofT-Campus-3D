import { Shop } from '../../core/geometry.js';
export const parcel = {
  a: 116.5,
  b: 122.1,
  y: -15.22,
  h: 8.21,
  name: 'books',
  brick: 'buff',
  trim: 0x772b2a,
  step: 0.46,
};
export default function site(p = parcel) {
  return new Shop(p.a, p.b, p.y, p.h, p.name, p.brick, p.trim, p.step, p.floors);
}
