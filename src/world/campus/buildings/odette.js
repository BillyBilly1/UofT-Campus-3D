import { group } from '../../../engine/geometry/context.js';
import { B, rod } from '../core/geometry.js';
import { V, duplicate } from '../../../engine/geometry/math.js';
import { X, Y } from '../../../simulation/campus/coordinates.js';

import { quarryGable, finial, quarryChimney } from '../buildings/trail-stone.js';
import { place } from '../buildings/design.js';

import { michaelDormer, michaelEdge, michaelBuff, copper, dusk } from '../landscape/garden-mike.js';
export function odette() {
  group('Odette Hall / two oriels, dormers, spirelets and carved western entry');
  place(new V(1240.95, 242.9, 0), new V(11.21, -3.3, 0).unit(), () => {
    place(new V(15.362, 25.483, 0), Y.scale(-1), () => {
      quarryGable(0, -0.126, 13.314, 43.695, 12.372, 18.094, duplicate(michaelBuff));
    });
    for (let x of [29.51, 45.328]) {
      quarryGable(x, 15.699, 5.906, 9.797, 12.281, 16.613, duplicate(michaelBuff));
      B(x - 0.518, 15.563, 13.232, x + 0.518, 15.731, 14.394, duplicate(dusk));
      rod(new V(x, 23.171, 16.854), new V(x, 23.171, 18.591), 0.498, duplicate(michaelEdge), 8);
      rod(new V(x, 23.171, 18.559), new V(x, 23.171, 21.355), 0.73, duplicate(copper), 8, 0.047);
      finial(x, 23.171, 21.353, 0.398);
    }
    for (let x of [19.121, 23.617, 34.412, 37.688, 40.829, 49.864, 53.162, 56.563]) {
      place(new V(x, 19.238, 0), X.clone(), michaelDormer);
      place(new V(x, 31.749, 0), X.scale(-1), michaelDormer);
    }
    for (let x of [21.42, 37.517, 54.765]) {
      quarryChimney(x, 26.478, 15.627, 19.331, 2);
    }
    B(18.85, 30.891, 3.961, 30.462, 36.027, 4.137, duplicate(michaelEdge));
  });
}
