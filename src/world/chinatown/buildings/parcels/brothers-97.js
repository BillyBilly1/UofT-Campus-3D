import { Shop } from '../../core/geometry.js';
export const parcel = {
  a: 97.3,
  b: 103.13,
  y: 4.51,
  h: 9.57,
  name: 'brothers',
  brick: 'terracotta',
  trim: 0x913022,
  step: 0.15,
};
export default function site(p = parcel) {
  return new Shop(p.a, p.b, p.y, p.h, p.name, p.brick, p.trim, p.step, p.floors);
}
