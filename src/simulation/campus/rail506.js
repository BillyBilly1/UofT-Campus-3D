import { links } from './plan.js';
import { V } from '../../engine/geometry/math.js';
import { Consist, RailFrame } from './articulation.js';
import { length, axleHalf } from './traffic.js';

// Extend both car lanes onto the Crescent only where Spadina bends.
// On the through section this is the same south/north basis as the rails.
// Centre of the westbound rail pair. Sample the two axles of each powered
// truck separately. Adjacent suspended sections share their hinge centres.
export function collegeY(x) {
  if (x < 96) {
    return -381.28 + (x - 96) * 0.002;
  }
  for (let e of links) {
    if (e[5] == 0 && x <= e[2]) {
      return e[1] + ((x - e[0]) * (e[3] - e[1])) / (e[2] - e[0]);
    }
  }
  return -400.74 + (x - 644.94) * 0.0059;
}

export function westRail(x) {
  let y = (collegeY(x - 1.4) + collegeY(x + 1.4) + 2 * collegeY(x)) * 0.25;
  let n = new V(collegeY(x - 2) - collegeY(x + 2), 4, 0).unit();
  return new V(x, y, 0.025).add(n.scale(1.65));
}

export function westbound(x) {
  let train = new Consist(0);
  for (let i of [0, 2, 4]) {
    let b = i == 0 ? 4.97 : i == 2 ? length * 0.5 : length - 4.97,
      q = x;
    for (let k = 0; k < 2; k++) {
      let d = collegeY(q + b) - collegeY(x);
      q = x + Math.sqrt(Math.max(0.1, b * b - d * d)) - b;
    }
    let a = westRail(q + b - axleHalf),
      r = westRail(q + b + axleHalf);
    train.body[i] = RailFrame.aligned(r.sub(a).unit(), a.add(r).scale(0.5), b);
  }
  train.connect();
  return train;
}
