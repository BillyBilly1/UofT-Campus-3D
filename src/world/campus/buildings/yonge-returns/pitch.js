// Roof inference for the small dwellings around Walker, Rowanwood and
// Belmont. Dimensions are in the longest wall's frame. Sweep the entire
// municipal ring, retaining separate runs on either side of recesses.
import { v, B, place, quad, tri, rod, M, lead, zinc, stone, clay } from '../axis-north/fabric.js';
import { clues } from './finish.js';
const finishes = new Map(
  clues.map(([key, id, paint, shape, cover, loft]) => [key, { id, paint, shape, cover, loft }]),
);
const hues = {
  red: 0x974d39,
  orange: 0xbd6d42,
  beige: 0xc3b297,
  lightgrey: 0xb7babb,
  black: 0x343840,
  grey: 0x818387,
  gray: 0x858582,
  white: 0xd9d7ce,
  brown: 0x765445,
  'Brown gray': 0x81746e,
  blue: 0x527590,
};
function color(s) {
  if (!s) return;
  const code = hues[s] ?? Number('0x' + s.substring(1));
  if (!Number.isFinite(code)) throw Error('Unknown wall finish ' + s);
  return code;
}
export function finish(key, id, mat) {
  const site = finishes.get(key);
  if (!site) return {};
  if (site.id !== id) throw Error('Stale massing fragment ' + key);
  const c = color(site.paint),
    roof = color(site.cover);
  return {
    paint: c ? new M(c, mat === 'brick' ? 0.0215 : mat === 'glass' ? 0.46 : 0.0216) : null,
    cover: roof ? new M(roof, 0.0219) : null,
    shape: site.shape,
    loft: site.loft,
  };
}
const tiles = [0x4c5457, 0x66554e, 0x554a48, 0x484843, 0x584e50].map((c) => new M(c, 0.0219));
const course = new M(0x363439, 0.0219);
export function slopeRoof(q, ring) {
  const {
    h,
    roof: [cx, cy, r],
    wall,
    cover,
    shape,
  } = q;
  if (shape === 'flat' || (shape !== 'gabled' && q.kind !== 'gables')) return false;
  let c = 1,
    s = 0,
    best = 0;
  for (const [i, [x, y]] of ring.entries()) {
    const [a, b] = ring[(i + 1) % ring.length],
      len = Math.hypot(a - x, b - y);
    if (len > best) {
      c = (a - x) / len;
      s = (b - y) / len;
      best = len;
    }
  }
  const p = ring.map(([x, y]) => [(x - cx) * c + (y - cy) * s, (y - cy) * c - (x - cx) * s]);
  const ends = p.map((t) => t[1]),
    lo = Math.min(...ends),
    hi = Math.max(...ends);
  const bays = Math.max(1, Math.round((hi - lo) / 8.35)),
    pitch = (hi - lo) / (2 * bays);
  const crest = Math.min(pitch * (shape === 'gabled' ? 0.776 : 0.669), 2.54, h * 0.319);
  const height = (y) => 0.121 + crest * (1 - Math.abs(1 - (((y - lo) / pitch) % 2)));
  const cuts = Array.from({ length: 2 * bays + 1 }, (_, i) => lo + i * pitch);
  const rows = [...new Set([...cuts, ...ends])].sort((a, b) => a - b);
  const mat = cover || tiles[Math.floor(best * 13 + pitch * 6) % tiles.length];
  function runs(y) {
    const hits = [];
    for (const [i, [x, t]] of p.entries()) {
      const [a, b] = p[(i + 1) % p.length];
      if (y > t === y > b) continue;
      const at = (u) => x + ((u - t) * (a - x)) / (b - t);
      hits.push([at(y), at]);
    }
    return hits.sort((a, b) => a[0] - b[0]);
  }
  place(v(cx, cy, h), v(c, s), () => {
    // Break at each vertex and ridge. Between breaks, all edges are
    // straight. Use triangles at the two ends of a triangular interval.
    for (let j = 1; j < rows.length; j++) {
      const a = rows[j - 1],
        b = rows[j];
      if (b - a < 0.0001) continue;
      const hits = runs((a + b) * 0.5);
      for (let k = 0; k < hits.length; k += 2) {
        const l = hits[k][1],
          t = hits[k + 1][1];
        const A = v(l(a), a, height(a)),
          B = v(t(a), a, height(a)),
          C = v(t(b), b, height(b)),
          D = v(l(b), b, height(b));
        if (t(a) - l(a) > 0.0001) tri(A, B, C, mat);
        if (t(b) - l(b) > 0.0001) tri(A, C, D, mat);
      }
    }
    for (const [i, [x, y]] of p.entries()) {
      const [a, b] = p[(i + 1) % p.length],
        len = Math.hypot(a - x, b - y);
      const breaks = [0, 1];
      if (Math.abs(b - y) > 0.0001)
        for (const t of cuts) {
          const f = (t - y) / (b - y);
          if (f > 0.0001 && f < 0.9999) breaks.push(f);
        }
      breaks.sort((a, b) => a - b);
      const at = (t, u) => v(x + (a - x) * t, y + (b - y) * t, u);
      for (let k = 1; k < breaks.length; k++) {
        const start = breaks[k - 1],
          end = breaks[k];
        if ((end - start) * len < 0.001) continue;
        const L = at(start, height(y + (b - y) * start)),
          R = at(end, height(y + (b - y) * end));
        quad(at(start, -0.023), at(end, -0.023), R, L, wall);
        if ((end - start) * len > 0.36) rod(L, R, Math.abs(b - y) / len < 0.13 ? 0.077 : 0.041, lead, 6);
      }
    }
    for (let j = 1; j < cuts.length - 1; j++) {
      const y = cuts[j],
        hits = runs(y),
        rising = j % 2;
      for (let k = 0; k < hits.length; k += 2) {
        const l = hits[k][0],
          t = hits[k + 1][0];
        if (t - l > 0.16)
          rod(v(l, y, height(y)), v(t, y, height(y)), rising ? 0.079 : 0.046, rising ? zinc : lead, 7);
      }
    }
    const courses = Math.ceil(pitch / 0.396);
    for (let j = 0; j < 2 * bays; j++)
      for (let i = 1; i < courses; i++) {
        const y = cuts[j] + (i * pitch) / courses;
        const hits = runs(y);
        for (let k = 0; k < hits.length; k += 2) {
          const a = hits[k][0] + 0.052,
            b = hits[k + 1][0] - 0.052;
          if (b - a < 0.35) continue;
          const z = height(y) + 0.014;
          quad(v(a, y - 0.016, z), v(b, y - 0.016, z), v(b, y + 0.016, z), v(a, y + 0.016, z), course);
        }
      }
    // Chimneys stay inside the clearance disc. Keep the flashing above
    // the upslope edge even on a two-ridge lot.
    const x = 0.49 * r,
      y = -0.309 * r;
    const top = Math.max(height(y), height(y - 0.225), height(y + 0.225)) + 0.806;
    B(x - 0.327, y - 0.203, 0, x + 0.327, y + 0.203, top, clay);
    B(x - 0.371, y - 0.24, top - 0.204, x + 0.371, y + 0.24, top - 0.123, wall);
    B(x - 0.402, y - 0.257, top, x + 0.402, y + 0.257, top + 0.091, stone);
    for (const t of [-0.163, 0.163]) {
      rod(v(x + t, y, top + 0.081), v(x + t, y, top + 0.361), 0.113, clay, 8);
      rod(v(x + t, y, top + 0.361), v(x + t, y, top + 0.376), 0.083, course, 8);
    }
  });
  return true;
}
