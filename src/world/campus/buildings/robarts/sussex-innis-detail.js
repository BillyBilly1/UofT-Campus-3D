// Full-depth glass rooms for the three periods of Innis College.
import {
  B,
  V,
  M,
  X,
  Y,
  Z,
  face,
  panel,
  line,
  red,
  ivory,
  lead,
  coal,
  oak,
  silver,
  concrete,
  lightbulb,
  emitter,
  Dice,
} from './sussex-detail.js';

export const salmon = red(0xb96446),
  bright = red(0xc16c50),
  russet = red(0x9f4f3c);
export const aluminum = new M(0xb7bcbc, 0.378),
  dark = new M(0x303237, 0.25);
export const skyGlass = new M(0x8aafc0, -6),
  clerestory = new M(0xa6c3d2, -7);
export const pine = new M(0xc49161, 0.0218),
  cobalt = new M(0x284d76, 0.17);
export const ceiling = new M(0xc9c3b8, 0.0214),
  floor = new M(0x9c9185, 0.0214);
export const papers = new M(0xe6dbc6, 0.136);

// Bars have volume and sit outside the glass, so the rhythm continues
// around both the street corner and the new lanterns above the Green.
export function curtain(a, b, y, z, h, n, m = aluminum, glass = skyGlass, rails = [], bar = 0.058) {
  panel(a, b, y, z, h, glass);
  for (let i = 0; i <= n; i++) {
    const x = a + ((b - a) * i) / n;
    B(x - bar / 2, y - 0.064, z, x + bar / 2, y + 0.047, h, m);
  }
  for (const k of [z + bar / 2, ...rails, h - bar / 2]) B(a, y - 0.067, k - bar / 2, b, y + 0.035, k + bar / 2, m);
}

export function entry(x, y, z, h, width, m = aluminum, solid = 0) {
  const w = width * 0.5,
    mid = z + 2.157;
  curtain(x - w, x + w, y, z, h, 2, m, skyGlass, [mid], 0.086);
  for (const s of [-1, 1]) {
    const p = x + s * 0.163;
    B(x + s * (w - 0.077), y - 0.072, z + 0.08, x + s * 0.067, y - 0.038, z + 0.135 + solid, m);
    B(x + s * (w - 0.077), y - 0.053, z + 0.984, x + s * 0.067, y - 0.02, z + 1.072, ivory);
    line(p, y - 0.112, z + 0.87, p, y - 0.112, z + 1.342, 0.019, lead, 7);
    for (const k of [0.938, 1.261]) line(p, y - 0.111, z + k, p, y - 0.043, z + k, 0.021, lead, 7);
  }
}

export function seat(x, y, z, s, paint = cobalt) {
  for (const d of [-1, 1]) {
    line(x + d * 0.215, y - 0.228, z, x + d * 0.192, y - 0.19, z + 0.442, 0.021, coal, 5);
    line(x + d * 0.216, y + 0.239, z, x + d * 0.192, y + 0.19, z + 0.43, 0.021, coal, 5);
  }
  B(x - 0.267, y - 0.259, z + 0.403, x + 0.267, y + 0.261, z + 0.471, paint);
  B(x - 0.251, y + s * 0.185, z + 0.459, x + 0.255, y + s * 0.263, z + 0.861, paint);
}

export function table(x, y, z, w = 1.476, paint = pine) {
  B(x - w / 2, y - 0.369, z + 0.715, x + w / 2, y + 0.368, z + 0.791, paint);
  for (const t of [-1, 1]) {
    const u = x + t * (w / 2 - 0.148);
    B(u - 0.039, y - 0.311, z, u + 0.037, y + 0.318, z + 0.714, lead);
  }
}

export function overhead(x, y, z, w, bright = true) {
  B(x - w * 0.5, y - 0.128, z - 0.062, x + w * 0.5, y + 0.141, z, bright ? lightbulb : ceiling);
  for (const d of [-1, 1]) line(x + d * w * 0.392, y, z, x + d * w * 0.392, y, z + 0.265, 0.01, lead, 5);
}

export function study(a, b, y, z, h, depth, seed, m = ceiling) {
  const rng = new Dice(seed * 53073 + 4399);
  const w = b - a;
  const lit = rng.sample() < 0.497,
    back = y + depth,
    center = (a + b) / 2;
  face(new V(a, y, z), X.scale(w), Y.scale(depth), floor);
  face(new V(a, y, h), Y.scale(depth), X.scale(w), ceiling);
  face(new V(a, y, z), Y.scale(depth), Z.scale(h - z), m);
  face(new V(b, y, z), Z.scale(h - z), Y.scale(depth), m);
  panel(a, b, back, z, h, new M(rng.tint(lit ? 0xb6a28c : 0x776d67, 0.092), lit ? -1.291 : 0.0214));
  if (lit) overhead(center, y + depth * 0.49, h - 0.276, w * 0.57);
  if (depth > 2.2) {
    const x = center + w * rng.sample(-0.132, 0.124);
    table(x, y + 1.097, z, Math.min(w * 0.825, 1.92), seed % 3 ? oak : pine);
    seat(x + 0.133, y + 1.734, z, 1, seed % 2 ? lead : cobalt);
    if (seed % 5 < 2) {
      B(x - 0.204, y + 1.229, z + 0.778, x + 0.104, y + 1.313, z + 0.818, lead);
      B(x - 0.141, y + 1.221, z + 0.801, x - 0.043, y + 1.29, z + 1.02, lead);
      B(x - 0.389, y + 1.146, z + 0.934, x + 0.219, y + 1.218, z + 1.275, coal);
      panel(x - 0.378, x + 0.208, y + 1.143, z + 0.961, z + 1.247, new M(0x7c8b97, 0.236));
    } else {
      B(x - 0.51, y + 0.933, z + 0.791, x - 0.124, y + 1.243, z + 0.879, papers);
      B(x + 0.204, y + 0.975, z + 0.791, x + 0.352, y + 1.129, z + 0.971, cobalt);
    }
    if (seed % 4 === 0) {
      B(a + 0.092, back - 0.277, z, a + 0.779, back - 0.017, z + 1.922, oak);
      for (let i = 0; i < 4; i++) {
        panel(a + 0.131, a + 0.73, back - 0.278, z + 0.228 + i * 0.421, z + 0.553 + i * 0.421, dark);
        for (let j = 0; j < 8; j++) {
          const k = a + 0.143 + j * 0.072;
          panel(
            k,
            k + 0.068,
            back - 0.285,
            z + 0.229 + i * 0.421,
            z + 0.432 + i * 0.421 + rng.sample(0.003, 0.111),
            new M(rng.pick([0x597385, 0xb59b73, 0x757552, 0x974a36, 0x673230]), 0.195),
          );
        }
      }
    }
  }
  if (seed % 3 !== 1) {
    const low = z + (h - z) * (seed % 3 === 0 ? 0.488 : 0.769);
    panel(a + 0.027, b - 0.026, y + 0.128, low, h, new M(rng.tint(0xb8b4aa, 0.124), 0.131));
    B(a + 0.021, y + 0.109, low - 0.035, b - 0.022, y + 0.162, low, aluminum);
  }
}

// Lobby runs to the rear bulkhead with an illuminated soffit and a
// wainscot. The façade and vestibule doors are separate glazing planes.
export function foyer(a, b, y, d, z, h, seed, wall = russet) {
  const x = (a + b) * 0.5,
    w = b - a;
  B(a, y, z - 0.119, b, d, z, concrete);
  B(a, y, h, b, d, h + 0.137, ceiling);
  B(a, d - 0.119, z, b, d, h, wall);
  B(a + 0.027, d - 0.186, z, b - 0.03, d - 0.119, z + 0.331, dark);
  if (w > 3.55) {
    B(a + 0.419, d - 0.442, z + 0.221, a + 1.67, d - 0.231, z + 2.368, oak);
    B(a + 0.444, d - 0.495, z + 0.235, a + 1.64, d - 0.449, z + 2.332, pine);
    B(a + 1.381, d - 0.567, z + 1.047, a + 1.571, d - 0.469, z + 1.091, lead);
    B(b - 1.542, d - 0.178, z + 0.862, b - 0.395, d - 0.137, z + 2.133, navyBoard);
    for (const [k, l] of [
      [0, 0.19],
      [0.373, 0.41],
      [0.711, 0.263],
    ]) {
      B(b - 1.49 + k, d - 0.192, z + 1.082 + l, b - 1.21 + k, d - 0.183, z + 1.48 + l, papers);
    }
  }
  for (let i = 0; i < 3; i++) {
    const at = y + ((d - y) * (i + 0.51)) / 3;
    overhead(x, at, h - 0.312, w * 0.467, i % 2 === 0);
    if (i === 0 && seed % 2) emitter(new V(x, at, h - 0.588), 4.623, 6.25, 0xffd69f);
  }
}
const navyBoard = new M(0x32495f, 0.16);

// Seam and edge flashing define each roof hatch and the metal cassettes
// on the low plant rooms.
export function mech(a, b, y, d, z, h, m = aluminum) {
  B(a, y, z, b, d, h, m);
  B(a - 0.087, y - 0.089, h - 0.047, b + 0.087, d + 0.089, h + 0.067, silver);
  const n = Math.ceil((b - a) / 0.641),
    r = Math.ceil((d - y) / 0.641);
  for (let j = 0; j <= n; j++) {
    const x = a + (j * (b - a)) / n;
    B(x - 0.021, y - 0.024, z, x + 0.022, y + 0.021, h - 0.026, lead);
    B(x - 0.02, d - 0.023, z, x + 0.022, d + 0.024, h - 0.028, lead);
  }
  for (let j = 0; j <= r; j++) {
    const v = y + ((d - y) * j) / r;
    B(a - 0.022, v - 0.021, z, a + 0.024, v + 0.024, h - 0.028, lead);
    B(b - 0.024, v - 0.021, z, b + 0.024, v + 0.024, h - 0.028, lead);
  }
}
