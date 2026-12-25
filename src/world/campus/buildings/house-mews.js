import { clamp, V, duplicate } from '../../../engine/geometry/math.js';
import { axis } from '../../../simulation/campus/plan.js';
import { box, tile, quad, rod, PI, face } from '../core/geometry.js';
import { M, scene, group } from '../../../engine/geometry/context.js';
import { Random, housesTone, housesWall } from './house-joinery.js';
import { Z, X, Y } from '../../../simulation/campus/coordinates.js';
import { housesRadial, housesPlace, Hosta, Spirea, Sedge } from '../landscape/house-flora.js';
import { fragment, weeds } from './house-borders.js';

// The alleys collect water along a shallow centre depression. There are
// lower, worn wheel tracks, a broken longitudinal seam, and raised lips.
export class Alley {
  constructor(a, b, s, h) {
    this.x0 = a;
    this.x1 = b;
    this.side = s;
    this.length = h;
    this.phase = 0.413 * a + s * 3.14159;
    this.broad = b - a > 5;
    this.drive = h < 5;
    {
    }
  }
  edge(d) {
    return this.broad && !this.drive ? Math.min(0.392, d * 0.142) : 0;
  }
  half(d) {
    return (this.x1 - this.x0) * 0.5 - this.edge(d);
  }
  middle() {
    return (this.x0 + this.x1) * 0.5;
  }
  grade(u, d) {
    let t = clamp(d * 0.727, 0, 1),
      x = u * this.half(d);
    let pulse = (a) => {
      return Math.exp(-a * a);
    };
    let low = pulse(x / 0.23);
    let wheel = pulse((Math.abs(x) - 0.763 - 0.057 * Math.sin(d * 1.15 + this.phase)) / 0.227);
    let worn = 0.0034 * Math.sin(d * 1.38 + this.phase) * Math.sin(2.96 * x + d * 0.88);
    let noise = 0.0019 * Math.sin(x * 16.17 - d * 9.46 + this.phase) + 0.0017 * Math.sin(x * 5.7 + d * 6.98);
    let slope = this.drive ? 0.0014 * d : 0.0042 * Math.abs(u) - 0.0062 * low - 0.0027 * wheel;
    return Math.max(0.1377, 0.1465 + t * (slope + worn + noise));
  }
  at(u, d, z) {
    let x = this.middle() + u * this.half(d);
    return new V(x, axis(x) + this.side * (9.836 + d), z);
  }
  channel(d, round) {
    let q = this.at(0, d, this.grade(0, d) + 0.0022);
    let s = round ? 0.217 : 0.311;
    let rim = 0x5b5347;
    box(
      q.sub(new V(s + 0.066, s + 0.072, 0.033)),
      q.add(new V(s + 0.066, s + 0.072, 0.009)),
      tile('aging', 3, 0xb7a999),
    );
    box(q.sub(new V(s, s, 0.006)), q.add(new V(s, s, 0.012)), new M(0x2b2926));
    for (let t of [-1, 1]) {
      box(q.add(new V(-s, t * s - 0.016, 0.009)), q.add(new V(s, t * s + 0.016, 0.031)), new M(rim, 0.22));
      box(q.add(new V(t * s - 0.016, -s, 0.009)), q.add(new V(t * s + 0.016, s, 0.031)), new M(rim, 0.22));
    }
    let n = round ? 8 : 11;
    for (let j = 1; j < n; j++) {
      let u = -s + (2 * s * j) / n;
      box(q.add(new V(u - 0.008, -s, 0.011)), q.add(new V(u + 0.008, s, 0.029)), new M(0x655949, 0.246));
    }
    for (let y of [-0.104, 0.104]) {
      box(q.add(new V(-s, y - 0.009, 0.011)), q.add(new V(s, y + 0.009, 0.026)), new M(rim, 0.214));
    }
  }
  surface(seed) {
    let r = new Random((seed + (this.side > 0 ? 431 : 157)) >>> 0);
    let n = Math.trunc(Math.ceil((this.x1 - this.x0) / 0.156));
    let k = Math.trunc(n / 2);
    let previous = Array.from({ length: n + 5 }, () => new V()),
      row = Array.from({ length: n + 5 }, () => new V());
    let shade = Array(n + 5).fill(0);
    let distance = 0,
      drift = 0;
    let j = 0;
    for (;;) {
      let d = distance,
        halfWidth = this.half(d);
      drift = 0.727 * drift + r.sample(-0.119, 0.137);
      let offset = this.broad ? (this.side > 0 ? -0.829 : 1.134) : this.side > 0 ? 0.221 : -0.367;
      let crack = (offset + 0.137 * Math.sin(this.phase + d * 0.76) + drift * 0.6) / halfWidth;
      let state = clamp(Math.sin(0.96 * d + this.phase) * 0.761 + 0.384 + r.sample(-0.22, 0.28), 0, 1);
      if (this.drive) {
        state *= 0.367;
      }
      if (this.broad && this.side < 0) {
        state *= clamp((d - 3.62) * 0.84, 0, 1);
      }
      if (!this.broad && this.side < 0) {
        state *= 0.57;
      }
      let damage = 0.0012 + 0.0101 * state;
      for (let i = 0; i <= n + 4; i++) {
        let idx = i - k;
        let u = 0;
        if (idx < 0) {
          u = -1 + ((crack + 1) * (i + 0.01)) / k;
        } else {
          if (idx > 4) {
            u = crack + ((1 - crack) * (idx - 4)) / (n - k);
          } else {
            u = crack + ((idx - 2) * (0.006 + 0.012 * state)) / halfWidth;
          }
        }
        if (i == 0) {
          u = -1;
        }
        let height = this.grade(u, d);
        if (idx >= 0 && idx <= 4) {
          if (idx == 2) {
            height -= damage;
          } else {
            if (idx == 1 || idx == 3) {
              height += damage * 0.37;
            }
          }
        }
        row[i] = this.at(u, d, Math.max(height, 0.1348));
        let x = halfWidth * u;
        let ruts = Math.exp(-Math.pow((Math.abs(x) - 0.741) / 0.241, 2));
        let stain =
          0.043 * Math.sin(this.phase + 1.309 * d) + 0.031 * Math.sin(3.33 * d + 2.38 * x) + r.sample(-0.034, 0.033);
        let grain = (this.drive ? 0.964 : this.broad ? 0.833 : 0.914) + 0.071 * ruts + stain;
        if (this.broad && !this.drive && d > 1.13 && d < 2.27 && this.side < 0) {
          grain *= 0.72;
        }
        if (Math.abs(u) > 0.86) {
          grain -= 0.036;
        }
        shade[i] = housesTone(this.drive ? 0xe6d9ca : 0xe5ded7, grain);
        if (idx == 2) {
          shade[i] = housesTone(shade[i], 1 - 0.793 * state);
        }
        if (!i || !j) {
          continue;
        }
        let a = previous[i - 1].clone(),
          b = previous[i].clone(),
          c = row[i].clone(),
          d0 = row[i - 1].clone();
        let start = scene.v.length;
        let mat = tile('road', 4.35);
        if (this.side > 0) {
          quad(a.clone(), b.clone(), c.clone(), d0.clone(), mat);
        } else {
          quad(a.clone(), d0.clone(), c.clone(), b.clone(), mat);
        }
        for (let k = start; k < scene.v.length; k++) {
          let right = scene.v[k].p.sub(b).len() < 0.0003 || scene.v[k].p.sub(c).len() < 0.0003;
          scene.v[k].rgb = shade[i - (right ? 0 : 1)] >>> 0;
        }
      }
      [previous, row] = [row, previous];
      j++;
      if (distance >= this.length) {
        break;
      }
      let step = distance < 7 ? 0.163 : distance < 18 ? 0.373 : 0.887;
      if (distance < 3 && this.broad) {
        step = 0.124;
      }
      distance = Math.min(this.length, distance + step);
    }
    if (!this.drive) {
      if (this.broad && this.side < 0) {
        let d = 5.521;
        let p = this.at(0.059, d, this.grade(0.059, d));
        rod(p.sub(Z.scale(0.013)), p.add(Z.scale(0.014)), 0.398, tile('grit', 2, 0xb8b1ac), 17);
        rod(p.add(Z.scale(0.012)), p.add(Z.scale(0.026)), 0.326, new M(0x574c40, 0.226), 23);
        rod(p.add(Z.scale(0.023)), p.add(Z.scale(0.028)), 0.292, new M(0x383531, 0.233), 23);
        for (let i = 0; i < 24; i++) {
          let edge = housesRadial((i * PI) / 12);
          let a = p.add(edge.scale(0.107)).add(Z.scale(0.03)),
            b = p.add(edge.scale(0.27)).add(Z.scale(0.03));
          rod(a.clone(), b.clone(), 0.008, new M(0x5d5547, 0.226), 4);
        }
      } else {
        this.channel(this.side > 0 ? (this.broad ? 12.21 : 8.42) : 6.32, !this.broad);
      }
    }
    for (let i of [-1, 1]) {
      let distance = 0;
      while (distance < Math.min(this.length, 26)) {
        let d1 = distance,
          l = r.sample(0.559, 1.882),
          d2 = Math.min(this.length, d1 + l);
        let border = this.drive ? 0.101 : this.broad ? 0.291 : 0.051;
        let a = this.at(i, d1, this.grade(i, d1) + 0.0019),
          b = this.at(i, d2, this.grade(i, d2) + 0.0027);
        let sideVector = X.scale(border * i);
        if (this.broad && !this.drive && d1 > 0.163) {
          let p = a.add(sideVector).add(Z.scale(r.sample(0.007, 0.029))),
            q = b.add(sideVector).add(Z.scale(r.sample(0.003, 0.027)));
          quad(a.clone(), b.clone(), q.clone(), p.clone(), tile('grit', 2.2, 0xb5ac9c));
          quad(p.clone(), q.clone(), q.sub(Z.scale(0.039)), p.sub(Z.scale(0.046)), new M(0x665a4e));
        }
        for (let j = 0; j < (d1 < 9 ? 32 : 7); j++) {
          let u = i * r.sample(0.902, 1.015),
            d = r.sample(d1, d2);
          let point = this.at(u, d, this.grade(u, d) + 0.0004);
          fragment(
            point.clone(),
            r,
            housesTone(j % 2 ? 0x8f8575 : 0x6a5b43, r.sample(0.73, 1.08)),
            r.sample(0.008, 0.031),
            j % 3 == 1,
          );
          if (d1 < 12 && j % 5 == 2) {
            point = this.at(i, d, 0.136).add(X.scale(i).scale(r.sample(0.026, border + 0.126)));
            weeds(point.clone(), r, r.index(6) + 3, r.sample(0.05, 0.147));
          }
        }
        distance = d2;
      }
    }
  }
}

export function mewsSurface(x0, x1, side, length, seed) {
  new Alley(x0, x1, side, length).surface(seed);
}

// Moulded carts at the service gates, with tapered sides, rollers, hood,
// axle, operating handle and an inset panel cast into the front.
export function bin(w, c, d, type) {
  let width = type == 2 ? 0.238 : 0.304,
    t = type == 2 ? 0.231 : 0.322,
    h = type == 2 ? 0.837 : 0.973;
  let color = type == 0 ? 0x325c81 : type == 1 ? 0x484c49 : 0x3c593f;
  let lid = type == 0 ? 0x2c5077 : type == 1 ? 0x343839 : 0x405c3e;
  let body = new M(color, 0.218);
  let z = 0.166;
  let point = (x, y, level) => {
    return w.at(c + x, d + y, z + level);
  };
  let outline = [
    point(-width, -t + 0.047, h),
    point(-width + 0.051, -t, h),
    point(width - 0.051, -t, h),
    point(width, -t + 0.047, h),
    point(width, t - 0.045, h),
    point(width - 0.05, t, h),
    point(-width + 0.05, t, h),
    point(-width, t - 0.045, h),
  ];
  let centre = point(0, 0, h);
  for (let i = 0; i < 8; i++) {
    let a = outline[i].clone(),
      b = outline[(i + 1) % 8].clone();
    let p = centre.add(a.sub(centre).scale(0.823)).sub(Z.scale(h)),
      q = centre.add(b.sub(centre).scale(0.823)).sub(Z.scale(h));
    quad(a.clone(), b.clone(), q.clone(), p.clone(), duplicate(body));
    quad(a.clone(), b.clone(), centre.clone(), centre.clone(), new M(housesTone(color, 0.87)));
  }
  let xL = c - width,
    xR = c + width,
    y = d + t,
    cap = z + h;
  w.slab(
    xL - 0.016,
    xR + 0.016,
    d - t - 0.013,
    y + 0.015,
    cap - 0.127,
    cap - 0.074,
    new M(housesTone(color, 0.985), 0.219),
  );
  w.slab(xL - 0.024, xR + 0.024, d - t - 0.018, y + 0.027, cap - 0.024, cap + 0.027, new M(lid, 0.202));
  w.slab(
    xL + 0.051,
    xR - 0.051,
    d - t + 0.058,
    y - 0.041,
    cap + 0.018,
    cap + 0.063,
    new M(housesTone(lid, 1.067), 0.206),
  );
  for (let x of [xL + 0.079, xR - 0.079]) {
    w.slab(x - 0.009, x + 0.016, d - t + 0.053, y - 0.065, cap + 0.057, cap + 0.076, new M(lid));
    w.slab(x - 0.021, x + 0.021, d - t - 0.084, d - t + 0.013, cap - 0.07, cap + 0.038, new M(lid));
  }
  rod(
    w.at(xL + 0.034, d - t - 0.081, cap - 0.044),
    w.at(xR - 0.034, d - t - 0.081, cap - 0.044),
    0.019,
    new M(lid, 0.26),
    7,
  );
  for (let s of [-1, 1]) {
    let x = c + s * (width - 0.028);
    let p = w.at(x, d - t + 0.058, 0.244);
    rod(p.sub(w.u.scale(0.029)), p.add(w.u.scale(0.029)), 0.111, new M(0x2a2b2b, 0.12), 10);
    rod(p.sub(w.u.scale(0.032)), p.add(w.u.scale(0.032)), 0.055, new M(0x4b4e4d, 0.224), 8);
  }
  rod(w.at(xL, d - t + 0.058, 0.244), w.at(xR, d - t + 0.058, 0.244), 0.024, new M(0x444749, 0.28), 6);
  if (type == 2) {
    w.slab(c - 0.059, c + 0.059, y - 0.016, y + 0.048, cap - 0.198, cap + 0.037, new M(0x363a39, 0.186));
    w.slab(c - 0.036, c + 0.036, y + 0.042, y + 0.067, cap - 0.071, cap + 0.047, new M(0xa6a7a1, 0.229));
  }
  let label = point(-0.082, t * 0.923, h * 0.53);
  face(label.clone(), w.u.scale(0.164), Z.scale(0.082).add(w.out.scale(0.007)), new M(housesTone(color, 1.15), 0.22));
  w.obstacle(xL, xR, d - t - 0.06, y + 0.018);
}

export function services() {
  group('Willcocks / service entries');
  let east = new housesWall(new V(0, 0, 0), Y.clone()),
    west = new housesWall(new V(0, 0, 0), Y.scale(-1));
  bin(east, 18.273, 63.337, 0);
  bin(east, 18.994, 63.345, 1);
  bin(west, 21.764, -67.376, 2);
  bin(west, 22.418, -67.32, 0);
  bin(east, -27.436, 62.943, 1);
  bin(east, -28.23, 62.931, 2);
  bin(west, -20.732, -101.937, 2);
  bin(west, -21.471, -101.926, 1);
  bin(east, -21.336, 94.086, 0);
  bin(east, -22.119, 94.032, 1);
  bin(west, 14.863, -101.478, 1);
  for (let y of [12.92, 13.819, 14.724, 15.685]) {
    housesPlace(y > 14.37 ? Hosta : Spirea, new V(62.966 + 0.11 * Math.sin(y * 2.39), y, 0.138), y, 0.81, 0.909);
    housesPlace(y > 14 ? Sedge : Hosta, new V(67.103, y + 0.163, 0.136), y * 0.938, 0.5, 0.766);
  }
}
