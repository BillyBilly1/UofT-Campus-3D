import { V, duplicate, clamp, upperBound } from '../../../engine/geometry/math.js';
import { Z } from '../../../simulation/campus/coordinates.js';
import { quad, rod } from '../core/geometry.js';
import { M, block, group } from '../../../engine/geometry/context.js';
import { glazing, upperPane, shopPane } from './interiors.js';
import { locate } from '../../../simulation/campus/north-walk.js';
import { Dice } from './design.js';
import { Front } from './context-skin.js';
import { site, cityscapeRoof } from './context.js';
import { wetmoreJoints } from './quad/west/college-roofs.js';

export class Bay {
  constructor(a = new V(), b = new V(), n = new V(), m = new V()) {
    this.a = a;
    this.b = b;
    this.n = n;
    this.m = m;
  }
  at(t, z, depth = 0) {
    return this.a
      .add(this.b.sub(this.a.clone()).scale(t))
      .add(this.n.add(this.m.sub(this.n.clone()).scale(t)).scale(depth))
      .add(Z.scale(z));
  }
  panel(l, r, low, high, d, color) {
    quad(this.at(r, low, d), this.at(l, low, d), this.at(l, high, d), this.at(r, high, d), duplicate(color));
  }
  cap(low, inside, outside, color) {
    quad(
      this.at(0, low, inside),
      this.at(1, low, inside),
      this.at(1, low, outside),
      this.at(0, low, outside),
      duplicate(color),
    );
  }
  fin(t, a, b, back, face, width, mat) {
    let p = this.at(t, a, back),
      q = this.at(t, a, face),
      v = Z.scale(b - a),
      w = this.broad().scale(width);
    quad(p.clone(), q.clone(), q.add(v), p.add(v), mat);
    quad(q.clone(), q.add(w), q.add(w).add(v), q.add(v), mat);
    quad(p.add(w), p.add(w).add(v), q.add(w).add(v), q.add(w), mat);
  }
  broad() {
    return this.b.sub(this.a.clone()).unit();
  }
}

export function collegeResidence(w, i, top, wilson, terrace, entry, d) {
  let stories = wilson ? 4 : 3;
  let lip = wilson ? 5.061 : 4.697,
    step = (top - lip) / stories;
  let stone = new M(0xb1a597, 0.0214),
    aluminum = new M(0x635f58, 0.403),
    bronze = new M(0x4d4941, 0.281);
  let base = terrace ? 1.502 : 0.164;
  for (let floor = 0; floor < stories; floor++) {
    let z = lip + step * floor,
      ledge = z + (wilson ? 1.765 : 1.446),
      head = z + step - 0.324;
    let brick = new M(d.tint(wilson ? 0x88584b : 0x965743, 0.051), 0.0215);
    w.panel(0, 1, z, ledge - 0.093, 0, duplicate(brick));
    w.panel(0, 1, ledge - 0.093, ledge, 0.013, stone);
    w.cap(ledge, -0.279, 0.096, duplicate(aluminum));
    w.panel(0, 1, ledge - 0.046, ledge, 0.096, duplicate(aluminum));
    w.panel(0, 1, ledge, head, -0.216, new M(d.pick([0x434a49, 0x424c50, 0x54534c, 0x303634, 0x43484b]), 0.337));
    for (let k = 0; k < 2; k++) {
      let a = k * 0.5,
        b = (k + 1) * 0.5;
      let edge = d.sample(0.12, 0.88);
      if (d.sample() < 0.66) {
        let h = ledge + (head - ledge) * edge;
        w.panel(a, b, h, head, -0.207, new M(d.pick([0x8e897f, 0xada191, 0x837d76, 0xa5a29a, 0x70695d]), 0.0218));
        w.panel(a, b, h, h + 0.021, -0.202, duplicate(aluminum));
      }
    }
    w.fin(0.49, ledge, head, -0.218, -0.176, 0.041, duplicate(bronze));
    w.fin(0.004, ledge, head, -0.219, -0.046, 0.081, stone);
    w.panel(0, 1, ledge + 0.013, head - 0.023, -0.181, glazing(upperPane));
    w.panel(0, 1, head - 0.039, head, -0.166, duplicate(bronze));
    w.panel(0, 1, ledge, ledge + 0.052, -0.162, duplicate(bronze));
    w.cap(head, 0.026, -0.26, new M(0x68594e));
    w.panel(0, 1, head, z + step, 0.002, duplicate(floor == stories - 1 ? stone : brick));
    if (floor == 0) {
      // This is the soffit above the recessed glazing. Wind it towards
      // the sidewalk and join the bottom of the aluminium edge strip.
      w.cap(z - 0.077, 0.077, -1.433, new M(0xa2998f, 0.0214));
      w.panel(0, 1, z - 0.077, z, 0.077, duplicate(aluminum));
    }
  }
  w.panel(0, 1, top - 0.364, top + 0.217, 0.027, stone);
  w.cap(top + 0.217, -0.874, 0.114, duplicate(aluminum));
  w.panel(0, 1, top + 0.196, top + 0.261, 0.109, duplicate(aluminum));
  let recess = wilson ? 1.158 : 0.696;
  let concrete = new M(d.tint(0xc8bfb0, 0.055), 0.0214);
  w.panel(0, 1, 0.047, base + 0.132, -recess, duplicate(concrete));
  w.panel(0, 1, base, lip - 0.014, -recess, new M(d.pick([0x4c5249, 0x4e584d, 0x474848, 0x514e4a]), 0.391));
  w.panel(0, 1, base, base + 0.114, -recess + 0.093, duplicate(bronze));
  for (let k of [0.005, 0.5]) {
    w.fin(k, base, lip - 0.01, -recess, -recess + 0.114, 0.069, duplicate(bronze));
  }
  w.panel(0, 1, base + 0.108, lip - 0.097, -recess + 0.061, glazing(shopPane));
  w.panel(0, 1, lip - 1.019, lip - 0.931, -recess + 0.102, duplicate(bronze));
  for (let k of [0.148, 0.681]) {
    let high = d.sample(1.98, 2.71) + base;
    w.panel(
      k,
      k + 0.228,
      base + 0.547,
      Math.min(high, lip - 0.069),
      -recess + 0.012,
      new M(d.tint(0x776556, 0.241), 0.177),
    );
    w.panel(k - 0.038, k + 0.259, high - 0.088, high - 0.029, -recess + 0.021, new M(0xb5ab94, 0.029));
  }
  w.panel(0, 1, lip - 0.147, lip - 0.054, -recess + 0.077, duplicate(aluminum));
  w.cap(base, -recess - 0.016, 0.19, stone);
  if (i % 2 == 0) {
    rod(w.at(0.035, 0.085, -0.204), w.at(0.035, lip, -0.204), 0.231, duplicate(concrete), 11);
    rod(w.at(0.035, base, -0.204), w.at(0.035, base + 0.11, -0.204), 0.241, new M(0x918679), 11);
  }
  if (entry) {
    for (let j = 0; j < 7; ++j) {
      let lo = w.at(j / 7, 0, -0.291),
        hi = w.at((j + 1) / 7, 0, -0.291);
      block(
        Math.min(lo.x, hi.x) - 0.023,
        Math.min(lo.y, hi.y) - 0.023,
        Math.max(lo.x, hi.x) + 0.023,
        Math.max(lo.y, hi.y) + 0.023,
      );
    }
    w.cap(0.171, -0.324, 0.514, stone);
    w.panel(0, 1, 0.136, 0.171, 0.514, stone);
    let width = w.b.sub(w.a.clone()).len();
    w.panel(0, 1, 0.114, 2.84, -0.32, new M(0x25272b));
    for (let k of [0, 0.5]) {
      w.panel(k + 0.035, k + 0.47, 0.326, 2.55, -0.302, new M(0x444f50, 0.372));
      w.panel(k + 0.046, k + 0.464, 0.338, 2.523, -0.285, glazing(shopPane));
      w.panel(k + 0.018, k + 0.477, 0.177, 0.326, -0.29, duplicate(bronze));
      w.panel(k + 0.019, k + 0.477, 0.808, 0.875, -0.271, duplicate(bronze));
      w.panel(k + 0.031, k + 0.478, 2.476, 2.568, -0.274, duplicate(bronze));
      w.fin(k + 0.02, 0.16, 2.668, -0.321, -0.23, 0.085, duplicate(bronze));
      let p = k < 0.1 ? 0.431 : 0.573;
      rod(w.at(p, 0.93, -0.207), w.at(p, 1.388, -0.207), 0.019, new M(0xb3ac92, 0.49), 7);
      for (let z of [0.93, 1.388]) {
        rod(w.at(p, z, -0.29), w.at(p, z, -0.207), 0.019, duplicate(aluminum), 6);
      }
    }
    w.panel(0, 1, 2.68, 2.89, -0.204, duplicate(bronze));
    w.panel(0, 1, 2.89, 3.19, 0.09, stone);
    w.cap(2.89, 0.09, -recess, stone);
    w.cap(3.19, -recess, 0.09, duplicate(aluminum));
    w.fin(0.006, 0.158, 3.23, -0.687, 0.087, 0.123, stone);
    w.fin(1 - 0.129 / width, 0.158, 3.23, -0.687, 0.087, 0.129, stone);
  }
  if (i % 5 == 1) {
    w.panel(0.38, 0.6, lip - 0.612, lip - 0.441, -recess + 0.157, new M(0xffedd1, 1.44));
  }
  if (terrace) {
    let depth = [
      1.38, 3.31, 5.43, 5.94, 5.22, 4.94, 4.85, 4.86, 5.27, 5.69, 5.9, 5.92, 5.96, 6.51, 7.02, 7.21, 7.13, 5.37, 2.19,
    ];
    let spoke = (o, n, d) => {
      while (d > 1.25 && locate(o.x + n.x * d, o.y + n.y * d, -0.69)) {
        d -= 0.19;
      }
      return d;
    };
    let h = clamp(i - 18, 0, depth.length - 2);
    let a = spoke(w.a.clone(), w.n.clone(), depth[h]),
      b = spoke(w.b.clone(), w.m.clone(), depth[h + 1]);
    let p = w.at(0, 0.79, a),
      q = w.at(1, 0.79, b),
      u = w.at(0, base, 0.176),
      v = w.at(1, base, 0.176);
    let edge = q.sub(p).len();
    let cast = new M(d.tint(0x8b8376, 0.073), 0.0214);
    let l = p.add(w.n.scale(0.026)),
      r = q.add(w.m.scale(0.026));
    quad(u.clone(), v.clone(), q.clone(), p.clone(), new M(d.tint(0x5f7337, 0.023), 0.0217));
    quad(l.clone(), r.clone(), r.sub(Z.scale(0.738)), l.sub(Z.scale(0.738)), duplicate(cast));
    quad(l.sub(Z.scale(0.062)), r.sub(Z.scale(0.062)), q.add(w.m.scale(0.092)), p.add(w.n.scale(0.092)), stone);
    quad(
      p.sub(w.n.scale(0.112)).add(Z.scale(0.019)),
      q.sub(w.m.scale(0.112)).add(Z.scale(0.019)),
      q.add(w.m.scale(0.092)),
      p.add(w.n.scale(0.092)),
      stone,
    );
    let n = w.n.add(w.m.clone()).scale(0.5);
    if (edge > 0.515) {
      let k = r.sub(l).unit().scale(0.016);
      quad(
        l.add(n.scale(0.003)),
        l.add(k).add(n.scale(0.003)),
        l.add(k).add(n.scale(0.003)).sub(Z.scale(0.647)),
        l.add(n.scale(0.003)).sub(Z.scale(0.647)),
        new M(0x55504b),
      );
      let port = l.add(r.sub(l).scale(0.68)).sub(Z.scale(0.449));
      rod(port.add(n.scale(0.003)), port.add(n.scale(0.008)), 0.047, new M(0x393735), 7);
      quad(
        port.clone(),
        port.add(k.scale(2.3)).add(n.scale(0.003)),
        port.add(k.scale(3)).add(n.scale(0.005)).sub(Z.scale(0.205)),
        port.sub(k).add(n.scale(0.003)).sub(Z.scale(0.205)),
        new M(0x72695e, 0.0214),
      );
    }
    if (h == 0 || h == 17) {
      let end = h == 17;
      let wall = (end ? v : u).clone(),
        t = (end ? q : p).clone();
      // Match the winding of each end cap to its outward normal.
      const bottom=t.sub(Z.scale(0.737)), foot=wall.sub(Z.scale(1.442));
      if (end) quad(wall.clone(), foot, bottom, t.clone(), duplicate(cast));
      else quad(wall.clone(), t.clone(), bottom, foot, duplicate(cast));
      let outward = w.broad().scale(end ? 0.088 : -0.088);
      quad(wall.clone(), wall.add(outward), t.add(outward), t.clone(), stone);
    }
  }
}

// Piecewise-linear distances keep even room spacing on the measured curves.
export class Spine {
  constructor(p, first, last) {
    this.points = [];
    this.offset = [];
    this.length = 0;
    {
      for (let i = first; i <= last; i++) {
        if (this.points.length > 0) {
          let s = p[i].sub(this.points[this.points.length - 1].clone()).len();
          if (s < 0.075) {
            continue;
          }
          this.length += s;
        }
        this.points.push(p[i]);
        this.offset.push(this.length);
      }
    }
  }
  at(u) {
    if (u <= 0) {
      return this.points[0].clone();
    }
    if (u >= this.length) {
      return this.points[this.points.length - 1].clone();
    }
    let j = upperBound(this.offset, u);
    return this.points[j - 1].add(
      this.points[j]
        .sub(this.points[j - 1].clone())
        .scale((u - this.offset[j - 1]) / (this.offset[j] - this.offset[j - 1])),
    );
  }
  normal(u) {
    return Z.cross(
      this.at(u + 0.866)
        .sub(this.at(u - 0.866))
        .unit(),
    );
  }
}

export function collegeCurve(plan, first, last, wilson) {
  let line = new Spine(plan.p, first, last);
  let n = Math.max(1, Math.trunc(Math.round(line.length / 2.961)));
  let dice = new Dice(plan.id >>> 0);
  let pitch = line.length / n;
  let entry = (target) => {
    let door = 0;
    let best = 1e4;
    for (let j = 0; j < n; ++j) {
      let d = line
        .at((j + 0.5) * pitch)
        .sub(target)
        .len();
      if (d < best) {
        best = d;
        door = j;
      }
    }
    return door;
  };
  let a = entry(wilson ? new V(192.45, 39.23) : new V(250.91, 77.5));
  let b = wilson ? a : entry(new V(277.41, 77.57));
  for (let i = 0; i < n; i++) {
    let t = i * pitch,
      u = t + pitch;
    let w = new Bay(line.at(t), line.at(u), line.normal(t), line.normal(u));
    let center = w.a.add(w.b.clone()).scale(0.5);
    let plinth = wilson && center.x > 198.11 && center.x < 246 && center.y < 42;
    collegeResidence(w, i, plan.height, wilson, plinth, i == a || i == b, dice);
  }
}

export function straight(a, b, high, wilson, service, bottom = 0) {
  let f = new Front(a.clone(), b.clone());
  if (f.width < 0.074 || bottom >= high) {
    return;
  }
  let brick = new M(wilson ? 0x8f5246 : 0x955348, 0.0215),
    stone = new M(0xb8aea2, 0.0214),
    metal = new M(0x736d65, 0.307);
  f.panel(0, f.width, Math.max(0.094, bottom - 0.017), high + 0.07, 0, duplicate(brick));
  f.ledge(0, f.width, high - 0.293, high + 0.22, -0.038, 0.037, stone);
  if (f.width < 1.94) {
    return;
  }
  let n = Math.max(1, Math.trunc(Math.round(f.width / 2.81)));
  let pitch = f.width / n;
  for (let k = 0; k < n; k++) {
    let l = k * pitch,
      r = l + pitch;
    for (let z = high - 1.47; z > Math.max(3.36,bottom + .16); z -= 3.06) {
      f.panel(l, r, z, z + 1.043, 0.022, new M(k % 5 ? 0x404649 : 0x716e67, 0.31));
      f.ledge(l, r, z - 0.043, z + 0.041, 0.023, 0.246, stone);
      f.ledge(l, r, z + 1.042, z + 1.141, 0.01, 0.244, stone);
      f.ledge(l, l + 0.114, z, z + 1.052, 0.022, 0.216, stone);
      f.ledge((l + r) * 0.5 - 0.018, (l + r) * 0.5 + 0.018, z, z + 1.052, 0.023, 0.119, metal);
    }
    if (bottom > 0) continue;
    if (service && k % 6 == 1) {
      f.ledge(l + 0.097, r - 0.093, 3.26, 3.411, 0.016, 0.668, metal);
      f.ledge(l + 0.585, r - 0.59, 3.184, 3.269, 0.352, 0.477, new M(0xffefda, 1.287));
      for (let t of [l + 0.093, r - 0.152]) {
        f.ledge(t, t + 0.071, 0.131, 2.87, 0.039, 0.182, metal);
      }
      f.panel(l + 0.17, r - 0.17, 0.141, 2.87, 0.034, new M(0x444546));
      for (let j = 0; j < 18; ++j) {
        f.panel(l + 0.18, r - 0.18, 0.2 + j * 0.143, 0.225 + j * 0.143, 0.071, metal);
      }
      f.ledge(l + 0.113, r - 0.116, 2.82, 3.01, 0.01, 0.341, stone);
    } else {
      if (service) {
        f.ledge(l + 0.192, r - 0.192, 1.361, 2.903, 0.008, 0.087, metal);
        for (let j = 0; j < 3; ++j) {
          let x = l + 0.273 + (j * (pitch - 0.546)) / 3;
          f.panel(x, x + (pitch - 0.546) / 3 - 0.059, 1.443, 2.83, 0.096, new M(j ? 0x464b48 : 0x52504c, 0.27));
          f.panel(x, x + (pitch - 0.546) / 3 - 0.059, 1.448, 2.814, 0.145, glazing(shopPane));
        }
        f.ledge(l + 0.179, r - 0.179, 1.287, 1.395, 0.017, 0.293, stone);
        f.ledge(l + 0.186, r - 0.186, 2.788, 2.942, 0.032, 0.166, metal);
        f.ledge(l + 0.242, r - 0.239, 2.406, 2.461, 0.043, 0.186, metal);
        if (k % 4 == 1) {
          let a = f.at(l + 0.159, 0.171, 0.239);
          rod(a.clone(), a.add(Z.scale(3.604)), 0.049, metal, 6);
          for (let j = 0; j < 3; ++j) {
            rod(a.add(Z.scale(j * 1.552)), a.add(Z.scale(j * 1.552 + 0.071)), 0.063, stone, 6);
          }
        }
      } else {
        f.panel(l + 0.116, r - 0.116, 1.309, 3.497, 0.042, new M(0x474643, 0.316));
        f.ledge(l + 0.037, r - 0.038, 1.211, 1.313, 0.012, 0.139, stone);
        f.ledge(l + pitch * 0.5 - 0.034, l + pitch * 0.5 + 0.034, 1.272, 3.537, 0.027, 0.168, metal);
      }
    }
  }
}

export function collegeBuild() {
  group('New College / measured garden elevations');
  let wilson = false,
    wetmore = false;
  for (let plan of site) {
    let p = plan.p;
    if (plan.id == 138834 && p.length == 108) {
      wilson = true;
      collegeCurve(plan, 2, 78, true);
      for (let i = 78; i <= 84; ++i) {
        straight(p[i].clone(), p[i + 1].clone(), plan.height, true, i == 82);
      }
      for (let i = 96; i < 108; ++i) {
        straight(p[i].clone(), p[(i + 1) % 108].clone(), plan.height, true, true, i === 107 ? 4.43 : 0);
      }
      for (let i = 0; i < 2; ++i) {
        straight(p[i].clone(), p[i + 1].clone(), plan.height, true, false, 4.43);
      }
      cityscapeRoof(duplicate(p), plan.height, new M(0x6d6860, 0.0216));
    }
    if (plan.id == 138835 && p.length == 114) {
      wetmore = true;
      collegeCurve(plan, 42, 113, false);
      for (let i = 0; i <= 24; ++i) {
        // The Huron elevation, including the rooms behind its 24 bays, is built in wetmore.js.
        if (i === 23) continue;
        straight(p[i].clone(), p[i + 1].clone(), plan.height, false, true, wetmoreJoints[i]);
      }
      straight(p[113].clone(), p[0].clone(), plan.height, false, false, 4.43);
      cityscapeRoof(duplicate(p), plan.height, new M(0x655e57, 0.0216));
    }
  }
  if (!wilson || !wetmore) {
    throw new Error('New College survey outlines changed');
  }
}
