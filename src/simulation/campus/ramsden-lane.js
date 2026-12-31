// Survey seams of the laneway west of Yonge. The far pairs are the terminal
// edges of the existing return-survey polygons, including their shallow skew.
import { intersections, armY, roadHeight } from './yonge-profile.js';

export const laneEntries = [
  ['Ramsden Park Lane', 1, 1504.97, 1422.04, 1508.42, 1422.05],
  ['Gibson Ave', -1, 1504.98, 1448.4, 1508.86, 1448.37],
  ['Gibson Ave', 1, 1504.82, 1460.31, 1508.7, 1460.28],
  ['Roxborough St W', -1, 1504.66, 1544.25, 1508.54, 1544.22],
].map(([name, side, l, b, r, t]) => {
  const j = intersections.find(row => row.arms.some(a => a.name === name));
  const arm = j.arms.find(a => a.name === name);
  const kerb = x => armY(j, arm, x - j.x) + side * arm.r;
  const end = x => b + (x - l) * (t - b) / (r - l);
  return { name, side, l, r, kerb, end };
});

// The walkable core is the intersection of the changing surveyed widths.
// The simulation still tests all of the building and fixture polygons.
export const inRamsdenLane = (x, y) => x >= 1505.97 && x <= 1508.10 && y > 1417 && y < 1548;

export function laneHeight(x, y) {
  if (x < 1504.6 || x > 1508.9 || y < 1419 || y > 1548) return null;
  for (const {l, r, kerb, end} of laneEntries) {
    if (x < l || x > r) continue;
    const start = kerb(x), f = (y - start) / (end(x) - start);
    if (f >= 0 && f <= 1) return roadHeight(y) + .136 * f;
  }
  if (inRamsdenLane(x, y)) {
    for (const i of [0, 2])
      if (y >= laneEntries[i].end(x) && y <= laneEntries[i + 1].end(x)) return roadHeight(y) + .136;
  }
  return null;
}
