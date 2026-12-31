import {
  pavingRandom,
  pavingCap,
  blendColor,
  shade,
  mineral,
  chip,
  wedge,
  pavingLevel,
  rib,
  along as _along,
} from './paving.js';
import { V, duplicate, append, clamp, copyRows, compare } from '../../../engine/geometry/math.js';
import { tile, PI, quad, face, B } from '../core/geometry.js';
import { M, scene, group } from '../../../engine/geometry/context.js';
import {
  unit,
  roadEdge,harbordGrade,harbordStart,harbordEnd,
  pulse,
  spadinaHalf,
  west as _west,
  east as _east,
  blend,
  groundRoad,
} from '../../../simulation/campus/grade.js';
import { VertexBuffer } from '../../../engine/geometry/buffer.js';
import { spadina, axis as _axis } from '../../../simulation/campus/plan.js';
import { Tree } from '../landscape/grove.js';
import { crescentLength, crescentSample, streetWidth } from '../../../simulation/campus/arc.js';
import { Z, X, Y } from '../../../simulation/campus/coordinates.js';
import { utilityLid } from './george.js';
import { sites } from '../landscape/tree-sites.js';
import { cityGrate, marking } from './junctions.js';

export const boardingCourse = 35.9 / 20;

export const boardWidth = 2.34;

export const trackJoint = 0.413;

export const seatJoint = 0.632;

// The island has three parallel pours. The track-side coping is smooth,
// the deck is scored in pairs at closer intervals, and the yellow paint
// wraps over the outside kerb. A continuous substrate closes the saw cuts.
export function boardingUnit(style, fine) {
  let r = new pavingRandom((230487 + (Math.imul(style >>> 0, 23812) >>> 0)) >>> 0);
  let len = boardingCourse,
    width = boardWidth;
  let point = (u, t, h = 0) => {
    return new V(u - 0.5 * boardWidth, 0.5 * boardingCourse - t, h);
  };
  let strip = (x0, x1, t, end, h, d, m) => {
    pavingCap(point(x0, t, h), point(x1, t, h), point(x1, end, d), point(x0, end, d), m);
  };
  let lip = tile('sidewalk', 2.1, r.choose([0xf7f4f2, 0xf3f1f1, 0xfaf6f3]));
  let middle = tile('sidewalk', 2.1, r.choose([0xd7d7da, 0xd0cfd5, 0xd4d1d0]));
  let tread = tile('sidewalk', 2.1, r.choose([0xe5e6ea, 0xe7e9ee, 0xe7e8eb]));
  let smooth = (x0, x1, m) => {
    strip(x0, x1, 0.0045, 0.011, -0.0038, 0, new M(0xb4a598));
    strip(x0, x1, 0.011, len - 0.011, 0, 0, m);
    strip(x0, x1, len - 0.011, len - 0.0045, 0, -0.0038, new M(0xb4a598));
  };
  smooth(0.011, trackJoint - 0.005, duplicate(lip));
  smooth(trackJoint + 0.005, seatJoint - 0.004, duplicate(middle));
  let arris = (x, y, h, d, m) => {
    pavingCap(point(x, 0, h), point(y, 0, d), point(y, len, d), point(x, len, h), m);
  };
  arris(0, 0.011, -0.006, 0, new M(0xb1a598));
  arris(trackJoint - 0.005, trackJoint + 0.005, -0.0026, -0.0026, new M(0x7d7166));
  arris(seatJoint - 0.004, seatJoint + 0.004, -0.0031, -0.0031, new M(0x71665c));
  let a = seatJoint + 0.004,
    b = width - 0.061;
  for (let j = 0; j < 3; j++) {
    let t = (len * j) / 3,
      end = (len * (j + 1)) / 3;
    let at = (x, y, h, d, m) => {
      strip(a, b, t + x, t + y, h, d, m);
    };
    at(0.0, 0.003, -0.0036, -0.0036, new M(j == 0 ? 0x4d4440 : 0x665953));
    at(0.003, 0.009, -0.0036, -0.0003, new M(0x7a6c62));
    at(0.009, 0.022, -0.0003, 0, duplicate(tread));
    at(0.022, 0.026, 0, -0.0018, new M(0x7f746b));
    at(0.026, 0.031, -0.0018, 0, new M(0x928777));
    strip(a, b, t + 0.031, end - 0.009, 0, 0, duplicate(tread));
    strip(a, b, end - 0.009, end - 0.003, 0, -0.0036, new M(0x645952));
    strip(a, b, end - 0.003, end, -0.0036, -0.0036, new M(0x54473a));
  }
  for (let k = 0; k < 14; k++) {
    let t = (len * k) / 14,
      end = (len * (k + 1)) / 14;
    let ink = blendColor(0xeca02f, 0xa28a69, unit(r.get(-0.1, 0.45) + 0.17 * Math.sin(k * 3 + style)));
    strip(b, width - 0.009, t, end, 0, 0, new M(ink));
    pavingCap(
      point(width - 0.009, t),
      point(width, t, -0.006),
      point(width, end, -0.006),
      point(width - 0.009, end),
      new M(shade(ink, 0.926)),
    );
  }
  for (let i = 0; i < (fine ? 1224 : 18); i++) {
    let x = r.get(0.026, b - 0.02),
      t = r.get(0.029, len - 0.026);
    if (Math.abs(x - trackJoint) < 0.023 || Math.abs(x - seatJoint) < 0.025) {
      continue;
    }
    let offset = t % (len / 3);
    if (x > seatJoint && (offset < 0.042 || offset > len / 3 - 0.022)) {
      continue;
    }
    let p = point(x, t);
    let tint = r.choose([
      0xe2dfd5, 0x9f9488, 0x453f36, 0xc9c3b9, 0x594d42, 0x76685f, 0xb6aca5, 0x5d5756, 0x9d9182, 0xe9ddd3, 0x756c67,
      0x66605a, 0x544c43, 0x958d83,
    ]);
    let size = i < 18 ? r.get(0.009, 0.022) : r.get(0.0034, 0.0133);
    let rise = r.get(0.00064, 0.00214);
    if (i < 18 || r.get() < 0.11) {
      mineral(r, p.clone(), size, rise, tint);
    } else {
      chip(r, p.clone(), size, rise, new M(tint), 5, r.get(0.43, 0.85));
    }
  }
}

export function boardingStrips(dest) {
  let first = dest.high.length >>> 0;
  let styles = 5;
  let hold = new VertexBuffer();
  [scene.v, hold] = [hold, scene.v];
  for (let i = 0; i < styles; i++) {
    for (let fine of [1, 0]) {
      boardingUnit(i, fine);
      let list = fine ? dest.high : dest.low;
      append(list, new VertexBuffer());
      [list[list.length - 1], scene.v] = [scene.v, list[list.length - 1]];
    }
  }
  [hold, scene.v] = [scene.v, hold];
  for (let s of [-1, 1]) {
    for (let i = 0; i < 20; i++) {
      let y = (s < 0 ? 12.6 : -9.5) - s * (2.3 + boardingCourse * (i + 0.5));
      let p = new V(spadina + s * 4.17, y, 0.175);
      let yaw = s < 0 ? PI : 0;
      let index = (i + Math.trunc(i / 2) + (s > 0 ? 3 : 1) + Math.trunc(i / 7)) % styles >>> 0;
      dest.placements.push(new Tree((first + index) >>> 0, p.clone(), yaw, 1, 1, 36));
    }
  }
}

// Follow the same pair of reverse curves as the cars and the overhead.
// The distance argument increases south along both branches, even for the
// northbound track. Each swept section is normal to the running tangent.
export function crescentRoad(side) {
  group('Spadina Crescent / reserved track and roadway');

  let rail = new M(0x928b86, 0.148),
    iron = new M(0x62534a, 0.061),
    slot = new M(0x292322);
  let roadbed = tile('road', 3.4),
    pavers = tile('sidewalk', 2.1, 0xf5ede7);
  let edging = tile('curb', 2.1),
    cast = tile('bed', 4, 0xe0d9cf);
  let run = crescentLength(side);
  let cuts = 3;
  let count = cuts * Math.trunc(Math.ceil(run / 1.48));
  let a = crescentSample(side, 0);
  let width = streetWidth(0);
  for (let j = 1; j <= count; j++) {
    let t = (run * j) / count;
    let b = crescentSample(side, t);
    let end = streetWidth(t);
    let strip = (x, y, z, h, m, delta = 0) => {
      let p = a.p.add(a.n.scale(x)).add(Z.scale(z)),
        q = a.p.add(a.n.scale(y)).add(Z.scale(h));
      let r = b.p.add(b.n.scale(y + delta)).add(Z.scale(h)),
        l = b.p.add(b.n.scale(x + delta)).add(Z.scale(z));
      if (x == y) {
        quad(p.clone(), q.clone(), r.clone(), l.clone(), m);
      } else {
        pavingCap(p.clone(), q.clone(), r.clone(), l.clone(), m);
      }
    };
    strip(-1.65, -0.8375, 0.012, 0.012, duplicate(cast));
    strip(-0.6655, 0.6655, 0.012, 0.012, duplicate(cast));
    strip(0.8375, 1.35, 0.012, 0.012, duplicate(cast));
    for (let k of [-1, 1]) {
      let track = (x, y, z, h, m) => {
        strip(k * (0.7475 + x), k * (0.7475 + y), z, h, m);
      };
      track(-0.082, -0.034, 0.012, 0.009, duplicate(iron));
      track(-0.034, -0.034, 0.009, -0.025, duplicate(iron));
      track(-0.034, 0, -0.025, -0.025, duplicate(slot));
      track(0, 0, -0.025, 0.0115, duplicate(iron));
      track(0, 0.005, 0.0115, 0.015, duplicate(iron));
      track(0.005, 0.055, 0.015, 0.015, duplicate(rail));
      track(0.055, 0.09, 0.015, 0.012, duplicate(iron));
    }
    strip(-1.65, -1.65, -0.024, 0.119, duplicate(edging));
    strip(-1.65, -1.485, 0.119, 0.119, duplicate(edging));
    strip(-1.485, -1.485, 0.119, 0.012, duplicate(edging));
    strip(1.35, 1.35, 0.012, 0.114, duplicate(edging));
    strip(1.35, 1.54, 0.114, 0.114, duplicate(edging));
    strip(1.54, 1.54, 0.114, roadEdge, duplicate(edging));
    pavingCap(
      a.p.add(a.n.scale(1.54)).add(Z.scale(roadEdge)),
      a.p.add(a.n.scale(width)).add(Z.scale(roadEdge)),
      b.p.add(b.n.scale(end)).add(Z.scale(roadEdge)),
      b.p.add(b.n.scale(1.54)).add(Z.scale(roadEdge)),
      duplicate(roadbed),
    );
    let split = (w) => {
      return 4.986 + (w - 8.4) * (2.484 / 3.7);
    };
    if ((Math.trunc((j - 1) / cuts) + 1) % 4 < 2) {
      strip(split(width) - 0.056, split(width) + 0.056, 0.0037, 0.0037, new M(0xe1ddd7), split(end) - split(width));
    }
    const open = side<0 ? Math.abs((a.p.y+b.p.y)*.5+187.69)<3.91 : Math.abs((a.p.y+a.n.y*width+b.p.y+b.n.y*end)*.5+192)<=4.3;
    if (!open) {
      strip(width, width, roadEdge, 0.145, duplicate(edging), end - width);
      strip(width, width + 2.15, 0.145, 0.145, duplicate(pavers), end - width);
      strip(width + 2.15, width + 2.15, 0.145, -0.015, duplicate(edging), end - width);
    }
    a = b;
    width = end;
  }
}

// The red reservations and white diamonds lie beyond the crosswalks,
// on the approach to each island. Stop the paint at both working edges
// of every flange groove. The gauge is measured between the inner faces.
export const trackGauge = 1.495;

// The red reservations and white diamonds lie beyond the crosswalks,
// on the approach to each island. Stop the paint at both working edges
// of every flange groove. The gauge is measured between the inner faces.
export const trackCentre = 1.65;

export const redLength = 8.78;

export function paintOrigin(side) {
  return side < 0 ? 12.6 : -9.5;
}

export function reservation(r, side) {
  group('Spadina / transit-only diamonds');
  let entry = paintOrigin(side);
  let point = (x, t, h = 0.01386) => {
    return new V(x, entry - side * t, h);
  };
  let chalk = (i) => {
    return i % 3 ? 0xefdbc1 : 0xe9d7c4;
  };
  for (let lane of [-1, 1]) {
    let axis = spadina + trackCentre * lane;
    if (lane == side) {
      for (let [l, h] of [
        [-0.65, 0.65],
        [-0.872, -1.42],
        [0.873, 1.306],
      ]) {
        pavingCap(
          point(axis + l, 0.385),
          point(axis + h, 0.385),
          point(axis + h, 0.72),
          point(axis + l, 0.72),
          new M(0xf7e9cf),
        );
      }
    }
    for (let s of [-1, 1]) {
      for (let k of [-1, 1]) {
        let at = (t, d) => {
          return point(axis + d * k, 4.633 + t * s);
        };
        let stroke = (a, b, inside, outside, hi, end) => {
          let c = 0.5 * (a + b),
            q = r.get(-0.007, 0.007),
            t = r.get(-0.011, 0.011);
          let x = at(a, inside),
            y = at(a, outside),
            u = at(c, 0.5 * (outside + end) + q),
            v = at(c, 0.5 * (inside + hi) + t);
          pavingCap(x.clone(), y.clone(), u.clone(), v.clone(), new M(chalk(r.bits() | 0)));
          pavingCap(v.clone(), u.clone(), at(b, end), at(b, hi), new M(chalk(r.bits() | 0)));
        };
        stroke(0.043, 0.764, 0.199, 0.318, 0.182, 0.297);
        stroke(0.858, 1.59, 0.149, 0.273, 0.113, 0.246);
        stroke(1.693, 1.982, 0.094, 0.232, 0.069, 0.211);
        stroke(2.075, 2.419, 0.036, 0.198, 0, 0.137);
        wedge(at(2.419, 0), at(2.419, 0.137), at(3.158, 0), new M(0xf2e5d4));
      }
    }
  }
  for (let j = 0; j < 873; j++) {
    let x = r.get(-2.985, 2.985),
      t = r.get(0.014, redLength - 0.012);
    let d = Math.abs(Math.abs(x) - trackCentre),
      gap = Math.abs(d - trackGauge * 0.5);
    if (gap < 0.164 || Math.abs(t - Math.round(t / (redLength / 4)) * (redLength / 4)) < 0.013) {
      continue;
    }
    let edge = gap < 0.245 || Math.min(t, redLength - t) < 0.144;
    let c = edge
      ? r.choose([0xb07c63, 0x8c5641, 0x813e30, 0x625045])
      : r.choose([0xa24037, 0x973b38, 0x814037, 0x663129, 0x8a393b, 0xd94e54, 0x8b5148]);
    if (j % 13 == 0) {
      c = 0x402d29;
    }
    chip(
      r,
      point(x + spadina, t, 0.01355),
      r.get(0.0034, edge ? 0.024 : 0.021),
      r.get(0.001, 0.002),
      new M(c),
      4,
      r.get(0.34, 0.92),
    );
  }
}

export function tracks() {
  group('Spadina / grooved steel rails and runoff');
  let r = new pavingRandom(743317);
  class Profile {
    constructor(u = 0, z = 0, material = new M()) {
      this.u = u;
      this.z = z;
      this.material = material;
    }
  }
  let head = new M(0xaeaaa7, 0.148),
    iron = new M(0x6b574a, 0.061),
    joint = new M(0x4b3d34),
    slot = new M(0x2b231e);
  let half = trackGauge * 0.5;
  let profile = [
    new Profile(-0.082, 0.012, duplicate(joint)),
    new Profile(-0.06, 0.011, duplicate(joint)),
    new Profile(-0.052, 0.013, duplicate(iron)),
    new Profile(-0.04, 0.013, duplicate(iron)),
    new Profile(-0.034, 0.009, duplicate(iron)),
    new Profile(-0.034, -0.025, duplicate(iron)),
    new Profile(0, -0.025, duplicate(slot)),
    new Profile(0, 0.0115, duplicate(iron)),
    new Profile(0.005, 0.0145, duplicate(head)),
    new Profile(0.021, 0.015, duplicate(head)),
    new Profile(0.039, 0.0149, duplicate(head)),
    new Profile(0.055, 0.0145, duplicate(head)),
    new Profile(0.062, 0.01, duplicate(iron)),
    new Profile(0.068, 0.009, duplicate(joint)),
    new Profile(0.09, 0.012, duplicate(joint)),
  ];
  let deck = (lo, hi, left, right) => {
    let course = (a, b, red) => {
      let near = Math.abs(a) < 55;
      let cut = b - 0.0106;
      let bed = tile('bed', 4, shade(near ? 0xdabfa3 : 0xe0d3c6, r.get(0.971, 1.024)));
      let oxidized = tile('bed', 4, r.choose([0xb69275, 0xc09877, 0xbc9674, 0xbe936f]));
      let tint = tile('sidewalk', 2.1, shade(0xf85861, r.get(0.946, 1.04)));
      let point = (x, y, h) => {
        return new V(x, y, h);
      };
      let outerLeft = left ? 0.086 : 0,
        outerRight = right ? 0.089 : 0;
      if (near && left) {
        pavingLevel(lo, lo + outerLeft, a, cut, 0.012, duplicate(oxidized));
      }
      if (near && right) {
        pavingLevel(hi - outerRight, hi, a, cut, 0.012, duplicate(oxidized));
      }
      let l = lo + (near ? outerLeft : 0),
        h = hi - (near ? outerRight : 0);
      if (red) {
        let oldL = l + 0.004,
          oldR = h - 0.004,
          oldY = a;
        for (let j = 1; j <= 15; j++) {
          let y = a + ((cut - a) * j) / 15;
          let x = l + r.get(0, 0.014),
            w = h - r.get(0, 0.014);
          pavingCap(
            point(oldL, oldY, 0.0131),
            point(oldR, oldY, 0.0131),
            point(w, y, 0.0131),
            point(x, y, 0.0131),
            tint,
          );
          if (oldL > l || x > l) {
            pavingCap(
              point(l, oldY, 0.012),
              point(oldL, oldY, 0.0131),
              point(x, y, 0.0131),
              point(l, y, 0.012),
              duplicate(oxidized),
            );
          }
          if (oldR < h || w < h) {
            pavingCap(
              point(oldR, oldY, 0.0131),
              point(h, oldY, 0.012),
              point(h, y, 0.012),
              point(w, y, 0.0131),
              duplicate(oxidized),
            );
          }
          oldL = x;
          oldR = w;
          oldY = y;
        }
      } else {
        pavingLevel(l, h, a, cut, 0.012, duplicate(bed));
        if (near) {
          for (let x of [l, h]) {
            if (x == lo || x == hi) {
              continue;
            }
            rib(new V(x, a, 0.01278), new V(x, cut, 0.01278), 0.0039, new M(0x655041));
          }
        }
      }
      pavingLevel(lo, hi, cut, b, 0.008, new M(0x635044));
      face(new V(lo, cut, 0.005), X.scale(hi - lo), Z.scale(red ? 0.0081 : 0.007), new M(0x897565));
      face(new V(lo, a, 0.005), X.scale(hi - lo), Z.scale(red ? 0.0081 : 0.007), new M(0x827566));
    };
    let zone = (start, end, count, red) => {
      for (let j = 0; j < count; j++) {
        course(start + ((end - start) * j) / count, start + ((end - start) * (j + 1)) / count, red);
      }
    };
    let a = paintOrigin(1),
      b = paintOrigin(-1);
    zone(-88, -54, 9, false);
    zone(-54, a - redLength, 14, false);
    zone(a - redLength, a, 4, true);
    zone(a, b, 8, false);
    zone(b, b + redLength, 4, true);
    zone(b + redLength, 55, 14, false);
    zone(55,harbordStart,46,false);
    pavingCap(new V(lo,harbordStart,.012),new V(hi,harbordStart,.012),
      new V(hi,harbordEnd,.179),new V(lo,harbordEnd,.179),tile('bed',4,0xe0d3c6));
  };
  let start = spadina - 3;
  for (let centre of [spadina - trackCentre, spadina + trackCentre]) {
    for (let side of [-1, 1]) {
      let x = centre + side * half;
      deck(start, x - (side < 0 ? 0.09 : 0.082), start > spadina - 2.99, true);
      start = x + (side < 0 ? 0.082 : 0.09);
      let p = (a, y) => {
        return new V(x + side * a.u, y, harbordGrade(y,a.z));
      };
      for (let i = -4; i < 10; i++) {
        const y=i===9?harbordStart:i*20-8;
        const end=i===9?harbordEnd:Math.min(y+20,harbordStart);
        for (let j = 1; j < profile.length; j++) {
          let a = profile[j - 1],
            b = profile[j];
          pavingCap(p(a, y), p(b, y), p(b,end), p(a,end), duplicate(b.material));
        }
      }
      for (let i = 0; i < 791; i++) {
        let y = r.get(-49, 52);
        let inside = i % 4 == 1;
        let dx = inside ? r.get(-0.026, -0.007) : r.get(0.095, 0.168) * (i % 2 ? 1 : -1);
        let q = new V(x + side * dx, y, inside ? -0.025 : 0.012);
        let c = inside
          ? r.choose([0x573d2a, 0x554231, 0x8c653d, 0x775740])
          : r.choose([0x8f6c57, 0xa38870, 0x866a54, 0xa07450, 0x644938]);
        chip(
          r,
          q.clone(),
          r.get(0.0024, inside ? 0.0067 : 0.012),
          r.get(0.001, inside ? 0.0061 : 0.0027),
          new M(c),
          4,
          0.68,
        );
      }
    }
  }
  deck(start, spadina + 3, true, false);
  for (let side of [-1, 1]) {
    face(new V(spadina + side * 3, -88, 0.001), Y.scale(harbordStart+88), Z.scale(0.011), new M(0x4b4643));
  }
  for (let y of [-7, 10.1]) {
    let paint = (x0, x1, t0, t1) => {
      if (x1 - x0 < 0.015) {
        return;
      }
      pavingLevel(spadina + x0, spadina + x1, y + t0, y + t1, 0.0136, new M(0xd5c8b0));
    };
    for (let j = -2; j <= 2; j++) {
      let x = j * 1.16,
        l = x - 0.291,
        h = x + 0.291;
      let centre = x < 0 ? -trackCentre : trackCentre;
      let rail = centre + (x < centre ? -1 : 1) * half;
      paint(l, Math.min(h, rail - 0.094), -1.5, 1.5);
      paint(Math.max(l, rail + 0.094), h, -1.5, 1.5);
    }
    for (let t of [-1.61, 1.5]) {
      let last = -3;
      for (let x of [-trackCentre - half, -trackCentre + half, trackCentre - half, trackCentre + half]) {
        paint(last, x - 0.094, t, t + 0.11);
        last = x + 0.094;
      }
      paint(last, 3, t, t + 0.11);
    }
  }
  for (let s of [-1, 1]) {
    reservation(r, s);
  }
}

export function platform(side) {
  group('Spadina / boarding ramp and kerb');
  let r = new pavingRandom((56019 + side * 133) >>> 0);
  let end = side < 0 ? 12.6 : -9.5;
  let at = (u, t, dz = 0) => {
    return new V(spadina + side * u, end - side * t, 0.014 + 0.161 * unit(t / 2.3) + dz);
  };
  let top = (x, y, a, b, m, h = 0) => {
    pavingCap(at(x, a, h), at(y, a, h), at(y, b, h), at(x, b, h), m);
  };
  let cast = tile('sidewalk', 2.1, 0xe5e6ea),
    capstone = tile('sidewalk', 2.1, 0xf5f3f1);
  let edging = tile('curb', 2.4, 0xb9aea5);
  top(3, 5.34, 2.3, 38.2, new M(0x665d55), -0.0042);
  top(3, 5.34, 0, 2.3, new M(0x7c7367), -0.0038);
  for (let j = -1; j < 20; j++) {
    let a = j < 0 ? 0 : 2.3 + boardingCourse * j,
      b = 2.3 + boardingCourse * (j + 1);
    for (let u of [3, 5.34]) {
      let p = at(u, a),
        q = at(u, b);
      let lp = new V(p.x, p.y, 0.0005),
        lq = new V(q.x, q.y, 0.0005);
      let h = j < 0 ? 0 : 0.006;
      if (u > 5) {
        let k = j < 0 ? 0.009 : 0.067;
        quad(lp.clone(), lq.clone(), q.sub(Z.scale(k)), p.sub(Z.scale(k)), duplicate(edging));
        quad(
          p.sub(Z.scale(k)),
          q.sub(Z.scale(k)),
          q.sub(Z.scale(h)),
          p.sub(Z.scale(h)),
          new M(r.choose([0xc78027, 0xd68a21, 0xce8929, 0xbd7c27])),
        );
      } else {
        quad(
          lp.clone(),
          lq.clone(),
          q.sub(Z.scale(h)),
          p.sub(Z.scale(h)),
          tile('curb', 2.1, r.choose([0xd5c6b9, 0xcabfb6, 0xd0c4b6])),
        );
      }
    }
  }
  for (let t of [0, 38.2]) {
    let p = at(3, t),
      q = at(5.34, t);
    quad(new V(p.x, p.y, 0), new V(q.x, q.y, 0), q.clone(), p.clone(), duplicate(edging));
  }
  top(3, 3.282, 0, 2.294, tile('sidewalk', 2.1, 0xfc4654));
  top(3.29, 3.414, 0, 2.294, duplicate(capstone));
  top(3.419, 4.892, 0, 0.086, duplicate(cast));
  top(4.901, 5.288, 0, 2.294, duplicate(cast));
  let warning = (a, b) => {
    for (let k = 0; k < 3; k++) {
      let u = 3.419 + k * 0.492;
      top(u, u + 0.488, a, b, tile('sidewalk', 2.1, 0xffdc65));
    }
  };
  for (let t of [0.09, 1.465]) {
    for (let j = 0; j < 3; j++) {
      let a = t + 0.047 * j;
      warning(a, a + 0.036);
      top(3.419, 4.89, a + 0.036, a + 0.047, new M(0x675744), -0.0028);
    }
  }
  warning(0.231, 1.465);
  top(3.419, 4.892, 1.606, 2.294, duplicate(cast));
  top(5.288, 5.34, 0, 2.3, new M(0xe49b31));
  for (let t of [0.08, 0.69, 1.38, 1.94]) {
    rib(at(4.901, t, 0.00083), at(5.288, t, 0.00083), 0.0061, new M(0x6a5f55));
  }
  for (let j = 0; j < 119; j++) {
    let u = r.get(3.028, 5.321),
      t = r.get(0.073, 2.277);
    if (Math.abs(u - 3.41) < 0.016 || Math.abs(u - 3.63) < 0.016 || (t - 0.636) % 0.553 > 0.53) {
      continue;
    }
    chip(
      r,
      at(u, t),
      r.get(0.003, 0.014),
      r.get(0.00092, 0.0023),
      new M(r.choose([0x887961, 0x625343, 0x514b42, 0x998d7a, 0xb4a99a])),
      5,
      0.61,
    );
  }
  let fitting = (x, t, radius, color) => {
    let p = at(x, t);
    let start = scene.v.length;
    utilityLid(p.clone(), radius, color, r.get(-PI, PI));
    if (t > 2.3) {
      return;
    }
    for (let k = start; k < scene.v.length; k++) {
      let n = scene.v[k].n.clone();
      scene.v[k].p.z -= 0.07 * side * (scene.v[k].p.y - p.y);
      scene.v[k].n = new V(n.x, n.y + side * 0.07 * n.z, n.z).unit();
    }
  };
  fitting(4.328, 1.925, 0.135, 0x564f49);
  fitting(4.331, 2.786, 0.208, 0x644537);
  for (let j = 0; j < 4; j++) {
    let a = 2.3 + boardingCourse * j;
    let b = Math.min(redLength, a + boardingCourse) - 0.011;
    if (b <= a + 0.011) {
      break;
    }
    top(3.012, 3.296, a + 0.011, b, tile('sidewalk', 2.1, 0xf35360), 0.00082);
    for (let k = 0; k < 43; k++) {
      let p = at(r.get(3.022, 3.29), r.get(a + 0.02, b - 0.021), 0.00086);
      chip(
        r,
        p.clone(),
        r.get(0.0031, 0.0116),
        0.0013,
        new M(r.choose([0xc34848, 0xb33437, 0xb78d79, 0x993c39, 0x733733])),
        5,
        0.67,
      );
    }
  }
  let stain = (p, size, stretch, tint, height) => {
    let angle = r.get(-PI, PI);
    let u = X.scale(Math.cos(angle)).add(Y.scale(Math.sin(angle))),
      w = Z.cross(u).scale(stretch);
    let first = new V(),
      last = new V();
    for (let i = 0; i <= 11; i++) {
      let t = ((i + r.get(-0.18, 0.18)) * 2 * PI) / 11;
      let q =
        i == 11
          ? first.clone()
          : p
              .add(
                u
                  .scale(Math.cos(t))
                  .add(w.scale(Math.sin(t)))
                  .scale(size * r.get(0.67, 1.09)),
              )
              .add(Z.scale(0.00027));
      if (i) {
        wedge(p.add(Z.scale(height)), last.clone(), q.clone(), new M(shade(tint, r.get(0.936, 1.062))));
      } else {
        first = q;
      }
      last = q;
    }
  };
  for (let j = 0; j < 192; j++) {
    let near = j < 101;
    let u = near ? r.get(3.079, 3.21) : r.get(3.72, 5.18);
    let t = r.get(2.41, 38.09),
      offset = (t - 2.3) % (near ? boardingCourse : boardingCourse / 3);
    if (Math.min(offset, (near ? boardingCourse : boardingCourse / 3) - offset) < 0.074) {
      continue;
    }
    let radius = r.get(0.007, 0.037);
    let tint = near
      ? r.choose([0x5b4e3e, 0x574b3f, 0x786b5c, 0x937d6f, 0x4b4139])
      : r.choose([0x907f73, 0xa19283, 0x5d524b, 0x736960, 0x443c34, 0x504a45]);
    stain(at(u, t), radius, r.get(0.59, 0.96), tint, r.get(0.00063, 0.0024));
    if (near && j % 3 == 1) {
      stain(at(u - 0.041, t + 0.018), radius * 0.54, 0.59, shade(tint, 1.19), 0.00079);
    }
  }
  let scribble = (t, size, ink, motif) => {
    let put = (u, d) => {
      return at(3.043 + u * 0.314, t + d * size, 0.00048 + r.get(0, 0.00042));
    };
    let line = (p, q, w, tilt = 1) => {
      let n = Z.cross(q.sub(p)).unit().scale(w);
      pavingCap(p.sub(n), p.add(n), q.add(n.scale(tilt)), q.sub(n.scale(tilt)), new M(shade(ink, r.get(0.851, 1.155))));
    };
    let curve = (width, nodes) => {
      let last = new V();
      let count = 0;
      for (let [u, v] of nodes) {
        let a = put(u, v);
        if (count++) {
          line(last.clone(), a.clone(), width * r.get(0.81, 1.13), count == nodes.length ? 0.48 : 1);
        }
        last = a;
      }
    };
    if (motif == 0) {
      curve(0.0088, [
        [0.18, 0.002],
        [0.12, 0.036],
        [0.43, 0.09],
        [0.86, 0.114],
        [0.1, 0.093],
        [0.22, 0.15],
      ]);
      curve(0.0105, [
        [0.02, 0.127],
        [0.18, 0.116],
        [0.72, 0.213],
        [0.88, 0.179],
        [0.58, 0.143],
        [0.13, 0.224],
      ]);
      curve(0.0081, [
        [0.22, 0.21],
        [0.4, 0.24],
        [0.83, 0.279],
        [0.01, 0.265],
        [0.29, 0.315],
        [0.92, 0.355],
      ]);
      curve(0.0137, [
        [0.11, 0.36],
        [0.28, 0.318],
        [0.94, 0.398],
        [0.81, 0.44],
        [0.08, 0.355],
        [0.26, 0.483],
      ]);
      curve(0.0086, [
        [0.17, 0.406],
        [0.7, 0.35],
        [0.61, 0.447],
        [0.45, 0.391],
        [0.36, 0.365],
      ]);
      curve(0.0084, [
        [0.17, 0.53],
        [0.51, 0.47],
        [1, 0.559],
        [0.62, 0.56],
        [0.1, 0.496],
      ]);
      curve(0.0071, [
        [0.66, 0.5],
        [0.36, 0.58],
        [0.08, 0.564],
        [0.07, 0.693],
      ]);
      curve(0.0096, [
        [0.21, 0.778],
        [0.04, 0.64],
        [0.26, 0.632],
        [0.67, 0.784],
        [0.78, 0.682],
        [0.04, 0.617],
      ]);
      curve(0.0078, [
        [0.29, 0.72],
        [0.84, 0.743],
        [0.17, 0.804],
        [0.36, 0.796],
        [0.72, 0.851],
        [0.82, 0.861],
      ]);
      curve(0.0122, [
        [0.13, 0.835],
        [0.78, 0.964],
        [0.67, 0.919],
        [0.21, 0.882],
        [0.11, 0.927],
        [0.14, 0.966],
      ]);
      curve(0.0054, [
        [0.93, 0.15],
        [0.98, 0.38],
        [0.9, 0.63],
        [0.842, 0.702],
      ]);
    } else {
      if (motif == 1) {
        let last = new V();
        for (let j = 0; j < 74; j++) {
          let u = j / 73,
            phi = 23 * u + 0.17;
          let p = put(
            0.455 + 0.34 * Math.sin(phi) - 0.09 * Math.sin(2 * phi + 0.6),
            0.04 + u * 0.91 + 0.097 * Math.cos(phi * 1.12),
          );
          if (j && j != 22 && j != 68) {
            line(last.clone(), p.clone(), r.get(0.0049, 0.0071));
          }
          last = p;
        }
        curve(0.0054, [
          [0.36, 0.101],
          [0.23, 0.22],
          [0.19, 0.416],
          [0.23, 0.708],
          [0.58, 0.82],
        ]);
        curve(0.0085, [
          [0.49, 0.126],
          [0.63, 0.182],
          [0.39, 0.322],
          [0.51, 0.409],
        ]);
        curve(0.0065, [
          [0.48, 0.368],
          [0.93, 0.617],
          [0.9, 0.821],
          [0.83, 0.654],
          [0.41, 0.51],
        ]);
      } else {
        if (motif == 2) {
          curve(0.031, [
            [0.32, 0.08],
            [0.12, 0.138],
            [0.22, 0.259],
            [0.388, 0.403],
            [0.32, 0.527],
            [0.47, 0.611],
            [0.35, 0.746],
          ]);
          curve(0.036, [
            [0.41, 0.281],
            [0.394, 0.485],
            [0.53, 0.585],
            [0.451, 0.411],
            [0.25, 0.302],
          ]);
          curve(0.016, [
            [0.025, 0.244],
            [0.131, 0.349],
            [0.74, 0.449],
            [0.86, 0.562],
            [0.82, 0.655],
          ]);
          curve(0.027, [
            [0.08, 0.872],
            [0.13, 0.817],
            [0.17, 0.723],
            [0.22, 0.806],
            [0.32, 0.83],
            [0.28, 0.914],
            [0.17, 0.806],
          ]);
          curve(0.013, [
            [0.72, 0.717],
            [0.426, 0.562],
            [0.337, 0.634],
            [0.29, 0.81],
          ]);
          curve(0.009, [
            [0.108, 0.856],
            [0.09, 0.93],
            [0.29, 0.968],
            [0.41, 0.918],
          ]);
          curve(0.012, [
            [0.683, 0.41],
            [0.82, 0.407],
            [0.86, 0.354],
            [0.79, 0.31],
          ]);
          for (let i = 0; i < 61; i++) {
            let p = put(r.get(0.113, 0.811), r.get(0.29, 0.812));
            p.z += 0.00045;
            stain(p.clone(), r.get(0.0029, 0.0052), 0.618, r.choose([0x9e928a, 0xb3a497, 0xd6bfae]), 0.00034);
          }
        } else {
          curve(0.012, [
            [0.426, 0.073],
            [0.097, 0.032],
            [0.62, 0.224],
            [0.71, 0.178],
            [0.635, 0.108],
            [0.251, 0.12],
          ]);
          curve(0.014, [
            [0.844, 0.08],
            [0.257, 0.318],
            [0.11, 0.288],
            [0.53, 0.208],
          ]);
          curve(0.0095, [
            [0.187, 0.288],
            [0.26, 0.361],
            [0.832, 0.426],
            [0.495, 0.413],
            [0.28, 0.474],
            [0.642, 0.517],
          ]);
          curve(0.011, [
            [0.2, 0.341],
            [0.185, 0.524],
            [0.742, 0.744],
            [0.687, 0.569],
            [0.553, 0.499],
            [0.21, 0.597],
          ]);
          curve(0.012, [
            [0.173, 0.652],
            [0.47, 0.753],
            [0.38, 0.858],
            [0.24, 0.806],
            [0.092, 0.664],
          ]);
          curve(0.009, [
            [0.62, 0.692],
            [0.74, 0.972],
            [0.26, 0.904],
            [0.15, 0.831],
            [0.21, 0.893],
          ]);
        }
      }
    }
  };
  for (let j of [4, 6, 9, 10, 14]) {
    if ((j == 9 && side > 0) || (j == 4 && side < 0)) {
      continue;
    }
    let base = 2.3 + boardingCourse * j;
    let motif = j == 4 ? 3 : j == 6 ? 0 : j == 9 ? 1 : j == 10 ? 2 : side > 0 ? 1 : 3;
    let ink = motif == 2 ? 0x353335 : r.choose([0x514b46, 0x49423e, 0x393637, 0x59565a]);
    scribble(base + r.get(0.18, 0.45), motif == 2 ? 0.92 : r.get(0.56, 0.81), ink, motif);
  }
  for (let sign of [-1, 1]) {
    let y1 = sign < 0 ? -88 : 12.6,
      y2 = sign < 0 ? -9.5 : harbordStart;
    if (side < 0 && sign > 0) {
      y1 = 50.8;
    }
    if (side > 0 && sign < 0) {
      y2 = -47.7;
    }
    B(spadina + side * 3, y1, 0, spadina + side * 3.19, y2, 0.114, tile('curb', 2.4));
  }
}

// Slotted cast-iron tree collars. The bars span real openings down to
// gravel. Split the inner rails at the centre seam of the casting.
export function spadinaWell(r, site, left, right, south, north) {
  let x = site.x,
    y = site.y,
    mid = 0.5 * (left + right);
  let offset = clamp(x - mid, -0.062, 0.062);
  let west = mid - 0.284 + offset,
    east = mid + 0.284 + offset;
  let a = south + 0.294,
    b = north - 0.294;
  let soil = (u, t) => {
    let rad = Math.hypot(u - x, t - y);
    return new V(u, t, 0.073 + 0.065 * pulse(rad / 0.241));
  };
  let prev = Array.from({ length: 13 }, () => new V()),
    cur = Array.from({ length: 13 }, () => new V());
  for (let i = 0; i <= 10; i++) {
    for (let j = 0; j <= 12; j++) {
      let p = soil(left + ((right - left) * i) / 10, south + ((north - south) * j) / 12);
      p.z += r.get(-0.006, 0.006) * unit(Math.hypot(p.x - x, p.y - y) / 0.263);
      cur[j] = p;
      if (i && j) {
        pavingCap(
          prev[j - 1].clone(),
          cur[j - 1].clone(),
          cur[j].clone(),
          prev[j].clone(),
          new M(shade(0x534338, r.get(0.83, 1.17)), -0.693),
        );
      }
    }
    copyRows(cur, 13, prev);
  }
  for (let j = 0; j < 167; j++) {
    let u = r.get(west + 0.009, east - 0.009),
      t = r.get(a + 0.013, b - 0.013);
    if (Math.hypot(u - x, t - y) < site.radius * 0.97) {
      continue;
    }
    chip(
      r,
      soil(u, t),
      r.get(0.008, 0.028),
      r.get(0.0029, 0.011),
      new M(r.choose([0x776553, 0x5e4f41, 0x695240, 0x988166, 0xae9f8c, 0x423926]), -0.693),
      4,
      r.get(0.33, 0.98),
    );
  }
  let foundation = new M(0x482f21, 0.061);
  let iron = (x0, x1, y0, y1, border) => {
    let hue = r.choose([0x925639, 0x815139, 0x7b4832, 0x965c3e, 0x774934, 0x845037]);
    let facing = new M(shade(hue, r.get(0.918, 1.073)), 0.061);
    let z = 0.145 + r.get(-0.00076, 0.00086);
    pavingLevel(x0, x1, y0, y1, z, duplicate(facing));
    if (border) {
      for (let u of [x0, x1]) {
        face(new V(u, y0, 0.068), Y.scale(y1 - y0), Z.scale(z - 0.068), duplicate(foundation));
      }
    }
    for (let t of [y0, y1]) {
      face(
        new V(x0, t, border ? 0.068 : 0.119),
        X.scale(x1 - x0),
        Z.scale(z - (border ? 0.068 : 0.119)),
        new M(shade(hue, 0.71), 0.061),
      );
    }
  };
  for (let [i, j] of [
    [left, left + 0.023],
    [west - 0.019, west],
    [east, east + 0.019],
    [right - 0.023, right],
  ]) {
    iron(i, j, south, north, true);
  }
  for (let t of [south, north - 0.018]) {
    iron(left + 0.023, right - 0.023, t, t + 0.018, true);
  }
  for (let t of [a - 0.018, b]) {
    iron(west, east, t, t + 0.018, true);
  }
  for (let t of [south + 0.018, b + 0.018]) {
    iron(mid - 0.009, mid + 0.009, t, t + 0.258, true);
  }
  for (let j = 0; j < 40; j++) {
    let t = south + 0.02 + (j * (north - south - 0.04)) / 40;
    let end = t + (north - south - 0.04) / 40 - 0.0128;
    iron(left + 0.023, west - 0.019, t, end, false);
    iron(east + 0.019, right - 0.023, t, end, false);
    if (t > a - 0.045 && t < b + 0.017) {
      continue;
    }
    iron(west, mid - 0.009, t, end, false);
    iron(mid + 0.009, east, t, end, false);
  }
}

export function spadinaWalk(r, dir) {
  let edge = spadina + dir * spadinaHalf,
    aside = edge + dir * 2.25;
  let limit = dir < 0 ? _west.limit : _east.limit;
  if (dir > 0) {
    B(aside - 0.004, _axis(aside) + limit - 0.009, 0.056, 161.006, 14.994, 0.123, new M(0x68783e, -0.693));
    B(aside - 0.004, -8.556, 0.054, 161.006, _axis(aside) - limit + 0.009, 0.13, tile('sidewalk', 2.1, 0xb8b5ad));
  }
  for (let side of [-1, 1]) {
    let start = _axis(edge) + side * limit,
      end = side > 0 ? harbordEnd : -88;
    let wells = [];
    if (dir > 0) {
      for (let site of sites()) {
        if (
          site.x < edge + 0.23 ||
          site.x > edge + 1.184 ||
          side * site.y <= side * start + 1 ||
          side * site.y >= side * end - 1
        ) {
          continue;
        }
        wells.push(site);
      }
    }
    wells.sort(
      compare((a, b) => {
        return (a.y - b.y) * side < 0;
      }),
    );
    let panel = (a, b) => {
      let n = Math.max(1, Math.trunc(Math.round(Math.abs(b - a) / 1.852)));
      for (let i = 0; i < n; i++) {
        let y = a + ((b - a) * i) / n,
          w = a + ((b - a) * (i + 1)) / n;
        // Classic Ave has a dropped opening on the east walk. Clamp the
        // bordering panels at the two measured edges. Keep RNG consumption
        // identical outside this bay, including at a skipped pair of slabs.
        if(dir>0 && side>0 && w>103.27 && y<107.59){
          if(y<103.27)w=103.27;
          else if(w>107.59)y=107.59;
          else {r.choose([0,1,2]);r.choose([0,1,2]);continue;}
        }
        let point = (d, t) => {
          let x = edge + dir * d;
          if (t == end && side < 0) {
            x = edge + dir * d * (2.15 / 2.25);
          }
          if (t == start) {
            t += _axis(x) - _axis(edge);
          }
          return new V(x,t,t>harbordStart ? .145+.054*(t-harbordStart)/(harbordEnd-harbordStart):.145);
        };
        let curb = tile('curb', 2.24, 0xc6bbb1);
        let p = point(0, y),
          q = point(0, w);
        quad(p.sub(Z.scale(0.17)), q.sub(Z.scale(0.17)), q.clone(), p.clone(), duplicate(curb));
        pavingCap(p.clone(), point(0.153, y), point(0.153, w), q.clone(), duplicate(curb));
        for (let u of [0.153, 1.231]) {
          let v = u == 0.153 ? 1.231 : 2.25;
          let cast = tile('sidewalk', 2.1, r.choose([0xedebe9, 0xece8e1, 0xf5f2ef, 0xf0eee8]));
          let a = point(u, y),
            b = point(v, y),
            c = point(v, w),
            d = point(u, w);
          pavingCap(a.clone(), b.clone(), c.clone(), d.clone(), duplicate(cast));
          if (Math.abs(y) < 81) {
            rib(a.add(Z.scale(0.00089)), b.add(Z.scale(0.00089)), 0.0043, new M(0x726654));
            rib(a.add(Z.scale(0.00089)), d.add(Z.scale(0.00089)), 0.0039, new M(0x827667));
          }
        }
        if (Math.abs(y) < 49) {
          for (let k = 0; k < 27; k++) {
            let p = point(r.get(0.024, 2.216), r.get(y + side * 0.064, w - side * 0.064));
            chip(
              r,
              p.clone(),
              r.get(0.004, 0.016),
              r.get(0.00092, 0.0026),
              new M(r.choose([0x58493c, 0xb2a391, 0x695749, 0x978471, 0x736253])),
              4,
              r.get(0.37, 0.89),
            );
          }
        }
      }
    };
    let last = start;
    for (let site of wells) {
      let middle = clamp(site.x, edge + 0.681, edge + 0.784);
      let left = middle - 0.518,
        right = middle + 0.518,
        a = site.y - 0.777,
        b = site.y + 0.777;
      panel(last, side > 0 ? a : b);
      last = side > 0 ? b : a;
      face(new V(edge, a, -0.025), Y.scale(b - a), Z.scale(0.17), tile('curb', 2.1));
      pavingLevel(edge, left, a, b, 0.145, tile('curb', 2.1, 0xc6bbb1));
      pavingLevel(right, aside, a, b, 0.145, tile('sidewalk', 2.1, 0xf1edea));
      spadinaWell(r, site, left, right, a, b);
    }
    panel(last, end);
    let p = new V(aside, start + _axis(aside) - _axis(edge), 0.145);
    let q = new V(side < 0 ? aside - 0.1 * dir : aside, end, 0.145);
    const back=(a,b)=>quad(a.sub(Z.scale(.339)),b.sub(Z.scale(.339)),b.clone(),a.clone(),tile('curb',2.1,0x938579));
    if(dir>0&&side>0){
      back(p,new V(aside,103.27,.145));
      back(new V(aside,107.59,.145),q);
      for(const y of [103.27,107.59]){
        const a=new V(edge,y,.145),b=new V(aside,y,.145);
        back(y>105?a:b,y>105?b:a);
      }
    }else back(p,q);
  }
}

// Kerbside fatigue: separate islands of asphalt. Each irregular stone
// rises from a lower tar bed. A stop line crosses the surviving tops and
// breaks away at their edges. The surrounding carriageway has a real
// aperture, including the small chipped-out hole on the inner wheel line.
export const repairLeft = 5.466;

// Kerbside fatigue: separate islands of asphalt. Each irregular stone
// rises from a lower tar bed. A stop line crosses the surviving tops and
// breaks away at their edges. The surrounding carriageway has a real
// aperture, including the small chipped-out hole on the inner wheel line.
export const repairRight = 7.318;

export const repairStart = -0.72;

export const repairEnd = 1.618;

export function spadinaWear(r, side) {
  let l = repairLeft,
    h = repairRight,
    a = repairStart,
    b = repairEnd;
  let entry = paintOrigin(side);
  let at = (u, t, z) => {
    return new V(spadina + side * u, entry - side * t, z);
  };
  let bed = tile('road', 3.4, 0x98867a);
  pavingCap(at(l, a, -0.009), at(h, a, -0.009), at(h, b, -0.009), at(l, b, -0.009), new M(0x352e2a));
  let core = [];
  for (let k = 0; k < 292; k++) {
    let p = new V(r.get(l + 0.006, h - 0.006), r.get(a + 0.008, b - 0.008));
    if (k > 139) {
      if (k & 1) {
        p = new V(r.get(5.566, 6.492), r.get(-0.641, 0.204));
      } else {
        p = new V(r.get(6.217, 6.808), r.get(0.518, 1.384));
      }
    }
    let close = core.some((q) => {
      return q.sub(p).len() < 0.043;
    });
    if (!close) {
      core.push(p);
    }
  }

  let clip = (src, root, n) => {
    let signedD = (p) => {
      p = p.sub(root);
      return p.x * n.x + p.y * n.y;
    };
    let out = [];
    if (src.length < 3) {
      return out;
    }
    let prev = src[src.length - 1].clone();
    let d = signedD(prev.clone());
    for (let p of src) {
      let t = signedD(p.clone());
      if (Math.trunc(d > 0) != Math.trunc(t > 0)) {
        out.push(prev.add(p.sub(prev).scale(d / (d - t))));
      }
      if (t <= 0) {
        out.push(p);
      }
      d = t;
      prev = p;
    }
    return out;
  };
  let stop = side < 0 ? 0.08 : -0.01;
  for (let c of core) {
    let gouge = pulse((c.x - 5.896) / 0.154) * pulse((c.y + 0.294) / 0.145);
    let force =
      pulse((c.x - 5.858) / 0.476) * pulse((c.y + 0.2) / 0.59) +
      0.515 * pulse((c.x - 6.44) / 0.452) * pulse((c.y - 0.81) / 0.49);
    let edge = Math.min(c.x - l, h - c.x, c.y - a, b - c.y);
    force *= blend(0.038, 0.21, edge);
    let outer = edge < 0.08 || force < 0.079;
    let e = outer ? 0 : r.get(0.0018, 0.0079) * force;
    let z = outer ? roadEdge : roadEdge + r.get(-0.001, 0.0009) - 0.0016 * force - 0.0091 * gouge;
    let outline = [new V(l, a), new V(h, a), new V(h, b), new V(l, b)];
    for (let q of core) {
      let dist = q.sub(c).len();
      if (dist < 0.001 || dist > 0.879) {
        continue;
      }
      let n = q.sub(c);
      n.y *= 0.63;
      outline = clip(outline, c.add(q).scale(0.5).sub(n.unit().scale(e)), n.clone());
    }
    if (outline.length < 3) {
      continue;
    }
    let p = at(c.x, c.y, z + 0.00084 * force);
    let surface = tile('road', 3.4, shade(0xffffff, r.get(0.989, 1.009) - 0.164 * force - 0.28 * gouge));
    for (let u = 0; u < outline.length; u++) {
      let s = outline[u].clone(),
        t = outline[(u + 1) % outline.length].clone();
      if (s.sub(t).len() < 0.00043) {
        continue;
      }
      let v = at(s.x, s.y, z),
        w = at(t.x, t.y, z);
      wedge(p.clone(), v.clone(), w.clone(), duplicate(surface));
      if (e > 0) {
        quad(v.clone(), w.clone(), new V(w.x, w.y, -0.009), new V(v.x, v.y, -0.009), duplicate(bed));
        if (force > 0.42 && r.get() < 0.62) {
          let q = v.add(w.sub(v).scale(r.get(0.2, 0.79)));
          let d = r.get(0.0011, 0.0044);
          rib(
            q.add(Z.scale(0.0007)),
            q.add(p.sub(q).scale(r.get(0.17, 0.71))).add(Z.scale(0.00084)),
            d,
            new M(0x39312d),
          );
          for (let j = 0; j < 5; j++) {
            let gravel = q
              .add(w.sub(v).scale(r.get(-0.16, 0.18)))
              .add(new V(r.get(-0.011, 0.011), r.get(-0.011, 0.011), 0.0008));
            chip(
              r,
              gravel.clone(),
              r.get(0.0021, 0.011),
              r.get(0.0017, 0.0039),
              new M(r.choose([0x37312c, 0x564b3f, 0x6d6a63, 0x85827e, 0x393330])),
              4,
              0.68,
            );
          }
        }
      }
    }
    if (c.y > stop - 0.16 && c.y < stop + 0.47 && r.get() < 0.846 - 0.741 * force - 0.29 * Math.trunc(c.x < 6.02)) {
      let paint = clip(clip(outline, new V(0, stop), Y.scale(-1)), new V(0, stop + 0.31), Y.clone());
      let place = (t) => {
        return at(t.x, t.y, z + 0.00145);
      };
      for (let k = 2; k < paint.length; k++) {
        let x = place(paint[0].clone()),
          y = place(paint[k - 1].clone()),
          v = place(paint[k].clone());
        if (y.sub(x).cross(v.sub(x)).len() > 0.000001) {
          wedge(x.clone(), y.clone(), v.clone(), new M(r.choose([0xaaa295, 0xb5ac9c, 0xbab0a5])));
        }
      }
    }
    for (let k = 0; k < Math.trunc(force * 7.2); k++) {
      let off = new V(r.get(-0.017, 0.017), r.get(-0.015, 0.015), 0);
      chip(
        r,
        p.add(off),
        r.get(0.003, 0.017),
        r.get(0.0015, 0.0035),
        new M(r.choose([0x504940, 0x847e78, 0x4c4543, 0x413a38])),
        5,
        0.64,
      );
    }
  }
}

export function spadinaRoad(r, side) {
  let edge = spadina + side * spadinaHalf,
    entry = paintOrigin(side);
  let road = tile('road', 3.4),
    gutter = tile('road', 3.4, 0xe4dfdc);
  let outer = edge - side * 0.746,
    lip = edge - side * 0.082;
  let span = (u, t, a, b) => {
    pavingLevel(spadina + side * u, spadina + side * t, a, b, roadEdge, duplicate(road));
  };
  let y0 = entry - side * repairStart,
    y1 = entry - side * repairEnd;
  span(3, spadinaHalf - 0.746, -88, Math.min(y0, y1));
  span(3, repairLeft, Math.min(y0, y1), Math.max(y0, y1));
  span(repairRight, spadinaHalf - 0.746, Math.min(y0, y1), Math.max(y0, y1));
  span(3,spadinaHalf-.746,Math.max(y0,y1),harbordStart);
  const transition=(d,e,m)=>{
    const a=spadina+side*d,b=spadina+side*e;
    pavingCap(new V(a,harbordStart,roadEdge),new V(b,harbordStart,roadEdge),
      new V(b,harbordEnd,.179),new V(a,harbordEnd,.179),duplicate(m));
  };
  transition(3,spadinaHalf-.746,road);
  transition(spadinaHalf-.746,spadinaHalf,gutter);
  spadinaWear(r, side);
  pavingLevel(lip, edge, -88, harbordStart, roadEdge, duplicate(gutter));
  let last = -88;
  for (let y of [-10.102, 13.442]) {
    pavingLevel(outer, lip, last, y - 0.332, roadEdge, duplicate(gutter));
    cityGrate(new V(edge - side * 0.414, y, 0.00072), PI * side * 0.5);
    for (let sign of [-1, 1]) {
      let t = y + sign * 0.332;
      face(new V(outer, t, -0.022), X.scale(lip - outer), Z.scale(0.024), new M(0x554739));
      face(
        new V(edge - side * 0.414 + sign * 0.332, y - 0.332, -0.022),
        Y.scale(0.664),
        Z.scale(0.024),
        new M(0x554739),
      );
    }
    last = y + 0.332;
    for (let i = 0; i < 387; i++) {
      let a = r.get(-2.48, 2.91);
      let q = r.get();
      if (Math.abs(a) < 0.347) {
        continue;
      }
      let p = new V(edge - side * (0.013 + 0.601 * q * q * q), y + a, 0.0019);
      chip(
        r,
        p.clone(),
        r.get(0.003, 0.018),
        r.get(0.001, 0.006),
        new M(r.choose([0x716459, 0x5d483c, 0x875636, 0x735344, 0x4e433b, 0x433b33])),
        4,
        0.632,
      );
    }
  }
  pavingLevel(outer, lip, last, harbordStart, roadEdge, duplicate(gutter));
  let x = spadina + side * 5.34;
  for (let j = 0; j < 192; j++) {
    let u = (j * 38.2) / 192,
      w = ((j + 1) * 38.2) / 192 - 0.0025;
    if (r.get() < (j < 12 ? 0.19 : 0.017)) {
      continue;
    }
    let z = 0.00348,
      y = entry - side * u,
      t = entry - side * w;
    let ink = r.choose([0xe6952d, 0xe69b35, 0xd78e34, 0xdd963b]);
    pavingCap(
      new V(x, y, z),
      new V(x + side * r.get(0.086, 0.123), y, z),
      new V(x + side * r.get(0.081, 0.119), t, z),
      new V(x, t, z),
      new M(ink),
    );
  }
}

export function avenue() {
  let centre = spadina;
  let r = new pavingRandom(270623);
  for (let dir of [-1, 1]) {
    crescentRoad(dir);
    group('Spadina / carriageway and walkway');
    spadinaRoad(r, dir);
    spadinaWalk(r, dir);
  }
  tracks();
  for (let side of [-1, 1]) {
    platform(side);
    let x = spadina + side * 9.12;
    for (let y = -88; y < 192; y += 5.29) {
      if (y < -14.5 || y > 12.8) {
        const a=y,b=Math.min(192.84,y+2.84);
        for(const [l,t]of [[a,Math.min(b,harbordStart)],[Math.max(a,harbordStart),b]]){
          if(t<=l)continue;
          const point=(u,v)=>new V(x+u,v,harbordGrade(v,.0037));
          pavingCap(point(-.056,l),point(.056,l),point(.056,t),point(-.056,t),new M(0xe1ddd7));
        }
      }
    }
    let stop = side < 0 ? 12.68 : -9.8;
    marking(
      r,
      Math.min(centre + side * repairRight, centre + side * 12.76),
      Math.max(centre + side * repairRight, centre + side * 12.76),
      stop,
      stop + 0.31,
      0.0037,
      0.119,
    );
    for (let y of [-7, 10.1]) {
      let a = centre + side * 3.13,
        b = centre + side * 13.59;
      for (let t of [y - 1.61, y + 1.5]) {
        marking(r, Math.min(a, b), Math.max(a, b), t, t + 0.11, 0.0037, 0.12);
      }
      for (let k = 0; k < 8; k++) {
        let x = centre + side * (3.48 + k * 1.36);
        marking(r, x - 0.31, x + 0.31, y - 1.5, y + 1.5, 0.0037, 0.181);
      }
    }
  }
  for (let b of [_west, _east]) {
    let middle = b.start < 10 ? b.end - 2.83 : b.start + 2.83;
    for (let x of [middle - 1.56, middle + 1.44]) {
      for (let s of [-1, 1]) {
        for (let j = 0; j < 67; j++) {
          let t = (b.kerb * j) / 67,
            q = (b.kerb * (j + 1)) / 67;
          let p = (x, d) => {
            return _along(x, s * d, groundRoad(x, d, b) + 0.0018);
          };
          if (r.get() > 0.09) {
            pavingCap(p(x, t), p(x + 0.106, t), p(x + 0.106, q), p(x, q), new M(0xdfdbd2));
          }
        }
      }
    }
  }
}
