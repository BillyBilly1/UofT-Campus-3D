// Surveyed mouths (OSM nodes 2143277574, 2143277573, 2143277999,
// 89447072). The park stair follows the TTC second-exit plan. The depths,
// landings and underground routing are reconstructed, not surveyed.
export const street = 0.196,
  drop = 3.84,
  hall = street - drop,
  island = hall - drop;
export const run = 7.2,
  steps = 24;
export const mouths = [
  { x: 940, y: 294, dir: 1, r: 1.98, park: true },
  { x: 927.74, y: 465.42, dir: -1, r: 1.36 },
  { x: 951.3, y: 441, dir: 1, r: 1.19 },
  { x: 951.36, y: 430.42, dir: -1, r: 1.17, name: 'MUSEUM' },
  { x: 928.07, y: -373.84, dir: 1, r: 1.43, name: 'QUEENS PARK' },
  { x: 1108.61, y: 644.07, dir: 1, r: 1.6, name: 'BAY' },
];
export const shafts = mouths.map(({ x, y, dir, r }) => [
  x - r,
  Math.min(y, y + dir * run),
  x + r,
  Math.max(y, y + dir * run),
]);
export const piers = Array.from({ length: 18 }, (_, i) => 320 + 6.65 * i);
export const benches = [2, 5, 9, 12, 15].map((i) => (piers[i] + piers[i + 1]) / 2);
export const gates = [936.85, 938.42, 940, 941.58, 943.15];
export const inStation = (x, y) => x > 924 && x < 955 && y > 292 && y < 467;
export function mouthAt(x, y) {
  if (
    !inStation(x, y) &&
    !(x > 926 && x < 930 && y > -375 && y < -365) &&
    !(x > 1106 && x < 1111 && y > 643 && y < 652)
  )
    return null;
  for (const f of mouths) {
    const t = (y - f.y) * f.dir;
    if (t >= 0 && t <= run && Math.abs(x - f.x) < f.r) return f;
  }
  return null;
}
const slope = (t) => drop * Math.max(0, Math.min(1, t / run));
export function stationLevel(x, y, previous) {
  const f = mouthAt(x, y);
  if (f) return street - slope((y - f.y) * f.dir);
  if (!(previous < -0.48) || !inStation(x, y)) return null;
  if (y <= 306) return hall;
  if (y <= 313.2) return hall - slope(y - 306);
  if (y < 437.8) return island;
  return hall - slope(445 - y);
}
// Underground space shares XY with a road, trees and a traffic island.
// Keep the existing 2D wall field above it. Crossing the head of an
// open flight is the only way to change decks.
export function stationBarrier(x, y, previous) {
  const f = mouthAt(x, y);
  if (f) {
    const t = (y - f.y) * f.dir;
    return Math.abs(x - f.x) > f.r - 0.36 || (f.name && t > run - 0.42) || (!(previous < -0.48) && t > 1.5);
  }
  if (!(previous < -0.48)) return null;
  return inStation(x, y) ? !below(x, y) : null;
}
function below(x, y) {
  const d = Math.abs(x - 940);
  if (y < 301.19 || y > 458.23) return false;
  if (y <= 306) return d < 1.62 && !(Math.abs(y - 303.8) < 0.74 && Math.abs(d - 1.22) < 0.37);
  if (y < 313.2 || (y > 437.8 && y < 445)) return d < 1.62;
  if (y <= 437.8) {
    if (d > 3.68) return false;
    if (d < 0.84 && benches.some((t) => Math.abs(t - y) < 1.89)) return false;
    if (d < 0.88 && piers.some((t) => Math.abs(t - y) < 0.88)) return false;
    return true;
  }
  if (x < 926.74 || x > 952.17 || (x > 949.7 && y < 448.19)) return false;
  if (y < 448.19 && d > 4.3) return false;
  if (Math.abs(y - 449.8) < 0.83 && (d > 3.32 || gates.some((t) => Math.abs(x - t) < 0.38))) return false;
  if (x > 944 && x < 948 && y > 454.5) return false;
  return true;
}
