import { walk } from '../walking.js';
import { duplicate, clamp } from '../../engine/geometry/math.js';
import { starts, surface, blocked } from './scene.js';
import { Traffic, walkers, wrapStreet, pedestrianLoop } from './traffic.js';
import { Spawn } from './coordinates.js';
import { npcEnabled } from '../config.js';

export class Player {
  constructor(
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
  ) {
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
    this.itinerary = null;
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
    this.z = surface(this.p.x, this.p.y) + this.eye;
  }
  visitTram(g) {
    Object.assign(this, new Player(undefined, undefined, undefined, undefined, undefined, new Set()));
    g.traffic = new Traffic();
    this.p = new Spawn(114.572, 2.488, -14, -6);
    for (let i = 0; i < 15203; ++i) {
      g.traffic.frame(126.69 / 15203, duplicate(this.p));
    }
    this.guided = this.tramWalk = true;
    g.update(0, duplicate(this.p));
    this.z = 1.655 + surface(this.p.x, this.p.y);
  }
  toggleRoute() {
    this.guided = !this.guided || this.tramWalk;
    this.tramWalk = false;
    if (this.guided) {
      this.stand();
      this.keys.clear();
      this.p = new Spawn(15.45, 2.78, -2, -4);
    }
  }
  startTour(g) {
    g.traffic = new Traffic();
    let stagger = (i, x) => {
      let w = duplicate(walkers[i]);
      let d = (w.speed > 0 ? 1 : -1) * (x - w.x);
      g.traffic.stride[i] = wrapStreet(d, 0, pedestrianLoop);
    };
    if (npcEnabled) {
      stagger(2, 29.2);
      stagger(4, 114.92);
      stagger(5, 67.72);
      stagger(19, 107.8);
      stagger(23, 101.42);
    }
    g.update(0, duplicate(this.p));
  }
  static routeY(x) {
    return 2.73 - 0.34 * clamp((x - 104) / 11, 0, 1);
  }
  turn(a, b) {
    this.p.yaw += a;
    this.p.pitch = clamp(this.p.pitch + b, -84, 84);
  }
  advance(dt, boxes, time = 0) {
    dt = Math.min(0.05, dt);
    const before = duplicate(this.p);
    if (this.itinerary?.active()) this.itinerary.advance(this.p, dt, this.fast, boxes, surface, blocked);
    if (this.guided) {
      if (this.tramWalk) {
        let x = Math.min(122.232, this.p.x + (7.66 / 6.5) * dt);
        let fraction = (x) => {
          return (x - 114.572) / 7.66;
        };
        let angle = (t) => {
          return t * t * (3 - 2 * t);
        };
        let u = fraction(x),
          y = 2.488 - 0.104 * u;
        if (!blocked(x, y, boxes)) {
          let d = angle(u) - angle(fraction(this.p.x));
          this.turn(-5 * d, 3 * d);
          this.p.x = x;
          this.p.y = y;
        }
        if (this.p.x >= 122.232) {
          this.guided = this.tramWalk = false;
        }
      } else {
        let x = Math.min(143, this.p.x + (this.fast ? 3.6 : 1.54) * dt),
          y = Player.routeY(x);
        if (!blocked(x, y, boxes)) {
          this.p.x = x;
          this.p.y = y;
        } else {
          this.guided = false;
        }
        if (x >= 143) {
          this.guided = false;
        }
      }
    }
    walk(this, dt, before, boxes, blocked, surface);
  }
}
