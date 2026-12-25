import {
  Block,
  swale as _swale,
  green,
  blend,
  unit,
  pathStart,
  mouthMargin,
  desire,
  trafficMargin,
  shortcutDistance,
  meterPad,
  shortcutX,
  east,
  grassBank,
} from '../../../simulation/campus/grade.js';
import { sites, Whip } from './tree-sites.js';
import { axis as _axis } from '../../../simulation/campus/plan.js';
import { PI, quad, rod } from '../core/geometry.js';
import { V, clamp, duplicate, floatBits, append } from '../../../engine/geometry/math.js';
import { Z, X, Y } from '../../../simulation/campus/coordinates.js';
import { scene, M } from '../../../engine/geometry/context.js';
import { shade, wedge, rib, pavingRandom, along, pavingCap, blendColor, chip, aggregate } from '../streets/paving.js';
import { VertexBuffer } from '../../../engine/geometry/buffer.js';
import { Tree } from './grove.js';
import { boardingStrips } from '../streets/spadina.js';

// A field follows the two road cross-sections or the level Common. Blade
// clumps share geometry within each section while root zones are unique.
export class Field {
  constructor(start = 0, end = 0, lo = 0, hi = 0, side = 0, section = new Block(), level = -1) {
    this.start = start;
    this.end = end;
    this.lo = lo;
    this.hi = hi;
    this.side = side;
    this.section = section;
    this.level = level;
  }
  campusVerge() {
    return this.side < 0 && this.section.start > 10;
  }
  collegeLawn() {
    return this.level > 0 && this.start >= 195 && this.end < 302 && this.hi < -9;
  }
  shortcut() {
    return this.campusVerge() && this.start < 250 && this.end > 248;
  }
  bank() {
    return !this.side && this.level < 0 && this.lo >= 7.1 && this.start >= 364 && this.end <= 425;
  }
  height(x, d) {
    if (this.level >= 0) {
      return this.level;
    }
    return this.side ? _swale(x, this.side * d, this.side, this.section) : green(x, d);
  }
}

export const fields = [];

export class Crown {
  constructor(x = 0, d = 0, radius = 0) {
    this.x = x;
    this.d = d;
    this.radius = radius;
  }
}

export function crowns(patch) {
  let result = [];
  for (let t of sites()) {
    let d = t.y - _axis(t.x);
    if (t.x < patch.start - 1 || t.x > patch.end + 1 || d < patch.lo - 1 || d > patch.hi + 1) {
      continue;
    }
    let verge = t.x > 540 && t.model == Whip >>> 0 ? 0.131 : 0.42;
    result.push(new Crown(t.x, d, verge + t.radius * 1.37));
  }
  return result;
}

// Sparse grass under the two mature canopies at the end of New College.
export function thinPatch(x, d) {
  let age = blend(264.97, 273.52, x) * (1 - blend(284.81, 291.34, x));
  return unit(age * (0.715 + 0.236 * Math.sin(1.69 * x + 3.71 * d) + 0.071 * Math.sin(10.3 * x + 17.94 * d)));
}

export function vergeCover(patch, roots, x, d) {
  let cover = 1;
  for (let t of roots) {
    let r = Math.hypot(x - t.x, d - t.d);
    cover = Math.min(cover, blend(t.radius * 0.79, t.radius * 1.26, r + 0.06 * Math.sin(11 * x + 19 * d)));
  }
  if (!patch.side && patch.level < 0) {
    if (x < pathStart + 1.35 && mouthMargin(x, d) < 0.043) {
      return 0;
    }
    let worn = Math.abs(d - desire(x));
    cover = Math.min(cover, blend(0.13, 0.33, worn));
    if (x > 358 && x < 392) {
      cover = Math.min(cover, 1 - 0.77 * blend(-1.0, 0.17, d) * blend(0.83, 0.52, d));
    }
  }
  if (patch.campusVerge()) {
    let stress = thinPatch(x, d);
    let edge = trafficMargin(x) + 0.042 * Math.sin(12.34 * x + 19.2 * d) + 0.181 * stress;
    cover *= 1 - stress * (0.327 + 0.523 * blend(2.65, 0.68, d - patch.lo));
    cover *= blend(edge - 0.095, edge + 0.118, d - patch.lo);
    if (patch.shortcut()) {
      cover *= blend(0.098, 0.225, shortcutDistance(x, -d));
    }
  }
  if (patch.collegeLawn()) {
    let bare = 0.152 + 0.121 * Math.sin(x * 1.81) + 0.252 * thinPatch(x, d);
    cover *= blend(bare - 0.097, bare + 0.23, patch.hi - d);
  }
  let margin = Math.min(d - patch.lo, patch.hi - d);
  cover *= 0.53 + 0.47 * blend(0, 0.24, margin);
  let vitality = 0.77 + 0.16 * Math.sin(1.41 * x + 3.77 * d) + 0.09 * Math.cos(4.6 * x - 5.29 * d);
  return cover * vitality;
}

export function tuft(r, p, length, color, fine, burial = 0.009) {
  let angle = r.get(-PI, PI);
  let forward = new V(Math.cos(angle), Math.sin(angle), 0),
    tangent = Z.cross(forward);
  let reach = length * r.get(0.27, 0.85);
  let width = r.get(0.00115, 0.00454);
  let first = scene.v.length;
  let root = p.sub(Z.scale(burial)),
    tip = p.add(forward.scale(reach)).add(Z.scale(length));
  if (fine) {
    let mid = p.add(forward.scale(reach * 0.21)).add(Z.scale(length * 0.62));
    let l = tangent.scale(width * 0.59);
    quad(
      root.add(tangent.scale(width)),
      root.sub(tangent.scale(width)),
      mid.sub(l),
      mid.add(l),
      new M(shade(color, 0.73), -0.692),
    );
    wedge(mid.add(l), mid.sub(l), tip.clone(), new M(shade(color, 1.11), -0.692));
  } else {
    wedge(root.add(tangent.scale(width)), root.sub(tangent.scale(width)), tip.clone(), new M(color, -0.692));
  }
  for (let i = first; i < scene.v.length; i++) {
    let q = scene.v[i].p.sub(root);
    scene.v[i].u = clamp((q.x * tangent.x + q.y * tangent.y) / width, -1, 1);
    scene.v[i].v = unit(q.z / (tip.z - root.z));
  }
}

// A low rosette with radial petioles. Each leaflet carries its own fold,
// and an occasional yellow flower rises above the blades on a thin stem.
export function pavingRosette(r, p) {
  let angle = r.get(-PI, PI),
    size = r.get(0.036, 0.079);
  let base = p.sub(Z.scale(0.006));
  let tint = r.choose([0x577526, 0x68853b, 0x516d26, 0x527536, 0x668c32]);
  for (let j = 0; j < 6; j++) {
    let a = angle + j * 2.39996,
      t = size * r.get(0.54, 1.25);
    let u = X.scale(Math.cos(a)).add(Y.scale(Math.sin(a))),
      w = Z.cross(u);
    let mid = p.add(
      u
        .scale(0.53)
        .add(Z.scale(r.get(0.3, 0.57)))
        .scale(t),
    );
    let tip = p.add(u.add(Z.scale(r.get(0.28, 0.55))).scale(t));
    let left = mid.add(w.scale(t).scale(0.154)).sub(Z.scale(0.0045)),
      right = mid.sub(w.scale(t).scale(0.154)).sub(Z.scale(0.0045));
    let m = new M(shade(tint, r.get(0.87, 1.13)), -0.692);
    wedge(base.clone(), left.clone(), mid.clone(), m);
    wedge(base.clone(), mid.clone(), right.clone(), m);
    wedge(mid.clone(), left.clone(), tip.clone(), m);
    wedge(mid.clone(), tip.clone(), right.clone(), m);
  }
  if (r.get() > 0.19) {
    return;
  }
  let c = p.add(new V(r.get(-0.009, 0.009), r.get(-0.009, 0.009), r.get(0.048, 0.09)));
  let stem = new M(0x788031, -0.692);
  wedge(base.sub(X.scale(0.001)), base.add(X.scale(0.001)), c.clone(), duplicate(stem));
  wedge(base.sub(Y.scale(0.001)), base.add(Y.scale(0.001)), c.clone(), duplicate(stem));
  let bud = r.choose([0xe1ab25, 0xe8ae20, 0xefbe27]);
  for (let i = 0; i < 11; i++) {
    let a = (i * 2 * PI) / 11;
    let u = X.scale(Math.cos(a)).add(Y.scale(Math.sin(a))),
      w = Z.cross(u);
    let q = c.add(u.scale(r.get(0.008, 0.0135))).add(Z.scale(r.get(0.002, 0.007)));
    wedge(c.clone(), q.sub(w.scale(0.0029)), q.add(w.scale(0.0029)), new M(shade(bud, r.get(0.84, 1.06))));
  }
}

export function litter(r, x, d, groundAt, hue, span) {
  let a = r.get(-PI, PI);
  let length = r.get(0.401, 1) * span;
  let u = new V(Math.cos(a), Math.sin(a), 0),
    w = Z.cross(u).scale(r.get(0.143, 0.404));
  let point = (t, width, h) => {
    let q = u.scale(t).add(w.scale(width)).scale(length);
    return groundAt(x + q.x, d + q.y).add(Z.scale(h));
  };
  let base = point(-0.58, 0, -0.00042),
    mid = point(-0.046, 0.02, 0.00091);
  let left = point(-0.136, 0.922, 0.00171),
    right = point(-0.077, -0.832, 0.0026);
  let toe = point(0.44, -0.331, r.get(0.00121, 0.00517));
  wedge(base.clone(), mid.clone(), left.clone(), new M(hue));
  wedge(base.clone(), right.clone(), mid.clone(), new M(shade(hue, 0.786)));
  wedge(mid.clone(), toe.clone(), left.clone(), new M(shade(hue, 0.967)));
  wedge(mid.clone(), right.clone(), toe.clone(), new M(shade(hue, 0.84)));
  if (span > 0.046 && r.get() < 0.37) {
    let stem = point(-0.7, -0.35, -0.00052);
    rib(stem.clone(), mid.clone(), 0.00079, new M(shade(hue, 0.748)));
  }
}

export function pavingPlant(patch, seed) {
  fields.push(patch);
  let roots = crowns(patch);
  let r = new pavingRandom(seed);
  let length = patch.end - patch.start,
    width = patch.hi - patch.lo;
  let nx = Math.trunc(Math.ceil(length / (patch.shortcut() ? 0.055 : 0.232)));
  let ny = Math.trunc(Math.ceil(width / (patch.shortcut() ? 0.059 : patch.campusVerge() ? 0.129 : 0.203)));
  let mesh = Array.from({ length: (nx + 1) * (ny + 1) }, () => new V());
  let node = (i, j) => {
    return mesh[i * (ny + 1) + j];
  };
  let point = (i, j) => {
    let x = patch.start + ((i + (i && i < nx ? r.get(-0.2, 0.2) : 0)) * length) / nx;
    let d = patch.lo + ((j + (j && j < ny ? r.get(-0.19, 0.19) : 0)) * width) / ny;
    let z = patch.height(x, d) + r.get(-0.0035, 0.0035);
    return along(x, d, z);
  };
  let previous = Array.from({ length: ny + 1 }, () => new V()),
    row = Array.from({ length: ny + 1 }, () => new V());
  for (let i = 0; i <= nx; i++) {
    for (let j = 0; j <= ny; j++) {
      row[j] = mesh[i * (ny + 1) + j] = point(i, j);
      if (i && j) {
        let tint = r.get(0.947, 1.057);
        let first = scene.v.length;
        pavingCap(
          previous[j - 1].clone(),
          row[j - 1].clone(),
          row[j].clone(),
          previous[j].clone(),
          new M(0x685643, -0.693),
        );
        for (let k = first; k < scene.v.length; k++) {
          let p = scene.v[k].p.clone();
          let d = p.y - _axis(p.x);
          let cover = vergeCover(patch, roots, p.x, d);
          let shadeScale = 0.96 + 0.11 * Math.sin(p.x * 1.54 + p.y * 0.65);
          let old = patch.campusVerge() || patch.collegeLawn();
          let soil = old ? 0x231d17 : 0x544633;
          let stress = old ? thinPatch(p.x, d) : 0;
          soil = blendColor(soil, 0x342915, stress * 0.52);
          if (patch.shortcut()) {
            let track = shortcutDistance(p.x, -d) + 0.013 * Math.cos(14.7 * d + 21.9 * p.x);
            soil = blendColor(soil, 0x8d795f, blend(0.226, 0.074, track));
          }
          let clover = old ? blendColor(0x1e3410, 0x2e2b13, stress) : 0x334923;
          let ground = blendColor(soil, clover, unit(cover * 1.23));
          scene.v[k].rgb = shade(ground, tint * shadeScale) >>> 0;
        }
      }
    }
    [previous, row] = [row, previous];
  }
  for (let j of [0, 1]) {
    let d = j ? patch.hi : patch.lo;
    for (let i = 0; i < nx; i++) {
      let u = patch.start + (length * i) / nx,
        v = patch.start + (length * (i + 1)) / nx;
      let a = along(u, d, patch.height(u, d)),
        b = along(v, d, patch.height(v, d));
      quad(a.clone(), b.clone(), b.sub(Z.scale(0.162)), a.sub(Z.scale(0.162)), new M(0x453328));
    }
  }
  let groundAt = (x, d) => {
    let q = along(x, d, patch.height(x, d));
    let ix = clamp(Math.trunc(((x - patch.start) * nx) / length), 0, nx - 1);
    let iy = clamp(Math.trunc(((d - patch.lo) * ny) / width), 0, ny - 1);
    let sample = (a, b, c) => {
      let t = q.sub(a),
        u = b.sub(a),
        w = c.sub(a);
      let area = u.cross(w).z;
      let s = t.cross(w).z / area,
        r = u.cross(t).z / area;
      if (Math.min(s, r, 1 - s - r) < -0.0001) {
        return false;
      }
      q.z = a.z + s * u.z + r * w.z;
      return true;
    };
    for (let i = Math.max(0, ix - 1); i <= Math.min(nx - 1, ix + 1); i++) {
      for (let j = Math.max(0, iy - 1); j <= Math.min(ny - 1, iy + 1); j++) {
        let a = node(i, j).clone(),
          b = node(i + 1, j).clone(),
          c = node(i + 1, j + 1).clone(),
          e = node(i, j + 1).clone();
        if (sample(a.clone(), b.clone(), c.clone()) || sample(a.clone(), c.clone(), e.clone())) {
          return q;
        }
      }
    }
    return q;
  };
  if (patch.collegeLawn()) {
    for (let j = 0; j < length * 27; j++) {
      let x = r.get(patch.start + 0.039, patch.end - 0.04),
        d = patch.hi - r.get(0.044, 0.541);
      let seed = r.choose([0x9d855a, 0x6a5535, 0x564126, 0x815731, 0x6b492e, 0x90703d, 0x9b7138]);
      litter(r, x, d, groundAt, seed, r.get(0.013, 0.063));
    }
  }
  if (patch.campusVerge()) {
    for (let i = 0; i < length * 93; i++) {
      let x = r.get(patch.start + 0.015, patch.end - 0.015);
      let margin = trafficMargin(x),
        offset = i % 3 ? r.get(0.009, margin + 0.12) : r.get(margin - 0.066, margin + 0.418);
      let d = patch.lo + Math.max(0.01, offset);
      if (meterPad(x, d) || shortcutDistance(x, -d) < 0.19) {
        continue;
      }
      let p = groundAt(x, d);
      let cover = vergeCover(patch, roots, x, d);
      if (i % 4 == 0 && x > patch.start + 0.05 && x < patch.end - 0.05 && d > patch.lo + 0.049) {
        let tint = r.choose([0x6b5631, 0x836239, 0x755f40, 0x92704e, 0x54381e, 0xa4814b, 0xa6885b]);
        litter(r, x, d, groundAt, tint, r.get(0.014, 0.071));
      } else {
        if (r.get() < cover && offset > margin - 0.027) {
          let color = r.choose([0x4e6931, 0x637a31, 0x526e23, 0x6c823c, 0x63773b]);
          if (r.get() < 0.057) {
            pavingRosette(r, p.clone());
          }
          for (let j = 0; j < 4; j++) {
            tuft(r, p.clone(), r.get(0.017, 0.049), shade(color, r.get(0.41, 0.72)), j == 0);
          }
        } else {
          let seed = r.get() < 0.435;
          let size = seed ? r.get(0.0028, 0.014) : r.get(0.0031, 0.023);
          let tint = seed
            ? r.choose([0x92703b, 0xb9935d, 0x7b613a, 0xa28f62, 0xa1874a, 0x81653d])
            : r.choose([0x443126, 0x271e18, 0x584635, 0x634831, 0x8a6e54]);
          chip(r, p.clone(), size, r.get(0.0015, 0.0044), new M(tint, -0.693), 4, r.get(0.26, 0.81));
        }
      }
    }
    if (patch.shortcut()) {
      for (let i = 0; i < 3480; i++) {
        let d = r.get(patch.lo + 0.013, patch.hi - 0.023);
        let x = shortcutX(-d) + r.get(-0.277, 0.277);
        let p = groundAt(x, d);
        let radius = shortcutDistance(x, -d);
        if (radius > r.get(0.107, 0.248)) {
          continue;
        }
        let color = r.choose([0x8d7960, 0xa28e79, 0x69533e, 0x755e49, 0x958266, 0x594535]);
        chip(r, p.clone(), r.get(0.0034, 0.021), r.get(0.0014, 0.0065), new M(color, -0.693), 4, r.get(0.38, 0.93));
      }
      for (let i = 0; i < 2170; i++) {
        let x = r.get(patch.start, patch.end),
          d = r.get(patch.lo + 0.022, patch.hi - 0.024);
        if (r.get() > vergeCover(patch, roots, x, d)) {
          continue;
        }
        let p = groundAt(x, d);
        if (r.get() < 0.022) {
          pavingRosette(r, p.clone());
        }
        let color = r.choose([0x517328, 0x597628, 0x51702b, 0x617d35]);
        for (let k = 0; k < 4; k++) {
          tuft(r, p.clone(), r.get(0.021, 0.083), shade(color, r.get(0.72, 1.17)), k == 0);
        }
      }
    }
  }
  if (patch.campusVerge() && patch.end > 256) {
    for (let i = 0; i < length * 64; i++) {
      let x = r.get(patch.start + 0.048, patch.end - 0.048);
      let d = r.get(patch.lo + 0.049, patch.hi - 0.049);
      let pile = thinPatch(x, d) * (0.64 + 0.36 * Math.sin(7.9 * x + 3.38 * d));
      if (r.get() > 0.04 + pile) {
        continue;
      }
      let hue = r.choose([0x51391e, 0x886337, 0x70572d, 0x5a411c, 0x9c7138, 0xae8542]);
      litter(r, x, d, groundAt, hue, r.get(0.026, 0.066));
    }
  }
  let samples = Math.trunc(length * width * 5.3 + length * 14);
  for (let j = 0; j < samples; j++) {
    let x = r.get(patch.start, patch.end),
      d = r.get(patch.lo, patch.hi);
    if (j % 3 == 0 && width > 0.22) {
      d = j % 2 ? patch.lo + r.get(0.012, 0.204) : patch.hi - r.get(0.012, 0.204);
    }
    if (!patch.side && patch.level < 0 && patch.lo < 0 && j % 5 == 0) {
      d = desire(x) + (j % 2 ? 1 : -1) * r.get(0.09, 0.41);
    }
    x = clamp(x, patch.start + 0.006, patch.end - 0.006);
    d = clamp(d, patch.lo + 0.006, patch.hi - 0.006);
    let cover = vergeCover(patch, roots, x, d);
    if (!patch.side && patch.level < 0 && x < pathStart + 1.35 && mouthMargin(x, d) < 0.05) {
      continue;
    }
    if (meterPad(x, d)) {
      continue;
    }
    let p = groundAt(x, d);
    if (r.get() < cover + 0.024) {
      let tint = r.choose([0x445e2a, 0x597936, 0x687831, 0x607e3d, 0x809243, 0x52682d, 0x968445]);
      let college = patch.campusVerge() || patch.collegeLawn();
      if (college) {
        tint = shade(tint, 0.552);
      } else {
        tint = shade(tint, 0.851);
      }
      let n = Math.trunc(r.get(2, 6));
      for (let k = 0; k < n; k++) {
        tuft(r, p.clone(), r.get(0.028, college ? 0.086 : 0.117), shade(tint, r.get(0.74, 1.25)), false);
      }
    } else {
      if (cover < 0.45) {
        chip(
          r,
          p.clone(),
          r.get(0.005, 0.023),
          r.get(0.0018, 0.008),
          new M(r.choose([0x8d7457, 0x665949, 0x544639, 0x675133, 0x3b3126]), -0.693),
          4,
          r.get(0.43, 0.97),
        );
      }
    }
  }
  for (let tree of roots) {
    if (tree.x < patch.start || tree.x > patch.end || tree.d < patch.lo || tree.d > patch.hi) {
      continue;
    }
    for (let j = 0; j < 127; j++) {
      let a = r.get(-PI, PI),
        rad = r.get(0.21, tree.radius + 0.16);
      let x = tree.x + rad * Math.cos(a),
        d = tree.d + rad * Math.sin(a);
      if (x < patch.start || x > patch.end || d < patch.lo || d > patch.hi) {
        continue;
      }
      let tint = r.choose([0x79603e, 0x5d4d3c, 0x957a4d, 0x533b24, 0x56402e, 0x44382c]);
      chip(r, groundAt(x, d), r.get(0.009, 0.044), r.get(0.0036, 0.014), new M(tint, -0.693), 5, r.get(0.37, 0.84));
    }
    for (let j = 0; j < 6; j++) {
      let a = r.get(-PI, PI),
        length = r.get(0.5, 1.21) * tree.radius;
      let prev = new V();
      for (let k = 0; k < 6; k++) {
        let u = k * 0.2,
          t = a + 0.15 * Math.sin(k * 1.41 + j);
        let x = tree.x + length * u * Math.cos(t),
          d = tree.d + length * u * Math.sin(t);
        if (x < patch.start || x > patch.end || d < patch.lo || d > patch.hi) {
          break;
        }
        let p = along(x, d, patch.height(x, d) - 0.005);
        if (k) {
          rod(prev.clone(), p.clone(), 0.029 * (1.36 - u), new M(0x52422e), 5, 0.029 * (1.16 - u));
        }
        prev = p;
      }
    }
  }
}

// Campus planting strips use offsets from the surveyed street axis.
// Call between the street build and grass instancing. Keep walkways clear
// by passing the continuous lawns either side of the entrance separately.
export function campusLawn(x0, x1, lo, hi, level = 0.132) {
  if (x1 <= x0 || hi <= lo) {
    return;
  }
  let seed = ((Math.imul(floatBits(x0), 0x9e3779b9) >>> 0) + floatBits(lo)) >>> 0;
  pavingPlant(new Field(x0, x1, lo, hi, 0, east, level), seed);
}

// North-south profiles for the swale, earth bank and college lawns. The worn trough between road and sidewalk
// continues in the blade roots, even when the entire lawn is instanced.
export function grass(dest) {
  let first = dest.high.length >>> 0;
  let varieties = 4;
  let r = new pavingRandom(854831);
  let hold = new VertexBuffer();
  [scene.v, hold] = [hold, scene.v];
  for (let profile = 0; profile < 10; profile++) {
    for (let style = 0; style < varieties; style++) {
      for (let fine of [1, 0]) {
        let dry = profile >= 8,
          verge = profile == 5 || profile == 8;
        let college = profile >= 5;
        let low = profile == 0 || profile == 6 || profile == 9;
        let pitched = low || profile == 1 || verge;
        let clusters = fine ? (dry ? 163 : college ? 327 : 371) : 11;
        for (let i = 0; i < clusters; i++) {
          let x = r.get(-0.49, 0.49),
            y = r.get(-0.49, 0.49);
          if (verge && y > (dry ? 0.001 : 0.092) + 0.039 * Math.sin(23.3 * x + style)) {
            continue;
          }
          let u = low ? 0.5 * (y + 0.5) : 0.5 * (y + 1.5);
          let z = pitched ? 0.119 + 0.008 * u - 4 * u * (1 - u) * 0.039 : 0.135;
          if (profile == 3 || profile == 4) {
            z = grassBank(z, 7.1 + 1.95 * (profile - 3 + y + 0.5));
          }
          let density = r.get(0.68, 1.42) * (0.84 + 0.24 * Math.sin(x * 16 + style) * Math.cos(19 * y));
          let base = r.choose([0x667c3d, 0x4d6f2e, 0x486625, 0x72893a, 0x97a453, 0x566e2d, 0x536929, 0x87904c]);
          if (college) {
            base = dry
              ? r.choose([0x333d13, 0x2c3c18, 0x383616, 0x4e4a1e, 0x254115, 0x493d21, 0x586323])
              : shade(base, r.get(0.409, 0.684));
            density *= dry ? 0.637 : 0.815;
          } else {
            base = shade(base, 0.857);
          }
          let n = fine ? Math.trunc(r.get(3, 7)) : 2;
          for (let j = 0; j < n; j++) {
            let a = r.get(-0.008, 0.008),
              b = r.get(-0.009, 0.009);
            let p = new V(x + a, y + b, z - 0.019);
            tuft(
              r,
              p.clone(),
              0.02 + density * r.get(0.026, 0.087),
              shade(base, r.get(0.73, 1.14)),
              fine && r.get() < 0.23,
              pitched ? 0.016 : 0.036,
            );
          }
        }
        let target = fine ? dest.high : dest.low;
        append(target, new VertexBuffer());
        [target[target.length - 1], scene.v] = [scene.v, target[target.length - 1]];
      }
    }
  }
  [hold, scene.v] = [scene.v, hold];
  for (let patch of fields) {
    let roots = crowns(patch);
    let bands = patch.side ? 2 : Math.max(1, Math.trunc(Math.round((patch.hi - patch.lo) / 1.92)));
    let width = (patch.hi - patch.lo) / bands;
    let n = Math.max(1, Math.trunc(Math.round((patch.end - patch.start) / width)));
    let spacing = (patch.end - patch.start) / n;
    let radius = Math.min(spacing, width);
    radius *= patch.bank() ? 0.993 : 0.98;
    for (let j = 0; j < bands; j++) {
      for (let i = 0; i < n; i++) {
        let x = patch.start + (i + 0.5) * spacing,
          d = patch.lo + (j + 0.5) * width;
        let clear = !(Math.abs(x - 242.37) < 0.6 + radius * 0.5 && Math.abs(d + 6.91) < 0.67 + radius * 0.5);
        for (let t of roots) {
          if (
            Math.hypot(Math.max(0, Math.abs(t.x - x) - radius * 0.46), Math.max(0, Math.abs(t.d - d) - radius * 0.46)) <
            t.radius * 0.76
          ) {
            clear = false;
          }
        }
        if (!patch.side && patch.level < 0 && Math.abs(d - desire(x)) < radius * 0.5 + 0.12) {
          clear = false;
        }
        if (
          !patch.side &&
          patch.level < 0 &&
          x - radius * 0.5 < pathStart + 1.35 &&
          mouthMargin(x - radius * 0.5, d) - radius * 0.5 < 0.03
        ) {
          continue;
        }
        if (patch.shortcut() && shortcutDistance(x, -d) < 0.7 * radius + 0.171) {
          clear = false;
        }
        if (!clear) {
          continue;
        }
        let profile = patch.side > 0 ? j : patch.side < 0 ? 1 - j : patch.bank() ? 3 + j : 2;
        if (patch.campusVerge()) {
          profile = (profile == 1 ? 5 : 6) + (x >= 268.18 && x <= 287.31 ? 3 : 0);
        }
        if (patch.collegeLawn()) {
          profile = 7;
        }
        let model = (((first + ((profile * varieties) >>> 0)) >>> 0) + (r.bits() % (varieties >>> 0))) >>> 0;
        let yaw = Math.atan2(_axis(x + 0.5) - _axis(x - 0.5), 1) + (patch.side < 0 ? PI : 0);
        let lift = patch.level >= 0 ? patch.level - 0.135 : 0;
        dest.placements.push(new Tree(model, along(x, d, lift), yaw, radius, 1, 24));
      }
    }
  }
  aggregate(dest);
  boardingStrips(dest);
}
