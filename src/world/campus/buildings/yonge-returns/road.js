import { ShapeUtils, Vector2 } from 'three';
import { Tree } from '../../landscape/grove.js';
import { M, v, tri, quad, group, rod, zinc, charcoal, lead, ash } from '../axis-north/fabric.js';
import { rise } from '../../../../simulation/campus/yonge-profile.js';
import { woodRise } from '../yonge-north/gardens.js';
import { extra } from './plan.js';
import { paving, edges, city, lawns } from './streets.js';
import { yardTrees } from '../quad/east/yard-site.js';
const road = new M(0x464649, 0.0219),
  concrete = new M(0x98928a, 0.0214),
  lane = new M(0xc6a35c, 0.0219);
const at = ([x, y], z) => v(x, y, rise(y) + z);
// The service loop in OSM way 205300312 is an aisle within lot 195.
// Keep the Price sidewalk and the short public throat, not automatic
// pedestrian buffers, lamps and curbs around the painted parking stalls.
const inPrice = ([x, y]) => x >= 1607.9 && x <= 1635.7 && y >= 1676.5 && y <= 1728;
// Fill the gap to the Bay Street crossings and follow the Queen
// hoarding. These lines extend beyond the walkable junction arms.
function farPaving() {
  const works = new M(0x393735, 0.31),
    paint = new M(0xd6d3bf, 0.11);
  for (const [section, axis, r, closed] of [
    [
      -989,
      [
        [1468.7, -989.17],
        [1353.83, -989.66],
        [1341.92, -989.62],
        [1266, -989.82],
      ],
      6.31,
      false,
    ],
    [
      -1445,
      [
        [1472.66, -1444.64],
        [1464.38, -1443.96],
        [1378, -1444.76],
        [1317.27, -1444.74],
        [1267, -1445.48],
      ],
      6.64,
      true,
    ],
    [
      -1443,
      [
        [1690.7, -1442.97],
        [1764.97, -1442.43],
        [1840, -1442.04],
      ],
      6.62,
      true,
    ],
    [
      -910,
      [
        [1481, -909.71],
        [1444, -909.37],
        [1371.27, -908.1],
        [1353, -906.85],
      ],
      3.67,
      false,
    ],
  ]) {
    group('Yonge St / intersections ' + section);
    for (let j = 1; j < axis.length; j++) {
      const [x, y] = axis[j - 1],
        [u, t] = axis[j],
        n = Math.ceil(Math.abs(u - x) / 2);
      const at = (k, d, z) => v(x + ((u - x) * k) / n, y + ((t - y) * k) / n + d, z);
      const strip = (k, d, e, z, m) => {
        const p = [at(k, d, z), at(k + 1, d, z), at(k + 1, e, z), at(k, e, z)];
        if ((u - x) * (e - d) < 0) p.reverse();
        quad(...p, m);
      };
      for (let i = 0; i < n; i++) {
        strip(i, -r, r, 0.312, road);
        for (let k of [-1, 1]) {
          strip(i, r * k, (r + 2.56) * k, 0.443, concrete);
          strip(i, r * k, (r + 0.19) * k, 0.448, ash);
          quad(at(i, k * r, 0.3), at(i + 1, k * r, 0.3), at(i + 1, k * r, 0.448), at(i, k * r, 0.448), ash);
          if (r > 5)
            for (const f of [-0.7475, 0.7475]) {
              const q = k * 1.612 + f;
              strip(i, q - 0.119, q + 0.119, 0.319, lead);
              strip(i, q - 0.036, q + 0.036, 0.326, zinc);
            }
          if (!closed && r > 5) {
            rod(at(i, 1.61 * k, 5.96), at(i + 1, 1.61 * k, 5.96), 0.014, lead, 5);
            if (i % 13 === 1) {
              rod(at(i, k * (r + 0.66), 0.416), at(i, k * (r + 0.66), 7.03), 0.083, zinc, 7);
              rod(at(i, k * (r + 0.66), 6.86), at(i, 0, 5.96), 0.019, lead, 5);
            }
          }
          if (closed && Math.abs(at(i, 0, 0).x - 1586) < 171) {
            quad(
              at(i, k * 4.16, 0.29),
              at(i + 1, k * 4.16, 0.29),
              at(i + 1, k * 4.16, 2.54),
              at(i, k * 4.16, 2.54),
              works,
            );
            rod(at(i, k * 4.16, 0.32), at(i, k * 4.16, 2.57), 0.052, ash, 5);
            rod(at(i, k * 4.16, 2.54), at(i + 1, k * 4.16, 2.54), 0.063, lead, 5);
          }
        }
        if (!closed) strip(i, -0.059, 0.059, 0.334, lane);
        if (Math.abs(at(i, 0, 0).x - 1354) < 1.12)
          for (let b = -r; b < r - 0.5; b += 0.84) strip(i, b, b + 0.38, 0.339, paint);
      }
    }
  }
}
export function backStreets() {
  farPaving();
  let last;
  for (const [walk, p] of paving) {
    if (walk && p.every(inPrice)) continue;
    const q = Math.floor(p[0][1] / 96);
    if (q !== last) group('Yonge St / ' + (walk ? 'pavements ' : 'lane network ') + q * 96);
    last = q;
    const vertices = p.map((t) => at(t, walk ? 0.292 : 0.201));
    for (const [a, b, c] of ShapeUtils.triangulateShape(
      p.map(([x, y]) => new Vector2(x, y)),
      [],
    ))
      tri(vertices[a], vertices[b], vertices[c], walk ? concrete : road);
  }
  last = null;
  const turf = new M(0x778c4d, 0.023);
  for (const p of lawns) {
    const q = Math.floor(p[0][1] / 48);
    if (last !== q) group('Yonge St / planting ' + q * 48);
    last = q;
    const vertices = p.map((t) => at(t, 0.216));
    for (const [a, b, c] of ShapeUtils.triangulateShape(
      p.map(([x, y]) => new Vector2(x, y)),
      [],
    ))
      tri(vertices[a], vertices[b], vertices[c], turf);
  }
  last = null;
  const sorted = [...edges].sort((a, b) => a[0] - b[0] || a[1][0][1] - b[1][0][1]);
  for (const [mark, p] of sorted) {
    const q = Math.floor(p[0][1] / 96);
    if (last !== q) group('Yonge St / ' + (mark ? 'dividers ' : 'curb returns ') + q * 96);
    last = q;
    for (let j = 1; j < p.length; j++) {
      const a = p[j - 1],
        b = p[j],
        dx = b[0] - a[0],
        dy = b[1] - a[1],
        d = Math.hypot(dx, dy);
      if (inPrice(a) || inPrice(b)) continue;
      // The two apparatus lanes at 314 have a continuous apron,
      // so the automatically placed poles would block the engine doors.
      if (!mark && a[0] === 1498.05 && a[1] === -206.11 && b[0] === 1497.9 && b[1] === -196.5) continue;
      if (!mark && a[0] === 1501.71 && a[1] === -196.2 && b[0] === 1501.93 && b[1] === -206.11) continue;
      if (d < 0.02) continue;
      const pt = (t, r, z) => at([a[0] + (dx * t + dy * r) / d, a[1] + (dy * t - dx * r) / d], z);
      const strip = (l, r, u, h, z, m) => quad(pt(l, h, z), pt(r, h, z), pt(r, u, z), pt(l, u, z), m);
      if (mark) {
        strip(0, d, -0.055, 0.055, 0.216, lane);
        continue;
      }
      quad(pt(0, 0, 0.185), pt(d, 0, 0.185), pt(d, 0, 0.293), pt(0, 0, 0.293), ash);
      strip(0, d, -0.12, 0.12, 0.308, ash);
      for (let t = 4.2; t < d - 1; t += 19.6) {
        // The two inside kerbs meet the enclosed drive on T139453.
        // Lamps sampled along them would pierce the garage and its roof.
        if ((a[0] === 1415 && a[1] === -37.84) || (a[0] === 1419 && a[1] === -18.56)) continue;
        // A pole landed on the Century Plaza loading door. Keep its
        // mounting on the same kerb just beyond the loading clearance.
        // The south door shown in ERA's 145 St Luke survey opened
        // directly onto another sample. Shift to the party wall.
        const stLuke = a[0] === 1512.71 && a[1] === 3.23 && t > 82 && t < 83;
        const u = a[0] === 1483.58 && a[1] === 19.74 && t > 23 && t < 24 ? 28.92 : stLuke ? 84.20 : t;
        const g = pt(u, 0, 0.31),
          h = pt(u, 0, 6.8);
        rod(g, h, 0.066, zinc, 7);
        rod(g, pt(u, 0, 1.2), 0.12, charcoal, 7);
        rod(h, pt(u, -0.7, 7.33), 0.067, zinc, 7);
        rod(pt(u, -0.7, 7.33), pt(u, -1.84, 7.34), 0.092, lead, 7);
      }
    }
  }
}
export function backTrees(g) {
  for (const [x,y,species,yaw,width,height] of yardTrees) {
    g.placements.push(new Tree(species,v(x,y,rise(y)+.19),yaw,width,height,55,true));
  }
  for (const [x, y, d, s, id] of city) {
    const f = Math.min(1.06, Math.max(0.29, d / 42));
    const species = s.startsWith('M')
      ? 0
      : s.startsWith('HL')
        ? 7
        : s.startsWith('O')
          ? 8
          : s.startsWith('E')
            ? 5
            : 3;
    g.placements.push(
      new Tree(species, v(x, y, rise(y) + 0.18 + woodRise(x, y)), Number(id) % 6.19, f, f ** 0.64, 55, true),
    );
  }
  for (const [x, y, n] of extra) {
    const f = 0.425 + 0.016 * n;
    g.placements.push(
      new Tree(
        [0, 3, 7, 8][n % 4],
        v(x, y, rise(y) + 0.18 + woodRise(x, y)),
        0.73 * n,
        f,
        f ** 0.69,
        55,
        true,
      ),
    );
  }
}
