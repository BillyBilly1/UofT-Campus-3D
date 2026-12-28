import { V } from '../../engine/geometry/math.js';

// The forecourt rises from Hoskin. The compensating internal flight
// meets the existing level quad and its two covered passages.
export const centre = 715.94,
  front = 270.96,
  pivot = new V(centre, front + 0.27),
  halfLeaf = 1.173;
// Inner screen at the landing below the last vault. Allow the oak
// leaves to turn north without catching the stone garden arch.
export const quadPivot = new V(centre, 289.328),
  quadLeaf = 1.021;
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
// Forecourt section estimated by projecting the near edge of the lawn
// and the top and foot of the steps in the supplied Hoskin photograph.
// The raised lawn returns to the east-west walk. Its lower bank returns
// both to the fence and to grade beyond the ends of the retaining wall.
export const lawn = {
  near: stair + 1.19,
  high: stair + 3.082,
  far: 260.94,
  inner: 3.024,
  outer: 30.462,
  run: 1.749,
  toe: 0.108,
  lip: 1.139,
  crest: 1.204,
  approach: 251.102,
  bed: stair - 0.685,
  wall: stair + 0.385,
  soil: 0.564,
  fence: 2.611,
};
export function bankLevel(u, y) {
  const { near, high, far, outer, run, toe, lip, crest } = lawn;
  const crown =
    y <= high
      ? lip + ((crest - lip) * (y - near)) / (high - near)
      : crest + ((toe - crest) * (y - high)) / (far - high);
  return Math.min(crown, toe + (Math.max(0, outer + run - u) * (crest - toe)) / run);
}
export function borderLevel(u, y) {
  const { approach, bed, inner, outer, run, toe, soil, fence } = lawn;
  const rise = Math.min(
    1,
    (y - approach) / (bed - approach),
    (u - fence) / (inner - fence),
    (outer + run - u) / run,
  );
  return toe + (soil - toe) * Math.max(0, rise);
}

// Strachan Hall, looking west from the quad. Both flights climb to the
// same terrace. At the north end the canted glass projects into the walk.
export const dining = {
  south: 305.91,
  north: 331.82,
  edge: 694.04,
  door: 691.827,
  count: 5,
  run: 0.334,
  rise: 0.142,
  foot: 0.158,
  half: 1.602,
  bay: [
    [690.46, 329.85],
    [692.38, 330.9],
    [692.39, 332.81],
    [689.85, 334.2],
  ],
};
export const diningTop = dining.foot + dining.count * dining.rise;
export const diningToe = dining.edge + dining.run * dining.count;
export function diningSurface(x, y) {
  const d = dining;
  if (x < 689.41 || x > diningToe + 0.23 || y < d.south - d.half - 0.49 || y > d.north + d.half + 0.49) return null;
  const offset = Math.min(Math.abs(y - d.south), Math.abs(y - d.north));
  if (x >= d.edge - 0.38) {
    if (offset < d.half - 0.15) {
      const steps = Math.max(0, Math.min(d.count, 1 + Math.floor((diningToe - x) / d.run)));
      return d.foot + steps * d.rise;
    }
    if (x > d.edge + 0.18 && (offset > d.half + 0.47 || x > diningToe + 0.17)) return null;
    return -1;
  }
  if (y < d.south - d.half + 0.18 || y > d.north + d.half - 0.18) return -1;
  if (y < d.south + 2.09) {
    if (x <= d.door + 0.18 && (x <= d.door - 0.12 || Math.abs(y - d.south) > 0.86)) return -1;
  } else if (x < 690.84) return -1;
  for (let i = 1; i < d.bay.length; i++) {
    const [a, b] = d.bay[i - 1],
      [u, t] = d.bay[i];
    if (y >= b && y <= t && x <= a + ((u - a) * (y - b)) / (t - b) + 0.28) return -1;
  }
  return diningTop;
}

export function nearTrinity(x, y) {
  return (
    (x > 689 && x < 696 && y > 303 && y < 334) || (x > 711 && x < 720) || (y > 251 && y < 261 && x > 683 && x < 749)
  );
}

export function trinityLevel(x, y) {
  if (x < 696 && y > 303) {
    const deck = diningSurface(x, y);
    return deck !== null && deck >= 0 ? deck : null;
  }
  if (y >= northStair.foot && y <= northStair.door && Math.abs(x - northStair.x) < northStair.half) {
    let n = 0;
    for (const start of northTreads) if (y >= start) n++;
    return base + n * northStair.rise;
  }
  if (y < 244 || y > 291.68) return null;
  const u = Math.abs(x - centre);
  if (u >= lawn.fence && u <= lawn.outer + lawn.run && y >= lawn.approach && y <= lawn.wall)
    return borderLevel(u, y);
  if (u >= lawn.inner && u <= lawn.outer + lawn.run && y >= lawn.near && y <= lawn.far) return bankLevel(u, y);
  if (y < stair) return u <= 2.51 ? base : null;
  if (y < stair + count * tread) return u <= 2.51 ? base + rise * (1 + Math.floor((y - stair) / tread)) : null;
  if (y >= front - 1.73 && y < front && x >= centre - 4.232 && x <= centre) return landing;
  if (y < front) return u <= 3.03 ? landing : null;
  if (u > 1.97) return null;
  if (y < descent) return landing;
  if (y >= end) return base;
  return landing - rise * (1 + Math.floor((y - descent) / tread));
}
