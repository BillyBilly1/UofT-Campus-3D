import { clamp, duplicate, V, code } from '../../../engine/geometry/math.js';
import { M, scene, block } from '../../../engine/geometry/context.js';
import { Z, X, Y } from '../../../simulation/campus/coordinates.js';
import { face, box, rod, PI, quad, tile } from '../core/geometry.js';
import { brickwork } from './house-masonry.js';
import { patchMesh, oval } from '../core/shapes.js';

export class Random {
  constructor(key) {
    this.state = Math.imul((key + 1137) >>> 0, 0x683dc2e5) >>> 0;
    {
    }
  }
  sample(a = 0, b = 1) {
    this.state = ((Math.imul(this.state, 1664525) >>> 0) + 1013904223) >>> 0;
    return a + ((b - a) * (this.state >>> 8)) / 16777216;
  }
  index(count) {
    return Math.trunc(this.sample(0, count));
  }
}

export function housesTone(base, gain) {
  let byte = (shift) => {
    return clamp(Math.trunc(((base >> shift) & 255) * gain + 0.5), 0, 255) << shift;
  };
  return byte(0) | byte(8) | byte(16);
}

// On painted facades the bond itself carries the relief. The marker on the
// local finish is consumed by Wall::flat and never reaches a vertex.
export function paintedWood(color) {
  let least = Math.min(color >> 16, (color >> 8) & 255, color & 255);
  return new M(color, least > 160 ? -0.719 : -0.718);
}

export function coating(color) {
  let finish = new M(color, -0.721);
  finish.size = -1;
  return finish;
}

export class housesWall {
  constructor(p, right) {
    this.root = p.clone();
    this.u = right.clone();
    this.out = right.cross(Z);
    {
    }
  }
  at(x, d, z) {
    return this.root.add(this.u.scale(x)).add(this.out.scale(d)).add(Z.scale(z));
  }
  move(x, d) {
    return new housesWall(this.at(x, d, 0), this.u.clone());
  }
  flat(l, r, d, z, h, finish) {
    if (r <= l || h <= z) {
      return;
    }
    if (finish.size >= 0) {
      let start = scene.v.length;
      face(this.at(l, d, z), this.u.scale(r - l), Z.scale(h - z), duplicate(finish));
      let scan = scene.pbr[Math.trunc(finish.tex)];
      if (scan !== undefined && this.u.x != 0 && this.u.y != 0) {
        for (let k = start; k < scene.v.length; k++) {
          scene.v[k].u = (scene.v[k].p.x * this.u.x + scene.v[k].p.y * this.u.y) / scan;
        }
      }
      return;
    }
    let color = finish.col | 0;
    face(this.at(l, d, z), this.u.scale(r - l), Z.scale(h - z), new M(housesTone(color, 0.78), -0.721));
    let cw = 0.223,
      ch = 0.078;
    let rng = new Random(
      ((Math.trunc((this.root.x + this.root.y + 162) * 200) >>> 0) ^ ((l * 257 + 1000) >>> 0)) >>> 0,
    );
    for (let j = Math.trunc(Math.floor(z / ch)); j * ch < h; j++) {
      let bottom = Math.max(z, j * ch + 0.004),
        top = Math.min(h, (j + 1) * ch - 0.004);
      if (top - bottom < 0.002) {
        continue;
      }
      let offset = j % 2 ? cw * 0.5 : 0;
      for (let i = Math.trunc(Math.floor((l + offset) / cw)); i * cw - offset < r; i++) {
        let a = Math.max(l, i * cw - offset + 0.004),
          b = Math.min(r, (i + 1) * cw - offset - 0.004);
        if (b - a < 0.002) {
          continue;
        }
        let lift = rng.sample(0.0026, 0.0058);
        let shade = housesTone(color, rng.sample(0.946, 1.045));
        face(this.at(a, d + lift, bottom), this.u.scale(b - a), Z.scale(top - bottom), new M(shade, -0.721));
        face(this.at(a, d, top), this.out.scale(lift), this.u.scale(b - a), new M(housesTone(shade, 1.04), -0.721));
      }
    }
  }
  slab(l, r, inValue, front, z, h, finish) {
    if (r - l <= 0.0002 || front - inValue <= 0.0002 || h - z <= 0.0002) {
      return;
    }
    if (this.u.x == 0 || this.u.y == 0) {
      box(this.at(l, inValue, z), this.at(r, front, h), duplicate(finish));
      return;
    }
    let a = this.at(l, inValue, z),
      dx = this.u.scale(r - l),
      dy = this.out.scale(front - inValue),
      dz = Z.scale(h - z);
    face(a.add(dy), dx.clone(), dz.clone(), duplicate(finish));
    face(a.add(dx), dx.scale(-1), dz.clone(), duplicate(finish));
    face(a.clone(), dy.clone(), dz.clone(), duplicate(finish));
    face(a.add(dx).add(dy), dy.scale(-1), dz.clone(), duplicate(finish));
    face(a.clone(), dx.clone(), dy.clone(), duplicate(finish));
    face(a.add(dz), dy.clone(), dx.clone(), duplicate(finish));
  }
  wallEdge(x, d, a, b, r, color, segments = 8) {
    rod(this.at(x, d, a), this.at(x, d, b), r, duplicate(color), segments);
  }
  obstacle(l, r, back, front) {
    let a = this.at(l, back, 0),
      b = this.at(r, front, 0);
    block(a.x, a.y, b.x, b.y);
  }
}

export class Finish {
  constructor(brick = new M(), trim = 0, sash = 0, door = 0, roof = 0x42454b) {
    this.brick = brick;
    this.trim = trim;
    this.sash = sash;
    this.door = door;
    this.roof = roof;
  }
}

// A segmental arch is a set of independent radial stones. Leave the
// rear mortar visible through the joints and extend each key into its jamb.
export function voussoirs(w, c, spring, radius, rise, border, shade, count) {
  let pt = (a, band, d) => {
    return w.at(c + Math.cos(a) * (radius + band), d, spring + Math.sin(a) * (rise + band));
  };
  let vary = new Random(Math.trunc(1637 + 127 * (w.root.x + c)) >>> 0);
  for (let i = 0; i < count; i++) {
    let a = (PI * (i + 0.029)) / count,
      b = (PI * (i + 0.969)) / count;
    let key = i == Math.trunc(count / 2);
    let thick = border * (key ? 1.28 : 1),
      out = key ? 0.064 : vary.sample(0.026, 0.048);
    let m = new M(key ? 0xd8caac : housesTone(shade, vary.sample(0.88, 1.09)), 0.096);
    let p = pt(a, 0, out),
      q = pt(a, thick, out),
      r = pt(b, thick, out),
      s = pt(b, 0, out);
    quad(p.clone(), q.clone(), r.clone(), s.clone(), m);
    quad(s.clone(), p.clone(), pt(a, 0, -0.043), pt(b, 0, -0.043), new M(housesTone(m.col | 0, 0.75)));
    quad(q.clone(), pt(a, thick, 0), pt(b, thick, 0), r.clone(), m);
    quad(p.clone(), pt(a, 0, 0), pt(a, thick, 0), q.clone(), m);
    quad(s.clone(), r.clone(), pt(b, thick, 0), pt(b, 0, 0), m);
  }
}

// Cut out the wall between the jambs, including head and spring line.
// The glass lives behind the first stop, with an individual room beyond.
export function sash(w, f, l, r, z0, z1, center, width, sill, head, rise, key, detailed = true, clearance = 1.32) {
  let a = center - 0.5 * width,
    b = center + 0.5 * width;
  let edge = paintedWood(f.trim),
    paint = paintedWood(f.sash),
    frame = paintedWood(0x352f2b);
  let stone = 0xb5a186;
  let relief = detailed && z0 < 1.05 && clearance < 0.81;
  brickwork(w, l, a, z0, z1, duplicate(f.brick), relief);
  brickwork(w, b, r, z0, z1, duplicate(f.brick), relief);
  brickwork(w, a, b, z0, sill, duplicate(f.brick), relief);
  let arch = (t, d, inset = 0) => {
    let angle = t * PI;
    return w.at(center - (width * 0.5 - inset) * Math.cos(angle), d, head + (rise - inset) * Math.sin(angle));
  };
  if (rise > 0.04) {
    let n = rise > 0.26 ? 15 : 9;
    for (let j = 0; j < n; j++) {
      let u = j / n,
        v = (j + 1) / n;
      let p = arch(u, 0),
        q = arch(v, 0);
      quad(p.clone(), q.clone(), q.add(Z.scale(z1 - q.z)), p.add(Z.scale(z1 - p.z)), duplicate(f.brick));
      quad(p.clone(), arch(u, -0.13), arch(v, -0.13), q.clone(), duplicate(frame));
      let p1 = arch(u, -0.086, 0.055),
        q1 = arch(v, -0.086, 0.055);
      quad(p1.clone(), q1.clone(), arch(v, -0.086), arch(u, -0.086), paint);
      if (rise > 0.152) {
        let base = w.at(center, -0.137, head - 0.01);
        quad(base.clone(), arch(v, -0.137), arch(u, -0.137), arch(u, -0.137), new M(0xc5cbd5, -6));
        if (j && j % 3 == 0) {
          rod(base.add(w.out.scale(0.013)), arch(u, -0.124, 0.019), 0.009, duplicate(edge), 5);
        }
      } else {
        quad(
          p1.clone(),
          q1.clone(),
          q1.sub(Z.scale(q1.z - head + 0.037)),
          p1.sub(Z.scale(p1.z - head + 0.037)),
          duplicate(edge),
        );
      }
    }
    voussoirs(w, center, head, width * 0.5, rise, rise > 0.285 ? 0.156 : 0.104, 0xc0a076, n);
  } else {
    w.flat(a, b, 0, head, z1, duplicate(f.brick));
    w.slab(a - 0.095, b + 0.095, -0.055, 0.045, head, head + 0.111, new M(stone));
    w.slab(a - 0.108, b + 0.108, 0.011, 0.066, head + 0.09, head + 0.124, new M(0xc9b699));
  }
  for (let x of [a, b]) {
    let dir = x == a ? 1 : -1;
    face(w.at(x, 0, sill), w.out.scale(-0.232), Z.scale(head - sill), duplicate(frame));
    w.slab(x - 0.031, x + 0.031, -0.105, 0.011, sill, head, duplicate(edge));
    w.slab(x + dir * 0.04 - 0.019, x + dir * 0.04 + 0.019, -0.138, -0.069, sill, head, paint);
    if (detailed) {
      w.slab(x - 0.021, x + 0.021, 0.013, 0.024, sill + 0.038, head - 0.012, duplicate(edge));
    }
  }
  w.slab(a - 0.087, b + 0.091, -0.214, 0.103, sill - 0.096, sill + 0.006, tile('bed', 4.4, 0xf8eee3));
  w.slab(a - 0.1, b + 0.105, -0.092, 0.122, sill - 0.031, sill + 0.012, tile('sidewalk', 2.1, 0xfff5de));
  w.slab(a, b, -0.234, 0.006, sill + 0.009, sill + 0.072, duplicate(edge));
  w.slab(a, b, -0.152, -0.022, head - 0.064, head + 0.012, paint);
  let cross = sill + (head - sill) * (key % 4 == 0 ? 0.643 : 0.523);
  w.slab(a, b, -0.166, -0.077, cross - 0.03, cross + 0.021, paint);
  if (width > 1.34 || !(key % 5)) {
    w.slab(center - 0.014, center + 0.014, -0.153, -0.107, sill + 0.065, head - 0.064, paint);
  }
  if (detailed && key % 3 == 0) {
    w.slab(a + 0.041, b - 0.041, -0.155, -0.127, cross + 0.246, cross + 0.267, duplicate(edge));
  }
  w.flat(a + 0.028, b - 0.028, -0.165, sill + 0.063, head - 0.043, new M(0xd1dee5, -6));
  let depth = detailed ? clearance : Math.min(clearance, 0.49);
  let left = w.at(a, -depth, sill),
    right = w.at(b, -depth, sill);
  let across = w.u.scale(b - a),
    up = Z.scale(head + rise - sill),
    into = w.out.scale(depth - 0.146);
  face(left.clone(), into.clone(), up.clone(), new M(0x6b5744));
  face(right.clone(), into.clone(), up.clone(), new M(0x6b5744));
  face(left.clone(), into.clone(), across.clone(), new M(0x4b3e34));
  face(left.add(up), across.clone(), into.clone(), new M(0x705b49));
  let warm = key % 7 == 2;
  w.flat(a, b, -depth, sill, head + rise, new M(warm ? 0x846348 : 0x312e2e, warm ? 1.47 : 0));
  if (key % 4 == 2) {
    let bottom = key % 3 ? cross + 0.082 : sill + 0.224;
    for (let z = head - 0.039; z > bottom; z -= 0.069) {
      face(
        w.at(a, -0.221, z),
        w.u.scale(width),
        w.out.scale(0.026).sub(Z.scale(0.064)),
        new M(key % 2 ? 0xc4bdb0 : 0x867765),
      );
    }
    w.slab(a, b, -0.235, -0.189, bottom - 0.053, bottom - 0.016, new M(f.sash));
  } else {
    if (detailed) {
      for (let side of [-1, 1]) {
        let span = width * (0.148 + 0.046 * ((key + Math.trunc(side)) % 4));
        patchMesh(8, 3, new M(key % 2 ? 0xb7a58d : 0xd2cbb9, 0.012), (u, t) => {
          return w.at(
            center + side * (width * 0.5 - u * span * (1 - 0.31 * t)),
            -0.271 + 0.044 * Math.cos(16 * u),
            sill + 0.124 + t * (head - sill - 0.124) + 0.024 * Math.cos(16 * u) * (1 - t),
          );
        });
      }
    }
  }
  if (detailed && key % 5 == 1) {
    let p = w.at(center + 0.056, -0.336, sill + 0.065);
    rod(p.clone(), p.add(Z.scale(0.142)), 0.056, new M(0x92624a), 8, 0.089);
    for (let i = 0; i < 8; i++) {
      let t = i * 2.4;
      let q = p.add(Z.scale(0.132)),
        tip = q.add(new V(0.155 * Math.cos(t), 0.1 * Math.sin(t), 0.184 + 0.062 * (i % 3)));
      let v = new V(-Math.sin(t), Math.cos(t), 0).scale(0.041);
      quad(q.clone(), q.add(tip).scale(0.5).sub(v), tip.clone(), q.add(tip).scale(0.5).add(v), new M(0x365832));
    }
  }
}

export function turned(w, x, d, z, h, radius, paint, ornate) {
  let base = w.at(x, d, z);
  let ring = (height, size, i) => {
    let angle = (2 * PI * i) / (ornate ? 10 : 6);
    return base.add(Z.scale(h * height)).add(
      X.scale(Math.cos(angle))
        .add(Y.scale(Math.sin(angle)))
        .scale(radius * size),
    );
  };
  let segment = (a, b, r1, r2) => {
    for (let i = 0; i < (ornate ? 10 : 6); i++) {
      quad(ring(a, r1, i), ring(a, r1, i + 1), ring(b, r2, i + 1), ring(b, r2, i), paintedWood(paint));
    }
  };
  if (!ornate) {
    segment(0, 0.2, 0.9, 0.9);
    segment(0.2, 0.75, 0.9, 0.54);
    segment(0.75, 1, 0.54, 0.88);
    for (let i = 0; i < 6; i++) {
      quad(base.clone(), ring(0, 0.9, i + 1), ring(0, 0.9, i), ring(0, 0.9, i), new M(paint));
      let top = base.add(Z.scale(h));
      quad(top.clone(), ring(1, 0.88, i), ring(1, 0.88, i + 1), ring(1, 0.88, i + 1), new M(paint));
    }
    return;
  }
  w.slab(x - radius, x + radius, d - radius, d + radius, z, z + h * 0.248, paintedWood(paint));
  segment(0.248, 0.26, 1, 1.28);
  segment(0.26, 0.29, 1.28, 0.96);
  segment(0.29, 0.355, 0.96, 0.61);
  segment(0.355, 0.468, 0.61, 1.06);
  segment(0.468, 0.527, 1.06, 0.68);
  segment(0.527, 0.762, 0.68, 0.56);
  segment(0.762, 0.825, 0.56, 0.988);
  segment(0.825, 0.883, 0.988, 0.67);
  segment(0.883, 0.897, 0.67, 1.21);
  segment(0.897, 0.904, 1.21, 1);
  w.slab(x - radius, x + radius, d - radius, d + radius, z + h * 0.904, z + h, paintedWood(paint));
}

let addressDigits;
// Brass digits on a small metal house number plate.
export function address(w, x, d, h, number) {
  if (number <= 0) {
    return;
  }
  let digits = (addressDigits ??= [
    '29180603112040515356584929',
    '17293930 1050',
    '172939485755301060',
    '18294958564535 354553514010',
    '5049080363',
    '59191615455453513010',
    '483918050311405153453515',
    '095958362010',
    '251517294958564525141211204051534525',
    '5515141629495854423010',
  ]);
  let value = String(number);
  let span = 0.069 * value.length;
  let colour = number % 3 ? 0xe0cc98 : 0xe4ded1;
  w.slab(x - 0.5 * span - 0.026, x + 0.5 * span + 0.026, d - 0.042, d, h - 0.076, h + 0.076, new M(0x312f2c));
  for (let side of [-1, 1]) {
    let p = w.at(x + side * (0.5 * span + 0.012), d - 0.002, h);
    rod(p.clone(), p.add(w.out.scale(0.006)), 0.0053, new M(0xc4a478, 0.375), 5);
  }
  for (let k = 0; k < value.length; k++) {
    let c = x - 0.5 * span + 0.0335 + 0.069 * k;
    let line = digits[code(value[k]) - code('0')];
    let prev = new V();
    let active = false;
    for (let j = 0; line[j]; ) {
      if (code(line[j]) == code(' ')) {
        active = false;
        ++j;
        continue;
      }
      let pt = w.at(
        c + 0.0086 * (code(line[j]) - code('0') - 2.5),
        d + 0.003,
        h + 0.0104 * (code(line[j + 1]) - code('0') - 4.5),
      );
      j += 2;
      if (active && pt.sub(prev).len() > 0.002) {
        let axis = pt.sub(prev).unit(),
          t = axis.cross(w.out.clone()).scale(0.00459);
        face(prev.sub(t).sub(axis.scale(0.002)), pt.sub(prev).add(axis.scale(0.004)), t.scale(2), new M(colour, 0.247));
      }
      prev = pt;
      active = true;
    }
  }
}

export function entry(w, f, c, z, number, upper, stone) {
  let l = c - 0.517,
    r = c + 0.517;
  let paint = paintedWood(f.door),
    trim = paintedWood(f.trim);
  w.slab(l - 0.074, r + 0.074, -0.464, -0.207, z, upper, new M(0x2d2622));
  w.slab(l, r, -0.215, -0.15, z + 0.022, z + 2.116, paint);
  for (let x of [l - 0.025, r + 0.025]) {
    w.slab(x - 0.054, x + 0.054, -0.242, 0.039, z, upper, trim);
    w.slab(x - 0.036, x + 0.036, 0.039, 0.069, z + 0.051, upper - 0.082, trim);
    w.slab(x - 0.063, x + 0.063, -0.062, 0.082, z, z + 0.218, new M(f.sash));
  }
  w.slab(l - 0.083, r + 0.083, -0.271, 0.061, z + 2.108, z + 2.205, trim);
  w.slab(l - 0.123, r + 0.123, -0.151, 0.089, upper - 0.078, upper, new M(stone ? 0xc1b092 : f.trim));
  w.slab(l - 0.042, r + 0.042, -0.245, 0.08, z - 0.065, z + 0.039, new M(0x8d857b, 0.24));
  for (let i = 0; i < 2; i++) {
    let a = c + (i ? 0.042 : -0.442);
    w.slab(a, a + 0.395, -0.155, -0.134, z + 0.221, z + 0.944, paintedWood(f.sash));
    w.slab(a + 0.025, a + 0.372, -0.135, -0.11, z + 0.251, z + 0.916, paint);
    w.flat(a + 0.014, a + 0.382, -0.103, z + 1.079, z + 1.966, new M(0xb9c5c7, -6));
    w.flat(a + 0.005, a + 0.387, -0.142, z + 1.052, z + 1.988, new M(0x292421));
    for (let t of [a, a + 0.371]) {
      w.slab(t, t + 0.022, -0.152, -0.105, z + 1.069, z + 1.985, trim);
    }
    for (let h of [z + 1.06, z + 1.528, z + 1.966]) {
      w.slab(a, a + 0.395, -0.152, -0.096, h, h + 0.021, trim);
    }
  }
  for (let i = 0; i < 7; i++) {
    let a = l + (i * (r - l)) / 7;
    let colors = [0x607977, 0x9f7450, 0x9e9f92, 0x415451];
    w.slab(a + 0.004, a + 0.146, -0.205, -0.178, z + 2.2, upper - 0.06, new M(colors[(i + number) % 4], 0.37));
    w.slab(a - 0.007, a + 0.006, -0.206, -0.102, z + 2.187, upper - 0.05, new M(0x4f483b));
  }
  w.flat(l, r, -0.083, z + 2.212, upper - 0.065, new M(0xdacba5, -6));
  w.slab(c - 0.123, c + 0.123, -0.151, -0.087, z + 0.742, z + 0.8, new M(0xa28753, 0.43));
  w.slab(c - 0.098, c + 0.098, -0.088, -0.082, z + 0.75, z + 0.768, new M(0x171515));
  rod(w.at(c + 0.454, -0.157, z + 1.016), w.at(c + 0.454, -0.078, z + 1.016), 0.029, new M(0x987642, 0.5), 8);
  oval(w.at(c + 0.454, -0.074, z + 1.016), new V(0.036, 0.036, 0.036), new M(0xc9a769, 0.48), 8, 5);
  address(w, c, -0.052, z + 2.368, number);
}
