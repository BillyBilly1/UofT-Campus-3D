import { sprint, sprintSpeed } from '../sprint.js';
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
    let before = duplicate(this.p);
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
      const support = surface(this.p.x, this.p.y);
      if (!blocked(x, this.p.y, boxes) && Math.abs(surface(x, this.p.y) - support) <= 0.34) {
        this.p.x = x;
      }
      if (!blocked(this.p.x, y, boxes) && Math.abs(surface(this.p.x, y) - support) <= 0.34) {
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
    let target = this.eye + surface(this.p.x, this.p.y) + this.bob * Math.sin(this.phase);
    this.z = Math.abs(target - this.z) < 0.00004 ? target : this.z + (target - this.z) * Math.min(1, dt * 22);
  }
}
