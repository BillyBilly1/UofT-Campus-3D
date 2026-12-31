import { trees, fittings } from './yonge-sites.js';
import { intersections, profile, armY, branch, pairedJunction } from './yonge-profile.js';

export const sites = [],
  masts = [];
const occupied = [];
const keep = (x, y, r) => {
  if (occupied.some(([a, b, d]) => (x - a) ** 2 + (y - b) ** 2 < (d + r) ** 2)) return false;
  occupied.push([x, y, r]);
  return true;
};
for (const j of intersections) {
  const { x, y, w, lights } = j;
  for (const s of [-1, 1]) {
    const arm = j.arms.find((a) => a.s === s),
      opposite = j.arms.find((a) => a.s !== s);
    const d = s * (w + 1.13),
      a = x + d;
    // Each half of a staggered junction owns the two heads on its
    // side. A mirrored second set would stand in the opposing lane.
    if (!arm && pairedJunction(j))continue;
    const b = arm ? armY(j, arm, d) : y;
    const r = arm?.r ?? opposite?.r ?? 1.7;
    const label = arm?.name || opposite?.name || 'Yonge St';
    for (const t of [-1, 1]) {
      if (!lights && (!arm?.name || t !== s)) continue;
      const v = b + t * (r + 1.73);
      if (!keep(a, v, 0.48)) continue;
      masts.push([a, v, s, t, t === s ? label : 'Yonge St', lights]);
    }
  }
}
function site(raw, y, type, r, meta) {
  if (y > 2137 || y < -1508 || Math.abs(y - 626.75) < 22 || Math.abs(y - 1885) < 25) return;
  const [c, w] = profile(y),
    s = Math.sign(raw - c);
  if (s > 0 && y < -995 && y > -1055) return;
  const x = c + s * (w + (type === 'tree' ? 1.04 : type === 'shelter' ? 0.49 : 0.79));
  if (branch(x, y, r + 1.07) || !keep(x, y, r)) return;
  sites.push([x, y, s, type, meta]);
}
for (const [x, y, code, dbh, id] of trees) site(x, y, 'tree', 0.86, [code, dbh, id]);
// March 30, clip 53 at 280s: glazed east-side shelter and a stop pole.
for (const [x, y, k] of fittings) if (k === 'ttc' || k === 'shelter') site(x, y, y === 1389.1 ? 'shelter' : k, 0.47);
for (const [x, y, k] of fittings) if (k !== 'ttc' && k !== 'shelter') site(x, y, k, k === 'bench' ? 1 : 0.44);
// Additional spacing is estimated between surveyed street fixtures.
for (const s of [-1, 1]) {
  let n = 0;
  for (let y = -1502 + s * 6.9; y < 2140; y += y < -401 ? 25.3 : y < 625 ? 29.25 : 32.3) {
    const [c, w] = profile(y);
    if (
      !intersections.some((j) => Math.abs(j.y - y) < 11) &&
      !sites.some(([x, b, t, k]) => k === 'light' && t === s && Math.abs(y - b) < 13)
    )
      site(c + 9 * s, y, 'light', 0.53, ++n % 6 === 0);
  }
}

// Inferred curb occupancy (not an inventory of private cars). No obstruction
// of bicycle lanes or through traffic. Use the approach tangent at each bay.
const bays = [
  ['Shaftesbury Ave', 27, -1, 0x35262a],
  ['Shaftesbury Ave', 35, -1, 0xd9d8ce],
  ['Walker Ave', -25, 1, 0x474b54],
  ['Alcorn Ave', -35, 1, 0x394652],
  ['Birch Ave', -27, -1, 0x5d2a2a],
  ['Price St', 41, 1, 0xe1e2db],
  ['Marlborough Ave', -23, -1, 0xb9b9b6],
  ['Marlborough Ave', -30, -1, 0x394652],
  ['Roxborough St W', -39, 1, 0x682529],
  ['Gibson Ave', 27, -1, 0x355260],
  ['Crescent Rd', 23, 1, 0x35262a],
  ['Crescent Rd', 31, 1, 0xb9b9b6],
  ['Aylmer Ave', 43, -1, 0xe1e2db],
  ['Collier St', 22, 1, 0x394652],
  ['Scollard St', -44, -1, 0x682529],
  ['Cumberland St', -64, 1, 0xd9d8ce],
  ['Hayden St', 29, 1, 0x35262a],
  ['Hayden St', 38, 1, 0xb9b9b6],
  ['Isabella St', 26, 1, 0x682529],
  ['Gloucester St', 38, 1, 0xd9d8ce],
  ['St Joseph St', -32, -1, 0x394652],
  ['St Joseph St', -39, -1, 0xb9b9b6],
  ['Dundonald St', 30, 1, 0x474b54],
  ['Maitland St', 22, -1, 0x355260],
  ['Grosvenor St', -33, 1, 0xe1e2db],
  ['Alexander St', 29, 1, 0x682529],
  ['Wood St', 30, -1, 0xd9d8ce],
  ['Grenville St', -36, 1, 0x474b54],
  ['Edward St', -49, 1, 0x35262a],
  ['Shuter St', 27, -1, 0x394652],
];
export const parked = bays.map(([name, d, side, paint]) => {
  const j = intersections.find((q) => q.arms.some((a) => a.name === name));
  const arm = j.arms.find((a) => a.name === name);
  return [j.x + d, armY(j, arm, d) + side * (arm.r - 1.28), side, paint, arm.k];
});
// The stopped 506 and 505 sit on the straight western approaches.
export const trams = intersections
  .filter((j) => [-402.48, -988.73].includes(j.y))
  .map((j) => {
    const arm = j.arms.find((a) => a.s === -1);
    return [j.x - 16, armY(j, arm, -16) - 1.612, arm.k, j.y === -402.48 ? 506 : 505];
  });

// TTC College Station Stage 4, spring 2026. Leave clear crossing ends.
// Ground-level strip is integrated into the street plan and the pedestrian graph.
export const protection = Array.from({ length: 58 }, (_, i) => {
  const y = -559.1 + 2.47 * i;
  return [profile(y)[0] + 3.23, y];
});
