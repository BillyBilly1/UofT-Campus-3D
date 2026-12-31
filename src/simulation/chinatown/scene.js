import {level478} from '../harmony-well.js';
import {dundasLevel} from '../dundas-entrances.js';
import {huronLevel} from '../huron-entrances.js';
import {vintageLevel} from '../kensington-heritage.js';
import {churchCourt} from '../darcy-church.js';
import {peterHeight} from '../../world/chinatown/spadina-south/peter20-plan.js';
import {porchHeight} from '../darcy-terrace.js';
import {east,north} from '../spadina-origin.js';
import { marketRowGrade } from '../../world/chinatown/spadina-south/market-row-site.js';
import { garmentZone, garmentEnd, queenEastLimit } from '../spadina.js';
import { southGrade } from './queen-stops.js';
import { transitGrade } from './spadina-stop.js';
import { rearHeight, larchGrade } from './service.js';
import { threshold } from './thresholds.js';
import { collides } from '../barriers.js';
import { Spawn } from './coordinates.js';
import { V, clamp } from '../../engine/geometry/math.js';

export const starts = [
  new Spawn(67.35, 2.68, -5, 2),
  new Spawn(17, -14, 60, 10),
  new Spawn(45.5, 2.19, -9, 4),
  new Spawn(87.6, 2.48, -10, 2),
  new Spawn(108.2, 2.45, -10, 2),
  new Spawn(135, -13.77, 143, 3),
];

// Street-level reference views, without changing the six export cameras.
export const detailsViews = [
  new Spawn(66.3, 2.4, 1, -4),
  new Spawn(72.1, 2.7, -4, -6),
  new Spawn(114.4, 2.29, 5, -6),
  new Spawn(92.5, 2.66, -10, -9),
];

export const radius = 1.64;

export const span = 134.2 / 41;

export const depth = 3.585;

export const warningFront = 0.218;

export const warningBack = 0.776;

export const warningEnd = 2.34;

export const covers = [
  new V(24, 2.21, 0.1465),
  new V(57, 3.13, 0.1465),
  new V(108.93, 3.03, 0.1465),
  new V(14.41, 3.065, 0.1465),
];

export const valves = [43.21, 62.6, 88.27, 97.87, 120.9, 136.7];

// Centre of the bearing area of a shoe, including the low cast-iron treads.
export function ironRise(x, y) {
  if (y < 1.76 || y > 3.6) {
    return 0;
  }
  for (let p of covers) {
    if (Math.abs(x - p.x) < 0.47) {
      return 0.0035 * clamp((0.46 - Math.hypot(x - p.x, y - p.y)) / 0.13, 0, 1);
    }
  }
  if (Math.abs(y - 2.9) < 0.21) {
    for (let t of valves) {
      if (Math.abs(x - t) < 0.24) {
        return 0.003 * clamp((0.23 - Math.hypot(x - t, y - 2.9)) / 0.117, 0, 1);
      }
    }
  }
  return 0;
}

export function inward(a, b) {
  return radius - Math.hypot(Math.max(0, radius - a), Math.max(0, radius - b));
}

export function ramp(a, b, q) {
  let taper = (d, edge) => {
    let landing = 2.62;
    let t = clamp((d - landing) / (edge - landing - 0.105), 0, 1);
    return t * t * (3 - 2 * t);
  };
  let rise = clamp((q - 0.036) / 1.5, 0, 1);
  return 0.145 - 0.133 * (1 - rise) * (1 - Math.max(taper(a, span), taper(b, depth)));
}

export function warning(a, b, q) {
  return (
    q > warningFront &&
    q < warningBack &&
    Math.max(a, b) < warningEnd &&
    (a >= radius || radius - b < 1.30323 * (radius - a))
  );
}

export function height(x, y, smooth) {
  let a = x >= 160.5 ? x - 160.5 : Math.min(x - 11.8, 146 - x),
    b = Math.max(y - 1.02, -12 - y);
  if (x < 10 || (x > 149 && x < 160.5)) {
    a = Math.max(-21 - x, x - 160.5);
    return 0.145 * clamp(Math.min(a, b) * 5, 0, 1);
  }
  if (Math.min(a, b) <= 0) {
    return 0;
  }
  let q = Math.min(a, b),
    z = 0.145;
  if (a < span && b < depth) {
    q = inward(a, b);
    if (q < 0) {
      return 0;
    }
    z = ramp(a, b, q);
    if (!smooth && warning(a, b, q)) {
      z += 0.005;
    }
  }
  return smooth ? z * Math.min(1, 5 * q) : z;
}

// A rolling shoe can meet a lip or the first row of studs just before
// its support point enters the landing. Round that transition over 50 mm.
export function contact(x, y, dome = 0.0055) {
  let a = x >= 160.5 ? x - 160.5 : Math.min(x - 11.8, 146 - x),
    b = Math.max(y - 1.02, -12 - y);
  if (a >= span || b >= depth) {
    return height(x, y, false);
  }
  let q = inward(a, b);
  let t = clamp((q + 0.05) / 0.06, 0, 1);
  let rise = ramp(a, b, q) * t * t * (3 - 2 * t);
  if (Math.max(a, b) > warningEnd + 0.03) {
    return rise;
  }
  let edge = Math.min(
    q - warningFront,
    warningBack - q,
    warningEnd - Math.max(a, b),
    Math.max(a - radius, 1.30323 * (radius - a) - (radius - b)),
  );
  return rise + dome * clamp((edge + 0.03) / 0.04, 0, 1);
}

import {huronHeight} from './huron-levels.js';
export function surface(x, y) {
  const split=level478(x,y); if(split!==undefined)return split;
  const kitchen=dundasLevel(x,y); if(kitchen!==undefined)return kitchen;
  const stair=huronLevel(x,y);
  if(stair!==undefined)return stair;
  const vintage=vintageLevel(x,y);
  if(vintage!==undefined)return vintage;
  // 101 Huron is a shared parcel. Only the garden and front path
  // overlap the author preview. Its older Huron lane has a different
  // extent from the public walk in the fully assembled district.
  if(x>=churchCourt.l && x<=churchCourt.r && y>=churchCourt.b && y<=churchCourt.t)
    return .145;
  if(x>387-east && x<394-east && y>=-844-north && y<=-838-north){
    const z=porchHeight(x+east,y+north);
    if(z!==undefined)return z;
  }
  if (x >= 232 && x < 234.32 && y > -566.3 && y < -558.05) {
    const landing = peterHeight(x,y);
    if (landing) return landing;
  }
  if (x < -152.17 && y >= -2.05 && y <= 60) return marketRowGrade(x, y);
  if(x>=162.55&&x<166&&y>=29.61&&y<48.92) {
    const z=huronHeight(x,y);
    if(z!==undefined)return z;
  }
  const lane = larchGrade(x,y);
  if (lane != null) return lane;
  if (garmentZone(x,y)) return southGrade(x,y);
  if (x< -162.55 && y< -12 && y> -13.64) {
    const driveway=clamp(x< -215?Math.min(x+238.88,-224.84-x)/.63:Math.min(x+174.45,-165.75-x)/.66,0,1);
    const curb=clamp((-12-y)/.2,0,1), apron=clamp((-12-y)/1.64,0,1);
    return .145*(curb*(1-driveway)+apron*driveway);
  }
  if (x < 0.2) {
    const track = transitGrade(x, y);
    if (track !== null) return track;
  }
  const step = threshold(x, y);
  if (step !== null) return step;
  const rear = rearHeight(x, y);
  if (rear !== null) return rear;
  if (y >= 4.23 && x >= 146.22 && x <= 160.5) {
    return 0.008 + 0.113 * clamp((y - 4.23) / 1.77, 0, 1);
  }
  if (y < -17.22 && x > 146.5 && x < 163.5) {
    return x > 160.5 ? 0.145 : 0;
  }
  return height(x, y, true);
}

// Outer edge of the modelled district. Back lanes and forecourts use the
// same test as the main street, with no hand-drawn permissions inside it.
export const boundary = { left: -289, right: queenEastLimit, bottom: garmentEnd, top: 149 };
// Follow the 547 Dundas corner, east back lane and two rows of D'Arcy.
// Limits in this file are always in the Dundas frame.
export const westEdge = y =>
  y < -2.15 ? -253.5 : y < 38.43 ? -274.09 :
    y < 60 ? ((y>31.91&&y<38.62)||(y>51.14&&y<57.29)?-169.04:-168.26) :
    y < 96 ? -171.5 : y <=112 ? -165.17 : -155;
export const eastEdge = y => y>=41 ? 259 : 218;
export function blocked(x, y, boxes) {
  if (x < boundary.left || x > boundary.right || y < boundary.bottom || y > boundary.top) return true;
  if (((x< -224 || x>259) && y<= -75 || y< -680) && !garmentZone(x,y)) return true;
  if (y > -75 && (x < westEdge(y) || x > eastEdge(y))) return true;
  if (y > 112 && x < 150) return true;
  return collides(x, y, boxes);
}
