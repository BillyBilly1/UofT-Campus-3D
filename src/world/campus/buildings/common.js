import { axis as _axis } from '../../../simulation/campus/plan.js';
import { treePit, bond } from '../streets/junctions.js';
import { M, scene, block, group } from '../../../engine/geometry/context.js';
import {
  apron,
  along,
  pavingCap,
  shade as _shade,
  chip,
  pavingRandom,
  blendColor,
  rib,
  walk as _walk,
  deckHeight,
  wedge,
} from '../streets/paving.js';
import { quad, PI, rod, box, tile, B } from '../core/geometry.js';
import { Z, Y, X } from '../../../simulation/campus/coordinates.js';
import {
  common,
  wcGrade,
  pulse,
  courtGrade,
  plaza as _plaza,
  green,
  blend,
  pathAxis,
  pathHalf,
  pathStart,
  east,
  commonStart,
  roadEdge,
  stands,
  mouthMargin,
  commonEnd,
} from '../../../simulation/campus/grade.js';
import { V, duplicate, copyRows } from '../../../engine/geometry/math.js';
import { pavingPlant, Field, tuft } from '../landscape/turf.js';

// Granite unit pavers. A recessed bed stays visible between the rolled,
// individually pitched edges. Place both rows of soldiers and field courses
// on the same datum so the accessible approaches continue into the square.
export function pavers(r, x0, x1, d0, d1, size, stone, plazaFloor = false) {
  let nx = Math.max(1, Math.trunc(Math.round((x1 - x0) / size))),
    ny = Math.max(1, Math.trunc(Math.round((d1 - d0) / size)));
  let dx = (x1 - x0) / nx,
    dy = (d1 - d0) / ny;
  let ix = 0,
    iy = 0;
  if (plazaFloor) {
    let tree = 443;
    let d = -2 - _axis(tree);
    ix = Math.trunc(Math.round((tree - x0) / dx)) - 4;
    iy = Math.trunc(Math.round((d - d0) / dy)) - 4;
    let a = x0 + ix * dx,
      b = a + 8 * dx,
      c = d0 + iy * dy,
      e = c + 8 * dy;
    treePit(r, tree, d, a, b, c, e, true);
    let rim = (l, h, lo, hi) => {
      let stone = new M(0x71665d, -0.694);
      apron(l, h, lo, hi, 0.147, stone);
      for (let x of [l, h]) {
        let p = along(x, lo, 0.147),
          q = along(x, hi, 0.147);
        quad(p.sub(Z.scale(0.029)), q.sub(Z.scale(0.029)), q.clone(), p.clone(), stone);
      }
      for (let t of [lo, hi]) {
        let p = along(l, t, 0.147),
          q = along(h, t, 0.147);
        quad(p.sub(Z.scale(0.029)), q.sub(Z.scale(0.029)), q.clone(), p.clone(), stone);
      }
    };
    rim(a, b, c, c + 0.093);
    rim(a, b, e - 0.093, e);
    rim(a, a + 0.093, c + 0.093, e - 0.093);
    rim(b - 0.093, b, c + 0.093, e - 0.093);
  }
  let height = (x, d) => {
    return plazaFloor ? common(x, d, false) : 0.145;
  };
  for (let i = 0; i < nx; i++) {
    let a = x0 + i * dx,
      b = x0 + (i + 1) * dx;
    for (let j = 0; j < ny; j++) {
      if (plazaFloor && i >= ix && i < ix + 8 && j >= iy && j < iy + 8) {
        continue;
      }
      let c = d0 + j * dy,
        h = d0 + (j + 1) * dy;
      let gap = r.get(0.0028, 0.0052),
        w = r.get(0.0018, 0.004);
      let bias = r.get(-0.0018, 0.0019),
        tilt = r.get(-0.001, 0.001);
      let point = (x, d, z) => {
        return along(x, d, height(x, d) + z);
      };
      let edge = (k, inset, lift) => {
        let right = k == 1 || k == 2,
          far = k >= 2;
        return point(
          right ? b - inset : a + inset,
          far ? h - inset : c + inset,
          lift + tilt * (k == 1 ? 1 : k == 3 ? -1 : 0),
        );
      };
      pavingCap(point(a, c, -0.007), point(b, c, -0.007), point(b, h, -0.007), point(a, h, -0.007), new M(0x4b433c));
      let col = stone;
      if (plazaFloor) {
        if (a > 447 && Math.abs(c - 2.1) < 0.81) {
          col = 0x7c7975;
        } else {
          if (j == 0 || j == ny - 1 || i == nx - 1) {
            col = 0x746e64;
          } else {
            if (a > 445) {
              col = 0x9e8a79;
            }
          }
        }
      }
      let gray = r.get(0.87, 1.09);
      let top = new M(_shade(col, gray), -0.694),
        rim = new M(_shade(col, gray * 0.82), -0.694);
      let up = Array.from({ length: 4 }, () => new V()),
        lower = Array.from({ length: 4 }, () => new V());
      for (let k = 0; k < 4; k++) {
        up[k] = edge(k, gap + w, bias);
        lower[k] = edge(k, gap, -0.008);
      }
      pavingCap(up[0].clone(), up[1].clone(), up[2].clone(), up[3].clone(), duplicate(top));
      for (let k = 0; k < 4; k++) {
        let next = (k + 1) % 4;
        quad(lower[k].clone(), lower[next].clone(), up[next].clone(), up[k].clone(), duplicate(rim));
      }
      if (r.get() < 0.094) {
        let p = point(r.get(a + 0.035, b - 0.035), r.get(c + 0.035, h - 0.035), bias);
        chip(r, p.clone(), r.get(0.007, 0.023), 0.0021, new M(r.choose([0x51473c, 0x76665c, 0x807164])), 6, 0.77);
      }
    }
  }
}

// Each erratic is bounded by a few fracture planes. Displace the faces in
// the direction of bedding, then sample the same field for shading normals.
// Broad flat breaks and chipped ridges survive silhouette and shadow tests.
export function erratic(x, d, scale, variant) {
  let r = new pavingRandom((739953 + (Math.fround(Math.fround(x) * 100) >>> 0)) >>> 0);
  let base = wcGrade(x, _axis(x) + d);
  let width = scale * r.get(0.464, 0.65),
    depth = scale * r.get(0.355, 0.482),
    height = scale * r.get(0.492, 0.738);
  let origin = along(x, d, base + 0.203 * height);
  let phase = r.get(0, 2 * PI),
    tilt = r.get(-0.42, 0.41);
  let col = r.choose([0x9d8983, 0x837e7c, 0x8c807b, 0xa29384, 0x827471, 0x887a78]);
  class Cut {
    constructor(n = new V(), reach = 0) {
      this.n = n;
      this.reach = reach;
    }
  }
  let cuts = Array.from({ length: 8 }, () => new Cut());
  for (let k = 0; k < 8; k++) {
    let a = phase + k * PI * 0.25,
      h = r.get(-0.22, 0.74);
    cuts[k] = new Cut(new V(Math.cos(a), Math.sin(a), h).unit(), r.get(0.667, 1.14));
  }
  cuts[7] = new Cut(new V(tilt, 0.13 * Math.sin(phase), 1).unit(), r.get(0.64, 0.976));
  let strata = r.get(-0.38, 0.37);
  let band = (p) => {
    return p.z + strata * p.x + 0.151 * Math.sin(3.19 * p.x + phase) + 0.103 * Math.cos(4.63 * p.y + phase);
  };
  let shape = (ray) => {
    let radius = Math.pow(
      Math.pow(Math.abs(ray.x), 3.17) + Math.pow(Math.abs(ray.y), 3.17) + Math.pow(Math.abs(ray.z), 3.17),
      -1 / 3.17,
    );
    for (let { n, reach } of cuts) {
      let dot = ray.x * n.x + ray.y * n.y + ray.z * n.z;
      if (dot > 0.41) {
        radius = Math.min(radius, reach / dot);
      }
    }
    let at = ray.scale(radius);
    let grain = band(at.clone());
    let broad = 0.041 * Math.sin(7.4 * at.x + 4.2 * at.z + phase) * Math.cos(5.96 * at.y - phase);
    let ridges =
      0.014 * Math.sin(grain * 27 + at.y * 4.1) + 0.009 * Math.cos(31 * at.x + 21 * at.y - 11 * at.z + phase);
    let fault = 0.023 * pulse((grain - 0.29) / 0.048) + 0.012 * pulse((grain + 0.13) / 0.029);
    return ray.scale(radius + broad + ridges - fault);
  };
  let place = (a) => {
    return origin.add(new V(width * a.x, depth * a.y, height * a.z * 0.827));
  };
  class Sample {
    constructor(p = new V(), n = new V(), grain = 0) {
      this.p = p;
      this.n = n;
      this.grain = grain;
    }
  }
  let sample = (q) => {
    let u = q.cross((Math.abs(q.z) > 0.9 ? Y : Z).clone()).unit(),
      w = q.cross(u).unit();
    let a = shape(q.clone());
    let slope = (e) => {
      return place(shape(q.add(e.scale(0.038)).unit())).sub(place(shape(q.sub(e.scale(0.038)).unit())));
    };
    let normal = slope(u.clone()).cross(slope(w.clone())).unit();
    return new Sample(place(a.clone()), normal.clone(), band(a.clone()));
  };
  let draw = (a, b, c) => {
    let f = (a.grain + b.grain + c.grain) / 3;
    let tone = 0.957 + 0.057 * Math.cos(f * 24 + phase) + 0.035 * Math.cos(f * 51 + phase);
    let vein = pulse((f - 0.162) / 0.036) + 0.63 * pulse((f - 0.231) / 0.021);
    let color = _shade(blendColor(col, 0xe2d5be, vein * 0.291), tone * r.get(0.974, 1.027));
    let start = scene.v.length;
    quad(a.p.clone(), b.p.clone(), c.p.clone(), c.p.clone(), new M(color, -0.694));
    if (scene.v.length == start) {
      return;
    }
    let n = scene.v[start].n.clone();
    let normals = [a.n.clone(), b.n.clone(), c.n.clone()];
    for (let k = 0; k < 3; k++) {
      scene.v[start + k].n = n.scale(0.36).add(normals[k].scale(0.64)).unit();
    }
  };
  let n = 39,
    layers = 18;
  let prev = Array.from({ length: 39 }, () => new Sample()),
    row = Array.from({ length: 39 }, () => new Sample());
  for (let j = 0; j <= layers; j++) {
    for (let i = 0; i < n; i++) {
      let u = ((i + r.get(-0.179, 0.179)) * 2 * PI) / n;
      let a = -0.517 + (j + (j && j < layers ? r.get(-0.17, 0.17) : 0)) * (2.019 / layers);
      row[i] = sample(new V(Math.cos(u) * Math.cos(a), Math.sin(u) * Math.cos(a), Math.sin(a)));
    }
    if (j) {
      for (let i = 0; i < n; i++) {
        let k = (i + 1) % n;
        if ((i + j + variant) % 2) {
          draw(prev[i], prev[k], row[k]);
          draw(prev[i], row[k], row[i]);
        } else {
          draw(prev[i], prev[k], row[i]);
          draw(prev[k], row[k], row[i]);
        }
      }
    }
    copyRows(row, n, prev);
  }
  let crown = sample(Z.clone());
  for (let i = 0; i < n; i++) {
    draw(row[i], row[(i + 1) % n], crown);
  }
  block(x - 0.86 * width, origin.y - 0.86 * depth, x + 0.86 * width, origin.y + 0.86 * depth);
}

export function pavingBench(x, d) {
  let o = along(x, d, 0.145);
  let frame = new M(0x262e2b, 0.122),
    slat = new M(0x26312d, 0.102);
  let p = (u, t, z) => {
    return o.add(new V(u, t, z));
  };
  let shape = [
    [-0.318, 0.373],
    [-0.314, 0.41],
    [-0.291, 0.441],
    [-0.24, 0.452],
    [0.11, 0.442],
    [0.162, 0.457],
    [0.187, 0.486],
    [0.238, 0.725],
    [0.263, 0.872],
    [0.279, 0.897],
  ];
  for (let u of [-0.729, 0, 0.729]) {
    for (let t of [-0.194, 0.142]) {
      let a = p(u, t, 0),
        b = p(u, t * 0.89, 0.403);
      rod(a.clone(), b.clone(), 0.022, duplicate(frame), 8);
      box(a.sub(new V(0.049, 0.044, 0.007)), a.add(new V(0.049, 0.044, 0.012)), duplicate(frame));
    }
    for (let j = 1; j < shape.length; j++) {
      let [a, b] = shape[j - 1];
      let [c, h] = shape[j];
      rod(p(u, a, b - 0.022), p(u, c, h - 0.022), 0.021, duplicate(frame), 7);
    }
    if (u != 0) {
      let last = p(u, -0.255, 0.451);
      for (let i = 1; i <= 13; i++) {
        let a = (PI * i) / 13;
        let next = p(u, -0.039 - 0.213 * Math.cos(a), 0.45 + 0.206 * Math.sin(a) + (0.058 * i) / 13);
        rod(last.clone(), next.clone(), 0.018, duplicate(frame), 8);
        last = next;
      }
    }
  }
  for (let i = 0; i < 33; i++) {
    let u = (i - 16) * 0.0535;
    for (let j = 1; j < shape.length; j++) {
      let [a, b] = shape[j - 1];
      let [c, h] = shape[j];
      let l = p(u, a, b),
        r = p(u, c, h),
        w = X.scale(0.016);
      let v = X.cross(r.sub(l)).unit().scale(0.008);
      quad(l.sub(w), r.sub(w), r.add(w), l.add(w), duplicate(slat));
      for (let sign of [1, -1]) {
        quad(
          l.add(w.scale(sign)),
          r.add(w.scale(sign)),
          r.add(w.scale(sign)).sub(v),
          l.add(w.scale(sign)).sub(v),
          duplicate(frame),
        );
      }
    }
  }
  for (let j of [0, 2, 4, 6, 9]) {
    let [u, t] = shape[j];
    rod(p(-0.898, u, t - 0.019), p(0.898, u, t - 0.019), 0.019, duplicate(frame), 8);
  }
  block(x - 0.91, o.y - 0.323, x + 0.91, o.y + 0.273);
}

export function pavingRailing(start, end, d, base = 0.145) {
  let iron = new M(0x202723, 0.124);
  let steps = Math.trunc(Math.round((end - start) / 1.91));
  let at = (i, h) => {
    return along(start + ((end - start) * i) / steps, d, base + h);
  };
  for (let j = 0; j <= steps; j++) {
    let p = at(j, 0);
    rod(p.sub(Z.scale(0.024)), at(j, 1.005), 0.0215, duplicate(iron), 8);
    box(p.sub(new V(0.065, 0.049, 0.007)), p.add(new V(0.065, 0.049, 0.012)), duplicate(iron));
    for (let s of [-1, 1]) {
      rod(p.add(X.scale(s * 0.046)), p.add(X.scale(s * 0.046)).add(Z.scale(0.022)), 0.007, new M(0x595a54, 0.21), 6);
    }
    if (j) {
      for (let z of [0.392, 0.674, 0.998]) {
        rod(at(j - 1, z), at(j, z), z > 0.9 ? 0.024 : 0.015, duplicate(iron), 8);
      }
    }
    if (j) {
      block(at(j - 1, 0).x, p.y - 0.043, p.x, p.y + 0.043);
    }
  }
}

export function stairs(r) {
  let limestone = tile('sidewalk', 2.1, 0xbeb6af);
  for (let j = 0; j < 6; j++) {
    let x = 368 + j * 0.35,
      z = 0.145 - j * (0.785 / 6);
    apron(x, x + 0.35, 3.52, 7.1, z, duplicate(limestone));
    let a = along(x + 0.35, 3.52, z),
      b = along(x + 0.35, 7.1, z);
    quad(a.clone(), b.clone(), b.sub(Z.scale(0.785 / 6)), a.sub(Z.scale(0.785 / 6)), tile('curb', 2));
    rib(a.add(Z.scale(0.0015)), b.add(Z.scale(0.0015)), 0.007, new M(0xb8b19d));
  }
  let n = 26;
  for (let i = 0; i < n; i++) {
    let x = 370.1 + (5.7 * i) / n;
    for (let j = 0; j < 14; j++) {
      let d = 3.52 + j * (3.58 / 14);
      apron(
        x,
        x + 5.7 / n - 0.005,
        d,
        d + 3.58 / 14 - 0.006,
        -0.64,
        new M(r.choose([0x80776a, 0x81796c, 0x857b6f]), -0.694),
      );
    }
  }
  apron(370.1, 375.8, 3.52, 7.1, -0.646, new M(0x544c40));
  pavingCap(
    along(375.8, 3.52, -0.64),
    along(379, 3.52, 0.145),
    along(379, 7.1, 0.145),
    along(375.8, 7.1, -0.64),
    duplicate(limestone),
  );
  for (let d of [3.52, 7.1]) {
    let a = along(368, d, 0.147),
      b = along(379, d, 0.147);
    quad(a.clone(), b.clone(), b.sub(Z.scale(0.812)), a.sub(Z.scale(0.812)), duplicate(limestone));
  }
  pavingRailing(364, 401.8, 3.52);
  pavingRailing(368, 379, 7.1);
  for (let d of [3.76, 6.82]) {
    let a = along(368, d, 1.04),
      b = along(370.1, d, 0.255);
    rod(a.clone(), b.clone(), 0.021, new M(0x172322));
    rod(a.clone(), a.sub(Z.scale(0.9)), 0.024, new M(0x172322));
    rod(b.clone(), b.sub(Z.scale(0.9)), 0.024, new M(0x172322));
  }
}

// A narrow drainage strip follows the bottom of the lawn to Sidney Smith.
// It meets the building's straight court at y=11.06, while the grass and
// railing follow the former street axis. The return walls retain the two
// sandstone terraces and the upper granite walk at either end.
export function lowerCourt() {
  group('Sidney Smith / sloped lawn and court returns');
  let left = 364.068,
    right = 424.824;
  let pieces = 37;
  let concrete = tile('sidewalk', 1.92, 0xafa59b);
  for (let i = 0; i < pieces; i++) {
    let l = left + ((right - left) * i) / pieces,
      h = left + ((right - left) * (i + 1)) / pieces;
    let strip = (a, b, z, m) => {
      let p = along(a, 11, z),
        q = along(b, 11, z);
      pavingCap(p.clone(), q.clone(), new V(b, 11.06, z), new V(a, 11.06, z), m);
    };
    strip(l, h, courtGrade - 0.008, new M(0x5e554d));
    strip(l + 0.003, h - 0.003, courtGrade + 0.0022, duplicate(concrete));
  }
  let wall = (a, b) => {
    let y = _axis((a + b) * 0.5) + 7.094;
    B(a, y, -0.731, b, 11.061, 0.113, tile('grit', 1.45, 0xa59b8c));
    for (let i = 0; i < 4; i++) {
      let lo = y + ((11.061 - y) * i) / 4,
        hi = y + ((11.061 - y) * (i + 1)) / 4;
      B(a - 0.009, lo + 0.003, 0.111, b + 0.009, hi - 0.003, 0.164, tile('curb', 1.47, 0xbcb1a0));
    }
    block(a, y, b, 11.06);
  };
  wall(363.932, left);
  wall(right, _plaza);
  pavingRailing(left + 0.071, right - 0.069, 11.067, courtGrade + 0.0022);
}

// Two rows of concrete panels under each set of ring-and-post racks.
// Grass stops at the cut edge. The same recessed, exposed-aggregate
// cores used on the walk fit inside the wider bicycle parking bays.
export function rackApron(a, b) {
  let r = new pavingRandom((28114 + ((a * 791.14) >>> 0)) >>> 0);
  let first = scene.v.length;
  for (let j = 0; j < 2; j++) {
    let lo = -4.75 + 2.765 * j,
      hi = lo + 2.765;
    _walk(r, a, b, lo, hi, 2.165);
  }
  let last = scene.v.length;
  for (let x of [a, b]) {
    let s = x == a ? -1 : 1;
    let p = along(x, -4.75, 0.136),
      q = along(x, 0.78, 0.136);
    quad(p.clone(), q.clone(), q.sub(Z.scale(0.129)), p.sub(Z.scale(0.129)), tile('grit', 2.1, 0x8a8175));
    for (let j = 0; j < 279; j++) {
      let d = r.get(-4.739, 0.759),
        width = r.get(0.0026, 0.026);
      let breakage = j % 2;
      let u = breakage ? r.get(0.001, 0.013) : r.get(0.017, 0.044);
      let pos = along(x - s * u, d, 0.135);
      pos.z = deckHeight(first, last, pos.clone());
      let shade = r.choose([0x826745, 0x605342, 0xa79575, 0x453628, 0x877254]);
      chip(r, pos.clone(), width, r.get(0.0013, 0.0059), new M(shade), 5, 0.56);
    }
  }
}

// New planting at the head of the Common. Split bark fragments and
// a raised, uneven mulch ring stop at the edge of the sod.
export function commonSapling() {
  let r = new pavingRandom(17124795);
  let x = 330.63,
    d = 5.27;
  let n = 30;
  let radial = Array(30).fill(0);
  for (let i = 0; i < n; i++) {
    radial[i] = r.get(0.453, 0.57);
  }
  let point = (u, t) => {
    let z = green(x + u, d + t) + 0.022 - 0.017 * blend(0.37, 0.58, Math.hypot(u, t));
    return along(x + u, d + t, z);
  };
  let centre = point(0, 0);
  for (let j = 0; j < n; j++) {
    let p = (i) => {
      let a = (2 * PI * i) / n;
      return point(radial[i % n] * Math.cos(a), radial[i % n] * Math.sin(a));
    };
    let a = p(j),
      b = p(j + 1);
    wedge(centre.clone(), a.clone(), b.clone(), new M(r.choose([0x82664b, 0x917251, 0x856344]), -0.714));
    quad(a.sub(Z.scale(0.044)), b.sub(Z.scale(0.044)), b.clone(), a.clone(), new M(0x685039, -0.714));
  }
  for (let i = 0; i < 584; i++) {
    let a = r.get(-PI, PI),
      rad = Math.sqrt(r.get()) * 0.509;
    let p = point(rad * Math.cos(a), rad * Math.sin(a)).sub(Z.scale(0.0049));
    let c = r.choose([0x654a36, 0xad8a62, 0x845a34, 0xb09972, 0xa58662]);
    chip(r, p.clone(), r.get(0.009, 0.047), r.get(0.004, 0.021), new M(c, -0.714), 4, r.get(0.24, 0.72));
  }
  for (let s of [-1, 1]) {
    let p = point(0.304 * s, 0.164 * s);
    let z = 0.98 + r.get(0.09, 0.36);
    let q = p.add(Z.scale(z)).sub(X.scale(0.019 * s));
    rod(p.sub(Z.scale(0.075)), q.clone(), 0.019, new M(0x483a2b), 5, 0.0175);
    let link = q.sub(Z.scale(0.135));
    let tree = centre.add(Z.scale(link.z - centre.z - 0.028));
    for (let k of [-1, 1]) {
      let a = link.add(Y.scale(0.016 * k)),
        b = tree.add(Y.scale(0.034 * k));
      quad(a.clone(), b.clone(), b.add(Z.scale(0.018)), a.add(Z.scale(0.018)), new M(0x332f29));
    }
    block(p.x - 0.023, p.y - 0.023, p.x + 0.023, p.y + 0.023);
  }
}

// At Huron the path opens through a pair of rounded grass returns. The
// south return is tighter, leaving space for the first granite erratic.
export function mouth(r, side) {
  let steps = 23;
  let radius = side > 0 ? 1.35 : 0.79;
  let u = pathAxis + side * pathHalf;
  let point = (a, t, z) => {
    let x = pathStart + radius * (1 - Math.cos(a));
    let d = u + side * radius * (1 - Math.sin(a)) * t;
    return along(x, d, z);
  };
  for (let i = 0; i < steps; i++) {
    let a = (PI * 0.5 * i) / steps,
      b = (PI * 0.5 * (i + 1)) / steps;
    let p = point(a, 0, 0.145),
      q = point(b, 0, 0.145);
    let m = point(a, 1, 0.145),
      n = point(b, 1, 0.145);
    let concrete = tile('sidewalk', 2.1, 0xf2f0ea);
    if (i + 1 == steps) {
      wedge(p.clone(), q.clone(), m.clone(), duplicate(concrete));
    } else {
      pavingCap(p.clone(), q.clone(), n.clone(), m.clone(), duplicate(concrete));
    }
    quad(m.clone(), n.clone(), n.sub(Z.scale(0.064)), m.sub(Z.scale(0.064)), tile('curb', 2.1, 0xcab9a7));
  }
  for (let j = 0; j < 158; j++) {
    let p = point(r.get(0.13, 1.19), r.get(0.07, 0.93), 0.145);
    chip(
      r,
      p.clone(),
      r.get(0.002, 0.019),
      r.get(0.0006, 0.0027),
      new M(r.choose([0x786957, 0x6b5949, 0x9b8c7a, 0xbca99c])),
      4,
      0.63,
    );
  }
}

export function commonLand() {
  let r = new pavingRandom(247612);
  group('Willcocks Common / service road and Huron approach');
  let park = (start, end, a, b) => {
    pavingPlant(new Field(start, end, a, b, 0, east), r.bits());
  };
  let landing = (a, b) => {
    let nx = a < -8 ? 16 : 32,
      ny = Math.trunc(Math.ceil((b - a) / (a < -8 ? 0.24 : 0.098)));
    let at = (i, j) => {
      let x = commonStart + ((pathStart - commonStart) * i) / nx,
        d = a + ((b - a) * j) / ny;
      let z = common(x == pathStart ? x - 0.001 : x, d == a ? a + 0.0001 : d == b ? b - 0.0001 : d, false);
      return along(x, d, z);
    };
    for (let i = 0; i < nx; i++) {
      for (let j = 0; j < ny; j++) {
        pavingCap(at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1), tile('sidewalk', 2.1, 0xf0eeea));
        if (!i) {
          quad(at(0, j).sub(Z.scale(0.159)), at(0, j + 1).sub(Z.scale(0.159)), at(0, j + 1), at(0, j), tile('curb', 2));
        }
      }
    }
  };
  landing(-2.4, 11);
  landing(-11, -8.6);
  let line = (x, d) => {
    return along(x, d, common(x, d, false) + 0.0015);
  };
  for (let x of [commonStart + 1.42, commonStart + 2.64]) {
    for (let j = 0; j < 129; j++) {
      let d = -2.37 + j * 0.103;
      rib(line(x, d), line(x, d + 0.103), 0.005, new M(0x78695e));
    }
  }
  for (let d of [-1.98, -0.24, 1.64, 3.24, 5.11, 7.07, 8.83, 10.55]) {
    for (let j = 0; j < 39; j++) {
      let x = commonStart + j * 0.081;
      rib(line(x, d), line(x + 0.081, d), 0.0042, new M(0x726557));
    }
  }
  for (let d of [-1.5, 1.01, 2.69]) {
    let a = d;
    let p = line(commonStart, d);
    for (let j = 1; j <= 41; j++) {
      a += r.get(-0.038, 0.038) + 0.012 * Math.cos(j * 0.24 + d);
      let q = line(commonStart + 0.063 * j, a);
      rib(p.clone(), q.clone(), r.get(0.002, 0.0075), new M(0x574c41));
      p = q;
    }
  }
  apron(commonStart, 368, -8.6, -2.4, roadEdge, tile('road', 3.2));
  apron(pathStart, 368, -11, -8.6, 0.142, tile('sidewalk', 2));
  for (let d of [-2.4, -8.6]) {
    let a = along(commonStart, d, 0.145),
      b = along(368, d, 0.145);
    quad(a.clone(), b.clone(), b.sub(Z.scale(0.158)), a.sub(Z.scale(0.158)), tile('curb', 2));
  }
  for (let d of [-2.83, -8.23]) {
    let p = along(325.94, d, 0.002);
    rod(p.clone(), p.add(Z.scale(0.793)), 0.071, new M(0x373834), 12);
    rod(p.clone(), p.add(Z.scale(0.055)), 0.124, new M(0x202220), 12);
    for (let t of [0.41, 0.591]) {
      rod(p.add(Z.scale(t)), p.add(Z.scale(t + 0.096)), 0.0725, new M(0xd5973b), 12);
    }
    block(p.x - 0.08, p.y - 0.08, p.x + 0.08, p.y + 0.08);
  }
  group('Willcocks Common / footpath, granite margins and turf');
  _walk(r, pathStart, _plaza, pathAxis - pathHalf, pathAxis + pathHalf, 1.976);
  for (let dir of [-1, 1]) {
    mouth(r, dir);
    if (dir > 0) {
      let grit = new pavingRandom(18224);
      for (let k = 0; k < 134; k++) {
        let x = grit.get(326.215, 327.72),
          d = grit.get(2.31, 3.146);
        let p = along(x, d, 0.145);
        chip(
          grit,
          p.clone(),
          grit.get(0.003, 0.023),
          grit.get(0.002, 0.011),
          new M(grit.choose([0x665133, 0x352a20, 0x46392c, 0x4b3424, 0x675246])),
          5,
          0.58,
        );
      }
    }
    let u = pathAxis + dir * pathHalf,
      v = u + dir * 0.26;
    let lo = Math.min(u, v),
      hi = Math.max(u, v);
    for (let i = 0; i < 5; i++) {
      let a = pathStart + (i * (377 - pathStart)) / 5,
        b = pathStart + ((i + 1) * (377 - pathStart)) / 5;
      if (i == 3 && dir > 0) {
        pavers(r, a, b, lo, hi, 0.206, 0x8c8376);
        continue;
      }
      if (dir < 0 && i == 4) {
        pavers(r, stands[0][0], b, lo, hi, 0.206, 0x8c8376);
        b = stands[0][0];
      }
      apron(a, b, lo, hi, 0.131, new M(i < 2 ? 0x485c2b : 0x594933, -0.693));
      for (let k = 0; k < 173; k++) {
        let x = r.get(a, b),
          d = r.get(lo + 0.009, hi - 0.009);
        let p = along(x, d, 0.131);
        if (i == 0 && mouthMargin(x, d) < 0.044) {
          continue;
        }
        if (r.get() < (i < 2 ? 0.79 : dir < 0 ? 0.47 : 0)) {
          for (let j = 0; j < 3; j++) {
            tuft(r, p.clone(), r.get(0.027, 0.067), r.choose([0x556d33, 0x71773c, 0x54682d]), false);
          }
        } else {
          chip(
            r,
            p.clone(),
            r.get(0.004, 0.024),
            r.get(0.002, 0.009),
            new M(r.choose([0x5d4e41, 0x625039, 0x8b765a])),
            4,
          );
        }
      }
    }
    for (let i = 0; i < 2; i++) {
      bond(r, 377, _plaza, lo + 0.13 * i, lo + 0.13 * (i + 1), 0.255, 0.13, i ? 0x8c8376 : 0x7b756b);
    }
  }
  park(pathStart, 368, -2.4, 0.78);
  let from = 368;
  for (let pad of stands) {
    park(from, pad[0], -5.4, 0.78);
    park(pad[0], pad[1], -5.4, -4.75);
    rackApron(pad[0], pad[1]);
    from = pad[1];
  }
  park(from, 425, -5.4, 0.78);
  park(pathStart, 347.5, 3.42, 11);
  commonSapling();
  pavers(r, 347.5, 349.21, 3.42, 11, 0.239, 0x978d7f);
  park(349.21, 357.52, 3.42, 11);
  pavers(r, 357.52, 360.16, 3.42, 5.18, 0.233, 0x857b70);
  park(357.52, 360.16, 5.18, 11);
  park(360.16, 368, 3.42, 7.1);
  park(360.16, 363.932, 7.1, 11);
  park(364.068, 424.824, 7.1, 11);
  park(379, 425, 3.42, 7.1);
  lowerCourt();
  apron(368, 379, 3.42, 3.52, 0.145, new M(0x827971));
  apron(368, 425, -11, -5.4, 0.134, tile('grit', 3.4));
  group('Willcocks Common / stone line, public bench and railings');
  pavingBench(358.88, 4.31);
  stairs(r);
  let index = 0;
  for (let x of [
    327.05, 330.1, 334.6, 337.9, 344.8, 348.32, 353.67, 360.2, 365.78, 374.46, 381.24, 392.88, 400.81, 407.34, 417.22,
    423.1,
  ]) {
    erratic(x, r.get(0.04, 0.219), r.get(0.81, 1.26), index++);
  }
  erratic(325.83, 0.109, 0.947, index++);
  erratic(345.86, 4.36, 0.93, index++);
  erratic(176.62, -5.05, 0.84, index++);
  erratic(178.71, -4.91, 0.96, index++);
  erratic(181.26, -5.01, 0.87, index++);
  erratic(266.59, -6.93, 1.17, index++);
  group('Willcocks Common / granite plaza at St George');
  pavers(r, _plaza, commonEnd, -5.35, 8, 0.239, 0x8d847a, true);
  let edge = (x, d, z) => {
    return new V(x, _axis(x) + 8 + (10.979 - _axis(x) - 8) * d, z);
  };
  for (let i = 0; i < 17; i++) {
    for (let j = 0; j < 2; j++) {
      let a = _plaza + ((commonEnd - _plaza) * i) / 17,
        b = _plaza + ((commonEnd - _plaza) * (i + 1)) / 17;
      let lo = j * 0.5,
        hi = lo + 0.5;
      let slab = (a, b, c, d, z, m) => {
        pavingCap(edge(a, c, z), edge(b, c, z), edge(b, d, z), edge(a, d, z), m);
      };
      slab(a, b, lo, hi, 0.132, new M(0x635b52));
      slab(
        a + 0.004,
        b - 0.004,
        lo + 0.0014,
        hi - 0.0014,
        0.141 + r.get(-0.0011, 0.00082),
        tile('sidewalk', 2.3, r.choose([0xebe5df, 0xe3dcd3, 0xeadfd8])),
      );
    }
  }
  let p = edge(commonEnd, 0, 0.141),
    q = edge(commonEnd, 1, 0.141);
  quad(p.clone(), q.clone(), q.sub(Z.scale(0.159)), p.sub(Z.scale(0.159)), tile('curb', 2));
  apron(_plaza, commonEnd, -11, -5.35, 0.141, tile('sidewalk', 2.3));
  for (let j = 0; j < 49; j++) {
    let d = -5.35 + (13.35 * j) / 49,
      h = -5.35 + (13.35 * (j + 1)) / 49;
    let a = along(commonEnd, d, common(commonEnd, d, false)),
      b = along(commonEnd, h, common(commonEnd, h, false));
    quad(a.clone(), b.clone(), b.sub(Z.scale(0.151)), a.sub(Z.scale(0.151)), tile('curb', 2));
  }
}
