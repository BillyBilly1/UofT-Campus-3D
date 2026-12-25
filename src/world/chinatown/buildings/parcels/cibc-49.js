import { Shop } from '../../core/geometry.js';
export const parcel = {
  a: 49.07,
  b: 62.54,
  y: -17.54,
  h: 9.78,
  name: 'cibc',
  brick: 'terracotta',
  trim: 0x912539,
  step: 0,
  floors: 2,
};
export default function site(p = parcel) {
  return new Shop(p.a, p.b, p.y, p.h, p.name, p.brick, p.trim, p.step, p.floors);
}
