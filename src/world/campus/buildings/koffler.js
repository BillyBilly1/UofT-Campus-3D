import { M, group, block } from '../../../engine/geometry/context.js';
import { X } from '../../../simulation/campus/coordinates.js';
import { B, pole } from '../core/geometry.js';
import { V } from '../../../engine/geometry/math.js';
import { place, label } from './design.js';
import { collegeEntry } from './portals.js';
export function koffler() {
  group('214 College / Koffler, College forecourt & St George doors');
  place(new V(449.66, -307.21, 0), new V(0.0112, 0.99994, 0), () => {
    collegeEntry(5.81);
  });
  place(new V(420.63, -367.17, 0), new V(0.99994, -0.0114, 0), () => {
    collegeEntry(7.77);
  });
  block(447.815, -313.06, 449.97, -301.39);
  for (let t of [-2.36, 2.36]) {
    block(451.84, -307.21 + t - 0.054, 454.44, -307.21 + t + 0.054);
    block(420.626 + t - 0.054, -371.91, 420.626 + t + 0.054, -369.424);
  }
  block(412.86, -367.95, 428.38, -366.93);
  B(392.049, -382.89, -0.11, 449.064, -367.251, 0.119, new M(0xa59f92, 0.0214));
  for (let k = 0; k < 23; k++) {
    B(392.18 + k * 2.5, -382.871, 0.116, 392.21 + k * 2.5, -369.248, 0.121, new M(0x766d63));
  }
  for (let k = 0; k < 6; k++) {
    B(392.185, -382.49 + k * 2.201, 0.117, 449.045, -382.469 + k * 2.201, 0.121, new M(0x8e8578));
  }
  for (let s of [-1, 1]) {
    let a = s < 0 ? 392.08 : 427,
      b = s < 0 ? 415 : 448.911;
    B(a, -381.07, 0.109, b, -371.93, 0.219, new M(0xb3a899, 0.0214));
    B(a + 0.1, -380.968, 0.191, b - 0.1, -372.04, 0.245, new M(0x607441, 0.0217));
    for (let i = 0; i < 17; i++) {
      B(a + i * 1.251, -381.081, 0.162, a + i * 1.251 + 0.02, -380.962, 0.227, new M(0x706d65));
    }
  }
  for (let x of [413.421, 429.36]) {
    for (let d of [-1, 1]) {
      pole(x + d * 0.521, -380.581, 0.192, 1.684, 0.043, new M(0x3d4242), 7);
    }
    B(x - 0.73, -380.648, 0.786, x + 0.731, -380.492, 1.994, new M(0x283b46));
    B(x - 0.744, -380.676, 1.977, x + 0.744, -380.47, 2.038, new M(0xb3aa95));
    label('University of Toronto', new V(x, -380.662, 1.614), X.clone(), 1.336, 0.143, 0.021, new M(0xe4dfcd));
    label('214 COLLEGE STREET', new V(x, -380.662, 1.213), X.clone(), 1.191, 0.121, 0.021, new M(0xe1ddce));
    block(x - 0.756, -380.701, x + 0.754, -380.459);
  }
}
