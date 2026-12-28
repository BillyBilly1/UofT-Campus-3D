// The projecting bays, joinery and triangular vergeboards are visible
// individually on UFH-Fall2021_51. Measure each roof in its local section.
// Coordinates start on the recessed front wall, -Y points down the path.
import { roofSlate } from '../../../../../engine/materials/masonry.js';
import { B, V, M, X, Y, Z, face, quad, line, turn, stroke, red, concrete } from '../../robarts/sussex-detail.js';
import { ivory, zinc, iron, sill, entry, guard, downlight, sign, brass } from '../../robarts/huron-detail.js';
import { houseWall as wall, segment, sash, jack, drip, pipe, pale, directions, triangle } from './fabric.js';

export const white = new M(0xe9e6dd, 0.0218), cream = new M(0xe2d7bf, 0.0218);
export const umber = new M(0x675244, 0.0218), shade = new M(0x564f4a, 0.0218);
export const slate = new M(0x444247, roofSlate), grey = new M(0x57565b, roofSlate);
export const slateB = new M(0x64676c, roofSlate), sage = new M(0x778377, 0.0218);
export const lintel = new M(0xc4ab90, 0.0212), rain = new M(0xc0bfb0, 0.322);
export const redBed = red(0x884632), brickSide = red(0x944f3e);
export const stone = new M(0x968674, 0.0216);
const tarJoint = new M(0x353438, 0.211);
const smoke = new M(0x363737, 0.14);

export function hung(x, w, a, b, drape, trim = white, extra = {}) {
  return sash(x, w, a, b - a, 1, trim, { split: (a + b) / 2 + 0.036, drape, room: 1.51, ...extra });
}
export const utility = (x, w = 0.828, a = 1.31, b = 2.951, trim = white) =>
  hung(x, w, a, b, 'slat', trim, { room: 1.035 });
export const bedroom = (x, w = 0.773, a = 4.418, b = 6.124, trim = white) =>
  hung(x, w, a, b, 'curtain', trim);
export const rearDoor = (x, w = 0.93, trim = sage, high = 2.407) =>
  entry(x, w, 0.211, high, { trim, depth: 0.227, wood: true, split: 2.103 });
export function serviceWall(a, b, h, m, holes, seed, outlets = [], bottom = 0.055) {
  wall(a, b, bottom, h, m, holes, seed);
  for (const f of holes) {
    if (f.door) {
      const x = f.x, d = f.r + 0.196;
      B(x - d, -0.392, 0.109, x + d, 0, f.low, sill);
      B(x - d, -0.663, f.z + 0.11, x + d, 0.021, f.z + 0.183, zinc);
      for (const k of directions) {
        const u = x + k * (d - 0.061);
        line(u, -0.051, f.z - 0.273, u, -0.581, f.z + 0.118, 0.022, iron, 4);
      }
      downlight(x, -0.317, f.z + 0.108, 1.95, 1.76);
    } else if (f.z > 0.969) jack(f.x, 0, f.z, f.r * 2, redBed, null, 0.172);
  }
  drip(a, b, 0, h - 0.187, 0.065, 0.069, m);
  drip(a, b, 0, h - 0.118, 0.113, 0.059, zinc);
  for (const u of outlets) pipe(u, 0, 0.281, h - 0.117, rain);
}
function dressed(f, y, paint) {
  const a = f.x - f.r - 0.115, b = f.x + f.r + 0.115;
  B(a, y - 0.041, f.z, b, y + 0.018, f.z + 0.244, paint);
  for (const u of [f.x - f.r, f.x + f.r]) {
    B(u - 0.034, y + 0.053, f.low, u + 0.034, y + 0.139, f.z, f.trim);
  }
  drip(a + 0.029, b - 0.029, y, f.low - 0.115, 0.137, 0.051, paint);
}
export function streetWall(a, b, h, m, holes, seed, y = 0, heads = lintel) {
  wall(a, b, 0.078, h, m, holes, seed, y);
  for (const f of holes) if (!f.door && f.low > 0.71) dressed(f, y, heads);
  if (holes.every((f) => !f.door)) {
    wall(a, b, 0.058, 0.488, stone, [], seed, y - 0.017);
    drip(a, b, y, 0.464, 0.051, 0.069, sill);
  }
  drip(a, b, y, h - 0.224, 0.063, 0.087, m);
}
export function bow(c, width, flat, reach, h, m, lights, code, heads = lintel) {
  const p = [[c - width / 2, 0], [c - flat / 2, -reach], [c + flat / 2, -reach], [c + width / 2, 0]];
  for (const i of [0, 1, 2]) segment(...p[i], ...p[i + 1], (span) => {
    const openings = lights[i].map((f) => ({ ...f, x: span / 2 }));
    streetWall(0, span, h, m, openings, code + i, 0, heads);
  });
}
export function bayLights(front, angled, sill0, head0, sill1, head1, drapes, trim = white) {
  return [angled, front, angled].map((w, i) => [
    hung(0, w, sill0, head0, drapes[i], trim), hung(0, w - 0.022, sill1, head1, drapes[i + 3], trim),
  ]);
}

// Filigree cut through two strips under the rake. The lower ends are
// separate scroll brackets on the splayed faces. The central fork follows
// the sloping edge rather than continuing across the glazing.
function rosette(x, y, z, r, paint) {
  const point = (a, s) => new V(x + s * Math.cos(a), y, z + s * Math.sin(a));
  const n = 12;
  for (let j = 0; j < n; ++j) {
    const a = 2 * Math.PI * j / n, b = 2 * Math.PI * (j + 1) / n;
    const p = point(a, r), q = point(b, r), u = point(b, r * 0.54), v = point(a, r * 0.54);
    quad(p, q, u, v, paint);
    quad(v, u, u.add(Y.scale(0.035)), v.add(Y.scale(0.035)), paint);
  }
}
export function verge(x, y, eave, top, r, paint, scroll = true) {
  const rise = top - eave, slope = rise / r, apex = top - 0.092;
  const foot = y - 0.046, mid = y - 0.008;
  for (const k of directions) {
    const outer = x + k * r;
    stroke(outer + 0.035 * k, foot, eave - 0.053, x, top, 0.138, paint, 0.181);
    stroke(outer - 0.053 * k, foot - 0.014, eave - 0.087, x, top - 0.122, 0.041, paint, 0.038);
    const half = Math.min(scroll ? 0.549 : 0.68, r * 0.531);
    const base = apex - slope * half - 0.073;
    stroke(x, mid, base, x + k * half, base, 0.061, paint, 0.049);
    stroke(x, mid, base, x + k * 0.52 * half, apex - slope * half * 0.48, 0.051, paint, 0.043);
    stroke(x + k * half * 0.414, mid, base, x + k * half * 0.213, apex - slope * half * 0.197, 0.042, paint, 0.041);
    if (!scroll) continue;
    // The cream backboard in the photograph has pierced triangles.
    const joint = r - 0.786;
    const front = new V(x + k * joint, mid + 0.054, eave + 0.037);
    const tip = new V(outer - 0.139 * k, mid + 0.054, eave + 0.037);
    const cap = new V(front.x, front.y, eave + 0.691 * slope);
    if (k > 0) quad(front, tip, cap, cap, cream);
    else quad(tip, front, cap, cap, cream);
    const inner = x + k * (r - 0.793);
    const elbow = eave + slope * 0.794 - 0.101;
    stroke(inner, mid, eave - 0.552, inner, elbow, 0.088, paint, 0.092);
    stroke(inner, mid, eave + 0.011, outer - k * 0.127, eave + 0.011, 0.079, paint, 0.087);
    stroke(inner, mid, eave + 0.357, outer - k * 0.37, eave + 0.043, 0.051, paint, 0.047);
    stroke(inner + k * 0.095, mid, eave + 0.027, inner + k * 0.349, elbow - slope * 0.329, 0.047, paint, 0.045);
    stroke(inner, mid, eave + 0.573, inner + k * 0.401, eave + 0.177, 0.041, paint, 0.043);
    rosette(inner + k * 0.419, mid, eave - 0.105, 0.148, paint);
    rosette(inner + k * 0.097, mid, eave - 0.368, 0.094, paint);
    stroke(inner + k * 0.054, mid, eave - 0.375, inner + k * 0.38, eave - 0.041, 0.088, paint, 0.081);
    for (const t of [0, 1, 2]) {
      const v = eave - 0.501 - t * 0.066, q = 0.092 - 0.021 * t;
      B(inner - q, mid, v, inner + q, mid + 0.096, v + 0.052, paint);
    }
  }
  stroke(x, mid, apex, x, apex - slope * Math.min(scroll ? 0.549 : 0.68, r * 0.531) - 0.113, 0.058, paint, 0.071);
}

// A real junction between the two intersecting pitched roofs. Clip the
// lower slope at its valley. The window opens into the attic at +Y. Both
// end triangles and the underside of the overhang are closed.
function lightWedge(x, y, h, peak, half, hole, brick, trim, seed) {
  const l = x - half, r = x + half, rise = peak - h;
  const corner = (dx) => new V(x + dx, y, peak - rise * Math.abs(dx) / half);
  if (!hole) return triangle(x, y, h, half, rise, brick);
  const radius = hole.r + 0.066;
  const apex = corner(0), a = corner(-radius), b = corner(radius);
  if (hole.z + 0.005 > a.z) throw Error('Attic cap too shallow ' + [x, hole.z, a.z]);
  wall(x - radius, x + radius, h, a.z, brick, [hole], seed, y);
  const j = new V(x - radius, y, h), k = new V(x + radius, y, h);
  quad(new V(l, y, h), j, a, a, brick);
  quad(k, new V(r, y, h), b, b, brick);
  quad(a, b, apex, apex, brick);
  if (trim) {
    for (const s of directions) {
      const u = x + s * (hole.r + 0.018);
      B(u - 0.036, y - 0.043, hole.low, u + 0.036, y + 0.088, hole.z, trim);
    }
    drip(x - radius, x + radius, y, hole.z, 0.081, 0.071, trim);
  }
}
// [x,half span,wall setback,peak,front sash,front material,trim,barge detail]
export function valleyRoof(a, b, front, ridge, end, h, top, cover, peaks, seed, trim = cream, roll = true, exposed = true, returnHips = false) {
  const slope = (top - h) / (ridge - front);
  const low = (x) => new V(x, front, h);
  const high = (x) => new V(x, ridge, top);
  const rear = (x) => new V(x, end, h);
  const foot = (x) => new V(x, front, h - 0.082);
  const up = Z.scale(0.082);
  const fill = (u, v) => {
    if (v < u - 0.002) throw Error('Intersecting dormers ' + [u, v]);
    if (v - u < 0.001) return;
    quad(low(u), low(v), high(v), high(u), cover);
    quad(foot(u), foot(v), low(v), low(u), trim);
    B(u, front - 0.061, h - 0.143, v, front + 0.389, h - 0.079, trim);
    B(u, front - 0.122, h - 0.084, v, front - 0.018, h + 0.032, rain);
  };
  let prev = a;
  for (const [x, r, y, peak, hole, brick, paint, scroll, start = h] of peaks) {
    const l = x - r, u = x + r;
    const nose = y - 0.224;
    const crest = new V(x, nose, peak);
    const hip = new V(x, front + (peak - h) / slope, peak);
    if (hip.y > ridge + 0.001 || y > front + 0.001) throw Error('Check roof junction '+x);
    fill(prev, l);
    prev = u;
    const valley = (u) => new V(u, front + (start - h) / slope, start);
    // The side hips at 39/41 Sussex end on the dormer ridge.
    if (!returnHips || l > a + 0.001) quad(valley(l), hip, high(x), high(l), cover);
    if (!returnHips || u < b - 0.001) quad(hip, valley(u), high(u), high(x), cover);
    if (start > h) {
      wall(l, u, h, start, brick, [hole], seed + 71, y);
      drip(l - 0.043, u + 0.043, y, start - 0.136, 0.082, 0.081, paint || trim);
      for (const s of [l, u]) {
        const j = new V(s, y, h), k = new V(s, y, start);
        if (s === l) quad(low(s), j, k, valley(s), cover);
        else quad(j, low(s), valley(s), k, cover);
        for (let z = h + 0.18; z < start; z += 0.161)
          line(s, y, z, s, front + (z - h) / slope, z, 0.011, tarJoint, 4);
      }
    }
    const p = new V(l, nose, start), q = new V(u, nose, start);
    for (const [s, t] of [[valley(l), p], [q, valley(u)]]) {
      const left = s.x < x;
      const v = left ? crest : hip, w = left ? hip : crest;
      quad(s, t, v, w, cover);
      quad(s.sub(up), t.sub(up), t, s, paint || trim);
      quad(s.sub(up), w.sub(up), v.sub(up), t.sub(up), paint || trim);
      const seam = left ? s : t;
      line(seam.x, seam.y, start + 0.02, hip.x, hip.y, peak + 0.02, 0.031, zinc, 5);
    }
    line(x, nose, peak, x, hip.y, peak, 0.053, zinc, 6);
    if (start > h) B(l + 0.009, y - 0.147, h - 0.068, u - 0.009, front + 0.339, h - 0.014, paint || trim);
    else for (const k of directions) {
      const a = x + k * (r - 0.739), b = x + k * (r - 0.029);
      B(a, y - 0.143, h - 0.083, b, front + 0.317, h - 0.019, paint || trim);
    }
    lightWedge(x, y, start, peak - 0.029, r - 0.023, start === h ? hole : null, brick, paint, seed + Math.round(x * 13));
    if (scroll !== null) verge(x, nose - 0.012, start, peak, r, paint || trim, scroll);
    else for (const s of directions)
      stroke(x + s * r, nose - 0.03, start - 0.026, x, peak - 0.026, 0.136, trim, 0.139);
  }
  fill(prev, b);
  // A single slope is useful where the opposite pitch has its own
  // dormers and a different return length. Only the first owns the roll.
  if (end !== null) quad(rear(b), rear(a), high(a), high(b), cover);
  if (roll) line(a, ridge, top, b, ridge, top, 0.065, zinc, 7);
  if (end !== null) B(a, end - 0.36, h - 0.148, b, end + 0.068, h + 0.009, trim);
  if (exposed) for (const x of [a, b]) {
    const u = x === a ? 0.129 : -0.129;
    for (const y of end === null ? [front] : [front, end]) {
      line(x, y, h - 0.031, x, ridge, top - 0.031, 0.089, trim, 5);
      const c = new V(x, y, h - 0.061), d = high(x).sub(Z.scale(0.061));
      // soffits under the roof at the party ends
      const off = X.scale(u * 2);
      if ((x === a) === (y === front)) quad(c, d, d.add(off), c.add(off), trim);
      else quad(c, c.add(off), d.add(off), d, trim);
    }
  }
}
export function flankGable(front, ridge, end, h, top, m, trim, light, seed) {
  const x = ridge, a = new V(front, 0, h), b = new V(end, 0, h);
  if (!light) {
    const c = new V(x, 0, top);
    quad(a, b, c, c, m);
  } else {
    const dx = Math.max(light.r + Math.abs(light.x - x) + 0.042, 0.384);
    const k = top - (top - h) * dx / Math.min(x - front, end - x);
    const l = new V(x - dx, 0, top - (top - h) * dx / (ridge - front));
    const r = new V(x + dx, 0, top - (top - h) * dx / (end - ridge));
    wall(x - dx, x + dx, h, k, m, [light], seed);
    quad(a, new V(x - dx, 0, h), l, l, m);
    quad(new V(x + dx, 0, h), b, r, r, m);
    const c = new V(x, 0, top);
    quad(l, r, c, c, m);
    if (l.z > k + 0.001) quad(new V(l.x, 0, k), r, l, l, m);
    if (r.z > k + 0.001) quad(l, new V(r.x, 0, k), r, r, m);
    if (trim) drip(light.x - light.r - 0.104, light.x + light.r + 0.104, 0, light.z, 0.052, 0.121, trim);
  }
}

// Inside the front recess the screen, old double leaves and numbered
// transom are separate. Glazing is set back from the door trim. These
// narrow brass letter slots are also visible from the porch.
export function frontDoor(x, width, low, trim, paint, paired = true) {
  return entry(x, width, low, low + 2.484, {
    trim, depth: 0.165, wood: true, split: low + 2.102, count: paired ? 2 : 1, framePaint: paint,
  });
}
export function numbered(f, number, side, boxes) {
  const { x, r, low: z, trim, framePaint: paint } = f;
  const top = f.z;
  for (const k of directions) {
    const u = x + k * (r + 0.018);
    B(u - 0.05, -0.061, z, u + 0.05, 0.147, top, paint);
    B(u - 0.023, -0.077, z + 0.121, u + 0.023, -0.042, top, paint);
    B(u - 0.063, -0.081, top - 0.076, u + 0.063, 0.046, top + 0.044, paint);
    const a = x + k * (r - 0.123);
    B(a - 0.017, 0.095, z + 0.89, a + 0.017, 0.145, z + 2.069, trim);
  }
  drip(x - r - 0.114, x + r + 0.114, 0, top, 0.097, 0.091, paint);
  drip(x - r - 0.174, x + r + 0.174, 0, top + 0.091, 0.15, 0.051, paint);
  B(x - r + 0.011, 0.072, z + 2.048, x + r - 0.011, 0.221, z + 2.158, paint);
  B(x - r + 0.097, 0.236, z + 2.177, x + r - 0.097, 0.26, top - 0.08, umber);
  sign(String(number), x, 0.107, z + 2.217, number < 10 ? 0.087 : 0.18, 0.124, ivory);
  for (let j = 0; j < f.count; j++) {
    const a = x - r + 2 * r * j / f.count;
    const span = 2 * r / f.count;
    for (const u of [a + span * 0.295, a + span * 0.705]) {
      const rad = span * 0.151 - 0.026;
      B(u - rad, 0.061, z + 0.161, u + rad, 0.092, z + 0.722, trim);
      B(u - rad + 0.019, 0.054, z + 0.179, u + rad - 0.019, 0.067, z + 0.697, trim);
    }
  }
  B(x + side * 0.123 - 0.102, 0.041, z + 0.704, x + side * 0.123 + 0.102, 0.083, z + 0.744, brass);
  B(x - r - 0.141, -0.386, z + 0.004, x + r + 0.141, -0.099, z + 0.022, shade);
  for (let i = 0; i < boxes; ++i) {
    const u = x + side * (r + 0.218 + 0.191 * i);
    B(u - 0.081, -0.108, z + 0.993, u + 0.081, 0.012, z + 1.261, iron);
    B(u - 0.086, -0.137, z + 1.264, u + 0.086, 0.012, z + 1.296, smoke);
    B(u - 0.064, -0.117, z + 1.185, u + 0.064, -0.108, z + 1.211, ivory);
    line(u, -0.126, z + 1.049, u, -0.114, z + 1.049, 0.018, brass, 6);
  }
}
export function verandaPier(x, y, low, h, paint, round = false) {
  const r = round ? 0.107 : 0.132;
  const base = r + 0.034;
  B(x - base, y - base, low, x + base, y + base, low + 0.181, paint);
  B(x - base - 0.019, y - base - 0.019, low + 0.173, x + base + 0.019, y + base + 0.019, low + 0.212, paint);
  if (round) {
    line(x, y, low + 0.21, x, y, h - 0.106, r, paint, 10, 0.083);
    for (const z of [low + 0.221, h - 0.149]) line(x, y, z, x, y, z + 0.059, r + 0.021, paint, 10);
  } else {
    B(x - r, y - r, low + 0.21, x + r, y + r, h - 0.086, paint);
    for (const k of [-2, -1, 0, 1, 2]) {
      const a = x + k * 0.043;
      B(a - 0.008, y - r - 0.013, low + 0.254, a + 0.008, y - r + 0.003, h - 0.126, paint);
    }
  }
  for (const [z, height, pad] of [[h - 0.117, 0.047, 0.013], [h - 0.07, 0.074, 0.042]]) {
    const t = r + pad;
    B(x - t, y - t, z, x + t, y + t, z + height, paint);
  }
}
// Wide but shallow wood porch. The steps stop at the two treads in the
// photograph at no. 5. There is no rail where the full opening descends.
export function boards(f, left, right, rail, wash, solid = true) {
  const { a, b, front, top, count, rise, pad, flights } = f;
  const step = flights[0][3];
  const foot = front - (count - 1) * step;
  B(left, front, top - 0.157, right, -0.918, top, wash);
  B(a - 0.189, -0.919, top - 0.148, b + 0.185, 0.027, top - 0.001, wash);
  B(left, front + 0.051, 0.074, right, -0.964, top - 0.141, solid ? stone : shade);
  for (let y = front + 0.178; y < -0.013; y += 0.178) {
    const l = y > -0.92 ? a : left, r = y > -0.92 ? b : right;
    face(new V(l, y, top + 0.009), X.scale(r - l), Y.scale(0.013), shade);
  }
  B(a - 0.071, foot - step - 0.459, 0.041, b + 0.071, foot + 0.071, pad, concrete);
  for (let i = 1; i < count; i++) {
    const z = top - i * rise, y = front - i * step;
    B(a, y, 0.127, b, y + step, z - 0.03, solid ? pale : cream);
    B(a - 0.017, y - 0.036, z - 0.037, b + 0.017, y + step + 0.018, z, wash);
  }
  for (const [l, r] of [[left + 0.166, a - 0.189], [b + 0.187, right - 0.166]]) {
    if (r <= l + 0.17) continue;
    const y = front + 0.169;
    guard(l, r, y, top, 0.796, rail, 0.121);
    B(l, y - 0.071, top + 0.814, r, y + 0.071, top + 0.875, umber);
    const x = l < a ? l : r;
    turn(x, y, 1, () => guard(0, -0.948 - y, 0, top, 0.79, rail, 0.134));
  }
}
export function pediment(c, y, z, w, rise, depth, trim, field, cover, lights = 6) {
  const r = w / 2;
  triangle(c, y + 0.015, z, r, rise, field);
  for (let i = 0; i <= lights; ++i) {
    const u = c - r + i * w / lights;
    const ht = rise * (1 - Math.abs((u - c) / r));
    if (ht > 0.067) B(u - 0.047, y - 0.052, z - 0.021, u + 0.047, y + 0.042, z + ht, trim);
  }
  drip(c - r, c + r, y, z - 0.031, 0.103, 0.112, trim);
  const top = new V(c, y - 0.141, z + rise), hip = new V(c, y + depth, z + rise);
  for (const k of directions) {
    const u = c + k * (r + 0.092);
    const p = new V(u, y - 0.141, z - 0.046), q = new V(u, y + 0.426, z - 0.046);
    if (k < 0) quad(q, p, top, hip, cover);
    else quad(p, q, hip, top, cover);
    stroke(u, y - 0.163, z - 0.079, c, z + rise - 0.03, 0.137, trim, 0.186);
    stroke(u, y - 0.187, z - 0.043, c, z + rise, 0.046, cream, 0.033);
    stroke(u, y - 0.169, z, c, z + rise + 0.046, 0.037, zinc, 0.038);
  }
  line(c, y - 0.167, z + rise + 0.023, c, y + depth, z + rise + 0.023, 0.039, zinc, 6);
}
export function gardenPaths(paths) {
  for (const [a, b, c, d] of paths) {
    B(a, b, 0.058, c, d, 0.149, concrete);
    for (let y = b + 1.219; y < d - 0.18; y += 1.219)
      face(new V(a + 0.009, y, 0.153), X.scale(c - a - 0.018), Y.scale(0.014), shade);
  }
}
