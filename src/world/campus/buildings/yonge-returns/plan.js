import { wings, courtTrees } from './kerr-plan.js';
import { lots } from './lots.js';
import { rearTrees } from '../yonge-north/gardens.js';
import { trees, wood, city } from './streets.js';
import { yardTrees } from '../quad/east/yard-site.js';
export const rings = [...lots.map(([, p]) => p), ...wings];
// Existing ravine trees and the mapped woodland overlap. Do not place
// a second trunk at the same position as a previously surveyed tree.
export const extra = [...trees, ...wood, ...courtTrees].filter(
  ([x, y]) => !rearTrees.some(([u, t]) => Math.abs(x - u) < 2.6 && Math.abs(y - t) < 2.6),
);
export const trunks = [...extra, ...city, ...yardTrees].map(([x, y]) =>
  [
    [-0.13, -0.13],
    [0.13, -0.13],
    [0.13, 0.13],
    [-0.13, 0.13],
  ].map(([u, v]) => [x + u, y + v]),
);
