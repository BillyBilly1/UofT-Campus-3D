import { clamp, V, duplicate } from '../../../engine/geometry/math.js';
import { X, Y, Z } from '../../../simulation/chinatown/coordinates.js';
import { quad, B, tile, rod, steel, PI, front, pole as _pole, iron, cream, box } from '../core/geometry.js';
import { M, block } from '../../../engine/geometry/context.js';
import { oval, patchMesh } from '../core/shapes.js';

export class Variation {
  constructor(x) {
    this.state = (((x * 16384) >>> 0) + 517) >>> 0;
    {
    }
  }
  sample(low, high) {
    this.state = ((Math.imul(this.state, 1664525) >>> 0) + 1013904223) >>> 0;
    return low + (high - low) * (this.state >>> 8) * (1 / 16777216);
  }
}

export function faded(color, factor) {
  let out = 0;
  for (let shift of [0, 8, 16]) {
    out |= clamp(Math.trunc(((color >> shift) & 255) * factor + 0.5), 0, 255) << shift;
  }
  return out;
}

// A folded sheet with a rounded outer arris. Short straight returns carry
// the material around the sides, rather than stopping at the printed face.
export function nosing(l, r, y, z, depth, fall, mat) {
  let bevel = 0.004;
  let a = new V(l, y + depth, z),
    b = new V(l, y + bevel, z),
    c = new V(l, y, z - bevel),
    d = new V(l, y, z - fall),
    dx = X.scale(r - l);
  quad(a.clone(), b.clone(), b.add(dx), a.add(dx), mat);
  quad(b.clone(), c.clone(), c.add(dx), b.add(dx), mat);
  quad(c.clone(), d.clone(), d.add(dx), c.add(dx), mat);
  for (let t of [new V(), dx.clone()]) {
    quad(a.add(t), b.add(t), c.add(t), d.add(t), mat);
  }
}

// #164 02:54–02:56. Raised diamonds on the zinc plate wrap from the
// horizontal tread onto the riser. All four facets of a tooth are opaque.
export function checker(origin, down, width, length, spacing, amplitude, m) {
  let norm = X.cross(down);
  for (let i = 0; (i + 0.55) * spacing < width; i++) {
    for (let j = 0; (j + 0.55) * spacing < length; j++) {
      let u = X.add(down.scale((i + j) % 2 ? 1 : -1)).scale(spacing * 0.315);
      let t = norm.cross(u).scale(0.27);
      let p = origin.add(X.scale((i + 0.5) * spacing)).add(down.scale((j + 0.5) * spacing));
      let c = p.add(norm.scale(amplitude));
      quad(p.sub(u), p.sub(t), c.clone(), c.clone(), m);
      quad(p.sub(t), p.add(u), c.clone(), c.clone(), m);
      quad(p.add(u), p.add(t), c.clone(), c.clone(), m);
      quad(p.add(t), p.sub(u), c.clone(), c.clone(), m);
    }
  }
}

// Warm ceramic entries have individual rectangular tiles, visible recessed
// mortar and a few minute missing flakes where the lip receives foot traffic.
export function tiled(l, r, y, z, depth, color, nominal) {
  let vary = new Variation(l + y);
  let n = Math.max(1, Math.trunc((r - l) / nominal + 0.5));
  for (let i = 0; i < n; i++) {
    let a = l + ((r - l) * i) / n + 0.002,
      b = l + ((r - l) * (i + 1)) / n - 0.002;
    let f = vary.sample(0.86, 1.08),
      chamfer = vary.sample(0.002, 0.006);
    let tone = new M(faded(color, f), 0.14);
    B(a, y, z - 0.15, b, y + depth - 0.003, z - chamfer, duplicate(tone));
    B(a, y + chamfer, z - chamfer, b, y + depth - 0.003, z, duplicate(tone));
    let p = new V(a, y, z - chamfer),
      dx = X.scale(b - a),
      s = Y.add(Z).scale(chamfer);
    quad(p.clone(), p.add(dx), p.add(s).add(dx), p.add(s), new M(faded(color, f * 1.22), 0.28));
    if (i % 4 == 0) {
      let at = vary.sample(0.1, 0.88);
      let q = p.add(dx.scale(at)).sub(Y.scale(0.0008));
      quad(
        q.sub(X.scale(0.014)).sub(Z.scale(0.001)),
        q.sub(Z.scale(vary.sample(0.003, 0.012))),
        q.add(X.scale(0.009)),
        q.add(X.scale(0.009)),
        new M(0xbfa78f),
      );
    }
  }
}

import { treadRise as rise, treadRun as run } from '../../../simulation/chinatown/thresholds.js';
export {rise,run};

export class Flight {
  constructor(kind = '', l = 0, r = 0, start = 0, count = 0) {
    this.kind = kind;
    this.l = l;
    this.r = r;
    this.start = start;
    this.count = count;
  }
  level() {
    return 0.15 + this.count * rise;
  }
  end() {
    return this.start + this.count * run;
  }
  tread(i, base) {
    let z = 0.15 + rise * (i + 1),
      y = this.start + run * i;
    let grille = this.kind === 'bbq',
      plate = this.kind === 'stone',
      pale = this.kind === 'spice';
    let tileFace =
      this.kind === 'trade' ||
      this.kind === 'magic' ||
      this.kind === 'eyes' ||
      this.kind === 'hair' ||
      this.kind === 'town';
    if (tileFace) {
      // Meet the measured flight exactly at 476. A projecting lip
      // would otherwise move each riser ahead of the live grade break.
      const flush=this.kind==='magic';
      B(this.l, flush?y:y+.012, .03, this.r, y+run, z-(flush?.004:.008), new M(0x625753));
      tiled(
        this.l,
        this.r,
        y,
        z,
        run,
        this.kind === 'town' ? 0xa95646 : this.kind === 'magic' ? 0x774135 : 0x794339,
        this.kind === 'magic' ? 0.137 : 0.235,
      );
      nosing(this.l, this.r, flush?y:y-.006, z + 0.001, 0.021, 0.008, new M(0xb09c8b, 0.31));
      return;
    }
    B(this.l, y, 0.035, this.r, y + run, z - 0.008, duplicate(base));
    if (plate) {
      let zinc = new M(0xacb4be, 0.28),
        tooth = new M(0xc1c7cf, 0.37);
      B(this.l, y - 0.012, z - rise, this.r, y + 0.005, z, duplicate(zinc));
      B(this.l, y + 0.005, z - 0.009, this.r, y + run, z, duplicate(zinc));
      checker(
        new V(this.l + 0.014, y + 0.007, z),
        Y.clone(),
        this.r - this.l - 0.029,
        run - 0.011,
        0.048,
        0.0027,
        duplicate(tooth),
      );
      checker(
        new V(this.l + 0.014, y - 0.012, z - rise + 0.007),
        Z.clone(),
        this.r - this.l - 0.029,
        rise - 0.01,
        0.048,
        0.0027,
        duplicate(tooth),
      );
      nosing(this.l, this.r, y - 0.018, z + 0.003, 0.026, 0.017, new M(0x717a82, 0.54));
      return;
    }
    if (grille) {
      let vary = new Variation(this.l + i);
      B(this.l, y - 0.017, z - rise, this.r, y + 0.01, z, new M(0x736f6d));
      B(this.l, y, z - 0.009, this.r, y + run, z, new M(0x756c64));
      B(this.l + 0.094, y + 0.024, z, this.r - 0.105, y + 0.255, z + 0.006, new M(0x403f39, 0.06));
      for (let t = 0.034; t < 0.255; t += 0.011) {
        B(this.l + 0.1, y + t, z + 0.006, this.r - 0.112, y + t + 0.004, z + 0.008, new M(0x575550, 0.11));
      }
      nosing(this.l, this.r, y - 0.027, z + 0.004, 0.049, 0.032, new M(0x8d8477, 0.34));
      for (let a = this.l + 0.01; a < this.r - 0.055; a += vary.sample(0.031, 0.218)) {
        let b = Math.min(this.r - 0.005, a + vary.sample(0.034, 0.123));
        let p = new V(a, y - 0.0275, z + 0.0001),
          dx = X.scale(b - a);
        quad(
          p.sub(Z.scale(vary.sample(0.008, 0.026))),
          p.add(dx).sub(Z.scale(vary.sample(0.004, 0.021))),
          p.add(dx),
          p.clone(),
          new M(vary.sample(0, 1) < 0.5 ? 0x774538 : 0x673b2d),
        );
      }
      return;
    }
    if (this.kind === 'brothers') {
      B(this.l, y - 0.012, z - rise, this.r, y + 0.01, z, tile('curb', 2.35, 0xdad7d1));
      B(this.l, y, z - 0.009, this.r, y + run, z, new M(0x695957));
      for (let x = this.l + 0.71; x < this.r; x += 0.71) {
        B(x, y - 0.014, z - rise, x + 0.004, y - 0.011, z, new M(0x635751));
      }
      nosing(this.l, this.r, y - 0.016, z + 0.002, 0.032, 0.019, new M(0x99948c, 0.35));
      return;
    }
    let cols = Math.max(2, Math.trunc((this.r - this.l) / 0.51));
    for (let j = 0; j < cols; j++) {
      let a = this.l + ((this.r - this.l) * j) / cols,
        b = this.l + ((this.r - this.l) * (j + 1)) / cols - 0.002;
      let tone = new M(pale ? 0xecebf2 : 0xcfc2b3);
      B(a, y - 0.013, z - rise, b, y + 0.01, z - 0.001, duplicate(tone));
      B(a, y, z - 0.009, b, y + run - 0.002, z, duplicate(tone));
    }
    nosing(this.l, this.r, y - 0.016, z + 0.002, 0.037, 0.014, new M(pale ? 0x9898a2 : 0x625950, 0.38));
    if (!pale) {
      B(this.l, y + 0.024, z, this.r, y + 0.204, z + 0.002, new M(0x373638, 0.09));
    }
  }
  railing(x, finish, infill) {
    let span = this.count * run - 0.042,
      slope = rise / run;
    let a = new V(x, this.start + 0.054, 0.15 + rise + 0.835),
      b = a.add(new V(0, span, slope * span));
    let peg = (top) => {
      let step = Math.min(this.count, 1 + Math.trunc((top.y - this.start) / run));
      let z = 0.15 + step * rise;
      let foot = new V(top.x, top.y, z);
      rod(foot.sub(Z.scale(0.01)), top.clone(), 0.018, duplicate(finish), 10);
      rod(foot.clone(), foot.add(Z.scale(0.019)), 0.044, duplicate(finish), 12);
      for (let q of [-0.029, 0.029]) {
        rod(foot.add(X.scale(q)).add(Z.scale(0.018)), foot.add(X.scale(q)).add(Z.scale(0.024)), 0.005, new M(steel), 6);
      }
    };
    peg(a.clone());
    peg(b.clone());
    rod(a.clone(), b.clone(), 0.024, duplicate(finish), 12);
    rod(b.clone(), b.add(Y.scale(0.285)), 0.024, duplicate(finish), 12);
    rod(b.add(Y.scale(0.285)), b.add(Y.scale(0.285)).sub(Z.scale(0.104)), 0.024, duplicate(finish), 10);
    rod(a.clone(), a.sub(Z.scale(0.09)), 0.025, duplicate(finish), 10);
    if (infill) {
      let low = a.sub(Z.scale(0.68)),
        hi = b.sub(Z.scale(0.68));
      rod(low.clone(), hi.clone(), 0.013, duplicate(finish), 8);
      for (let j = 1; j < 9; j++) {
        let p = a.add(b.sub(a).scale(j / 9));
        rod(p.sub(Z.scale(0.68)), p.clone(), 0.009, duplicate(finish), 6);
      }
    }
  }
}

// Valve bodies on the grey risers next to the menu cases (#164 02:49,
// 02:59 and 03:06). The three tall pipe stubs also carry wall anchors.
export function meter(x, y, h, existing) {
  let galvanized = new M(0x777a7f, 0.35),
    thread = new M(0x454447, 0.17),
    oxidized = new M(0x715447, 0.18);
  let hub = new V(x, y, h);
  if (!existing) {
    rod(new V(x, y, 0.136), hub.clone(), 0.039, duplicate(galvanized), 10);
  }
  rod(hub.sub(Z.scale(0.014)), hub.add(Z.scale(0.069)), 0.053, duplicate(thread), 12);
  rod(hub.sub(Y.scale(0.042)), hub.add(Y.scale(0.061)), 0.154, duplicate(galvanized), 18, 0.111);
  rod(hub.sub(Y.scale(0.062)), hub.sub(Y.scale(0.041)), 0.164, new M(0x5e6269, 0.37), 20);
  rod(hub.sub(Y.scale(0.067)), hub.sub(Y.scale(0.06)), 0.142, new M(0x727579, 0.26), 18);
  for (let i = 0; i < 8; i++) {
    let q = hub.add(X.scale(0.144 * Math.cos(i * 0.25 * PI))).add(Z.scale(0.144 * Math.sin(i * 0.25 * PI)));
    rod(q.sub(Y.scale(0.081)), q.sub(Y.scale(0.061)), 0.009, duplicate(thread), 6);
  }
  rod(hub.sub(Y.scale(0.153)), hub.sub(Y.scale(0.062)), 0.058, duplicate(thread), 12);
  rod(hub.sub(Y.scale(0.161)), hub.sub(Y.scale(0.143)), 0.061, duplicate(galvanized), 12);
  rod(hub.sub(Y.scale(0.179)), hub.sub(Y.scale(0.16)), 0.045, duplicate(thread), 6);
  let a = hub.sub(Z.scale(0.23)),
    b = a.sub(X.scale(0.142)),
    c = a.add(X.scale(0.202));
  rod(b.clone(), c.clone(), 0.034, duplicate(galvanized), 10);
  rod(new V(b.x, y, 0.141), b.clone(), 0.035, duplicate(galvanized), 10);
  rod(c.sub(Z.scale(0.181)), c.clone(), 0.023, duplicate(oxidized));
  rod(c.sub(Z.scale(0.178)), a.sub(Z.scale(0.178)), 0.018, duplicate(oxidized));
  rod(a.sub(Z.scale(0.181)), a.clone(), 0.025, duplicate(thread));
  rod(a.sub(Z.scale(0.072)), a.sub(Z.scale(0.048)), 0.044, duplicate(thread), 10);
  rod(c.sub(Z.scale(0.082)), c.sub(Z.scale(0.054)), 0.038, duplicate(thread), 8);
  for (let q of [a.clone(), b.clone(), c.clone()]) {
    oval(q.clone(), new V(0.044, 0.045, 0.045), duplicate(galvanized), 9, 5);
    rod(q.sub(X.scale(0.022)), q.add(X.scale(0.022)), 0.048, duplicate(galvanized), 10);
  }
  for (let t of [0.16, 0.265, h - 0.301]) {
    let p = new V(b.x, b.y, t);
    rod(p.sub(Z.scale(0.023)), p.add(Z.scale(0.023)), 0.049, duplicate(thread), 10);
  }
  if (existing) {
    for (let t of [0.047, 0.311, 0.379]) {
      rod(new V(x + t - 0.016, y, 0.64), new V(x + t + 0.016, y, 0.64), 0.056, duplicate(thread), 10);
    }
    let out = new V(x + 0.38, y, 0.64);
    oval(out.clone(), new V(0.056, 0.056, 0.056), duplicate(galvanized), 9, 5);
    rod(out.add(Y.scale(0.068)), out.add(Y.scale(0.102)), 0.055, duplicate(thread), 10);
    rod(out.sub(Z.scale(0.137)), out.clone(), 0.026, duplicate(oxidized), 8);
    rod(
      out.sub(Z.scale(0.123)).sub(X.scale(0.045)),
      out.sub(Z.scale(0.123)).add(X.scale(0.045)),
      0.014,
      duplicate(oxidized),
      6,
    );
  } else {
    rod(a.add(X.scale(0.167)), a.add(X.scale(0.167)).add(Y.scale(0.323)), 0.032, duplicate(galvanized));
  }
}

export function wallOutlet(x, y, z, split) {
  let q = new V(x, y, z);
  let body = new M(0x686869, 0.33),
    dark = new M(0x363433, 0.18);
  rod(q.clone(), q.sub(Y.scale(0.026)), 0.127, split ? new M(0x716c66, 0.21) : new M(0xab685d, 0.28), 20);
  rod(q.sub(Y.scale(0.028)), q.sub(Y.scale(0.096)), 0.079, duplicate(body), 16);
  let count = split ? 2 : 1;
  for (let i = 0; i < count; i++) {
    let axis = new V(split ? (i ? -0.634 : 0.634) : 0, -1, split ? -0.42 : -0.14).unit();
    let a = q.sub(Y.scale(0.067)),
      b = a.add(axis.scale(0.13));
    rod(a.clone(), b.clone(), 0.058, duplicate(body), 14);
    rod(b.sub(axis.scale(0.036)), b.add(axis.scale(0.007)), 0.067, duplicate(body), 14);
    rod(b.add(axis.scale(0.006)), b.add(axis.scale(0.009)), 0.05, duplicate(dark), 14);
    rod(b.add(axis.scale(0.009)), b.add(axis.scale(0.01)), 0.039, new M(0x191818), 14);
    let u = axis.cross(Z).unit(),
      v = axis.cross(u);
    for (let j = 0; j < 4; j++) {
      let p = b.add(u.scale(0.067 * Math.cos((j * PI) / 2))).add(v.scale(0.067 * Math.sin((j * PI) / 2)));
      rod(p.sub(axis.scale(0.023)), p.add(axis.scale(0.003)), 0.008, new M(steel), 6);
    }
  }
}

// Broken-faced buff and pink stone around the BBQ entrance. Each piece
// has irregular corners, a shoulder, individual face facets and a mortar bed.
export function rubble(l, r, y, low, high) {
  let vary = new Variation(l + low);
  let colors = [0x97786d, 0xa5a3a2, 0x947b6d, 0xab786a, 0x74655b, 0xc18e77, 0x867770, 0xb49d8a];
  front((l + r) * 0.5, y, low, r - l, high - low, new M(0x524743));
  let z = low;
  while (z < high - 0.015) {
    let b = z + vary.sample(0.095, 0.184);
    if (b > high - 0.098) {
      b = high;
    }
    let left = l;
    while (left < r - 0.015) {
      let end = left + vary.sample(0.108, 0.287);
      if (end > r - 0.114) {
        end = r;
      }
      let len = end - left - 0.008,
        h = b - z - 0.009;
      let p = new V(left + 0.004, y + 0.002, z + 0.004),
        u = X.scale(len),
        t = Z.scale(h);
      let d = vary.sample(0.034, 0.058);
      let center = p
        .add(u.scale(vary.sample(0.39, 0.68)))
        .add(t.scale(vary.sample(0.31, 0.6)))
        .sub(Y.scale(d));
      let poly = [
        p.add(u.scale(vary.sample(0.06, 0.24))),
        p.add(u.scale(vary.sample(0.77, 0.95))),
        p.add(u).add(t.scale(vary.sample(0.08, 0.26))),
        p.add(u).add(t.scale(vary.sample(0.7, 0.93))),
        p.add(u.scale(vary.sample(0.77, 0.91))).add(t),
        p.add(t).add(u.scale(vary.sample(0.03, 0.24))),
        p.add(t.scale(vary.sample(0.69, 0.93))),
        p.add(t.scale(vary.sample(0.1, 0.25))),
      ];
      let rim = Array.from({ length: 8 }, () => new V()),
        chisel = Array.from({ length: 8 }, () => new V());
      for (let i = 0; i < 8; i++) {
        rim[i] = poly[i].sub(Y.scale(d * vary.sample(0.29, 0.58)));
        chisel[i] = poly[i]
          .add(center.sub(poly[i].clone()).scale(vary.sample(0.093, 0.296)))
          .sub(Y.scale(d * vary.sample(0.56, 0.75)));
      }
      let tint = colors[Math.trunc(vary.sample(0, 8))];
      for (let j = 0; j < 8; j++) {
        let k = (j + 1) % 8;
        quad(poly[j].clone(), poly[k].clone(), rim[k].clone(), rim[j].clone(), new M(faded(tint, 0.74)));
        quad(
          rim[j].clone(),
          rim[k].clone(),
          chisel[k].clone(),
          chisel[j].clone(),
          new M(faded(tint, vary.sample(0.73, 1.03))),
        );
        quad(
          chisel[j].clone(),
          chisel[k].clone(),
          center.clone(),
          center.clone(),
          new M(faded(tint, vary.sample(0.9, 1.12))),
        );
      }
      left = end;
    }
    z = b;
  }
}

// A flush fitting is fixed to the wall, with a pin and keeper below it.
export function riser(x, y, top, r, tint) {
  let body = new M(tint, 0.26),
    collar = new M(faded(tint, 1.27), 0.36);
  _pole(x, y, 0.132, top, r, duplicate(body), 10);
  for (let z = 0.299; z < top - 0.085; z += 0.823) {
    _pole(x, y, z, z + 0.029, r + 0.008, duplicate(collar), 10);
    B(x - 0.015, y, z, x + 0.015, y + 0.105, z + 0.024, new M(iron));
  }
}

export function cheeks(l, r, y, bottom, top, course, panelWidth, color) {
  let vary = new Variation(l + bottom);
  let rows = Math.max(1, Math.trunc((top - bottom) / course + 0.5)),
    cols = Math.max(1, Math.trunc((r - l) / panelWidth + 0.5));
  for (let j = 0; j < rows; j++) {
    let z = bottom + ((top - bottom) * j) / rows,
      h = (top - bottom) / rows - 0.002;
    for (let i = 0; i < cols; i++) {
      let a = l + ((r - l) * i) / cols,
        b = l + ((r - l) * (i + 1)) / cols - 0.002;
      let tint = faded(color, vary.sample(0.94, 1.025));
      B(a, y + vary.sample(-0.001, 0.001), z, b, y + 0.019, z + h, new M(tint, 0.04));
      if (!j) {
        for (let n = 0; n < 9; n++) {
          let x = vary.sample(a, b - 0.012),
            len = vary.sample(0.006, 0.041);
          let p = new V(x, y - 0.0013, z);
          quad(
            p.clone(),
            p.add(X.scale(len)),
            p.add(X.scale(len * 0.38)).add(Z.scale(vary.sample(0.004, 0.013))),
            p.add(Z.scale(0.005)),
            new M(faded(tint, 0.61)),
          );
        }
      }
    }
  }
}

// The hoist is pinned to the outer top corner of the projecting sign.
// Both attachment eyes stay on the pole as the loose edge folds back west.
export const giftArm = 0.961;

export function mapleLeaf() {
  let x = 117.4,
    y = 4.59 - giftArm - 1.525 + 0.012;
  let metal = new M(0x797b80, 0.42);
  B(x - 0.067, y - 0.041, 3.962, x + 0.067, y + 0.061, 3.989, metal);
  _pole(x, y, 3.946, 5.887, 0.016, metal);
  _pole(x, y, 3.962, 4.089, 0.027, new M(iron));
  for (let dx of [-0.044, 0.044]) {
    _pole(x + dx, y, 3.986, 3.996, 0.008, new M(steel), 6);
  }
  oval(new V(x, y, 5.902), new V(0.03, 0.03, 0.032), new M(0x665138, 0.4), 10, 6);
  for (let h of [5.131, 5.804]) {
    _pole(x, y, h - 0.012, h + 0.011, 0.022, new M(iron), 10);
    rod(new V(x, y, h), new V(x, y + 0.047, h), 0.006, new M(steel), 6);
  }
  _pole(x, y + 0.031, 5.13, 5.805, 0.005, new M(cream), 6);
  patchMesh(38, 12, tile('canada'), (u, t) => {
    let wave = 11.84 * u + 1.53 * t;
    return new V(
      x - 0.196 * u + 0.121 * Math.sin(u * 4.4) * Math.sin(wave) + 0.049 * u * Math.sin(18 * u - 4 * t),
      y + 0.035 + 0.636 * u + 0.112 * t * u + 0.067 * u * Math.cos(wave),
      5.129 + 0.678 * t - 0.708 * Math.pow(u, 1.32) + 0.089 * u * Math.sin(9 * u + 2 * t),
    );
  });
}

// The pale entrance panels carry a six-cell repeating pattern of
// interlocking T bars. Split the metal strips at the actual corner instead
// of projecting one photograph and its fixed shadow over all six faces.
export function insetPanel(base, dir, width, cols) {
  let out = dir.cross(Z);
  let h = 2.748 / 14,
    dx = width / cols,
    w = 0.008;
  let at = (a, z, d = 0) => {
    return base.add(dir.scale(a)).add(Z.scale(z)).add(out.scale(d));
  };
  box(at(0, 0, -0.026), at(width, h * 14), new M(0xf3f4f9, 0.066));
  let link = (i, j) => {
    i %= 6;
    j = (j + 6) % 6;
    if (j < 2) {
      return i < 3 || i == 4;
    }
    if (j == 3 || j == 4) {
      return i == 1 || i >= 3;
    }
    return i != 1 && i != 4;
  };
  let lining = new M(0xd1d3db, 0.08);
  for (let j = 0; j < 14; j++) {
    for (let i = 0; i < cols; i++) {
      let a = i * dx,
        b = (i + 1) * dx,
        z = j * h;
      if (j && link(i, j)) {
        box(at(Math.max(0, a - w), z - w), at(Math.min(width, b + w), z + w, 0.0013), duplicate(lining));
      }
      if (i && link(j + 1, 5 - i)) {
        box(at(a - w, z), at(a + w, z + h, 0.0016), duplicate(lining));
      }
    }
  }
  for (let u of [0.0, width - 0.011]) {
    box(at(u, 0), at(u + 0.011, 2.748, 0.005), new M(0x777674, 0.42));
  }
  for (let z of [0, 2.738]) {
    box(at(0, z), at(width, z + 0.01, 0.006), new M(0x777674, 0.43));
  }
  for (let x of [0.086, width - 0.086]) {
    for (let z of [0.094, 1.31, 2.635]) {
      let p = at(x, z);
      rod(p.clone(), p.add(out.scale(0.006)), 0.023, new M(iron), 14);
      rod(p.add(out.scale(0.005)), p.add(out.scale(0.012)), 0.019, new M(0x747474, 0.52), 14, 0.015);
      rod(p.add(out.scale(0.012)), p.add(out.scale(0.013)), 0.006, new M(iron), 6);
    }
  }
  let vary = new Variation(base.x + base.y);
  for (let i = 0; i < Math.trunc(width * 54); i++) {
    let x = vary.sample(0.025, width - 0.025),
      z = vary.sample(0.017, 0.489);
    let p = at(x, z * z, 0.00072);
    let tip = p.add(Z.scale(vary.sample(0.003, 0.021)));
    quad(p.clone(), p.add(dir.scale(vary.sample(0.004, 0.011))), tip.clone(), tip.clone(), new M(0xc7c6ca));
  }
}

export function bankPier(a, b, west) {
  let end = west ? b + 0.077 : a - 0.077;
  let top = 4.097;
  B(a, 3.362, 0.14, b, top, 3.202, new M(0x434042));
  B(a - 0.003, 3.351, 0.139, b + 0.003, top, 0.44, new M(0x353135, 0.19));
  B(west ? b - 0.019 : end, 3.369, 0.141, west ? end : a + 0.019, top, 3.202, new M(0x343236));
  let l = west ? a : end,
    r = west ? end : b;
  B(l, 3.361, 0.145, r, 3.393, 3.18, new M(0x353135));
  insetPanel(new V(l, 3.35, 0.442), X.clone(), r - l, 7);
  if (west) {
    insetPanel(new V(r + 0.001, 3.353, 0.442), Y.clone(), top - 3.353, 4);
    insetPanel(new V(l - 0.001, 3.612, 0.442), Y.scale(-1), 0.259, 1);
  } else {
    insetPanel(new V(l - 0.001, top, 0.442), Y.scale(-1), top - 3.353, 4);
    insetPanel(new V(r + 0.001, 3.353, 0.442), Y.clone(), 0.259, 1);
  }
  B(l - 0.003, 3.342, 0.423, r + 0.003, 3.383, 0.442, new M(0x777477, 0.37));
  block(l, 3.34, r, 3.52);
}
