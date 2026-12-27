// OSM 27765485 crosses the ravine from the amphitheatre to Edward Johnson.
// Keep both end landings flush with the existing footways.
export const bridgeStart = 785.27,
  bridgeEnd = 815.18;
export const bridgeY = (x) => 402.08 - (x - 783.36) * (1.22 / 32.9);
export const bridgeTop = (x) => 0.181 + 0.61 * Math.max(0, Math.min(1, (x - bridgeStart) / 8, (bridgeEnd - x) / 8));

// Three east-facing limestone courses. At both ends shorter intermediate
// risers give access to the two paved walkways between the courses.
export const theatreY = 401.15;
export const seating = [10.9, 12.9, 14.58];
export const seatX = (r, dy) => 791.28 - Math.sqrt(r * r - dy * dy);
export const riser = 0.136;

export function walkLevel(x, y) {
  if (x >= bridgeStart && x <= bridgeEnd && Math.abs(y - bridgeY(x)) <= 1.56) return bridgeTop(x);
  const dy = Math.abs(y - theatreY);
  if (x < 775.9 || x > 782.7 || dy > 6.54) return null;
  const radius = Math.hypot(x - 791.28, dy);
  if (radius > seating[2] + 0.64) return null;
  let n = 0;
  for (const r of seating) {
    if (radius < r) break;
    n += dy > 5.1 ? 1 + Math.min(2, Math.floor((radius - r) / 0.31)) : 3;
  }
  return n ? 0.18 + n * riser : null;
}
