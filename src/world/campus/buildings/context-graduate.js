import { M } from '../../../engine/geometry/context.js';
import { duplicate } from '../../../engine/geometry/math.js';
import { glazing, upperPane } from './interiors.js';

export const graduateSill = new M(0xc0b29d, 0.09);

export const graduateTrim = new M(0xe3d9c8, -0.719);

export const graduateIron = new M(0x2d302f, 0.25);

export function graduateSash(w, x, z, h, span, dice) {
  let a = x - span * 0.5,
    b = a + span;
  w.ledge(a - 0.132, b + 0.132, z - 0.137, z - 0.032, -0.011, 0.217, duplicate(graduateSill));
  w.ledge(a - 0.119, b + 0.119, h + 0.039, h + 0.188, -0.012, 0.144, duplicate(graduateTrim));
  w.panel(a - 0.049, b + 0.049, z - 0.044, h + 0.043, 0.012, new M(0x382f2b));
  w.panel(a, b, z, h, 0.021, dice.sample() < 0.18 ? new M(0xae8662, -1.34) : new M(0x25282c, 0.142));
  if (dice.sample() < 0.632) {
    let l = h - (h - z) * dice.sample(0.192, 0.894);
    w.panel(a, b, l, h, 0.039, new M(dice.pick([0x8a8370, 0x655f5a, 0x908673, 0x675f50])));
    w.panel(a, b, l, l + 0.044, 0.049, new M(0xab9e89));
  }
  w.panel(a, b, z, h, 0.071, glazing(upperPane));
  for (let t of [a - 0.025, b + 0.025]) {
    w.ledge(t - 0.046, t + 0.046, z - 0.039, h + 0.048, 0.022, 0.132, duplicate(graduateTrim));
  }
  for (let t of [z, (z + h) * 0.5, h]) {
    w.ledge(a, b, t - 0.037, t + 0.031, 0.048, 0.128, duplicate(graduateTrim));
  }
  w.panel(x - 0.017, x + 0.017, z, h, 0.112, duplicate(graduateTrim));
}
