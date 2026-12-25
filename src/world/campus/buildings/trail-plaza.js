import { Z, X, Y } from '../../../simulation/campus/coordinates.js';
import { group, M, block } from '../../../engine/geometry/context.js';
import { V, duplicate } from '../../../engine/geometry/math.js';
import { face, pole, rod, B } from '../core/geometry.js';
import { Dice, label, emitter } from './design.js';
import { chips } from './botany.js';
import { plazaTop } from '../../../simulation/campus/site-levels.js';
import { bench } from '../../../simulation/campus/plaza-life.js';

export function plazaEdge(a, b, lawn, j) {
  let u = b.sub(a).unit(),
    n = u.cross(Z);
  let d = b.sub(a).len();
  if (lawn) {
    if (j == 0) {
      group('Front Campus / iron stakes, rope, stone edging and grit');
    }
    let center = new V(642, -93, 0);
    if (a.sub(center).sub(n).len() > a.sub(center).len()) {
      n = n.scale(-1);
    }
    let p = a.sub(n.scale(0.067)).add(Z.scale(0.193));
    face(p.clone(), u.scale(d - 0.012), n.scale(0.182), new M(0xaa9e93, 0.0214));
    face(p.add(Z.scale(-0.109)), u.scale(d), Z.scale(0.109), new M(0x7c7066));
    face(p.add(n.scale(0.182)), u.scale(d), Z.scale(-0.1), new M(0x8b837d));
    let x = a.sub(n.scale(0.821)),
      y = b.sub(b.sub(center).unit().scale(0.821));
    pole(x.x, x.y, 0.061, 0.874, 0.015, new M(0x272328), 6);
    pole(x.x, x.y, 0.811, 0.835, 0.026, new M(0x3c393a), 7);
    rod(x.add(Z.scale(0.871)), x.add(Z.scale(0.912)), 0.045, new M(0x2d2928), 8, 0.014);
    // Clip 171, 13:36. Short conservation notices hang from the
    // stakes at intervals. Do not invent readable words from a blur.
    if (j % 6 === 4 && Math.abs(x.x - 642) > 3.5 && Math.abs(x.y + 91) > 2.6) {
      const cream = new M(0xe3e3d8, 0.243),
        ink = new M(0x31403f);
      for (const side of [-1, 1]) {
        const out = n.scale(side);
        const axis = Z.cross(out);
        const base = x.add(out.scale(0.031)).add(Z.scale(0.542));
        const plate = (height, width, offset, depth, mat) =>
          face(
            base
              .add(Z.scale(height))
              .add(out.scale(depth))
              .sub(axis.scale(width * 0.5)),
            axis.scale(width),
            Z.scale(offset),
            mat,
          );
        plate(0, 0.19, 0.257, 0, cream);
        plate(0.204, 0.147, 0.025, 0.002, ink);
        for (let k = 0; k < 4; k++) plate(0.17 - 0.023 * k, k === 3 ? 0.075 : 0.123, 0.009, 0.002, ink);
        plate(0.036, 0.169, 0.008, 0.002, ink);
        for (const z of [0.02, 0.241])
          rod(x.add(Z.scale(0.542 + z)), base.add(out.scale(0.007)).add(Z.scale(z)), 0.007, ink, 6);
      }
    }
    if (!(Math.abs(x.x - 642) < 3.1 || Math.abs(x.y + 91) < 2.2)) {
      let prev = x.add(Z.scale(0.816));
      for (let i = 1; i <= 5; i++) {
        let f = i * 0.2;
        let point = x.add(y.sub(x).scale(f)).add(Z.scale(0.816 - 0.213 * f * (1 - f)));
        rod(prev.clone(), point.clone(), 0.007, new M(0xe1decc, 0.174), 4);
        prev = point;
      }
    }
    if (j % 5 < 3) {
      let dice = new Dice(((Math.imul(j >>> 0, 146731) >>> 0) + 42991) >>> 0);
      for (let i = 0; i < 22; i++) {
        let pos = a
          .add(u.scale(dice.sample(0, d)))
          .add(n.scale(dice.sample(0.274, 0.475)))
          .add(Z.scale(0.168));
        chips(pos.clone(), dice, dice.sample(0.16, 0.65));
      }
    }
  } else {
    if (j == 0) {
      group('Temerty Plaza / curved glazing, elevator head, perimeter beams');
    }
    let edge = new M(0x777978, 0.39),
      brushed = new M(0xb3b5b4, 0.414);
    let count = Math.trunc(Math.ceil(d / 2.016));
    for (let l = 0; l < count; l++) {
      let p = a.add(b.sub(a).scale(l / count)),
        t = b.sub(a).scale(1 / count);
      face(p.add(Z.scale(0.214)), t.clone(), Z.scale(4.296), new M(0x8bacad, -6.2));
      face(p.add(n.scale(0.019)).add(Z.scale(0.994)), t.clone(), Z.scale(0.024), new M(0xbabbb4, 0.229));
      for (let r = 0.183; r < t.len(); r += 0.14) {
        face(
          p.add(n.scale(0.025)).add(Z.scale(1.089)).add(u.scale(r)),
          u.scale(0.042),
          Z.scale(0.034),
          new M(0xd8d7cb),
        );
      }
      rod(p.add(Z.scale(0.112)), p.add(Z.scale(4.537)), 0.028, duplicate(edge), 6);
      if ((l + j) % 2 == 0) {
        pole(p.x - 0.181 * n.x, p.y - 0.181 * n.y, 0.12, 4.538, 0.074, duplicate(brushed), 9);
      }
    }
    face(a.add(Z.scale(0.174)), b.sub(a), Z.scale(0.11), duplicate(edge));
    face(a.add(Z.scale(4.429)), b.sub(a), Z.scale(0.258), duplicate(brushed));
    face(a.add(Z.scale(4.683)), b.sub(a), Z.scale(0.061), duplicate(edge));
    face(a.add(Z.scale(4.742)), b.sub(a), n.scale(-0.132), duplicate(edge));
  }
}

export function plazas() {
  group('Temerty Plaza / granite seat walls, pavilion and medical sciences soffit');
  let brushed = new M(0x8d9190, 0.364),
    dark = new M(0x424344, 0.213),
    polished = new M(0x9a9386, 0.0214),
    stone = new M(0xb4ad9e, 0.0214);
  B(693.7, -160.14, 0.127, 696.11, -155.185, 4.454, stone);
  B(693.57, -158.747, 0.213, 693.71, -156.568, 2.668, duplicate(dark));
  for (let j = 0; j < 2; j++) {
    B(693.516, -158.611 + j * 0.965, 0.211, 693.65, -157.66 + j * 0.965, 2.529, duplicate(brushed));
  }
  B(693.492, -157.902, 2.671, 693.628, -157.502, 2.872, duplicate(dark));
  B(693.432, -158.927, 1.021, 693.654, -158.822, 1.412, duplicate(brushed));
  block(682.773, -173.127, 696.57, -172.526);
  block(704.612, -181.9, 707.47, -181.008);
  let d = new Dice(1651543);
  for (let r = 0; r < 24; r++) {
    let y = -179.4 + r * 0.41;
    for (let i = 0; i < 42; i++) {
      let x = 681.13 + (r % 2) * 0.284 + i * 0.568;
      let top = new M(d.tint(d.pick([0x99938c, 0x908c85, 0x999590, 0x948e89]), 0.039), 0.0224);
      face(new V(x, y, plazaTop), X.scale(0.561), Y.scale(0.404), duplicate(top));
    }
  }
  for (let j = 0; j < 8; j++) {
    let x = 682.773 + j * 1.725;
    B(x, -173.112, 0.009, x + 1.716, -172.539, 0.623, duplicate(polished));
    B(x - 0.001, -173.127, 0.619, x + 1.718, -172.526, bench, stone);
  }
  B(704.72, -181.856, 0.09, 707.37, -181.096, 0.911, duplicate(polished));
  B(704.612, -181.9, 0.079, 707.47, -181.008, 0.211, new M(0x4c4945));
  label('Temerty Plaza', new V(706.062, -181.086, 0.574), X.scale(-1), 2.071, 0.197, 0.014, new M(0xefeddf, 0.19));
  for (let x of [686.872, 696.956]) {
    let y = -171.998;
    pole(x, y, 0.17, 0.354, 0.123, duplicate(dark), 10);
    rod(new V(x, y, 0.329), new V(x, y, 4.631), 0.072, duplicate(dark), 10, 0.043);
    rod(new V(x, y, 4.511), new V(x, y - 1.36, 4.511), 0.039, duplicate(brushed), 9);
    rod(new V(x, y, 4.014), new V(x, y - 0.862, 4.519), 0.02, duplicate(brushed), 7);
    B(x - 0.229, y - 1.631, 4.44, x + 0.229, y - 0.974, 4.553, duplicate(dark));
    B(x - 0.194, y - 1.597, 4.407, x + 0.194, y - 1.018, 4.447, new M(0xffedc6, 1.631));
    emitter(new V(x, y - 1.312, 4.362), 12.4, 48, 0xffd69a, 1);
    block(x - 0.108, y - 0.108, x + 0.108, y + 0.108);
  }
  for (let x of [652.771, 656.92, 660.81, 664.571]) {
    pole(x, -174.321, 0.123, 1.176, 0.078, duplicate(brushed), 10);
    pole(x, -174.321, 0.997, 1.029, 0.081, duplicate(dark), 10);
    pole(x, -174.321, 0.166, 0.211, 0.106, duplicate(dark), 10);
  }
  B(728.347, -199.52, 4.557, 758.236, -187.796, 4.849, stone);
  for (let x of [732.22, 739.615, 747.051, 754.433]) {
    B(x - 0.457, -199.119, 0.042, x + 0.457, -198.18, 4.679, duplicate(polished));
    B(x - 0.083, -196.052, 4.505, x + 0.084, -194.051, 4.584, duplicate(brushed));
    B(x - 0.057, -196.014, 4.498, x + 0.053, -194.091, 4.531, new M(0xebdfc3, 1.54));
    emitter(new V(x, -195.03, 4.38), 8.1, 18.4, 0xffdfae, 5);
    if (x < 745) {
      continue;
    }
    B(x - 0.426, -188.911, 0.042, x + 0.426, -187.93, 4.683, stone);
  }
  for (let i = 0; i < 7; i++) {
    let x = 745.231 + i * 1.889;
    B(x, -189.017, 0.31, x + 1.892, -188.933, 4.558, new M(0x384b49, 0.421));
    B(x, -189.121, 0.277, x + 0.073, -188.914, 4.471, duplicate(dark));
    B(x, -189.101, 2.57, x + 1.941, -188.87, 2.684, duplicate(dark));
    B(x, -189.132, 0.163, x + 1.919, -188.89, 0.305, duplicate(brushed));
  }
}
