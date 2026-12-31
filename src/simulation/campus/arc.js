import {danielsBank} from './heritage-levels.js';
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

// Invert the same monotone curve the rail sweeps use. Include the poured
// curbs, outer lanes and walk. Preserve grading inside the island.
export function crescentRoadHeight(x,y) {
  const side=x<spadina?-1:1;
  let l=0,r=crescentLength(side);
  for(let k=0;k<14;k++){
    const m=(l+r)*.5;
    const {p,t}=crescentSample(side,m);
    if((x-p.x)*t.x+(y-p.y)*t.y>0)l=m;
    else r=m;
  }
  const {p,n}=crescentSample(side,(l+r)*.5);
  const d=(x-p.x)*n.x+(y-p.y)*n.y;
  if(d< -1.65){
    if(y>=-164 && y<=-124 && Math.abs(x-spadina)>32 && d> -8){
      // The grassy slope is swept horizontally from the inside curb,
      // not from the centreline. Stay outside the studio walk.
      l=0;r=branch(side).mid;
      for(let k=0;k<14;k++){
        const m=(l+r)*.5;
        if(position(side,m,-1.65).y>y)l=m;
        else r=m;
      }
      const edge=position(side,(l+r)*.5,-1.65).x;
      const f=clamp((x-edge)/(spadina-edge),0,1);
      const z=.119+danielsBank(x,y)*Math.min(1,f*5.6);
      if(f<.18)return z;
    }
    return;
  }
  const width=streetWidth((l+r)*.5);
  if(d>width+2.15){
    // Beyond the outer sidewalk the verge drops from .126 to .088
    // across a 23 m strip. Stop at the edge of the old road survey.
    if((y> -112||y< -261) && side>0 && d<width+7.5)
      return .126-.038*(d-width-2.15)/23;
    return;
  }
  if(d>=width)return .145;
  if(d>1.54)return .002;
  return d< -1.485?.119:d>1.35?.114:.012;
}
