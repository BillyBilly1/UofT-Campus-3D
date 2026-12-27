import { tram } from '../../../../modeling/vehicles/campus/streetcar.js';
import { noseX, centreY } from '../../../../simulation/campus/traffic.js';
import { car } from '../../../../modeling/vehicles/campus/vehicle.js';
import { scene } from '../../../../engine/geometry/context.js';
// Split the sloping road strips at every survey station and crossing.
// No overlapping sidewalk across a side road, including the bent 505 rails.
import { B, M, X, Y, quad, v, place, pair, rod, group, zinc, charcoal, lead } from '../../buildings/bloor/detail.js';
import {
  queenCar,
  cutAt,
  worksLane,
  drums,
  nearJunction,
  roadSegments,
  parked,
  branches,
  branchStreet,
  junctions,
  profile,
  crossY,
} from '../../../../simulation/campus/axis-profile.js';
import { crossing, lampPost, utilities } from './fixtures.js';
const asphalt = new M(0x555558, 0.0213),
  cement = new M(0xa9a7a4, 0.0214),
  joint = new M(0x716e6a, 0.0214),
  paint = new M(0xe8e5d9, 0.121),
  yellow = new M(0xeaa830, 0.12),
  green = new M(0x40836d, 0.0213),
  steel = new M(0xb7b3aa, 0.48),
  slab = [0xb9b7b3, 0xb3b0ac, 0xb8b5af, 0xbebcb7].map((c) => new M(c, 0.0214));
const lift = (y) => 0.105 + 0.064 * Math.max(0, 1 - Math.min(Math.abs(y - 703.56), Math.abs(y + 458)) / 3);
const strip = (a, b, c, d, mat) => quad(a, b, c, d, mat);
const pad = (x, y, u, t, z, m) => quad(v(x, y, z), v(u, y, z), v(u, t, z), v(x, t, z), m);
function bike(x, y, s, z) {
  place(v(x, y, z), X.scale(s), () => {
    for (const b of [-0.49, 0.49])
      for (let i = 0; i < 12; i++) {
        const p = (a, r) => v(r * Math.cos(a), b + r * 1.48 * Math.sin(a));
        const a = (i * Math.PI) / 6;
        quad(p(a, 0.127), p(a, 0.173), p(a + 0.524, 0.173), p(a + 0.524, 0.127), paint);
      }
    for (const [a, b, c, d] of [
      [0, -0.49, -0.17, 0.12],
      [0, -0.49, 0.14, -0.04],
      [0.14, -0.04, -0.09, -0.04],
      [-0.09, -0.04, 0, 0.49],
      [0, 0.49, 0.14, -0.04],
      [-0.19, 0.47, 0.15, 0.47],
      [-0.16, -0.2, 0.15, -0.2],
    ])
      rod(v(a, b), v(c, d), 0.026, paint, 4);
    pad(-0.055, 1, 0.055, 2.14, 0, paint);
    for (const k of pair) rod(v(0, 2.14), v(0.25 * k, 1.73), 0.053, paint, 4);
  });
}
function feeder(a, b) {
  // Overhead service wire clipped to the collars on two real lamp posts.
  const sample = (t) => a.add(b.sub(a).scale(t)).sub(v(0, 0, 2.4 * t * (1 - t)));
  for (let k = 0; k < 10; k++) rod(sample(k / 10), sample((k + 1) / 10), 0.016, charcoal, 5);
}
const dropOff = new M(0x646467, 0.0213);
function span(a, b, i, previous) {
  const mid = (a + b) / 2,
    [cx, w, m] = profile(mid),
    north = a > 0,
    end = (y) => {
      const [c, r, h] = profile(y);
      return { y, c, r, h, z: lift(y) };
    },
    A = end(a),
    D = end(b);
  const p = (o, x, z = 0) => v(o.c + x, o.y, o.z + z);
  const j = nearJunction(mid);
  strip(p(A, -A.r), p(A, A.r), p(D, D.r), p(D, -D.r), asphalt);
  for (const s of pair) {
    const road = (l, r, h, mat, edge = false) => {
      const q = (o, d) => p(o, s * (edge ? o.r - d : d), h);
      strip(q(A, l), q(A, r), q(D, r), q(D, l), mat);
    };
    const opening = j && j[s < 0 ? 2 : 3] && Math.abs(mid - crossY(j, cx + s * w - profile(j[0])[0])) < j[4] + 0.12;
    const crossingBand = j && (!north || j[7]) && !j[9];
    const access = s > 0 && cutAt(mid);
    const cycle = mid < 1321 && mid > -1447;
    const works = north && s > 0 && worksLane(mid);
    const track = cycle ? (north ? 2.54 : 2.29) : 0;
    if (!j || (north && !j[7] && !opening)) {
      if (north) road(0.058, 0.163, 0.008, yellow);
      else road(m + 0.026, m + 0.145, 0.007, yellow);
      const lanes = (north ? mid > 1325 || (mid > 1260 && s > 0) : mid < -910 && (s < 0 || mid > -1215 || mid < -1448))
        ? 3
        : 2;
      for (let l = 1; l < lanes; l++) {
        const off = m + ((w - track - m) * l) / lanes;
        if (i % 5 < 2 || (j && j[7])) road(off - 0.053, off + 0.053, 0.006, paint);
      }
    }
    if (cycle) {
      if (opening) road(0.03, 1.96, 0.013, green, true);
      if (!opening || i % 2 === 0) road(1.92, 2.03, 0.018, paint, true);
      if (works && !opening) {
        road(2.32, 2.44, 0.017, paint, true);
        if (i % 3 === 1) rod(p(A, A.r - 2.017, 0.019), p(D, D.r - 2.35, 0.019), 0.043, paint, 5);
      }
      if (!works && !access && !opening && !crossingBand && i % 6 !== 0) {
        const k = (o, d, h) => p(o, s * (o.r - d), h);
        const run = Math.min(b - a - 0.08, 1.62);
        if (run > 0.18) {
          const C = end(a + run),
            cc = mid < 0 && s > 0 && mid < -1215;
          if (!cc) {
            strip(k(A, 2.11, 0.114), k(A, 2.42, 0.114), k(C, 2.42, 0.114), k(C, 2.11, 0.114), cement);
            for (const d of [2.11, 2.42]) strip(k(A, d, 0), k(C, d, 0), k(C, d, 0.114), k(A, d, 0.114), joint);
            for (const o of [A, C]) strip(k(o, 2.11, 0), k(o, 2.42, 0), k(o, 2.42, 0.114), k(o, 2.11, 0.114), cement);
            if (i % 9 === 1) {
              const base = k(A, 2.27, 0.115);
              rod(base, base.add(v(0, 0, 0.85)), 0.047, paint, 7, 0.037);
              for (const h of [0.55, 0.67]) rod(base.add(v(0, 0, h)), base.add(v(0, 0, h + 0.052)), 0.048, zinc, 7);
            }
          }
        }
      }
      if (i % 22 === 7 && !j) bike(cx + s * (w - 1.02), mid, s, 0.127);
    }
    if (opening) continue;
    const r = (o, d, z) => v(o.c + s * (o.r + d), o.y, z);
    if (access) {
      const band = (d, e, z, h, mat) => strip(r(A, d, z), r(A, e, h), r(D, e, h), r(D, d, z), mat);
      band(0, 1.38, 0.116, 0.19, slab[2]);
      band(1.38, 3.57, 0.19, 0.197, slab[1]);
      band(3.57, 8.74, 0.197, 0.197, slab[0]);
      // The drive surface tapers to the OSM width at the private lot.
      const terminal = access[2],
        start = cx + w + 3.57;
      if (start < terminal + 0.77) {
        const u = Math.min(start, terminal - 0.65);
        strip(v(u, a, 0.199), v(terminal + 0.61, a, 0.199), v(terminal + 0.61, b, 0.199), v(u, b, 0.199), dropOff);
      }
      for (const o of [A, D]) {
        if (cutAt(o.y + (o === A ? -1 : 1) * 0.86)) continue;
        strip(r(o, 0, 0.116), r(o, 1.38, 0.19), r(o, 1.38, 0.193), r(o, 0, 0.19), cement);
      }
      if (i % 2 === 0) road(0.054, 1.88, 0.011, green, true);
      continue;
    }
    const ramp = j && Math.abs(Math.abs(mid - crossY(j, cx + s * w - profile(j[0])[0])) - j[4]) < 3.08;
    const z = ramp ? 0.139 : 0.19,
      back = north ? 6.14 : 8.74;
    strip(r(A, 0, A.z), r(D, 0, D.z), r(D, 0, z), r(A, 0, z), joint);
    strip(r(A, 0, z), r(A, 0.28, z), r(D, 0.28, z), r(D, 0, z), cement);
    const band = (l, t, h, u, mat) => strip(r(A, l, h), r(A, t, u), r(D, t, u), r(D, l, h), mat);
    band(0.28, 1.24, z, 0.19, ramp ? new M(0xb98e65, 0.0214) : slab[(i + 1) % 4]);
    if (ramp)
      for (let n = 0; n < 5; n++)
        band(0.34 + n * 0.13, 0.369 + n * 0.13, z + 0.009 + n * 0.007, z + 0.011 + n * 0.007, joint);
    const dt = (back - 1.24) / (north ? 3 : 4);
    for (let k = 0; k < (north ? 3 : 4); k++) {
      const d = 1.24 + k * dt;
      band(d, d + 0.019, 0.19, 0.19, joint);
      band(d + 0.019, d + dt, 0.19, 0.19, slab[(i + k * 7) % 4]);
    }
    const C = end(a + Math.min(0.018, (b - a) / 2));
    strip(r(A, 0.28, 0.194), r(A, back, 0.194), r(C, back, 0.194), r(C, 0.28, 0.194), joint);
    if (!j && i % 19 === (s < 0 ? 2 : 11)) {
      const x = cx + s * (w + 0.63);
      lampPost(x, mid, s, north);
      if (north) {
        const point = v(x, mid, 6.879);
        if (previous[s] && mid - previous[s].y < 60) feeder(previous[s], point);
        previous[s] = point;
      }
    }
    if (!j && i % 12 === (s < 0 ? 2 : 7)) utilities(cx, mid, w, s, i);
  }
}
// One-way approaches in the OSM extract. Only the part of Lowther west of
// the first 52 m is one-way. Prince Arthur widens into a left turn pocket.
const oneWay = new Set([
  'BERNARD AVE',
  'WEBSTER AVE',
  'TRANBY AVE',
  'YORKVILLE AVE',
  'PRINCE ARTHUR AVE',
  'ORDE ST',
  'RICHMOND ST W',
]);
function side(j) {
  const [y, name, l, r, w, , , signal, rail, skip] = j,
    [c, k] = profile(y);
  const a = l ? -l : -k,
    b = r ? r : k;
  const p = (u, d, h) => v(c + u, crossY(j, u) + d, h);
  if (name) group('横街 · ' + name);
  for (let u = a, i = 0; u < b; u += 1.64, i++) {
    const t = Math.min(b, u + 1.64),
      d = (u + t) / 2;
    if (skip && d > -skip) continue;
    const run = (a, b, z, mat) => strip(p(u, a, z), p(t, a, z), p(t, b, z), p(u, b, z), mat);
    if (name && (signal || Math.abs(d) > k - 0.36)) run(-w, w, 0.112, asphalt);
    for (const s of pair) {
      if (Math.abs(d) > k + 1.12) {
        if (name === 'RICHMOND ST W') {
          if (i % 4 < 2) run(s * (w / 3 - 0.05), s * (w / 3 + 0.05), 0.121, paint);
        } else if (name === 'PRINCE ARTHUR AVE') {
          if (s > 0 && d > -39.26 && (d > -24 || i % 3)) run(-0.055, 0.055, 0.121, paint);
        } else if (!oneWay.has(name) && (name !== 'LOWTHER AVE' || d >= -52.06)) {
          if (w > 3.45) run(s * 0.019, s * 0.109, 0.121, yellow);
          if (w > 5.7 && i % 4 < 2) run(s * 3.1, s * 3.2, 0.121, paint);
        }
        if (Math.abs(d) > k + 2.12 && !branchStreet(c + d, crossY(j, d), 1.48)) {
          strip(p(u, s * w, 0.102), p(t, s * w, 0.102), p(t, s * w, 0.196), p(u, s * w, 0.196), joint);
          run(w * s, (w + 0.28) * s, 0.196, cement);
          for (let m = 0; m < 2; m++)
            run(s * (w + 0.28 + 1.48 * m), s * (w + 1.74 + 1.48 * m), 0.192, slab[(i + m) % 4]);
          strip(
            p(u, s * w, 0.195),
            p(u + 0.019, s * w, 0.195),
            p(u + 0.019, s * (w + 3.27), 0.195),
            p(u, s * (w + 3.27), 0.195),
            joint,
          );
        }
      }
      if (rail) {
        for (const g of pair) {
          const z = s * 1.57 + g * 0.7475;
          run(z - 0.099, z + 0.099, 0.131, charcoal);
          run(z - 0.047, z + 0.045, 0.137, steel);
          run(z - g * 0.051, z - g * 0.074, 0.136, lead);
        }
        rod(p(u, s * 1.57, 5.86), p(t, s * 1.57, 5.86), 0.022, lead, 5);
        if (i % 18 === 3 && Math.abs(d) > k + 6) {
          rod(p(d, s * (w + 0.6), 0.15), p(d, s * (w + 0.6), 7.78), 0.102, zinc, 9, 0.069);
          rod(p(d, s * (w + 0.6), 7.04), p(d, 0, 5.81), 0.018, lead, 5);
          rod(p(d, s * 1.57, 6.02), p(d, s * 1.57, 5.86), 0.03, charcoal, 5);
        }
      }
    }
  }
  if (!name && !signal) return;
  if (signal) crossing(j, c, k);
  else if (!skip) {
    const s = l ? -1 : 1;
    for (const d of [k + 1.18, k + 3.22]) {
      const x = c + s * d,
        yc = crossY(j, s * d);
      pad(x - 0.079, yc - w, x + 0.079, yc + w, 0.129, paint);
    }
  }
}
export function paving() {
  const previous = {};
  for (const [start, finish, index, title, b] of roadSegments()) {
    if (index % 46 === 0) {
      group(title + ' · ' + Math.round(start) + ' m');
      const end = Math.min(start + 112, b);
      // Continuous substrate below driveways, cut paving and tree wells.
      for (let x = 684; x < 1230; x += 42) pad(x, start, x + 42, end, -0.038 - index * 0.00012, slab[(x / 2) % 4]);
    }
    span(start, finish, index, previous);
  }
  for (const j of junctions) side(j);
  connectors();
  queenStreetcar();
  group('约克维尔施工慢行带 · Yorkville temporary cycle lane');
  const orange = new M(0xe26020, 0.27),
    rubber = new M(0x272423, 0.24),
    sand = new M(0xd9a33e, 0.31);
  for (const [x, y, large] of drums) {
    const disk = (z, h, r, mat, top = r) => rod(v(x, y, z), v(x, y, z + h), r, mat, 16, top);
    if (large) {
      disk(0.19, 0.83, 0.394, sand, 0.478);
      for (const h of [0.395, 0.84, 0.96]) disk(h, 0.036, 0.478, sand);
      disk(1.02, 0.058, 0.492, rubber);
      disk(1.078, 0.106, 0.488, rubber, 0.108);
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        rod(v(x, y, 1.188), v(x + 0.481 * Math.cos(a), y + 0.481 * Math.sin(a), 1.087), 0.018, rubber, 4);
      }
    } else {
      disk(0.19, 0.069, 0.391, rubber);
      for (let i = 0; i < 8; i++)
        disk(0.259 + i * 0.114, 0.114, 0.243 - 0.008 * i, i % 2 ? orange : rubber, 0.235 - 0.008 * i);
      disk(1.171, 0.038, 0.207, rubber);
      for (const s of pair) B(x + s * 0.103 - 0.013, y - 0.022, 1.206, x + s * 0.103 + 0.013, y + 0.022, 1.32, rubber);
      B(x - 0.115, y - 0.022, 1.302, x + 0.115, y + 0.022, 1.338, rubber);
    }
  }
}
function connectors() {
  for (const [title, w, points] of branches) {
    group('支路 · ' + title);
    for (let i = 1; i < points.length; i++) {
      const a = v(...points[i - 1]),
        b = v(...points[i]),
        axis = b.sub(a),
        length = axis.len(),
        u = axis.unit(),
        d = v(-u.y, u.x);
      const p = (s, k, z) =>
        a
          .add(u.scale(s))
          .add(d.scale(k))
          .add(v(0, 0, z));
      const count = Math.ceil(length / 1.84);
      for (let k = 0; k < count; k++) {
        const start = (length * k) / count,
          end = (length * (k + 1)) / count,
          mid = (start + end) / 2;
        const run = (x, y, z, m) => quad(p(start, x, z), p(end, x, z), p(end, y, z), p(start, y, z), m);
        const q = p(mid, 0, 0);
        const cross = junctions.some(
          (j) => j[1] && Math.abs(q.y - j[0]) < 24 && Math.abs(crossY(j, q.x - profile(j[0])[0]) - q.y) < j[4] + 1.45,
        );
        run(-w, w, 0.109, asphalt);
        if (cross) continue;
        for (const s of pair) {
          if (w > 3.8) run(0.022 * s, 0.11 * s, 0.119, yellow);
          if (w > 7 && k % 5 < 2) for (let t = 3.12; t < w - 1; t += 3.12) run(s * t, s * (t + 0.11), 0.12, paint);
          quad(p(start, w * s, 0.102), p(end, w * s, 0.102), p(end, w * s, 0.187), p(start, w * s, 0.187), joint);
          run(s * w, s * (w + 0.25), 0.187, cement);
          run(s * (w + 0.25), s * (w + 2.5), 0.186, slab[(k + i) % 4]);
          quad(
            p(start, w * s, 0.188),
            p(start + 0.018, w * s, 0.188),
            p(start + 0.018, (w + 2.5) * s, 0.188),
            p(start, (w + 2.5) * s, 0.188),
            joint,
          );
        }
      }
    }
  }
  group('横街停车 · Curbside parking');
  for (const [x, y, s, paint, slope] of parked) {
    place(v(x, y, 0.112), v(s, s * slope).unit(), () => {
      car(0, 0, paint, true);
      // Car registers a local obstacle. The transformed footprint is shared
      // with the extension guide through the parking table.
      scene.obstacles.pop();
    });
  }
}

// Reuse the project's articulated TTC mesh in its straight, stationary pose.
// It has no dynamic bones, passengers or collision entry in the moving fleet.
function queenStreetcar() {
  const a = scene.v.length,
    previous = scene.joint;
  scene.joint = 1;
  scene.queenRun = true;
  try {
    tram();
  } finally {
    scene.queenRun = false;
    scene.joint = previous;
  }
  scene.obstacles.pop();
  const { x, y, slope } = queenCar;
  const along = v(-1, -slope).unit(),
    across = v(-along.y, along.x);
  for (let i = a; i < scene.v.length; i++) {
    const q = scene.v[i],
      p = q.p,
      n = q.n;
    q.p = v(x, y, 0.122 + p.z)
      .add(along.scale(p.x - noseX))
      .add(across.scale(p.y - centreY));
    q.n = along
      .scale(n.x)
      .add(across.scale(n.y))
      .add(v(0, 0, n.z));
    q.joint = 0;
  }
}
