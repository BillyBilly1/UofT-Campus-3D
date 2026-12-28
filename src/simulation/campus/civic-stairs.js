// The Frost arc and the Whitney west wing face different directions.
// Distances run from the curtain wall towards the pavement in both cases.
export const frostFlight = {
  x: 1049.777286,
  y: -289.474464,
  dx: -0.7626,
  dy: 0.6469,
  width: 10.42,
  depth: 0.74,
  count: 6,
  tread: 0.36,
  rise: 0.143,
  base: 0.176,
};
export const whitneyFlight = {
  x: 1076.32,
  y: -52.535,
  dx: -1,
  dy: 0,
  width: 4.21,
  depth: 1.17,
  count: 11,
  tread: 0.303,
  rise: 0.158,
  base: 0.161,
};
export const stewartFlight = {
  x: 719.96,
  y: 52.915,
  dx: -0.99706,
  dy: 0.07663,
  width: 2.62,
  depth: 1.06,
  count: 8,
  tread: 0.333,
  rise: 0.155,
  base: 0.17,
};
export const macdonaldFlight = {
  // 900 Bay. Centre the entrance between the north and south arcades.
  // Each of the three short flights has its own rail spacing and landing.
  x: 1289.537,
  y: -86.406,
  dx: 0.999873,
  dy: 0.015956,
  width: 15.418,
  depth: 2.58,
  count: 9,
  tread: 0.414,
  rise: 0.136,
  base: 0.173,
  runs: [
    { start: 2.58, rails: [-6.3, -4.9, -3.5, -2.1, -0.7, 0.7, 2.1, 3.5, 4.9, 6.3] },
    { start: 8.561, rails: [-5.5, -3.3, -1.1, 1.1, 3.3, 5.5] },
    { start: 15.548, rails: [-5.24, -2.62, 0, 2.62, 5.24] },
  ],
  ramp: { left: 8.368, right: 10.192, start: 1.73, end: 24.383 },
};
export const collegeFlight = {
  x: 1089.314,
  y: -425.691,
  dx: 0,
  dy: 1,
  width: 7.423,
  depth: 3.417,
  count: 14,
  tread: 0.366,
  rise: 0.157,
  base: 0.196,
};
export const landing = (p) => p.base + p.rise * p.count;
export const flightLength = (p) => p.runs ? p.runs.at(-1).start + 3 * p.tread : p.depth + p.count * p.tread;
export function macdonaldLevel(x, y, collision = false) {
  if (x < 1289 || x > 1315 || y < -97 || y > -77) return null;
  const p = macdonaldFlight, r = p.ramp;
  const ox = x - p.x, oy = y - p.y;
  const d = ox*p.dx + oy*p.dy, u = ox*p.dy - oy*p.dx;
  if (d < -0.18 || d > r.end + 0.17) return null;
  const top = landing(p);
  if (u > p.width/2 && u < r.right + 0.229) {
    if (collision) {
      if (d < 0.16 || u > r.right - 0.133) return true;
      if (u < r.left + 0.147 && d > r.start - 0.114) return true;
      return false;
    }
    return top - (top - p.base)*Math.max(0, Math.min(1, (d-r.start)/(r.end-r.start)));
  }
  const a = Math.abs(u);
  if (a > p.width/2 + 0.982 || d > flightLength(p) + 0.603) return null;
  if (collision) {
    if (d < 0.158 || (a > p.width/2 - 0.157 && (u < 0 || d > r.start - 0.114))) return true;
    for (const {start, rails} of p.runs) {
      if (d < start - 0.72 || d > start + 3*p.tread + 0.469) continue;
      for (const x of rails) if (Math.abs(x-u) < 0.264) return true;
    }
    return false;
  }
  let steps = 0;
  for (const {start} of p.runs) steps += Math.max(0, Math.min(3, Math.ceil((d-start)/p.tread)));
  return top - steps*p.rise;
}
export function civicLevel(x, y) {
  if (x > 1289 && x < 1315) return macdonaldLevel(x,y);
  if (
    (y < -416 && y > -426 && x > 1085 && x < 1094) ||
    (y > 50 && y < 56 && x > 715 && x < 721)
  ) {
    const p = y < -416 ? collegeFlight : stewartFlight;
    const u = x - p.x,
      v = y - p.y,
      d = u * p.dx + v * p.dy;
    if (d < -0.24 || d >= p.depth + p.count * p.tread || Math.abs(u * p.dy - v * p.dx) > p.width * 0.5) return null;
    return landing(p) - p.rise * Math.max(0, Math.floor((d - p.depth) / p.tread));
  }
  if (y < -311 || y > -47 || x < 1037 || x > 1077) return null;
  const p = y < -200 ? frostFlight : whitneyFlight;
  const u = x - p.x,
    v = y - p.y,
    d = u * p.dx + v * p.dy;
  if (
    d < (p === frostFlight ? -2.79 : -0.36) ||
    d >= p.depth + p.count * p.tread ||
    Math.abs(u * p.dy - v * p.dx) > p.width * 0.5
  )
    return null;
  return landing(p) - p.rise * Math.max(0, Math.floor((d - p.depth) / p.tread));
}
