import { Shop } from '../../core/geometry.js';
export const parcel = {
  a: 85.7,
  b: 89.2,
  y: 4.5,
  h: 7.45,
  name: 'trade',
  brick: 'terracotta',
  trim: 0x99392a,
  step: 0.15,
};
export default function site(p = parcel) {
  return new Shop(p.a, p.b, p.y, p.h, p.name, p.brick, p.trim, p.step, p.floors);
}
