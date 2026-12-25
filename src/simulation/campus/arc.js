import { spadina } from './plan.js';
import { clamp, V } from '../../engine/geometry/math.js';
import { Z } from './coordinates.js';

export const startY = -88;

export const centreX = 143.2;

export const crescentCentreY = -186.5;

export const crescentRadius = 66;

export const noseToStart = 15.55 - startY;

export const turn = 1.012;

export class Branch {
  constructor(side) {
    this.x = 0;
    this.rampR = 0;
    this.rampLength = 0;
    this.joinLength = 0;
    this.mid = 0;
    this.ca = 0;
    this.sa = 0;
    {
      this.x = spadina + side * 1.65;
      let a = (this.x - centreX) * side,
        b = startY - crescentCentreY;
      this.ca = Math.cos(turn);
      this.sa = Math.sin(turn);
      this.rampR = (a * this.ca + b * this.sa - crescentRadius) / (1 - this.ca);
      this.rampLength = turn * this.rampR;
      this.joinLength = b * this.ca - (a + this.rampR) * this.sa;
      this.mid = this.rampLength + this.joinLength + crescentRadius * turn;
    }
  }
}

let branchWest;
let branchEast;
export function branch(side) {
  let west = (branchWest ??= new Branch(-1)),
    east = (branchEast ??= new Branch(1));
  return side < 0 ? west : east;
}

export function crescentLength(side) {
  return 2 * branch(side).mid;
}

// Width on the traffic side, measured from the rail centre. The two
// through lanes narrow on entering the one-way section.
export function streetWidth(s) {
  let q = clamp((s - 1) / 26, 0, 1);
  return 12.1 - 3.7 * q * q * (3 - 2 * q);
}

export class Basis {
  constructor(p = new V(), t = new V(), n = new V()) {
    this.p = p;
    this.t = t;
    this.n = n;
  }
}

export function crescentSample(side, distance) {
  let line = branch(side);
  let far = distance > line.mid;
  let s = far ? 2 * line.mid - distance : distance;
  let x = line.x,
    y = startY,
    c = 1,
    h = 0;
  if (s <= 0) {
    y -= s;
  } else {
    if (s < line.rampLength) {
      let theta = s / line.rampR;
      c = Math.cos(theta);
      h = Math.sin(theta);
      x += side * line.rampR * (1 - c);
      y -= line.rampR * h;
    } else {
      if (s < line.rampLength + line.joinLength) {
        c = line.ca;
        h = line.sa;
        let run = s - line.rampLength;
        x += side * (line.rampR * (1 - c) + run * h);
        y -= line.rampR * h + run * c;
      } else {
        let theta = (line.mid - s) / crescentRadius;
        c = Math.cos(theta);
        h = Math.sin(theta);
        x = centreX + side * crescentRadius * c;
        y = crescentCentreY + crescentRadius * h;
      }
    }
  }
  if (far) {
    y = 2 * crescentCentreY - y;
    h = -h;
  }
  return new Basis(new V(x, y, 0), new V(side * h, -c, 0), new V(side * c, h, 0));
}

export function position(side, s, outward = 0, z = 0) {
  let q = crescentSample(side, s);
  return q.p.add(q.n.scale(outward)).add(Z.scale(z));
}

export function tangent(side, s) {
  return crescentSample(side, s).t;
}

// Signed arc length from the stopped nose on the southbound track.
// heading is a unit travel direction in world coordinates.
export function southbound(arc) {
  return position(-1, arc - noseToStart);
}

export function heading(arc) {
  return tangent(-1, arc - noseToStart);
}
