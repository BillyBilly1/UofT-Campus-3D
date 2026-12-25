import { Shop } from '../../core/geometry.js';
export const parcel = {
  a: 89,
  b: 96,
  y: -16.84,
  h: 9.52,
  name: 'seoul',
  brick: 'wine',
  trim: 0x7b2521,
  step: 0,
  floors: 2,
};
export default function site(p = parcel) {
  return new Shop(p.a, p.b, p.y, p.h, p.name, p.brick, p.trim, p.step, p.floors);
}
