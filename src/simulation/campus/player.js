import { walk } from '../walking.js';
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
    this.eye = this.standingEye = eye;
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
  stand(height = 1.655) {
    this.inspecting = false;
    this.descent = this.headTilt = 0;
    this.eye = this.standingEye = height;
  }
  jump(to, height = 1.655) {
    this.stand(height);
    this.p = to;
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
    const before = duplicate(this.p);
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
    walk(this, dt, before, boxes, blocked, surface);
  }
}
