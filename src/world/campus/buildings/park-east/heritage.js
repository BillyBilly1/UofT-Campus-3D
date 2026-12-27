// The measured eave and perimeter belong to the survey. Ridge heights,
// chimney pots and the spacing of secondary windows are photo estimates.
import { flue, headers, brickwork, openPot } from '../flues.js';
import { B, M, place, v, Z, rod, tri, quad, base, sash, light, bronze, pale, metal, brick, slate, ash } from './common.js';
import { arch } from '../bloor/detail.js';
import { quarryHip } from '../trail-stone.js';

export const russet = new M(0x9d4d39, 0.0215),
  soot = new M(0x5c4a43, 0.0215),
  clay = new M(0xc46746, 0.0215),
  red = new M(0x843d30, 0.0215),
  tile = new M(0x6e514a, 0.26),
  sandstone = new M(0xc69777, 0.0216),
  buff = new M(0xb69978, 0.0215);
export function hip(x, y, w, d, z, r, inset, m = slate) {
  place(v(x, y, 0), w >= d ? v(1, 0) : v(0, 1), () => quarryHip(0, 0, Math.max(w, d), Math.min(w, d), z, r, inset, m));
}
export function chimney(x, y, z, t, m = brick, count = 3, along = false, crown = 'square') {
  place(v(x, y, 0), along ? v(0, 1) : v(1, 0), () => {
    const a = count * 0.206;
    const fired = brickwork(m);
    B(-a, -0.34, z, a, 0.34, t - 0.133, fired);
    for (const [u, w, d] of [[0.86, 0.14, 0.072], [0.642, 0.075, 0.035], [0.302, 0.153, 0.067]]) {
      B(-a - d, -0.34 - d, t - u, a + d, 0.34 + d, t - u + w, fired);
    }
    headers(0, 0, t - 0.452, a, 0.34, m);
    B(-a - 0.092, -0.438, t - 0.162, a + 0.092, 0.438, t, ash);
    B(-a - 0.017, -0.356, t - 0.012, a + 0.017, 0.356, t + 0.037, metal);
    for (let i = 0; i < count; i++) {
      const l = (i + 0.5 - count * 0.5) * 0.412;
      if (crown === 'octagon') {
        flue(l, 0, t + 0.031, 0.517, 0.152, { material: m, rim: clay });
      } else if (crown === 'low') {
        openPot(l, 0, t + 0.034, 0.203, 0.168, 0.242, m, soot);
      } else {
        B(l - 0.17, -0.19, t + 0.035, l + 0.17, 0.19, t + 0.134, m);
        openPot(l, 0, t + 0.129, 0.391, 0.153, 0.148, clay, soot);
      }
    }
  });
}
export function archBand(f, x, z, r, thick, depth, mat = light, offset = 0) {
  place(f.at(x, z, offset), f.u.scale(-1), () => arch(0, 0, 0, r, thick, depth, mat));
}
// Cut the opening right through. The curved soffit follows the inner radius.
export function arcade(f, l, r, z, spring, top, m = brick, trim = light, depth = 0.45) {
  const c = (l + r) * 0.5,
    t = (r - l) * 0.5,
    k = Math.min(0.28, t * 0.2),
    a = l + k,
    b = r - k;
  for (const [u, w] of [
    [l, a],
    [b, r],
  ]) {
    // The curved soffit stops at the inner side of each pier. Both
    // outer shoulders continue to the head of the spandrel.
    f.ledge(u, w, z, top, -depth, 0, m);
    f.ledge(u - 0.05, w + 0.05, spring - 0.18, spring, -depth, 0.095, trim);
    f.ledge(u - 0.047, w + 0.047, z, z + 0.42, -depth, 0.076, trim);
  }
  const p = (i, d, u) =>
    f.at(c - (t - k) * Math.cos((i * Math.PI) / 16), u ?? spring + (t - k) * Math.sin((i * Math.PI) / 16), d);
  for (let i = 0; i < 16; i++) {
    quad(p(i + 1, 0), p(i, 0), p(i, 0, top), p(i + 1, 0, top), m);
    quad(p(i, -depth), p(i + 1, -depth), p(i + 1, -depth, top), p(i, -depth, top), m);
    quad(p(i, 0), p(i + 1, 0), p(i + 1, -depth), p(i, -depth), trim);
  }
  archBand(f, c, spring, t - k, k, 0.112, trim);
  archBand(f, c, spring, t, k * 0.26, 0.135, m);
}
export function gable(f, x, w, z, r, depth, m, trim = light, roof = slate, halfTimber = false) {
  const a = x - w / 2,
    b = x + w / 2;
  f.wedge(a, b, z, r, 0, m);
  const top = f.at(x, r + 0.13, 0.24),
    end = f.at(x, r + 0.13, -depth);
  // Both the overhanging soffit and the outer slate need a face.
  const rise = Z.scale(0.05);
  tri(f.at(a, z, -depth), f.at(b, z, -depth), end, m);
  for (const u of [a, b]) {
    const e = f.at(u, z, 0.24),
      back = f.at(u, z, -depth);
    const soffit = u === a ? [e, top, end, back] : [top, e, back, end];
    quad(...soffit, roof);
    quad(...soffit.reverse().map((p) => p.add(rise)), roof);
    rod(e, top, 0.123, trim, 6);
    rod(f.at(u, z - 0.145, 0.21), f.at(x, r - 0.02, 0.21), 0.053, metal, 6);
    if (halfTimber) rod(f.at(u, z + 0.03, 0.065), f.at(x, z + 0.61, 0.065), 0.063, trim, 5);
  }
  rod(top, end, 0.093, metal, 6);
  if (halfTimber) {
    for (let u = x; u < b - 0.36; u += 0.71)
      for (const p of u === x ? [x] : [u, x + x - u])
        f.ledge(p - 0.06, p + 0.06, z, r - ((r - z) * (u - x)) / (w * 0.5), 0, 0.094, trim);
    f.ledge(a, b, z, z + 0.16, -0.03, 0.159, trim);
  } else if (w > 3.5) {
    const high = z + (r - z) * 0.6;
    f.panel(x - 0.51, x + 0.51, z + 0.29, high, 0.027, metal);
    for (let h = z + 0.35; h < high; h += 0.142) f.ledge(x - 0.52, x + 0.52, h, h + 0.054, 0.025, 0.12, trim);
    f.ledge(x - 0.639, x + 0.639, z + 0.16, z + 0.32, 0, 0.15, trim);
  }
}
export function dormer(f, x, z, w, h, reach, wall = pale, roof = slate) {
  const a = x - w * 0.5,
    b = x + w * 0.5;
  sash(f, a, b, z, z + h, z + 0.14, z + h - 0.17, wall, wall, {
    divisions: Math.max(1, Math.floor(w / 1.12)),
    ratio: 0.73,
    depth: 0.6,
    plane: -0.065,
    blind: false,
  });
  for (const u of [a, b]) quad(f.at(u, z), f.at(u, z + h), f.at(u, z + h, -reach), f.at(u, z, -reach), wall);
  gable(f, x, w + 0.25, z + h - 0.04, z + h + Math.min(1.2, w * 0.4), reach, wall, wall, roof);
}
// Floor specific masonry and casement bands. A ground door splits just
// that storey. A short return on an oriel gets one pane, not a wraparound bay.
export function rooms(f, z, top, pts, wall, rows, trim = light, frame = bronze) {
  let last = z;
  for (let i = 0; i < rows.length; i++) {
    const [line, lo, hi, spacing, ratio, div = 1, style = 0] = rows[i],
      limit = line || top;
    if (limit <= last) continue;
    const run = (a, b) => {
      const n = Math.max(1, Math.round((b - a) / spacing));
      for (let j = 0; j < n; j++) {
        const x = a + ((b - a) * j) / n,
          y = a + ((b - a) * (j + 1)) / n;
        if (y - x < 1.04) {
          f.panel(x, y, last, limit, 0, wall);
          continue;
        }
        sash(f, x, y, last, limit, lo, hi, wall, trim, {
          ratio,
          divisions: Math.min(div, Math.max(1, Math.floor(((y - x) * ratio) / 0.56))),
          head: style > 0,
          jamb: style === 2,
          frame,
          transom: style === 3 ? 0.5 : 0.72,
        });
        if (style === 4) archBand(f, (x + y) * 0.5, hi - 0.08, (y - x) * ratio * 0.5, 0.151, 0.095, trim);
      }
    };
    if (i === 0 && pts.length) base(f, last, limit, pts, wall, run, frame);
    else run(0, f.width);
    last = limit;
  }
  if (last < top) f.panel(0, f.width, last, top, 0, wall);
}
export function band(f, z, h, m, d = 0.13) {
  f.ledge(-0.016, f.width + 0.016, z, z + h, -0.066, d, m);
}
export function eaves(f, z, mat = light, width = 0.33) {
  band(f, z - 0.39, 0.16, mat, 0.12);
  band(f, z - 0.24, 0.24, mat, width);
  band(f, z, 0.083, metal, width + 0.04);
}
export function hood(f, x, w, h, d, mat = bronze) {
  f.ledge(x - w / 2, x + w / 2, h, h + 0.24, -0.08, d, mat);
  f.ledge(x - w / 2 - 0.08, x + w / 2 + 0.08, h + 0.21, h + 0.34, -0.08, d + 0.09, metal);
  for (const q of [x - w / 2 + 0.17, x + w / 2 - 0.17]) {
    f.ledge(q - 0.107, q + 0.107, -0.04, h, d - 0.32, d - 0.11, mat);
    f.ledge(q - 0.19, q + 0.19, -0.04, 0.46, d - 0.41, d - 0.03, ash);
    rod(f.at(q, h - 0.64, d - 0.19), f.at(q, h, d - 0.78), 0.052, mat, 6);
  }
}
