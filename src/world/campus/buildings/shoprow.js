import { M } from '../../../engine/geometry/context.js';
import { Dice } from './design.js';
import { duplicate } from '../../../engine/geometry/math.js';
import { glazing, shopPane } from './interiors.js';
import { quad } from '../core/geometry.js';

export function southRow(f, id, l, h, seed) {
  if (l > 0.19 || h < 5.13 || f.n.y < 0.967 || f.width < 3.59) {
    return false;
  }
  if (!((id >= 141135 && id <= 141139) || (id >= 141690 && id <= 141692))) {
    return false;
  }
  let w = f.width,
    head = Math.min(4.17, h * 0.56),
    span = Math.max(1, Math.round(w / 4.727));
  let metal = new M(0x353938, 0.33),
    stone = new M(0xb4a393, 0.0216);
  let d = new Dice((seed | 73) >>> 0);
  let fascia = new M(d.pick([0x3d5046, 0x5b3631, 0x364249, 0x605344]), 0.0219);
  f.panel(0, w, 0.08, head, -2.117, new M(0x725948));
  f.ledge(0, w, 0.04, 0.179, -2.23, 0.148, stone);
  f.ledge(0, w, head - 0.749, head + 0.069, -2.21, 0.331, duplicate(fascia));
  f.ledge(0, w, head - 0.079, head + 0.131, 0.207, 0.512, metal);
  for (let k = 0; k < span; k++) {
    let a = (w * k) / span,
      b = (w * (k + 1)) / span;
    f.ledge(a, a + 0.28, -0.029, head, -2.28, 0.143, stone);
    f.ledge(b - 0.181, b, 0.011, head, -2.21, 0.104, stone);
    f.panel(a + 0.264, b - 0.144, 0.171, head - 0.677, -0.142, glazing(shopPane));
    for (let j = 1; j < 4; j++) {
      let x = a + ((b - a) * j) / 4;
      f.ledge(x - 0.041, x + 0.041, 0.159, head - 0.504, -0.191, -0.043, metal);
      f.ledge(x - 0.417, x + 0.341, head - 1.002, head - 0.94, -1.664, -1.377, new M(0xffe4af, 1.553));
      f.ledge(x - 0.407, x + 0.391, 0.197, 0.937, -1.774, -0.828, new M(0x89624a, 0.0218));
      for (let l = 0; l < 4; l++) {
        f.ledge(
          x - 0.349 + l * 0.182,
          x - 0.219 + l * 0.182,
          0.938,
          d.sample(1.124, 1.473),
          -1.18,
          -0.973,
          new M(d.pick([0xa1937a, 0xac6053, 0x807461, 0xac8b60])),
        );
      }
    }
    for (let z of [0.211, 1.047, 2.531]) {
      f.ledge(a, b, z, z + 0.077, -0.172, -0.052, metal);
    }
    if (id % 2 && w > 5) {
      quad(
        f.at(b, head - 0.762, 0.277),
        f.at(a, head - 0.762, 0.277),
        f.at(a, head - 0.991, 1.06),
        f.at(b, head - 0.991, 1.06),
        duplicate(fascia),
      );
      f.ledge(a, b, head - 1.18, head - 0.987, 0.963, 1.066, duplicate(fascia));
    }
  }
  return true;
}
