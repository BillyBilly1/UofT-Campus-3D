import { signalPole } from '../streets/paving.js';
import { pole, rod, steel, B, yellow, blue, front, tile, xf } from '../core/geometry.js';
import { M, block } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { X } from '../../../simulation/chinatown/coordinates.js';

export function signal(x, y, s, street) {
  if (x == 13 || x == 144.8) {
    signalPole(x, y, Math.trunc(s));
  } else {
    pole(x, y, 0, 6.8, 0.132, new M(0x435149));
    pole(x, y, 0, 0.54, 0.206, new M(0x435149));
  }
  rod(new V(x, y, 5.66), new V(x, y - s * 3.69, 5.66), 0.067, new M(steel));
  rod(new V(x, y, 6.78), new V(x, y - s * 3.3, 5.66), 0.022, new M(steel));
  for (let q of [y - s * 0.35, y - s * 3.45]) {
    B(x - 0.18, q - 0.22, 4.38, x + 0.18, q + 0.22, 5.61, new M(yellow));
    for (let dir of [-1, 1]) {
      for (let j = 0; j < 3; j++) {
        let p = new V(x + dir * 0.18, q, 4.61 + j * 0.37);
        rod(p.clone(), p.add(X.scale(0.125 * dir)), 0.153, new M(0x30281a), 12);
        rod(
          p.add(X.scale(dir * 0.123)),
          p.add(X.scale(dir * 0.133)),
          0.113,
          new M(j == 0 ? 0x36ef99 : j == 1 ? 0xffb022 : 0xff2515, -2 - j),
          12,
        );
      }
    }
  }
  B(x - 0.884, y - 0.168, 3.79, x + 0.884, y + 0.168, 4.21, new M(blue));
  for (let dir of [-1, 1]) {
    front(x, y - 0.17 * dir, 3.8, 1.74, 0.4, tile('dundas'), dir);
  }
  if (x == 161.5 && y > 0) {
    block(x - 0.18, y - 0.18, x + 0.18, y + 0.18);
    return;
  }
  B(x - 0.165, y - 0.86, 3.23, x + 0.165, y + 0.86, 3.7, new M(blue));
  xf(x - 0.167, y, 3.25, 1.67, 0.43, street, -1);
  xf(x + 0.167, y, 3.25, 1.67, 0.43, street);
  block(x - 0.18, y - 0.18, x + 0.18, y + 0.18);
}
