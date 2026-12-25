import { code, clamp, duplicate } from '../../../engine/geometry/math.js';
import { OLeary, roofSlope, CarvedPair, gutter } from './house-roofs.js';
import { paintedWood, turned, housesTone, housesWall, Random } from './house-joinery.js';
import { tile, face, rod, quad } from '../core/geometry.js';
import { M, scene } from '../../../engine/geometry/context.js';
import { Z } from '../../../simulation/campus/coordinates.js';
import { brickwork } from './house-masonry.js';

export class Porch {
  constructor(p) {
    this.centre = 0;
    this.start = 0;
    this.end = 0;
    this.deck = 0;
    this.level = 0;
    this.toe = 0;
    this.tread = 0;
    this.half = 0;
    this.ceiling = 0;
    this.steps = 0;
    this.full = false;
    this.narrow = false;
    this.wrap = false;
    {
      this.centre = p.portal();
      this.full = code(p.porch) == code('s') || code(p.porch) == code('b') || code(p.porch) == code('w');
      this.narrow = code(p.porch) == code('t');
      this.wrap = code(p.porch) == code('w');
      this.steps = p.kind == OLeary ? 3 : p.simple() ? 4 : p.no % 3 == 1 ? 5 : 4;
      this.tread = 0.274;
      this.level = 0.147 + this.steps * 0.164;
      this.half = clamp(Math.min(this.centre, p.width() - this.centre) - 0.134, 0.572, 0.771);
      let maxDeck = p.limit(this.centre) - 0.64 - (this.steps - 1) * this.tread;
      this.deck = Math.min(
        maxDeck,
        this.full ? p.bayOut + (p.simple() ? 0.62 : 1.056) : this.narrow ? 1.585 : p.kind == OLeary ? 0.576 : 0.984,
      );
      this.toe = this.deck + (this.steps - 1) * this.tread;
      this.start = this.full ? (this.wrap ? -1.141 : 0.048) : this.centre - this.half - 0.067;
      this.end = this.full ? p.width() - 0.048 : this.centre + this.half + 0.067;
      this.ceiling = Math.min(3.48, p.plate * 0.506);
    }
  }
}

export function railing(w, a, b, d, z, paint, cap, carved, light = false) {
  if (b - a < 0.185) {
    return;
  }
  let h = light ? 0.685 : 0.791;
  w.slab(a, b, d - 0.044, d + 0.044, z + h, z + h + 0.054, paintedWood(paint));
  w.slab(a - 0.038, b + 0.038, d - 0.059, d + 0.059, z + h + 0.05, z + h + 0.089, paintedWood(cap));
  w.slab(a, b, d - 0.033, d + 0.033, z + 0.104, z + 0.149, paintedWood(paint));
  let n = Math.max(2, Math.trunc(Math.round((b - a) / 0.145)));
  for (let i = 1; i < n; i++) {
    let x = a + ((b - a) * i) / n;
    if (carved) {
      turned(w, x, d, z + 0.149, h - 0.149, 0.026, paint, false);
    } else {
      w.slab(x - 0.019, x + 0.019, d - 0.021, d + 0.021, z + 0.147, z + h, paintedWood(paint));
    }
  }
  for (let x of [a, b]) {
    w.slab(x - 0.053, x + 0.053, d - 0.052, d + 0.052, z, z + h + 0.124, paintedWood(paint));
    w.slab(x - 0.068, x + 0.068, d - 0.067, d + 0.067, z + h + 0.106, z + h + 0.146, paintedWood(cap));
  }
}

export function housesSteps(w, t, f, masonry, number) {
  let stone = number % 3 == 0 ? 0xc8b6a7 : 0xa59684;
  let wood = number == 92 ? 0x708e7d : number % 3 == 0 ? 0x73635a : 0x887465;
  let a = t.centre - t.half,
    b = t.centre + t.half;
  w.obstacle(a, b, t.deck - 0.25, t.toe + 0.025);
  for (let i = 0; i < t.steps; i++) {
    let d = t.deck + t.tread * i,
      h = t.level - 0.164 * i;
    if (masonry) {
      w.slab(a - 0.038, b + 0.038, d - t.tread - 0.03, d, 0.137, h - 0.011, tile('grit', 2, housesTone(stone, 1.24)));
      w.slab(a - 0.061, b + 0.061, d - t.tread, d + 0.031, h - 0.044, h, tile('sidewalk', 2, 0xf2eee7));
    } else {
      w.slab(a, b, d - 0.061, d, h - 0.165, h - 0.024, new M(f.trim));
      for (let j = 0; j < 2; j++) {
        w.slab(
          a - 0.039,
          b + 0.039,
          d - t.tread * 0.5 * (j + 1) + 0.028,
          d - t.tread * 0.5 * j + 0.022,
          h - 0.035,
          h,
          paintedWood(housesTone(wood, 1 + 0.016 * ((i + j) % 3))),
        );
      }
    }
  }
  for (let x of [a, b]) {
    let top = w.at(x, t.deck, t.level),
      bottom = w.at(x, t.toe, 0.311);
    let run = bottom.sub(top);
    if (!masonry) {
      for (let s of [-0.025, 0.025]) {
        face(top.add(w.u.scale(s)), run.clone(), Z.scale(-0.178), new M(f.sash));
      }
      face(top.clone(), run.clone(), w.u.scale(0.025), new M(f.trim));
    }
    let dark = masonry || number == 81;
    if (number % 5 == 0 && x == a) {
      continue;
    }
    let color = dark ? 0x383838 : f.trim;
    let radius = dark ? 0.021 : 0.039;
    w.wallEdge(x, t.toe, 0.136, 1.179, radius * 1.3, new M(color), 6);
    w.wallEdge(x, t.deck, t.level - 0.042, t.level + 0.87, radius * 1.3, new M(color), 6);
    rod(
      top.add(Z.scale(0.832)),
      bottom.add(Z.scale(0.832)),
      radius,
      dark ? new M(color, 0.186) : paintedWood(color),
      8,
    );
    rod(top.add(Z.scale(0.136)), bottom.add(Z.scale(0.136)), radius * 0.79, new M(color), 5);
    for (let i = 1; i < (t.steps - 1) * 2; i++) {
      let pt = top.add(run.scale(i / ((t.steps - 1) * 2)));
      rod(pt.add(Z.scale(0.139)), pt.add(Z.scale(0.834)), radius * 0.58, new M(color), 5);
    }
  }
}

// Projecting cap stones shed the rain clear of the pier. The lower lip
// is undercut, and the upper surface slopes back to the shaft.
export function capStone(w, x, d, z) {
  let cast = tile('bed', 4.45, 0xfbeedc);
  let point = (i, width, height) => {
    return w.at(x + (i % 4 == 0 || i % 4 == 3 ? -width : width), d + (i % 4 < 2 ? width : -width), z + height);
  };
  let width = [0.196, 0.214, 0.214, 0.15],
    height = [0, 0.014, 0.086, 0.102];
  for (let j = 0; j < 3; j++) {
    for (let i = 0; i < 4; i++) {
      let p = (a, b) => {
        return point(a, width[b], height[b]);
      };
      let start = scene.v.length;
      quad(p(i, j), p(i + 1, j), p(i + 1, j + 1), p(i, j + 1), duplicate(cast));
      for (let k = start; k < scene.v.length; k++) {
        let level = (scene.v[k].p.z - z) / 0.102;
        scene.v[k].rgb = housesTone(cast.col | 0, 0.823 + 0.173 * level) >>> 0;
      }
    }
  }
  for (let j of [0, 3]) {
    let p = (i) => {
      return point(i, width[j], height[j]);
    };
    quad(p(0), p(1), p(2), p(3), duplicate(cast));
  }
}

export function porchPost(w, x, d, z, top, f, style, close = false) {
  if (code(style) == code('b') || code(style) == code('w')) {
    let brick = tile('terracotta', 3.1, 0xe3d1c2);
    let pier = (a, b, bottom, h) => {
      if (!close) {
        w.slab(x - a, x + a, d - b, d + b, bottom, h, duplicate(brick));
        return;
      }
      brickwork(w.move(x, d + b), -a, a, bottom, h, duplicate(brick));
      brickwork(new housesWall(w.at(x - a, d, 0), w.out.clone()), -b, b, bottom, h, duplicate(brick));
      brickwork(new housesWall(w.at(x + a, d, 0), w.out.scale(-1)), -b, b, bottom, h, duplicate(brick));
      new housesWall(w.at(x, d - b, 0), w.u.scale(-1)).flat(-a, a, 0, bottom, h, duplicate(brick));
    };
    pier(0.175, 0.177, 0.132, z + 0.866);
    capStone(w, x, d, z + 0.832);
    if (code(style) == code('b')) {
      pier(0.139, 0.137, z + 0.92, top - 0.124);
    } else {
      w.slab(x - 0.139, x + 0.139, d - 0.137, d + 0.137, z + 0.92, top - 0.124, paintedWood(f.trim));
    }
    w.slab(x - 0.174, x + 0.174, d - 0.175, d + 0.175, top - 0.147, top, tile('grit', 4.3, 0xefe0c6));
  } else {
    if (code(style) == code('t')) {
      turned(w, x, d, z, top - z, 0.089, f.trim, true);
      for (let sign of [-1, 1]) {
        rod(w.at(x, d, top - 0.378), w.at(x + 0.254 * sign, d, top - 0.05), 0.037, new M(f.sash), 6);
        rod(w.at(x, d, top - 0.277), w.at(x, d - 0.222, top - 0.022), 0.035, new M(f.sash), 5);
      }
    } else {
      w.slab(x - 0.085, x + 0.085, d - 0.088, d + 0.088, z, top, paintedWood(f.trim));
      for (let h of [z + 0.029, top - 0.18]) {
        w.slab(x - 0.109, x + 0.109, d - 0.108, d + 0.108, h, h + 0.146, new M(f.trim));
      }
    }
  }
}

export function fret(w, a, b, d, top, f) {
  let n = Math.max(1, Math.trunc(Math.round((b - a) / 0.127)));
  w.slab(a, b, d - 0.033, d + 0.052, top - 0.279, top - 0.237, new M(f.trim));
  for (let j = 0; j < n; j++) {
    let x = a + ((b - a) * (j + 0.5)) / n;
    turned(w, x, d, top - 0.241, 0.235, 0.024, f.sash, false);
    if (j % 2 == 1) {
      w.wallEdge(x, d, top - 0.346, top - 0.271, 0.031, new M(f.trim), 5);
    }
  }
}

export function landing(w, a, b, start, deck, level, f, seed, open) {
  let color = seed == 92 ? 0x708e7d : seed % 3 ? 0x827163 : 0x796257;
  let random = new Random(seed >>> 0);
  w.slab(a, b, start, deck, level - 0.169, level - 0.035, new M(0x504338));
  w.slab(a, b, deck - 0.031, deck + 0.023, level - 0.184, level - 0.021, new M(f.trim));
  w.slab(a, b, deck, deck + 0.04, level - 0.049, level - 0.011, new M(f.sash));
  let planks = Math.max(2, Math.trunc(Math.round((deck - start) / 0.121)));
  for (let i = 0; i < planks; i++) {
    let d = start + ((deck - start) * i) / planks;
    w.slab(
      a - 0.013,
      b + 0.013,
      d,
      d + (deck - start) / planks - 0.005,
      level - 0.042,
      level,
      paintedWood(housesTone(color, random.sample(0.91, 1.06))),
    );
  }
  if (open) {
    w.slab(a, b, start, deck - 0.088, 0.132, level - 0.169, new M(0x403631));
    let n = Math.max(2, Math.trunc(Math.round((b - a) / 0.104)));
    for (let j = 0; j < n; j++) {
      let x = a + ((b - a) * j) / n;
      w.slab(x, x + 0.058, deck - 0.052, deck - 0.014, 0.151, level - 0.168, new M(housesTone(f.sash, 0.87)));
    }
    w.slab(a, b, deck - 0.057, deck + 0.006, 0.166, 0.244, new M(f.trim));
  } else {
    w.slab(a, b, start, deck - 0.043, 0.131, level - 0.168, tile('grit', 1.4, 0xac9680));
  }
  w.obstacle(a, b, start, deck);
}

export function makePorch(p, w, t, f) {
  let bare = !p.porch || code(p.porch) == code('h') || code(p.porch) == code('r');
  let masonry = bare || code(p.porch) == code('b');
  let a = t.start,
    b = t.end,
    z = t.level,
    deck = t.deck - 0.143,
    e = t.ceiling;
  if (bare) {
    w.slab(a, b, -0.073, t.deck - 0.018, 0.131, z, tile('sidewalk', 2, 0xd9d1c7));
  } else {
    landing(w, a, b, -0.027, t.deck, z, f, p.no, !masonry);
  }
  housesSteps(w, t, f, masonry, p.no);
  if (!p.porch || code(p.porch) == code('r')) {
    w.obstacle(a, b, 0, t.deck);
    return;
  }
  if (code(p.porch) == code('h')) {
    let h = z + 2.67;
    w.slab(a - 0.062, b + 0.062, -0.04, 0.884, h, h + 0.111, new M(f.sash));
    w.slab(a - 0.089, b + 0.089, 0.832, 0.93, h - 0.098, h + 0.062, new M(f.trim));
    roofSlope(
      w.at(a - 0.116, 0.949, h + 0.069),
      w.at(b + 0.116, 0.949, h + 0.069),
      w.at(b + 0.116, 0, h + 0.336),
      w.at(a - 0.116, 0, h + 0.336),
      f.roof,
      6,
      p.no,
    );
    for (let x of [a + 0.136, b - 0.136]) {
      rod(w.at(x, 0.018, h - 0.55), w.at(x, 0.729, h + 0.018), 0.048, new M(f.trim), 6);
    }
    w.obstacle(a, b, 0, t.deck);
    return;
  }
  let u = a + 0.138,
    v = b - 0.138;
  let gapA = t.centre - t.half,
    gapB = t.centre + t.half;
  if (t.narrow) {
    ((u = gapA), (v = gapB));
  }
  if (t.full) {
    if (gapA - u > 0.378) {
      railing(w, u, gapA - 0.071, deck, z, f.trim, f.sash, false);
    }
    if (v - gapB > 0.378) {
      railing(w, gapB + 0.071, v, deck, z, f.trim, f.sash, false);
    }
  }
  if (!t.wrap && deck > 0.12) {
    railing(new housesWall(w.at(u, 0, 0), w.out.clone()), 0.045, deck, z * 0, z, f.trim, f.sash, t.narrow, p.simple());
  }
  railing(new housesWall(w.at(v, 0, 0), w.out.clone()), 0.045, deck, 0, z, f.trim, f.sash, t.narrow, p.simple());
  porchPost(w, u, deck, z, e, f, p.porch, p.kind == CarvedPair);
  porchPost(w, v, deck, z, e, f, p.porch, p.kind == CarvedPair);
  if (t.full) {
    let x = t.centre < p.width() * 0.5 ? gapB + 0.189 : gapA - 0.189;
    if (Math.min(x - u, v - x) > 0.47) {
      porchPost(w, x, deck, z, e, f, p.porch, p.kind == CarvedPair);
    }
  }
  if (t.narrow) {
    fret(w, u, v, deck, e - 0.024, f);
  }
  let left = a - 0.044,
    right = b + 0.044,
    front = t.deck + 0.132;
  let rise = Math.min(0.508, 0.214 * front);
  w.slab(a, b, deck - 0.104, deck + 0.109, e - 0.114, e + 0.035, new M(f.trim));
  w.slab(left, right, -0.03, front, e + 0.013, e + 0.144, new M(f.sash));
  w.slab(left, right, front - 0.018, front + 0.052, e - 0.018, e + 0.108, new M(f.trim));
  roofSlope(
    w.at(left - 0.015, front + 0.063, e + 0.136),
    w.at(right + 0.015, front + 0.063, e + 0.136),
    w.at(right + 0.015, -0.047, e + 0.136 + rise),
    w.at(left - 0.015, -0.047, e + 0.136 + rise),
    f.roof,
    11,
    p.no,
  );
  for (let x of [left, right]) {
    let p0 = w.at(x, 0, e + 0.136),
      p1 = w.at(x, front, e + 0.136),
      p2 = w.at(x, 0, e + 0.136 + rise);
    quad(p0.clone(), p1.clone(), p2.clone(), p2.clone(), new M(f.sash));
  }
  gutter(w, left, right, front + 0.061, e + 0.113, new M(0x5b5a56));
  if (t.wrap) {
    let side = new housesWall(w.at(0, -4.72, 0), w.out.clone());
    let run = 4.72,
      depth = -a;
    landing(side, 0, run - 0.031, 0, depth, z, f, p.no, true);
    railing(side, 0.13, run + deck, depth - 0.138, z, f.trim, f.sash, false);
    for (let x of [0.137, 2.56, 4.56]) {
      porchPost(side, x, depth - 0.138, z, e, f, 'w');
    }
    side.slab(0, run, depth - 0.243, depth - 0.041, e - 0.115, e + 0.064, new M(f.trim));
    side.slab(-0.106, run, 0, depth + 0.152, e + 0.011, e + 0.144, new M(f.sash));
    roofSlope(
      side.at(-0.114, depth + 0.177, e + 0.132),
      side.at(run, depth + 0.177, e + 0.132),
      side.at(run, -0.042, e + 0.136 + rise),
      side.at(-0.114, -0.042, e + 0.136 + rise),
      f.roof,
      7,
      p.no + 11,
    );
    gutter(side, -0.11, run, depth + 0.158, e + 0.122, new M(0x474b4b));
  }
}
