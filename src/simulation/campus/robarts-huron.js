// The Huron landings face east. The main stair of Sussex Court faces
// north and rises inside the masonry entrance, behind the sidewalk.
export const porchFlights = [
  // East edge of platform, door centreline, width of stair, risers,
  // tread, rise, wall, south and north limits of the platform.
  [307.75, 267.02, 1.6, 4, 0.266, 0.155, 305.55, 261.72, 268.28],
  [304.72, 329.83, 1.43, 6, 0.293, 0.161, 302.16, 328.941, 330.95],
  [307.17, 340.13, 1.51, 5, 0.292, 0.158, 305.57, 338.91, 344.78],
  [307.94, 349.65, 1.72, 3, 0.268, 0.153, 305.57, 348.65, 351.19],
  [307.96, 352.32, 1.57, 2, 0.283, 0.149, 305.57, 351.19, 353.54],
  [308.14, 360.92, 1.43, 1, 0.295, 0.155, 305.53, 356.82, 361.88],
];
export const sussexStair = { x: 289.65, y: 378.32, w: 3.03, count: 8, run: 0.32, rise: 0.159, end: 374.65 };
export function huronSteps(x, y) {
  if (x < 287 || x > 309 || y < 261 || y > 379) return null;
  const s = sussexStair;
  if (Math.abs(x - s.x) < s.w / 2 && y <= s.y && y > s.end - 0.06)
    return 0.17 + s.rise * Math.min(s.count, (s.y - y) / s.run + 0.5);
  if (x < 302) return null;
  for (const [edge, mid, width, n, run, rise, wall, a, b] of porchFlights) {
    if (y < a || y > b || x < wall - 0.12) continue;
    if (x <= edge) return 0.17 + n * rise;
    const u = n - (x - edge) / run;
    if (u >= 0 && Math.abs(y - mid) < width * 0.5) return 0.17 + rise * Math.min(n, u + 0.5);
  }
  return null;
}
