// The dirt/grass wells here are inside the aggregate survey polygon.
// Retain all thirteen mapped tree points. The northeast stem moves 1 m
// south to clear the reconstructed bench at the Laidlaw retaining wall.
// Species, diameters and crown heights are inferred from ERA view 9.
import { block } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { margins } from './circle-north-gardens.js';
import { Tree } from '../landscape/grove.js';
import { Plane, Elm, Sugar, Linden, Norway, Birch, diameter } from '../landscape/tree-sites.js';

const trees = [
  [615.3, 59.91, Sugar, 0.82, 1.052],
  [622.54, 60.13, Birch, 0.849, 0.963],
  [629.55, 60.16, Norway, 0.673, 0.801],
  [659.42, 59.95, Plane, 0.703, 0.761],
  [615.7, 50.6, Linden, 0.826, 0.925],
  [616.15, 38.61, Norway, 0.94, 1.09],
  [622.77, 34.56, Sugar, 0.863, 1.031],
  [635.27, 35.22, Elm, 1.004, 1.271],
  [645.13, 36.11, Plane, 0.675, 0.766],
  [655.05, 36.34, Norway, 0.724, 0.888],
  [660.77, 36.19, Birch, 0.774, 0.87],
  [660.31, 44.36, Elm, 0.861, 1.27],
  [659.53, 51.05, Sugar, 0.906, 1.038],
];

export function quadrangleTrees(grove) {
  for (const [i, [x, y, type, spread, height]] of trees.entries()) {
    grove.placements.push(new Tree(type, new V(x, y, 0.113), i * 2.39996, spread, height, 41));
    const r = 0.0047 * spread * diameter[type];
    block(x - r, y - r, x + r, y + r);
  }
  margins(grove);
}
