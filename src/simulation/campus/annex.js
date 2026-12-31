import {bodyRadius} from '../barriers.js';
import {collegeServiceRing} from './college-service.js';
import {shopWalls,linkRings,linkEntries} from '../../world/campus/spadina-link/plan.js';
import { edgeRings as dupontEdges } from '../../world/campus/dupont/edge-lots.js';
import { edgeRings } from '../../world/campus/spadina-north/edge-plan.js';
// Keep the full 1/6 m campus grid at its original footprint. The narrow
// Annex strip indexes actual ground polygons separately from room geometry.
import { northRings } from '../../world/campus/spadina-north/plan.js';
import { dupontRings } from '../../world/campus/dupont/plan.js';
import { inside } from './axis.js';
import { backs } from '../../world/campus/buildings/bloor/backs.js';
import { beyond } from '../../world/campus/buildings/bloor/deeper.js';
// These Bloor returns straddle the 745.76 m seam, including the library.
// The campus floor raster stops at 756 m, before the back walls.
const border = [...backs, ...beyond]
  .map((q) => q[2])
  .filter((r) => r.some(([x, y]) => y > 745.76 && x > -34 && x < 240));
export const annexRings = [...border, ...dupontEdges, ...edgeRings, ...northRings, ...dupontRings];
// Doors in the last row of the historical elevation grid are recessed
// beyond its solid wall mask. Keep the real jambs, piers and back plane.
const collegeDoors=linkEntries.filter(p=>p.y>=-441&&p.y< -388);
export function collegeThreshold(x,y) {
  return collegeDoors.some(p=>(p.x-x)**2+(p.y-y)**2<1.88**2);
}
const grid = new Map();
for (const ring of [...annexRings,collegeServiceRing,...linkRings]) {
  const X = ring.map((p) => p[0]),
    Y = ring.map((p) => p[1]);
  for (let i = Math.floor((Math.min(...X) - 0.24) / 8); i <= Math.floor((Math.max(...X) + 0.24) / 8); i++)
    for (let j = Math.floor((Math.min(...Y) - 0.24) / 8); j <= Math.floor((Math.max(...Y) + 0.24) / 8); j++) {
      const key = i + 4096 * j;
      if (!grid.has(key)) grid.set(key, []);
      grid.get(key).push(ring);
    }
}
export function annexWall(x, y) {
  return grid.get(Math.floor(x / 8) + 4096 * Math.floor(y / 8))?.some((r) => inside(x, y, r, shopWalls.has(r) ? bodyRadius : undefined)) ?? false;
}
