import { laneEntries } from '../../../../simulation/campus/ramsden-lane.js';
import { roadHeight } from '../../../../simulation/campus/yonge-profile.js';
import { v, quad, tri } from '../../buildings/bloor/detail.js';
import { mask } from '../axis/joins.js';

// Extend only the cutter past the mouth so it removes the vertical kerb
// face as well. The cross street retains its complete asphalt surface.
export const laneCuts = laneEntries.map(({l, r, kerb, end, side}) => {
  const points = [v(l, kerb(l) - side * .02), v(r, kerb(r) - side * .02), v(r, end(r)), v(l, end(l))];
  return mask(side > 0 ? points : points.reverse());
});

// Remove the base panel under the surveyed asphalt at the 1480 grade
// break. Its long, straight triangle chord grazed the newly split road.
export const laneBedCuts = [...laneCuts,
  mask([v(1505.27,1474),v(1508.10,1474),v(1508.10,1486),v(1505.27,1486)])];

export function laneAprons(asphalt, concrete) {
  for (const {l, r, kerb, end, side} of laneEntries) {
    const at = (x, f, z = .136 * f) => {
      const y = kerb(x) + f * (end(x) - kerb(x));
      return v(x, y, roadHeight(y) + z);
    };
    const corners = [at(l, 0), at(r, 0), at(r, 1), at(l, 1)];
    quad(...(side > 0 ? corners : corners.reverse()), asphalt);
    // Close both exposed cheek faces where the walk meets the ramp.
    for (const x of [l, r]) {
      const wall = [at(x, 0), at(x, .129 / .136), at(x, 0, .129)];
      if ((x === r) === (side > 0)) wall.reverse();
      tri(...wall, concrete);
    }
  }
}
