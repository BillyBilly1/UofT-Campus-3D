// Ranges are disjoint from the next surveys at Anatomy Lane and Hart House.
// Use both height and envelope because the roof packet has no OID.
const levels = new Set([1726, 2137, 428, 1465, 1328, 998, 1644]);
export function libraryRoof(a, b, c, z) {
  if (!levels.has(Math.round(100 * z))) return false;
  return [a, b, c].every((p) => p.x >= 736.86 && p.x <= 829.35 && p.y >= -148.43 && p.y <= -30.67);
}
export const libraryLot = (id) => id >= 138711 && id <= 138718;
