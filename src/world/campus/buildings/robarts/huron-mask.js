// Huron, west side. The street and back lane sit in both civic exports.
// The old limits of 368 are now the enclosed yard for the adjoining nursery.
export const huronIds = new Set([
  137757, 137765, 137800, 137793, 140097, 140098, 140099, 137808, 137798, 137797, 138474, 138477, 138478, 138479,
]);

// Seven civic lids in the separate triangulated survey have no lot ID.
// Match by centimetre height and bounds. All other roofs come from mass().
const heights = new Set([472, 837, 870, 809, 988, 789, 499]);
export function huronRoof(a, b, c, z) {
  return (
    heights.has(Math.round(z * 100)) &&
    [a, b, c].every((p) => p.x > 284.62 && p.x < 308.48 && p.y > 268.59 && p.y < 361.99)
  );
}

// Keep the original plant type, size and sequence. The old hedge segments
// ran through the porches, a gate and a shop door. Move them to the beds.
const beds = new Map([
  [26941, [307.69, 277.44]],
  [34608, [282.84, 338.32]],
  [34170, [307.65, 235.83]],
  [33667, [306.1, 334.38]],
  [31390, [308.17, 323.18]],
]);
export function huronPlant(p) {
  if (p.x > 308 && p.x < 309 && p.tag >= 4 && p.tag <= 7) {
    const bed = beds.get(Math.round(p.y * 100));
    if (bed) return { ...p, x: bed[0], y: bed[1] };
  }
  if (p.tag === 2 && Math.abs(p.x - 279.53) < 0.02 && Math.abs(p.y - 306.62) < 0.02)
    return { ...p, x: 281.28, y: 305.24 };
  return p;
}
