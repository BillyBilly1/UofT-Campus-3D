import { V, clamp } from '../../../engine/geometry/math.js';
import {
  modelCount,
  Veteran,
  diameter as _diameter,
  CedarA,
  CedarB,
  Whip,
  Elm,
  Sugar,
  Broad,
  Linden,
  Open,
  Plane,
  Crimson,
} from './tree-sites.js';
import { scene, block } from '../../../engine/geometry/context.js';
import { habit } from './trees.js';
import { Dice } from '../buildings/design.js';
import { siteSeed, supportedTree, softscapeErratic, verge } from './garden-ground.js';
import { PI } from '../core/geometry.js';
import { Z } from '../../../simulation/campus/coordinates.js';
import { prototype } from '../buildings/botany.js';
import { court, field as _field, spur } from '../../../simulation/campus/trail.js';

// A small spatial index avoids scanning all the placement records or
// obstacle intervals for each new tree, while preserving the path edges.
export class Anchor {
  constructor(p = new V(), r = 0) {
    this.p = p;
    this.r = r;
  }
}

export const empty = ~0 >>> 0;

export class Garden {
  constructor(plants) {
    this.n = plants;
    this.g = this.n.g;
    this.roots = Object.create(null);
    this.avoided = Object.create(null);
    this.stone = [empty, empty, empty, empty];
    this.stakes = empty;
    this.strip = [
      [empty, empty, empty, empty],
      [empty, empty, empty, empty],
    ];
    {
      for (let t of this.g.placements) {
        if (Garden.woody(t)) {
          if (t.detailDistance == 0 && t.model < modelCount >>> 0) {
            t.detailDistance = t.model == Veteran >>> 0 ? 44 : 32;
          }
          let d = t.model < modelCount >>> 0 ? _diameter[t.model] * 0.01 : 0.374;
          this.remember(t.origin.clone(), 0.5 * t.scaleXY * d);
        }
      }
      for (let b of scene.obstacles) {
        for (let i = Garden.cell(b.left - 0.68); i <= Garden.cell(b.right + 0.68); i++) {
          for (let j = Garden.cell(b.bottom - 0.68); j <= Garden.cell(b.top + 0.68); j++) {
            (this.avoided[[i, j]] ??= []).push(b);
          }
        }
      }
    }
  }
  static cell(x) {
    return Math.trunc(Math.floor(x / 6));
  }
  static key(p) {
    return [Garden.cell(p.x), Garden.cell(p.y)];
  }
  remember(p, r) {
    (this.roots[Garden.key(p.clone())] ??= []).push(new Anchor(p.clone(), r));
  }
  static woody(t) {
    if (t.model == CedarA >>> 0 || t.model == CedarB >>> 0) {
      return false;
    }
    return t.model < modelCount >>> 0 || t.detailDistance == 62;
  }
  clear(p, r, space) {
    let [x, y] = Garden.key(p.clone());
    {
      let it = this.avoided[[x, y]];
      if (it !== undefined) {
        for (let b of it) {
          let dx = p.x - clamp(p.x, b.left, b.right),
            dy = p.y - clamp(p.y, b.bottom, b.top);
          if (dx * dx + dy * dy < r * r) {
            return false;
          }
        }
      }
    }
    for (let i = -1; i <= 1; i++) {
      for (let j = -1; j <= 1; j++) {
        let it = this.roots[[x + i, y + j]];
        if (it === undefined) {
          continue;
        }
        for (let a of it) {
          let margin = Math.max(r + a.r + 0.112, space);
          if (Math.hypot(p.x - a.p.x, p.y - a.p.y) < margin) {
            return false;
          }
        }
      }
    }
    return true;
  }
  add(p, species, height, diameter, support) {
    if (species < 0 || species >= modelCount || height <= 0) {
      return false;
    }
    let ref = habit[species];
    let h = Math.max(1, 0.5 * Math.round(height * 2)),
      z = h / ref.height;
    let natural = 0.01 * _diameter[species];
    let dbh = diameter > 0 ? 0.02 * Math.round(diameter * 50) : natural * Math.pow(z, 1.381);
    let spread = clamp(dbh / natural, Math.max(0.21, 0.61 * z), Math.max(0.28, 1.36 * z));
    let radius = spread * natural * 0.5;
    if (!this.clear(p.clone(), radius + 0.142, support ? 1.46 : clamp(0.233 * h, 1.78, 4.61))) {
      return false;
    }
    let d = new Dice(siteSeed(p.clone(), species + 198));
    let yaw = d.sample(0, 2 * PI);
    let limit = clamp(h * 1.24 + 16.31, 21, 43);
    this.n.put(species >>> 0, p.sub(Z.scale(0.006)), spread, z, limit, yaw);
    const planted = this.g.placements.at(-1);
    this.remember(p.clone(), radius);
    let half = Math.max(0.048, radius * 0.88);
    block(p.x - half, p.y - half, p.x + half, p.y + half);
    if (support) {
      if (this.stakes == empty) {
        this.stakes = prototype(this.g, (fine) => {
          supportedTree(fine);
        });
      }
      this.n.put(this.stakes, p.clone(), 1, 1, 23, yaw);
    } else {
      let soil = clamp(0.386 + radius * 1.912, 0.39, 1.09);
      let mass = clamp(0.624 + 1.782 * radius, 0.77, 1.291);
      this.n.put(
        (this.n.wash + (d.next() % 3)) >>> 0,
        p.clone(),
        soil * d.sample(1.242, 1.467),
        mass,
        19,
        d.sample(0, 2 * PI),
      );
    }
    planted.base = this.g.placements.at(-1);
    planted.staked = support;
    return true;
  }
  tree(root, species, height, dbh = 0) {
    return this.add(root.clone(), species, height, dbh, false);
  }
  sapling(root, height = 3.2) {
    return this.add(root.clone(), Whip, height, 0.06, true);
  }
  boulder(p, length = 1.23) {
    if (length < 0.25 || !this.clear(p.clone(), length * 0.387, length * 0.487)) {
      return false;
    }
    let d = new Dice(siteSeed(p.clone(), 2745));
    let id = d.next() % 4 | 0;
    if (this.stone[id] == empty) {
      this.stone[id] = prototype(this.g, (fine) => {
        softscapeErratic(id, fine);
      });
    }
    this.n.put(this.stone[id], p.clone(), length, length * d.sample(0.88, 1.291), 22, d.sample(0, 2 * PI));
    let half = length * 0.336;
    this.remember(p.clone(), length * 0.416);
    block(p.x - half, p.y - half, p.x + half, p.y + half);
    return true;
  }
  edge(a, b, width, side, style = 0) {
    let len = Math.hypot(a.x - b.x, a.y - b.y);
    if (width < 0.129 || len < 0.37 || !side) {
      return;
    }
    let along = b.sub(a).scale(1 / len),
      normal = Z.cross(along).scale(side > 0 ? 1 : -1);
    let yaw = Math.atan2(along.y, along.x) + (side < 0 ? PI : 0);
    let d = new Dice((siteSeed(a.clone(), 131 + 13 * side + style) ^ siteSeed(b.clone(), 219)) >>> 0);
    if (!d.seed) {
      d.seed = 11335;
    }
    if (style == 3) {
      let scale = Math.min(0.89, width * 0.92);
      let count = Math.max(1, Math.trunc(Math.ceil(len / (scale * 1.08))));
      for (let i = 0; i < count; i++) {
        let p = a.add(along.scale(((i + 0.5) * len) / count)).add(normal.scale(Math.min(0.59, width * 0.53)));
        if (!this.clear(p.clone(), 0.146, 0.382)) {
          continue;
        }
        this.n.put(
          (this.n.hedgeBase + (d.next() % 3)) >>> 0,
          p.clone(),
          scale,
          d.sample(0.74, 1.11),
          23,
          yaw + (i % 2 ? PI : 0) + d.sample(-0.072, 0.072),
        );
      }
      return;
    }
    if (style == 2) {
      let scale = clamp(width * 1.94, 0.424, 1);
      for (let t = 0.125; t < len - 0.086; t += d.sample(0.184, 0.318) * scale) {
        let y = Math.min(width * 0.55, 0.372);
        let p = a.add(along.scale(t)).add(normal.scale(y * d.sample(0.712, 1.235)));
        if (!this.clear(p.clone(), 0.086, 0.227)) {
          continue;
        }
        if (d.sample() < 0.205) {
          this.n.put((this.n.singles + (d.next() % 4)) >>> 0, p.clone(), 0.537 * scale, 0.527, 17, d.sample(0, 2 * PI));
        } else {
          this.n.put(
            (this.n.perennial + (d.next() % 4)) >>> 0,
            p.clone(),
            d.sample(0.68, 1.011) * scale,
            d.sample(0.66, 1.14),
            16,
            d.sample(0, 2 * PI),
          );
        }
      }
      return;
    }
    let kind = (style == 1) >>> 0;
    if (Math.abs(along.z) > 0.012 || width < 0.255) {
      for (let t = 0.11; t < len - 0.09; t += d.sample(0.44, 0.82)) {
        let p = a.add(along.scale(t)).add(normal.scale(width * 0.44));
        let extent = Math.min(width * 0.656, 0.449);
        this.n.put((this.n.turf + (d.next() % 5)) >>> 0, p.sub(Z.scale(0.005)), extent, d.sample(0.76, 1.197), 13, yaw);
        if (kind && d.sample() < 0.289) {
          this.n.put((this.n.litter + (d.next() % 5)) >>> 0, p.clone(), extent, 0.89, 12, yaw);
        }
      }
      return;
    }
    let count = Math.max(1, Math.trunc(Math.ceil(len / 2.638)));
    let span = len / count;
    for (let i = 0; i < count; i++) {
      let s = Math.min(1.134, span * d.sample(0.351, 0.456), width * 1.855);
      let base = a.add(along.scale((i + 0.5) * span)).add(normal.scale(0.158 * s));
      if (!this.clear(base.clone(), 0.061, 0.141)) {
        continue;
      }
      let variant = d.next() % 4;

      if (this.strip[kind][variant] == empty) {
        this.strip[kind][variant] = prototype(this.g, (fine) => {
          verge(kind | 0, variant | 0, fine);
        });
      }
      this.n.put(
        this.strip[kind][variant],
        base.sub(Z.scale(0.001 + Math.abs(along.z) * 0.812 * s)),
        s,
        d.sample(0.82, 1.24),
        18,
        yaw,
      );
      if (!kind || width < 0.74 || d.sample() < 0.399) {
        continue;
      }
      let clump = base.add(normal.scale(d.sample(0.334, Math.min(0.951, width - 0.275))));
      if (this.clear(clump.clone(), 0.132, 0.247)) {
        this.n.put(
          (this.n.singles + (d.next() % 7)) >>> 0,
          clump.clone(),
          d.sample(0.584, 0.983),
          d.sample(0.49, 0.943),
          19,
          d.sample(0, 2 * PI),
        );
      }
    }
  }
  whitney() {
    let west = 535.138,
      field = 545.745,
      outside = 548.985;
    let bank = (x, a, b, width, side) => {
      let point = (y) => {
        let bend = x == west ? court(y) : _field(y);
        let offset = side > 0 ? bend.lo : -bend.hi;
        return new V(x + offset * 0.79, y, 0.14);
      };
      let n = Math.max(1, Math.trunc(Math.ceil((b - a) / 1.82)));
      let start = point(a);
      for (let i = 1; i <= n; ++i) {
        let finish = point(a + ((b - a) * i) / n);
        this.edge(start.clone(), finish.clone(), width, side, 0);
        start = finish;
      }
    };
    for (let [a, b] of [
      [150.773, 183.667],
      [188.063, 205.941],
    ]) {
      bank(west, a, b, 0.633, -1);
      bank(field, a, b, 0.828, 1);
    }
    for (let [a, b] of [
      [135.242, 151.009],
      [153.25, 166.57],
      [168.97, 192.47],
      [194.84, 207.42],
    ]) {
      bank(outside, a, b, 0.843, -1);
    }
    for (let side of [1, -1]) {
      let point = (x) => {
        let bend = spur(x);
        return new V(x, side > 0 ? 187.852 - 0.78 * bend.hi : 183.818 + 0.78 * bend.lo, 0.14);
      };
      for (let i = 0; i < 7; i++) {
        this.edge(point(535.37 + i * 1.44), point(535.37 + (i + 1) * 1.44), 0.511, side, 0);
      }
    }
  }
  grove(a, b, width, side, spacing = 9) {
    let len = Math.hypot(a.x - b.x, a.y - b.y);
    if (len < 0.76 || !side) {
      return;
    }
    let along = b.sub(a).scale(1 / len),
      normal = Z.cross(along).scale(side > 0 ? 1 : -1);
    if (width > 1.533) {
      let d = new Dice(siteSeed(a.clone(), 272));
      spacing = Math.max(3.235, spacing);
      for (
        let t = d.sample(0.24, 0.69) * Math.min(len, spacing);
        t < len - 0.76;
        t += d.sample(0.756, 1.31) * spacing
      ) {
        let p = a.add(along.scale(t)).add(normal.scale(d.sample(1.017, Math.min(width - 0.48, 3.57))));
        let species = d.pick([Elm, Sugar, Broad, Linden, Open, Plane, Crimson]);
        this.tree(p.clone(), species, habit[species].height * d.sample(0.746, 1.132));
      }
    }
    this.edge(a.clone(), b.clone(), width, side, 1);
  }
}
