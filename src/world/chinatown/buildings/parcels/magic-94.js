import { Shop } from '../../core/geometry.js';
export const parcel = {
  a: 94.15,
  b: 97.3,
  y: 4.85,
  h: 10.94,
  name: 'magic',
  brick: 'wine',
  trim: 0x632521,
  step: 0.76,
};
export default function site(p = parcel) {
  return new Shop(p.a, p.b, p.y, p.h, p.name, p.brick, p.trim, p.step, p.floors);
}
