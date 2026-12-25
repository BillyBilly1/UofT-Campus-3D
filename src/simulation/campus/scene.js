import { standCollision } from './grandstand.js';
import { onDeck, rail } from './bridge.js';
import { collides } from '../barriers.js';
import { Spawn } from './coordinates.js';
import { clamp } from '../../engine/geometry/math.js';
import { walkY, axis, huron, george } from './plan.js';
import { seatPaving, vestibule, north, garden } from './site-levels.js';
import { walkable } from './north-walk.js';
import { ground, finalized } from './trail-grade.js';
import { accessible } from './paths.js';

// Number keys progress west to east. The opening view follows clip 163
// just east of the concrete forecourt in front of New College.
export const starts = [
  new Spawn(188.44, -7.57, 7, 2),
  new Spawn(18.8, -8.42, 20, 5),
  new Spawn(127.2, -7.05, 34, 2),
  new Spawn(254.42, -8.34, 7, -1),
  new Spawn(331.53, 1.49, 0, 3),
  new Spawn(454.8, 2.22, 177, 3),
];

export const detailsViews = [
  new Spawn(48.11, 3.1, 79, 9),
  new Spawn(178.4, -4.49, -68, 20),
  new Spawn(284.4, -8.8, 152, 3),
  new Spawn(430.05, 3.7, 63, 11),
];

export const routeBegin = 8.05;

export const routeEnd = 455.0;

export function easeBand(x, lo, hi) {
  let t = clamp((x - lo) / (hi - lo), 0, 1);
  return t * t * (3 - 2 * t);
}

export function walkLine(x, side) {
  let y = walkY(x, side);
  let k = easeBand(x, 118, 130) - easeBand(x, 159, 170);
  y += (side * (side > 0 ? 10.1 : 7) - y) * k;
  let entry = side > 0 ? 7.9 : -7.75;
  let n = easeBand(x, 302, 311);
  y += (entry - y) * n;
  y += (axis(x) + 2.1 - y) * easeBand(x, 311, 327);
  return y;
}

export function routeY(x) {
  return walkLine(x, -1);
}

// A pedestrian looks into the upcoming side streets, then back at the path.
// This is an offset to the player's own yaw and pitch. Turning the mouse
// during a guided walk therefore keeps the adjusted framing.
export function streetView(x) {
  let yaw = 57.29578 * Math.atan2(routeY(x + 4.1) - routeY(x - 0.65), 4.75);
  let pitch = 0;
  let look = (start, end, angle, tilt, lead) => {
    let w = easeBand(x, start, start + lead) - easeBand(x, end - lead, end);
    yaw += angle * w;
    pitch += tilt * w;
  };
  look(19, 43, 19, 7, 8);
  look(58, 81, -26, 8, 7);
  look(91, 104, 2, -10, 5);
  look(112, 139, 27, 5, 9);
  look(141, 155, 51, 2, 6.8);
  look(159, 181, -43, 16, 8);
  look(182, 195, 20, 7, 5);
  look(196, 215, -32, 10, 7);
  look(222, 242, 6, -9, 9);
  look(245, 264, 30, 3, 8);
  look(275, 292, -29, 9, 7);
  look(294, 309, 25, 6, 7);
  look(328, 347, -22, 8, 7);
  look(353, 369, 31, 5, 7);
  look(377, 392, -12, -6, 6);
  look(399, 417, -26, 11, 7);
  look(422, 443, 36, 13, 9);
  return new Spawn(x, routeY(x), yaw, pitch);
}

export function playable(x, y) {
  // The build retains the authored grades, fills accessible terrain between
  // paths and removes the actual wall planes. Only the generator needs the
  // former footprint tests as a fallback for streets with analytical grades.
  if (finalized) return ground(x, y) !== 0;
  if (seatPaving(x, y) || vestibule(x, y) || north(x, y) || garden(x, y) > 0) {
    return true;
  }
  if (Math.abs(x - 797) < 3.6 && y > 615 && y < 619) {
    return true;
  }
  if (walkable(x, y)) {
    return true;
  }
  if (ground(x, y)) {
    return true;
  }
  if (accessible(x, y)) {
    return true;
  }
  if (Math.abs(x - 209.453) < 0.908 && y > -16.862 && y < -13.245) {
    return true;
  }
  if (x > 226.44 && x < 233.468 && y > -16.366 && y < -13.026) {
    return true;
  }
  if (x > 472.07 && x < 485.91 && y > 117.43 && y < 124.09) {
    return true;
  }
  if (x > 485.82 && x < 549.234 && y > 119.129 && y < 123.092) {
    return true;
  }
  if (x > 531.94 && x < 535.04 && y > 147.78 && y < 203.38) {
    return true;
  }
  if (x > 535 && x < 545.81 && ((y > 183.97 && y < 187.63) || (y > 147.71 && y < 150.432))) {
    return true;
  }
  if (x > 545.21 && x < 556.672 && y > 109.74 && y < 203.38) {
    return true;
  }
  if (x > 423.11 && x < 435.97 && y > 68.381 && y < 73.332) {
    return true;
  }
  if (x > 437 && x < 446.099 && y > 73.565 && y < 110.73) {
    return true;
  }
  if (x > 445.98 && x < 472.173 && y > 58 && y < 119.772) {
    return true;
  }
  if (x > 471.9 && x < 482.47 && y > 87.49 && y < 119.772) {
    return true;
  }
  if (x > 127.7 && x < 161.48 && y > -52.7 && y < 54.8) {
    return true;
  }
  if (x > 445.918 && x < 455.9 && y > 9.8 && y < 58.8) {
    return true;
  }
  if (x > 423.143 && x < 445.945 && y > 10.81 && y < 29.18) {
    return true;
  }
  if (x > 451.01 && x < 454.19 && y > -34.2 && y < 1) {
    return true;
  }
  if (x > 454.16 && x < 472.28 && y > -34.2 && y < 58.8) {
    return true;
  }
  if (x > 471 && x < 480.49 && ((y > 36.15 && y < 51.1) || (y > -8.978 && y < -3.18))) {
    return true;
  }
  if (x > 480.39 && x < 491.29 && y > 42.27 && y < 45.33) {
    return true;
  }
  if (x > -7.64 && x < 5.1 && Math.abs(y) < 22.15) {
    return true;
  }
  if (x < -5 || x > 472.28) {
    return false;
  }
  if (x > 174.575 && x < 184.527 && y > -23.391 && y < -13.917) {
    return true;
  }
  if (x > 161 && x < 191 && y > -19.3 && y < 14) {
    return true;
  }
  if (x > 261.4 && x < 270.1 && y > 9.12 && y < 29.74) {
    return true;
  }
  if (x > 294.1 && x < 314.74 && y > 9.12 && y < 36.08) {
    return true;
  }
  if (x > 230.13 && x < 262.62 && y > 9.12 && y < 20.826) {
    return true;
  }
  if (x > 291.2 && x < 314.1 && y < -9.14 && y > -22.84) {
    return true;
  }
  if (x > 314 && x < 331 && y > -21 && y < 21) {
    return true;
  }
  let span = x > 127 && x <= 161 ? 29 : Math.abs(x - huron) < 8.3 || Math.abs(x - george) < 10.3 ? 21 : 14.45;
  return Math.abs(y - axis(x)) < span;
}

export function blocked(x, y, boxes, previous) {
  if (x > 690.96 && x < 710 && y > 449.95 && y < 602.39) {
    const test = standCollision(x, y, previous);
    if (test !== null) return test;
  }
  if (rail(x, y, previous)) return true;
  if (onDeck(x, y, previous)) return false;
  if (!playable(x, y)) {
    return true;
  }
  return collides(x, y, boxes);
}
