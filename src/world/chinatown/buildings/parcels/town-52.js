import { Shop } from '../../core/geometry.js';
export const parcel = {
  a: 52.78,
  b: 57.42,
  y: 4.65,
  h: 15.68,
  name: 'town',
  brick: 'sand',
  trim: 0xb42921,
  step: 0.15,
};
export default function site(p = parcel) {
  return new Shop(p.a, p.b, p.y, p.h, p.name, p.brick, p.trim, p.step, p.floors);
}
