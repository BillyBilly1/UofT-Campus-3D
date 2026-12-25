import { clamp } from '../../engine/geometry/math.js';

export const first = 68;

export const Rest = 0;

export const StandUp = 1;

export const Phone = 2;

export const Talk = 3;

export const Listen = 4;

export const PairA = 5;

export const PairB = 6;

export const Wait = 7;

export class Visitor {
  constructor(x = 0, y = 0, yaw = 0, hours = 0) {
    this.x = x;
    this.y = y;
    this.yaw = yaw;
    this.hours = hours;
  }
}

export const visitors = [
  new Visitor(693.89, -172.991, -1.306, 7),
  new Visitor(695.041, -172.991, -1.689, 3),
  new Visitor(696.958, -174.182, -2.713, 7),
  new Visitor(687.31, -174.089, -0.23, 3),
  new Visitor(688.621, -174.341, 2.754, 3),
  new Visitor(693.51, -176.482, 0, 5),
  new Visitor(693.31, -177.293, 0, 5),
  new Visitor(699.28, -178.379, 1.497, 1),
];

export const bench = 0.684;

export function sit(role, seconds) {
  if (role == Rest) {
    return 1;
  }
  if (role != StandUp) {
    return 0;
  }
  let cycle = seconds % 38;
  let t = clamp(Math.min(cycle - 10, 29 - cycle) / 1.62, 0, 1);
  return 1 - t * t * (3 - 2 * t);
}

export function pairTime(seconds) {
  return (seconds + 13.4) % 42;
}

export function lean(role, seconds) {
  let t = sit(role, seconds);
  return 0.062 + 0.119 * t + 0.416 * (4 * t * (1 - t)) + (role == Phone ? 0.133 : 0);
}
