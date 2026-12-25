// Two small maintenance stairs against the elevated planting bed in
// Wilson Hall court. Endpoints follow the measured retaining line.
// Tread dimensions are inferred from the kerb and 0.79 m capstone.
export const flights = [
  [198.29, 32.42, 201.83, 32.6],
  [234.37, 46.03, 237.25, 46.74],
].map(([x, y, r, t]) => {
  const length = Math.hypot(r - x, t - y);
  return { x: (x + r) * 0.5, y: (y + t) * 0.5, u: (r - x) / length, v: (t - y) / length };
});
export const tread = 0.31;
export const sill = 0.81;
export const foot = 0.15;
export const width = 1.56;
export function wilsonStep(x, y) {
  for (const a of flights) {
    const dx = x - a.x,
      dy = y - a.y;
    if (Math.abs(dx * a.u + dy * a.v) > width / 2) continue;
    const d = -dx * a.v + dy * a.u;
    if (d >= -0.08 && d <= 4 * tread) return foot + (sill - foot) * Math.min(1, (4.5 - d / tread) / 4);
  }
  return null;
}
