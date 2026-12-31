// Keep the survey immutable. The offline fitted rings retain the original
// group ordering, including parcel-specific controls at Irwin and Price.
import { paving as old, edges as lines, lawns as planting } from './streets.js';
import { fitted } from './fitted.js';
import { ShapeUtils, Vector2 } from 'three';
import { v } from '../bloor/detail.js';
import { mask } from '../../streets/axis/joins.js';

const road = new Map(fitted.road[0]), walk = new Map(fitted.walk[0]);
const grass = new Map(fitted.planting[0]), changes = new Map(fitted.edge[0]);
export const paving = old.flatMap(([k, p], i) =>
  ((k ? walk : road).get(i) ?? [p]).map(q => [k, q]));
for (const [k, [, add]] of [fitted.road, fitted.walk].entries()) {
  for (const q of add) paving.push([k, q]);
}
export const lawns = planting.flatMap((p,i) => grass.get(i) ?? [p]).concat(fitted.planting[1]);
export const edges = lines.flatMap(([k, p], i) =>
  (changes.get(i) ?? [p]).map(q => [k, q]));
for (const q of fitted.edge[1]) edges.push([0, q, false]);

// Continuous lawns in the ravine and railway gardens must honour the
// back lanes even where the City's edge inventory omits a private drive.
export const returnMasks = [];
for (const [walk, p] of paving) {
  if (walk || p.every(([,y]) => y < 725)) continue;
  for (const tri of ShapeUtils.triangulateShape(p.map(q => new Vector2(...q)), [])) {
    const [a,b,c] = tri.map(i => v(...p[i]));
    if ((b.x-a.x)*(c.y-a.y) - (b.y-a.y)*(c.x-a.x) > 1e-7)
      returnMasks.push(mask([a,b,c]));
  }
}
