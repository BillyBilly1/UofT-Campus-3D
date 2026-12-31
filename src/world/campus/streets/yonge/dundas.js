// Last Yonge survey bay and first two Victoria bays use the same handoff
// line. The station belongs to both, but the crossing surface belongs to
// Dundas, including the four continuous TTC rail heads.
import { vic } from '../../buildings/yonge-returns/garden.js';
import { intersections, armY, roadHeight } from '../../../../simulation/campus/yonge-profile.js';
const junction = intersections.find(j => j.y === -988.73);
const arm = junction.arms.find(a => a.s > 0);
export const eastDundas = [
  [junction.x + 90, armY(junction, arm, 90)],
  [1680.8, -1022.98],
  [1722.14, -1050.13],
  [1735.19, -1055.27],
];
export const dundasHalf = arm.r;
export const atVictoria = a => a === arm;
export const dundasZ = .199;
export const victoriaX = eastDundas[1][0];
export function eastGrade(x) {
  // The ramp must finish at the last 2 m bay preceding the west kerb.
  const floor = junction.x + 2 * Math.floor((victoriaLine[1][0] - victoriaHalf - 1 - junction.x) / 2);
  return Math.min(1, Math.max(0, (x - eastDundas[0][0]) / (floor - eastDundas[0][0])));
}
export function eastY(x) {
  const [a, b] = eastDundas;
  return a[1] + (b[1] - a[1]) * Math.min(1, Math.max(0, (x - a[0]) / (b[0] - a[0])));
}

export const victoriaLine = [
  vic[4],
  [1681.19, -1022.74],
  [1682.73, -1105.6],
  [1684.13, -1250.66],
  [1686.62, -1443.06],
];
export const victoriaHalf = 4.28;
export const victoriaZ = dundasZ;
// Join the existing slanted apron of Devonian Square exactly. Its two
// edges meet on the centreline. Taper the last 119 mm over six metres.
const [ax, ay] = vic[4], [bx, by] = victoriaLine[1];
const apronZ = .318, run = 6;
const edge = s => {
  const [x,y] = vic[s < 0 ? 3 : 5];
  return [ax + s * victoriaHalf, ay + s * victoriaHalf * (y - ay) / (x - ax), apronZ];
};
const ramp = s => [ax + (bx - ax) * run / (ay - by) + s * victoriaHalf, ay - run, victoriaZ];
export const victoriaRows = [
  [edge(-1), [ax, ay, apronZ], edge(1)],
  [ramp(-1), ramp(0), ramp(1)],
  ...victoriaLine.slice(1).map(([x,y]) => [[x - victoriaHalf, y, victoriaZ], [x, y, victoriaZ], [x + victoriaHalf, y, victoriaZ]]),
];
export function victoriaApron(x, y) {
  if (y > ay + 3 || y < ay - run || Math.abs(x - ax) > victoriaHalf + .2) return;
  const [u, v] = x < ax ? vic[3] : vic[5];
  const t = ay + (x - ax) * (v - ay) / (u - ax);
  return victoriaZ + (apronZ - victoriaZ) * Math.min(1, (y - ay + run) / (t - ay + run));
}
// Shared by the walking-height query and the geometry, including
// the part of the track outside the old analytical branch endpoint.
export function eastDeck(x, y) {
  const ramp = victoriaApron(x, y);
  if (ramp != null) return ramp;
  if (x < eastDundas[0][0] || y > victoriaLine[0][1] || y < victoriaLine.at(-1)[1]) return;
  for (let i = 1; i < eastDundas.length; ++i) {
    const [u, v] = eastDundas[i - 1], [s, t] = eastDundas[i];
    if (x < u || x > s) continue;
    if (Math.abs(y - (v + (t-v) * (x-u) / (s-u))) < dundasHalf) {
      const z = roadHeight(y);
      return z + eastGrade(x) * (dundasZ - z);
    }
  }
  for (let i = 1; i < victoriaLine.length; ++i) {
    const [u, v] = victoriaLine[i - 1], [s, t] = victoriaLine[i];
    if (y <= v && y >= t && Math.abs(x - (u + (s-u) * (y-v) / (t-v))) < victoriaHalf)
      return victoriaZ;
  }
}
// The intersecting Victoria carriageway takes the ramp before its western
// kerb. At Dundas both rail heads and the carriageway rise together.
export function waltonGrade() {
  const j=intersections.find(o=>o.y===-715.6);
  const a=j.arms[0], h=roadHeight(j.y);
  return crossingGrade(j,a,a.length+2,h) ?? h+.136;
}
export function crossingGrade(j, arm, d, z) {
  if (arm.s < 0 && j.y < -451) {
    return z + .043 * Math.max(0, Math.min(1, (d - arm.length + 8) / 8));
  }
  if (atVictoria(arm)) return z + eastGrade(j.x + d) * (dundasZ - z);
  if (arm.s < 0 || (j.y !== -1251.46 && j.y !== -1443.39)) return;
  const edge = j.y === -1251.46 ? victoriaLine[3][0] : victoriaLine[4][0];
  const end = 2 * Math.floor((edge - victoriaHalf - j.x) / 2);
  return z + (victoriaZ - z) * Math.min(1, Math.max(0, (d - end + 8) / 8));
}
