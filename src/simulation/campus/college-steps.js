import { clamp } from '../../engine/geometry/math.js';

// Match the built stair solids in engineering.js, whose fronts have a small
// surveyed rotation relative to the College road datum.
export const wallberg = [
  [523.695, -380.04, 9.175, 16.85, false],
  [590.22, -379.76, 9.11, 15.16, true],
];
export const mining = { x: 706.405, y: -379.27, slope: 0.08 / 17.21 };
// The paired east-facing curved loggias correspond to the radial courses in trail-hall.js.
// Accounting for the 26 chords removes the small mismatch along each arc.
function hall(x, y) {
  const u = Math.abs(x - 590.22),
    v = Math.abs(y + 189.55);
  const angle = Math.atan2(u, v) - 0.216;
  const step = (Math.PI / 2 - 0.432) / 26;
  if (angle < 0 || angle > 26 * step) return null;
  const r = (Math.hypot(u, v) * Math.cos((angle % step) - step / 2)) / Math.cos(step / 2);
  if (r > 26.84 || r < 19.826) return null;
  const tier = Math.min(4, Math.floor((26.84 - r) / 0.327));
  return 0.294 + tier * 0.128;
}
export function collegeSteps(x, y) {
  if (x >= 590.22 && x < 618 && y > -217 && y < -162) return hall(x, y);
  if (y < -389 || y > -378 || x < 514 || x > 711) return null;
  if (Math.abs(x - mining.x) < 3.12) {
    const run = y - mining.y - (x - mining.x) * mining.slope;
    if (run >= -6.02 && run < 0.01) return 0.125 + 0.173 * clamp((run + 5.89) / 0.307 + 0.5, 0, 17);
  }
  for (const [a, b, w] of wallberg) {
    const u = x - a,
      v = y - b - u * 0.00109;
    if (Math.abs(u) > w || v > 0.72 || v < -8.09) continue;
    if (v >= -2.023 || Math.abs(u) < 7.412) return 0.159 + 0.167 * clamp((v + 5.241) / 0.328 + 0.5, 0, 10);
  }
  return null;
}
