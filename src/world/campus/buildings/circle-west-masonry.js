// Profiles shared by the three west-front buildings. All local x-z faces
// look toward -y. The front masonry is cut out before adding any glazing.
import { V } from '../../../engine/geometry/math.js';
import { M } from '../../../engine/geometry/context.js';
import { X, Y, Z } from '../../../simulation/campus/coordinates.js';
import { B, face, quad, rod } from '../core/geometry.js';
import { Dice, emitter, place } from './design.js';
import { inscription } from '../../chinatown/buildings/dundas-inscriptions.js';

export const pale = new M(0xd2c8b2, 0.0212);
export const buff = new M(0xb6a996, 0.0212);
export const ash = new M(0x877e72, 0.0212);
export const flint = new M(0x716f68, 0.0216);
export const iron = new M(0x303331, 0.394);
export const lead = new M(0x4f524f, 0.244);
export const copper = new M(0x587972, 0.319);
export const brass = new M(0xb88950, 0.46);
export const oak = new M(0x794625, 0.0218);
export const cream = new M(0xe5dfcf, 0.216);
export const lamp = new M(0xffe5b6, 1.65);
export const glass = new M(0xa5b7bd, -6);
export const sides = [-1, 1];
const office = new M(0x988975, 0.0214);
const desk = new M(0x77513a, 0.0218);

export function along(a, b, draw) {
  const start = new V(...a);
  const line = new V(...b).sub(start);
  place(start.add(line.scale(0.5)), line.unit(), () => draw(line.len()));
}
export function frontOf(f, draw) {
  place(new V(f.x, f.y), new V(f.c, f.s), draw);
}
export function panel(a, b, v, low, high, paint) {
  if (b > a + 0.0005 && high > low + 0.0005) face(new V(a, v, low), X.scale(b - a), Z.scale(high - low), paint);
}
// A sawn profile following a segment on the elevation, with both arrises.
// The short, flat glazing bars use a single exposed surface.
export function stroke(x, y, z, u, w, h, paint, depth = 0) {
  const len = Math.hypot(u - x, w - z);
  if (len < 0.0001) return;
  const offset = new V(z - w, 0, u - x).scale((0.5 * h) / len);
  const a = new V(x, y, z),
    b = new V(u, y, w);
  const p = a.sub(offset),
    q = b.sub(offset),
    r = b.add(offset),
    s = a.add(offset);
  quad(p, q, r, s, paint);
  if (depth) {
    const d = Y.scale(depth);
    quad(p, p.add(d), q.add(d), q, paint);
    quad(s, r, r.add(d), s.add(d), paint);
  }
}
export function bow(t, pointed) {
  if (!pointed) return Math.sin(Math.PI * t);
  const u = Math.abs(Math.cos(Math.PI * t));
  return Math.sqrt(Math.max(0, ((1 - u) * (3 + u)) / 3));
}
export function arch(x, y, z, r, rise, trim, depth, paint, pointed, n = 14, soffit = ash) {
  const pt = (i, d) => new V(x + (r + d) * Math.cos((Math.PI * i) / n), y, z + (rise + d) * bow(i / n, pointed));
  const back = Y.scale(depth);
  for (let i = 0; i < n; i++) {
    const a = pt(i, 0),
      b = pt(i + 1, 0),
      c = pt(i + 1, trim),
      d = pt(i, trim);
    quad(a, d, c, b, paint);
    if (depth) {
      quad(a, b, b.add(back), a.add(back), soffit);
      quad(d, d.add(back), c.add(back), c, paint);
    }
  }
}

export function light(x, width, low, z, rise = 0, pointed = false) {
  return { x, r: width / 2, low, z, rise, pointed };
}

// Subtract the openings in horizontal bands, including aligned lights on
// different storeys. Curved spandrels follow the same samples as the soffit.
export function skin(l, r, bottom, top, paint, holes, y = 0) {
  const rows = new Set([bottom, top]);
  for (const f of holes) {
    const { x, r: w, low, z, rise, pointed } = f;
    if (low < bottom - 0.001 || z + rise > top + 0.001 || x - w < l - 0.001 || x + w > r + 0.001)
      throw Error('West elevation outside measured wall ' + JSON.stringify({ l, r, bottom, top, f }));
    rows.add(low);
    rows.add(z + rise);
    if (!rise) continue;
    const p = (i) => new V(x + w * Math.cos((i * Math.PI) / 16), y, z + rise * bow(i / 16, pointed));
    for (let i = 0; i < 16; i++) {
      const a = p(i),
        b = p(i + 1);
      quad(b, a, new V(a.x, y, z + rise), new V(b.x, y, z + rise), paint);
    }
  }
  let prev = bottom;
  const ordered = holes.slice().sort((a, b) => a.x - b.x);
  for (const h of [...rows].sort((a, b) => a - b)) {
    if (h - prev > 0.0005) {
      let left = l;
      for (const f of ordered) {
        if (h <= f.low || prev >= f.z + f.rise) continue;
        panel(left, f.x - f.r, y, prev, h, paint);
        left = f.x + f.r;
      }
      panel(left, r, y, prev, h, paint);
    }
    prev = h;
  }
}

export function pane(f, y, paint = glass) {
  const { x, r, z, low, rise, pointed } = f;
  panel(x - r, x + r, y, low, z, paint);
  if (rise) {
    const a = new V(x, y, z);
    let p = new V(x + r, y, z);
    for (let i = 1; i <= 16; i++) {
      const q = new V(x + r * Math.cos((Math.PI * i) / 16), y, z + rise * bow(i / 16, pointed));
      quad(a, p, q, q, paint);
      p = q;
    }
  }
}

// Windows are seated between deep jambs. Frames, hood mouldings and
// leadwork are installed separately to suit each period of construction.
export function surround(f, width = 0.143, paint = buff, y = 0, inset = 0.237, ledge = true) {
  const { x, r, z, low, rise, pointed } = f;
  for (const s of sides)
    B(x + r * s, y - 0.058, low - (ledge ? 0.021 : 0), x + (r + width) * s, y + inset, z + 0.008, paint);
  if (rise) arch(x, y - 0.059, z, r, rise, width, inset + 0.06, paint, pointed, 16);
  else B(x - r - width, y - 0.059, z, x + r + width, y + inset, z + width, paint);
  if (ledge) B(x - r - width - 0.041, y - 0.128, low - width * 0.73, x + r + width + 0.041, y + inset, low, paint);
}

// Separate back wall, reveals, visible soffit and floor. Vary the shade,
// lights and interior use according to a stable seed, never scene.gen.
export function room(f, seed, y = 0.24, depth = 1.97, type = 'study') {
  const { x, r, z, low, rise } = f;
  const d = new Dice(seed * 100019 + 33891);
  const a = x - r - 0.098,
    b = x + r + 0.098,
    floor = Math.max(0.114, low - 0.69),
    cap = z + rise + 0.18;
  const u = X.scale(b - a),
    v = Y.scale(depth),
    h = Z.scale(cap - floor);
  const back = y + depth;
  face(new V(a, y, floor), u, v, ash);
  face(new V(a, y, cap), v, u, office);
  face(new V(a, y, floor), v, h, office);
  face(new V(b, y, floor), h, v, office);
  const deep = type === 'vestibule' || type === 'chapel' || type === 'library';
  const lit = d.sample() < (deep ? 0.35 : 0.54);
  const colour = deep ? (lit ? 0x7d5943 : 0x393532) : lit ? 0xa89a82 : 0x6d665e;
  panel(a, b, back, floor, cap, new M(d.tint(colour, 0.097), lit ? -1.32 : 0.0214));
  if (lit && !deep) B(x - r * 0.56, y + depth * 0.36, cap - 0.102, x + r * 0.56, y + depth * 0.53, cap - 0.014, lamp);
  if (type === 'vestibule') {
    const oakTrim = new M(0x543a2c, 0.0218);
    for (const s of sides) {
      B(x + r * 0.87 * s, back - 0.571, floor, x + r * s, back - 0.144, cap, oakTrim);
      B(x + r * 0.314 * s, back - 0.289, floor, x + r * 0.693 * s, back - 0.091, floor + 1.872, oakTrim);
      for (const h of [0.368, 1.172])
        B(x + r * 0.361 * s, back - 0.311, floor + h, x + r * 0.665 * s, back - 0.289, floor + h + 0.519, desk);
    }
    B(a, back - 0.212, floor + 1.907, b, back - 0.129, floor + 2.028, oakTrim);
  }
  if (type === 'library') {
    const books = [0x6d4033, 0x676c47, 0x8a6d48, 0x544544, 0x394a52, 0x887553];
    const left = x - r * 0.74,
      right = x + r * 0.74;
    B(left, back - 0.356, floor, right, back - 0.019, Math.min(cap - 0.17, floor + 2.14), desk);
    for (let j = 0; j < 5; j++) {
      const q = floor + 0.135 + j * 0.381;
      if (q + 0.344 >= cap) break;
      panel(left + 0.041, right - 0.041, back - 0.363, q, q + 0.336, iron);
      for (let i = 0; i < 13; i++) {
        const w = (right - left - 0.096) / 13,
          m = left + 0.048 + i * w;
        panel(m, m + w - 0.01, back - 0.369, q, q + d.sample(0.19, 0.32), new M(d.pick(books), 0.0218));
      }
    }
  } else if (type === 'study' && depth > 1.2) {
    if (d.sample() < 0.45) {
      const shade = low + (z - low) * d.sample(0.39, 0.89);
      panel(x - r, x + r, y + 0.091, shade, z + rise, new M(d.tint(0xb7b5a4, 0.08), 0.0218));
      B(x - r, y + 0.062, shade - 0.028, x + r, y + 0.116, shade, lead);
    }
    const t = floor + 0.752;
    B(x - r * 0.84, back - 0.94, t - 0.069, x + r * 0.84, back - 0.28, t, desk);
    const m = x + d.sample(-0.21, 0.21) * r;
    B(m - 0.22, back - 0.656, t + 0.112, m + 0.22, back - 0.607, t + 0.442, iron);
    panel(
      m - 0.193,
      m + 0.193,
      back - 0.662,
      t + 0.139,
      t + 0.416,
      new M(d.pick([0x536068, 0x32353c, 0x6c7b87]), 0.195),
    );
    B(m - 0.032, back - 0.63, t, m + 0.032, back - 0.565, t + 0.147, lead);
  }
}

export function sash(f, seed, color = cream, cols = 3, rows = 5, y = 0, trim = buff, hood = false) {
  const { x, r, z, rise, low } = f;
  const k = y + 0.214;
  surround(f, 0.143, trim, y, 0.247);
  pane(f, k + 0.016, new M(seed % 3 === 0 ? 0x8d9c9c : 0xb8c4c8, low > 5 ? -7 : -6));
  room(f, seed, k + 0.017);
  for (let i = 0; i <= cols; i++) {
    const a = x - r + (2 * r * i) / cols;
    const w = i === 0 || i === cols ? 0.031 : 0.014;
    panel(a - w, a + w, k, low, z, color);
  }
  for (let i = 0; i <= rows; i++) {
    const a = low + ((z - low) * i) / rows;
    if (i === Math.round(rows / 2)) B(x - r, k - 0.032, a - 0.042, x + r, k + 0.017, a + 0.038, color);
    else panel(x - r, x + r, k - 0.006, a - 0.017, a + 0.019, color);
  }
  if (rise) {
    arch(x, k - 0.014, z, r - 0.058, rise - 0.058, 0.06, 0.041, color, false, 16);
    arch(x, k - 0.012, z, r * 0.516, rise * 0.516, 0.026, 0.027, color, false, 12);
    for (let i = 1; i < 6; i++) {
      const t = (i * Math.PI) / 6;
      stroke(
        x + r * 0.53 * Math.cos(t),
        k - 0.018,
        z + rise * 0.53 * Math.sin(t),
        x + r * 0.96 * Math.cos(t),
        z + rise * 0.96 * Math.sin(t),
        0.033,
        color,
      );
    }
  }
  if (hood) {
    B(x - r - 0.198, y - 0.091, z + 0.134, x + r + 0.198, y + 0.081, z + 0.241, ash);
    B(x - r - 0.253, y - 0.157, z + 0.231, x + r + 0.253, y + 0.113, z + 0.296, trim);
  }
}

export function steps(f, paint = buff) {
  const w = f.width * 0.5;
  frontOf(f, () => {
    for (let i = 0; i < f.count; i++) {
      const y = f.edge + i * f.run,
        z = (f.base ?? 0.17) + (i + 1) * f.rise;
      const end = i === f.count - 1 ? f.end : y + f.run + 0.002;
      B(-w, y, 0.098, w, end, z, paint);
      B(-w - 0.009, y - 0.019, z - 0.045, w + 0.009, y + 0.061, z + 0.004, pale);
      const pitch = f.width / Math.ceil(f.width / 1.34);
      for (let a = -w + pitch; a < w - 0.01; a += pitch)
        face(new V(a, y - 0.02, z + 0.006), X.scale(0.012), Y.scale(end - y + 0.019), ash);
    }
  });
}

export function lantern(x, y, z, scale = 1) {
  const metal = iron;
  const at = (h) => new V(x, y, z + h * scale);
  const part = (a, b, r, R, m) => rod(at(a), at(b), r * scale, m, 8, R * scale);
  part(0, 0.103, 0.176, 0.143, metal);
  part(0.102, 0.31, 0.135, 0.068, metal);
  part(0.304, 2.406, 0.061, 0.04, metal);
  part(2.348, 2.489, 0.064, 0.102, metal);
  part(2.481, 2.546, 0.087, 0.139, metal);
  part(2.538, 2.931, 0.121, 0.178, lamp);
  for (let i = 0; i < 8; i++) {
    const n = new V(Math.cos((i * Math.PI) / 4), Math.sin((i * Math.PI) / 4));
    rod(at(2.522).add(n.scale(0.133 * scale)), at(2.944).add(n.scale(0.19 * scale)), 0.012 * scale, metal, 4);
  }
  part(2.916, 2.964, 0.208, 0.211, metal);
  part(2.963, 3.103, 0.21, 0.046, metal);
  part(3.091, 3.188, 0.041, 0.012, metal);
  emitter(at(2.69), 5.6 * scale, 19, 0xffd698, 5);
}

export function address(x, y, z, num, name, paint = new M(0x1e345a, 0.226)) {
  for (const s of sides) B(x + s * 0.46 - 0.024, y, z, x + s * 0.46 + 0.024, y + 0.054, z + 1.4, iron);
  B(x - 0.508, y - 0.034, z + 0.287, x + 0.508, y + 0.037, z + 1.493, paint);
  inscription(String(num), x - 0.431, y - 0.046, z + 1.247, 0.232, 0.138, cream);
  inscription('TORONTO', x + 0.092, y - 0.047, z + 1.286, 0.329, 0.077, cream);
  panel(x - 0.465, x + 0.465, y - 0.048, z + 1.139, z + 1.149, pale);
  inscription(name, x - 0.446, y - 0.051, z + 0.934, 0.89, 0.118, cream);
  for (let i = 0; i < 3; i++)
    panel(x - 0.436, x + 0.212 - 0.057 * i, y - 0.047, z + 0.774 - i * 0.069, z + 0.798 - i * 0.069, pale);
  inscription('UNIVERSITY OF TORONTO', x - 0.437, y - 0.049, z + 0.411, 0.873, 0.061, pale);
}

// Uneven clipped hedges. Keep the woody centre and growth tips separate
// so the outward silhouette breaks the straight stone courses at eye level.
export function hedge(a, b, y, seed, high = 0.77, z = 0.12) {
  const d = new Dice(seed);
  const n = Math.ceil((b - a) / 0.354);
  for (let i = 0; i < n; i++) {
    const x = a + ((i + 0.5) * (b - a)) / n;
    const top = z + high * d.sample(0.87, 1.08);
    const m = new M(d.pick([0x334a25, 0x41502b, 0x3f502a, 0x354b30]), 0.0217);
    rod(new V(x, y, z), new V(x, y, top - 0.089), 0.337, m, 5, 0.31);
    for (let j = 0; j < 5; j++) {
      const p = new V(x + d.sample(-0.218, 0.218), y + d.sample(-0.26, 0.26), top - 0.186);
      rod(p, p.add(new V(0.052, -0.035, d.sample(0.105, 0.243))), 0.121, new M(d.tint(m.col, 0.106), 0.0217), 4, 0.025);
    }
  }
}
