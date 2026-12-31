import { X, Y, Z } from '../../../simulation/campus/coordinates.js';
import { PI, rod, tile, quad, face as _face, B } from '../core/geometry.js';
import { M, group, block, scene } from '../../../engine/geometry/context.js';
import {
  shade,
  pavingCap,
  wedge,
  rib,
  pavingRandom,
  pavingLevel,
  chip,
  along,
  blendColor,
  walk as _walk,
  pavingSlab,
  deckHeight,
} from './paving.js';
import { duplicate, V, clamp, copyRows } from '../../../engine/geometry/math.js';
import { george, axis } from '../../../simulation/campus/plan.js';
import {
  georgeHalf,
  eastKerb,
  morrisonZ,
  morrisonLow,
  morrisonHigh,
  ironLine,
  roadEdge,
  blend,
  pulse,
  unit,
  porch,
  stepRun,
  rise,
  gateLow,
  gateHigh,
  porchTop,
  eastWalk,
} from '../../../simulation/campus/grade.js';
import { treePit, cityGrate } from './junctions.js';
import { campusLawn, pavingRosette, tuft } from '../landscape/turf.js';

// Shallow cast-steel utility lids on the east sidewalk. A crooked seam
// interrupts the outer ring where the pry slot breaks through the rim.
export function utilityLid(centre, radius, tint, yaw) {
  let count = 32;
  let across = X.scale(Math.cos(yaw)).add(Y.scale(Math.sin(yaw))),
    up = Z.cross(across);
  let p = (j, r, h) => {
    let a = (2 * PI * j) / count;
    return centre
      .add(
        across
          .scale(Math.cos(a))
          .add(up.scale(Math.sin(a)))
          .scale(r * radius),
      )
      .add(Z.scale(h));
  };
  let rim = new M(shade(tint, 0.67), 0.061),
    metal = new M(tint, 0.061),
    lip = new M(shade(tint, 1.12), 0.061);
  for (let j = 0; j < count; j++) {
    let bevel = (a, b, lo, hi, m) => {
      pavingCap(p(j, a, lo), p(j + 1, a, lo), p(j + 1, b, hi), p(j, b, hi), m);
    };
    bevel(1, 0.981, -0.0034, 0.0026, duplicate(lip));
    bevel(0.981, 0.917, 0.0026, 0.0026, metal);
    bevel(0.917, 0.908, 0.0026, 0.0006, duplicate(rim));
    bevel(0.908, 0.871, 0.0006, 0.0006, duplicate(rim));
    bevel(0.871, 0.853, 0.0006, 0.0029, duplicate(lip));
    wedge(centre.add(Z.scale(0.0029)), p(j, 0.853, 0.0029), p(j + 1, 0.853, 0.0029), metal);
    if (j % 8 == 0) {
      let q = p(j, 0.755, 0.0029);
      rod(q.sub(Z.scale(0.0008)), q.add(Z.scale(0.0014)), radius * 0.063, duplicate(rim), 7, radius * 0.053);
    }
  }
  for (let i = -4; i <= 4; i++) {
    for (let j = -4; j <= 4; j++) {
      if (i * i + j * j > 21) {
        continue;
      }
      let q = centre.add(Z.scale(0.0029)).add(
        across
          .scale(i)
          .add(up.scale(j))
          .scale(0.146 * radius),
      );
      let t = across.scale(0.084 * radius),
        n = up.scale(0.061 * radius);
      for (let s of [1, -1]) {
        let a = q.add(t.scale(s)),
          b = q.add(n.scale(s));
        wedge(q.add(Z.scale(0.0021)), a.clone(), b.clone(), duplicate(lip));
        wedge(q.add(Z.scale(0.0021)), b.clone(), q.sub(t.scale(s)), duplicate(lip));
      }
    }
  }
  let t = across.scale(0.061 * radius);
  for (let s of [-1, 1]) {
    let p = centre.add(Z.scale(0.00361)).add(up.scale(s * radius * 0.607));
    rib(p.sub(t), p.add(t), radius * 0.037, duplicate(rim));
  }
}

export function morrisonCrossing() {
  group('St George / concrete and graphite setts at Morrison');
  let r = new pavingRandom(4710963);
  let left = george - georgeHalf,
    right = eastKerb;
  let point = (x, y, dz = 0) => {
    return new V(x, y, morrisonZ(george, y, false) + dz);
  };
  let from = 85.521,
    to = 89.884;
  let pour = (a, b) => {
    let n = Math.abs(b - a) < 1 ? 3 : 12;
    for (let i = 0; i < n; i++) {
      let y = a + ((b - a) * i) / n,
        z = a + ((b - a) * (i + 1)) / n;
      for (let k = 0; k < 4; k++) {
        let x = left + 3 * k,
          t = x + 3;
        let c = k == 0 || k == 3 ? 0xc5c4c6 : 0xbdbebf;
        pavingCap(point(x, y), point(t, y), point(t, z), point(x, z), tile('sidewalk', 2.1, c));
        if (k > 0) {
          rib(point(x, y, 0.0007), point(x, z, 0.0007), 0.008, new M(0x766a61));
        }
      }
    }
  };
  pour(morrisonLow, from);
  pour(to, morrisonHigh);
  for (let y of [82.09, 84.182, 91.991, 94.14]) {
    let width = y == 82.09 || y == 94.14 ? 0.094 : 0.006;
    pavingCap(
      point(left, y - width, 0.0014),
      point(right, y - width, 0.0014),
      point(right, y + width, 0.0014),
      point(left, y + width, 0.0014),
      new M(width > 0.008 ? 0x776d65 : 0x62584f),
    );
  }
  let nx = 49,
    ny = 18;
  pavingLevel(left, right, from, to, -0.001, new M(0x48423f));
  for (let i = 0; i < nx; i++) {
    for (let j = 0; j < ny; j++) {
      let c = j == 0 || j == ny - 1 || i % 12 == 0 ? 0x766f6c : 0x928988;
      let m = tile('sidewalk', 2.1, shade(c, r.get(0.996, 1.111)));
      let x = left + ((right - left) * i) / nx,
        y = from + ((to - from) * j) / ny;
      let x1 = x + (right - left) / nx,
        y1 = y + (to - from) / ny;
      let z = 0.006 + r.get(-0.0006, 0.0012);
      pavingLevel(x + 0.006, x1 - 0.006, y + 0.006, y1 - 0.006, z, m);
      for (let k of [-1, 1]) {
        let a = k < 0 ? x : x1,
          b = k < 0 ? y : y1;
        pavingCap(
          new V(a, y, -0.001),
          new V(a, y1, -0.001),
          new V(a - k * 0.006, y1 - 0.006, z),
          new V(a - k * 0.006, y + 0.006, z),
          m,
        );
        pavingCap(
          new V(x, b, -0.001),
          new V(x1, b, -0.001),
          new V(x1 - 0.006, b - k * 0.006, z),
          new V(x + 0.006, b - k * 0.006, z),
          m,
        );
      }
    }
  }
  pavingLevel(george - 0.054, george + 0.054, morrisonHigh, 127, 0.0035, new M(0xd89c35));
  for (let side of [-1, 1]) {
    let x = george + side * 4.15;
    pavingLevel(x - 0.052, x + 0.052, morrisonHigh, 127, 0.0037, new M(0xe1ddd2));
    let cx = x + side * 0.924;
    for (let s of [-1, 1]) {
      for (let t of [-1, 1]) {
        let p = new V(cx, 101.98 + s * 1.465, 0.00361),
          q = new V(cx + t * 0.362, 101.98, 0.00361);
        rib(p.clone(), q.clone(), 0.058, new M(0xe0dacf));
      }
    }
    for (let offset of [-0.379, 0.379]) {
      let p = new V(cx, 104.586, 0.00361),
        q = new V(cx + offset, 103.728, 0.00361);
      rib(p.clone(), q.clone(), 0.061, new M(0xe0dacf));
    }
  }
}

export function morrisonApproach(side) {
  let r = new pavingRandom((107453 + side) >>> 0);
  let edge = george + side * georgeHalf;
  let far = (y) => {
    return side < 0 ? 452.515 : y < 87.31 ? ironLine : 472.18;
  };
  let point = (u, y, dz = 0) => {
    let x = edge + side * u;
    return new V(x, y, morrisonZ(x, y, false) + dz);
  };
  let width = (y) => {
    return Math.abs(edge - far(y));
  };
  let cast = (a, b, n) => {
    let hue = r.choose([0xf0eeed, 0xece9e7, 0xf5f4ef, 0xede9e6]);
    let w = width(0.5 * (a + b));
    let m = tile('sidewalk', 2.1, hue),
      lip = tile('curb', 2.1, 0xc9bdb3);
    for (let j = 0; j < n; j++) {
      let c = a + ((b - a) * j) / n,
        d = a + ((b - a) * (j + 1)) / n;
      let p = point(0, c, -0.005),
        q = point(0, d, -0.005);
      quad(new V(p.x, p.y, -0.024), new V(q.x, q.y, -0.024), q.clone(), p.clone(), duplicate(lip));
      let span = (x, y, h, k, mat) => {
        pavingCap(point(x, c, h), point(y, c, k), point(y, d, k), point(x, d, h), mat);
      };
      span(0, 0.012, -0.005, 0, duplicate(lip));
      span(0.012, 0.173, 0, 0, duplicate(lip));
      span(0.173, 0.187, -0.0038, -0.0038, new M(0x7c7065));
      span(0.187, 1.67, 0, 0, m);
      span(1.67, w, 0, 0, m);
      rib(point(1.67, c, 0.0007), point(1.67, d, 0.0007), 0.004, new M(0x6d6058));
    }
    rib(point(0.187, a, 0.00068), point(1.67, a, 0.00068), 0.0047, new M(0x6d635b));
    rib(point(1.67, a, 0.00068), point(w, a, 0.00068), 0.0047, new M(0x6b6057));
    for (let i = 0; i < 124; i++) {
      let u = r.get(0.203, w - 0.022),
        y = r.get(a + 0.024, b - 0.022);
      if (u < 1.675 && (y < 83.24 || y > 92.84)) {
        continue;
      }
      chip(
        r,
        point(u, y),
        r.get(0.0036, 0.014),
        r.get(0.001, 0.0027),
        new M(r.choose([0x665a4e, 0x978574, 0x7b756b, 0xdbd1c8, 0x4e443b, 0x9e8774])),
        5,
        r.get(0.33, 0.88),
      );
    }
  };
  cast(morrisonLow, 83.24, 17);
  cast(83.24, 85.38, 1);
  cast(85.38, 87.31, 1);
  cast(87.31, 90.06, 1);
  cast(90.06, 92.84, 1);
  cast(92.84, morrisonHigh, 17);
  if (side < 0) {
    return;
  }
  utilityLid(new V(471.714, 83.891, 0.145), 0.226, 0x5a4032, 1.972);
  let x = 0.384,
    y = 88.741;
  let prev = point(x, y, 0.00129);
  for (let k = 0; k < 81; k++) {
    x += r.get(-0.032, 0.041);
    y += r.get(0.034, 0.065);
    let q = point(x, y, 0.00124);
    rib(prev.clone(), q.clone(), r.get(0.0028, 0.0081), new M(0x463f3b));
    if (k == 29 || k == 44 || k == 61) {
      let p = q.clone();
      for (let i = 0; i < 9; i++) {
        let t = p.add(X.scale(r.get(0.017, 0.052))).add(Y.scale(r.get(0.008, 0.054)));
        t.z = morrisonZ(t.x, t.y, false) + 0.00122;
        rib(p.clone(), t.clone(), r.get(0.002, 0.0047), new M(0x564d44));
        p = t;
      }
    }
    prev = q;
  }
}

// Continue the avenue past the end of the walk. These shallow verges
// are seen in the vanishing point, beyond the last street-tree bed.
export function northernAvenue() {
  group('St George / distant lanes and grass strips');
  // Harbord and the surveyed St George deck own this section from
  // the south curb return. Do not run the tree verge across either lane.
  let end = 193;
  pavingLevel(george - georgeHalf, eastKerb, 127, end, roadEdge, tile('road', 3.4));
  pavingLevel(george - 0.054, george + 0.054, 127, end, 0.0035, new M(0xd89c35));
  for (let s of [-1, 1]) {
    let x = george + s * 4.15,
      edge = george + s * georgeHalf;
    pavingLevel(x - 0.052, x + 0.052, 127, end, 0.0037, new M(0xe1ddd2));
    _face(new V(edge, 127, -0.052), Y.scale(end - 127), Z.scale(0.197), tile('curb', 2.1, 0xd3c5b9));
    let stone = tile('sidewalk', 2.1, 0xebe6e0);
    pavingLevel(edge, edge + s * 3.88, 127, 132, 0.145, stone);
    pavingLevel(edge, edge + s * 0.173, 132, end, 0.145, stone);
    pavingLevel(edge + 1.746 * s, edge + 3.88 * s, 132, end, 0.145, stone);
    _face(new V(edge + 3.88 * s, 127, -0.09), Y.scale(end - 127), Z.scale(0.235), stone);
    for (let i = 0; i < 25; i++) {
      let a = 132 + ((end - 132) * i) / 25,
        b = 132 + ((end - 132) * (i + 1)) / 25;
      let grass = new M(shade(0x526532, 0.959 + 0.065 * Math.sin(6.73 * i + s)), -0.693);
      pavingCap(
        new V(edge + 0.173 * s, a, 0.145),
        new V(edge + 1.016 * s, a, 0.152),
        new V(edge + 1.016 * s, b, 0.152),
        new V(edge + 0.173 * s, b, 0.145),
        duplicate(grass),
      );
      pavingCap(
        new V(edge + 1.016 * s, a, 0.152),
        new V(edge + 1.746 * s, a, 0.145),
        new V(edge + 1.746 * s, b, 0.145),
        new V(edge + 1.016 * s, b, 0.152),
        duplicate(grass),
      );
    }
  }
}

export function georgeWest() {
  group('St George / western sidewalk and tree pits');
  let r = new pavingRandom(5641026);
  let street = george - georgeHalf;
  let tree = 455.48;
  let left = street - 3.88;
  let right = street;
  let walk = (start, end, l) => {
    let n = Math.max(1, Math.trunc(Math.round((end - start) / 1.81)));
    for (let i = 0; i < n; i++) {
      let a = start + ((end - start) * i) / n,
        b = start + ((end - start) * (i + 1)) / n;
      let z = 0.144 + r.get(-0.00074, 0.0012);
      let color = r.choose([0xf2ede7, 0xf7f2e9, 0xede9e5, 0xe6dfd4]);
      pavingLevel(l, right, a, b - 0.008, z, tile('sidewalk', 2.1, color));
      pavingLevel(l, right, b - 0.008, b, 0.136, new M(0x776d5e));
      if (Math.abs(a) < 35) {
        for (let j = 0; j < 27; j++) {
          let p = new V(r.get(l + 0.013, right - 0.017), r.get(a + 0.013, b - 0.016), z);
          chip(
            r,
            p.clone(),
            r.get(0.003, 0.021),
            r.get(0.001, 0.0038),
            new M(r.choose([0x736b67, 0x978b83, 0x4d423a, 0x76635a])),
            4,
            0.65,
          );
        }
      }
    }
  };
  let kerb = (start, end) => {
    _face(new V(street, start, -0.019), Y.scale(end - start), Z.scale(0.164), tile('curb', 2.1, 0xbbafa6));
  };
  let well = (y, l) => {
    let a = tree - 0.65,
      b = tree + 0.65,
      c = y - 0.85,
      d = y + 0.85;
    pavingLevel(l, a, c, d, 0.144, tile('sidewalk', 2.1, 0xf1ece9));
    pavingLevel(b, right, c, d, 0.144, tile('sidewalk', 2.1, 0xefe9df));
    treePit(r, tree, y, a, b, c, d);
    let top = 0.182;
    let surround = (x0, x1, y0, y1) => {
      let z = top + r.get(-0.0007, 0.001);
      let m = tile('curb', 2.1, r.choose([0xc6b9aa, 0xbeb5a8, 0xb4a697]));
      B(x0, y0, 0.07, x1, y1, z - 0.008, m);
      let rim = [
        new V(x0, y0, z - 0.008),
        new V(x1, y0, z - 0.008),
        new V(x1, y1, z - 0.008),
        new V(x0, y1, z - 0.008),
      ];
      let capstone = [
        new V(x0 + 0.006, y0 + 0.006, z),
        new V(x1 - 0.006, y0 + 0.006, z),
        new V(x1 - 0.006, y1 - 0.006, z),
        new V(x0 + 0.006, y1 - 0.006, z),
      ];
      for (let i = 0; i < 4; i++) {
        let next = (i + 1) % 4;
        quad(rim[i].clone(), rim[next].clone(), capstone[next].clone(), capstone[i].clone(), m);
      }
      pavingCap(capstone[0].clone(), capstone[1].clone(), capstone[2].clone(), capstone[3].clone(), m);
    };
    let t = 0.075;
    surround(a, b, c, c + t);
    surround(a, b, d - t, d);
    for (let x of [a, b - t]) {
      surround(x, x + t, c + t, y - 0.003);
      surround(x, x + t, y + 0.003, d - t);
    }
  };
  {
    let boundary = 454.819;
    kerb(-127, axis(street) - 11);
    kerb(10.979, morrisonLow);
    kerb(morrisonHigh, 127);
    walk(-127, -37.227, left);
    walk(-37.227, -18.85, boundary);
    well(-18, boundary);
    walk(-17.15, -11.062, boundary);
    pavingCap(
      new V(boundary, -11.062, 0.144),
      new V(right, -11.062, 0.144),
      along(right, -11, 0.144),
      along(boundary, -11, 0.144),
      tile('sidewalk', 2.1, 0xf3eee8),
    );
    walk(10.979, 15.15, left);
    well(16, left);
    walk(16.85, morrisonLow, left);
    morrisonApproach(-1);
    let south = 94.21,
      north = 105.31,
      wall = 454.18;
    B(left, south, 0.09, wall, north, 0.221, new M(0x4d4036));
    campusLawn(left, wall - 0.116, south + 0.092, north - 0.058, 0.265);
    let stone = new M(0x8b7764, -0.694);
    for (let y of [south, north - 0.121]) {
      B(left, y, 0.117, wall, y + 0.121, 0.309, stone);
    }
    for (let j = 0; j < 6; j++) {
      let a = south + 0.126 + ((north - south - 0.25) * j) / 6,
        b = south + 0.126 + ((north - south - 0.25) * (j + 1)) / 6;
      B(wall - 0.137, a + 0.003, 0.113, wall, b - 0.003, r.get(0.312, 0.317), stone);
    }
    block(left, south, wall, north);
    for (let j = 0; j < 83; j++) {
      let p = new V(r.get(left + 0.09, wall - 0.176), r.get(south + 0.19, north - 0.247), 0.265);
      if (Math.hypot(p.x - 452.94, p.y - 94.9) < 0.42 || Math.hypot(p.x - 452.94, p.y - 101.5) < 0.43) {
        continue;
      }
      let height = r.get(0.168, 0.382);
      for (let k = 0; k < 17; k++) {
        let a = r.get(-PI, PI);
        let e = new V(Math.cos(a), Math.sin(a), 0).scale(r.get(0.082, 0.207)),
          w = Z.cross(e).scale(0.186);
        let mid = p.add(Z.scale(height * r.get(0.47, 0.921))).add(e.scale(0.388));
        let tip = p.add(Z.scale(height * r.get(0.671, 1.076))).add(e);
        let m = new M(r.choose([0x50642a, 0x688039, 0x41582c, 0x4f6b2c, 0x506632]), -0.692);
        wedge(p.sub(Z.scale(0.03)), mid.sub(w), mid.clone(), m);
        wedge(p.sub(Z.scale(0.03)), mid.clone(), mid.add(w), m);
        wedge(mid.sub(w), tip.clone(), mid.clone(), m);
        wedge(mid.clone(), tip.clone(), mid.add(w), m);
      }
    }
    let paint = new M(0x474848, 0.061);
    B(left, 88.81, 0.102, left + 0.244, 93.76, 0.523, stone);
    for (let k = 0; k <= 44; k++) {
      let y = 88.85 + k * 0.11;
      rod(new V(452.643, y, 0.511), new V(452.643, y, 1.35), k % 11 ? 0.009 : 0.022, paint, 5);
    }
    for (let z of [0.612, 1.34]) {
      rod(new V(452.643, 88.81, z), new V(452.643, 93.76, z), 0.024, paint, 7);
    }
    block(left, 88.81, left + 0.244, 93.76);
    walk(morrisonHigh, north, wall);
    walk(north, 107.17, left);
    for (let y of [107.9, 117.68]) {
      let core = 453.14,
        stop = 453.733;
      let lo = y - 0.73,
        hi = y + 0.73;
      treePit(r, core, y, left, stop, lo, hi);
      B(left, lo, 0.111, left + 0.057, hi, 0.187, tile('curb', 2.1));
      B(stop - 0.057, lo, 0.108, stop, hi, 0.187, tile('curb', 2.1));
      for (let t of [lo, hi - 0.059]) {
        B(left, t, 0.106, stop, t + 0.059, 0.19, tile('curb', 2.1));
      }
      block(left, lo, stop, hi);
      walk(lo, hi, stop);
      walk(hi, y < 110 ? 116.95 : 127, left);
    }
  }
}

// A separate gutter at each side of the granite crossing. The cast
// covers sit in actual holes. Dark gravel accumulates on the low side.
export function georgeDrain(centre, edge, length) {
  group('St George / eastern gutter');
  let r = new pavingRandom(826431);
  let road = tile('road', 3.4),
    gutter = tile('sidewalk', 2.1, 0xc3bbb8);
  let grateX = eastKerb - 0.394,
    outer = grateX - 0.332,
    inner = grateX + 0.332;
  let reach = (lo, hi, y) => {
    pavingLevel(centre, outer, lo, hi, roadEdge, duplicate(road));
    pavingLevel(outer, inner, lo, y - 0.332, roadEdge, duplicate(gutter));
    pavingLevel(outer, inner, y + 0.332, hi, roadEdge, duplicate(gutter));
    pavingLevel(inner, edge, lo, hi, roadEdge, duplicate(gutter));
    cityGrate(new V(grateX, y, 0.0008), PI * 0.5);
    for (let s of [-1, 1]) {
      let t = y + 0.332 * s;
      _face(new V(outer, t, -0.009), X.scale(0.664), Z.scale(0.011), new M(0x49443f));
      let x = grateX + 0.332 * s;
      _face(new V(x, y - 0.332, -0.009), Y.scale(0.664), Z.scale(0.011), new M(0x4f4843));
    }
    for (let i = 0; i < 820; i++) {
      let u = r.get(),
        q = clamp(y + r.get(-9.5, 9.5), lo + 0.014, hi - 0.014);
      if (Math.abs(q - y) < 0.353) {
        continue;
      }
      let p = new V(edge - 0.012 - 0.619 * u * u * u, q, 0.00225);
      chip(
        r,
        p.clone(),
        r.get(0.0032, 0.017),
        r.get(0.001, 0.005),
        new M(r.choose([0x804c31, 0x604935, 0x794c37, 0x40382c, 0x8e7a65, 0x966343])),
        4,
        0.53,
      );
    }
    for (let t = lo + 1.8; t < hi; t += 2.14) {
      if (Math.abs(t - y) > 0.354) {
        rib(new V(outer, t, 0.0028), new V(edge, t, 0.0028), 0.003, new M(0x605b57));
      }
    }
  };
  reach(-length, 0.26, -4.23);
  reach(3.94, morrisonLow, 4.416);
  reach(morrisonHigh, length, 96.24);
}

// The retaining pieces overhang a recessed second course. A chipped
// arris and embedded bright stones break up the salt-and-pepper finish.
export function seatEdge(r, l, h, a, b) {
  let z = r.get(0.385, 0.391);
  let stone = new M(0x98816d, -0.694);
  B(l + 0.034, a + 0.033, 0.091, h - 0.034, b - 0.033, z - 0.134, tile('grit', 2.1, 0xa29388));
  B(l, a, z - 0.134, h, b, z - 0.007, stone);
  let low = [new V(l, a, z - 0.007), new V(h, a, z - 0.007), new V(h, b, z - 0.007), new V(l, b, z - 0.007)];
  let top = [
    new V(l + 0.006, a + 0.006, z),
    new V(h - 0.006, a + 0.006, z),
    new V(h - 0.006, b - 0.006, z),
    new V(l + 0.006, b - 0.006, z),
  ];
  for (let j = 0; j < 4; j++) {
    quad(low[j].clone(), low[(j + 1) % 4].clone(), top[(j + 1) % 4].clone(), top[j].clone(), new M(0xb4a28c, -0.694));
  }
  pavingCap(top[0].clone(), top[1].clone(), top[2].clone(), top[3].clone(), new M(0x988373, -0.694));
  for (let i = 0; i < (b - a) * (h - l) * (a > 60 ? 27 : 362); i++) {
    let p = new V(r.get(l + 0.013, h - 0.013), r.get(a + 0.013, b - 0.013), z);
    chip(
      r,
      p.clone(),
      r.get(0.002, 0.009),
      r.get(0.0007, 0.00194),
      new M(r.choose([0x615043, 0x8e7b70, 0x4a403b, 0xb3987b, 0xd3c5b9])),
      4,
      0.72,
    );
  }
}

export function georgeIsland(r, y, half) {
  let left = eastKerb + 0.17,
    right = 470.44;
  let a = y - half,
    b = y + half,
    c = a + 0.296,
    d = b - 0.296;
  block(left, a, right, b);
  for (let t of [a, d + 0.006]) {
    seatEdge(r, left + 0.143, right, t, t + 0.29);
  }
  for (let i = 0; i < 3; i++) {
    let u = c + ((d - c) * i) / 3,
      w = c + ((d - c) * (i + 1)) / 3;
    seatEdge(r, right - 0.318, right, u + 0.002, w - 0.002);
  }
  let berm = (x, y0) => {
    let v = blend(left, 469.71, x),
      rad = Math.hypot(x - 469.7, y0 - y);
    let z = 0.139 + 0.116 * v + 0.014 * pulse(rad / 0.321);
    z += 0.004 * Math.sin(7.19 * x + 8.25 * y0) * Math.sin(11.17 * y0) * blend(0.114, 0.43, rad);
    return new V(x, y0, z);
  };
  let nx = 15,
    ny = 38;
  let points = Array.from({ length: 16 }, () => Array.from({ length: 39 }, () => new V()));
  for (let i = 0; i <= nx; i++) {
    for (let j = 0; j <= ny; j++) {
      let x = left + ((right - 0.283 - left) * i) / nx,
        w = a + 0.111 + ((b - a - 0.222) * j) / ny;
      let p = berm(x, w);
      points[i][j] = p;
      if (!i || !j) {
        continue;
      }
      let first = scene.v.length;
      pavingCap(
        points[i - 1][j - 1].clone(),
        points[i][j - 1].clone(),
        p.clone(),
        points[i - 1][j].clone(),
        new M(0x5a692f, -0.693),
      );
      for (let k = first; k < scene.v.length; k++) {
        let q = scene.v[k].p.clone();
        let dist = Math.hypot(q.x - 469.7, q.y - y);
        let soil = blendColor(0x534035, 0x5c682e, blend(0.25, 0.51, dist));
        scene.v[k].rgb = shade(soil, r.get(0.87, 1.093) + 0.109 * Math.sin(5.4 * q.x - 3.31 * q.y)) >>> 0;
      }
    }
  }
  for (let i of [0, nx]) {
    for (let j = 1; j <= ny; j++) {
      let s = points[i][j - 1].clone(),
        t = points[i][j].clone();
      quad(s.sub(Z.scale(0.161)), t.sub(Z.scale(0.161)), t.clone(), s.clone(), new M(0x52412f));
    }
  }
  for (let j of [0, ny]) {
    for (let i = 1; i <= nx; i++) {
      let s = points[i - 1][j].clone(),
        t = points[i][j].clone();
      quad(s.sub(Z.scale(0.161)), t.sub(Z.scale(0.161)), t.clone(), s.clone(), new M(0x52412f));
    }
  }
  for (let i = 0; i < (d - c) * (y > 60 ? 23 : 217); i++) {
    let x = r.get(left + 0.03, right - 0.334),
      w = r.get(c + 0.013, d - 0.013);
    let dist = Math.hypot(x - 469.7, w - y);
    let p = berm(x, w);
    if (dist < r.get(0.25, 0.59)) {
      chip(
        r,
        p.clone(),
        r.get(0.013, 0.028),
        r.get(0.0027, 0.008),
        new M(r.choose([0x493828, 0x946437, 0x5e4931]), -0.693),
        5,
        0.48,
      );
      continue;
    }
    let hue = r.choose([0x73752c, 0x566633, 0x546d2a, 0x788638, 0x8d7a3f, 0x526735, 0x987a3b]);
    if (i % 37 == 1) {
      pavingRosette(r, p.clone());
    }
    for (let k = 0; k < 5; k++) {
      tuft(r, p.clone(), r.get(0.019, 0.068), shade(hue, r.get(0.68, 1.17)), k == 0);
    }
  }
}

export function graniteStrip(r, x0, x1, a, b) {
  let nx = Math.max(1, Math.trunc(Math.round((x1 - x0) / 0.211))),
    ny = Math.max(1, Math.trunc(Math.round((b - a) / 0.211)));
  let dx = (x1 - x0) / nx,
    dy = (b - a) / ny;
  pavingLevel(x0, x1, a, b, 0.135, new M(0x4a4239));
  for (let i = 0; i < nx; i++) {
    for (let j = 0; j < ny; j++) {
      let left = x0 + i * dx + 0.006,
        right = x0 + (i + 1) * dx - 0.006;
      let lo = a + j * dy + 0.006,
        hi = a + (j + 1) * dy - 0.006;
      let z = 0.145 + r.get(-0.0009, 0.0018);
      let c = shade(i == 0 || i == nx - 1 ? 0x847870 : 0x95847b, r.get(0.925, 1.064));
      let m = tile('sidewalk', 2.1, shade(c, 1.074));
      pavingLevel(left, right, lo, hi, z, m);
      for (let s of [-1, 1]) {
        let x = s < 0 ? left : right,
          y = s < 0 ? lo : hi;
        pavingCap(
          new V(x, lo, z),
          new V(x, hi, z),
          new V(x + 0.004 * s, hi + 0.004, z - 0.009),
          new V(x + 0.004 * s, lo - 0.004, z - 0.009),
          m,
        );
        pavingCap(
          new V(left, y, z),
          new V(right, y, z),
          new V(right + 0.004, y + 0.004 * s, z - 0.009),
          new V(left - 0.004, y + 0.004 * s, z - 0.009),
          m,
        );
      }
    }
  }
}

// A mortared plinth carries the iron fence. On the exposed face the
// cream finish breaks away around rough hollows in the cast concrete.
export function retainingWall(r, start, end) {
  let x = ironLine;
  let n = Math.max(1, Math.trunc(Math.round((end - start) / 1.493)));
  for (let i = 0; i < n; i++) {
    let a = start + ((end - start) * i) / n,
      b = start + ((end - start) * (i + 1)) / n;
    let h = r.get(0.524, 0.531);
    let tint = shade(0xe6e4dc, r.get(0.976, 1.029));
    B(x + 0.038, a, 0.081, 472.59, b, h, new M(tint, -0.694));
    let f = r.get(a + 0.23, b - 0.24),
      z = r.get(0.215, 0.473);
    let spread = r.get(0.093, 0.441),
      reach = r.get(0.052, 0.107);
    let g = r.get(a + 0.08, b - 0.063),
      scour = r.get(0.12, 0.69);
    let nx = 17,
      ny = 8;
    class Node {
      constructor(p = new V(), wear = 0) {
        this.p = p;
        this.wear = wear;
      }
    }
    let row = Array.from({ length: 18 }, () => new Node()),
      prev = Array.from({ length: 18 }, () => new Node());
    for (let j = 0; j <= ny; j++) {
      for (let k = 0; k <= nx; k++) {
        let edge = k == 0 || k == nx;
        let t = (k + (edge ? 0 : r.get(-0.23, 0.23))) / nx;
        let u = (j + (j && j < ny ? r.get(-0.22, 0.22) : 0)) / ny;
        let y = a + (b - a) * t,
          w = 0.099 + (h - 0.01 - 0.099) * u;
        let stain = f + 0.049 * Math.sin(69 * w + f);
        let wash = z + 0.021 * Math.sin(17 * y + 3.4 * w) + 0.017 * Math.cos(26.4 * y + g);
        let damage =
          scour *
          blend(spread + 0.084, spread * 0.39, Math.abs(y - stain)) *
          blend(reach + 0.041, reach * 0.51, Math.abs(w - wash));
        let rain = pulse((y - g) / 0.062) * u * u;
        let dirt = pulse((w - 0.146) / 0.039);
        let wear = unit(0.045 + rain * 0.41 + damage * r.get(0.56, 1.19) + dirt * 0.65 + r.get(-0.161, 0.187));
        let depth = 0.0013 * wear + Math.max(0, wear - 0.39) * 0.029 + (edge ? 0.0041 : 0);
        row[k] = new Node(new V(x + depth, y, w), wear);
        if (j && k) {
          let level = (row[k].wear + row[k - 1].wear + prev[k].wear + prev[k - 1].wear) * 0.25;
          let color = blendColor(tint, 0x6f5d4c, unit(level * 1.05));
          let first = scene.v.length;
          quad(prev[k].p.clone(), prev[k - 1].p.clone(), row[k - 1].p.clone(), row[k].p.clone(), new M(color, -0.694));
          let mix = [prev[k].wear, prev[k - 1].wear, row[k - 1].wear, prev[k].wear, row[k - 1].wear, row[k].wear];
          for (let t = first; t < scene.v.length; t++) {
            scene.v[t].rgb = blendColor(tint, 0x7a6c60, blend(0.06, 0.894, 0.97 * mix[t - first] + 0.13 * level)) >>> 0;
          }
        }
      }
      if (j) {
        for (let k of [0, nx]) {
          let a0 = prev[k].p.clone(),
            b0 = row[k].p.clone();
          quad(a0.clone(), b0.clone(), new V(x + 0.04, b0.y, b0.z), new V(x + 0.04, a0.y, a0.z), new M(0x837769));
        }
      }
      copyRows(row, nx + 1, prev);
    }
    for (let k = 1; k <= nx; k++) {
      let p = row[k - 1].p.clone(),
        q = row[k].p.clone();
      let a = p.y,
        b = q.y;
      quad(p.clone(), q.clone(), new V(x + 0.011, b, h), new V(x + 0.011, a, h), new M(tint, -0.694));
      pavingLevel(x + 0.011, x + 0.038, a, b, h, new M(tint, -0.694));
    }
    for (let j = 0; j < 28; j++) {
      let p = new V(x - r.get(0.004, 0.041), r.get(a, b), 0.145);
      p.z -= 0.0024;
      chip(
        r,
        p.clone(),
        r.get(0.004, 0.028),
        r.get(0.002, 0.0086),
        new M(r.choose([0x5a4838, 0x45352a, 0x7e6547, 0x6e4e37])),
        5,
        0.44,
      );
    }
  }
  block(x, start, 472.59, end);
}

export function wilsonFence(r, a, b) {
  retainingWall(r, a, b);
  let x = 472.409;
  let paint = new M(0x272324, 0.061),
    edge = new M(0x48362f, 0.061);
  let sections = Math.max(1, Math.trunc(Math.round((b - a) / 1.98)));
  for (let i = 0; i <= sections; i++) {
    let u = a + ((b - a) * i) / sections;
    B(x - 0.018, u - 0.019, 0.483, x + 0.018, u + 0.019, 1.948, paint);
    B(x - 0.031, u - 0.033, 0.521, x + 0.031, u + 0.033, 0.554, duplicate(edge));
    rod(new V(x, u, 1.94), new V(x, u, 1.986), 0.024, duplicate(edge), 4, 0.005);
    if (!i) {
      continue;
    }
    let t = a + ((b - a) * (i - 1)) / sections;
    for (let h of [0.631, 0.769, 1.767]) {
      B(x - 0.025, t, h - 0.009, x - 0.004, u, h + 0.011, paint);
    }
    let bars = 15;
    for (let j = 1; j < bars; j++) {
      let y = t + ((u - t) * j) / bars,
        z = 1.899 + r.get(-0.009, 0.008);
      let m = new M(shade(0x231e1d, r.get(0.84, 1.28)), 0.061);
      B(x - 0.0091, y - 0.009, 0.565, x + 0.0082, y + 0.009, z, m);
      rod(new V(x, y, z - 0.003), new V(x, y, z + 0.037), 0.0121, duplicate(edge), 4, 0.0021);
    }
  }
}

export function gatePier(r, y, scale) {
  let x = 472.47;
  let stone = tile('grit', 2.1, 0xcfc1aa),
    capstone = tile('grit', 2.1, 0xb5aa9b);
  let h = 0.145 + 0.46 * scale;
  let band = (d, z, top, m) => {
    let t = d * scale;
    B(x - t, y - t, z, x + t, y + t, top, m);
  };
  band(0.31, 0.047, h - 0.071, duplicate(capstone));
  band(0.299, h - 0.071, h - 0.042, stone);
  band(0.289, h - 0.042, h, duplicate(capstone));
  band(0.279, h, h + 0.041, stone);
  block(x - 0.31 * scale, y - 0.31 * scale, x + 0.31 * scale, y + 0.31 * scale);
  let base = h + 0.041,
    top = base + 2.01 * scale;
  band(0.247, base, top, new M(0x8c806f));
  for (let j = 0; j < 27; j++) {
    let z = base + ((top - base) * j) / 27,
      u = base + ((top - base) * (j + 1)) / 27;
    for (let s of [-1, 1]) {
      for (let face of [0, 1]) {
        let corner = (j + face) % 2 == 0;
        let t = (corner ? 0.257 : 0.225) * scale;
        let n = corner ? 3 : 2;
        for (let k = 0; k < n; k++) {
          let a = t * (-1 + (2 * k) / n) + 0.0035,
            b = t * (-1 + (2 * (k + 1)) / n) - 0.0035;
          let front = s * r.get(0.255, 0.262) * scale,
            back = s * 0.225 * scale;
          let c = shade(r.choose([0xb79a80, 0xa28061, 0xbc9c77, 0xa58263, 0x987559, 0xc2a284]), r.get(0.88, 1.09));
          let m = tile('grit', 2.1, c);
          if (face) {
            B(x + a, y + front, z + 0.0032, x + b, y + back, u - 0.0031, m);
          } else {
            B(x + front, y + a, z + 0.0032, x + back, y + b, u - 0.0031, m);
          }
        }
      }
    }
  }
  band(0.267, top, top + 0.058, stone);
  band(0.286, top + 0.058, top + 0.084, duplicate(capstone));
  band(0.312, top + 0.084, top + 0.11, stone);
  band(0.291, top + 0.11, top + 0.178, duplicate(capstone));
  band(0.319, top + 0.178, top + 0.218, stone);
  band(0.307, top + 0.218, top + 0.245, duplicate(capstone));
  rod(new V(x, y, top + 0.244), new V(x, y, top + 0.353), 0.127 * scale, stone, 16, 0.091 * scale);
  let p = new V(x, y, top + 0.507 * scale);
  let radius = 0.195 * scale;
  let sphere = (i, j) => {
    let a = (i * PI) / 12,
      t = ((j - 7) * PI) / 14;
    return p.add(new V(Math.cos(t) * Math.cos(a), Math.cos(t) * Math.sin(a), Math.sin(t)).scale(radius));
  };
  for (let j = 0; j < 14; j++) {
    for (let i = 0; i < 24; i++) {
      let first = scene.v.length;
      quad(
        sphere(i, j),
        sphere(i + 1, j),
        sphere(i + 1, j + 1),
        sphere(i, j + 1),
        tile('grit', 2.1, j == 6 ? 0xab9b87 : 0xb6a894),
      );
      for (let q = first; q < scene.v.length; q++) {
        scene.v[q].n = scene.v[q].p.sub(p).unit();
      }
    }
  }
}

export function wilsonCourt(r) {
  group('St George / Wilson Residence stone steps and return');
  let stone = (hue) => {
    return tile('grit', 2.1, shade(hue, r.get(0.965, 1.066)));
  };
  for (let j = 0; j < 3; j++) {
    let x = porch + stepRun * j,
      w = x + stepRun,
      h = 0.145 + rise * (j + 1);
    B(x + 0.019, gateLow, 0.06, w, gateHigh, h - 0.0085, new M(0x756961));
    pavingLevel(x, x + 0.019, gateLow, gateHigh, h - 0.0086, new M(0x756961));
    for (let k = 0; k < 9; k++) {
      let a = gateLow + ((gateHigh - gateLow) * k) / 9 + 0.004,
        b = gateLow + ((gateHigh - gateLow) * (k + 1)) / 9 - 0.004;
      let z = h + r.get(-0.0009, 0.0009);
      let m = stone(0xd1c6b7);
      B(x + 0.012, a, h - rise - 0.014, w, b, z - 0.058, stone(0xb3a996));
      B(x, a, z - 0.058, w, b, z - 0.007, m);
      quad(new V(x, a, z - 0.007), new V(x, b, z - 0.007), new V(x + 0.006, b, z), new V(x + 0.006, a, z), m);
      pavingLevel(x + 0.006, w, a, b, z, m);
      for (let i = 0; i < 51; i++) {
        let p = new V(r.get(x + 0.017, w - 0.017), r.get(a + 0.017, b - 0.017), z);
        chip(
          r,
          p.clone(),
          r.get(0.004, 0.014),
          r.get(0.0009, 0.0024),
          new M(r.choose([0x685953, 0xad9f92, 0x918473, 0xbcab9a])),
          5,
          0.56,
        );
      }
    }
  }
  let first = porch + stepRun * 3;
  B(first, gateLow, 0.076, 480.5, gateHigh, porchTop - 0.012, new M(0x736861));
  for (let i = 0; i < 7; i++) {
    for (let j = 0; j < 14; j++) {
      let a = first + ((480.5 - first) * i) / 7,
        b = first + ((480.5 - first) * (i + 1)) / 7;
      let l = gateLow + ((gateHigh - gateLow) * j) / 14,
        h = gateLow + ((gateHigh - gateLow) * (j + 1)) / 14;
      let z = porchTop + r.get(-0.0011, 0.0011);
      B(a + 0.005, l + 0.004, z - 0.018, b - 0.004, h - 0.004, z, stone(0xcabdb1));
    }
  }
  for (let s of [-1, 1]) {
    let y = s > 0 ? gateHigh : gateLow;
    B(472.72, y, 0.141, 479.71, y + s * 0.151, 0.648, stone(0xb9a896));
    B(472.72, y, 0.644, 479.71, y + s * 0.156, 0.682, stone(0xc4b8a7));
    block(472.72, y, 479.71, y + s * 0.155);
  }
}

export function wilson() {
  group('St George / iron fence, retaining wall and stone finials');
  let r = new pavingRandom(380683);
  // The open lawn of the graduate school ends at the north gate post.
  wilsonFence(r, -36, -29.441);
  wilsonFence(r, -2.684, gateLow - 0.62);
  wilsonFence(r, gateHigh + 0.62, 86.69);
  gatePier(r, 87, 1);
  for (let y of [-9.226, -2.932]) {
    gatePier(r, y, 0.8);
  }
  for (let y of [gateLow - 0.31, gateHigh + 0.31]) {
    gatePier(r, y, 1);
  }
  for (let z of [0.772, 1.877]) {
    B(472.23, 34.099, z - 0.018, 472.415, 34.129, z + 0.018, new M(0x473c34, 0.061));
    B(472.23, 35.27, z - 0.018, 472.415, 35.3, z + 0.018, new M(0x473c34, 0.061));
  }
  wilsonCourt(r);
  group('St George / campus path and lawns behind the railings');
  for (let i = 0; i < 3; i++) {
    let a = -8.978 + (5.798 * i) / 3,
      b = -8.978 + (5.798 * (i + 1)) / 3;
    _walk(r, ironLine, 480.5, a, b, 1.662, false);
  }
  for (let y of [-8.978, -3.18]) {
    let s = y < -6 ? -1 : 1;
    B(472.68, y, 0.09, 479.71, y + s * 0.129, 0.236, tile('grit', 2.1, 0xb0a598));
    block(472.68, y, 479.71, y + s * 0.129);
  }
  campusLawn(472.59, 479.69, -36, -8.978, 0.224);
  campusLawn(472.59, 479.69, -3.18, gateLow, 0.224);
  campusLawn(472.59, 479.69, gateHigh, 87.31, 0.224);
  gatePier(r, -50.59, 0.94);
  B(479.69, -36.211, 0.03, 479.698, -10.81, 0.201, new M(0x485f2e, -0.693));
  // The two south approaches at 63 St George belong to Macdonald-Mowat
  // House. The old spur ran through its hedge and both north tree pits.
  B(ironLine, -159.28, -0.848, 488.3, -54.15, 0.104, new M(0x4a642e, -0.693));
  B(ironLine - 0.009, -127, 0.097, ironLine, -36, 0.144, tile('sidewalk', 2.1, 0xb7aba0));
}

export function georgeEast() {
  group('St George / eastern walk to Sir Daniel Wilson Residence');
  let r = new pavingRandom(1273901);
  let edge = eastKerb,
    inner = eastKerb + 0.17;
  let grid = [-127];
  let fill = (end, n) => {
    let start = grid[grid.length - 1];
    for (let j = 1; j <= n; j++) {
      grid.push(start + ((end - start) * j) / n);
    }
  };
  fill(-0.58, 84);
  fill(4.78, 48);
  fill(morrisonLow, 50);
  fill(morrisonHigh, 1);
  fill(127, 21);
  for (let j = 1; j < grid.length; j++) {
    let a = grid[j - 1],
      b = grid[j];
    if (a > morrisonLow - 0.001 && b < morrisonHigh + 0.001) {
      continue;
    }
    let m = tile('curb', 2.1, r.choose([0xc7b9af, 0xc4b8af, 0xccc3b8, 0xd0bfb6]));
    for (let i = 0; i < 3; i++) {
      let x = [edge, edge, edge + 0.011, inner],
        h = [0, -0.008, 0, 0];
      let p = (k, y) => {
        return new V(x[k], y, k == 0 ? -0.009 : eastWalk(x[k], y, false) + h[k]);
      };
      quad(p(i, a), p(i, b), p(i + 1, b), p(i + 1, a), m);
    }
    if (j > 84 && j <= 132) {
      for (let x of [inner, edge + 1.73]) {
        let x1 = x == inner ? edge + 1.73 : ironLine;
        let t = (x, y) => {
          return new V(x, y, eastWalk(x, y, false));
        };
        pavingCap(t(x, a), t(x1, a), t(x1, b), t(x, b), tile('sidewalk', 2.1, 0xf6f4f3));
      }
    } else {
      if (j != 1) {
        rib(new V(edge + 0.011, a, 0.1455), new V(inner, a, 0.1455), 0.0032, new M(0x716255));
      }
    }
  }
  let panels = (a, b, split) => {
    let n = Math.max(1, Math.trunc(Math.round((b - a) / 1.97)));
    pavingLevel(inner, ironLine, a, b, 0.135, new M(0x6a6256));
    for (let j = 0; j < n; j++) {
      let y = a + ((b - a) * j) / n,
        w = a + ((b - a) * (j + 1)) / n;
      let fracture = split && j >= Math.trunc(n / 2) && j <= Math.trunc(n / 2) + 2;
      let splitLine = (t) => {
        return 2.41 + 0.036 * (t - a) + 0.073 * Math.sin(1.994 * t);
      };
      let hue = r.choose([0xeae5e2, 0xf0ece5, 0xf7f4ef, 0xf1ebe6]);
      let first = scene.v.length;
      pavingSlab(
        r,
        inner + 0.005,
        ironLine - 0.003,
        y + 0.004,
        w - 0.004,
        hue,
        fracture,
        false,
        splitLine(y),
        splitLine(w),
      );
      let last = scene.v.length;
      if (Math.abs(y) < 62) {
        for (let i = 0; i < (Math.abs(y) > 29 ? 41 : 88); i++) {
          let p = new V(r.get(inner + 0.023, ironLine - 0.014), r.get(y + 0.014, w - 0.018), 0.135);
          p.z = deckHeight(first, last, p.clone());
          chip(
            r,
            p.clone(),
            r.get(0.003, 0.017),
            r.get(0.001, 0.0034),
            new M(r.choose([0x75665a, 0x9b897c, 0xb1a48d, 0xc6b8aa, 0x473a2c])),
            4,
            0.71,
          );
        }
      }
    }
  };
  let island = (y, half) => {
    let a = y - half,
      b = y + half;
    pavingLevel(inner, 470.44, a, b, 0.132, tile('grit', 2.1, 0x897968));
    georgeIsland(r, y, half);
    graniteStrip(r, 470.44, ironLine, a, b);
  };
  panels(-127, -24.82, false);
  island(-22, 2.82);
  panels(-19.18, -12.16, false);
  island(-10.65, 1.51);
  panels(-9.14, -0.58, true);
  panels(4.78, 6.18, false);
  island(9, 2.82);
  panels(11.82, 22.18, true);
  island(25, 2.82);
  panels(27.82, 38.7, false);
  island(41, 2.3);
  panels(43.3, 52.3, true);
  island(55, 2.7);
  panels(57.7, 65.9, false);
  island(68.7, 2.8);
  panels(71.5, 74.12, false);
  island(76.24, 2.12);
  panels(78.36, morrisonLow, false);
  utilityLid(new V(471.633, 76.04, 0.1468), 0.208, 0x756255, 0.39);
  morrisonApproach(1);
  group('Morrison Hall / grass slope and stone edging');
  let start = morrisonHigh,
    end = 123.51;
  let lip = 470.44,
    crest = 469.018;
  block(inner, start, lip, end);
  pavingLevel(inner, lip, start, end, 0.123, tile('grit', 2.1, 0x635745));
  for (let y of [start, end - 0.298]) {
    seatEdge(r, inner + 0.116, lip - 0.306, y, y + 0.298);
  }
  for (let k = 0; k < 17; k++) {
    let y = start + ((end - start) * k) / 17,
      w = start + ((end - start) * (k + 1)) / 17;
    seatEdge(r, lip - 0.303, lip, y + 0.0028, w - 0.0028);
  }
  campusLawn(crest, lip - 0.282, start + 0.175, end - 0.171, 0.269);
  for (let j = 0; j < 117; j++) {
    let a = start + ((end - start) * j) / 117,
      b = start + ((end - start) * (j + 1)) / 117;
    let at = (u, y) => {
      return new V(inner + (crest - inner) * u, y, 0.142 + 0.129 * u);
    };
    pavingCap(at(0, a), at(1, a), at(1, b), at(0, b), new M(r.choose([0x546d34, 0x526729, 0x465d2e]), -0.693));
    for (let k = 0; k < 14; k++) {
      let p = at(r.get(0.03, 0.93), r.get(a + 0.007, b - 0.007));
      let reach = r.get(0.027, 0.082);
      let hue = r.choose([0x4b6732, 0x68823a, 0x566b26, 0x405a2b, 0x84924a]);
      tuft(r, p.clone(), reach, hue, k % 3 == 0);
      tuft(r, p.clone(), reach * 0.83, shade(hue, 0.86), false);
    }
  }
  for (let i = 0; i < 1650; i++) {
    let x = r.get(crest + 0.025, lip - 0.334),
      y = r.get(start + 0.351, end - 0.35);
    let near = 10;
    for (let t of [98.8, 105.9, 114.6, 121.9]) {
      near = Math.min(near, Math.hypot(x - 469.45, y - t));
    }
    if (near < r.get(0.217, 0.453)) {
      continue;
    }
    let p = new V(x, y, 0.263);
    if (i % 74 == 0) {
      pavingRosette(r, p.clone());
    }
    let hue = r.choose([0x546637, 0x536c2a, 0x73833b, 0x51742f, 0x4d6737]);
    for (let k = 0; k < 3; k++) {
      tuft(r, p.clone(), r.get(0.027, 0.088), shade(hue, r.get(0.78, 1.19)), k == 0, 0.021);
    }
  }
  let boundary = 472.18;
  pavingLevel(lip, boundary, start, end, 0.135, new M(0x564c41));
  pavingLevel(inner, boundary, end, 127, 0.135, new M(0x564c41));
  for (let j = 0; j < 16; j++) {
    let y = start + ((end - start) * j) / 16,
      t = start + ((end - start) * (j + 1)) / 16;
    pavingSlab(
      r,
      lip + 0.005,
      boundary - 0.004,
      y + 0.004,
      t - 0.004,
      r.choose([0xece9e8, 0xe6e3df, 0xeeeae7, 0xf4efef]),
      false,
      false,
    );
  }
  for (let j = 0; j < 2; j++) {
    let y = end + ((127 - end) * j) / 2,
      t = end + ((127 - end) * (j + 1)) / 2;
    pavingSlab(r, inner + 0.005, boundary - 0.004, y + 0.004, t - 0.004, 0xf1eae3, false, false);
  }
  utilityLid(new V(471.374, 100.25, 0.147), 0.107, 0x826b5a, 0.297);
  utilityLid(new V(471.405, 117.66, 0.147), 0.132, 0x756758, 1.271);
  wilson();
}
