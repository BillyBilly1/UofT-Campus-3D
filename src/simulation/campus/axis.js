// Local metre rings also drive the map. Keep the 6 samples/m campus raster
// compact by indexing the two new strips separately.
import { rings as avenue, stops as a } from '../../world/campus/buildings/axis-north/plan.js';
import { rings as medical, stops as b, medicalLevel } from '../../world/campus/buildings/axis-medical/plan.js';
import { rings as civic, stops as c, civicLevel } from '../../world/campus/buildings/axis-civic/plan.js';
import {
  queenCar,
  cutAt,
  roadSegments,
  nearJunction,
  drums,
  seats,
  vents,
  beds,
  parked,
  branchStreet,
  axisZone,
  axisHeight,
  westSurface,
  westLink,
  profile,
  subway,
  junctions,
  crossY,
  stopsTTC,
} from './axis-profile.js';
import { trees } from './axis-trees.js';
export const northEnd = ['达文波特路北口', 'Avenue Road at Davenport', 945.1, 1343.75, -1.74, 0.04];
export const southEnd = ['皇后西街与大学大道', 'University Avenue at Queen West', 995.78, -1456.44, 2.37, 0.17];
export const axisStops = [northEnd, ...a, ...b, ...c, southEnd];
export const axisRings = [...avenue, ...medical, ...civic];
const key = (x, y) => Math.floor(x / 8) + Math.floor(y / 8) * 4096;
const bins = new Map();
function obstacle(ring) {
  if (ring.length < 3) return;
  const xs = ring.map((t) => t[0]),
    ys = ring.map((t) => t[1]);
  const l = Math.min(...xs) - 0.28,
    r = Math.max(...xs) + 0.28,
    b = Math.min(...ys) - 0.28,
    t = Math.max(...ys) + 0.28;
  for (let j = Math.floor(b / 8); j <= Math.floor(t / 8); j++)
    for (let i = Math.floor(l / 8); i <= Math.floor(r / 8); i++) {
      const k = i + 4096 * j;
      if (!bins.has(k)) bins.set(k, []);
      bins.get(k).push({ l, r, b, t, ring });
    }
}
function box(x, y, r, h) {
  obstacle([
    [x - r, y - h],
    [x + r, y - h],
    [x + r, y + h],
    [x - r, y + h],
  ]);
}
axisRings.forEach(obstacle);
const { x: nose, y: track, slope } = queenCar;
obstacle(
  [
    [0, -1.27],
    [-30.186, -1.27],
    [-30.186, 1.27],
    [0, 1.27],
  ].map(([x, d]) => [nose + x, track + slope * x + d]),
);
for (const [x, y, big] of drums) box(x, y, big ? 0.46 : 0.29, big ? 0.46 : 0.29);
for (const [, x, y, w, h, , , k] of beds)
  obstacle([
    [x - w - h * k, y - h],
    [x + w - h * k, y - h],
    [x + w + h * k, y + h],
    [x - w + h * k, y + h],
  ]);
for (const [, x, y] of seats) box(x, y, 0.368, 1.18);
for (const [y, r] of vents) box(profile(y)[0], y, r, r);
for (const s of [-1, 1])
  for (let k = 0; k < 3; k++) {
    const y = -871.93 + k * 12.14;
    box(profile(y)[0] + s * 3.67, y, 1.36, 1.36);
  }
for (const [x, y] of parked) box(x, y, 2.39, 1.07);
for (const [x, y, s] of subway)
  if (!s) continue;
  else if (s === 2) box(x - 2.75, y, 2.81, 1.27);
  else box(x, y + s * 2.75, 1.27, 2.81);
for (const j of junctions)
  if (j[7] && !j[8]) {
    const [c, w] = profile(j[0]);
    for (const s of [-1, 1]) {
      const d = s * (w + 1.36),
        x = c + d,
        y = crossY(j, d);
      box(x, y + s * (j[4] + 1.65), 0.113, 0.113);
      if (j[1]) box(x, y - s * (j[4] + 1.78), 0.113, 0.113);
    }
  }
for (const [a, b, i] of roadSegments()) {
  const y = (a + b) * 0.5;
  if (nearJunction(y)) continue;
  const [c, w] = profile(y);
  for (const s of [-1, 1]) {
    if (s > 0 && cutAt(y)) continue;
    if (i % 19 === (s < 0 ? 2 : 11)) box(c + s * (w + 0.63), y, 0.147, 0.147);
    if (i % 12 !== (s < 0 ? 2 : 7)) continue;
    if (i % 5 === 1) box(c + s * (w + 0.97), y, 0.15, 0.23);
    if (i % 5 === 2) for (const d of [-1.1, 0, 1.17]) box(c + s * (w + 1.02), y + d, 0.05, 0.26);
    if (i % 5 === 3) box(c + s * (w + 0.89), y, 0.294, 0.474);
  }
}
stopsTTC.forEach(([x, y, s], i) => {
  box(x, y, 0.06, 0.06);
  if (![0, 3, 5, 8, 10, 12].includes(i)) return;
  box(x + s * 1.69, y - 3.37 * s, 0.05, 1.86);
  for (const d of [1.52, 5.22]) box(x + s * 1.09, y - d * s, 0.61, 0.049);
  box(x + s * 1.25, y - 3.42 * s, 0.255, 1.47);
});
for (const [x, y, , d] of trees) box(x, y, Math.max(0.065, d / 220), Math.max(0.065, d / 220));
export function inside(x, y, ring, margin = 0.239) {
  let hit = false;
  for (let j = ring.length - 1, i = 0; i < ring.length; j = i++) {
    const [a, b] = ring[j],
      [u, w] = ring[i],
      dx = u - a,
      dy = w - b;
    if (b > y !== w > y && x < a + ((y - b) * dx) / dy) hit = !hit;
    if (!margin) continue;
    const f = Math.min(1, Math.max(0, ((x - a) * dx + (y - b) * dy) / (dx * dx + dy * dy || 1)));
    if ((x - a - f * dx) ** 2 + (y - b - f * dy) ** 2 < margin ** 2) return true;
  }
  return hit;
}
export const arcade = (x, y) => x > 922.9 && x < 927.8 && y > 673.32 && y < 705;
export const inExtension = (x, y) => axisZone(x, y) || arcade(x, y);
export function axisBlocked(x, y, district = false) {
  if (!district && !inExtension(x, y)) return true;
  const [c, w, m] = profile(y),
    d = Math.abs(x - c);
  if (!district && (y > 1397 || y < -1525)) return true;
  if (!district && d > (y > 0 ? 44 : 57)) {
    let link = y < 0 ? branchStreet(x,y,3.21) : westSurface(x,y)!=null || westLink(x,y);
    for (const j of junctions)
      if (d < j[x < c ? 2 : 3] - 0.8 && Math.abs(crossY(j, x - c) - y) < j[4] + 4.3) {
        link = true;
        break;
      }
    if (
      !link &&
      !(
        (y > 802 && y < 840 && x > 867 && x < 961) ||
        (y < -1187 && x > 900 && x < 1146 && y > -1443) ||
        (y < -986 && y > -1187 && x > 900 && x < 1098) ||
        (x > 890 && x < 1025 && y < -460 && y > -986)
      )
    )
      return true;
  }
  if (y < 0 && d < m + 0.19) {
    if (y > -1435.2 && y < -1281.9) return true; // Ontario Line compound
    if ((Math.abs(y + 1008.8) < 3.5 || Math.abs(y + 829.5) < 2.3 || Math.abs(y + 1491) < 3.6) && d < 2.64) return true;
  }
  for (const q of bins.get(key(x, y)) || [])
    if (x > q.l && x < q.r && y > q.b && y < q.t && inside(x, y, q.ring)) return true;
  return false;
}
export function axisSurface(x, y) {
  if (y < -980) {
    const z = civicLevel(x, y);
    if (z != null) return z;
  }
  if (y < 0) {
    const z = medicalLevel(x, y);
    if (z != null) return z;
  }
  return axisHeight(x, y);
}
