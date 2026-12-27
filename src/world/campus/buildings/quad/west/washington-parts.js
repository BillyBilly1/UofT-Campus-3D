// The projecting bays, joinery and triangular vergeboards are visible
// individually on UFH-Fall2021_51. Measure each roof in its local section.
// Coordinates start on the recessed front wall, -Y points down the path.
import { roofSlate } from '../../../../../engine/materials/masonry.js';
import { B, V, M, X, Y, Z, face, quad, line, panel, turn, stroke, red, concrete } from '../../robarts/sussex-detail.js';
import { ivory, zinc, iron, sill, entry, guard, downlight, sign, brass } from '../../robarts/huron-detail.js';
import { houseWall as wall, segment, sash, jack, drip, pipe, ashlar, pale, tar, directions, triangle } from './fabric.js';

export const white = new M(0xe9e6dd, 0.0218), cream = new M(0xe2d7bf, 0.0218);
export const umber = new M(0x675244, 0.0218), shade = new M(0x564f4a, 0.0218);
export const slate = new M(0x444247, roofSlate), grey = new M(0x57565b, roofSlate);
export const slateB = new M(0x64676c, roofSlate), sage = new M(0x778377, 0.0218);
export const lintel = new M(0xc4ab90, 0.0212), rain = new M(0xc0bfb0, 0.322);
export const redBed = red(0x884632), brickSide = red(0x944f3e);
export const stone = new M(0x968674, 0.0216);
const smoke = new M(0x363737, 0.14);
const wood = new M(0x92765f, 0.0218);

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
    const half = Math.min(0.68, r * 0.531);
    const base = apex - slope * half - 0.073;
    stroke(x, mid, base, x + k * half, base, 0.061, paint, 0.049);
    stroke(x, mid, base, x + k * 0.52 * half, apex - slope * half * 0.48, 0.051, paint, 0.043);
    stroke(x + k * half * 0.414, mid, base, x + k * half * 0.213, apex - slope * half * 0.197, 0.042, paint, 0.041);
    if (!scroll) continue;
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
  stroke(x, mid, apex, x, apex - slope * Math.min(0.68, r * 0.531) - 0.113, 0.058, paint, 0.071);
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
export function valleyRoof(a, b, front, ridge, end, h, top, cover, peaks, seed, trim = cream) {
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
  for (const [x, r, y, peak, hole, brick, paint, scroll] of peaks) {
    const l = x - r, u = x + r;
    const nose = y - 0.224;
    const crest = new V(x, nose, peak);
    const hip = new V(x, front + (peak - h) / slope, peak);
    if (hip.y > ridge + 0.001 || y > front + 0.001) throw Error('Check roof junction '+x);
    fill(prev, l);
    prev = u;
    quad(low(l), hip, high(x), high(l), cover);
    quad(hip, low(u), high(u), high(x), cover);
    const p = new V(l, nose, h), q = new V(u, nose, h);
    for (const [s, t] of [[low(l), p], [q, low(u)]]) {
      const left = s.x < x;
      const v = left ? crest : hip, w = left ? hip : crest;
      quad(s, t, v, w, cover);
      quad(s.sub(up), t.sub(up), t, s, paint || trim);
      quad(s.sub(up), w.sub(up), v.sub(up), t.sub(up), paint || trim);
      const valley = left ? s : t;
      line(valley.x, valley.y, h + 0.02, hip.x, hip.y, peak + 0.02, 0.031, zinc, 5);
    }
    line(x, nose, peak, x, hip.y, peak, 0.053, zinc, 6);
    B(l + 0.009, y - 0.191, h - 0.093, u - 0.009, front + 0.339, h - 0.014, paint || trim);
    lightWedge(x, y, h, peak - 0.029, r - 0.023, hole, brick, paint, seed + Math.round(x * 13));
    if (scroll !== null) verge(x, nose - 0.012, h, peak, r, paint || trim, scroll);
    else for (const s of directions)
      stroke(x + s * r, nose - 0.03, h - 0.026, x, peak - 0.026, 0.136, trim, 0.139);
  }
  fill(prev, b);
  quad(rear(b), rear(a), high(a), high(b), cover);
  line(a, ridge, top, b, ridge, top, 0.065, zinc, 7);
  B(a, end - 0.36, h - 0.148, b, end + 0.068, h + 0.009, trim);
  for (const x of [a, b]) {
    const u = x === a ? 0.129 : -0.129;
    for (const y of [front, end]) {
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
    const l = new V(x - dx, 0, k), r = new V(x + dx, 0, k);
    wall(x - dx, x + dx, h, k, m, [light], seed);
    quad(a, new V(x - dx, 0, h), l, l, m);
    quad(new V(x + dx, 0, h), b, r, r, m);
    const c = new V(x, 0, top);
    quad(l, r, c, c, m);
    if (trim) drip(light.x - light.r - 0.104, light.x + light.r + 0.104, 0, light.z, 0.052, 0.121, trim);
  }
}
