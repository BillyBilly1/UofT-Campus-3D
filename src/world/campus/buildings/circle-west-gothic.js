// Credit Valley fieldstone and pale cut-stone trim. The nave arches are
// taller than the four-centred cloister ones, and the library's square
// heads have a second row of individual cusped lights below the transom.
import { V } from '../../../engine/geometry/math.js';
import { M } from '../../../engine/geometry/context.js';
import { X, Y, Z } from '../../../simulation/campus/coordinates.js';
import { B, face, quad, rod } from '../core/geometry.js';
import { Dice } from './design.js';
import {
  along,
  arch,
  ash,
  buff,
  copper,
  flint,
  iron,
  lead,
  light,
  pale,
  panel,
  pane,
  room,
  sides,
  skin,
  stroke,
  surround,
} from './circle-west-masonry.js';

export const gray = new M(0x7c7a72, 0.0216);
export const cap = new M(0x535457, 0.226);
const verdigris = new M(0x658476, 0.243);
const mortar = new M(0x999589, 0.0216);
const glazing = [0x859597, 0x889798, 0xa1aeb1, 0x9ca7a9];
const tones = [0x646664, 0x696961, 0x777571, 0x787871, 0x817e73, 0x605f59, 0x89867e, 0x555852];

// The courses only occupy the field between reveals. A blind wall behind
// a leaded light would also mask its neighbouring room under oblique views.
export function dressed(l, r, low, h, holes, seed, detail = 1) {
  skin(l, r, low, h, detail > 0.78 ? mortar : flint, holes);
  const dice = new Dice(seed * 107 + 6711);
  let z = low;
  while (z < h - 0.011) {
    const next = Math.min(h, z + dice.sample(0.201, 0.356));
    const rows = holes.filter((a) => z < a.z + a.rise + 0.128 && next > a.low - 0.092).sort((a, b) => a.x - b.x);
    let left = l;
    const lay = (a, b) => {
      for (let x = a; x < b - 0.073; ) {
        let u = Math.min(b, x + dice.sample(0.331, 1.115));
        if (u + 0.163 > b) u = b;
        u = Math.min(b, u);
        const m = new M(dice.tint(dice.pick(tones), 0.094), 0.0212);
        const y = -dice.sample(0.009, 0.041);
        if (dice.sample() <= detail) {
          // Split the larger blocks where the dressed surface changes plane.
          if (detail > 0.78 && u - x > 0.513) {
            const k = x + (u - x) * 0.536;
            const a = new V(x + 0.009, y, z + 0.009),
              b = new V(u - 0.007, y, z + 0.009);
            const c = new V(u - 0.007, y, next - 0.005),
              e = new V(x + 0.009, y, next - 0.005);
            const f = new V(k + 0.065, y - 0.008, z + 0.017),
              g = new V(k - 0.076, y - 0.018, next - 0.009);
            quad(a, f, g, e, m);
            quad(f, b, c, g, m);
          } else panel(x + 0.009, u - 0.007, y, z + 0.009, next - 0.005, m);
          if (detail > 0.7 || z < 3.5)
            face(new V(x + 0.009, y, next - 0.006), X.scale(u - x - 0.016), Y.scale(0.002 - y), m);
          if (detail > 0.95 && z < 8)
            face(new V(u - 0.007, y, z + 0.009), Y.scale(0.001 - y), Z.scale(next - z - 0.014), m);
        }
        x = u;
      }
    };
    for (const a of rows) {
      lay(left, a.x - a.r - 0.105);
      left = Math.max(left, a.x + a.r + 0.105);
    }
    lay(left, r);
    z = next;
  }
}

export function string(l, r, z, y = -0.155) {
  B(l, y + 0.042, z - 0.061, r, 0.109, z + 0.14, buff);
  B(l, y, z + 0.123, r, 0.101, z + 0.201, pale);
  B(l, y + 0.009, z - 0.118, r, 0.091, z - 0.046, ash);
}
export function base(l, r, top = 0.912) {
  B(l, -0.091, -0.116, r, 0.151, top, gray);
  string(l, r, top);
}
export function merlons(w, z, n, high = 0.595) {
  const pitch = w / n;
  for (let i = 0; i <= n; i++) {
    const x = -w * 0.5 + pitch * i;
    const l = Math.max(-w * 0.5, x - 0.296 * pitch),
      r = Math.min(w * 0.5, x + 0.296 * pitch);
    B(l, -0.08, z - 0.092, r, 0.388, z + high, flint);
    B(l - 0.017, -0.113, z + high - 0.034, r + 0.017, 0.417, z + high + 0.047, ash);
  }
}
export function buttress(x, z, h, width = 0.74, out = 0.499, terminal = false) {
  const w = width / 2;
  const d = new Dice((Math.round(x * 871 + h * 37) + 9124) >>> 0);
  B(x - w, -out, z, x + w, 0.244, h, flint);
  for (let k = z; k < h - 0.153; ) {
    const end = Math.min(h, k + d.sample(0.213, 0.354));
    const y = -out - d.sample(0.013, 0.043);
    panel(x - w, x + w, y, k + 0.01, end - 0.006, new M(d.tint(d.pick(tones), 0.071), 0.0212));
    face(new V(x - w, y, end - 0.006), X.scale(width), Y.scale(0.013 - y - out), ash);
    k = end;
  }
  const shelf = (q, ex) => {
    const front = -out - ex;
    B(x - w - 0.053, front, q, x + w + 0.053, 0.161, q + 0.124, buff);
    quad(
      new V(x - w - 0.053, front, q + 0.123),
      new V(x + w + 0.053, front, q + 0.123),
      new V(x + w + 0.053, -out + 0.024, q + 0.328),
      new V(x - w - 0.053, -out + 0.024, q + 0.328),
      pale,
    );
    for (const s of sides) {
      const p = new V(x + (w + 0.053) * s, front, q + 0.122);
      quad(p, p.add(Y.scale(ex + 0.026)), p.add(new V(0, ex + 0.026, 0.21)), p, buff);
    }
  };
  if (h - z > 1.64) shelf(z + 0.737, 0.124);
  if (h - z > 5.4) shelf(z + (h - z) * 0.492, 0.089);
  if (h - z > 8.46) shelf(h - 2.617, 0.085);
  if (terminal) {
    const a = new V(x - w - 0.044, -out - 0.058, h),
      b = new V(x + w + 0.044, -out - 0.058, h);
    const c = new V(x, -out - 0.058, h + 0.344),
      v = Y.scale(out + 0.231);
    quad(a, b, c, c, buff);
    quad(a, c, c.add(v), a.add(v), pale);
    quad(c, b, b.add(v), c.add(v), pale);
    quad(a.add(v), c.add(v), b.add(v), b.add(v), buff);
  } else shelf(h - 0.263, 0.073);
}

function cusp(x, y, z, w, rise, paint) {
  const h = rise * 0.847;
  arch(x, y, z, w, h, 0.041, 0.048, paint, true, 8);
  for (const s of sides) {
    const a = x + s * w;
    stroke(a, y - 0.018, z + 0.029, a - 0.251 * s * w, z + 0.261 * h, 0.038, paint, 0.049);
    stroke(a - 0.251 * s * w, y - 0.017, z + 0.261 * h, a - 0.407 * s * w, z + 0.219 * h, 0.037, paint, 0.048);
  }
}

export function lights(
  f,
  n,
  seed,
  { y = 0, type = 'study', upper = false, cusps = false, transom = 0, roomDepth = 1.932, grille = true } = {},
) {
  const { x, r, low, z, rise } = f;
  const amber = type === 'chapel';
  const m = new M(amber ? 0xba9162 : glazing[Math.abs(seed) % 4], upper ? -7 : -6);
  surround(f, upper ? 0.166 : 0.138, buff, y, 0.318);
  pane(f, y + 0.253, m);
  if (roomDepth > 0) room(f, seed, y + 0.256, roomDepth, type);
  const pitch = (2 * r) / n;
  const top = z + rise;
  for (let i = 0; i <= n; i++) {
    const p = x - r + i * pitch;
    const v = Math.abs((2 * i) / n - 1);
    const arc = rise * Math.sqrt(((1 - v) * (3 + v)) / 3);
    if (i > 0 && i < n) {
      B(p - 0.054, y - 0.021, low, p + 0.054, y + 0.268, z + arc, upper ? pale : buff);
      B(p - 0.026, y - 0.071, low, p + 0.026, y - 0.012, z + arc, buff);
    } else B(p - 0.032, y + 0.163, low, p + 0.032, y + 0.259, z, lead);
    if (i === n) continue;
    if (grille) {
      const count = Math.max(2, Math.round(pitch / 0.235));
      for (let j = 1; j < count; j++) {
        const a = p + (pitch * j) / count,
          q = Math.abs((a - x) / r);
        panel(a - 0.008, a + 0.008, y + 0.227, low, z + rise * Math.sqrt(((1 - q) * (3 + q)) / 3), lead);
      }
    }
    const centre = p + pitch * 0.5;
    const fraction = Math.max(Math.abs((centre - x) / r) - 0.11, 0);
    const h = z + rise * Math.sqrt(((1 - fraction) * (3 + fraction)) / 3);
    if (cusps) {
      const q = Math.min(0.433, pitch * 0.493);
      const spring = h - q - 0.134;
      cusp(centre, y + 0.027, spring, pitch * 0.433, q, buff);
      if (upper && rise > 0.567 && pitch > 0.56) {
        const v = Math.min(spring - 0.106, z - 0.184);
        for (const s of sides) {
          const a = centre + s * pitch * 0.429;
          if (v < spring) B(a - 0.029, y + 0.043, v, a + 0.029, y + 0.127, spring + 0.08, pale);
          stroke(a, y - 0.009, spring + 0.082, a - s * 0.169, spring + 0.201, 0.041, pale, 0.079);
        }
        if (spring > z + 0.163) arch(centre, y - 0.036, z - 0.237, pitch * 0.421, 0.307, 0.042, 0.105, buff, true, 8);
      }
      if (rise && i > 0 && i < n - 1 && spring - z > 0.631)
        cusp(centre, y + 0.046, z - 0.043, pitch * 0.439, 0.425, pale);
      if (transom) cusp(centre, y + 0.054, transom - 0.438, pitch * 0.429, 0.426, pale);
    }
    if (amber) {
      const d = new Dice(9817 + seed * 31 + i);
      for (let j = 0; j < 18; j++) {
        const a = low + ((z - low - 0.244) * j) / 18;
        const b = centre + d.sample(-0.167, 0.167);
        panel(
          b - 0.113,
          b + 0.113,
          y + 0.324,
          a,
          a + 0.203,
          new M(d.pick([0x926641, 0xad7943, 0x715344, 0x96765d, 0xb9a171]), 0.401),
        );
      }
    }
  }
  if (grille) {
    for (let a = low + 0.276; a < top - 0.114; a += 0.271) {
      const q = a > z ? Math.sqrt(Math.max(1, 4 - 3 * ((a - z) / rise) ** 2)) - 1 : 1;
      panel(x - r * q, x + r * q, y + 0.223, a, a + 0.018, iron);
    }
  }
  if (transom) B(x - r, y - 0.035, transom - 0.041, x + r, y + 0.274, transom + 0.062, buff);
  if (rise > 0) arch(x, y - 0.121, z, r + 0.098, rise + 0.104, 0.104, 0.208, pale, true, 16);
  else B(x - r - 0.194, y - 0.102, z + 0.085, x + r + 0.194, y + 0.103, z + 0.193, ash);
}

// Three-sided projecting windows have real chamfer returns, projecting
// sloped shoulders underneath, and separate side lights.
export function oriel(f, n, seed, level = 'library') {
  const { x, r, low, z } = f;
  const broad = level !== 'residence';
  const d = broad ? 1.041 : 0.752,
    bevel = r * 0.234;
  const T = [x - r, 0],
    U = [x - r + bevel, -d],
    W = [x + r - bevel, -d],
    Q = [x + r, 0];
  for (const [i, [a, b]] of [
    [T, U],
    [U, W],
    [W, Q],
  ].entries()) {
    along(a, b, (w) => {
      const hole = light(0, w - 0.233, low + 0.333, z - 0.254);
      skin(-w / 2, w / 2, low - 0.394, z + 0.211, buff, [hole]);
      lights(hole, i === 1 ? n : 1, seed + i, {
        upper: true,
        cusps: broad,
        transom: level === 'library' ? low + 0.538 * (z - low) : 0,
        roomDepth: 0,
      });
      B(-w / 2, -0.093, z + 0.128, w / 2, 0.204, z + 0.224, pale);
      B(-w / 2, -0.083, low - 0.416, w / 2, 0.206, low - 0.289, ash);
      if (level === 'library') {
        B(-w / 2, -0.069, z + 0.189, w / 2, 0.164, z + 0.583, buff);
        merlons(w, z + 0.571, i === 1 ? 3 : 1, 0.204);
      }
    });
  }
  room(f, seed, -0.217, 2.186, level === 'library' ? 'library' : 'study');
  B(x - r + 0.071, -0.17, low - 0.299, x + r - 0.071, 0.194, low + 0.331, buff);
  const arr = [T, U, W, Q].map(([x, y]) => new V(x, y, low - 0.386));
  quad(...arr, ash);
  const top = arr.map((p) => new V(p.x, p.y, z + 0.204));
  quad(...top, cap);
  const base = arr.map((p) => new V(x + (p.x - x) * 0.812, p.y * 0.41, low - 0.731));
  for (let i = 0; i < 3; i++) quad(base[i], base[i + 1], arr[i + 1], arr[i], buff);
  for (let i = 0; i < n; i++) {
    const a = x + r * ((2 * i + 1) / n - 1);
    B(a - 0.111, -0.696, low - 0.814, a + 0.111, 0.061, low - 0.317, ash);
  }
}

export function gable(w, z, rise) {
  const tip = new V(0, 0, z + rise);
  const a = new V(-w / 2, 0, z),
    b = new V(w / 2, 0, z);
  quad(a, b, tip, tip, gray);
  for (const s of sides) {
    stroke(s * w * 0.5, -0.081, z + 0.061, 0, z + rise + 0.063, 0.179, buff, 0.249);
    stroke(s * w * 0.5, -0.107, z + 0.166, 0, z + rise + 0.165, 0.069, pale, 0.264);
  }
}
export function pitched(a, b, w, z, rise, verdant = false) {
  // a and b are the ridge endpoints. The positive local y direction
  // faces up the pitch at the front eave.
  along(a, b, (len) => {
    const m = verdant ? verdigris : new M(0x636d6c, 0.234);
    for (const s of sides) {
      const L = -len * 0.5 * s,
        R = len * 0.5 * s;
      const edge = w * 0.5 * s;
      const point = (x, t) => new V(x, edge * (t - 1), z + rise * t);
      for (let i = 0; i < 23; i++) {
        const t = i / 23,
          u = (i + 1) / 23;
        quad(
          point(L, t),
          point(R, t),
          point(R, u),
          point(L, u),
          i % 4 === 1 ? new M(verdant ? 0x6a8878 : 0x606966, 0.238) : m,
        );
      }
      B(-len * 0.5, -edge - 0.072, z - 0.148, len * 0.5, -edge + 0.082, z + 0.082, copper);
      const count = Math.max(1, Math.round(len / 0.561));
      for (let i = 1; i < count; i++) {
        const x = L + ((R - L) * i) / count;
        const p = point(x, 0),
          q = point(x, 1);
        face(p, q.sub(p), Z.scale(0.033), cap);
      }
    }
    B(-len * 0.5, -0.102, z + rise - 0.072, len * 0.5, 0.106, z + rise + 0.103, copper);
  });
}

export function dormer(x, z) {
  const paint = new M(0x523b31, 0.0218);
  const hole = light(x, 1.169, z + 0.078, z + 1.044);
  skin(x - 0.726, x + 0.726, z, z + 1.217, paint, [hole], 1.012);
  lights(hole, 2, 831 + Math.floor(x), { y: 1.013, upper: true, roomDepth: 1.356, grille: false });
  for (const s of sides) {
    const a = new V(x + 0.715 * s, 1.011, z),
      b = new V(x + 0.715 * s, 3.04, z + 1.141),
      c = new V(x + 0.715 * s, 1.011, z + 1.141);
    quad(a, b, c, c, paint);
  }
  B(x - 0.837, 0.845, z + 1.141, x + 0.837, 3.168, z + 1.233, lead);
}

export function downpipe(x, h, depth = -0.188) {
  rod(new V(x, depth, 0.174), new V(x, depth, h), 0.059, copper, 7);
  for (let z = 0.622; z < h; z += 2.286) B(x - 0.083, depth - 0.081, z, x + 0.083, 0.031, z + 0.066, lead);
}
