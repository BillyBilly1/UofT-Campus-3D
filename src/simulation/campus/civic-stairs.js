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
  x: 1293.135,
  y: -91.29,
  dx: 0.999724,
  dy: 0.023515,
  width: 13.89,
  depth: 2.58,
  count: 6,
  tread: 0.414,
  rise: 0.138,
  base: 0.173,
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
export function civicLevel(x, y) {
  if (
    (y < -416 && y > -426 && x > 1085 && x < 1094) ||
    (y > 50 && y < 56 && x > 715 && x < 721) ||
    (x > 1292 && x < 1299 && y > -99 && y < -83)
  ) {
    const p = y < -416 ? collegeFlight : x > 1200 ? macdonaldFlight : stewartFlight;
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
