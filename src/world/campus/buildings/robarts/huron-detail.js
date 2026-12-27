// Local x runs towards the viewer's right. The interior starts at +y.
// Only the joinery is shared. Each address sets its own walls, section,
// roof pitches, masonry openings, materials and clearances.
import { flue as firedFlue, brickwork, headers } from '../flues.js';
import { M } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { B, face, rod } from '../../core/geometry.js';
import { folded } from '../../landscape/house-flora.js';
import { skin, panel, pane, room, arch, light } from '../circle-west-masonry.js';
import { place, Dice, emitter } from '../design.js';
import { inscription } from '../../../chinatown/buildings/dundas-inscriptions.js';

export const iron = new M(0x272828, 0.36),
  zinc = new M(0x626665, 0.38);
export const ivory = new M(0xe0ddcc, 0.175),
  sill = new M(0xb5ada0, 0.0212);
export const stone = new M(0xb8afa1, 0.0214),
  concrete = new M(0xb5ada5, 0.0214);
export const claret = new M(0x844636, 0.0215),
  soot = new M(0x453a35, 0.14);
export const slate = new M(0x494a4e, 0.0218),
  teak = new M(0x674331, 0.0218);
export const warm = new M(0xffde9c, 1.55),
  brass = new M(0xb7995e, 0.43);
export const soil = new M(0x58483a, 0.0217);
export const east = (x, draw) => place(new V(x, 0), new V(0, 1), draw);
export const west = (x, draw) => place(new V(x, 0), new V(0, -1), draw);
export const south = (y, draw) => place(new V(0, y), new V(1, 0), draw);
export const north = (y, draw) => place(new V(0, y), new V(-1, 0), draw);
export const sign = (name, mid, d, z, w, h, mat) => inscription(name, mid - w / 2, d, z, w, h, mat);
export const cut = (x, w, l, h, opt) => ({ ...light(x, w, l, h, opt?.rise), ...opt });
export const entry = (x, w, l, h, opt) => cut(x, w, l, h, { door: true, trim: iron, ...opt });

export function edge(x, y, z, u, v, h, r, mat, n = 6, end) {
  rod(new V(x, y, z), new V(u, v, h), r, mat, n, end);
}
export function downlight(x, y, z, radius = 3.6, intensity = 5) {
  edge(x, y, z, x, y, z - 0.036, 0.111, zinc, 10);
  edge(x, y, z - 0.034, x, y, z - 0.049, 0.078, warm, 10);
  if (intensity > 0) emitter(new V(x, y, z - 0.124), radius, intensity, 0xffd599);
}

// Leave the centre open for a recessed, furnished bay or corner shop.
export function wall(l, r, low, high, mat, openings = [], seed = 7, y = 0) {
  skin(l, r, low, high, mat, openings, y);
  for (const [i, f] of openings.entries()) {
    if (f.empty) continue;
    const { x, r: rad, z, rise, low: base, door, count = 1, trim = ivory, depth = 0.159 } = f;
    const left = x - rad,
      right = x + rad,
      d = y + depth;
    const fine = f.fine ?? z < 8;
    const key = seed * 97 + i * 37 + Math.round(x * 100 + z * 100);
    // Returns, sill and lintel around a real void. The room has its own
    // rear wall, floor, ceiling and reveals beyond the transparent pane.
    const reveal = new V(0, depth + 0.03, 0),
      jamb = new V(0, 0, z - base);
    face(new V(left, y, base), reveal, jamb, mat);
    face(new V(right, y, base), jamb, reveal, mat);
    if (rise) arch(x, y - 0.013, z, rad, rise, 0.107, depth + 0.037, f.arch || mat, false, 16, mat);
    else {
      face(new V(left, y, z), new V(0, depth + 0.03, 0), new V(rad * 2, 0, 0), mat);
      if (f.head) B(left - 0.071, y - 0.064, z, right + 0.071, y + 0.045, z + 0.153, f.head);
    }
    if (f.sill === false) face(new V(left, y, base), new V(rad * 2, 0, 0), new V(0, depth + 0.03, 0), trim);
    else B(left - 0.069, y - (door ? 0.134 : 0.092), base - 0.091, right + 0.069, d + 0.073, base, f.sill || sill);
    pane(f, d + 0.017, f.tint || new M(key % 3 ? 0x94a5ae : 0xa5b4b8, base > 4 ? -7 : -6));
    if (f.backed !== false)
      room(f, key, d + 0.021, f.room ?? 1.31, door ? 'vestibule' : (f.use ?? (fine ? 'study' : 'office')));
    const bar = f.bar ?? (door ? 0.089 : 0.06);
    for (let j = 0; j <= count; j++) {
      const u = left + (rad * 2 * j) / count;
      const a = Math.max(left, u - (j === count ? bar : bar / 2));
      const b = Math.min(right, u + (!j ? bar : bar / 2));
      if (fine || door) B(a, d - 0.041, base, b, d + 0.031, z, trim);
      else panel(a, b, d, base, z, trim);
    }
    if (rise) arch(x, d - 0.024, z, rad - bar, Math.max(0.014, rise - bar), bar, 0.05, trim, false, 16, trim);
    panel(left, right, d - 0.01, z - bar, z, trim);
    panel(left, right, d - 0.012, base, base + bar, trim);
    const t = f.split ?? (door ? base + 2.14 : base + (z - base) * 0.52);
    if (t > base && t < z - bar) {
      if (fine || door) B(left, d - 0.046, t - 0.034, right, d + 0.029, t + 0.034, trim);
      else panel(left, right, d - 0.021, t - 0.031, t + 0.03, trim);
    }
    if (f.grid) {
      for (let j = 1; j < f.grid; j++)
        panel(
          left,
          right,
          d - 0.005,
          base + ((z - base) * j) / f.grid - 0.01,
          base + ((z - base) * j) / f.grid + 0.01,
          trim,
        );
      for (let j = 0; j < count; ++j) {
        const u = left + ((j + 0.5) * rad * 2) / count;
        panel(u - 0.011, u + 0.011, d - 0.007, base, z, trim);
      }
    }
    if (door) {
      for (let j = 0; j < count; j++) {
        const a = left + (j * rad * 2) / count,
          b = a + (rad * 2) / count;
        const h = base + (f.wood ? 0.87 : 0.188);
        B(a + 0.032, d - 0.052, base, b - 0.032, d + 0.025, h, trim);
        if (f.wood) {
          for (const m of [a + (b - a) * 0.295, a + (b - a) * 0.705]) {
            const span = (b - a) * 0.151;
            B(m - span, d - 0.079, base + 0.13, m + span, d - 0.051, h - 0.11, trim);
            B(m - span + 0.048, d - 0.089, base + 0.18, m + span - 0.048, d - 0.077, h - 0.16, soot);
          }
        }
        const u = j ? a + 0.109 : b - 0.109;
        for (const v of [base + 0.948, base + 1.36]) B(u - 0.019, d - 0.137, v, u + 0.019, d, v + 0.031, brass);
        edge(u, d - 0.13, base + 0.898, u, d - 0.13, base + 1.438, 0.021, f.wood ? brass : zinc);
      }
    }
  }
}

export function coping(x0, y0, x1, y1, z, paint, lip = 0.21) {
  B(x0, y0, z - 0.135, x1, y1, z, slate);
  for (const y of [y0, y1]) B(x0 - 0.075, y - 0.091, z - 0.175, x1 + 0.075, y + 0.091, z + lip, paint);
  for (const x of [x0, x1]) B(x - 0.091, y0 + 0.09, z - 0.175, x + 0.091, y1 - 0.09, z + lip, paint);
  for (const y of [y0, y1]) B(x0 - 0.137, y - 0.127, z + lip, x1 + 0.137, y + 0.127, z + lip + 0.055, zinc);
  for (const x of [x0, x1]) B(x - 0.126, y0 + 0.118, z + lip, x + 0.126, y1 - 0.118, z + lip + 0.053, zinc);
}

// Recessed mechanical cabinet with weather louvres. Use on the service
// elevations, away from the public doors.
export function intake(x, y, z, w, h, frame = zinc) {
  B(x - w / 2, y - 0.046, z, x + w / 2, y, z + h, iron);
  for (const a of [x - w / 2, x + w / 2]) B(a - 0.035, y - 0.115, z, a + 0.035, y, z + h, frame);
  for (let i = 0; i < h - 0.04; i += 0.102)
    face(new V(x - w / 2, y - 0.102, z + i), new V(w, 0, 0), new V(0, 0.056, 0.084), frame);
}

export function guard(a, b, d, z, h = 0.98, paint = iron, span = 0.151) {
  if (b - a < 0.05) return;
  for (const q of [z + 0.105, z + h]) B(a, d - 0.035, q - 0.023, b, d + 0.035, q + 0.031, paint);
  const n = Math.ceil((b - a) / span);
  for (let j = 0; j <= n; ++j) {
    const x = a + (j * (b - a)) / n;
    const post = !j || j === n || j % 10 === 0;
    const r = post ? 0.029 : 0.012;
    if (post) B(x - r, d - r, z, x + r, d + r, z + h, paint);
    else {
      panel(x - r, x + r, d - r, z + 0.103, z + h, paint);
      face(new V(x + r, d + r, z + 0.103), new V(-r * 2, 0), new V(0, 0, h - 0.103), paint);
      face(new V(x, d - r, z + 0.103), new V(0, r * 2, 0), new V(0, 0, h - 0.103), paint);
    }
  }
}

export function flue(x, y, z, h, brick = claret) {
  B(x - 0.42, y - 0.344, z, x + 0.42, y + 0.344, h, brickwork(brick));
  headers(x, y, h - 0.441, 0.42, 0.344, brick, 0.041);
  for (const q of [h - 0.29, h - 0.14]) B(x - 0.468, y - 0.39, q, x + 0.468, y + 0.39, q + 0.077, brick);
  B(x - 0.49, y - 0.41, h - 0.037, x + 0.49, y + 0.41, h + 0.059, sill);
  for (const a of [x - 0.192, x + 0.192]) {
    firedFlue(a, y, h + 0.055, 0.309, 0.142, { material: claret, rim: brick });
  }
}

// Broadleaf tufts remain below eye level. The larger trees already
// belong to the street planting layer.
export function bed(x, y, a, b, z, height, seed) {
  const d = new Dice(seed * 23671 + 13);
  const vegetables = seed > 0 && seed < 11;
  const count = Math.ceil((a - x) * (b - y) * (vegetables ? 4.8 : 6.9));
  B(x, y, 0.097, a, b, z, soil);
  for (let i = 0; i < count; i++) {
    const p = new V(d.sample(x, a), d.sample(y, b), z - 0.017);
    const colour = d.pick(
      vegetables ? [0x60743d, 0x57843f, 0x6e873a, 0x879945] : [0x506433, 0x49682d, 0x70843e, 0x578531, 0x375a2a],
    );
    const reach = d.sample(0.236, 0.418),
      crown = height * d.sample(0.643, 1.176);
    const leaves = vegetables ? 9 : 14;
    for (let k = 0; k < leaves; k++) {
      const t = k * 2.3996 + i;
      const axis = new V(Math.cos(t), Math.sin(t));
      const v = (k + 0.5) / leaves;
      const h = crown * (1 - 0.715 * v);
      const f = p.add(axis.scale(reach * (0.317 + 0.783 * Math.sqrt(v)))).add(new V(0, 0, h));
      const wing = new V(-axis.y, axis.x).scale(d.sample(0.054, 0.114));
      const fold = new V(0, 0, d.sample(0.101, 0.211) * Math.sqrt(v));
      folded(p, f, wing, fold, d.tint(colour, 0.082), !vegetables && k % 4 === 0);
    }
  }
}
