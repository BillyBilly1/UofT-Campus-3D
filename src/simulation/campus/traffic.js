import { bodyRadius } from '../barriers.js';
import { centreX, crescentCentreY, crescentRadius, crescentSample, noseToStart, startY } from './arc.js';
import {firstWalker as streetEnd} from '../chinatown/traffic.js';
import { signalStops, scramblePhase } from './bloor-road.js';
import { pivot as trinityPivot, halfLeaf as trinityLeaf, quadPivot, quadLeaf } from './trinity.js';
import { pivotLine, vestibuleAxis, leaf } from './gerstein.js';
import { CollegeEntrance, visitorsLeaf, visitorsOrigin, visitorsRight } from './college-entry.js';
import { duplicate, V, clamp, copySign, resize } from '../../engine/geometry/math.js';
import {
  lateral as _lateral,
  walkLast,
  walkFirst,
  signal as _signal,
  routePhase,
  carY,
  carDir,
  platformNose,
  tramTrack,
  streetcarRun,
  northFleet,
  carX,
  carRun,
  northPath,
  northEnd,
  track,
  holdForLight,
} from './mobility.js';
import {
  first,
  Rest,
  Phone,
  PairA,
  PairB,
  visitors,
  pairTime,
  sit as _sit,
  Talk,
  Listen,
  StandUp,
  bench,
  lean,
  Wait,
} from './plaza-life.js';
import { npcEnabled } from '../config.js';
import { entrance, plazaTop, pivot as _pivot, halfLeaf } from './site-levels.js';
import { westRail, westbound } from './rail506.js';
import { easeBand } from './scene.js';
import { roadPose, Consist } from './articulation.js';
import { trips, runs } from './crowd.js';
import { Z, Y as _Y, Collider } from './coordinates.js';
import { surface } from './grade.js';
import { grade } from './paths.js';
import { campusPath } from './trail.js';
import { supports, pedestrianModels, surfaceAt, iron, rims } from './foot-contacts.js';

export const noseX = 103.91;

export const length = 30.186;

export const halfWidth = 1.27;

export const centreY = -3.96;

export const gap = 0.507;

export const axleHalf = 0.91;

// Bodies 1, 3 and 5 ride on trucks. The other two have double doors.
export const hinges = [6.802, 12.519, length - 12.519, length - 6.802];

export const jointsPerPerson = 12;

export class Walker {
  constructor(x = 0, y = 0, speed = 0, coat = 0, pants = 0, style = 0) {
    this.x = x;
    this.y = y;
    this.speed = speed;
    this.coat = coat;
    this.pants = pants;
    this.style = style;
  }
}

export function armOffset(i, w) {
  let loose = w.style == 7 || w.style == 5 || w.style == 3 || w.style == 6;
  return 0.208 + 0.005 * (i % 3) + 0.004 * Math.trunc(loose);
}

// Keep the two sidewalks independent; the crossing at Huron remains open.
export const standardWalkers = [
  new Walker(25.5, 2.73, 1.22, 0x6c3934, 0x24232a, 3),
  new Walker(39.7, 3.26, -1.33, 0x404954, 0x202028, 5),
  new Walker(55, 2.26, 1.16, 0xb79367, 0x192338, 1),
  new Walker(85.2, 3.12, -1.27, 0x842632, 0x202333, 7),
  new Walker(99.6, 2.18, 1.19, 0x27353c, 0x414349, 2),
  new Walker(128, 3.26, -1.13, 0xdac6a8, 0x30364a, 6),
  new Walker(21.5, -13.95, -1.12, 0xb4743c, 0x484035, 6),
  new Walker(23, -13.86, -1.12, 0x202629, 0x394c66, 3),
  new Walker(49.3, -13.21, 1.29, 0xbeb9ae, 0x191c22, 4),
  new Walker(66, -13.94, -1.17, 0x27404c, 0x221e21, 5),
  new Walker(76.7, -13.22, 1.36, 0x7a2e2c, 0x3d4856, 2),
  new Walker(90.1, -13.78, -1.22, 0xb3a488, 0x343e49, 2),
  new Walker(91.8, -13.94, -1.22, 0x2b3033, 0x27272b, 7),
  new Walker(121.1, -13.36, 1.09, 0x55674c, 0x443731, 3),
  new Walker(151.8, -13.97, -1.12, 0xaba191, 0x413b38, 4),
  new Walker(164, -13.32, 1.23, 0x3f3942, 0x283844, 7),
  new Walker(16.9, 3.43, -1.07, 0xc1b69d, 0x443339, 6),
  new Walker(18.4, 3.32, -1.07, 0x386061, 0x252331, 7),
  new Walker(47.6, 3.25, -1.26, 0x4a2729, 0x31323c, 1),
  new Walker(82.2, 2.23, 1.25, 0x6c755b, 0x242936, 6),
  new Walker(94.4, 3.13, -1.19, 0x293542, 0x535459, 4),
  new Walker(109, 2.97, -1.32, 0xe6d7bc, 0x433433, 2),
  new Walker(135.6, 2.23, 1.31, 0x275165, 0x283436, 5),
  new Walker(158.9, 3.33, -1.28, 0x834127, 0x302e35, 3),
];

export const walkers = (() => {
  let result = Array.from({ length: 76 }, () => new Walker());
  let X = [
    19, 42, 72, 87, 106, 173, 197, 212, 228, 257, 287, 298, 344, 378, 411, 436, 33, 56, 100, 181, 214, 263, 355, 395,
  ];
  for (let i = 0; i < standardWalkers.length; ++i) {
    let a = duplicate(standardWalkers[i]);
    a.x = X[i];
    a.y = _lateral(a.x, i % 2 == 0);
    result[i] = a;
  }
  result[24] = new Walker(471.2, 87.2, -1.26, 0xa7b4b6, 0x393a3b, 2);
  result[25] = new Walker(477.3, 120.2, 1.18, 0x712731, 0x27232e, 4);
  result[26] = new Walker(506.2, 121.4, -1.29, 0x456279, 0x2c3239, 6);
  result[27] = new Walker(540.5, 120.8, -1.12, 0xdbc7a3, 0x414141, 1);
  result[28] = new Walker(547.2, 157.7, 1.24, 0x393634, 0x435161, 7);
  for (let j = 30; j < result.length; j++) {
    let w = duplicate(standardWalkers[(j - 30) % standardWalkers.length]);
    w.speed = Math.abs(w.speed);
    w.x = 0;
    w.y = 0;
    result[j] = w;
  }
  result[first + Rest].coat = 0x86513d;
  result[first + Phone].coat = 0x224d57;
  result[first + PairA].coat = 0x79546a;
  result[first + PairB].coat = 0x2c4151;
  result[29] = new Walker(547.2, 187.1, -1.18, 0x695484, 0x2b312f, 3);
  return result;
})();

export const pedestrianLoop = walkLast - walkFirst;

export const activeWalkers = npcEnabled ? walkers.length : 0;

export function wrapStreet(x, left, span) {
  let u = (x - left) / span;
  return left + (u - Math.floor(u)) * span;
}

export const trafficCars = 15;

export const firstWheel = 2 + trafficCars;

export const firstDoor = firstWheel + 2 * trafficCars;

export const firstCarlton = firstDoor + 18;

export const firstEntry = firstCarlton + 19;

export const firstCollege = firstEntry + 2;
export const firstVisitors = firstCollege + 2;
export const firstGerstein = firstVisitors + 2;
export const firstTrinity = firstGerstein + 2;
export const firstQuad = firstTrinity + 2;
export const firstMarket = firstQuad + 2;
export const firstWalker = firstMarket + streetEnd - 1;

// A rigid transform stated as a local Y-axis rotation and world translation.
export class Motion {
  constructor(c = 1, s = 0, t = new V()) {
    this.c = c;
    this.s = s;
    this.t = t;
  }
  rotate(a) {
    return new V(this.c * a.x + this.s * a.z, a.y, this.c * a.z - this.s * a.x);
  }
  apply(a) {
    return this.rotate(a.clone()).add(this.t.clone());
  }
}

// Walking uses a disc against the same segmented boxes as the visible
// coach and car poses. In a bend the nose, tail and door sections sweep
// different paths. A single centreline rectangle misses the outside rear.
function body(boxes, point, p, w, h) {
  if (boxes) {
    boxes.push(new Collider(p.x - w, p.y - h, p.x + w, p.y + h));
    return false;
  }
  const dx = Math.max(0, Math.abs(point.x - p.x) - w);
  const dy = Math.max(0, Math.abs(point.y - p.y) - h);
  return dx * dx + dy * dy < bodyRadius * bodyRadius;
}
function coaches(train, boxes, point) {
  for (let j = 0; j < 5; j++) {
    const a = j ? hinges[j - 1] : 0, b = j === 4 ? length : hinges[j];
    const d = (b - a) / 10, f = train.body[j];
    const w = Math.abs(f.x.x) * halfWidth + Math.abs(f.y.x) * d;
    const h = Math.abs(f.x.y) * halfWidth + Math.abs(f.y.y) * d;
    for (let k = 0; k < 5; k++) {
      if (body(boxes, point, f.along(a + (2 * k + 1) * d), w, h)) return true;
    }
  }
  return false;
}
function sedan(f, boxes, point) {
  const w = Math.abs(f.t.y) * 1.06 + Math.abs(f.t.x) * .79;
  const h = Math.abs(f.t.x) * 1.06 + Math.abs(f.t.y) * .79;
  for (let k = -1; k <= 1; k++) {
    if (body(boxes, point, f.p.add(f.t.scale(k * 1.574)), w, h)) return true;
  }
  return false;
}

// Skip curve sampling outside the Crescent and its approaches. The
// buffer includes a full train plus the straight braking approach.
function nearBend(p) {
  const reach = length + 6;
  return Math.abs(p.x - centreX) < crescentRadius + reach &&
    Math.abs(p.y - crescentCentreY) < startY - crescentCentreY + 30 + reach;
}

// On Spadina Crescent the station is an arc length. Project the player
// onto that same curve to get a signed braking distance in travel order.
// The final footprint check below also covers side sweep and loop joins.
function bendGap(point, station, car, traffic) {
  let clear = projectGap(point, station, car);
  if (traffic.started) {
    for (const p of traffic.roots) clear = Math.min(clear, projectGap(p, station, car));
  }
  return clear;
}
function projectGap(point, station, car) {
  if (!nearBend(point)) return Infinity;
  const rail = car < 0, dir = rail ? 1 : carDir(car);
  let s = station;
  for (let i = 0; i < 5; i++) {
    const f = rail ? crescentSample(-1, s - noseToStart) : roadPose(car, s);
    const x = point.x - f.p.x, y = point.y - f.p.y;
    if (x * x + y * y > 36 * 36) return Infinity;
    const along = x * f.t.x + y * f.t.y;
    if (Math.abs(along) < .01 || i === 4) {
      if (Math.abs(x * f.t.y - y * f.t.x) > (rail ? halfWidth + .51 : 1.55)) return Infinity;
      const ahead = dir * (s - station) + along - (rail ? 0 : 2.38);
      return ahead < -.2 ? Infinity : ahead - (rail ? 1.81 : 1.33);
    }
    s += dir * along;
  }
  return Infinity;
}

function trainNear(point, station, west) {
  if (west) return Math.abs(point.x - station - length / 2) < length / 2 + 3 &&
    Math.abs(point.y - westRail(point.x).y) < 4;
  if (station < noseToStart) return Math.abs(point.x - tramTrack) < 3 &&
    Math.abs(point.y - (platformNose - station + length / 2)) < length / 2 + 3;
  if (!nearBend(point)) return false;
  const q = crescentSample(-1, station - noseToStart).p;
  return Math.abs(point.x - q.x) < length + 4 && Math.abs(point.y - q.y) < length + 4;
}
function trainConflict(point, from, to, west) {
  if (from === to || !trainNear(point, to, west)) return false;
  const next = west ? westbound(to) : new Consist(to);
  if (!coaches(next, null, point)) return false;
  // A restored pose may already be inside the hull. Do not pin the
  // vehicle there forever. Its existing overlap must be able to clear.
  return !trainNear(point, from, west) || !coaches(west ? westbound(from) : new Consist(from), null, point);
}
function carConflict(point, car, from, to) {
  if (from === to) return false;
  if (car >= 5) {
    if (Math.abs(point.x - to) > 5) return false;
  } else if (car >= 3 || to >= startY) {
    if (Math.abs(point.y - to) > 4) return false;
  } else if (!nearBend(point)) return false;
  const f = roadPose(car, to);
  if (Math.abs(point.x - f.p.x) > 4 || Math.abs(point.y - f.p.y) > 4) return false;
  return sedan(f, null, point) && !sedan(roadPose(car, from), null, point);
}

export class Traffic {
  college = new CollegeEntrance();
  trinity = new CollegeEntrance(trinityPivot, new V(1, 0), trinityLeaf);
  quadEntry = new CollegeEntrance(quadPivot, new V(1, 0), quadLeaf);
  gerstein = new CollegeEntrance(pivotLine, vestibuleAxis, leaf);
  visitorsEntry = new CollegeEntrance(visitorsOrigin, visitorsRight, visitorsLeaf);
  constructor(
    transforms = Array.from({ length: firstWalker + activeWalkers * jointsPerPerson }, () => new Motion()),
    seconds = 0,
    travel = Array(15).fill(0),
    speed = Array(15).fill(0),
    doorCycle = 0,
    doorOpen = 0,
    entryOpen = 0,
    rail = 0,
    tramSpeed = 0,
    dwell = 5,
    roots = Array.from({ length: 76 }, () => new V()),
    stride = Array(76).fill(0),
    torsoYaw = Array(76).fill(0),
    lookYaw = Array(76).fill(0),
    neck = Array.from({ length: 76 }, () => new V()),
    steer = Array(76).fill(0),
    started = false,
    carltonX = 243.61,
    carltonSpeed = 6.59,
    carltonWait = 0,
    pathAngle = Array(76).fill(0),
    offset = Array(76).fill(0),
    pace = Array(76).fill(0),
    route = Array(76).fill(0),
    districtTrip = Array(38).fill(0),
  ) {
    this.transforms = transforms;
    this.seconds = seconds;
    this.travel = travel;
    this.speed = speed;
    this.doorCycle = doorCycle;
    this.doorOpen = doorOpen;
    this.entryOpen = entryOpen;
    this.rail = rail;
    this.tramSpeed = tramSpeed;
    this.dwell = dwell;
    this.roots = roots;
    this.stride = stride;
    this.torsoYaw = torsoYaw;
    this.lookYaw = lookYaw;
    this.neck = neck;
    this.steer = steer;
    this.started = started;
    this.carltonX = carltonX;
    this.carltonSpeed = carltonSpeed;
    this.carltonWait = carltonWait;
    this.pathAngle = pathAngle;
    this.offset = offset;
    this.pace = pace;
    this.route = route;
    this.districtTrip = districtTrip;
  }
  entryAngle() {
    return 1.509 * this.entryOpen * this.entryOpen * (3 - 2 * this.entryOpen);
  }
  entry(dt, p) {
    let dx = Math.abs(p.x - entrance.x),
      dy = p.y - entrance.y;
    let lobby = dy > -0.38 && dy < 2.75 && dx < 1.69;
    let approaching = dx < 1.46 && dy > -2.65 && dy < 0;
    this.entryOpen = clamp(this.entryOpen + dt * (lobby || approaching ? 1.78 : -0.93), 0, 1);
  }
  signal(junction) {
    return _signal(junction, this.seconds);
  }
  static advance(speed, setSpeed, limit, gap, accel, decel, dt) {
    gap = Math.max(0, gap);
    let target = Math.min(limit, Math.sqrt(2 * decel * gap));
    speed += clamp(target - speed, -decel * dt, accel * dt);
    let d = Math.min(speed * dt, gap);
    if (gap <= d) {
      speed = 0;
    }
    setSpeed(speed);
    return d;
  }
  stopAt(junction, d, speed, reaction) {
    let phase = this.signal(junction);
    return d >= -0.01 && phase != 0 && (phase == 2 || speed < 0.1 || d > speed * reaction);
  }
  collegeService(dt, viewer) {
    let gap = 500;
    let yieldValue = (x, y) => {
      let ahead = this.carltonX - x;
      if (ahead < -0.44 || ahead > 49 || Math.abs(y - westRail(x).y) > halfWidth + 0.483) {
        return;
      }
      gap = Math.min(gap, ahead - 1.786);
    };
    yieldValue(viewer.x, viewer.y);
    if (this.started) {
      for (let p of this.roots) {
        yieldValue(p.x, p.y);
      }
    }
    for (let x of [146.52, 300.84, 492.79]) {
      let d = this.carltonX - x - (x < 200 ? 18.21 : x < 400 ? 8.84 : 10.633);
      let phase = routePhase(this.seconds + (x < 250 ? 0 : 9.5));
      if (
        d >= -0.01 &&
        (phase < 30 || phase >= 57 || (phase >= 54 && (this.carltonSpeed < 0.1 || d > this.carltonSpeed * 1.35)))
      ) {
        gap = Math.min(gap, d);
      }
    }
    if (this.carltonWait > 0) {
      this.carltonWait -= dt;
      return;
    }
    if (this.carltonX > 182.33) {
      gap = Math.min(gap, this.carltonX - 182.33);
      if (this.carltonX - 182.33 < 0.008) {
        this.carltonWait = 5.4;
        this.carltonX = 182.33;
        this.carltonSpeed = 0;
        return;
      }
    }
    const previous = this.carltonX;
    this.carltonX -= Traffic.advance(
      this.carltonSpeed,
      (value) => (this.carltonSpeed = value),
      8.04,
      gap,
      1.27,
      1.973,
      dt,
    );
    if (this.carltonX < -123) {
      this.carltonX = 861;
    }
    if (trainConflict(viewer, previous, this.carltonX, true)) {
      this.carltonX = previous;
      this.carltonSpeed = 0;
    }
  }
  vehicleY(i) {
    return carY(i) + carDir(i) * this.transforms[2 + i].t.x;
  }
  railDistance() {
    return -this.transforms[1].t.y;
  }
  noseY() {
    return platformNose + this.transforms[1].t.y;
  }
  vehicles(dt, viewer) {
    this.collegeService(dt, duplicate(viewer));
    let gapFor = (x, front, sign, clearance) => {
      let gap = 500;
      let yieldTo = (sx, sy, radius) => {
        if (Math.abs(sx - x) > clearance + radius) {
          return;
        }
        let d = (sy - front) * sign;
        if (d >= -0.2) {
          gap = Math.min(gap, d - 0.99 - radius);
        }
      };
      yieldTo(viewer.x, viewer.y, 0.34);
      if (this.started) {
        for (let p of this.roots) {
          yieldTo(p.x, p.y, 0.34);
        }
      }
      return gap;
    };
    const rail = this.rail, station = this.railDistance(), nose = this.noseY();
    let gap = station < noseToStart - 30 ? gapFor(tramTrack, nose, -1, halfWidth) : bendGap(viewer, station, -1, this);
    gap = Math.min(gap, streetcarRun - this.rail);
    if (this.stopAt(0, nose - 13.28, this.tramSpeed, 1)) {
      gap = Math.min(gap, nose - 13.28);
    }
    if (this.dwell > 0) {
      this.dwell -= dt;
      this.doorCycle += dt;
    } else {
      this.rail += Traffic.advance(this.tramSpeed, (value) => (this.tramSpeed = value), 8.11, gap, 1.12, 1.88, dt);
    }
    if (this.rail >= streetcarRun) {
      this.rail = 0;
      this.tramSpeed = 0;
      this.dwell = 7.8;
      this.doorCycle = 0;
    }
    this.transforms[1].t.y = wrapStreet(-this.rail, -300, streetcarRun);
    if (trainConflict(viewer, station, this.railDistance(), false)) {
      this.rail = rail;
      this.transforms[1].t.y = -station;
      this.tramSpeed = 0;
    }
    let stage = clamp(Math.min(this.doorCycle - 0.33, this.dwell - 0.36) / 1.182, 0, 1);
    let lift = easeBand(stage, 0, 0.302);
    this.doorOpen = easeBand(stage, 0.31, 1);
    let shifts = [1.027, -0.755, 0.755, -0.755, 0.755, -1.027];
    for (let j = 0; j < 6; j++) {
      this.transforms[firstDoor + j].t = this.transforms[1].t.add(new V(-0.197 * lift, shifts[j] * this.doorOpen, 0));
    }
    for (let i = 0; i < trafficCars; i++) {
      const position = this.vehicleY(i), distance = this.travel[i];
      const dir = carDir(i), nose = position + dir * 2.38;
      if (i >= 5) {
        let north = i >= northFleet;
        let period = north ? 2366 : 881;
        let frame = roadPose(i, this.vehicleY(i));
        let clear = period;
        let crossing = (root) => {
          let d = root.sub(frame.p.clone());
          let lateral = Math.abs(d.x * frame.t.y - d.y * frame.t.x);
          if (lateral > 1.62) {
            return;
          }
          let front = d.x * frame.t.x + d.y * frame.t.y - 2.38;
          if (front > 0.46 || (lateral < 1.31 && front > -0.35)) {
            clear = Math.min(clear, front - 1.34);
          }
        };
        crossing(new V(viewer.x, viewer.y, 0));
        if (this.started) {
          for (let p of this.roots) {
            crossing(p.clone());
          }
        }
        for (let j = north ? northFleet : 5; j < (north ? trafficCars : northFleet); j++) {
          if (i != j && dir == carDir(j)) {
            let d = dir * (this.vehicleY(j) - this.vehicleY(i));
            clear = Math.min(clear, (d < 0 ? d + period : d) - 6.31);
          }
        }
        if (north) {
          for (const {x,r} of signalStops) {
            const t = x===1555.91 ? scramblePhase(this.seconds) : routePhase(this.seconds + (x < 250 ? 0 : 9.5));
            const left = (x-nose)*dir - r - 4.94;
            if (left >= -0.01 && (t<30 || t>=57 || (t>=54 && left>this.speed[i]*1.2)))
              clear = Math.min(clear,left);
          }
        } else {
          for (let x of [146.52, 300.84, 492.79]) {
            let left = (x - nose) * dir - (x < 200 ? 18.35 : x < 400 ? 8.67 : dir > 0 ? 19.3 : 10.81);
            let t = routePhase(this.seconds + (x < 250 ? 0 : 9.5));
            if (
              left >= -0.01 &&
              (t < 30 || t >= 57 || (t >= 54 && (this.speed[i] < 0.1 || left > this.speed[i] * 1.2)))
            ) {
              clear = Math.min(clear, left);
            }
          }
        }
        this.travel[i] += Traffic.advance(
          this.speed[i],
          (value) => (this.speed[i] = value),
          north ? 8.3 + 0.2 * (i % 3) : 8.28 + 0.23 * (i - 5),
          clear,
          2.1,
          3.79,
          dt,
        );
        this.transforms[2 + i].t.x =
          dir * (wrapStreet(carY(i) + dir * this.travel[i], north ? -639 : -58, period) - carY(i));
      } else {
        let clear = i < 3 && position < startY + 30 ? bendGap(viewer, position, i, this) :
          gapFor(carX(i), nose, dir, 1.11);
        let line = i < 3 ? (dir < 0 ? 13.07 : -9.84) : dir < 0 ? 5.08 : -0.94;
        let left = (line - nose) * dir;
        if (this.stopAt(i >= 3 ? 1 : 0, left, this.speed[i], 1.06)) {
          clear = Math.min(clear, left);
        }
        this.travel[i] += Traffic.advance(
          this.speed[i],
          (value) => (this.speed[i] = value),
          i < 3 ? 8.33 + i * 0.54 : 7.33 + 0.41 * (i - 3),
          clear,
          2.17,
          3.96,
          dt,
        );
        let a = i < 3 ? (dir < 0 ? -198 : -277) : dir < 0 ? -225 : -117;
        this.transforms[2 + i].t.x =
          wrapStreet(this.travel[i] + carY(i) * dir, a, i < 3 ? carRun : 342) - carY(i) * dir;
      }
      if (carConflict(viewer, i, position, this.vehicleY(i))) {
        this.travel[i] = distance;
        this.transforms[2 + i].t.x = dir * (position - carY(i));
        this.speed[i] = 0;
      }
      let angle = this.travel[i] / 0.332;
      for (let side = 0; side < 2; side++) {
        let axle = this.transforms[firstWheel + 2 * i + side];
        let hub = new V(side ? 1.411 : -1.411, -7.04, 0.333);
        Object.assign(axle, new Motion(Math.cos(angle), Math.sin(angle), new V()));
        axle.t = hub.add(this.transforms[2 + i].t.clone()).sub(axle.rotate(hub.clone()));
      }
    }
  }
  lap(j) {
    return northPath(j) ? northEnd - walkFirst : pedestrianLoop;
  }
  plazaWalk(j, viewer, dt) {
    let role = j - first;
    let actor = visitors[role];
    let t = this.seconds;
    this.pathAngle[j] = actor.yaw;
    this.pace[j] = 0;
    if (role == PairA || role == PairB) {
      let phase = pairTime(t),
        q = phase % 21;
      let a = clamp((q - 19) * 0.5, 0, 1);
      let rate = (699.503 - 682) / 19;
      let along = Math.min(q, 19) * rate;
      let offset = role == PairA ? 0.18 : 0;
      actor.x = phase < 21 ? 682 + along + offset : 699.503 - along + offset;
      this.pathAngle[j] = (phase < 21 ? 0 : 3.14159265) + 3.14159265 * a * a * (3 - 2 * a);
      this.pace[j] = clamp(Math.min(q, 19 - q) * 3.4, 0, 1);
      this.stride[j] += dt * rate * this.pace[j];
      let miss = Math.hypot(actor.x - viewer.x, actor.y - viewer.y);
      if (miss < 1.24) {
        actor.y += (role == PairA ? 1 : -1) * 0.51 * (1.24 - miss);
      }
    }
    return new V(actor.x, actor.y, plazaTop);
  }
  localize(eye) {
    this.districtTrip.fill(0);
    for (let k = 0; k < trips.length; ++k) {
      let q = trips[k];
      let r = q.path;
      let x = eye.x - r.a,
        y = eye.y - r.b,
        u = r.x - r.a,
        v = r.y - r.b;
      let t = clamp((x * u + y * v) / (u * u + v * v), 0, 1);
      if ((x - t * u) * (x - t * u) + (y - t * v) * (y - t * v) < 93 * 93) {
        this.districtTrip[q.slot] = k + 1;
      }
    }
  }
  southWalk(j, eye, dt) {
    if (j == 30) {
      this.localize(duplicate(eye));
    }
    let slot = this.districtTrip[j - 30];
    let r = slot ? trips[slot - 1].path : runs[j - 30];
    let a = new V(r.a, r.b, 0),
      u = new V(r.x - r.a, r.y - r.b, 0);
    let h = u.len(),
      speed = Math.abs(walkers[j].speed),
      period = 2 * h + 2.6;
    u = u.unit();
    let t = (this.route[j] + r.start * h + (j % 2 ? h + 1.3 : 0)) % period;
    let theta = Math.atan2(u.y, u.x),
      s = t;
    if (t >= h + 1.3) {
      theta += 3.14159265;
      s = t - h - 1.3;
      u = u.scale(-1);
      a = new V(r.x, r.y, 0);
    }
    let turn = clamp((s - h) / 1.3, 0, 1);
    let p = a.add(u.scale(Math.min(s, h)));
    let dx = p.x - eye.x,
      dy = p.y - eye.y;
    let gap = dx * dx + dy * dy;
    if (gap < 3.4) {
      p = p.add(Z.cross(u).scale((slot ? 0.304 : 0.415) * clamp((3.4 - gap) * 0.42, 0, 1)));
    }
    this.pathAngle[j] = theta + 3.14159265 * turn;
    this.pace[j] = clamp(Math.min(s, h - s) * 2.2, 0, 1);
    this.route[j] += dt * speed;
    this.stride[j] += dt * speed * this.pace[j];
    p.z = slot ? surface(p.x, p.y) : grade(p.x, p.y);
    return p;
  }
  progress(j) {
    if (j >= 30) {
      return 0;
    }
    let initial = [555.23, 593.28, 622.51, 656.83, 698.36, 727.74];
    let u = j < 24 ? walkers[j].x : initial[j - 24];
    return wrapStreet(u + copySign(this.route[j] % this.lap(j), walkers[j].speed), walkFirst, this.lap(j));
  }
  advanceWalker(j, viewer, dt, from) {
    if (j >= first) {
      return this.plazaWalk(j, duplicate(viewer), dt);
    }
    if (j >= 30) {
      return this.southWalk(j, duplicate(viewer), dt);
    }
    let north = northPath(j);
    let w = walkers[j];
    let dir = w.speed > 0 ? 1 : -1;
    let u = from[j];
    let start = track(u, north);
    let step = Math.abs(w.speed) * dt * start.pace;
    if (holdForLight(u, dir, this.seconds)) {
      step = 0;
    }
    for (let k = 0; k < 30; k++) {
      if (k == j || Math.trunc(northPath(k)) != Math.trunc(north) || walkers[k].speed * w.speed < 0) {
        continue;
      }
      let d = wrapStreet((from[k] - u) * dir, 0, this.lap(j));
      step = Math.min(step, Math.max(0, d - 1.01));
    }
    this.route[j] += step;
    let a = track(this.progress(j), north);
    let across = Z.cross(a.d.clone());
    let lane = -dir * (a.margin - 0.014 - 0.014 * Math.sin(0.519 * u + 2.1 * j));
    let target = new V(viewer.x - a.p.x, viewer.y - a.p.y, 0);
    let dx = Math.abs(target.x * a.d.x + target.y * a.d.y);
    let dy = target.x * across.x + target.y * across.y;
    let onWalk = false;
    if (north && u > 486 && dx < 3.5 && Math.abs(dy) < 2.73) {
      let path = campusPath();
      let station = u - 471.3911;
      for (let q = 0; q <= 26; q++) {
        let sample = q % 2 ? Math.trunc((q + 1) / 2) : Math.trunc(-q / 2);
        let d = path.at(station + 0.287 * sample).sub(new V(viewer.x, viewer.y, 0));
        if (d.x * d.x + d.y * d.y < 0.043) {
          onWalk = true;
          break;
        }
      }
    }
    if (onWalk) {
      this.steer[j] = 0;
      let blend = 1 - easeBand(target.len(), 0.91, 3.24);
      lane += (-dir * Math.max(0.483, a.margin + 0.059) - lane) * blend;
    } else {
      if (dx < 2.67 && Math.abs(dy - lane) < 0.735) {
        if (!this.steer[j]) {
          this.steer[j] = Math.abs(dy) < 0.075 ? (lane > 0 ? 1 : -1) : dy > 0 ? -1 : 1;
        }
        let blend = 1 - easeBand(dx, 0.63, 2.67);
        let margin = a.margin + (u > 325 ? 0.061 : 0.188);
        let aim = clamp(dy + this.steer[j] * 0.683, -margin, margin);
        lane += (aim - lane) * blend;
      } else {
        if (dx > 3.1) {
          this.steer[j] = 0;
        }
      }
    }
    let old = this.offset[j];
    this.offset[j] = !this.started ? lane : old + clamp(lane - old, -dt * 0.94, dt * 0.94);
    let p = a.p.add(across.scale(this.offset[j]));
    p.z = surface(p.x, p.y);
    let cut = !this.started || Math.abs(this.progress(j) - u) > 8;
    let distance = cut ? 0 : Math.hypot(p.x - this.roots[j].x, p.y - this.roots[j].y);
    this.stride[j] += distance;
    if (dt > 0 || !this.started) {
      let fraction = dt > 0 ? clamp(distance / (dt * Math.abs(w.speed)), 0, 1) : 1;
      this.pace[j] = cut ? 1 : this.pace[j] + clamp(fraction - this.pace[j], -dt * 4.1, dt * 4.8);
    }
    let aim = Math.atan2(a.d.y, a.d.x);
    if (distance > 0.003 && dt > 0) {
      aim += Math.atan2((this.offset[j] - old) * dir, distance) * 0.32;
    }
    this.pathAngle[j] = cut ? aim : this.pathAngle[j] + clamp(aim - this.pathAngle[j], -dt * 2.1, dt * 2.1);
    return p;
  }
  frame(dt, viewer) {
    this.seconds += dt;
    this.vehicles(dt, duplicate(viewer));
    this.entry(dt, duplicate(viewer));
    this.college.tick(dt, viewer);
    this.visitorsEntry.tick(dt, viewer);
    this.gerstein.tick(dt, viewer);
    this.trinity.tick(dt, viewer);
    this.quadEntry.tick(dt, viewer);
    if (!npcEnabled) {
      return;
    }
    let from = Array(76).fill(0);
    for (let k = 0; k < from.length; k++) {
      from[k] = this.progress(k);
    }
    let j = 0;
    for (let w of walkers) {
      let dir = w.speed > 0 ? 1 : -1;
      let root = this.advanceWalker(j, duplicate(viewer), dt, from),
        base = new V(w.x, w.y, 0.145);
      let cycle = 1.17 + 0.044 * (j % 5);
      let phase = ((this.stride[j] % cycle) / cycle) * 6.2831853 + 0.91 * j;
      let gaitWeight = this.pace[j];
      this.roots[j] = root;
      let stepReach = cycle * 0.25 * gaitWeight;
      let hipZ = 0.902 - 0.024 * gaitWeight * Math.cos(phase * 2);
      let hip = root.add(new V(0, 0.019 * Math.sin(phase), hipZ));
      let glance = 0.5 + 0.5 * Math.sin(this.seconds * 0.893 + j * 1.27);
      let travelTurn = 0;
      let turn = travelTurn * 0.31 + 0.056 * Math.cos(phase);
      let tuck = 0;
      this.torsoYaw[j] += (turn - this.torsoYaw[j]) * (this.started ? Math.min(1, dt * 8) : 1);
      let slowPhase = ((this.stride[j] % (2 * cycle)) / cycle) * 3.14159265 + 0.455 * j;
      this.lookYaw[j] = 0.044 * Math.sin(slowPhase) + 0.48 * glance * glance * glance * dir * (w.y > 0 ? 1 : -1);
      let T = this.transforms.slice(firstWalker).slice(j * jointsPerPerson);
      let set = (k, center, target, rad) => {
        T[k] = new Motion(Math.cos(rad), Math.sin(rad), new V());
        T[k].t = target.sub(T[k].rotate(center.clone()));
      };
      let bend = (0.039 + 0.014 * Math.sin(phase * 2)) * dir;
      let nod = dir * (0.066 + 0.042 * Math.sin(phase) + 0.061 * glance);
      let role = j - first;
      let now = this.seconds,
        sit = _sit(role, now);
      if (role >= 0) {
        let wave = Math.sin(1.91 * now + 0.27 * j);
        let speaking = role == Talk || role == Listen;
        if (role <= StandUp) {
          let scale = 0.942 + 0.022 * ((j * 5 + 2) % 7);
          hip.z = root.z + 0.905 * (1 - sit) + ((bench + (role == Rest ? 0.147 : 0.148) - root.z) * sit) / scale;
          hip.x += 0.41 * (1 - sit);
          hip.y = root.y + 0.008 * wave;
        }
        if (role != PairA && role != PairB) {
          bend = lean(role, now) + 0.009 * wave;
          nod = (role == Phone ? 0.547 : role == Wait ? 0.027 : 0.122) + 0.038 * wave;
          this.torsoYaw[j] = 0.051 * wave;
          this.lookYaw[j] = 0.126 * Math.sin(now * 0.73 + j) + (role == Wait ? 0.52 * Math.sin(0.44 * now) : 0);
          if (role == Rest || role == StandUp) {
            this.lookYaw[j] += (role == Rest ? 1 : -1) * (0.19 + 0.34 * glance);
          }
          if (speaking) {
            nod += 0.063 * Math.sin(now * 4.39) * glance;
          }
        } else {
          this.lookYaw[j] = (role == PairA ? -1 : 1) * Math.cos(this.pathAngle[j]) * (0.13 + 0.45 * glance);
        }
      }
      set(0, base.add(Z.scale(0.91)), hip.clone(), bend);
      this.neck[j] = T[0].apply(base.add(Z.scale(1.51)));
      set(11, base.add(Z.scale(1.51)), this.neck[j].clone(), nod);
      for (let side = 0; side < 2; side++) {
        let t = phase + side * 3.14159265;
        let dy = (side ? 0.092 : -0.092) * dir,
          alpha = Math.cos(t);
        let top = hip.add(_Y.scale(dy));
        let lane = Math.acos(clamp(alpha, -1, 1)) / 3.14159265;
        let gait = Math.sin(t) > 0 ? 1 - 2 * lane : alpha;
        let move = stepReach * dir * gait;
        let swing = gaitWeight * Math.max(0, -Math.sin(t));
        let toe = dir * (0.251 * swing * -alpha);
        if (role == Rest || role == StandUp) {
          move = side ? 0.465 : 0.408;
        }
        let foot = root.add(new V(move, dy, 0.084 + 0.083 * swing * swing + 0.063 * Math.abs(toe)));
        let sole = supports[pedestrianModels[j]];
        let c = Math.cos(this.pathAngle[j]),
          s = Math.sin(this.pathAngle[j]);
        let sx = 0.88 + 0.058 * ((j * 3 + 2) % 5),
          sz = 0.942 + 0.022 * ((j * 5 + 2) % 7);
        let world = (dx, y) => {
          dx += move;
          y *= sx;
          return new V(root.x + c * dx - s * y, root.y + s * dx + c * y, 0);
        };
        let level = (dx) => {
          let q = world(dx * dir, dy);
          return surfaceAt(q.x, q.y);
        };
        let heel = level(-0.054),
          ball = level(0.151);
        toe += dir * clamp(Math.atan2(heel - ball, 0.205 * sz), -0.39, 0.39) * (1 - 0.66 * swing);
        let co = Math.cos(toe),
          sn = Math.sin(toe),
          floor = -1;
        let support = (a) => {
          let x = a.x * 0.001 * dir,
            z = a.z * 0.001 - 0.084;
          let q = world(x * co + z * sn, dy + (side ? -dir : dir) * a.y * 0.001);
          let h = surfaceAt(q.x, q.y) + iron(q.x, q.y);
          floor = Math.max(floor, root.z + (h - root.z) / sz + x * sn - z * co);
        };
        for (let a of sole) {
          support(a.clone());
        }
        if (
          (root.x < 7 && Math.abs(root.y) < 12) ||
          (root.x > 127 && root.x < 162) ||
          (root.x > 176.8 && root.x < 231 && root.y > 9) ||
          (root.x > 311 && root.x < 326) ||
          (root.x > 453 && root.x < 471) ||
          (root.x > 490.6 && root.x < 492.5)
        ) {
          for (let a of rims[pedestrianModels[j]]) {
            support(a.clone());
          }
        }
        foot.z += level(0) - root.z - sole[0].z * 0.001;
        foot.z = floor + Math.max(0, foot.z - floor) * Math.min(1, swing * 6);
        let footOffset = foot.sub(top);
        footOffset.y = 0;
        let k = Math.acos(clamp(footOffset.len() / 0.857, 0.03, 1));
        let leg = Math.atan2(-footOffset.x, -footOffset.z) - dir * k;
        let b = 1 + 5 * side;
        let thigh = base.add(new V(0, dy, 0.91));
        set(b, thigh.clone(), top.clone(), leg);
        let knee = T[b].apply(thigh.sub(Z.scale(0.4285)));
        knee = knee.add(footOffset.unit().scale(clamp(footOffset.len() - 0.857, 0, 0.032)));
        knee.y += (foot.y - knee.y) * 0.68;
        set(b + 1, thigh.sub(Z.scale(0.4285)), knee.clone(), leg + 2 * dir * k);
        set(b + 2, thigh.sub(Z.scale(0.826)), foot.clone(), toe);
        let shoulder = base.add(new V(-0.004 * dir, (side ? dir : -dir) * armOffset(j, duplicate(w)), 1.416));
        let armSwing = gaitWeight * (0.228 + 0.04 * (j % 4)) * Math.cos(t - 0.175);
        if (side && w.style == 6) {
          armSwing *= 0.43;
        }
        let upper = armSwing + 0.065,
          lower = armSwing * 0.84 - 0.227 - 0.099 * (j % 3);
        if (tuck > 0 && side == Math.trunc(dir < 0)) {
          upper += ((dir > 0 ? -0.44 : -0.84) + 0.11 * armSwing - upper) * tuck;
          lower += (-1.74 + 0.18 * armSwing - lower) * tuck;
        }
        if (role >= 0) {
          let wave = Math.sin(now * 2.3 + 0.4 * j);
          if (role == Phone && side) {
            upper = -0.54;
            lower = -2.34 + 0.064 * wave;
          }
          if (role == Rest || role == StandUp) {
            upper = -0.267 * sit - 0.13 * wave;
            lower = -0.34 - 0.764 * sit + 0.089 * wave;
          }
          if ((role == Talk && !side) || (role == Listen && side)) {
            let gesture = 0.5 + 0.5 * Math.sin(now * 1.48 + (role == Talk ? 0 : 3.14));
            upper = -0.16 - 0.32 * gesture;
            lower = -0.472 - 1.39 * gesture - 0.217 * wave;
          }
          if (role == Wait && side) {
            upper = -0.06;
            lower = -0.49 - 0.224 * wave;
          }
        }
        set(b + 3, shoulder.clone(), T[0].apply(shoulder.clone()), dir * upper);
        let elbow = shoulder.sub(Z.scale(0.307));
        set(b + 4, elbow.clone(), T[b + 3].apply(elbow.clone()), dir * lower);
      }
      j++;
    }
    this.started = true;
  }
  colliders(boxes, fixed) {
    resize(boxes, fixed, () => new Collider());
    this.college.colliders(boxes);
    this.visitorsEntry.colliders(boxes);
    this.gerstein.colliders(boxes);
    this.trinity.colliders(boxes);
    this.quadEntry.colliders(boxes);
    let angle = this.entryAngle(),
      c = Math.cos(angle),
      s = Math.sin(angle);
    for (let sign of [-1, 1]) {
      let pivot = _pivot(sign),
        along = new V(-c * sign, s, 0);
      for (let j = 0; j < 10; ++j) {
        let a = pivot.add(along.scale(((j + 0.5) * halfLeaf) / 10));
        boxes.push(new Collider(a.x - 0.062, a.y - 0.062, a.x + 0.062, a.y + 0.062));
      }
    }
    coaches(new Consist(this.railDistance()), boxes);
    coaches(westbound(this.carltonX), boxes);
    for (let i = 0; i < trafficCars; i++) sedan(roadPose(i, this.vehicleY(i)), boxes);
  }
}
