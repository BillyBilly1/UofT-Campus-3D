import { Tree } from '../../landscape/grove.js';
import { v } from '../axis-north/fabric.js';
import { treeSites } from './court.js';

export function collegeTrees(g) {
  for (const [i, [x, y]] of treeSites.entries()) {
    const f = .63 + .19 * Math.cos(i * 4.23);
    g.placements.push(new Tree([0, 7, 8, 3, 0][i % 5], v(x, y, .218), 1.61*i, f, f**.76, 55, true));
  }
}
