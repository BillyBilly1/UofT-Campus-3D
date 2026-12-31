import {edgeHouses} from './beverley-ends-plan.js';
import { darcyWalls } from '../../../simulation/darcy-terrace.js';
import { beverleyParcels } from './beverley-parcels.js';
import { leaves } from './market-leaf.js';

// Some roofs appear twice in the survey. 177 has an inset annex on
// 141273; the 141291/2 rear wings are inside 141293. The higher annex
// on 64 Baldwin is represented on the main plate, never a second shell.
export const beverleyClaims = [...Object.keys(beverleyParcels).map(Number), 141234, 141235, 141272, 141291, 141292];

// Stations increase along the CCW ring. Door centres, masonry opening,
// recess to glass, number of exposed steps and depth of top landing.
// The measurements are estimates constrained by the existing openings
// and lot breaks. Shared by geometry, solid door stops and walk heights.
const schedule = [
  [141294, 15, '69', 1.268, 1.118, 0.542, 4, 1.022],
  [141294, 15, '71', 8.216, 1.239, 0.377, 4, 0.898],
  [141294, 15, '73', 15.891, 1.117, 0.429, 5, 1.146],
  [141297, 17, '67', 6.894, 1.627, 0.74, 3, 1.047],
  [140885, 18, '150', 2.854, 2.374, 0.711, 0, 0.083],
  [140885, 25, '152', 2.274, 1.698, 0.551, 6, 1.17],
  [141293, 2, '147', 1.562, 1.309, 0.526, 3, 0.884],
  [141293, 2, '145', 4.301, 1.322, 0.488, 3, 0.912],
  [141078, 4, '141', 0.971, 1.167, 0.577, 4, 1.224],
  [141052, 3, '41', 4.664, 1.539, 0.951, 5, 1.012],
  [140966, 1, '37', 5.389, 1.178, 0.44, 4, 1.164],
  [140966, 1, '39', 7.673, 1.195, 0.432, 5, 1.207],
  [141107, 5, '35', 5.36, 1.252, 0.318, 2, 0.737],
  [141271, 1, '52', 4.146, 1.098, 0.416, 4, 0.828],
  [141271, 1, '50', 6.171, 1.196, 0.433, 4, 0.872],
  [140947, 1, '48', 1.511, 1.093, 0.452, 4, 1.113],
  [140947, 3, '46', 4.255, 1.105, 0.523, 3, 0.773],
  // 44 D'Arcy, City parcel 5453003 starts at s=2.32 on edge 5.
  // Station from the parcel and OAR 789311 (Land), not a measured door.
  [140947, 5, '44', 3.871, 1.193, 0.419, 2, 1.116],
  [141274, 13, '42', 1.055, 1.17, 0.365, 3, 0.716],
  [141020, 0, '151', 3.897, 1.148, 0.591, 2, 0.581],
  [141020, 0, '149', 6.672, 1.172, 0.603, 2, 0.562],
  [141019, 11, '155', 1.146, 1.22, 0.486, 1, 0.388],
  [141019, 11, '153', 8.553, 1.126, 0.449, 2, 0.354],
  [141011, 0, '157A', 4.228, 1.128, 0.684, 2, 0.46],
  [141011, 0, '157', 6.257, 1.15, 0.62, 2, 0.46],
  [140911, 8, '163', 3.148, 1.213, 0.518, 3, 0.828],
  [140911, 10, '161', 1.173, 1.179, 0.46, 3, 0.795],
  [140911, 12, '159', 3.115, 1.348, 0.663, 1, 0.53],
  [141273, 2, '177', 3.737, 3.459, 0.974, 1, 0.954],
  [141112, 3, '176', 4.35, 1.266, 0.551, 3, 1.126],
  [141034, 10, '178', 4.138, 1.242, 0.457, 5, 1.169],
  [141034, 10, '180', 6.398, 1.158, 0.512, 5, 1.169],
  [141037, 0, '182', 1.292, 1.17, 0.549, 2, 0.789],
  [141268, 5, '95', 4.756, 1.238, 0.471, 4, 0.834],
  [141268, 5, '97', 7.223, 1.17, 0.613, 3, 0.98],
  [141265, 25, '87', 1.069, 1.182, 0.497, 3, 0.893],
  [141265, 25, '89', 9.284, 1.141, 0.494, 3, 0.847],
  [141265, 29, '91', 4.227, 1.124, 0.349, 3, 0.61],
  [141265, 31, '93', 1.215, 1.147, 0.668, 3, 0.961],
  [141043, 14, '83', 3.626, 1.201, 0.46, 5, 1.154],
  [141043, 14, '85', 6.683, 1.176, 0.577, 5, 1.154],
  [141266, 29, '75', 1.081, 1.157, 0.394, 2, 1.157],
  [141266, 31, '77', 1.348, 1.11, 0.682, 4, 0.893],
  [141266, 31, '79', 9.282, 1.163, 0.486, 4, 0.874],
  // 81's title begins at u=11.91. The Land address lies another 1.62 m
  // inside that strip. Estimate a left-side entrance beside the parlour.
  [141266, 31, '81', 12.754, 1.202, 0.507, 4, 0.848],
  [141063, 2, '73', 7.412, 1.53, 0.628, 6, 1.331],
  [140932, 9, '69', 5.152, 1.608, 0.515, 2, 1.022],
  [141025, 3, '65', 3.756, 1.148, 0.528, 4, 0.878],
  [141025, 3, '67', 6.128, 1.18, 0.575, 4, 0.984],
  [140924, 1, '90', 1.767, 1.211, 0.333, 2, 0.695],
  [140924, 1, '88', 10.759, 1.209, 0.565, 2, 0.878],
  [140924, 3, '86', 1.284, 1.126, 0.493, 2, 0.674],
  [140924, 7, '84', 1.34, 1.128, 0.425, 3, 0.719],
  [140967, 4, '82', 2.894, 1.274, 0.432, 3, 0.912],
  [140967, 8, '80', 1.284, 1.122, 0.535, 3, 0.787],
  [141226, 3, '78', 4.346, 1.19, 0.638, 3, 0.953],
  [141226, 3, '76', 6.659, 1.208, 0.651, 3, 0.953],
  [141228, 5, '74', 1.211, 1.109, 0.414, 3, 1.16],
  [141228, 5, '72', 9.744, 1.157, 0.509, 2, 0.965],
  [141227, 5, '70', 1.237, 1.251, 0.513, 4, 0.993],
  [141233, 3, '64', 15.317, 3.287, 1.336, 0, 0.116],
  [140928, 2, '186', 8.684, 1.92, 0.563, 5, 1.11],
  [140928, 1, '50', 8.848, 1.429, 0.676, 4, 1.236],
  [141017, 1, '181', 1.485, 1.158, 0.522, 2, 0.685],
  [141017, 11, '183', 3.137, 1.132, 0.476, 3, 0.767],
];
export function bevelAxis(id, i) {
  const ring = beverleyParcels[id][1];
  const [x, y] = ring[i],
    [u, v] = ring[(i + 1) % ring.length];
  const w = Math.hypot(u - x, v - y),
    a = (u - x) / w,
    b = (v - y) / w;
  return { w, x, y, a, b, at: (s, r) => [x + a * s - b * r, y + b * s + a * r] };
}
export const beverleyRings = [...darcyWalls,...edgeHouses.map(q=>q[3])],
  beverleyDoors = [];
const strips = new Map(),
  steps = new Map();
const cell = (x, y) => Math.floor(x / 4) + 1024 * Math.floor(y / 4);
export const entrySet = (id, i) => strips.get(+id * 100 + i) ?? [];
for (const [id, i, no, s, width, d, n, landing] of schedule) {
  const key = id * 100 + i,
    { w, x, y, a, b, at } = bevelAxis(id, i);
  const l = s - width / 2,
    r = s + width / 2,
    out = landing + n * 0.282;
  // The condo lobby, hall and two institutional entries have a deep
  // glazed light instead of the two raised lower panels.
  const panelled = !(id === 140885 && i === 18) && ![140932, 141233, 141273].includes(id);
  const p = { id, i, no, s, width, d, n, landing, l, r, out, x, y, a, b, at, panelled, h: 0.142 + n * 0.152 };
  if (l < 0.074 || r > w - 0.074) throw Error('Entrance crosses the return at ' + id + ' / ' + no);
  if (!strips.has(key)) strips.set(key, []);
  strips.get(key).push(p);
  const [u, v] = at(s, 0);
  beverleyDoors.push(p);
  for (let j = Math.floor((u - 4) / 4); j <= Math.floor((u + 4) / 4); j++)
    for (let k = Math.floor((v - 4) / 4); k <= Math.floor((v + 4) / 4); k++) {
      const key = j + 1024 * k;
      if (!steps.has(key)) steps.set(key, []);
      steps.get(key).push(p);
    }
}
for (const [id, [h, ring]] of Object.entries(beverleyParcels)) {
  const solid = [];
  for (const [i, pt] of ring.entries()) {
    solid.push(pt);
    for (const p of entrySet(id, i)) {
      const { l, r, d, out, at, n } = p;
      const a = l + 0.046,
        b = r - 0.053;
      solid.push(at(a, 0), at(a, d - 0.082));
      // Trace the raised perimeter, then both narrower mouldings.
      // The glazed leaves have only a low bead below the body band.
      if (p.panelled)
        for (const { edge: [left, right, face], mouldings, y } of leaves(l, r, d, true)) {
          solid.push(at(left, y), at(left, face));
          for (const [low, high, tip] of mouldings)
            solid.push(at(low, face), at(low, tip), at(high, tip), at(high, face));
          solid.push(at(right, face), at(right, y));
        }
      solid.push(at(b, d - 0.082), at(b, 0));
      // Matching jamb feet, square return and octagonal brass pull
      // of market-joinery.js, also on broad double doors.
      for (const [u, v] of [
        [l, a],
        [b, r],
      ])
        beverleyRings.push([at(u, -0.049), at(v, -0.049), at(v, 0), at(u, 0)]);
      beverleyRings.push(
        Array.from({ length: 8 }, (_, j) =>
          at(l + 0.343 + 0.025 * Math.cos((j * Math.PI) / 4), d - 0.134 + 0.025 * Math.sin((j * Math.PI) / 4)),
        ),
      );
      if (n > 1)
        for (const s of [l - 0.105, r + 0.105]) {
          beverleyRings.push([at(s - 0.038, -out), at(s + 0.038, -out), at(s + 0.038, 0), at(s - 0.038, 0)]);
        }
    }
  }
  beverleyRings.push(solid);
}
// Exposed sill edges and the lower plinth on each garden return.
export const dressedCentres = {
  141078: [1.363, 3.374, 6.712, 8.642],
  141274: [1.813, 5.321, 8.717, 13.963, 17.563, 21.147, 27.828, 32.449, 36.236, 40.244, 44.441],
};
export function dressedWidth(xs,j,w,width) {
  const x=xs[j];
  return Math.min(width, x*2-.306, (w-x)*2-.333, (xs[j+1]??w)-x-.24, x-(xs[j-1]??0)-.21);
}
for (const [id,i,width] of [[141078,9,1.017],[141274,16,1.756]]) {
  const {at,w} = bevelAxis(id,i);
  const strip = (l,r,d) => beverleyRings.push([at(l,-d),at(r,-d),at(r,.006),at(l,.006)]);
  strip(.011,w-.012,.041);
  for (const [j,x] of dressedCentres[id].entries()) {
    const half=dressedWidth(dressedCentres[id],j,w,width)/2;
    strip(x-half-.079,x+half+.078,.126);
  }
}
// The dressed plinth returns at both doors of George Brown House.
for(const [i,x,gap]of [[1,8.848,.884],[2,8.684,1.478]]){
  const {at,w}=bevelAxis(140928,i);
  for(const [l,r]of [[0,x-gap],[x+gap,w]])
    beverleyRings.push([at(l,-.089),at(r,-.089),at(r,.011),at(l,.011)]);
}
// Detached porch columns and their capitals land outside the exterior
// wall ring. All coordinates here are in their local frontage axis.
for (const [id, i, xs, y1, y2, half] of [
  [141293, 2, [0.247, 2.859, bevelAxis(141293, 2).w - 0.232], -1.039, -0.908, 0.074],
  [141273, 2, [0.406, 8.132], -2.687, -2.384, 0.147],
  [141233, 3, [9.349, bevelAxis(141233, 3).w - 0.326], -3.106, -2.772, 0.174],
  [140928, 2, [8.684 - 1.207, 8.684 + 1.207], -0.379, 0.042, 0.219],
  // Projecting stone band at 1.181–1.312 m beside the raised landing.
  [140928, 2, [8.684 - 1.207, 8.684 + 1.207], -0.417, -0.263, 0.269],
]) {
  const { at } = bevelAxis(id, i);
  for (const x of xs) beverleyRings.push([at(x - half, y1), at(x + half, y1), at(x + half, y2), at(x - half, y2)]);
}
export function beverleyEntry(x, y) {
  const near = steps.get(cell(x, y));
  if (!near) return;
  for (const p of near) {
    const a = x - p.x,
      b = y - p.y,
      station = a * p.a + b * p.b;
    if (station < p.l - 0.147 || station > p.r + 0.147) continue;
    const d = p.b * a - p.a * b;
    if (d > p.out || d < -p.d - 0.011) continue;
    return d <= p.landing ? p.h : 0.142 + 0.152 * Math.max(1, Math.ceil((p.out - d) / 0.282));
  }
}
export function beverleyStrip(x, y) {
  if (y < -908.36 || y > -715.47 || x > 576.08) return false;
  // Cross the old plane at 486.08 freely. The ends lie inside the
  // building returns and beyond the new railing at each street end.
  if (y >= -782.65) return x >= 325.98 && x <= 539.37;
  if (y >= -810.1) return x >= 336.98 && x < 540.03;
  if (y >= -861.87) return x >= 402.18;
  return x >= 410.8 && (x < 540.03 || y >= -888.12);
}
