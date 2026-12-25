import { Shop } from '../../core/geometry.js';
export const parcel = {
  a: 127.8,
  b: 134.6,
  y: -15.22,
  h: 9.2,
  name: 'laon',
  brick: 'wine',
  trim: 0x681f27,
  step: 0.31,
};
export default function site(p = parcel) {
  return new Shop(p.a, p.b, p.y, p.h, p.name, p.brick, p.trim, p.step, p.floors);
}
