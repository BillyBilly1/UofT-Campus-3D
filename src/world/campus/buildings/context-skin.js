import { V, clamp, append, duplicate } from '../../../engine/geometry/math.js';
import { PI, quad, face as _face, tile } from '../core/geometry.js';
import { Z } from '../../../simulation/campus/coordinates.js';
import { M } from '../../../engine/geometry/context.js';
import { Dice } from './design.js';
import { glazing, upperPane } from './interiors.js';
import { routes, links } from '../../../simulation/campus/plan.js';
import { paths } from '../../../simulation/campus/north-routes.js';

// The municipal layer contains coincident parts (podiums, penthouses
// and entire overlapping annexes). Work from the union of their vertical
// sections before placing windows. A face can start above another roof.
export function area(p) {
  let a = 0;
  for (let j = 0; j < p.p.length; j++) {
    let u = p.p[j].clone(),
      w = p.p[(j + 1) % p.p.length].clone();
    a += u.x * w.y - u.y * w.x;
  }
  return a * 0.5;
}

export function contains(p, q) {
  if (q.x < p.left || q.x > p.right || q.y < p.bottom || q.y > p.top) {
    return false;
  }
  let yes = false;
  for (let j = 0, k = p.p.length - 1; j < p.p.length; k = j++) {
    let a = p.p[k].clone(),
      b = p.p[j].clone();
    if (Math.trunc(a.y > q.y) != Math.trunc(b.y > q.y) && q.x < a.x + ((q.y - a.y) * (b.x - a.x)) / (b.y - a.y)) {
      yes = !yes;
    }
  }
  return yes;
}

export function skinDot(a, b) {
  return a.x * b.x + a.y * b.y;
}

export function close(a, b) {
  return a.right + 0.13 > b.left && a.left - 0.13 < b.right && a.top + 0.13 > b.bottom && a.bottom - 0.13 < b.top;
}

export const sectors = 1024;

export const bins = 72;

// Conservatively decide which faces need articulated bays. The envelope
// stores the highest elevation angle already blocked in front of each
// walker position. This only chooses a modelling scale. It never hides
// the underlying mass or changes when the camera moves.
export class Eye {
  constructor(x, y) {
    this.p = new V(x, y, 1.78);
    this.slope = Array(sectors * bins).fill(0);
    {
    }
  }
  static azimuth(q) {
    return Math.trunc((Math.atan2(q.y, q.x) + PI) * (sectors / (2 * PI))) & (sectors - 1);
  }
  mark(b) {
    let farX = clamp(this.p.x, b.left, b.right) - this.p.x,
      farY = clamp(this.p.y, b.bottom, b.top) - this.p.y;
    if (farX * farX + farY * farY > 360 * 360 || b.height < 2) {
      return;
    }
    for (let i = 0; i < b.p.length; i++) {
      let a = b.p[i].sub(this.p.clone()),
        d = b.p[(i + 1) % b.p.length].sub(this.p.clone()).sub(a);
      a.z = 0;
      let w = d.len();
      if (w < 0.02 || d.cross(a).z >= 0) {
        continue;
      }
      let h = Math.max(1, a.add(d.scale(clamp(-skinDot(a.clone(), d.clone()) / (w * w), 0, 1))).len());
      let n = clamp(Math.trunc(Math.ceil((187 * w) / h)), 1, 1130);
      for (let j = 0; j <= n; j++) {
        let q = a.add(d.scale(j / n));
        let r = q.len();
        if (r < 2.3 || r >= 360) {
          continue;
        }
        let cell = bins * Eye.azimuth(q.clone()) + Math.trunc(r * 0.2);
        let s = this.slope[cell];
        this.slope[cell] = Math.max(s, (b.height - 2.2) / r);
      }
    }
  }
  seal() {
    for (let i = 0; i < sectors; i++) {
      for (let j = 1; j < bins; j++) {
        let k = bins * i + j;
        this.slope[k] = Math.max(this.slope[k - 1], this.slope[k]);
      }
    }
  }
  visible(q, height, distance) {
    if (distance < 18) {
      return true;
    }
    let bin = Math.min(bins - 1, Math.max(0, Math.trunc(0.2 * distance) - 2));
    return this.slope[bins * Eye.azimuth(q.clone()) + bin] * distance < height - 0.05;
  }
}

// The old exposure samples concentrate on Willcocks. The other streets
// and paths must also contribute to the modelling distance, including the
// middle of long segments with neither end in front of the facade.
const approaches = [
  ...links, ...routes, ...paths.map(({x,y,u,v})=>[x,y,u,v]),
].map(([x,y,u,v]) => {
  const dx=u-x, dy=v-y;
  return {x,y,dx,dy,inv:1/Math.max(dx*dx+dy*dy,1e-6)};
});

function streetRange(a,b,n,initial) {
  let best=Math.min(86,initial)**2;
  for (const t of [.08,.5,.92]) {
    const x=a.x+(b.x-a.x)*t, y=a.y+(b.y-a.y)*t;
    for (const line of approaches) {
      const u=x-line.x, v=y-line.y;
      const k=clamp((u*line.dx+v*line.dy)*line.inv,0,1);
      const dx=k*line.dx-u, dy=k*line.dy-v;
      const d=dx*dx+dy*dy;
      if (d<best && dx*n.x+dy*n.y>.23) best=d;
    }
  }
  // These are conservative estimates of street proximity. Outside this
  // radius keep the original occlusion-aware far geometry.
  return best < 86*86 ? Math.min(initial,Math.sqrt(best)) : initial;
}

export class Exposure {
  constructor(buildings) {
    this.eyes = [];
    {
      for (let side of [-1, 1]) {
        for (let x of [0, 35, 83, 123, 169, 219, 252, 293, 367, 424, 481]) {
          append(this.eyes, new Eye(x, side * 10));
        }
        for (let x of [129.7, 145.1, 159.3]) {
          append(this.eyes, new Eye(x, side * 25));
        }
        for (let x of [313, 325]) {
          append(this.eyes, new Eye(x, side * 19.5));
        }
        for (let x of [453, 470]) {
          append(this.eyes, new Eye(x, side * 34));
          if (side > 0) {
            append(this.eyes, new Eye(x, 73.2));
            append(this.eyes, new Eye(x, 117.4));
          }
        }
      }
      for (let x of [502, 533, 547]) {
        append(this.eyes, new Eye(x, 121));
        if (x > 526) {
          for (let y of [148.33, 171.4, 186.2, 203.3]) {
            append(this.eyes, new Eye(x, y));
          }
        }
      }
      for (let eye of this.eyes) {
        for (let b of buildings) {
          eye.mark(b);
        }
        eye.seal();
      }
    }
  }
  view(a, b, n, height) {
    let d = 10000;
    for (let e of this.eyes) {
      let front = skinDot(e.p.sub(a), n.clone());
      if (front < 0.23) {
        continue;
      }
      for (let f of [0.071, 0.5, 0.929]) {
        let q = a.add(b.sub(a).scale(f)).sub(e.p.clone());
        let depth = Math.hypot(q.x, q.y);
        if (depth >= d || depth > 465) {
          continue;
        }
        let test = depth * (1.12 - (0.12 * front) / depth);
        if (test >= d || !e.visible(q.clone(), height, depth)) {
          continue;
        }
        d = Math.min(test, d);
      }
    }
    return d > 35 ? streetRange(a,b,n,d) : d;
  }
}

export class Front {
  constructor(a, b) {
    this.o = a.clone();
    this.u = b.sub(a).unit();
    this.n = Z.cross(this.u.clone());
    this.width = b.sub(a).len();
    {
    }
  }
  at(x, z, d = 0) {
    return this.o.add(this.u.scale(x)).add(Z.scale(z)).add(this.n.scale(d));
  }
  panel(a, b, low, high, d, mat) {
    if (b - a < 0.001 || high - low < 0.001) {
      return;
    }
    quad(this.at(b, low, d), this.at(a, low, d), this.at(a, high, d), this.at(b, high, d), mat);
  }
  ledge(a, b, low, high, back, d, mat) {
    if (b - a < 0.001 || high - low < 0.001 || d - back < 0.001) {
      return;
    }
    this.panel(a, b, low, high, d, mat);
    quad(this.at(a, high, back), this.at(b, high, back), this.at(b, high, d), this.at(a, high, d), mat);
    quad(this.at(b, low, back), this.at(a, low, back), this.at(a, low, d), this.at(b, low, d), mat);
    quad(this.at(b, low, back), this.at(b, low, d), this.at(b, high, d), this.at(b, high, back), mat);
    quad(this.at(a, high, back), this.at(a, high, d), this.at(a, low, d), this.at(a, low, back), mat);
  }
  wedge(a, b, low, high, d, mat) {
    let p = this.at((a + b) * 0.5, high, d);
    quad(this.at(b, low, d), this.at(a, low, d), p.clone(), p.clone(), mat);
  }
  line(a, z, b, h, d, w, mat) {
    let p = this.at(a, z, d),
      q = this.at(b, h, d);
    _face(p.clone(), q.sub(p), q.sub(p).cross(this.n.clone()).unit().scale(w), mat);
  }
}

export class skinStyle {
  constructor(p) {
    this.family = 0;
    this.brick = new M();
    this.ledge = new M();
    this.frame = new M();
    this.roof = 0;
    this.pitch = 0;
    this.house = false;
    {
      let key = p.id >>> 0;
      let d = new Dice(((Math.imul(1397, key) >>> 0) + 541) >>> 0);
      this.house = p.height >= 5 && p.height < 11.85 && (p.right < 134 || p.left < 0 || p.right > 478);
      this.family = this.house ? 0 : p.height > 28 ? 3 + (key % 2 | 0) : 1 + (key % 2 | 0);
      if (p.id == 138754 || p.id == 138756) {
        this.family = 5;
      }
      if (p.id == 138837 || p.id == 138845 || p.id == 138846 || p.id == 138841) {
        this.family = 6;
      }
      if (p.id == 138761 || p.id == 138763 || p.id == 138757) {
        this.family = 7;
      }
      if (p.id == 138611 || p.id == 138621 || p.id == 138624 || p.id == 138616 || p.id == 138617) {
        this.family = 8;
      }
      this.pitch = this.house
        ? 3.11
        : this.family == 5
          ? 3.504
          : this.family == 7
            ? 3.713
            : this.family == 8
              ? 3.475
              : 3.423;
      let shade = d.pick([0xdfcbb5, 0xddd1bf, 0xe2dace, 0xbeaa9b, 0xd5c5b8]);
      if (this.family == 0 || this.family == 1 || this.family == 6 || this.family == 7 || this.family == 8) {
        let red = this.family == 6 || this.family == 8 || (!this.family && key % 3 != 0);
        if (this.family == 7) {
          shade = 0xc4ada4;
        }
        this.brick = tile(red ? 'terracotta' : 'wine', 3.1, shade);
      } else {
        if (this.family == 2) {
          this.brick = tile('buff', 2.25, shade);
        } else {
          this.brick = new M(
            this.family == 5 ? 0xa4a19a : d.pick([0x8a8379, 0xa4958d, 0x9e9ea0, 0x948b7b, 0xb1ada6, 0x958a82]),
            0.08,
          );
        }
      }
      this.ledge = new M(
        this.family == 8 ? 0xc5b69e : d.pick([0x938b84, 0xbab2a9, 0x948c7e, 0xb8a993, 0xada194]),
        0.12,
      );
      this.frame = new M(
        this.house && key % 3 ? 0xbdb2a0 : d.pick([0x635f59, 0x373435, 0x43464b, 0x6d6c69, 0x4f4642]),
        0.29,
      );
      this.roof = d.pick([0x454443, 0x4d4846, 0x454653, 0x625b55]);
    }
  }
}

export function skinBay(w, t, a, b, low, high, dice, distance, door) {
  let depth = 0.102;
  let near = distance < 74,
    close = distance < 37;
  let tint = dice.pick([0x445461, 0x4d5961, 0x394650, 0x394957, 0x4c575a, 0x53636b, 0x6c7477]);
  let lamp = dice.sample() < 0.081;
  if (distance > 128) {
    w.panel(a, b, low, high, 0.045, lamp ? new M(0xba9d71, -1.34) : new M(tint, 0.343));
    if (b - a > 2.2) {
      w.panel((a + b) * 0.5 - 0.043, (a + b) * 0.5 + 0.043, low, high, 0.101, duplicate(t.frame));
    }
    return;
  }
  w.panel(a - 0.079, b + 0.079, low - 0.075, high + 0.082, 0.043, duplicate(t.frame));
  if (near) {
    let curtain = dice.pick([0x9d9287, 0x777671, 0x68666a, 0x807565, 0x8b847b]);
    w.panel(a, b, low, high, 0.05, lamp ? new M(0xc6ab82, -1.344) : new M(0x27303a, 0.203));
    if (!door && dice.sample() < 0.631) {
      let bottom = high - (high - low) * dice.sample(0.137, 0.836);
      w.panel(a, b, bottom, high, 0.063, new M(curtain));
      w.panel(a, b, bottom, bottom + 0.045, 0.071, new M(0xa29888));
    }
    w.panel(a, b, low, high, depth, glazing(upperPane));
  } else {
    w.panel(a, b, low, high, depth, lamp ? new M(0xb3966d, -1.33) : new M(tint, 0.375));
  }
  let z = high - (high - low) * (t.house || door ? 0.42 : 0.254);
  if (distance < 98) {
    w.panel(a, b, z - 0.04, z + 0.039, 0.128, duplicate(t.frame));
  }
  let panes = Math.max(1, Math.trunc(Math.round((b - a) / (t.family == 5 ? 1.23 : 1.38))));
  for (let j = 1; j < panes; j++) {
    let x = a + ((b - a) * j) / panes;
    w.panel(x - 0.043, x + 0.043, low, high, 0.131, duplicate(t.frame));
  }
  if (door) {
    let mid = (a + b) * 0.5;
    w.ledge(a, b, low, low + 0.838, 0.07, 0.158, new M(0x403b35));
    w.ledge(mid - 0.291, mid + 0.291, low + 0.263, low + 0.676, 0.142, 0.172, new M(0x4c433c));
    w.ledge(a - 0.27, b + 0.27, high + 0.134, high + 0.248, 0.02, 0.772, duplicate(t.ledge));
    for (let j = 0; j < 3; j++) {
      w.ledge(a - 0.141, b + 0.141, 0.081, 0.659 - 0.174 * j, 0.12 + 0.267 * j, 0.4 + 0.267 * j, duplicate(t.ledge));
    }
  } else {
    if (close || t.house || t.family == 8) {
      w.ledge(a - 0.137, b + 0.137, low - 0.154, low - 0.072, 0.01, 0.239, duplicate(t.ledge));
      w.panel(a - 0.118, b + 0.118, high + 0.075, high + 0.184, 0.083, duplicate(t.ledge));
    } else {
      w.panel(a - 0.087, b + 0.087, low - 0.142, low - 0.059, 0.157, duplicate(t.ledge));
    }
  }
  if (close) {
    for (let x of [a - 0.055, b + 0.055]) {
      w.ledge(x - 0.036, x + 0.036, low - 0.054, high + 0.071, 0.024, 0.166, duplicate(t.frame));
    }
    w.ledge(a, b, z - 0.035, z + 0.026, 0.019, 0.161, duplicate(t.frame));
    if (t.family == 8) {
      let mid = (a + b) * 0.5;
      w.panel(mid - 0.024, mid + 0.024, low, high, 0.151, duplicate(t.frame));
    }
  }
}

export function peaked(w, t, h, dice, distance) {
  let W = w.width;
  if (W < 3.26 || distance > 174) {
    return;
  }
  let n = Math.max(1, Math.trunc(Math.round(W / 6.89)));
  let span = W / n;
  for (let i = 0; i < n; i++) {
    let a = i * span + 0.026,
      b = a + span - 0.052,
      c = (a + b) * 0.5;
    let height = Math.min(2.35, (b - a) * dice.sample(0.293, 0.465));
    let high = h + height;
    w.wedge(a, b, h - 0.035, high, 0.072, duplicate(t.brick));
    for (let x of [a, b]) {
      let p = w.at(x, h - 0.081, 0.309),
        q = w.at(c, high + 0.07, 0.309);
      quad(p.clone(), q.clone(), q.sub(w.n.scale(3.811)), p.sub(w.n.scale(3.811)), new M(t.roof));
      w.line(x, h, c, high, 0.331, (x < c ? 1 : -1) * 0.146, duplicate(t.ledge));
    }
    w.wedge(a, b, h - 0.03, high, -3.49, duplicate(t.brick));
    if (height > 1.14) {
      w.panel(c - 0.436, c + 0.436, h + 0.014, h + height * 0.539, 0.129, duplicate(t.frame));
      w.panel(c - 0.339, c + 0.339, h + 0.131, h + height * 0.521, 0.18, new M(0x40505c, 0.356));
      w.panel(c - 0.027, c + 0.027, h + 0.111, h + height * 0.51, 0.205, duplicate(t.frame));
    }
    if (dice.sample() < 0.58) {
      w.ledge(a + 0.328, a + 0.834, h - 0.14, h + height * 0.77, -3.225, -2.608, duplicate(t.brick));
    }
  }
}

export function decorate(w, t, low, h, distance, key) {
  let W = w.width;
  let dice = new Dice(((Math.imul(key, 3145739) >>> 0) ^ 3355113) >>> 0);
  if (distance > 312 || W < 1.28 || h - low < 1.39 || h < 3.18) {
    return;
  }
  if (t.house && distance < 174 && Math.abs(w.n.x) > 0.72 && Math.abs(w.o.x) < 38) {
    peaked(w, t, h, dice, distance);
  }
  let band = t.family == 5 || t.family == 6 || t.family == 7;
  let levels = Math.max(1, Math.trunc(Math.round(h / t.pitch)));
  let pitch = h / levels;
  let n = Math.max(1, Math.trunc(Math.round(W / (band ? 4.837 : t.house ? 3.13 : 3.382))));
  let span = W / n;
  if (span < 1.35) {
    return;
  }
  if (distance < 133) {
    w.ledge(0, W, h - 0.158, h + 0.023, -0.033, t.house ? 0.282 : 0.176, duplicate(t.ledge));
    if (low < 0.392) {
      w.panel(0, W, 0.061, 0.653, 0.012, new M(0x716a66));
    }
  }
  for (let j = 0; j < levels; j++) {
    let base = j * pitch;
    let sill = base + pitch * (t.house ? 0.294 : band ? 0.245 : 0.283),
      head = base + pitch * (t.house ? 0.839 : band ? 0.721 : 0.835);
    if (sill < low + 0.144) {
      continue;
    }
    if (band && distance < 154) {
      w.ledge(0.011, W - 0.011, sill - 0.166, sill - 0.019, 0.013, 0.176, duplicate(t.ledge));
      w.panel(0, W, head + 0.148, head + 0.259, 0.03, duplicate(t.ledge));
    }
    for (let i = 0; i < n; i++) {
      let center = (i + 0.5) * span;
      let ratio = t.house ? 0.415 : band ? 0.879 : t.family == 8 ? 0.461 : t.family == 2 ? 0.66 : 0.539;
      let half = Math.min(span * 0.5 - 0.184, span * ratio * 0.5);
      let door = t.house && !j && i % 2 == 1 && Math.abs(w.n.x) > 0.61 && Math.abs(w.o.x) < 38;
      skinBay(w, t, center - half, center + half, door ? 0.641 : sill, head, dice, distance, door);
      if (i && distance < 136 && band) {
        let x = i * span;
        w.ledge(x - 0.132, x + 0.132, base + 0.003, base + pitch - 0.003, 0.004, 0.22, duplicate(t.ledge));
      }
    }
  }
}
