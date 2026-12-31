import { inlays } from './inlays.js';
import {
  east,
  corner as _corner,
  ramp,
  radius as _radius,
  roadEdge,
  inward,
  groundRoad,
  drive,
  pulse,
  driveway,
  groundGarden,
  blend,
  driveStart,
  driveEnd,
  flare,
  unit,
  entries,
  huronHalf,
  georgeHalf,
  robertHalf,
  robertWalkZ,
  morrisonLow,
  morrisonHigh,
  west as _west,
} from '../../../simulation/campus/grade.js';
import {
  pavingRandom,
  along as _along,
  shade,
  wedge,
  pavingCap,
  button,
  chip as _chip,
  rib,
  deckHeight,
  apron as _apron,
  blendColor,
  pavingLevel,
  walk as _walk,
} from './paving.js';
import { axis as _axis, spadina, huron, george, robert } from '../../../simulation/campus/plan.js';
import { V, duplicate, upperBound, copyRows, clamp } from '../../../engine/geometry/math.js';
import { PI, quad, tile, rod, box, face as _face } from '../core/geometry.js';
import { M, scene, group } from '../../../engine/geometry/context.js';
import { Z, X, Y } from '../../../simulation/campus/coordinates.js';
import { tuft, thinPatch, litter, pavingPlant, Field } from '../landscape/turf.js';
import { georgeDrain, georgeEast, georgeWest, morrisonCrossing, northernAvenue } from './george.js';
import { avenue } from './spadina.js';

// The grey running bond at Wetmore continues down the kerb return.
// Clip the corner blocks to the same quarter circle as the warning strip.
export function wetmoreCorner() {
  let left = east.end - _corner,
    stop = east.end - 0.773;
  let columns = 17;
  let r = new pavingRandom(339526);
  let height = (p) => {
    return ramp(east.end - p.x, p.y, east.limit - east.kerb);
  };
  let world = (p, z) => {
    return _along(p.x, east.kerb + p.y, z);
  };
  for (let i = 0; i < columns; i++) {
    for (let j = 0; j < 11; j++) {
      let x0 = left + ((stop - left) * i) / columns,
        x1 = left + ((stop - left) * (i + 1)) / columns;
      let t = 9.04 - _axis((x0 + x1) * 0.5) - east.kerb - 0.46 * (j - 0.5 * (i & 1));
      let lo = Math.max(0.773, t - 0.46),
        hi = Math.min(east.limit - east.kerb, t);
      if (hi - lo < 0.031) {
        continue;
      }
      let inset = r.get(0.004, 0.006);
      let cell = [
        new V(x0 + inset, lo + inset),
        new V(x1 - inset, lo + inset),
        new V(x1 - inset, hi - inset),
        new V(x0 + inset, hi - inset),
      ];
      for (let k = 1; k <= 32 && cell.length > 0; k++) {
        let angle = (PI * (k - 0.5)) / 64,
          co = Math.cos(angle),
          si = Math.sin(angle);
        let depth = (p) => {
          return (east.end - p.x - _radius) * co + (p.y - _radius) * si + (_radius - 0.778) * Math.cos(PI / 128);
        };
        let clipped = [];
        for (let m = 0; m < cell.length; m++) {
          let a = cell[m].clone(),
            b = cell[(m + 1) % cell.length].clone();
          let f = depth(a.clone()),
            g = depth(b.clone());
          if (f > 0) {
            clipped.push(a);
          }
          if (Math.trunc(f > 0) != Math.trunc(g > 0)) {
            clipped.push(a.add(b.sub(a).scale(f / (f - g))));
          }
        }
        [cell, clipped] = [clipped, cell];
      }
      if (cell.length < 3) {
        continue;
      }
      let mid = new V();
      for (let p of cell) {
        mid = mid.add(p);
      }
      mid = mid.scale(1 / cell.length);
      let stone = new M(shade(0x756f70, r.get(0.932, 1.068)), -0.694);
      let dz = r.get(-0.0012, 0.0014);
      let centre = world(mid.clone(), height(mid.clone()) + dz);
      for (let m = 0; m < cell.length; m++) {
        let a = cell[m].clone(),
          b = cell[(m + 1) % cell.length].clone();
        let p = world(a.clone(), height(a.clone()) + dz),
          q = world(b.clone(), height(b.clone()) + dz);
        if (q.sub(p).len() < 0.0001) {
          continue;
        }
        wedge(centre.clone(), p.clone(), q.clone(), stone);
        quad(p.sub(Z.scale(0.036)), q.sub(Z.scale(0.036)), q.clone(), p.clone(), new M(0x685c52));
      }
    }
  }
}

export function pavingLanding(b, dir, s) {
  let origin = dir > 0 ? b.start : b.end;
  let depth = b.limit - b.kerb;
  let wet = b.start > 10 && dir < 0 && s > 0;
  let rng = new pavingRandom((((72501 + ((100 * origin) >>> 0)) >>> 0) + ((31 * s) >>> 0)) >>> 0);
  let cast = tile('sidewalk', 2.06, 0xf2eeeb),
    lip = tile('sidewalk', 2, 0xdcd8d4);
  let dark = new M(0x56473c, 0.061),
    edge = new M(0x7b6b5a, 0.061);
  let at = (a, t) => {
    return _along(origin + dir * a, s * (b.kerb + t), ramp(a, t, depth));
  };
  let arc = PI * 0.5;
  let point = (angle, q) => {
    if (angle <= 0) {
      return at(q, _radius - angle);
    }
    if (angle >= arc) {
      return at(_radius + angle - arc, q);
    }
    return at(_radius - (_radius - q) * Math.cos(angle), _radius - (_radius - q) * Math.sin(angle));
  };
  let panel = (u, v, iron, seam) => {
    let left = new V(),
      right = new V();
    let plate = new M(rng.choose([0x51463e, 0x615047, 0x584b41, 0x51413c]), 0.061);
    for (let [q, dz] of [
      [0, -0.175],
      [0, -0.006],
      [0.013, 0],
      [0.21, 0],
      [0.219, -0.005],
      [0.227, 0],
      [0.482, 0],
      [0.757, 0],
      [0.765, -0.004],
      [0.773, 0],
      [1.26, 0],
      [1.663, 0],
      [_radius, 0],
    ]) {
      let a = point(u, q).add(Z.scale(dz)),
        c = point(v, q).add(Z.scale(dz));
      let joint = seam || (q > 0.21 && q <= 0.227) || (q > 0.757 && q <= 0.773);
      let m = joint ? new M(0x75685c) : duplicate(q <= 0.227 ? lip : iron && q <= 0.757 ? plate : cast);
      if (wet && q >= 0.773) {
        a.z -= 0.016;
        c.z -= 0.016;
        m = new M(0x514942);
      }
      if (dz > -0.17) {
        pavingCap(left.clone(), right.clone(), c.clone(), a.clone(), m);
      }
      left = a;
      right = c;
    }
  };
  let originCorner = _along(origin, s * b.kerb, roadEdge);
  for (let j = 0; j < 32; j++) {
    let u = (arc * j) / 32,
      v = (arc * (j + 1)) / 32;
    let a = point(u, 0),
      c = point(v, 0);
    a.z = c.z = roadEdge;
    wedge(originCorner.clone(), a.clone(), c.clone(), tile('road', 2.9));
    if (j % 4 == 0) {
      panel(u, u + 0.003, false, true);
      u += 0.003;
    }
    panel(u, v, true, false);
  }
  for (let run of [0, 1]) {
    let end = (run ? _corner : depth) - _radius;
    let limit = (run ? 3.41 : depth - 0.45) - _radius;
    let n = Math.max(3, Math.trunc(Math.ceil(end / 0.176)));
    for (let i = 0; i < n; i++) {
      let a = (end * i) / n,
        t = (end * (i + 1)) / n;
      let u = run ? arc + a : -t,
        v = run ? arc + t : -a;
      if (i % 3 == 0) {
        panel(u, u + 0.006, false, true);
        u += 0.006;
      }
      panel(u, v, (a + t) * 0.5 < limit, false);
    }
  }
  let inset = Z.scale(wet ? 0.016 : 0);
  pavingCap(
    at(_radius, _radius).sub(inset),
    at(_corner, _radius).sub(inset),
    at(_corner, depth).sub(inset),
    at(_radius, depth).sub(inset),
    wet ? new M(0x514942) : duplicate(cast),
  );
  if (wet) {
    wetmoreCorner();
  }
  for (let j = 0; j < 6; j++) {
    let q = 0.273 + j * 0.087;
    let stud = (t) => {
      let p = point(t, q);
      let n = point(t + 0.01, q)
        .sub(p)
        .cross(point(t, q + 0.01).sub(p))
        .unit();
      if (n.z < 0) {
        n = n.scale(-1);
      }
      button(p.clone(), n.clone(), 0.016, duplicate(dark), duplicate(edge));
    };
    let n = Math.trunc(Math.round((arc * (_radius - q)) / 0.076));
    for (let k = 0; k < n; k++) {
      stud(((k + 0.5) * arc) / n);
    }
    for (let u = 0.035; u < depth - _radius - 0.47; u += 0.077) {
      stud(-u);
    }
    for (let u = 0.035; u < 3.41 - _radius - 0.015; u += 0.077) {
      stud(arc + u);
    }
  }
  if (!wet && dir < 0 && b.start > 10) {
    for (let i = 0; i < 35; i++) {
      let ux = rng.get(1.71, 4.62),
        uy = rng.get(1.8, depth - 0.173);
      for (let j = 0; j < 25; j++) {
        let x = ux + rng.get(-0.131, 0.132),
          t = uy + rng.get(-0.079, 0.073);
        if (inward(x, t) < 1.69) {
          continue;
        }
        let p = at(x, t);
        let hue = rng.choose([0xd0c9bd, 0xe8e3dd, 0xbdaea3, 0xb2a293, 0xcfc3b8]);
        _chip(rng, p.clone(), rng.get(0.003, 0.023), rng.get(0.0011, 0.0031), new M(hue), 4, 0.31);
      }
    }
    for (let j = 0; j < 2; j++) {
      let p = at(_radius, _radius).add(Z.scale(0.00093));
      let q = at(j ? _corner : _radius, j ? _radius : depth).add(Z.scale(0.00093));
      rib(p.clone(), q.clone(), 0.004, new M(0x766353));
    }
  }
  for (let i = 0; i < (wet ? 0 : 107); i++) {
    let a = rng.get(0.04, _corner - 0.04),
      d = rng.get(0.04, depth - 0.04);
    if (inward(a, d) < 0.79) {
      continue;
    }
    _chip(
      rng,
      at(a, d),
      rng.get(0.004, 0.027),
      0.0022,
      new M(rng.choose([0x52473e, 0x7b7369, 0x83786e, 0x594e49])),
      5,
      0.61,
    );
  }
}

// Circular inspection lid bedded in a square opening, with a separate
// cast rim and cross-hatched tread. The outer fillet follows the camber.
export function serviceLid(x, d, w, h, inRoad) {
  let r = new pavingRandom(928513);
  let z = inRoad ? groundRoad(x, d, east) + 0.0018 : 0.145;
  let side = 0.394,
    ring = 0.312,
    face = 0.281;
  let ground = (u, t) => {
    let a = x + u,
      b = d + t;
    return _along(a, b, inRoad ? groundRoad(a, b, east) : 0.145);
  };
  let point = (u, t, lift) => {
    return _along(x + u, d + t, z + lift);
  };
  let cover = (angle, length, lift = 0) => {
    return point(Math.cos(angle) * length, Math.sin(angle) * length, lift);
  };
  let metal = new M(0x51443f, 0.061),
    lip = new M(0x7e6e60, 0.061),
    wear = new M(0x68584b, 0.061);
  let filling = inRoad ? tile('road', 3, 0xddd1c8) : tile('sidewalk', 2.1, 0xece6df);
  let strip = (l, a, b, t) => {
    pavingCap(ground(l, a), ground(b, a), ground(b, t), ground(l, t), duplicate(filling));
  };
  let border = side + (inRoad ? 0 : 0.113);
  strip(-w, -h, -border, h);
  strip(border, -h, w, h);
  strip(-border, -h, border, -border);
  strip(-border, border, border, h);
  if (!inRoad) {
    let half = [side, border - 0.018, border - 0.013, border - 0.006, border];
    let rise = [0, 0, -0.006, -0.006, 0];
    let shoulder = [duplicate(filling), new M(0x827365), new M(0x473d36), new M(0x88796e)];
    let at = (j, k) => {
      return point((k == 0 || k == 3 ? -1 : 1) * half[j], (k < 2 ? -1 : 1) * half[j], rise[j]);
    };
    for (let k = 0; k < 4; k++) {
      for (let j = 0; j < 4; j++) {
        let t = (k + 1) % 4;
        pavingCap(at(j, k), at(j + 1, k), at(j + 1, t), at(j, t), duplicate(shoulder[j]));
      }
    }
  }
  let first = scene.v.length;
  for (let i = 0; i < 48; i++) {
    let at = (j, band) => {
      let a = (j * PI) / 24,
        outer = side / Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a)));
      if (band == 7) {
        return ground(outer * Math.cos(a), outer * Math.sin(a));
      }
      let len = [face - 0.006, face, face + 0.006, face + 0.012, ring - 0.004, ring, ring + 0.006];
      let z = [0.0026, 0.0007, -0.008, 0.0014, 0.0019, -0.003, -0.005];
      return cover(a, len[band], z[band]);
    };
    let mat = [
      duplicate(lip),
      new M(0x2e241f),
      new M(0x352b24),
      duplicate(wear),
      metal,
      new M(0x453932),
      duplicate(inRoad ? metal : filling),
    ];
    for (let j = 0; j < 7; j++) {
      pavingCap(at(i, j), at(i, j + 1), at(i + 1, j + 1), at(i + 1, j), duplicate(mat[j]));
    }
    wedge(point(0, 0, 0.0026), at(i, 0), at(i + 1, 0), metal);
  }
  let last = scene.v.length;
  let a = inRoad ? 0.784 : 0.371;
  let u = new V(Math.cos(a), Math.sin(a), 0),
    v0 = Z.cross(u),
    centre = point(0, 0, 0.0023);
  for (let k = -8; k <= 8; k++) {
    for (let s of [-1, 1]) {
      let offset = 0.0304 * k,
        length = Math.sqrt(0.257 * 0.257 - offset * offset);
      let n = (s > 0 ? u : v0).clone(),
        e = (s > 0 ? v0 : u).clone();
      let p = centre.add(n.scale(offset)).sub(e.scale(length)),
        q = centre.add(n.scale(offset)).add(e.scale(length));
      let t = r.get(0.0018, 0.00236);
      let left = p.add(Z.scale(t)),
        right = q.add(Z.scale(t));
      rib(left.clone(), right.clone(), 0.0027, duplicate(wear));
      for (let i of [-1, 1]) {
        let edge = n.scale(i * 0.0037),
          top = n.scale(i * 0.0027);
        pavingCap(p.add(edge), q.add(edge), right.add(top), left.add(top), metal);
      }
    }
  }
  for (let k = 0; k < 4; k++) {
    let a = PI * (0.236 + 0.5 * k);
    let p = cover(a, 0.265, 0.0022);
    rod(p.clone(), p.add(Z.scale(0.0022)), 0.0128, new M(0x302622), 9);
    rod(p.clone(), p.add(Z.scale(0.0042)), 0.0075, duplicate(wear), 6);
  }
  if (!inRoad) {
    return;
  }
  for (let i = 0; i < 38; i++) {
    for (let j = 0; j < 38; j++) {
      let x = (i - 18.5) * 0.0204,
        y = (j - 18.5) * 0.0204;
      if (Math.hypot(x, y) < 0.326) {
        continue;
      }
      let p = point(x, y, -0.008);
      p.z = deckHeight(first, last, p.clone());
      let u = X.scale(0.006),
        v = Y.scale(0.006);
      let low = p.sub(Z.scale(0.00065)),
        top = p.add(Z.scale(0.00157));
      wedge(low.sub(u), low.sub(v), top.clone(), duplicate(wear));
      wedge(low.sub(v), low.add(u), top.clone(), duplicate(wear));
      wedge(low.add(u), low.add(v), top.clone(), metal);
      wedge(low.add(v), low.sub(u), top.clone(), metal);
    }
  }
}

export function inlet(x, s, b) {
  let d = s * (b.kerb - 0.347);
  let c = _along(x, d, 0.0035);
  let rim = new M(0x5b514a, 0.061),
    ribs = new M(0x665952, 0.061);
  let p = (u, t, h) => {
    return _along(x + u, d + t, h);
  };
  let a = p(-0.31, -0.29, 0.001),
    l = p(0.31, -0.29, 0.001);
  let h = p(0.31, 0.29, 0.001),
    q = p(-0.31, 0.29, 0.001);
  pavingCap(
    a.sub(Z.scale(0.122)),
    l.sub(Z.scale(0.122)),
    h.sub(Z.scale(0.122)),
    q.sub(Z.scale(0.122)),
    new M(0x211e1b),
  );
  for (let [u, v] of [
    [a, l],
    [l, h],
    [h, q],
    [q, a],
  ]) {
    quad(u.clone(), v.clone(), v.sub(Z.scale(0.125)), u.sub(Z.scale(0.125)), new M(0x302a27));
    pavingCap(u.clone(), v.clone(), v.add(c.sub(v).scale(0.145)), u.add(c.sub(u).scale(0.145)), duplicate(rim));
  }
  let bar = (u, v, half) => {
    let n = Z.cross(v.sub(u)).unit().scale(half);
    quad(u.sub(n), v.sub(n), v.add(n), u.add(n), duplicate(ribs));
    for (let side of [1, -1]) {
      let a = u.add(n.scale(side)),
        b = v.add(n.scale(side));
      quad(a.clone(), b.clone(), b.sub(Z.scale(0.038)), a.sub(Z.scale(0.038)), new M(0x352e29));
    }
  };
  bar(p(-0.283, 0, 0.004), p(0.283, 0, 0.004), 0.014);
  for (let j = -4; j <= 4; j++) {
    for (let t of [1, -1]) {
      let u = j * 0.052;
      bar(p(u - 0.026, 0.012 * t, 0.0035), p(u + 0.027, 0.264 * t, 0.0035), 0.014);
    }
  }
  for (let x of [-0.28, 0.28]) {
    for (let y of [-0.258, 0.258]) {
      rod(c.add(new V(x, y, -0.005)), c.add(new V(x, y, 0)), 0.011, new M(0x2b2721), 6);
    }
  }
}

export function carriageway(b) {
  group('Willcocks / crown, ruts and storm drains');
  let r = new pavingRandom((14001 + b.start) >>> 0);
  // Inlet spacing differs between the two kerbs. Both halves must meet
  // the same sequence of 3D vertices at the crown, including axis bends.
  const crown = [], stations = new Set([64.305, 90.974].filter(x => x > b.start && x < b.end).map(Math.fround));
  for (let side of [1, -1]) {
    let pos = (x, margin) => {
      let d = b.kerb - margin;
      return _along(x, side * d, groundRoad(x, d, b));
    };
    let columns = [b.start, b.end];
    for (let x = b.start + (side > 0 ? 10.5 : 18.4); x < b.end - 7; x += r.get(20, 33)) {
      if (drive(x, side) > 0 || (side > 0 && b.start > 10 && x > 305.4)) {
        continue;
      }
      inlet(x, side, b);
      columns.push(x - 0.31);
      columns.push(x + 0.31);
    }
    let wet = b.start > 10 && side > 0;
    if (wet) {
      serviceLid(306.91, b.kerb - 0.5335, 0.4765, 0.4765, true);
      columns.push(306.91 - 0.4765);
      columns.push(306.91 + 0.4765);
    }
    columns.sort((a, b) => a - b);
    let margins = [
      0,
      0.057,
      0.241,
      0.398,
      0.637,
      0.82,
      1.01,
      1.23,
      1.46,
      1.69,
      1.96,
      2.23,
      2.44,
      2.67,
      2.91,
      3.13,
      3.31,
      b.kerb - 0.19,
      b.kerb,
    ];
    let binder = tile('road', 2.9);
    for (let j = 1; j < columns.length; j++) {
      let u = columns[j - 1],
        v = columns[j];
      let n = Math.max(1, Math.trunc(Math.ceil((v - u) / 0.306)));
      for (let i = 0; i < n; i++) {
        let a = u + ((v - u) * i) / n,
          c = u + ((v - u) * (i + 1)) / n;
        for (let k = 1; k < margins.length; k++) {
          if (j % 2 == 0 && k >= 2 && k <= (wet && u > 306.4 ? 6 : 4)) {
            continue;
          }
          let t = margins[k - 1],
            h = margins[k];
          if (k === margins.length - 1) {
            const l = Math.fround(a), r = Math.fround(c);
            stations.add(l);
            stations.add(r);
            crown.push([l, r, pos(a, t), pos(c, t), binder]);
          } else pavingCap(pos(a, t), pos(c, t), pos(c, h), pos(a, h), duplicate(binder));
        }
      }
    }
    for (let i = 0; i < 81; i++) {
      let x = r.get(b.start + 0.13, b.end - 2.51),
        t = r.get(0.68, b.kerb - 0.46);
      let slope = r.get(-0.42, 0.42);
      let last = pos(x, t).add(Z.scale(0.0015));
      for (let j = 0; j < 21; j++) {
        x += r.get(0.026, 0.108);
        t += r.get(-0.056, 0.056) + slope * 0.08;
        if (t < 0.655 || t > b.kerb || (wet && x > 306.27 && x < 307.55 && t < 1.13)) {
          break;
        }
        let q = pos(x, t).add(Z.scale(0.0015));
        rib(last.clone(), q.clone(), r.get(0.0022, 0.01), new M(i % 3 ? 0x39373a : 0x464343));
        last = q;
      }
    }
    for (let i = 0; i < 1680; i++) {
      let x = r.get(b.start, b.end),
        d = r.get(0, b.kerb);
      let interval = upperBound(columns, x);
      if (interval % 2 == 0 && d < (wet && x > 306.4 ? 1.03 : 0.65)) {
        continue;
      }
      _chip(
        r,
        pos(x, d),
        r.get(0.003, 0.014),
        0.0023,
        new M(r.choose([0x4b4543, 0x72685b, 0x353437, 0x979188])),
        4,
        0.81,
      );
    }
  }
  const xs = [...stations].sort((x,y) => x-y);
  const index = new Map(xs.map((x,i) => [x,i]));
  const centre = xs.map(x => _along(x, 0, groundRoad(x, 0, b)));
  for (const [l,r,a,c,m] of crown) {
    const begin = index.get(l), end = index.get(r);
    wedge(a,c,centre[end],duplicate(m));
    for (let j = begin; j < end; ++j) wedge(a,centre[j+1],centre[j],duplicate(m));
  }
}

export function coping(b, side, left, right) {
  let r = new pavingRandom((54203 + left + 64 * side) >>> 0);
  let edge = 0.195;
  let n = Math.trunc(Math.round((right - left) / 1.69));
  for (let j = 0; j < n; j++) {
    let a = left + ((right - left) * j) / n,
      h = left + ((right - left) * (j + 1)) / n;
    let nick = r.get(0.08, 0.94),
      size = r.get(0, 0.024);
    let old = Array.from({ length: 6 }, () => new V()),
      row = Array.from({ length: 6 }, () => new V());
    for (let i = 0; i <= 9; i++) {
      let u = i / 9,
        x = a + (h - a - 0.008) * u;
      let chip = size * pulse((u - nick) / 0.112) + r.get(0.0004, 0.0027);
      let point = (d, z) => {
        let level = driveway(x, b.kerb + d, b, side);
        return _along(x, side * (b.kerb + d), level + z);
      };
      row[0] = point(0, -0.163);
      row[1] = point(0, -0.014 - chip);
      row[2] = point(0.005 + chip, -0.0045 - chip * 0.35);
      row[3] = point(0.016 + chip, -chip * 0.12);
      row[4] = point(edge, 0);
      row[5] = point(edge, -0.145);
      if (i) {
        for (let k = 0; k < 5; k++) {
          let m =
            k == 0
              ? tile('curb', 2.05, 0xbfb7b1)
              : k == 1 && chip > 0.008
                ? new M(0x938672)
                : tile('sidewalk', 2.1, 0xd5cfca);
          pavingCap(old[k].clone(), row[k].clone(), row[k + 1].clone(), old[k + 1].clone(), m);
        }
      }
      copyRows(row, 6, old);
    }
    let z = driveway(h, b.kerb, b, side);
    _apron(h - 0.008, h, side * b.kerb, side * (b.kerb + edge), z - 0.008, new M(0x675b53));
    for (let i = 1; i <= 4; i++) {
      wedge(old[0].clone(), old[i].clone(), old[i + 1].clone(), new M(0x9b8f80));
    }
  }
}

// The forecourt at New College has small sand-coloured units and a dark
// strip of edging blocks. The bond continues around the existing maple.
export function bond(r, x0, x1, lo, hi, length, breadth, color, well = false) {
  let nx = Math.max(1, Math.trunc(Math.round((x1 - x0) / length))),
    ny = Math.max(1, Math.trunc(Math.round((hi - lo) / breadth)));
  let w = (x1 - x0) / nx,
    h = (hi - lo) / ny;
  _apron(x0, x1, lo, hi, 0.136, new M(0x655543, -0.693));
  for (let j = 0; j < ny; j++) {
    let c = lo + j * h,
      d = c + h;
    for (let i = 0; i < nx + (j % 2); i++) {
      let a = Math.max(x0, x0 + w * (i - 0.5 * (j % 2))),
        b = Math.min(x1, x0 + w * (i + 1 - 0.5 * (j % 2)));
      if (well && j >= 4 && j < 14) {
        let l = x0 + 3 * w,
          u = x0 + 9 * w;
        if (a >= l - 0.0001 && b <= u + 0.0001) {
          continue;
        }
        if (a < l && b > l) {
          b = l;
        }
        if (b > u && a < u) {
          a = u;
        }
      }
      let gap = r.get(0.0026, 0.0047),
        bevel = r.get(0.0021, 0.0041),
        z = r.get(0.143, 0.146);
      let m = new M(shade(color, r.get(0.84, 1.12)), -0.694);
      let at = (k, inset, t) => {
        return _along(k == 1 || k == 2 ? b - inset : a + inset, k < 2 ? c + inset : d - inset, t);
      };
      let top = Array.from({ length: 4 }, () => new V()),
        base = Array.from({ length: 4 }, () => new V());
      for (let k = 0; k < 4; k++) {
        top[k] = at(k, gap + bevel, z + r.get(-0.00065, 0.00065));
        base[k] = at(k, gap, 0.135);
      }
      pavingCap(top[0].clone(), top[1].clone(), top[2].clone(), top[3].clone(), m);
      for (let k = 0; k < 4; k++) {
        let n = (k + 1) % 4;
        quad(base[k].clone(), base[n].clone(), top[n].clone(), top[k].clone(), m);
      }
    }
  }
}

// Dense hedge and early spring maples frame the lane crossing in clip 163.
// Hedge foliage is instanced with the other woody plants.
export function foregarden(r) {
  let inner = -(east.kerb + 0.195),
    outer = -east.inner;
  bond(r, 176.45, 183.39, outer, inner, 0.212, 0.134, 0xb3a086, true);
  bond(r, 183.39, 189.18, outer, -7.277, 0.175, 0.1515, 0x9e8e79);
  let x0 = 183.39;
  let at = (x, d) => {
    return _along(x, d, groundGarden(x, d));
  };
  let nx = 64,
    ny = 31;
  let previous = Array.from({ length: 32 }, () => new V()),
    row = Array.from({ length: 32 }, () => new V());
  for (let i = 0; i <= nx; i++) {
    for (let j = 0; j <= ny; j++) {
      let x = x0 + ((189.18 - x0) * (i + (i && i < nx ? r.get(-0.17, 0.17) : 0))) / nx;
      let d = -7.277 + ((inner + 7.277) * (j + (j && j < ny ? r.get(-0.24, 0.24) : 0))) / ny;
      row[j] = at(x, d).add(Z.scale(r.get(-0.0032, 0.0032)));
      if (i && j) {
        let grass = blend(-6.25, -5.94, d) * blend(183.48, 184.07, x);
        let earth = new M(shade(blendColor(0x58432f, 0x405629, grass), r.get(0.87, 1.07)), -0.693);
        pavingCap(previous[j - 1].clone(), row[j - 1].clone(), row[j].clone(), previous[j].clone(), duplicate(earth));
      }
    }
    copyRows(row, ny + 1, previous);
  }
  for (let i = 0; i < 2495; i++) {
    let x = r.get(183.413, 189.16),
      d = r.get(-7.263, inner - 0.025);
    let p = at(x, d);
    let tree = Math.hypot(x - 184.5, d + 5.7) < 0.42 || Math.hypot(x - 188.65, d + 5.31) < 0.39;
    if (d > r.get(-6.14, -5.89) && x > 183.68 && !tree) {
      let c = r.choose([0x4f6b30, 0x57712f, 0x657d30, 0x536a32, 0x948246]);
      for (let k = 0; k < 3; k++) {
        tuft(r, p.clone(), r.get(0.021, 0.072), c, k == 1);
      }
    } else {
      _chip(
        r,
        p.clone(),
        r.get(0.004, 0.026),
        r.get(0.002, 0.009),
        new M(r.choose([0x68513d, 0x856b4f, 0x422f26, 0x765b3f]), -0.693),
        4,
        0.54,
      );
    }
  }
  for (let i = 0; i < 215; i++) {
    let p = _along(r.get(177.1, 178.31), r.get(-7.01, -5.72), 0.136);
    _chip(
      r,
      p.clone(),
      r.get(0.008, 0.034),
      r.get(0.0031, 0.0092),
      new M(r.choose([0x514130, 0x715338, 0x87694f]), -0.693),
      5,
      0.67,
    );
  }
  for (let i = 0; i < 375; i++) {
    let x = r.get(184.21, 196.01),
      d = -r.get(7.57, 9.19);
    let p = _along(x, d, 0.145);
    _chip(
      r,
      p.clone(),
      r.get(0.0035, 0.011),
      r.get(0.001, 0.003),
      new M(r.choose([0x913227, 0x8e3c25, 0x8b4a31, 0x651f1d, 0xb76643])),
      5,
      r.get(0.41, 0.79),
    );
  }
}

// Garage apron at 33 Willcocks. The west half is an older, exposed lift
// of asphalt. A water valve interrupts that lift beside the sidewalk.
export function pavingGarage() {
  let r = new pavingRandom(41371356);
  let kerb = east.kerb + 0.195,
    walk = east.inner;
  let vx = 225.54,
    vd = 7.166,
    outside = 0.198;
  let cold = 229.36;
  let at = (x, d, dz = 0) => {
    let u = (d - kerb) / (walk - kerb);
    let w = 4 * u * (1 - u) * blend(driveStart, driveStart + 0.49, x) * blend(driveEnd, driveEnd - 0.49, x);
    let wheel = 0.0036 * pulse((Math.abs(x - 230.14) - 0.803 - 0.12 * u) / 0.194);
    let rough = 0.0017 * Math.sin(3.57 * x - 5.66 * d) + 0.00082 * Math.cos(6.22 * x + 5.17 * d);
    let sag = 0.0067 * pulse(Math.hypot(x - vx, d - vd) / 0.194);
    return _along(x, -d, driveway(x, d, east, -1) + w * (rough - wheel) - sag + dz);
  };
  let old = tile('road', 3, 0xfff8f2),
    newer = tile('road', 3, 0xdecfc6);
  let n = 40;
  let across = Array(41).fill(0),
    seam = Array(41).fill(0),
    joint = Array(41).fill(0);
  let vi = 0;
  for (let j = 0; j <= n; j++) {
    let d = kerb + ((walk - kerb) * j) / n;
    if (d <= vd - outside) {
      vi = j;
    }
    across[j] = d;
    seam[j] = cold + 0.055 * Math.sin(2.39 * d) + r.get(-0.018, 0.018);
    joint[j] = r.get(0.0032, 0.015);
  }
  let span = 5;
  for (let j = 0; j <= span; j++) {
    across[vi + j] = vd + outside * ((2 * j) / span - 1);
  }
  let lane = (j) => {
    let d = across[j],
      x = seam[j],
      w = joint[j];
    let edge = 0.042 + 0.03 * Math.sin(d * 2.84) + r.get(-0.023, 0.023);
    return [
      at(driveStart, d),
      at(x - w - 0.017, d),
      at(x - w, d, -0.0022),
      at(x + w, d, -0.0027),
      at(x + w + 0.012, d),
      at(driveEnd, d),
      at(driveStart + edge, d),
      at(driveEnd - edge, d),
      at(driveStart + edge + 0.007, d, -0.003),
      at(driveEnd - edge - 0.007, d, -0.003),
    ];
  };
  let prev = lane(0);
  for (let j = 1; j <= n; j++) {
    let row = lane(j);
    let band = (a, b, m) => {
      pavingCap(prev[a].clone(), prev[b].clone(), row[b].clone(), row[a].clone(), m);
    };
    let strip = (ax, bx, cx, dx, n, m) => {
      let p = (i, next) => {
        let a = next ? cx : ax,
          b = next ? dx : bx;
        return at(a + ((b - a) * i) / n, across[j - (next ? 0 : 1)]);
      };
      let a = p(0, false),
        b = p(0, true);
      for (let i = 1; i <= n; i++) {
        let c = p(i, false),
          d = p(i, true);
        pavingCap(a.clone(), b.clone(), d.clone(), c.clone(), m);
        a = c;
        b = d;
      }
    };
    for (let [a, b] of [
      [0, 6],
      [7, 5],
      [2, 3],
    ]) {
      band(a, b, new M(0x433f3e));
    }
    band(1, 2, tile('road', 2.5, 0xc9bfb7));
    band(3, 4, tile('road', 2.5, 0xa49c96));
    band(6, 8, new M(0x554b40));
    band(9, 7, new M(0x594b42));
    strip(prev[8].x, vx - outside, row[8].x, vx - outside, 13, duplicate(old));
    strip(vx + outside, prev[1].x, vx + outside, row[1].x, 32, duplicate(old));
    strip(prev[4].x, prev[9].x, row[4].x, row[9].x, 53, duplicate(newer));
    if (j <= vi || j > vi + span) {
      strip(vx - outside, vx + outside, vx - outside, vx + outside, span, duplicate(old));
    }
    prev = row.slice();
  }
  let disc = (a, radius, dz) => {
    return at(vx + radius * Math.cos(a), vd + radius * Math.sin(a), dz);
  };
  let centre = at(vx, vd, -0.001);
  let metal = new M(0x51443c, 0.061),
    rust = new M(0x48382e, 0.061);
  for (let j = 0; j < 4 * span; j++) {
    let ring = (i) => {
      let t = (2 * (i % span)) / span - 1;
      let a = Math.atan(t) + Math.trunc(i / span) * (0.5 * PI);
      return [
        disc(a, outside * Math.sqrt(1 + t * t), 0),
        new V(),
        disc(a, 0.105, 0.0004),
        disc(a, 0.099, 0.0021),
        disc(a, 0.084, 0.0022),
        disc(a, 0.082, -0.0048),
        disc(a, 0.077, -0.0048),
        disc(a, 0.075, 0.0008),
      ];
    };
    let a = ring(j),
      b = ring(j + 1);
    let rim = (i) => {
      let t = (2 * (i % span)) / span - 1;
      let angle = Math.atan(t) + Math.trunc(i / span) * (0.5 * PI);
      return disc(angle, 0.145 + 0.011 * Math.sin(angle * 7) + 0.005 * Math.cos(angle * 3), -0.0013);
    };
    a[1] = rim(j);
    b[1] = rim(j + 1);
    for (let k = 0; k < 7; k++) {
      let m =
        k == 0
          ? duplicate(old)
          : k == 1
            ? new M(0x443832)
            : k == 4 || k == 5
              ? new M(0x27201e)
              : duplicate(k == 2 ? rust : metal);
      pavingCap(a[k].clone(), b[k].clone(), b[k + 1].clone(), a[k + 1].clone(), m);
    }
    wedge(centre.clone(), a[7].clone(), b[7].clone(), duplicate(rust));
  }
  for (let i = 0; i < 2; i++) {
    let x = vx + (i ? -0.036 : 0.036);
    rod(at(x, vd, -0.003), at(x, vd, 0.0014), 0.012, new M(0x241f1b), 9);
    rod(at(x, vd, 0.0014), at(x, vd, 0.0032), 0.0067, metal, 6);
  }
  for (let i = 0; i < 3; i++) {
    let x = vx + r.get(-0.04, 0.04),
      d = vd + 0.114 * (i == 2 ? -1 : 1);
    let p = at(x, d, 0.00041);
    for (let k = 0; k < 18; k++) {
      x += r.get(-0.032, 0.043) + (i == 1 ? 0.018 : i == 0 ? -0.018 : 0.007);
      d += (i == 2 ? -1 : 1) * r.get(0.006, 0.026);
      if (d > walk) {
        break;
      }
      let q = at(x, d, 0.00039);
      rib(p.clone(), q.clone(), 0.0039 * (1 - k / 21), new M(0x3b3432));
      p = q;
    }
  }
  for (let side of [-1, 1]) {
    let x = side < 0 ? driveStart : driveEnd;
    let across = 8;
    let previous = Array.from({ length: 9 }, () => new V()),
      row = Array.from({ length: 9 }, () => new V());
    for (let j = 0; j <= n; j++) {
      let d = kerb + ((walk - kerb) * j) / n;
      for (let i = 0; i <= across; i++) {
        let xx = x + (side * i * flare) / across;
        row[i] = at(xx, d);
        if (i && j) {
          let m = i == 1 || j == n ? tile('curb', 2.05, 0xd2c9bd) : tile('sidewalk', 2.1, 0xd9cdc1);
          pavingCap(previous[i - 1].clone(), previous[i].clone(), row[i].clone(), row[i - 1].clone(), m);
        }
      }
      if (j) {
        quad(
          previous[across].clone(),
          row[across].clone(),
          row[across].sub(Z.scale(0.121)),
          previous[across].sub(Z.scale(0.121)),
          new M(0x75665b),
        );
      }
      copyRows(row, across + 1, previous);
    }
  }
  for (let i = 0; i < 1850; i++) {
    let x = r.get(driveStart, driveEnd),
      d = r.get(kerb + 0.02, walk - 0.01);
    if (i % 3 == 1) {
      d = walk - r.get(0.004, 0.193);
    }
    if (i % 9 == 0) {
      x = cold + r.get(-0.12, 0.12);
    }
    if (Math.hypot(x - vx, d - vd) < 0.13) {
      continue;
    }
    let c = r.choose([0x82776e, 0xa8a29a, 0xb1aca6, 0x564d47, 0x524e4b, 0x454140, 0x383334, 0x6e6663]);
    _chip(r, at(x, d), r.get(0.004, 0.015), r.get(0.0012, 0.0033), new M(c), 4, r.get(0.49, 0.98));
  }
}

// At the private-property line the road surface changes pitch. Painted
// strokes stop at the sidewalk and are worn through along the wheel path.
// The receiving apron turns at the sidewalk and again at the private
// drainage break. The same wear and paint masks cross all three owners.
// Reuse their plan, allowing isolated previews to build either side first.
let apron;
function garageWear() {
  if (apron) return apron;
  const marks = inlays(), r = new pavingRandom(31507039);
  const inner = east.outer;
  const p = (x,d) => _along(x,-d,0);
  let stripe = (x0, d0, x1, d1, width, wear) => {
    let dx = x1 - x0,
      dy = d1 - d0,
      len = Math.hypot(dx, dy);
    let n = Math.trunc(Math.ceil(len / 0.048));
    let lanes = 5;
    let mark = (j, i) => {
      let q = (i / lanes - 0.5) * width;
      let x = x0 + (dx * j) / n - (q * dy) / len;
      let d = d0 + (dy * j) / n + (q * dx) / len;
      return p(x, d);
    };
    for (let j = 0; j < n; j++) {
      for (let i = 0; i < lanes; i++) {
        let a = mark(j, i),
          b = mark(j + 1, i),
          c = mark(j + 1, i + 1),
          d = mark(j, i + 1);
        if (r.get() < wear * (i == 0 || i == lanes - 1 ? 0.34 : 0.12)) {
          continue;
        }
        let tint = shade(r.choose([0xe5a742, 0xecaf44, 0xe7ac44, 0xdba339]), r.get(0.72, 1.08));
        if (r.get() < 0.048) {
          marks.add([a,b,c],new M(tint));
        } else {
          marks.add([a,b,c,d],new M(tint));
        }
      }
    }
  };
  let back = 17.09;
  stripe(225.76, inner + 0.014, 225.76, back, 0.092, 0.97);
  stripe(228.48, inner + 0.021, 228.48, back, 0.084, 0.85);
  stripe(229.95, inner + 0.021, 229.95, back, 0.082, 0.86);
  stripe(228.525, inner + 0.083, 229.912, inner + 0.083, 0.082, 0.88);
  for (let i = 0; i < 8; i++) {
    let d = inner + 0.135 + 0.96 * i;
    stripe(228.534, d, 229.912, d + 0.886, 0.078, 0.96);
  }
  stripe(232.43, inner + 0.017, 232.43, back, 0.081, 0.68);
  stripe(232.48, inner + 0.066, 235.26, inner + 0.066, 0.092, 0.43);
  for (let i = 0; i < 118; i++) {
    let x = r.get(224.21, 235.11),
      d = r.get(9.395, 16.73);
    let dx = r.get(0.016, 0.128),
      dy = r.get(0.041, 0.22);
    r.get(); // preserve the aggregate seed
    let centre = p(x, d),
      prev = new V();
    let tint = r.choose([0xb5aca8, 0xbbafab, 0x9a8f8e, 0xa9a3a0, 0xa19d98, 0x847d7b]);
    for (let k = 0; k <= 13; k++) {
      let a = (2 * PI * k) / 13;
      let l = k == 0 || k == 13 ? 1 : r.get(0.67, 1.19);
      let cur = p(x + l * dx * Math.cos(a), d + l * dy * Math.sin(a));
      if (k) {
        marks.add([centre,prev,cur],tile('road', 2.47, shade(tint,r.get(0.98,1.03))),1);
      }
      prev = cur;
    }
  }
  return apron = { marks, seed:r.seed };
}

export function receivingDeck(a,b,c,d,material) {
  // Keep intersections local on the wide sloping panels. Split along
  // the same two planes as the surveyed property line and the player.
  const plan = garageWear().marks;
  function cut(x,y,z) {
    const xy = x.sub(y).len(), yz = y.sub(z).len(), zx = z.sub(x).len();
    if (Math.max(xy,yz,zx) <= 0.68) return plan.tile([x,y,z],material,wedge);
    if (yz > xy && yz >= zx) [x,y,z] = [y,z,x];
    else if (zx > xy && zx > yz) [x,y,z] = [z,x,y];
    const mid = x.add(y).scale(0.5);
    cut(x,mid,z);
    cut(mid,y,z);
  }
  if (b.sub(a).cross(d.sub(a)).z < 0) [b,d] = [d,b];
  cut(a,b,c);
  cut(a,c,d);
}

export function garageRear() {
  const r = new pavingRandom(garageWear().seed);
  let inner = east.outer,
    outer = east.limit;
  const p = (x, d) => _along(x, -d, 0.138 + 0.0051 * (1 - unit((d - inner) / (outer - inner))));
  let edges = [driveStart, 224.11, 225.34, 228.67, 230.72, 232.71, 233.09, 234.73, 235.04, driveEnd];
  for (let j = 1; j < edges.length; j++) {
    let m = tile('road', 3.1, j == 1 || j == 9 ? 0xb5a59a : j == 7 ? 0xeae5dd : j == 4 ? 0xc8c0bb : 0xd4ccc2);
    let x = edges[j - 1],
      b = edges[j];
    receivingDeck(p(x, inner), p(b, inner), p(b, outer), p(x, outer), m);
  }
  for (let x of [driveStart, driveEnd]) {
    for (let i = 0; i < 8; i++) {
      let s = i * 0.125,
        t = (i + 1) * 0.125;
      let d = inner + s * (outer - inner),
        e = inner + t * (outer - inner);
      let side = x == driveStart ? -1 : 1;
      let a = p(x, d),
        b = p(x, e);
      let c = p(x + side * 0.165, d),
        f = p(x + side * 0.165, e);
      let lo = 0.003 + 0.041 * s,
        hi = 0.003 + 0.041 * t;
      pavingCap(
        a.add(Z.scale(lo)),
        b.add(Z.scale(hi)),
        f.add(Z.scale(hi)),
        c.add(Z.scale(lo)),
        tile('sidewalk', 1.84, 0xcbbfb6),
      );
      quad(a.sub(Z.scale(0.019)), b.sub(Z.scale(0.019)), b.add(Z.scale(hi)), a.add(Z.scale(lo)), tile('curb', 1.76));
      quad(c.sub(Z.scale(0.018)), f.sub(Z.scale(0.018)), f.add(Z.scale(hi)), c.add(Z.scale(lo)), tile('curb', 1.76));
    }
  }
  for (let i = 0; i < 612; i++) {
    let x = r.get(driveStart, driveEnd),
      d = inner + r.get(0.006, i % 2 ? 0.127 : 0.392);
    _chip(
      r,
      p(x, d),
      r.get(0.004, 0.019),
      r.get(0.0014, 0.003),
      new M(r.choose([0x8e8373, 0x564944, 0x4b4544, 0x383336, 0x8a7c71])),
      4,
      r.get(0.44, 0.94),
    );
  }
}

// Sloped end strip between the surveyed sidewalk and the square grid of
// the Huron forecourt. Continue its concrete joints along the same lines.
export function huronForecourt() {
  let start = 291.08,
    first = 291.411,
    stop = east.end - 3.41;
  let border = -10.294,
    landing = east.end - _corner;
  let r = new pavingRandom(2710401);
  let span = (a, b, d, bottom) => {
    let z = r.get(0.1424, 0.1449);
    let corner = (x, near, t, shift) => {
      return new V(x, near ? _axis(x) - d - shift : bottom + shift, t);
    };
    let base = [
      corner(a, false, 0.128, 0),
      corner(b, false, 0.128, 0),
      corner(b, true, 0.128, 0),
      corner(a, true, 0.128, 0),
    ];
    let top = [
      corner(a + 0.005, false, z, 0.005),
      corner(b - 0.005, false, z, 0.005),
      corner(b - 0.005, true, z, 0.005),
      corner(a + 0.005, true, z, 0.005),
    ];
    pavingCap(base[0].clone(), base[1].clone(), base[2].clone(), base[3].clone(), new M(0x655d55));
    pavingCap(
      top[0].clone(),
      top[1].clone(),
      top[2].clone(),
      top[3].clone(),
      tile('sidewalk', 2.1, r.choose([0xe8ded3, 0xe2d8ca, 0xddd4ca])),
    );
    for (let k = 0; k < 4; k++) {
      let l = (k + 1) % 4;
      let p = top[k].sub(Z.scale(0.015)),
        q = top[l].sub(Z.scale(0.015));
      quad(p.clone(), q.clone(), top[l].clone(), top[k].clone(), new M(0x74665b));
    }
    for (let j = 0; j < (b - a) * 47; j++) {
      let x = r.get(a + 0.021, b - 0.021),
        y = r.get(bottom + 0.013, _axis(x) - d - 0.013);
      _chip(
        r,
        new V(x, y, z),
        r.get(0.0028, 0.01),
        r.get(0.00087, 0.0022),
        new M(r.choose([0x7a726c, 0x5c514c, 0xaaa091, 0xab9981])),
        4,
        r.get(0.66, 0.94),
      );
    }
  };
  span(start, first, east.outer, border);
  for (let i = 0; i < 3; i++) {
    let lo = border - 1.702 * (i + 1),
      hi = border - 1.702 * i;
    pavingLevel(start, first, lo, hi, 0.128, new M(0x635e55));
    pavingLevel(start + 0.004, first - 0.004, lo + 0.004, hi - 0.004, 0.143, tile('sidewalk', 2.1, 0xe3d7ca));
  }
  for (let i = 0; i < 7; i++) {
    let a = first + ((stop - first) * i) / 7,
      b = first + ((stop - first) * (i + 1)) / 7;
    if (a < landing) {
      span(a, Math.min(b, landing), east.outer, border);
    }
    if (b > landing) {
      span(Math.max(a, landing), b, east.limit, border);
    }
  }
}

// Soil compacted against the back of concrete panels. The public verge
// meets a second lawn here, except at the entrances and planting beds.
export function gardenEdge(start, end) {
  let r = new pavingRandom((17072167 + ((5137 * start) >>> 0)) >>> 0);
  let inner = east.outer,
    outer = east.limit;
  let edge = (x) => {
    let grass = 0.24 + 0.082 * Math.sin(2.17 * x) + 0.053 * Math.sin(4.87 * x) + 0.021 * Math.cos(8.49 * x);
    return clamp(inner + grass, inner + 0.071, outer - 0.047);
  };
  let p = (x, d) => {
    let u = unit((d - inner) / (outer - inner));
    let v = 0.0045 * Math.sin(15.22 * x + 4.11 * d) + 0.0025 * Math.cos(29.1 * x - 4.8 * d);
    return _along(x, -d, 0.138 - 0.005 * u + 4 * u * (1 - u) * v);
  };
  let n = Math.trunc(Math.ceil((end - start) / 0.092));
  let prev = Array.from({ length: 5 }, () => new V());
  for (let i = 0; i <= n; i++) {
    let x = start + ((end - start) * i) / n,
      d = edge(x) + r.get(-0.022, 0.022);
    let row = [p(x, inner), p(x, 0.5 * (inner + d)), p(x, d - 0.018), p(x, d + 0.022), p(x, outer)];
    if (i) {
      for (let j = 0; j < 4; j++) {
        let soil =
          j < 2
            ? r.choose([0x2a2017, 0x241e19, 0x2c211b])
            : j == 2
              ? 0x2f291a
              : blendColor(0x23311b, 0x261e14, 0.32 + 0.67 * thinPatch(x, -d));
        pavingCap(
          prev[j].clone(),
          row[j].clone(),
          row[j + 1].clone(),
          prev[j + 1].clone(),
          new M(shade(soil, r.get(0.88, 1.12)), -0.693),
        );
      }
    }
    copyRows(row, 5, prev);
  }
  for (let j = 0; j < (end - start) * 57; j++) {
    let x = r.get(start + 0.013, end - 0.013),
      d = r.get(inner + 0.009, outer - 0.007);
    let root = p(x, d);
    if (d > edge(x) + r.get(-0.032, 0.023) + 0.124 * thinPatch(x, -d)) {
      let color = r.choose([0x445930, 0x4d632a, 0x6e7238, 0x68763a, 0x7a8e37]);
      for (let k = 0; k < 3; k++) {
        tuft(r, root.clone(), r.get(0.016, 0.054), shade(color, 0.56 - 0.17 * thinPatch(x, -d)), false);
      }
    } else {
      let color = r.choose([0x604833, 0x907357, 0x89744b, 0x38281f, 0x67422a, 0x806847]);
      if (j % 3 == 2 && d > inner + 0.048 && d < outer - 0.048 && x > start + 0.054 && x < end - 0.048) {
        litter(r, x, d, p, color, r.get(0.028, 0.066));
      } else {
        _chip(
          r,
          root.clone(),
          r.get(0.0036, 0.026),
          r.get(0.0016, 0.0078),
          new M(shade(color, 0.84), -0.693),
          4,
          r.get(0.36, 0.9),
        );
      }
    }
  }
}

// The Ivey colonnade carries its running bond all the way to the verge.
// Lay the long axis north-south. Half blocks close alternate courses at
// the saw cut along the public-property line.
export function collegeSetts(a, b, count, span, color, northing = 0, bottom = east.inner) {
  let r = new pavingRandom((7726042 + (((a - 226) * 32509) >>> 0)) >>> 0);
  let width = (b - a) / count;
  let limitAt = (x) => {
    return northing > 0 ? northing - _axis(x) : east.limit;
  };
  pavingCap(
    _along(a, bottom, 0.134),
    _along(b, bottom, 0.134),
    _along(b, limitAt(b), 0.134),
    _along(a, limitAt(a), 0.134),
    new M(0x584f45),
  );
  for (let i = 0; i < count; i++) {
    let x0 = a + width * i,
      x1 = a + width * (i + 1);
    for (let j = 0; j < 15; j++) {
      let centre = (x0 + x1) * 0.5;
      let hi = limitAt(centre) - Math.max(0, (j - 0.5 * (i & 1)) * span);
      let lo = Math.max(bottom, limitAt(centre) - (j + 1 - 0.5 * (i & 1)) * span);
      if (hi - lo < 0.031) {
        continue;
      }
      if (lo - bottom < 0.031) {
        lo = bottom;
      }
      let joint = r.get(0.00324, 0.0045),
        edge = r.get(0.0015, 0.0028);
      let offset = 0.00065 * Math.sin(1.912 * x1) + r.get(-0.0008, 0.0008);
      let core = shade(color, r.get(0.943, 1.057));
      let p = (k, inset, z) => {
        let x = k == 1 || k == 2 ? x1 - inset : x0 + inset;
        let d = k < 2 ? lo : hi;
        if (d > bottom + 0.002) {
          d += limitAt(x) - limitAt(centre);
        }
        return _along(x, d + (k < 2 ? inset : -inset), z);
      };
      let top = Array.from({ length: 4 }, () => new V()),
        mid = Array.from({ length: 4 }, () => new V()),
        base = Array.from({ length: 4 }, () => new V());
      for (let k = 0; k < 4; k++) {
        let z = 0.145 + offset + r.get(-0.00031, 0.00033);
        top[k] = p(k, joint + edge, z);
        mid[k] = p(k, joint, z - 0.0036);
        base[k] = p(k, joint, 0.133);
      }
      let stone = new M(core, -0.694);
      pavingCap(top[0].clone(), top[1].clone(), top[2].clone(), top[3].clone(), stone);
      for (let k = 0; k < 4; k++) {
        let next = (k + 1) % 4;
        quad(mid[k].clone(), mid[next].clone(), top[next].clone(), top[k].clone(), stone);
        quad(base[k].clone(), base[next].clone(), mid[next].clone(), mid[k].clone(), new M(shade(core, 0.69), -0.694));
      }
      if (r.get() < 0.47 && hi - lo > 0.044) {
        let q = _along(r.get(x0 + 0.023, x1 - 0.023), r.get(lo + 0.021, hi - 0.021), 0.145 + offset);
        _chip(
          r,
          q.clone(),
          r.get(0.0034, 0.012),
          r.get(0.00076, 0.0028),
          new M(r.choose([0x7c7772, 0x544e48, 0x5c514c, 0xa09085, 0xbeb4a0])),
          4,
          r.get(0.56, 0.89),
        );
      }
    }
  }
}

export function neighbourhood(b, side) {
  group('Willcocks / poured panels, turf and returns');
  let a = b.start + _corner,
    t = b.end - _corner;
  let r = new pavingRandom((76317 + side * 127 + b.start) >>> 0);
  pavingLanding(b, 1, side);
  pavingLanding(b, -1, side);
  coping(b, side, a, t);
  let library = side > 0 && b.start > 10;
  if (library) {
    _walk(r, a, 226, b.inner, b.outer, 1.59);
    collegeSetts(226, 261, 167, 0.45, 0xbbb9b5);
    collegeSetts(261, 302.118, 175, 0.46, 0x756f70, 9.29);
    collegeSetts(302.118, t, 32, 0.46, 0x756f70, 9.04, b.kerb + 0.195);
  } else {
    _walk(r, a, t, b.inner * side, b.outer * side, b.start < 10 ? 1.735 : 1.59);
  }
  if (side < 0 && b.start > 10) {
    let border = -b.outer,
      limit = -b.limit;
    let lip = (l, h, m) => {
      _apron(l, h, border, limit, 0.138, m);
    };
    lip(a, 176.45, tile('sidewalk', 2.1));
    _apron(176.45, 190, border, limit, 0.133, new M(0x675c54));
    for (let j = 0; j < 7; j++) {
      let x = 176.45 + j * (13.55 / 7);
      _apron(x, x + 13.55 / 7 - 0.008, border, limit, 0.141, tile('sidewalk', 2.1, 0xebe7de));
    }
    lip(190, 195.4, tile('sidewalk', 2.1));
    gardenEdge(195.4, 208.2);
    lip(208.2, 210.9, tile('sidewalk', 2.1));
    gardenEdge(210.9, 216.695);
    lip(216.695, 218.756, tile('sidewalk', 2.1));
    gardenEdge(218.756, driveStart - 0.165);
    lip(driveStart - 0.165, driveStart, new M(0x65594d));
    garageRear();
    lip(driveEnd, driveEnd + 0.165, new M(0x65594d));
    gardenEdge(driveEnd + 0.165, 247.23);
    lip(247.23, 252.26, tile('sidewalk', 2.1));
    gardenEdge(252.26, 291.08);
    huronForecourt();
  } else {
    if (library) {
      _apron(a, 226, b.outer, b.limit, 0.138, new M(0x594638, -0.693));
      _apron(261, t, b.inner, b.limit, 0.1247, new M(0x51493f));
    } else {
      _apron(a, t, b.outer * side, b.limit * side, 0.138, new M(0x594638, -0.693));
    }
    if (b.start < 10) {
      let north = [
        13.9, 15.76, 24.7, 30.58, 32.33, 37.62, 46.86, 49.54, 56.25, 71.89, 73.84, 82.93, 84.73, 90.58, 111.4, 115.2,
      ];
      let south = [14.3, 15.86, 27.48, 29.3, 39.88, 41.67, 54.38, 56.16, 73.55, 75.43, 88.41, 118.75];
      let open = (x) => {
        if ((x >= 63.06 && x <= 67.11) || (x >= 94.94 && x <= 102.66)) {
          return true;
        }
        if (side < 0) {
          if (x >= 103.38 && x <= 109.74) {
            return true;
          }
          for (let p of south) {
            if (Math.abs(x - p) < 0.77) {
              return true;
            }
          }
        } else {
          if (x > 117.5) {
            return true;
          }
          for (let p of north) {
            if (Math.abs(x - p) < 0.77) {
              return true;
            }
          }
        }
        return false;
      };
      for (let k = 0; k < 2540; k++) {
        let x = r.get(a, t);
        if (open(x)) {
          continue;
        }
        let p = _along(x, side * r.get(9.855, 10.214), 0.138);
        if (r.get() < 0.47) {
          let color = r.choose([0x475d2b, 0x67783c, 0x736537, 0x708445]);
          for (let j = 0; j < 4; j++) {
            tuft(r, p.clone(), r.get(0.024, 0.083), color, false);
          }
        } else {
          _chip(
            r,
            p.clone(),
            r.get(0.008, 0.031),
            r.get(0.003, 0.014),
            new M(r.choose([0x857153, 0x55442e, 0x917552]), -0.693),
            4,
          );
        }
      }
    }
  }
  let lawn = (x, y) => {
    let c = side * (b.kerb + 0.195),
      d = side * b.inner;
    pavingPlant(new Field(x, y, Math.min(c, d), Math.max(c, d), side, b), r.bits());
  };
  let hard = (x, y) => {
    let n = Math.max(1, Math.trunc(Math.round((b.inner - b.kerb) / 1.76)));
    for (let j = 0; j < n; j++) {
      let w = (b.inner - b.kerb - 0.195) / n,
        c = b.kerb + 0.195 + j * w;
      _apron(x, y, c * side, (c + w) * side, 0.133, new M(0x675b50));
      if (x == 301 && side < 0 && j == 1) {
        let step = (y - x) / 5;
        _walk(r, x, x + 2 * step, c * side, (c + w - 0.009) * side, 1.74, false);
        _walk(r, x + 3 * step, y, c * side, (c + w - 0.009) * side, 1.74, false);
      } else {
        _walk(r, x, y, c * side, (c + w - 0.009) * side, 1.74, false);
      }
    }
  };
  let entry = (e) => {
    if (e.start == driveStart) {
      pavingGarage();
      return;
    }
    let start = e.start - flare,
      end = e.end + flare,
      curb = b.kerb + 0.195;
    let cells = Math.max(10, Math.trunc(Math.ceil((end - start) / 0.145)));
    let p = (x, d) => {
      return _along(x, side * d, driveway(x, d, b, side));
    };
    let lane = b.start < 10;
    let binder = tile('road', 3, 0xe6dfd9),
      border = tile('sidewalk', 2, 0xd8cec6);
    for (let j = 0; j < cells; j++) {
      let u = start + ((end - start) * j) / cells,
        h = start + ((end - start) * (j + 1)) / cells;
      let m = duplicate(u < e.start || h > e.end || e.start == 190 ? border : binder);
      for (let [a, c] of [
        [curb, curb + 0.34],
        [curb + 0.34, b.inner],
      ]) {
        pavingCap(p(u, a), p(h, a), p(h, c), p(u, c), duplicate(lane && a == curb ? border : m));
      }
    }
    for (let x of [start, end]) {
      let a = p(x, curb),
        c = p(x, b.inner);
      quad(a.clone(), c.clone(), c.sub(Z.scale(0.088)), a.sub(Z.scale(0.088)), new M(0x75665b));
    }
    if (lane) {
      _apron(e.start, e.end, b.outer * side, b.limit * side, 0.139, duplicate(binder));
    }
  };
  let x = a;
  if (b.start > 10 && side < 0) {
    hard(x, 176.45);
    foregarden(r);
    x = 189.18;
  }
  for (let e of entries) {
    if (e.start < a || e.end > t || (side > 0 && e.southOnly)) {
      continue;
    }
    if (e.start == driveStart) {
      lawn(x, 208.2);
      hard(208.2, 210.9);
      x = 210.9;
    }
    if (x < e.start - flare - 0.0001) {
      lawn(x, e.start - flare);
    }
    entry(e);
    x = e.end + flare;
  }
  if (b.start > 10) {
    if (side < 0) {
      lawn(x, 246.62);
      lawn(246.62, 251.79);
      lawn(251.79, 301);
      hard(301, t);
      let w = (t - 301) / 5,
        start = 301 + w * 2,
        finish = start + w;
      let left = -(b.inner - 0.009),
        right = -0.5 * (b.inner + b.kerb + 0.195);
      serviceLid((start + finish) * 0.5, (left + right) * 0.5, 0.5 * w - 0.004, (right - left) * 0.5, false);
    } else {
      lawn(x, 302.118);
    }
    if (side < 0) {
      bond(r, 241.8, 242.94, -7.58, -6.24, 0.241, 0.139, 0x9f9588);
    }
  } else {
    lawn(x, t);
  }
}

export function marking(r, x0, x1, y0, y1, z, wear, ink = 0, camber = false) {
  class Point {
    constructor(p = new V(), d = 0) {
      this.p = p;
      this.d = d;
    }
  }
  let transit = Math.abs(x0 - spadina) < 14;
  let dx = transit ? 0.051 : 0.053,
    dy = transit ? 0.081 : 0.056;
  let nx = Math.max(1, Math.trunc(Math.ceil((x1 - x0) / dx))),
    ny = Math.max(1, Math.trunc(Math.ceil((y1 - y0) / dy)));
  let at = (i, j) => {
    let x = x0 + ((x1 - x0) * (i + (i && i != nx ? r.get(-0.23, 0.23) : 0))) / nx;
    let y = y0 + ((y1 - y0) * (j + (j && j != ny ? r.get(-0.24, 0.24) : 0))) / ny;
    let tyre =
      pulse((Math.abs(Math.abs(x - spadina) - 7.4) - 0.74) / 0.211) +
      pulse((Math.abs(Math.abs(x - spadina) - 10.83) - 0.74) / 0.226);
    if (camber) {
      tyre = pulse((Math.abs(Math.abs(y) - 1.94) - 0.74) / 0.213);
    }
    let age = wear * (0.94 + 0.47 * Math.sin(7.3 * x + 3.81 * y) + 1.23 * tyre);
    if (transit) {
      let petal = 0.67 * Math.sin(37.18 * x + 7.76 * y) * Math.sin(2.6 * y + 9.44 * x);
      let stripe = 1.075 * pulse((y - y0 - 0.685 + 0.315 * Math.sin(x * 5.14)) / 0.21);
      age = wear * (0.612 + 0.304 * Math.sin(7.3 * x + 3.81 * y) + 1.18 * tyre + petal + stripe);
    }
    return new Point(camber ? _along(x, y, groundRoad(x, Math.abs(y), east) + z) : new V(x, y, z), r.get() - age);
  };
  let part = (a, b, c, m) => {
    let clip = Array.from({ length: 4 }, () => new V());
    let count = 0;
    let add = (p, q) => {
      if (p.d > 0) {
        clip[count++] = p.p;
      }
      if (Math.trunc(p.d > 0) != Math.trunc(q.d > 0)) {
        clip[count++] = p.p.add(q.p.sub(p.p.clone()).scale(p.d / (p.d - q.d))).sub(Z.scale(0.00086));
      }
    };
    add(a, b);
    add(b, c);
    add(c, a);
    if (
      count >= 3 &&
      clip[1]
        .sub(clip[0].clone())
        .cross(clip[count - 1].sub(clip[0].clone()))
        .len() > 1e-6
    ) {
      pavingCap(clip[0].clone(), clip[1].clone(), clip[2].clone(), clip[count - 1].clone(), m);
    }
  };
  let prev = Array.from({ length: nx + 1 }, () => new Point()),
    row = Array.from({ length: nx + 1 }, () => new Point());
  for (let j = 0; j <= ny; j++) {
    for (let i = 0; i <= nx; i++) {
      row[i] = at(i, j);
      if (i && j) {
        let a = prev[i - 1],
          b = prev[i],
          c = row[i],
          d = row[i - 1];
        let m = new M(ink ? shade(ink, r.get(0.922, 1.078)) : r.choose([0xded9cd, 0xe4ded6, 0xebe4da]));
        if (transit) {
          let t = Math.abs(a.p.x - spadina);
          let wheel = pulse((Math.abs(t - 7.4) - 0.74) / 0.28) + pulse((Math.abs(t - 10.83) - 0.74) / 0.27);
          let pigment = blendColor(0xb8b2a8, 0x897f73, unit(wheel * 0.83 + wear - 0.128));
          m = new M(shade(pigment, r.get(0.973, 1.021)));
        }
        let first = scene.v.length;
        if (Math.min(a.d, b.d, c.d, d.d) > 0) {
          pavingCap(a.p.clone(), b.p.clone(), c.p.clone(), d.p.clone(), m);
        } else {
          if (r.get() < 0.5) {
            part(a, b, c, m);
            part(a, c, d, m);
          } else {
            part(a, b, d, m);
            part(b, c, d, m);
          }
        }
        if (transit) {
          for (let k = first; k < scene.v.length; k++) {
            let p = scene.v[k].p.clone();
            let chip = 0.94 + 0.051 * Math.sin(32.54 * p.x + 9.18 * p.y) * Math.sin(6.21 * p.x - 27.98 * p.y);
            scene.v[k].rgb = shade(m.col | 0, chip) >>> 0;
          }
        }
      }
    }
    [prev, row] = [row, prev];
  }
}

// Circular Toronto chevron grille inside a square casting. The waterway
// continues below the rim, including the openings between the diagonal ribs.
export function cityGrate(centre, yaw) {
  let r = new pavingRandom((123 * centre.x + 618) >>> 0);
  let u = new V(Math.cos(yaw), Math.sin(yaw), 0),
    w = Z.cross(u);
  let p = (a, b, z) => {
    return centre.add(u.scale(a)).add(w.scale(b)).add(Z.scale(z));
  };
  let rim = new M(0x544c45, 0.061),
    lip = new M(0x685e57, 0.061),
    web = new M(0x413632, 0.061);
  let floor = centre.sub(Z.scale(0.079));
  box(floor.sub(new V(0.332, 0.332, 0.047)), floor.add(new V(0.332, 0.332, 0.029)), new M(0x211f1e));
  for (let j = 0; j < 48; j++) {
    let at = (k, band) => {
      let t = (k * PI) / 24,
        co = Math.cos(t),
        si = Math.sin(t);
      let dist = [0.285, 0.285, 0.291, 0.304, 0.309, 0.332 / Math.max(Math.abs(co), Math.abs(si))];
      let z = [-0.065, 0.001, 0.004, 0.004, 0.001, 0];
      return p(co * dist[band], si * dist[band], z[band]);
    };
    let mat = [duplicate(web), duplicate(lip), duplicate(rim), new M(0x322923), duplicate(rim)];
    for (let i = 0; i < 5; i++) {
      quad(at(j, i), at(j, i + 1), at(j + 1, i + 1), at(j + 1, i), duplicate(mat[i]));
    }
  }
  let bar = (a, b) => {
    let n = Z.cross(b.sub(a)).unit().scale(0.012);
    let oxide = new M(r.choose([0x5f5349, 0x5d5045, 0x675c52, 0x51483e]), 0.061);
    pavingCap(a.sub(n.scale(0.78)), b.sub(n.scale(0.78)), b.add(n.scale(0.78)), a.add(n.scale(0.78)), duplicate(oxide));
    for (let s of [-1, 1]) {
      let h = n.scale(s);
      quad(
        a.add(h.scale(0.78)),
        b.add(h.scale(0.78)),
        b.add(h).sub(Z.scale(0.0022)),
        a.add(h).sub(Z.scale(0.0022)),
        duplicate(lip),
      );
      quad(
        a.add(h).sub(Z.scale(0.0022)),
        b.add(h).sub(Z.scale(0.0022)),
        b.add(h).sub(Z.scale(0.025)),
        a.add(h).sub(Z.scale(0.025)),
        duplicate(web),
      );
    }
    for (let i = 0; i < 7; i++) {
      let l = a.add(b.sub(a).scale(r.get(0.06, 0.95))).add(n.scale(r.get(-0.72, 0.72)));
      _chip(r, l.clone(), r.get(0.002, 0.008), 0.0009, new M(r.choose([0x604636, 0x6d513e, 0x443026])), 4, 0.69);
    }
  };
  bar(p(-0.29, 0, 0.0028), p(0.29, 0, 0.0028));
  for (let j = -7; j <= 5; j++) {
    for (let t of [1, -1]) {
      let d = 0.049 * j,
        s = 0.84,
        rad = 0.29;
      let q = Math.sqrt((1 + s * s) * rad * rad - d * d);
      let a = Math.max(0.008, (-d * s - q) / (1 + s * s)),
        b = (-d * s + q) / (1 + s * s);
      bar(p(d + s * a, t * a, 0.0023), p(d + s * b, t * b, 0.0023));
    }
  }
  for (let i of [-1, 1]) {
    for (let j of [-1, 1]) {
      let bolt = p(0.271 * i, 0.271 * j, 0.0006);
      rod(bolt.clone(), bolt.add(Z.scale(0.003)), 0.015, duplicate(web), 6);
      for (let k = 0; k < 34; k++) {
        let a = r.get(0.145, 0.331),
          b = r.get(0.145, 0.331);
        if (a * a + b * b < 0.098) {
          continue;
        }
        _chip(
          r,
          p(i * a, j * b, 0.0005),
          r.get(0.002, 0.016),
          0.0013,
          new M(r.choose([0x794c35, 0x6d503f, 0x55402f, 0x615241])),
          4,
          0.72,
        );
      }
    }
  }
}

// Repaired expansion cracks are partly filled with hot bitumen. A
// slightly proud middle, tapered shoulders and loose grit give the seams
// different silhouettes from the deeper open fractures beside them.
export function seal(r, joints, width, follow = false) {
  let base = (p) => {
    return follow ? _along(p.x, p.y, groundRoad(p.x, Math.abs(p.y), east)) : new V(p.x, p.y, roadEdge);
  };
  let drift = 0,
    thickness = width;
  let previous = Array.from({ length: 4 }, () => new V()),
    row = Array.from({ length: 4 }, () => new V());
  let started = false;
  let start = joints[0].clone();
  for (let t of joints.slice(1)) {
    let end = t.clone(),
      across = Z.cross(end.sub(start)).unit();
    let n = Math.max(2, Math.trunc(Math.ceil(end.sub(start).len() / 0.084)));
    for (let j = started ? 1 : 0; j <= n; j++) {
      let k = j / n;
      drift = 0.716 * drift + r.get(-0.024, 0.024);
      thickness = 0.57 * thickness + width * r.get(0.278, 0.683);
      let q = start.add(end.sub(start).scale(k)).add(across.scale(drift * Math.sin(PI * k)));
      let height = r.get(0.00151, 0.0024);
      for (let s of [-1, 1]) {
        let spread = s * thickness;
        row[s < 0 ? 0 : 3] = base(q.add(across.scale(spread * r.get(1.19, 1.97)))).sub(Z.scale(0.0007));
        row[s < 0 ? 1 : 2] = base(q.add(across.scale(spread))).add(Z.scale(height));
      }
      if (started) {
        let dark = new M(shade(0x3b3636, r.get(0.91, 1.08)), 0.038);
        for (let i = 1; i < 4; i++) {
          pavingCap(
            previous[i - 1].clone(),
            previous[i].clone(),
            row[i].clone(),
            row[i - 1].clone(),
            i == 2 ? duplicate(dark) : new M(0x4a4240),
          );
        }
      }
      if (r.get() < 0.264) {
        let a = base(q.add(across.scale(thickness * r.get(-2, 2))));
        _chip(
          r,
          a.clone(),
          r.get(0.003, 0.021),
          r.get(0.0017, 0.0035),
          new M(r.choose([0x494341, 0x3d3836, 0x544944])),
          4,
          0.6,
        );
      }
      copyRows(row, 4, previous);
      started = true;
    }
    start = end;
  }
}

// A surveyed repair shares the actual broken surface, including the steep
// sides of each rut. Insert the repair edges along the original scan lines.
// Neighbouring bands see identical intersections, even after Float32 storage.
function repairedBand(a, b, c, d, material, patches) {
  const lo = Math.min(a.x, d.x), hi = Math.max(b.x, c.x);
  const local = patches.filter(p => p.s < d.y && p.n > a.y && p.w < hi && p.e > lo);
  if (!local.length) return pavingCap(a, b, c, d, material);
  function row(left, right) {
    const cuts = [];
    for (const {ring} of local) {
      for (let i = 0; i < ring.length; i++) {
        const u = ring[i], v = ring[(i + 1) % ring.length];
        if ((u.y > left.y) === (v.y > left.y)) continue;
        const x = u.x + (v.x - u.x) * (left.y - u.y) / (v.y - u.y);
        if (x > left.x && x < right.x) cuts.push(x);
      }
    }
    const out = [left];
    for (const x of cuts.sort((u, v) => u - v)) {
      if (x - out.at(-1).x < 0.0001 || right.x - x < 0.0001) continue;
      const h = left.z + (right.z - left.z) * (x - left.x) / (right.x - left.x);
      out.push(new V(x, left.y, h));
    }
    out.push(right);
    return out;
  }
  function emit(u, v, w) {
    const x = (u.x + v.x + w.x) / 3, y = (u.y + v.y + w.y) / 3;
    const cell = local.find(({ring}) => ring.every((p, i) => {
      const q = ring[(i + 1) % ring.length];
      return (q.x - p.x) * (y - p.y) >= (q.y - p.y) * (x - p.x);
    }));
    wedge(u, v, w, cell?.coat ?? material);
  }
  const lower = row(a, b), upper = row(d, c);
  let i = 0, j = 0;
  while (i + 1 < lower.length || j + 1 < upper.length) {
    const x = lower[i + 1], y = upper[j + 1];
    if (!y || (x && Math.abs(x.x - upper[j].x) <= Math.abs(y.x - lower[i].x))) {
      emit(lower[i], x, upper[j]);
      i++;
    } else {
      emit(lower[i], y, upper[j]);
      j++;
    }
  }
}

export function trench(r, a, u, t, tint, patches) {
  let nx = 14,
    ny = 11;
  let old = Array.from({ length: 15 }, () => new V()),
    row = Array.from({ length: 15 }, () => new V());
  for (let i = 0; i <= ny; i++) {
    for (let j = 0; j <= nx; j++) {
      let p = a.add(u.scale(j / nx)).add(t.scale(i / ny));
      p.x += r.get(-0.023, 0.023);
      p.y += r.get(-0.018, 0.018);
      r.get(); // retain the random stream of the sealant and worn edge
      row[j] = p;
      if (i && j) {
        const coat = tile('road', 2.9, shade(tint, r.get(0.971, 1.024)));
        const ring = [old[j - 1].clone(), old[j].clone(), row[j].clone(), row[j - 1].clone()];
        const x = ring.map(p => p.x), y = ring.map(p => p.y);
        patches.push({ring, coat, s:Math.min(...y), n:Math.max(...y), w:Math.min(...x), e:Math.max(...x)});
      }
    }
    copyRows(row, nx + 1, old);
  }
  seal(r, [a.clone(), a.add(u), a.add(u).add(t), a.add(t), a.clone()], 0.024);
}

export function huronRepairs(patches) {
  let r = new pavingRandom(470031);
  trench(r, new V(316.87, -3.51), new V(1.563, 0.187), new V(-0.34, 2.031), 0xcfc9c1, patches);
  trench(r, new V(317.02, 3.87), new V(0.738, 0.01), new V(-0.014, 1.482), 0xe6dfd8, patches);
  seal(
    r,
    [new V(314.507, -7.33), new V(315.78, -6.43), new V(319.66, -5.75), new V(321.34, -4.17), new V(322.95, -3.84)],
    0.013,
  );
  seal(
    r,
    [new V(314.5, 1.31), new V(315.27, 0.289), new V(316.87, -3.49), new V(317.06, -5.98), new V(316.69, -8.46)],
    0.014,
  );
  seal(
    r,
    [new V(314.524, -5.89), new V(315.97, -5.63), new V(317.17, -5.37), new V(320.79, -4.82), new V(322.82, -4.15)],
    0.0094,
  );
  seal(
    r,
    [new V(315.211, -9.32), new V(315.78, -6.43), new V(318.43, -3.32), new V(321.665, -0.55), new V(322.93, 1.19)],
    0.011,
  );
  seal(
    r,
    [new V(315.161, 5.41), new V(317.02, 3.87), new V(317.04, 0.26), new V(316.62, -1.44), new V(316.21, -2.56)],
    0.012,
  );
  seal(r, [new V(317.02, 3.87), new V(320.72, 4.54), new V(322.93, 5.91)], 0.0098);
  seal(
    r,
    [
      new V(314.51, 0.83),
      new V(316.32, 1.445),
      new V(317.73, 1.633),
      new V(320.46, 1.95),
      new V(320.62, 1.25),
      new V(322.91, 1.38),
    ],
    0.024,
  );
  seal(
    r,
    [
      new V(314.498, 2.01),
      new V(315.197, 2.25),
      new V(316.11, 1.23),
      new V(319.85, 0.04),
      new V(321.03, -1.35),
      new V(322.95, -1.61),
    ],
    0.017,
  );
  seal(
    r,
    [new V(318.32, -0.21), new V(320.99, 0.058), new V(321.48, 2.952), new V(321.21, 4.737), new V(322.88, 6.27)],
    0.011,
  );
  seal(r, [new V(315.25, 7.9), new V(317.384, 8.13), new V(320.97, 8.27), new V(322.8, 8.987)], 0.017);
  seal(r, [new V(301.41, 2.71), new V(303.644, 2.935), new V(305.96, 2.716), new V(306.384, 3.29)], 0.011, true);
  seal(
    r,
    [new V(306.481, 3.2), new V(305.739, 2.063), new V(305.511, 1.26), new V(304.808, 0.43), new V(304.96, -2.301)],
    0.013,
    true,
  );
  seal(
    r,
    [new V(307.471, 3.132), new V(308.427, 1.594), new V(309.474, 1.784), new V(311.27, 0.03), new V(314.451, 0.83)],
    0.016,
    true,
  );
  seal(
    r,
    [new V(309.91, 4.15), new V(309.72, 3.18), new V(309.981, 1.312), new V(309.52, -0.531), new V(306.63, -2.138)],
    0.013,
    true,
  );
  seal(
    r,
    [new V(302.246, 0.811), new V(304.917, 1.383), new V(307.97, 0.965), new V(309.726, 1.093), new V(313.462, 2.99)],
    0.012,
    true,
  );
  seal(
    r,
    [
      new V(305.149, -4.227),
      new V(304.96, -2.46),
      new V(305.937, -1.72),
      new V(308.86, -1.53),
      new V(311.44, -1.06),
      new V(314.37, 0.015),
    ],
    0.01,
    true,
  );
  seal(r, [new V(309.994, -4.09), new V(309.721, -3.625), new V(308.56, -1.51), new V(308.138, -0.37)], 0.016, true);
  for (let i = 0; i < 1527; i++) {
    let x = r.get(301.48, 311.473);
    let d = (i % 3 ? -1 : 1) * (4.244 - 0.238 * Math.pow(r.get(), 2.3));
    let size = r.get(0.003, 0.019);
    let p = _along(x, d, groundRoad(x, Math.abs(d), east));
    _chip(
      r,
      p.clone(),
      size,
      r.get(0.0014, 0.0062),
      new M(r.choose([0x714c32, 0x8b6949, 0x785840, 0x926e4a, 0x514030])),
      4,
      0.48,
    );
  }
}

// The wet toe of the kerb carries leaf stalks and darker sediment.
export function pavingThroat(r, grate, dir) {
  let width = 0.718;
  let a = grate.x - width * 0.5,
    b = grate.x + width * 0.5;
  let road = tile('road', 2.96, 0xf0e9df);
  pavingLevel(a, b, -13.7, grate.y - 0.332, roadEdge, duplicate(road));
  pavingLevel(a, b, grate.y + 0.332, 13.3, roadEdge, duplicate(road));
  pavingLevel(a, grate.x - 0.332, grate.y - 0.332, grate.y + 0.332, roadEdge, duplicate(road));
  pavingLevel(grate.x + 0.332, b, grate.y - 0.332, grate.y + 0.332, roadEdge, duplicate(road));
  cityGrate(grate.clone(), PI * 0.5);
  for (let i = 0; i < 765; i++) {
    let k = r.get(),
      u = r.get(-1, 1);
    let y = grate.y + u * (0.345 + 3.51 * u * u);
    let x = grate.x + dir * (0.352 - 0.227 * k * k);
    if (Math.abs(y - grate.y) < 0.343 && Math.abs(x - grate.x) < 0.333) {
      continue;
    }
    let p = new V(x, y, 0.00215);
    _chip(
      r,
      p.clone(),
      r.get(0.0035, 0.022),
      r.get(0.0006, 0.0043),
      new M(r.choose([0x5f4c3b, 0x61442e, 0x4e372a, 0x6f523f, 0x78533b, 0x71593f])),
      4,
      0.57,
    );
  }
}

// The walk over Huron shows deep cracks and an exposed patch along the
// kerb. Give each fracture two shoulders, a steep torn edge and a dark bed.
export function huronCrossing() {
  group('Huron / asphalt breaks and inlet');
  const patches = [];
  huronRepairs(patches);
  let r = new pavingRandom(840062);
  marking(r, 306, 306.36, -4.21, -0.054, 0.00215, 0.056, 0xe7e4da, true);
  marking(r, 296.21, 306.36, -0.054, 0.054, 0.00215, 0.026, 0xe7ac41, true);
  let left = huron - huronHalf,
    right = huron + huronHalf,
    lip = right - 0.718;
  let road = tile('road', 3.2, 0xeee9e2),
    repair = tile('road', 3.2, 0xded7cf),
    scar = new M(0x363238);
  let count = 4,
    cols = count * 9 + 2;
  let a = Array.from({ length: 38 }, () => new V()),
    b = Array.from({ length: 38 }, () => new V());
  let walk = Array(4).fill(0);
  let positions = [-2.86, -1.42, 0.872, 2.74];
  let steps = 316;
  for (let j = 0; j <= steps; j++) {
    let y = -13.7 + (27 * j) / steps;
    b[0] = new V(left + 0.718, y, roadEdge);
    b[cols - 1] = new V(lip, y, roadEdge);
    for (let k = 0; k < count; k++) {
      walk[k] = walk[k] * 0.831 + r.get(-0.031, 0.031);
      let x = huron + positions[k] + 0.242 * Math.sin(y * 0.57 + 2.1 * k) + 0.19 * Math.cos(y * 1.13 + k) + walk[k];
      x = clamp(x, left + 0.839, right - 0.839);
      let gate = blend(-13, -7, y) * blend(12, 9, y);
      let pressure = 0.36 + 0.31 * Math.cos(y * 0.781 + 2.41 * k) + r.get(0.11, 0.33);
      let width = r.get(0.0023, 0.0069) * pressure;
      let mid = 5 + k * 9;
      b[mid] = new V(x, y, roadEdge - 0.01 * gate);
      for (let s of [-1, 1]) {
        b[mid + s] = new V(x + s * width, y, roadEdge - 0.006 * gate);
        b[mid + 2 * s] = new V(x + s * width * 1.55, y, roadEdge - 0.0016 * gate);
        b[mid + 3 * s] = new V(x + s * (0.024 + width * 2), y, roadEdge + 0.00064 * gate);
        b[mid + 4 * s] = new V(x + s * 0.105, y, roadEdge - 0.00081 * gate);
      }
    }
    if (j) {
      for (let k = 1; k < cols; k++) {
        let m = (k - 1) % 9;
        let centre = m == 4 || m == 5;
        let mat =
          centre && y > -11 && y < 11
            ? duplicate(scar)
            : (m == 3 || m == 6) && y > -9 && y < 8
              ? new M(r.choose([0x514743, 0x453e3b, 0x615550]))
              : duplicate(k < 6 ? repair : road);
        repairedBand(a[k - 1], a[k], b[k], b[k - 1], mat, patches);
      }
    }
    copyRows(b, cols, a);
  }
  let grate = new V(right - 0.359, 3.676, roadEdge),
    opposite = new V(left + 0.359, 7.993, roadEdge);
  pavingThroat(r, grate.clone(), 1);
  pavingThroat(r, opposite.clone(), -1);
  for (let j = 0; j < 24; j++) {
    let x = r.get(left + 0.73, right - 0.73),
      y = r.get(-11, 11);
    let angle = r.get(-0.8, 0.8);
    let prev = new V(x, y, 0.0033);
    let n = Math.trunc(r.get(7, 64));
    for (let i = 0; i < n; i++) {
      angle = 0.91 * angle + r.get(-0.24, 0.24);
      x += r.get(0.042, 0.16) * Math.cos(angle);
      y += 0.145 * Math.sin(angle) + r.get(-0.015, 0.015);
      if (x > right || (Math.abs(y - grate.y) < 0.39 && x > lip)) {
        break;
      }
      let q = new V(x, y, 0.0033);
      rib(prev.clone(), q.clone(), r.get(0.0029, 0.011), new M(r.choose([0x323033, 0x433b37, 0x413d3d])));
      if (i % 3 == 0) {
        _chip(r, q.clone(), r.get(0.003, 0.011), 0.0021, new M(0x6b645c), 4);
      }
      prev = q;
    }
  }
  for (let i = 0; i < 1793; i++) {
    let x = r.get(left, right),
      y = r.get(-9, 7);
    if (x > lip && Math.abs(y - grate.y) < 0.38) {
      continue;
    }
    if (x < left + 0.718 && Math.abs(y - opposite.y) < 0.38) {
      continue;
    }
    _chip(
      r,
      new V(x, y, 0.002),
      r.get(0.0029, 0.012),
      0.0024,
      new M(r.choose([0x817667, 0x494139, 0x736b5d, 0x444243])),
      4,
    );
  }
  for (let s of [-1, 1]) {
    let y = s < 0 ? -9.36 : 6.97;
    if (s < 0) {
      marking(r, huron, right - 0.22, y, y + 0.256, 0.0038, 0.115);
    } else {
      marking(r, left + 0.04, huron, y + 1.389, y + 1.668, 0.0038, 0.111);
    }
  }
}

export function georgeCrossing() {
  group('St George / flush granite crosswalk');
  let r = new pavingRandom(472021);
  let left = george - georgeHalf,
    right = george + georgeHalf;
  let nx = 52,
    ny = 16;
  let point = (i, j, z) => {
    return new V(left + ((right - left) * i) / nx, 0.26 + (3.68 * j) / ny, z);
  };
  pavingLevel(left, right, 0.26, 3.94, -0.0015, new M(0x4f4b47));
  for (let i = 0; i < nx; i++) {
    for (let j = 0; j < ny; j++) {
      let z = 0.006 + r.get(-0.0011, 0.0011);
      let c = j == 0 || j == ny - 1 ? 0x696563 : i % 13 == 0 ? 0x968e81 : 0x908379;
      let color = tile('sidewalk', 2.1, shade(c, r.get(1.088, 1.227)));
      let a = point(i + 0.023, j + 0.023, z),
        b = point(i + 0.977, j + 0.023, z);
      let u = point(i + 0.977, j + 0.977, z),
        v = point(i + 0.023, j + 0.977, z);
      pavingCap(a.clone(), b.clone(), u.clone(), v.clone(), duplicate(color));
      for (let [p, q] of [
        [a, b],
        [b, u],
        [u, v],
        [v, a],
      ]) {
        let n = q.sub(p).cross(Z).unit().scale(0.0031).sub(Z.scale(0.008));
        pavingCap(p.clone(), q.clone(), q.add(n), p.add(n), duplicate(color));
      }
    }
  }
}

// The paving stops at a square of dark mulch. Each planting pit rises
// slightly towards the roots and is cut out of the surrounding surface.
export function treePit(r, x0, y0, west, eastWell, south, north, rotated = false) {
  let soil = (x, y) => {
    let r = Math.hypot(x - x0, y - y0);
    if (rotated) {
      y += _axis(x);
    }
    return new V(x, y, 0.1335 + 0.014 * pulse(r / 0.376));
  };
  let old = Array.from({ length: 18 }, () => new V()),
    row = Array.from({ length: 18 }, () => new V());
  for (let i = 0; i <= 16; i++) {
    for (let j = 0; j <= 17; j++) {
      let x = west + ((eastWell - west) * i) / 16,
        y = south + ((north - south) * j) / 17;
      row[j] = soil(x, y).add(Z.scale(r.get(-0.0024, 0.0022)));
      if (i && j) {
        pavingCap(
          old[j - 1].clone(),
          row[j - 1].clone(),
          row[j].clone(),
          old[j].clone(),
          new M(shade(0x59422f, r.get(0.84, 1.07)), -0.714),
        );
      }
    }
    copyRows(row, 18, old);
  }
  for (let i = 0; i < 617; i++) {
    let x = r.get(west + 0.011, eastWell - 0.012),
      y = r.get(south + 0.011, north - 0.011);
    let p = soil(x, y);
    if (i % 9 == 0) {
      for (let j = 0; j < 4; j++) {
        tuft(r, p.clone(), r.get(0.017, 0.072), r.choose([0x4b6333, 0x567232, 0x7f803e]), false);
      }
    } else {
      _chip(
        r,
        p.clone(),
        r.get(0.006, 0.029),
        r.get(0.0029, 0.012),
        new M(r.choose([0x413121, 0x735039, 0x66543f, 0x523926]), -0.714),
        5,
        r.get(0.29, 0.68),
      );
    }
  }
  for (let i = 0; i < 8; i++) {
    let t = i * PI * 0.25 + r.get(-0.166, 0.166);
    let old = new V();
    for (let j = 0; j <= 6; j++) {
      let a = t + 0.127 * Math.sin(1.08 * j + t),
        s = 0.084 * j;
      let p = soil(x0 + s * Math.cos(a), y0 + s * Math.sin(a)).sub(Z.scale(0.003));
      if (j) {
        rod(old.clone(), p.clone(), 0.027 - 0.0035 * (j - 1), new M(0x43342a), 5, 0.027 - 0.0035 * j);
      }
      old = p;
    }
  }
}

// Running-bond extension of the Wetmore court. The half course begins at
// the same northing as the courtyard, meeting the curved public return.
export function huronVerge() {
  group('Huron north-west / grey setts and planted tree well');
  let x0 = east.end - 3.41,
    x1 = east.end - 0.194;
  let lo = 9.04,
    hi = 37.711,
    pitch = (x1 - x0) / 14;
  let south = lo + 48.5 * 0.46,
    north = lo + 52 * 0.46;
  let west = x0 + pitch,
    eastWell = x0 + 7 * pitch;
  let r = new pavingRandom(72281574);
  let start = (x) => {
    return _axis(x) + east.limit;
  };
  let point = (x, y, z) => {
    return new V(x, y + (start(x) - lo) * (1 - blend(lo, lo + 0.418, y)), z);
  };
  pavingCap(point(x0, lo, 0.128), point(x1, lo, 0.128), point(x1, hi, 0.128), point(x0, hi, 0.128), new M(0x514a43));
  for (let k = 0; k < 14; k++) {
    let l = x0 + k * pitch + 0.0038,
      b = l + pitch - 0.0076;
    for (let i = 0; i < 63; i++) {
      let y = lo + 0.46 * i - (k & 1 ? 0.23 : 0);
      let a = Math.max(y, lo),
        c = Math.min(y + 0.46, hi);
      if (k >= 1 && k < 7) {
        if (a >= south - 0.0001 && c <= north + 0.0001) {
          continue;
        }
        if (a < south && c > south) {
          c = south;
        }
        if (c > north && a < north) {
          a = north;
        }
      }
      if (c - a < 0.013) {
        continue;
      }
      let z = 0.145 + r.get(-0.0016, 0.0014);
      let stone = new M(shade(0x756f70, r.get(0.932, 1.068)), -0.694);
      let base = Array.from({ length: 4 }, () => new V()),
        top = Array.from({ length: 4 }, () => new V());
      for (let j = 0; j < 4; j++) {
        let x = j == 1 || j == 2 ? b : l,
          t = j < 2 ? a + 0.0041 : c - 0.0041;
        top[j] = point(x, t, z);
        base[j] = point(x, t, 0.126);
      }
      pavingCap(top[0].clone(), top[1].clone(), top[2].clone(), top[3].clone(), stone);
      for (let j = 0; j < 4; j++) {
        let n = (j + 1) % 4;
        quad(base[j].clone(), base[n].clone(), top[n].clone(), top[j].clone(), new M(j % 2 ? 0x60574e : 0x5a5249));
      }
    }
  }
  for (let i = 0; i < 17; i++) {
    let a = lo + ((hi - lo) * i) / 17,
      b = lo + ((hi - lo) * (i + 1)) / 17;
    let prev = Array.from({ length: 6 }, () => new V());
    for (let j = 0; j <= 7; j++) {
      let y = a + ((b - a - 0.006) * j) / 7,
        t = r.get(0.0001, 0.0092);
      let row = [
        point(x1, y, 0.053),
        point(x1, y, 0.144),
        point(east.end - 0.019 - t, y, 0.144),
        point(east.end - 0.006 - t, y, 0.14 - 0.65 * t),
        point(east.end, y, 0.122 - t),
        point(east.end, y, -0.021),
      ];
      if (j) {
        for (let s = 0; s < 5; s++) {
          let m = s == 4 ? tile('curb', 1.85, 0xb5b0ab) : tile('sidewalk', 2.1, 0xd8cec3);
          pavingCap(prev[s].clone(), prev[s + 1].clone(), row[s + 1].clone(), row[s].clone(), m);
        }
      }
      copyRows(row, 6, prev);
    }
    pavingLevel(x1, east.end, b - 0.006, b, 0.134, new M(0x776a5d));
  }
  treePit(r, 312, 32.16, west, eastWell, south, north);
  let plain = (a, b) => {
    let pieces = Math.max(1, Math.trunc(Math.round((b - a) / 1.79)));
    for (let i = 0; i < pieces; i++) {
      let y = a + ((b - a) * i) / pieces,
        t = a + ((b - a) * (i + 1)) / pieces;
      let z = 0.145 + r.get(-0.0007, 0.0008);
      let m = tile('sidewalk', 2.1, r.choose([0xece7e3, 0xf7f4f1, 0xefe9e3]));
      pavingLevel(x0, east.end, y, t - 0.008, z, m);
      pavingLevel(x0, east.end, t - 0.008, t, 0.137, new M(0x746a5e));
    }
  };
  let last = hi;
  for (let y of [46.7, 64.11]) {
    let a = y - 0.706,
      b = y + 0.706;
    plain(last, a);
    pavingLevel(x0, west, a, b, 0.145, tile('sidewalk', 2.1, 0xf6eee7));
    pavingLevel(eastWell, east.end, a, b, 0.145, tile('sidewalk', 2.1, 0xf3eee9));
    treePit(r, 312, y, west, eastWell, a, b);
    last = b;
  }
  plain(last, 125);
  _face(new V(east.end, hi, -0.01), Y.scale(125 - hi), Z.scale(0.155), tile('curb', 2.1));
}

// The west pavement is continuous at the T. Only the two pedestrian
// crossings dip towards the gutter. The plate and studs follow the fall.
export function robertWalk() {
  group('Robert / west drop kerbs and footway');
  let r = new pavingRandom(718233);
  let edge = robert - robertHalf;
  let point = (d, y) => {
    let x = robert - robertHalf - d;
    return new V(x, y, robertWalkZ(x, y, false));
  };
  let pavement = (y0, y1) => {
    let n = Math.max(1, Math.trunc(Math.round((y1 - y0) / 1.8)));
    for (let j = 0; j < n; j++) {
      let a = y0 + ((y1 - y0) * j) / n,
        b = y0 + ((y1 - y0) * (j + 1)) / n;
      let m = tile('sidewalk', 2.1, r.choose([0xf5efed, 0xece9e7, 0xf4efea, 0xf4efee]));
      _face(new V(edge, a, -0.012), Y.scale(b - a), Z.scale(0.157), tile('curb', 2));
      pavingLevel(edge - 0.208, edge, a, b, 0.145, tile('curb', 2.1, 0xe0d6cd));
      pavingLevel(edge - 3.53, edge - 0.208, a, b - 0.008, 0.145, m);
      pavingLevel(edge - 3.53, edge - 0.208, b - 0.008, b, 0.141, new M(0x5d5146));
      if (Math.abs(a) < 28) {
        rib(point(0.208, a).add(Z.scale(0.00074)), point(0.208, b).add(Z.scale(0.00074)), 0.003, new M(0x857665));
        rib(point(1.875, a).add(Z.scale(0.00086)), point(1.875, b).add(Z.scale(0.00086)), 0.0038, new M(0x7a6c62));
      }
    }
  };
  let last = -121;
  for (let side of [-1, 1]) {
    let centre = side * 8.82;
    pavement(last, centre - 2.23);
    last = centre + 2.23;
    let casting = new M(r.choose([0x504339, 0x584a41, 0x594a3d]), 0.061),
      tip = new M(0x8c7962, 0.061);
    for (let j = 0; j < 38; j++) {
      let a = centre + (2.23 * (j - 19)) / 19,
        b = centre + (2.23 * (j - 18)) / 19;
      let metal = j >= 10 && j < 28;
      let p = point(0, a),
        q = point(0, b);
      quad(
        new V(p.x, p.y, -0.012),
        new V(q.x, q.y, -0.012),
        q.sub(Z.scale(0.007)),
        p.sub(Z.scale(0.007)),
        tile('curb', 2.1),
      );
      let span = (u, t, z0, z1, m) => {
        pavingCap(
          point(u, a).add(Z.scale(z0)),
          point(u, b).add(Z.scale(z0)),
          point(t, b).add(Z.scale(z1)),
          point(t, a).add(Z.scale(z1)),
          m,
        );
      };
      span(0, 0.012, -0.007, 0, new M(0xb8aea4));
      span(0.012, 0.208, 0, 0, tile('curb', 2.1, 0xe0d6cd));
      span(0.208, 0.226, -0.003, -0.003, new M(0x685e54));
      for (let d of [0.226, 0.788]) {
        let t = d < 0.5 ? 0.778 : 1.64;
        if (d < 0.5 && metal) {
          span(d, t, 0, 0, duplicate(casting));
        } else {
          span(d, t, 0, 0, tile('sidewalk', 2.1, 0xf5efed));
        }
      }
      span(0.778, 0.788, -0.003, -0.003, new M(0x706157));
      if (j == 1 || j == 9 || j == 28 || j == 37) {
        rib(point(0.788, a).add(Z.scale(0.0008)), point(1.64, a).add(Z.scale(0.0008)), 0.0041, new M(0x75675d));
      }
    }
    for (let i = 0; i < 6; i++) {
      for (let j = 0; j < 27; j++) {
        let p = point(0.274 + i * 0.09, centre + (j - 13) * 0.075);
        button(p.clone(), new V(0.133 / 1.64, 0, 1).unit(), 0.016, duplicate(casting), duplicate(tip));
      }
    }
    for (let j = 0; j < 2; j++) {
      let y = centre + 2.23 * (j - 1);
      pavingLevel(edge - 3.53, edge - 1.64, y, y + 2.222, 0.145, tile('sidewalk', 2.1, 0xf6efea));
      pavingLevel(edge - 3.53, edge - 1.64, y + 2.222, y + 2.23, 0.141, new M(0x695f56));
    }
    rib(
      point(1.64, centre - 2.23).add(Z.scale(0.0008)),
      point(1.64, centre + 2.23).add(Z.scale(0.0008)),
      0.0044,
      new M(0x65574b),
    );
    for (let j = 0; j < 176; j++) {
      let x = r.get(0.02, 1.629),
        y = centre + r.get(-2.2, 2.2);
      if (x > 0.2 && x < 0.802) {
        continue;
      }
      _chip(
        r,
        point(x, y),
        r.get(0.004, 0.015),
        r.get(0.0015, 0.003),
        new M(r.choose([0x56483d, 0x938577, 0x988676, 0xcabfb0])),
        5,
        0.67,
      );
    }
  }
  pavement(last, 121);
}

export function sideRoad(centre, half, length, pathWidth, outerLeft, outerRight) {
  group('Willcocks / cross street');
  let r = new pavingRandom((80236 + ((centre * 21) >>> 0)) >>> 0);
  for (let dir of [-1, 1]) {
    let edge = centre + half * dir;
    let aside = edge + dir * pathWidth;
    if (centre == george && dir > 0) {
      georgeDrain(centre, edge, length);
    } else {
      if (centre == huron || centre == george) {
        let lo = centre == huron ? -13.7 : 0.26,
          hi = centre == huron ? 13.3 : 3.94;
        pavingLevel(centre, edge, -length, lo, roadEdge, tile('road', 3.4));
        pavingLevel(centre, edge, hi, centre == george ? morrisonLow : length, roadEdge, tile('road', 3.4));
        if (centre == george) {
          pavingLevel(centre, edge, morrisonHigh, length, roadEdge, tile('road', 3.4));
        }
      } else {
        pavingLevel(centre, edge, -length, length, roadEdge, tile('road', 3.4));
      }
    }
    if (centre == robert && dir < 0) {
      robertWalk();
      continue;
    }
    if (centre == george) {
      if (dir > 0) {
        georgeEast();
      } else {
        georgeWest();
      }
      continue;
    }
    for (let side of [1, -1]) {
      let first = dir < 0 ? outerLeft : outerRight;
      if (centre == huron && dir < 0 && side > 0) {
        huronVerge();
        continue;
      }
      let n = Math.trunc(Math.ceil((length - first) / 1.81));
      for (let j = 0; j < n; j++) {
        let a = side * (first + ((length - first) * j) / n),
          b = side * (first + ((length - first) * (j + 1)) / n);
        let top = 0.144 + r.get(-0.0007, 0.001);
        let p = _along(edge, a, top),
          q = _along(edge, b, top);
        let l = _along(aside, a, top),
          h = _along(aside, b, top);
        const slab = tile('sidewalk', 2.1, r.choose([0xebe7e3, 0xf6f4ee, 0xf7f7f3]));
        if (centre === huron && dir < 0 && side < 0) {
          // Meet both brick edges of the arcade (passage in arcade.js).
          // Share the last normal with the ramp and end the kerb there.
          // The brick bed already carries this 6.408 m opening.
          const halfBay = (length - first) / (2 * n);
          const distance = u => u.y + 99.637 - .00505 * (u.x - 203.1);
          for (const u of [p, q, h, l]) {
            const d = distance(u);
            if (Math.abs(Math.abs(d) - 3.204) < halfBay)
              u.y += Math.sign(d) * 3.204 - d;
            u.z = .0234 + (top - .0234) * clamp((Math.abs(distance(u)) - 3.204) / 3.15, 0, 1);
          }
          if (Math.abs(distance(p) + distance(q)) < 6.408) continue;
        }
        quad(p.sub(Z.scale(0.152)), q.sub(Z.scale(0.152)), q.clone(), p.clone(), tile('curb', 2));
        pavingCap(p.clone(), q.clone(), h.clone(), l.clone(), slab);
        let y = _axis(edge) + a;
        if (j && Math.abs(y) < 42) {
          rib(_along(edge, a, 0.146), _along(aside, a, 0.146), 0.004, new M(0x6a5f56));
        }
      }
    }
  }
  if (centre == huron) {
    huronCrossing();
  }
  if (centre == george) {
    georgeCrossing();
    morrisonCrossing();
    northernAvenue();
    for (let s of [-1, 1]) {
      let x = centre + s * 4.15;
      for (let y = -110; y + 3.52 < morrisonLow; y += 3.6) {
        if (Math.abs(y) > 7) {
          pavingLevel(x - 0.052, x + 0.052, y, y + 3.51, 0.0036, new M(0xe1ddd2));
        }
      }
    }
  }
}

export function transverse() {
  sideRoad(robert, robertHalf, 121, 3.53, 0, _west.limit);
  avenue();
  sideRoad(huron, huronHalf, 125, 3.41, east.limit, 11);
  sideRoad(george, georgeHalf, 127, 3.88, 11, 0);
}
