import { V } from '../../../engine/geometry/math.js';
import { modelCount, CedarA, CedarB, diameter } from './tree-sites.js';

export class Tree {
  constructor(model = 0, origin = new V(), yaw = 0, scaleXY = 0, scaleZ = 0, detailDistance = 0, solid = false) {
    this.model = model;
    this.origin = origin;
    this.yaw = yaw;
    this.scaleXY = scaleXY;
    this.scaleZ = scaleZ;
    this.detailDistance = detailDistance;
    // Bake physical shells once, separately from the render LOD.
    this.solid = solid;
  }
}

// A moving gust crosses the street as a long wave, with a shorter
// counter-motion. Reserve zero for still bushes, clipped garden trees
// and the carefully trimmed canopies around Spadina's contact wires.
export function windMark(t) {
  if (
    t.model >= modelCount >>> 0 ||
    t.model == CedarA >>> 0 ||
    t.model == CedarB >>> 0 ||
    (t.origin.x > 126 && t.origin.x < 165)
  ) {
    return 0;
  }
  let group = Math.trunc(Math.floor(0.916 * t.origin.x + 0.542 * t.origin.y));
  let stiff = diameter[t.model] * t.scaleXY > 34;
  return (((0xc0 | (((group >>> 0) & 15) >>> 0)) >>> 0) | (stiff ? 16 : 0)) >>> 0;
}

export class Grove {
  constructor(high = [], low = [], placements = []) {
    this.high = high;
    this.low = low;
    this.placements = placements;
  }
}
