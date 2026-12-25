import { spadina, george } from './plan.js';
import { walkLine, easeBand } from './scene.js';
import { V } from '../../engine/geometry/math.js';
import { campusPath } from './trail.js';

export const tramTrack = spadina - 1.65;

export const platformNose = 15.55;

export function carX(i) {
  return i >= 3 ? george + (i == 3 ? -2.01 : 2.01) : spadina + (i == 0 ? -7.4 : i == 1 ? 7.4 : 10.83);
}

export const northFleet = 9;

export const northEntry = [786, 833, 551, 1014, 996, 625];

export function carY(i) {
  if (i >= northFleet) {
    return northEntry[i - northFleet];
  }
  if (i >= 5) {
    return i == 5 ? 207 : i == 6 ? 275 : i == 7 ? 397 : 549;
  }
  return i == 0 ? 28 : i == 1 ? -17 : i == 2 ? -43 : i == 3 ? 29.74 : -16.87;
}

export function carDir(i) {
  if (i >= 5) {
    return i % 2 ? 1 : -1;
  }
  return i == 0 || i == 3 ? -1 : 1;
}

export const carRun = 475;

export const streetcarRun = 489;

export function routePhase(seconds) {
  return seconds % 59;
}

// A long clearance interval is needed for a pedestrian already on the
// median at the end of the walk phase. Lights 0/1 face Spadina and St George.
export function signal(junction, seconds) {
  let u = routePhase(seconds + 9.5 * junction);
  return u < 25 ? 0 : u < 28 ? 1 : 2;
}

export function canStartCrossing(seconds) {
  let u = routePhase(seconds);
  return u >= 30 && u < 39;
}

export function holdForLight(x, dir, seconds) {
  let line = x > 400 ? george : spadina;
  let gap = x > 400 ? 6.27 : 14.31;
  if (x > 400) {
    seconds += 9.5;
  }
  let next = line - dir * gap;
  return (next - x) * dir > -0.002 && (next - x) * dir < 0.17 && !canStartCrossing(seconds);
}

export function lateral(x, north) {
  return walkLine(x, north ? 1 : -1);
}

// Parameterised from around the two corners of Robert Street onto
// Willcocks, then continuing along the far sidewalk of St George. At the
// ends the walkers leave behind the corners well outside the player area.
export const walkFirst = -73;

// Parameterised from around the two corners of Robert Street onto
// Willcocks, then continuing along the far sidewalk of St George. At the
// ends the walkers leave behind the corners well outside the player area.
export const walkLast = 543;

export const northEnd = 767.2;

export function northPath(i) {
  return i >= 24 || i % 2 == 0;
}

export class WalkSection {
  constructor(p = new V(), d = new V(), margin = 0, pace = 0) {
    this.p = p;
    this.d = d;
    this.margin = margin;
    this.pace = pace;
  }
}

export function track(u, north) {
  let side = north ? 1 : -1;
  let start = -4.756,
    end = 469.946,
    halfPi = 1.570796327;
  if (north && u > 486) {
    let path = campusPath();
    let pavement = (t) => {
      let s = t - 471.3911;
      let p = path.at(s);
      p.x = 471.218 + 0.082 * easeBand(t, 486, 492) + (p.x - 471.3) * easeBand(t, 581, 587);
      p.y += Math.max(0, s - path.length);
      return p;
    };
    let p = pavement(u),
      d = pavement(u + 0.13).sub(pavement(u - 0.13));
    let room = easeBand(u, 486, 492) - easeBand(u, 581, 587);
    return new WalkSection(p.clone(), d.unit(), 0.309 + 0.177 * room + 0.175 * easeBand(u, 588, 601), 1);
  }
  if (u < start || u > end) {
    let east = u > end;
    let r = east ? 1.272 : 1.376,
      sign = east ? 1 : -1;
    let from = east ? end : start,
      distance = (u - from) * sign;
    let a = Math.min(distance / r, halfPi),
      extra = Math.max(0, distance - r * halfPi);
    let sy = east ? 2.1 + side * 0.591 : side * 8.82;
    let x = from + sign * r * Math.sin(a),
      y = sy + side * (r * (1 - Math.cos(a)) + extra);
    let along = new V(Math.cos(a), side * sign * Math.sin(a), 0);
    return new WalkSection(new V(x, y, 0), along.clone(), east ? 0.309 : 0.419, 1);
  }
  let y = (x) => {
    let inset = north ? 0.202 * easeBand(x, 153.6, 157.55) * (1 - easeBand(x, 160, 165.42)) : 0;
    return lateral(x, north) + side * 0.591 * easeBand(x, 310, 325.9) - inset;
  };
  let m = easeBand(u, 307, 324);
  let slope = (y(u + 0.092) - y(u - 0.092)) / 0.184;
  let d = new V(1, slope, 0);
  return new WalkSection(new V(u, y(u), 0), d.unit(), 0.419 - 0.11 * m, 1 / d.len());
}
