// Millwork and furnishings. Outside is -Y, sidewalk datum .175 m.
// These pieces have no knowledge of the frontage layout or its tenants.
import {
  M,
  B,
  X,
  Y,
  Z,
  v,
  rod,
  quad,
  face,
  panel,
  glazing,
  door,
  emitter,
  lights,
  charcoal,
  oak,
  pale,
  cream,
  iron,
  ash,
  brass,
  zinc,
  lamp,
  lead,
  pair,
  inscription,
  place,
} from '../charles/parts.js';
export * from '../charles/parts.js';
export { masonry } from '../circle-north-stone.js';
export const white = new M(0xf0eadc, 0.184),
  lit = new M(0xfff7de, 1.49),
  red = new M(0xc22930, 0.32),
  navy = new M(0x153e68, 0.32),
  claret = new M(0x76292b, 0.23),
  green = new M(0x255646, 0.24),
  pewter = new M(0x998f84, 0.0214),
  black = new M(0x222328, 0.33),
  maple = new M(0xae7e59, 0.0218),
  lightGold = new M(0xecc178, 0.52),
  porcelain = new M(0xbec9c7, 0.27);
const products = [red, white, navy, green, lightGold, porcelain, claret, maple];
export function rail(a, b, y, z, h, m = iron) {
  for (const r of [z + 0.12, h]) B(a, y - 0.022, r, b, y + 0.022, r + 0.041, m);
  const n = Math.ceil((b - a) / 0.146);
  for (let i = 0; i <= n; i++) {
    const x = a + (i * (b - a)) / n,
      t = i % 10 === 0 || i === n;
    B(
      x - 0.011,
      y - 0.012,
      t ? z : z + 0.142,
      x + (t ? 0.038 : 0.011),
      y + (t ? 0.034 : 0.012),
      h,
      t ? charcoal : m,
    );
  }
}
export function canopy(a, b, z, d, m, trim = m) {
  const p = (x, k) => v(x, 0.035 - k * d, z + 0.59 - 0.61 * k);
  quad(p(a, 1), p(b, 1), p(b, 0), p(a, 0), m);
  B(a, -d, z - 0.25, b, 0.044 - d, z, trim);
  B(a, -d - 0.019, z - 0.244, b, 0.04 - d, z - 0.214, pale);
  for (const x of [a + 0.036, b - 0.036]) {
    rod(p(x, 1), p(x, 0), 0.021, iron, 5);
    rod(p(x, 1), v(x, 0.04, z - 0.39), 0.019, zinc, 5);
    quad(p(x, 0), p(x, 1), v(x, -d, z - 0.222), v(x, 0, z - 0.222), m);
  }
}
export function lightbox(name, c, y, z, w, h, bg, ink = lit, spacing = 0.84) {
  B(c - w / 2, y, z, c + w / 2, y + 0.13, z + h, bg);
  B(c - w / 2, y - 0.014, z - 0.016, c + w / 2, y + 0.08, z + 0.023, lead);
  for (const t of pair)
    B(c + t * w * 0.47 - 0.033, y + 0.103, z + 0.086, c + t * w * 0.47 + 0.033, y + 0.36, z + h - 0.081, iron);
  inscription(name, c - (w * spacing) / 2, y - 0.021, z + h * 0.24, w * spacing, h * 0.52, ink);
}
export function room(a, b, h, d, back = oak, floor = pewter) {
  B(a, 0.001, 0.089, b, d, 0.201, floor);
  B(a, d - 0.08, 0.178, b, d, h, back);
  for (const x of [a, b - 0.075]) B(x, 0.08, 0.174, x + 0.075, d, h, back);
  B(a, 0.089, h - 0.081, b, d, h, white);
  for (let i = 0; i < 2; i++) {
    const y = (i ? 0.71 : 0.27) * d;
    B(a + 0.17, y, h - 0.133, b - 0.17, y + 0.082, h - 0.078, lamp);
  }
  for (let x = a + 0.7; x < b - 0.5; x += 1.65) B(x, 0.27, h - 0.089, x + 0.022, d, h - 0.079, ash);
  if (b - a > 3.2) emitter(v(0.5 * (a + b), 1.76, h - 0.45), Math.min(6.1, d + 1.21), 28, 0xffdfb1, 2);
}
// Divisions and the position of the entry are specified by the site, not inferred
// from its width. Recessed jambs go all the way back to the door plane.
export function screen(a, b, h, bays, entry = -1, m = charcoal, y = 0.17, recess = 0.41, sill = 0.208) {
  const step = (b - a) / bays;
  for (let i = 0; i < bays; i++) {
    const l = a + i * step,
      r = l + step;
    if (i === entry) {
      door((l + r) / 2, y + recess, 0.204, step - 0.087, 2.397, m);
      panel(l, r, y + recess, 2.6, h, glazing());
      for (const x of [l, r]) {
        face(v(x, y, 0.2), Y.scale(recess), Z.scale(h - 0.2), glazing());
        B(x - 0.036, y - 0.084, 2.54, x + 0.034, y + recess, 2.61, m);
      }
      B(l + 0.093, y + recess - 0.029, 1.46, l + 0.323, y + recess, 1.796, white);
      for (let j = 0; j < 5; j++)
        panel(l + 0.114, l + 0.288, y + recess - 0.038, 1.51 + 0.044 * j, 1.52 + 0.044 * j, lead);
      B(l + 0.06, y - 0.115, 0.192, r - 0.06, y + recess + 0.022, 0.218, zinc);
    } else {
      panel(l, r, y, sill, h, glazing());
      B(l, y - 0.018, 0.147, r, y + 0.1, sill + 0.081, m);
      B(l, y - 0.063, 2.53, r, y + 0.044, 2.606, m);
    }
  }
  B(a, y - 0.089, h - 0.097, b, y + 0.065, h, m);
  for (let j = 0; j <= bays; j++) B(a + j * step - 0.036, y - 0.071, 0.18, a + j * step + 0.036, y + 0.082, h, m);
}
export function shelf(a, b, y, rows = 4, seed = 0) {
  for (const x of [a, b - 0.056]) B(x, y, 0.198, x + 0.056, y + 0.37, 0.49 + rows * 0.389, iron);
  for (let i = 0; i < rows; i++) {
    const z = 0.422 + 0.389 * i;
    B(a, y, z, b, y + 0.359, z + 0.042, white);
    for (let j = 0, x = a + 0.086; x < b - 0.187; x += 0.196, j++) {
      const k = i * 19 + Math.floor(j / 2) + seed;
      B(x, y + 0.031, z + 0.041, x + 0.17, y + 0.236, z + 0.197 + 0.037 * (k % 4), products[k % 8]);
      panel(x + 0.012, x + 0.148, y + 0.02, z + 0.103, z + 0.146, k % 3 ? white : red);
    }
  }
}
export function table(x, y, z = 0.21, wood = oak) {
  rod(v(x, y, z), v(x, y, z + 0.74), 0.047, iron, 6);
  rod(v(x, y, z), v(x, y, z + 0.042), 0.23, iron, 9);
  rod(v(x, y, z + 0.715), v(x, y, z + 0.765), 0.371, wood, 12);
  for (const t of pair) {
    const u = x + t * 0.62;
    B(u - 0.183, y - 0.202, z + 0.396, u + 0.185, y + 0.2, z + 0.453, wood);
    for (const side of pair) {
      const d = y + side * 0.17;
      B(u - 0.148 * t, d, z, u - 0.109 * t, d + 0.028, z + 0.42, iron);
      B(u + 0.176 * t, d, z, u + 0.148 * t, d + 0.028, z + 0.81, iron);
    }
    for (let k = 0; k < 2; k++)
      B(u + 0.161 * t, y - 0.177, z + 0.637 + k * 0.1, u + 0.193 * t, y + 0.197, z + 0.714 + k * 0.1, wood);
  }
  rod(v(x, y, z + 0.767), v(x, y, z + 0.888), 0.043, white, 8, 0.055);
}
export function pendant(x, y, h) {
  rod(v(x, y, h - 0.74), v(x, y, h - 0.08), 0.015, black, 5);
  rod(v(x, y, h - 0.77), v(x, y, h - 0.61), 0.177, brass, 9, 0.048);
  rod(v(x, y, h - 0.819), v(x, y, h - 0.763), 0.141, lamp, 9);
}
export function till(a, b, y, c = maple) {
  B(a, y, 0.19, b, y + 0.716, 1.116, c);
  B(a - 0.054, y - 0.069, 1.113, b + 0.054, y + 0.78, 1.176, cream);
  B(b - 0.64, y + 0.07, 1.174, b - 0.55, y + 0.145, 1.373, iron);
  B(b - 0.836, y + 0.032, 1.337, b - 0.365, y + 0.097, 1.61, black);
  panel(b - 0.794, b - 0.403, y + 0.017, 1.361, 1.578, porcelain);
}
export function menu(x, y, z, w = 1.2, h = 0.77) {
  B(x, y, z, x + w, y + 0.065, z + h, black);
  for (let k = 0; k < 2; k++) {
    const a = x + w * (0.054 + 0.47 * k);
    panel(a, a + w * 0.364, y - 0.014, z + h * 0.803, z + h * 0.883, lightGold);
    for (let i = 0; i < 6; i++) {
      const t = z + h * (0.11 + 0.098 * i);
      panel(a, a + w * (0.19 + 0.027 * (i % 4)), y - 0.012, t, t + 0.024, white);
      panel(a + 0.316 * w, a + 0.368 * w, y - 0.012, t, t + 0.024, white);
    }
  }
}
export function boxGarden(a, b, y, m = iron) {
  B(a, y, 0.172, b, y + 0.422, 0.726, m);
  B(a + 0.051, y + 0.048, 0.72, b - 0.048, y + 0.39, 0.744, lead);
  for (let i = 0, x = a + 0.118; x < b - 0.071; x += 0.119, i++) {
    const t = y + 0.22 + 0.083 * Math.sin(i * 4);
    for (let j = 0; j < 4; j++) {
      const q = v(x, t, 0.731),
        r = v(x + 0.135 * Math.cos(j * 1.8), t + 0.112 * Math.sin(j * 1.8), 0.874 + 0.117 * Math.sin(j * 2 + i));
      const u = v(0.058 * Math.sin(j * 1.8), -0.058 * Math.cos(j * 1.8));
      quad(q, r.sub(u), r.add(Z.scale(0.101)), r.add(u), new M([0x627639, 0x384f32, 0x859654, 0x577341][j], 0.31));
    }
  }
}
export function roofUnit(x, y, z, w, d, h) {
  B(x, y, z, x + w, y + d, z + h, zinc);
  for (let j = 0.1; j < h - 0.062; j += 0.132)
    B(x + 0.12, y - 0.05, z + j, x + w - 0.12, y + 0.036, z + j + 0.047, lead);
  for (let u = x + 0.62; u < x + w - 0.42; u += 1.31) {
    rod(v(u, y + d * 0.53, z + h), v(u, y + d * 0.53, z + h + 0.09), 0.436, lead, 12);
    for (let k = 0; k < 8; k++) {
      const a = k * 0.7854;
      rod(
        v(u, y + d * 0.53, z + h + 0.106),
        v(u + 0.421 * Math.cos(a), y + d * 0.53 + 0.421 * Math.sin(a), z + h + 0.106),
        0.013,
        ash,
        4,
      );
    }
  }
}
export function ribbon(w, z, h, n, m) {
  for (let i = 0; i < n; i++) {
    const lo = z + ((h - z) * i) / n,
      hi = z + ((h - z) * (i + 1)) / n;
    B(0, -0.029, lo, w, 0.26, lo + (hi - lo) * 0.51, m);
    lights(0, w, lo + (hi - lo) * 0.51, hi, Math.max(2, Math.round(w / 1.47)), bronze, 0.037);
  }
}
import { bronze } from '../charles/parts.js';

// Aim the individual fittings at the shelves. Lamp and aluminium rim are
// separate, so only the reflector illuminates after sunset.
export function track(a, b, y, h, n, depth = 0.19) {
  B(a, y - 0.033, h - 0.082, b, y + 0.039, h, black);
  for (let j = 0; j < n; j++) {
    const x = a + ((b - a) * (j + 0.5)) / n,
      p = v(x, y, h - 0.118);
    const dir = v(0.05 * Math.sin(j * 3), depth * 0.55, -0.173);
    rod(v(x, y, h - 0.049), p, 0.024, iron, 5);
    rod(p, p.add(dir), 0.073, black, 7, 0.082);
    rod(p.add(dir), p.add(dir.scale(1.064)), 0.066, lamp, 7);
  }
}
export function casework(a, b, y, n, z = 0.204, shell = iron) {
  // Chilled case with two trays of cakes, folded paper liners and price rails.
  B(a, y, z, b, y + 0.762, z + 0.482, shell);
  B(a + 0.041, y - 0.006, z + 0.487, b - 0.041, y + 0.735, z + 0.529, cream);
  for (const x of [a, b - 0.058]) {
    B(x, y, z + 0.481, x + 0.058, y + 0.073, z + 1.186, shell);
    B(x, y + 0.672, z + 0.481, x + 0.058, y + 0.762, z + 1.186, shell);
    face(v(x + 0.014, y, z + 0.518), Y.scale(0.744), Z.scale(0.673), glazing(-7));
  }
  panel(a, b, y + 0.013, z + 0.491, z + 1.184, glazing(-7));
  B(a, y - 0.041, z + 1.17, b, y + 0.772, z + 1.222, shell);
  B(a + 0.063, y + 0.044, z + 1.144, b - 0.057, y + 0.084, z + 1.17, lamp);
  for (let i = 0; i < 3; i++) {
    const t = z + 0.528 + 0.212 * i;
    B(a + 0.047, y + 0.03, t, b - 0.047, y + 0.689, t + 0.026, porcelain);
    for (let j = 0; j < n; j++) {
      const u = a + ((b - a) * (j + 0.5)) / n;
      B(u - 0.047, y + 0.017, t - 0.013, u + 0.048, y + 0.037, t + 0.041, white);
      rod(v(u, y + 0.207, t + 0.026), v(u, y + 0.207, t + 0.064), 0.074, white, 7, 0.096);
      rod(
        v(u, y + 0.207, t + 0.064),
        v(u, y + 0.207, t + 0.127),
        0.083,
        [maple, oak, cream, lightGold][(i * 7 + j) % 4],
        7,
        0.055,
      );
    }
  }
}
export function notice(x, y, z, w, h, m = porcelain) {
  panel(x, x + w, y, z, z + h, m);
  panel(x + 0.084 * w, x + 0.914 * w, y - 0.007, z + h * 0.746, z + h * 0.904, navy);
  for (let j = 0; j < 5; j++)
    panel(
      x + 0.106 * w,
      x + w * (0.86 - 0.036 * (j % 3)),
      y - 0.008,
      z + h * (0.123 + 0.114 * j),
      z + h * (0.161 + 0.114 * j),
      lead,
    );
}
