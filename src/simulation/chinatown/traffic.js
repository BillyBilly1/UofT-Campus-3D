import { bodyRadius } from '../barriers.js';
import { npcEnabled } from '../config.js';
import {
  count,
  base as _base,
  stride as _stride,
  Travel,
  origin as _origin,
  mopedsSpan,
  line,
  cruise,
  angle as _angle,
  asphalt,
  axle as _axle,
  bind,
  part,
  mopedsRadius,
  position,
  smooth,
} from './moped-motion.js';
import { V, clamp, duplicate, resize } from '../../engine/geometry/math.js';
import { Z, X, Y as _Y, Collider } from './coordinates.js';
import { surface, span as _span, contact, ironRise } from './scene.js';
import { supports, pedestrianModels } from './foot-contacts.js';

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

export const walkers = standardWalkers;

export const pedestrianLoop = 205;

export const activeWalkers = npcEnabled ? walkers.length : 0;

export function wrapStreet(x, left, span) {
  let u = (x - left) / span;
  return left + (u - Math.floor(u)) * span;
}

export const activeMopeds = npcEnabled ? count : 0;

export const trafficCars = 3;

export const firstWheel = 5;

export const firstWalker = _base + activeMopeds * _stride;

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

// The entry and exit of the visual loop are both walkable. Hold a
// vehicle at its exit if any part would reappear across the player.
function occupied(viewer, middle, y, half, width) {
  const xGap = Math.max(0, Math.abs(viewer.x - middle) - half);
  const yGap = Math.max(0, Math.abs(viewer.y - y) - width);
  return xGap * xGap + yGap * yGap < bodyRadius * bodyRadius;
}

export class Traffic {
  constructor(
    transforms = Array.from({ length: firstWalker + activeWalkers * jointsPerPerson }, () => new Motion()),
    seconds = 0,
    travel = Array(3).fill(0),
    speed = [7.38, 7.38, 7.38],
    rail = 0,
    tramSpeed = 0,
    dwell = 5,
    roots = Array.from({ length: 24 }, () => new V()),
    stride = Array(24).fill(0),
    torsoYaw = Array(24).fill(0),
    lookYaw = Array(24).fill(0),
    neck = Array.from({ length: 24 }, () => new V()),
    steer = Array(24).fill(0),
    started = false,
    mopedsMotion = Array.from({ length: 2 }, () => new Travel()),
  ) {
    this.transforms = transforms;
    this.seconds = seconds;
    this.travel = travel;
    this.speed = speed;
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
    this.mopedsMotion = mopedsMotion;
  }
  signal(junction) {
    let t = (this.seconds + 8 * junction) % 42;
    return t < 23 ? 0 : t < 26 ? 1 : 2;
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
  mopedX(i) {
    return wrapStreet(_origin[i] - (this.mopedsMotion[i].odometer % mopedsSpan), -81, mopedsSpan);
  }
  riders(dt, viewer) {
    let previous = [this.mopedX(0), this.mopedX(1)];
    let prevSpeed = [this.mopedsMotion[0].speed, this.mopedsMotion[1].speed];
    for (let i = 0; i < 2; i++) {
      let trip = this.mopedsMotion[i];
      let x = previous[i];
      let gap = wrapStreet(x - previous[i ^ 1], 0, mopedsSpan) - 3.58 + (prevSpeed[i ^ 1] * prevSpeed[i ^ 1]) / 5.302;
      if (viewer.x < x && Math.abs(viewer.y - line(i, viewer.x)) < 1.01) {
        gap = Math.min(gap, x - viewer.x - 1.57);
      }
      for (let j = 0; j < 2; j++) {
        let d = x - (j ? 163.41 : 15.15);
        if (this.stopAt(j, d, trip.speed, 1.32)) {
          gap = Math.min(gap, d);
        }
      }
      trip.odometer += Traffic.advance(trip.speed, (value) => (trip.speed = value), cruise, gap, 1.862, 2.651, dt);
      x = this.mopedX(i);
      let y = line(i, x),
        a = _angle(i, x);
      let zh = asphalt(x - _axle[i] * Math.cos(a), y - _axle[i] * Math.sin(a));
      let zr = asphalt(x + _axle[i] * Math.cos(a), y + _axle[i] * Math.sin(a));
      let shift = new V(x, y, 0.5 * (zh + zr));
      shift = shift.sub(bind[i].clone());
      let m = this.transforms.slice(part(i));
      m[0] = new Motion(1, 0, shift.clone());
      for (let k = 0; k < 2; k++) {
        let angle = -((trip.odometer / mopedsRadius[i]) % 6.28318530718);
        let pivot = bind[i].add(new V(k ? _axle[i] : -_axle[i], 0, mopedsRadius[i]));
        let spin = m[k + 1];
        Object.assign(spin, new Motion(Math.cos(angle), Math.sin(angle), new V()));
        spin.t = pivot
          .add(shift)
          .add(Z.scale((k ? zr : zh) - 0.5 * (zh + zr)))
          .sub(spin.rotate(pivot.clone()));
      }
      let rest = position(i, 0),
        now = position(i, smooth((1.42 - trip.speed) / 1.28));
      let adjust = (k, start, end, limb, next) => {
        let q = Math.atan2(next.z, next.x) - Math.atan2(limb.z, limb.x);
        m[k] = new Motion(Math.cos(q), Math.sin(q), new V());
        let at = (p) => {
          return bind[i].add(new V(-p.x, -p.y, p.z));
        };
        m[k].t = at(end.clone())
          .add(shift)
          .sub(m[k].rotate(at(start.clone())));
      };
      adjust(3, rest.hip.clone(), now.hip.clone(), rest.knee.sub(rest.hip.clone()), now.knee.sub(now.hip.clone()));
      adjust(
        4,
        rest.knee.clone(),
        now.knee.clone(),
        rest.ankle.sub(rest.knee.clone()),
        now.ankle.sub(now.knee.clone()),
      );
      adjust(5, rest.ankle.clone(), now.ankle.clone(), X.clone(), X.clone());
    }
  }
  vehicles(dt, viewer) {
    if (npcEnabled) {
      this.riders(dt, duplicate(viewer));
    }
    const rail = this.rail, nose = noseX + this.transforms[1].t.x;
    let gap = 282 - this.rail;
    if (Math.abs(viewer.y - centreY) < 1.88 && viewer.x < nose) {
      gap = Math.min(gap, nose - viewer.x - 1.1);
    }
    for (let i = 0; i < 2; i++) {
      let d = nose - (i ? 162.5 : 14.2);
      if (this.stopAt(i, d, this.tramSpeed, 1.1)) {
        gap = Math.min(gap, d);
      }
    }
    if (this.dwell > 0) {
      this.dwell -= dt;
    } else {
      this.rail += Traffic.advance(this.tramSpeed, (value) => (this.tramSpeed = value), 5.76, gap, 0.96, 1.75, dt);
    }
    if (this.rail >= 282) {
      this.rail = 0;
      this.tramSpeed = 0;
      this.dwell = 5;
    }
    this.transforms[1].t.x = wrapStreet(105 - this.rail, -65, 282) - 105;
    const next = noseX + this.transforms[1].t.x;
    if (next > nose + length && occupied(viewer, next + length / 2, centreY, length / 2, halfWidth)) {
      this.rail = rail;
      this.transforms[1].t.x = nose - noseX;
      this.tramSpeed = 0;
    }
    let x = Array(3).fill(0);
    for (let i = 0; i < 3; i++) {
      x[i] = -24 + 86 * i + this.transforms[2 + i].t.x;
    }
    for (let i = 0; i < 3; i++) {
      let front = x[i] + 2.38;
      let clear = wrapStreet(x[(i + 1) % 3] - x[i], 0, 258) - 6.35;
      // Allow a runner to enter the crosswalk before the front bumper
      // reaches their path. Yielding only inside the lane can strand both
      // at a corner of the collider as the pedestrian approaches obliquely.
      const crossing = viewer.x > -24.5 && viewer.x < -12.5;
      if (Math.abs(viewer.y + 7.04) < (crossing ? 3.25 : 1.61) && viewer.x > front) {
        clear = Math.min(clear, viewer.x - front - 1.17);
      }
      for (let j = 0; j < 2; j++) {
        let d = (j ? 142 : -23.5) - front;
        if (this.stopAt(j, d, this.speed[i], 1.25)) {
          clear = Math.min(clear, d);
        }
      }
      const distance = this.travel[i];
      this.travel[i] += Traffic.advance(this.speed[i], (value) => (this.speed[i] = value), 7.38, clear, 2.1, 3.6, dt);
      let origin = -24 + 86 * i;
      this.transforms[2 + i].t.x = wrapStreet(origin + this.travel[i], -42, 258) - origin;
      const moved = origin + this.transforms[2 + i].t.x;
      if (moved < x[i] - 5 && occupied(viewer, moved, -7.04, 2.38, 1.06)) {
        this.travel[i] = distance;
        this.transforms[2 + i].t.x = x[i] - origin;
        this.speed[i] = 0;
      }
      let angle = this.travel[i] / 0.332;
      for (let side = 0; side < 2; side++) {
        let axle = this.transforms[firstWheel + 2 * i + side];
        let hub = new V(origin + (side ? 1.411 : -1.411), -7.04, 0.333);
        Object.assign(axle, new Motion(Math.cos(angle), Math.sin(angle), new V()));
        axle.t = hub.add(this.transforms[2 + i].t.clone()).sub(axle.rotate(hub.clone()));
      }
    }
  }
  static lane(x, north) {
    let zone = (a, b, ramp = 1.6) => {
      let t = clamp(Math.min(x - a, b - x) / ramp + 1, 0, 1);
      return t * t * (3 - 2 * t);
    };
    if (!north) {
      return [-14.08 + 0.05 * zone(117, 120), -13.15 - 0.13 * Math.max(zone(100, 102), zone(124, 125))];
    }
    let lo =
      2.16 +
      0.5 * zone(20.7, 26) +
      0.18 * Math.max(zone(73.7, 80.55), zone(105.4, 106.9), zone(113.3, 114.5, 0.72), zone(132, 133.2)) -
      0.24 * zone(116, 123.3, 1.4);
    let hi =
      3.47 - 0.29 * zone(91, 102) - 0.43 * zone(103, 115.95) - 0.96 * zone(116.27, 122.83) - 0.32 * zone(124.5, 125.5);
    let mast = clamp(0.185 - 0.696 * (x - 118.596), 0, 0.185);
    lo -= 0.021 * zone(116.91, 122.5, 0.56) * (1 - zone(118.21, 118.91, 0.25));
    lo += mast * zone(118.38, 118.92, 0.46);
    let rack = 0.049 * zone(116.67, 117.766, 0.301);
    return [lo, Math.max(lo + 0.56, hi) - rack];
  }
  frame(dt, viewer) {
    this.seconds += dt;
    this.vehicles(dt, duplicate(viewer));
    if (!npcEnabled) {
      return;
    }
    let before = this.roots;
    let j = 0;
    for (let w of walkers) {
      let dir = w.speed > 0 ? 1 : -1;
      let gaitWeight = 1;
      let step = Math.abs(w.speed) * dt;
      if (this.started) {
        for (let k = 0; k < walkers.length; k++) {
          if (k == j || w.y * walkers[k].y < 0 || w.speed * walkers[k].speed < 0) {
            continue;
          }
          let d = wrapStreet((before[k].x - before[j].x) * dir, 0, pedestrianLoop);
          step = Math.min(step, Math.max(0, d - 0.93));
        }
      }
      this.stride[j] += step;
      let x = wrapStreet(w.x + dir * (this.stride[j] % pedestrianLoop), -17, pedestrianLoop);
      let cycle = 1.17 + 0.044 * (j % 5);
      let phase = ((this.stride[j] % cycle) / cycle) * 6.2831853 + 0.91 * j;
      let [low, high] = Traffic.lane(x, w.y > 0);
      let y = dir > 0 ? low : high;
      y += dir * (0.052 + 0.031 * Math.sin(0.53 * x + 2.1 * j));
      let dx = Math.abs(x - viewer.x);
      if (dx < 2.95 && Math.abs(viewer.y - y) < 0.86) {
        if (!this.steer[j]) {
          this.steer[j] = y >= viewer.y ? 1 : -1;
          if (Math.min(high - viewer.y, viewer.y - low) < 0.49) {
            this.steer[j] = high - viewer.y > viewer.y - low ? 1 : -1;
          }
        }
        let t = clamp((2.95 - dx) * 0.61, 0, 1);
        y += (viewer.y + this.steer[j] * 0.683 - y) * t * t * (3 - 2 * t);
      } else {
        if (dx > 3.1) {
          this.steer[j] = 0;
        }
      }
      if (this.started) {
        y = before[j].y + clamp(y - before[j].y, -dt * 1.12, dt * 1.12);
      }
      y = clamp(y, low, high);
      let base = new V(w.x, w.y, 0.145),
        root = new V(x, y, surface(x, y));
      this.roots[j] = root;
      let stepReach = cycle * 0.25 * gaitWeight;
      let hipZ = 0.902 - 0.024 * gaitWeight * Math.cos(phase * 2);
      let hip = root.add(new V(0, 0.019 * Math.sin(phase), hipZ));
      let glance = 0.5 + 0.5 * Math.sin(this.seconds * 0.893 + j * 1.27);
      let travelTurn = this.started && dt > 0 ? clamp(((y - before[j].y) * dir) / dt, -0.59, 0.59) : 0;
      let turn = travelTurn * 0.31 + 0.056 * Math.cos(phase);
      let tuck = 0;
      if (root.y > 1.4 && root.y < 2.43 && root.x > 116.9 && root.x < 120.2) {
        let ease = (t) => {
          t = clamp(t, 0, 1);
          return t * t * (3 - 2 * t);
        };
        let approaching = dir * (root.x - 118.47);
        tuck = ease((approaching + 1.45) / 0.88) * ease((1.22 - approaching) / 0.78) * ease((2.43 - root.y) / 0.25);
        hip.y += 0.036 * tuck;
        turn += (dir * (dir > 0 ? 0.472 * (1 - ease((approaching + 0.3) / 0.53)) : 0.612) - turn) * tuck;
      }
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
        let foot = root.add(new V(move, dy, 0.084 + 0.083 * swing * swing + 0.063 * Math.abs(toe)));
        if (tuck > 0 && dy < 0) {
          foot.y += 0.023 * tuck;
        }
        let sole = supports[pedestrianModels[j]];
        let level = surface(foot.x, foot.y);
        foot.z += level - root.z - sole[0].z * 0.001;
        if (Math.min(Math.abs(foot.x - 11.8), Math.abs(foot.x - 146)) < _span + 0.3) {
          let sx = 0.88 + 0.058 * ((j * 3 + 2) % 5),
            sz = 0.942 + 0.022 * ((j * 5 + 2) % 7);
          let heel = contact(foot.x - 0.054 * dir, foot.y);
          let ball = contact(foot.x + 0.151 * dir, foot.y);
          toe += dir * Math.atan2(heel - ball, 0.205 * sz) * (1 - 0.66 * swing);
          let c = Math.cos(toe),
            s = Math.sin(toe),
            floor = 0;
          for (let p of sole) {
            let x = p.x * 0.001 * dir,
              z = p.z * 0.001 - 0.084;
            let px = foot.x + x * c + z * s;
            let py = root.y + sx * (dy + (side ? -dir : dir) * p.y * 0.001);
            let h = contact(px, py, 0.0045);
            floor = Math.max(floor, root.z + (h - root.z) / sz + x * s - z * c);
          }
          foot.z = floor + Math.max(0, foot.z - floor) * Math.min(1, swing * 6);
        }
        foot.z += ironRise(foot.x + 0.052 * dir, foot.y) * (1 - swing);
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
    let rail = noseX + this.transforms[1].t.x;
    boxes.push(new Collider(rail, centreY - halfWidth, rail + length, centreY + halfWidth));
    for (let i = 0; i < 3; i++) {
      let x = -24 + 86 * i + this.transforms[i + 2].t.x;
      boxes.push(new Collider(x - 2.38, -8.1, x + 2.38, -5.98));
    }
    for (let i = 0; i < activeMopeds; i++) {
      let x = this.mopedX(i),
        y = line(i, x);
      let r = 0.414 + 0.927 * Math.abs(Math.sin(_angle(i, x)));
      boxes.push(new Collider(x - 0.939, y - r, x + (i ? 0.983 : 0.957), y + r));
    }
  }
}
