import { block } from '../../../engine/geometry/context.js';
import { northCourt } from './macpherson-rings.js';
import { bridgmanEnd } from './brunswick-corner.js';
import { lofts } from './lofts.js';
import { casaLoma } from './caseloma-college.js';
import { southHill } from './south-hill.js';
// Keep entry paths and the mews clear while making the projecting
// piers, the silver drum and the seat backs solid. Measure on the same
// edge as the facade so the plan follows the local street skew.
function pier(id, i, x, b, y, t) {
  const r = northCourt[id][1];
  const [a, c] = r[i],
    [u, v] = r[i + 1];
  const w = Math.hypot(u - a, v - c),
    dx = (u - a) / w,
    dy = (v - c) / w;
  const px = a + x * dx + y * dy,
    py = c + x * dy - y * dx;
  block(
    px - b * Math.abs(dx) - t * Math.abs(dy),
    py - b * Math.abs(dy) - t * Math.abs(dx),
    px + b * Math.abs(dx) + t * Math.abs(dy),
    py + b * Math.abs(dy) + t * Math.abs(dx),
  );
}
function obstacles() {
  // 380, central drum and the two slender round columns.
  const w = Math.hypot(280.34 - 265.29, 1702.03 - 1701.97);
  for (const x of [1.947, w - 1.947]) pier(358468, 25, x, 0.209, 0.487, 0.209);
  pier(358468, 25, w * 0.5, 1.066, 0.487, 0.524);
  pier(358468, 25, w * 0.5, 0.823, 1.164, 0.217);
  pier(358468, 25, w * 0.5, 0.478, 1.465, 0.145);
  // 377, opposite the new private drive.
  const center = Math.hypot(286.13 - 238.77, 1780.74 - 1780.92) * 0.513;
  for (const x of [center - 2.736, center + 2.736]) pier(1014537160, 28, x, 0.5, 1.334, 0.776);
  for (const x of [1.426, 9.533, 15.129, 32.174, 37.111, 44.113])
    pier(1014537160, 28, x, 0.326, 0.674, 0.576);
  pier(1014537160, 26, 10.56, 0.207, 0.73, 0.736);
  for (const x of [1.126, 15.931]) pier(358516, 60, x, 0.166, 1.969, 0.166);
  pier(358516, 48, 12.771, 0.141, 1.224, 1.247);
  block(-79.579, 1766.55, -78.427, 1786.047);
  for (const y of [1768.637, 1772.971, 1777.318, 1781.658]) block(-78.39, y - 0.095, -77.838, y + 2.84);
}
export function macphersonCourt() {
  obstacles();
  lofts();
  casaLoma();
  bridgmanEnd();
  southHill();
}
