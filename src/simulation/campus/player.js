import { sprint, sprintSpeed } from '../sprint.js';
import { Route } from './trail-guide.js';
import { duplicate, clamp } from '../../engine/geometry/math.js';
import { starts, routeBegin, routeY as _routeY, blocked, routeEnd, streetView } from './scene.js';
import { surface } from './grade.js';
import { Traffic } from './traffic.js';
import { Spawn } from './coordinates.js';
import { campusPath } from './trail.js';
import { holdForLight } from './mobility.js';

export class Player {
  constructor(
    itinerary = new Route(),
    eye = 1.655,
    inspecting = false,
    descent = 0,
    headTilt = 0,
    p = duplicate(starts[0]),
    keys = new Set(),
    fast = false,
    guided = false,
    z = 1.8,
    phase = 0,
    bob = 0,
    tramWalk = false,
    backCampus = false,
    pathStep = 0,
  ) {
    this.itinerary = itinerary;
    this.eye = eye;
    this.inspecting = inspecting;
    this.descent = descent;
    this.headTilt = headTilt;
    this.p = p;
    this.keys = keys;
    this.fast = fast;
    this.guided = guided;
    this.z = z;
    this.phase = phase;
    this.bob = bob;
    this.tramWalk = tramWalk;
    this.backCampus = backCampus;
    this.pathStep = pathStep;
  }
  inspect() {
    if (!this.inspecting && this.descent == 0) {
      this.headTilt = clamp(28 + this.p.pitch, 0, 36);
    }
    this.inspecting = !this.inspecting;
    this.guided = this.tramWalk = false;
    this.keys.clear();
    this.bob = 0;
  }
  stand() {
    this.inspecting = false;
    this.descent = this.headTilt = 0;
    this.eye = 1.655;
  }
  jump(to, height = 1.655) {
    this.stand();
    this.p = to;
    this.eye = height;
    this.bob = this.phase = 0;
    this.p.floor = surface(this.p.x, this.p.y, to.floor);
    this.z = this.p.floor + this.eye;
  }
  visitTram(g) {
    Object.assign(this, new Player(new Route([]), undefined, undefined, undefined, undefined, undefined, new Set()));
    g.traffic = new Traffic();
    this.p = new Spawn(140.31, 24.331, 32, 2);
    g.update(0, duplicate(this.p));
    this.z = 1.655 + surface(this.p.x, this.p.y);
  }
  campusWalk() {
    this.guided = !(this.guided && this.backCampus);
    this.backCampus = true;
    if (this.guided) {
      this.stand();
      this.keys.clear();
      this.pathStep = 0;
      this.p = campusPath().pose(0);
      this.bob = this.phase = 0;
      this.z = 1.655 + surface(this.p.x, this.p.y);
    }
  }
  toggleRoute() {
    this.guided = !(this.guided && !this.backCampus);
    this.backCampus = false;
    if (this.guided) {
      this.stand();
      this.keys.clear();
      this.p = new Spawn(routeBegin, Player.routeY(routeBegin), 3, -2);
    }
  }
  static routeY(x) {
    return _routeY(x);
  }
  turn(a, b) {
    this.p.yaw += a;
    this.p.pitch = clamp(this.p.pitch + b, -84, 84);
  }
  advance(dt, boxes, time = 0) {
    dt = Math.min(0.05, dt);
    let before = duplicate(this.p);
    this.p.floor = surface(this.p.x, this.p.y, this.p.floor);
    if (this.itinerary.active()) {
      this.itinerary.advance(this.p, dt, this.fast, boxes);
    }
    if (this.guided) {
      if (this.backCampus) {
        let path = campusPath();
        let next = Math.min(path.length, this.pathStep + (this.fast ? 3.6 : 1.54) * dt);
        let a = path.pose(this.pathStep),
          b = path.pose(next);
        if (!blocked(b.x, b.y, boxes)) {
          this.p.x = b.x;
          this.p.y = b.y;
          this.p.yaw += b.yaw - a.yaw;
          this.p.pitch = clamp(this.p.pitch + b.pitch - a.pitch, -84, 84);
          this.pathStep = next;
        }
        if (this.pathStep >= path.length) {
          this.guided = false;
        }
      } else {
        let slope = (Player.routeY(this.p.x + 0.3) - Player.routeY(this.p.x - 0.3)) / 0.6;
        let step = ((this.fast ? 3.6 : 1.54) * dt) / Math.sqrt(1 + slope * slope);
        let x = Math.min(routeEnd, this.p.x + step),
          y = Player.routeY(x);
        if (!holdForLight(this.p.x, 1, time) && !blocked(x, y, boxes)) {
          let a = streetView(this.p.x),
            b = streetView(x);
          this.turn(b.yaw - a.yaw, b.pitch - a.pitch);
          this.p.x = x;
          this.p.y = y;
        }
        if (this.p.x >= routeEnd) {
          this.guided = false;
        }
      }
    }
    let k = (i) => {
      return this.keys.has(i);
    };
    this.turn(95 * dt * (k(123) - k(124)), 80 * dt * (k(126) - k(125)));
    let a = this.p.yaw * 0.0174532925,
      l = k(13) - k(1),
      r = k(2) - k(0),
      step = (dt * (this.fast ? sprintSpeed : 1.68)) / Math.max(1, Math.hypot(l, r));
    if (this.inspecting) {
      step *= 0.28;
    }
    let x = this.p.x + (l * Math.cos(a) + r * Math.sin(a)) * step,
      y = this.p.y + (l * Math.sin(a) - r * Math.cos(a)) * step;
    if (this.fast && (l || r)) {
      sprint(this.p, x - this.p.x, y - this.p.y, boxes, blocked, surface);
    } else if (l || r) {
      const support = this.p.floor;
      if (!blocked(x, this.p.y, boxes, support) && Math.abs(surface(x, this.p.y, support) - support) <= 0.34) {
        this.p.x = x;
      }
      if (!blocked(this.p.x, y, boxes, support) && Math.abs(surface(this.p.x, y, support) - support) <= 0.34) {
        this.p.y = y;
      }
    }
    let distance = Math.hypot(this.p.x - before.x, this.p.y - before.y);
    this.phase += distance * (this.fast ? 4.3 : 8.74);
    this.bob += ((distance > 0 ? 0.013 : 0) - this.bob) * Math.min(1, dt * 11);
    if (this.bob < 0.00003) {
      this.bob = 0;
    }
    if (distance > 0 || this.guided) {
      this.eye = 1.655;
    }
    if (this.descent > 0 || this.inspecting) {
      let ease = (t) => {
        return t * t * (3 - 2 * t);
      };
      let f = ease(this.descent);
      this.descent = clamp(this.descent + (this.inspecting ? 1.8 : -1.8) * dt, 0, 1);
      let g = ease(this.descent);
      this.turn(0, this.headTilt * (f - g));
      this.eye = 1.655 - 1.232 * g;
      this.bob *= 1 - 0.75 * g;
    }
    this.p.floor = surface(this.p.x, this.p.y, this.p.floor);
    let target = this.eye + this.p.floor + this.bob * Math.sin(this.phase);
    this.z = Math.abs(target - this.z) < 0.00004 ? target : this.z + (target - this.z) * Math.min(1, dt * 22);
  }
}
