import { V } from '../../engine/geometry/math.js';

// The forecourt rises from Hoskin. The compensating internal flight
// meets the existing level quad and its two covered passages.
export const centre = 715.94,
  front = 270.96,
  pivot = new V(centre, front + 0.27),
  halfLeaf = 1.173;
export const stair = 255.38,
  descent = 282.42,
  tread = 0.378,
  rise = 0.135,
  count = 8;
export const base = 0.176,
  landing = base + count * rise,
  end = descent + count * tread;
// Two short flights in front of the closed north stair hall.
export const northStair = { x: 715.831, door: 342.921, foot: 338.683, tread: 0.338, rise: 0.138, half: 2.012 };
export const northTreads = Array.from(
  { length: 7 },
  (_, i) => northStair.foot + i * northStair.tread + (i >= 4 ? 0.914 : 0),
);
export function trinityLevel(x, y) {
  if (y >= northStair.foot && y <= northStair.door && Math.abs(x - northStair.x) < northStair.half) {
    let n = 0;
    for (const start of northTreads) if (y >= start) n++;
    return base + n * northStair.rise;
  }
  if (y < 244 || y > 291.68) return null;
  const u = Math.abs(x - centre);
  if (y < stair) return u <= 2.51 ? base : null;
  if (y < stair + count * tread) return u <= 2.51 ? base + rise * (1 + Math.floor((y - stair) / tread)) : null;
  if (y >= front - 1.73 && y < front && x >= centre - 4.232 && x <= centre) return landing;
  if (y < front) return u <= 3.03 ? landing : null;
  if (u > 1.97) return null;
  if (y < descent) return landing;
  if (y >= end) return base;
  return landing - rise * (1 + Math.floor((y - descent) / tread));
}
