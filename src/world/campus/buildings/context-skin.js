import { V, clamp, append } from '../../../engine/geometry/math.js';
import { PI, quad, face as _face } from '../core/geometry.js';
import { Z } from '../../../simulation/campus/coordinates.js';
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
