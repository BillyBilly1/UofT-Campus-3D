import { Shop, red } from '../../core/geometry.js';
export const parcel = {
  a: 68,
  b: 75.91,
  y: -17.54,
  h: 9.78,
  name: 'tim',
  brick: 'terracotta',
  trim: red,
  step: 0,
  floors: 2,
};
export default function site(p = parcel) {
  return new Shop(p.a, p.b, p.y, p.h, p.name, p.brick, p.trim, p.step, p.floors);
}
