import { Tree } from '../../landscape/grove.js';
import { Plane, Elm, Sugar, Linden, Norway, Birch, diameter } from '../../landscape/tree-sites.js';
import { block } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
// OSM 12634767680–5. Trees inside hospital setbacks are absent from
// the street tree inventory. Species and crown dimensions are estimates.
const planting = [
  [995.06, -684.09, Sugar, 0.816, 0.932],
  [988.72, -679.81, Linden, 0.84, 0.89],
  [983.61, -682.21, Elm, 0.721, 0.738],
  [985, -688.5, Plane, 0.758, 0.869],
  [981.62, -694.4, Norway, 0.681, 0.801],
  [984.27, -699.91, Birch, 0.649, 0.74],
  // Canopy clusters visible behind the two roadside signs in the photo log.
  [983.75, -721.16, Elm, 1.021, 1.118],
  [987.49, -728.55, Plane, 0.881, 1.068],
  [983.11, -750.77, Linden, 0.727, 0.955],
  [989.53, -751.83, Elm, 0.826, 0.988],
  [981.27, -763.22, Sugar, 1.046, 1.121],
  [996.41, -774.54, Plane, 1.01, 0.962],
  [984.45, -537.31, Birch, 0.476, 0.574],
  [986.2, -544.45, Linden, 0.444, 0.521],
  [983.11, -555.91, Birch, 0.514, 0.597],
  [990.32, -570.01, Linden, 0.469, 0.572],
  [920.11, -758.43, Elm, 0.667, 0.78],
  [921.81, -723.68, Plane, 0.809, 0.794],
];
export function medicalTrees(g) {
  for (const [i, [x, y, type, spread, height]] of planting.entries()) {
    g.placements.push(new Tree(type, new V(x, y, 0.174), 0.631 + i * 2.39996, spread, height, 41));
    const r = 0.0047 * spread * diameter[type];
    block(x - r, y - r, x + r, y + r);
  }
}
