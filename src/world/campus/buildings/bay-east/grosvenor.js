import {bayJunctions} from '../../streets/bay-junctions.js';
import {baySurvey} from '../../../../simulation/campus/bay-survey.js';
import { collegeSouthCrossings } from '../../streets/college-bay.js';
// 37 Grosvenor and 38 Grenville share their ground apron. Street
// recesses are defined in quad/east/murano-site.js. The two towers,
// retail and pool enter via buildEast for their shared LOD pass.
import { B, v, group, M, rod } from '../charles/parts.js';
import { metal } from '../park-east/common.js';
import { block } from '../../../../engine/geometry/context.js';
import { span } from '../axis-north/fabric.js';
import { bayStreet, doorway37, doorway38 } from '../quad/east/murano-site.js';
import { forecourt } from '../quad/east/bay-interiors.js';
const steel = new M(0x617480, 0.395), grey = new M(0x414e59, 0.41);
export { burano } from '../quad/park/burano.js';
export function murano() {
  group('海湾街穆拉诺双塔 · Murano / Grosvenor and Grenville');
  // This coarse raster limit stays inside all four recessed walls.
  // The old rectangle reached past the 38 Grenville glass to the curb.
  block(1365.25, -300.401, 1390.01, -228.08);
  span(...bayStreet,w=>forecourt(w,2.277,.038,1.284));
  span(...doorway37,w=>forecourt(w,5.648,.088,.997));
  span(...doorway38,w=>forecourt(w,5.723,.096,1.083));
}
// At Grenville the axis of Bay shifts west. Keep the crossing clear at
// Grosvenor, the three-metre break in the west curb and the service drive.
export function bayApproach() {
  group('格罗夫纳街与海湾街 · Bay Street at Grosvenor and Grenville');
  const asphalt = new M(0x606164, 0.0222),
    concrete = new M(0xb2afa4, 0.0214),
    stripe = new M(0xe5e1d5, 0.0214);
  collegeSouthCrossings();
  for(const [a,b,d] of baySurvey.signals) {
      block(a-.093,b-.093,a+.093,b+.093);
      rod(v(a, b, 0.132), v(a, b, 5.763), 0.093, steel, 9);
      rod(v(a, b, 5.71), v(a - 3.62 * d, b, 5.734), 0.076, steel, 7);
      B(a - 3.62 * d - 0.253, b - 0.227, 4.153, a - 3.62 * d + 0.253, b + 0.242, 5.69, metal);
      for (let k = 0; k < 3; k++)
        rod(
          v(a - 3.62 * d, b, 5.392 - k * 0.461),
          v(a - 3.62 * d, b + 0.269 * d, 5.392 - k * 0.461),
          0.157,
          k === 0 ? new M(0xd34732, 1.346) : grey,
          8,
        );
  }
  bayJunctions(concrete,asphalt,stripe,true);
}
