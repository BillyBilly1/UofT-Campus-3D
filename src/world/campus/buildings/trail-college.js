import { collegeSide } from './college-side.js';
import { collegiateEntry } from './college-carving.js';
import { hallInterior } from './college-carving-hall.js';
import { group } from '../../../engine/geometry/context.js';
import { B, quad } from '../core/geometry.js';
import { V } from '../../../engine/geometry/math.js';
import { place } from './design.js';
import { quarryGable } from './trail-stone.js';
import { X } from '../../../simulation/campus/coordinates.js';
import { northLift } from '../../../simulation/campus/circle-north.js';
import { collegeAxis } from '../../../simulation/campus/college-entry.js';
import { ucTower, southRange } from './circle-north-front.js';
import { northPorch } from './circle-north-steps.js';
import { stone, honey, salt, cream } from './circle-north-stone.js';
import { markers } from './circle-north-gardens.js';
import { flanks } from './circle-north-flanks.js';

// The south porch is an independent assembly. Only the hall and portal
// move up to the landing. The campus survey and the tower stay in place.
export function universityCollege() {
  group('University College / paired round arches, entry gable and tower');
  place(new V(collegeAxis, 5.124, 0), X, ucTower);
  northPorch();
  place(new V(collegeAxis, 0.237, northLift), X, () => {
    for (const s of [-1, 1]) {
      const x = s * 3.46;
      B(x - 0.823, -2.42, 0.026, x + 0.823, 1.511, 6.971, stone);
      B(x - 0.897, -2.567, 0.023, x + 0.897, 0.479, 0.679, salt);
      B(x - 0.899, -2.566, 3.256, x + 0.899, 0.039, 3.454, cream);
    }
    collegiateEntry();
    B(-4.211, -2.415, 6.451, 4.211, 0.316, 6.956, honey);
    quarryGable(0, -2.45, 6.876, 3.492, 6.405, 9.257, honey);
    const point = (k) =>
      new V(3.317 * Math.cos((k * Math.PI) / 24), -2.428, 3.372 + 3.442 * Math.sin((k * Math.PI) / 24));
    for (let k = 0; k < 24; k++) {
      const a = point(k),
        b = point(k + 1),
        c = b.clone(),
        d = a.clone();
      c.z = d.z = 6.924;
      quad(a, d, c, b, cream);
    }
  });
  place(new V(0, 0, northLift), X, hallInterior);
  collegeSide();
  southRange();
  group('University College / west rotunda and stone lancet towers');
  flanks();
  markers();
}
