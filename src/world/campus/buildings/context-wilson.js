import { M, group } from '../../../engine/geometry/context.js';
import { tile, B, pole } from '../core/geometry.js';
import { V } from '../../../engine/geometry/math.js';
import { wilsonReturn } from './wilson-return.js';
import { Dice, hedge, slabs } from './design.js';
import { spadina, axis } from '../../../simulation/campus/plan.js';
import { campusLawn } from '../landscape/turf.js';

export function westWingBuild() {
  group('New College / Spadina-facing returns');
  let d = new Dice(1541686);
  wilsonReturn();
  let edge = spadina + 16;
  B(edge, 14.986, 0.064, 175.23, 29.225, 0.122, new M(0x54672e, -0.693));
  B(edge, 29.225, 0.063, 172.61, 68.001, 0.122, new M(0x4c5f2d, -0.693));
  // #93, 63–80 s. The raised grass meets the Spadina sidewalk, and
  // covers a remnant of the old north–south paving in the survey.
  B(edge, -64.734, 0.06, 166.52, -23.42, 0.178, new M(0x536530, -0.693));
  B(edge, -66.943, 0.06, 163.529, -64.725, 0.141, new M(0x536530, -0.693));
  campusLawn(edge, 170.836, 14.99 - axis(edge), 50.745 - axis(170.836), 0.135);
  campusLawn(170.836, 173.464, 14.99 - axis(edge), 29.032 - axis(173.464), 0.135);
  campusLawn(edge, 170.836, 53.75 - axis(edge), 63.782 - axis(edge), 0.135);
  campusLawn(edge, 165.3, -63.14 - axis(165.3), -23.51 - axis(edge), 0.189);
  B(edge, -23.42, 0.058, 160.749, -8.54, 0.132, tile('sidewalk', 2.1, 0xb8b5ad));
  for (let y of [41.283, 56.971, 62.2]) {
    let x = 171.673;
    let length = 4.026;
    B(x - 0.625, y - 0.041, 0.102, x + 0.728, y + length + 0.041, 0.182, new M(0x413126));
    B(x - 0.672, y - 0.086, 0.127, x - 0.587, y + length + 0.071, 0.213, tile('grit', 1.91, 0xa59e8f));
    hedge(
      new V(x, y, 0.177),
      new V(x, y + length, 0.177),
      1.062,
      d.sample(0.633, 0.944),
      d.pick([0x3b561f, 0x4d6a20, 0x6b7f28]),
      17,
    );
  }
  slabs(edge, 172.482, 50.853, 53.547, 0.147, 1.282, 1.34, 0xb0aaa3);
  for (let y of [51.391, 53.029]) {
    pole(170.348, y, 0.132, 0.851, 0.076, new M(0x454646, 0.307), 8);
  }
}
