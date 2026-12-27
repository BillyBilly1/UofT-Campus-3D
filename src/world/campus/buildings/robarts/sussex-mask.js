// City of Toronto 3D Massing, 2025. Keep the corner store and 388 Huron
// together: their rear additions are one survey ring.
export const sussexIds = new Set([
  137754, 137759, 137762, 137766, 137773, 137780, 137803, 138471, 138473, 138480, 138481, 138482, 138483, 138484,
]);

// The new west wing occupies part of the former Green. Replant the three
// displaced trees, keeping the municipal specimen, size and random order.
const moved = [
  [1, 401.02, 439.61, 414.7, 438.1],
  [2, 400.07, 431.62, 408.6, 440.2],
  [2, 395.95, 444.24, 419.5, 441.4],
  [1, 408.72, 430.61, 409.6, 434.8],
  [1, 419.84, 431.08, 419.6, 434.8],
  [1, 415.08, 449.11, 416.1, 452.1],
  [1, 443.15, 447.88, 441.8, 451.0],
  [1, 433.46, 449.71, 432.8, 451.7],
  [4, 444.01, 427.55, 445.81, 427.55],
  [5, 444.01, 432.61, 445.81, 432.61],
  [1, 363.01, 395.05, 361.05, 394.5],
  [1, 406.26, 395.51, 403.25, 394.3],
  [7, 308.55, 395.68, 311.92, 394.67],
  [7, 308.56, 400.55, 311.92, 400.24],
  [4, 308.64, 451.18, 311.83, 448.65],
];
export function sussexPlant(p) {
  if (p.y < 395 || p.y > 453 || p.x < 308 || p.x > 445) return p;
  for (const [tag, x, y, u, v] of moved) {
    if (p.tag === tag && Math.abs(p.x - x) < 0.02 && Math.abs(p.y - y) < 0.02) return { ...p, x: u, y: v };
  }
  return p;
}
