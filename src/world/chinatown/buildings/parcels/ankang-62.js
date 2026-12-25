import { Shop } from '../../core/geometry.js';
export const parcel = {
  a: 62.54,
  b: 68,
  y: -17.54,
  h: 9.78,
  name: 'ankang',
  brick: 'terracotta',
  trim: 0x792833,
  step: 0,
  floors: 2,
};
export default function site(p = parcel) {
  return new Shop(p.a, p.b, p.y, p.h, p.name, p.brick, p.trim, p.step, p.floors);
}
