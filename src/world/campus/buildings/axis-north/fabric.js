// Street elevations use local +X along the frontage, +Y into each room.
import {
  B,
  M,
  X,
  Y,
  Z,
  v,
  quad,
  face,
  plate,
  perimeter,
  crown,
  rect,
  glazing,
  rod,
  panel,
  inscription,
  door,
  brass,
  cream,
  zinc,
  oak,
  lamp,
  ash,
  iron,
  lead,
  charcoal,
  bronze,
  stone,
  slate,
  emitter,
  pair,
} from '../charles/parts.js';
export * from '../charles/parts.js';
export const chalk = new M(0xd9d5ca, 0.0212),
  linen = new M(0xb7ae9e, 0.0212),
  sand = new M(0xb29880, 0.0216),
  concrete = new M(0x878380, 0.0214),
  ironstone = new M(0x494b4a, 0.0214),
  clay = new M(0x994f40, 0.0215),
  claret = new M(0x6d392e, 0.0215),
  ink = new M(0x232327, 0.33),
  pewter = new M(0xb8b9b2, 0.478),
  wine = new M(0x822635, 0.34),
  fern = new M(0x235547, 0.3),
  ice = new M(0x64838a, 0.454),
  sea = new M(0x92b9b2, -8),
  red = new M(0xbb272b, 0.26);
const dusk = [0x554d44, 0x3a3e42, 0x424a50, 0x635b53, 0x383a3e, 0x535151, 0x474746].map(
  (c, i) => new M(c, 0.3791 + 0.00004 * i),
);
export function label(text, x, y, z, w, h, m = chalk, slant = 0) {
  if (!text) return;
  w = Math.min(w, text.length * h * 0.96);
  const size = w / text.length;
  for (let j = 0; j < text.length; j++) {
    const u = x - w * 0.5 + size * j;
    if (text[j] === "'") {
      rod(v(u + size * 0.49, y, z + h * 1.016), v(u + size * 0.324, y, z + h * 0.71), h * 0.066, m, 5);
    } else if (text[j] === '&') {
      const path = [
        [0.89, 0.41],
        [0.38, 0.032],
        [0.102, 0.33],
        [0.68, 0.79],
        [0.414, 0.981],
        [0.214, 0.773],
        [0.9, 0.045],
      ];
      const at = ([a, b]) => v(u + size * a, y, z + h * b);
      for (let k = 1; k < path.length; k++) rod(at(path[k - 1]), at(path[k]), 0.047 * h, m, 4);
    } else inscription(text[j], u, y, z, size, h, m, slant);
  }
}
// A bay has a room, a separate pane and returns. Blind positions repeat by stack.
export function pane(l, r, z, t, n = 2, trim = iron, y = 0, s = 0, depth = 1.42, transom = 0.76) {
  const d = y + Math.min(depth, (r - l) * 0.63 + 0.32),
    a = Math.abs(Math.round(z * 5 + l * 13 + s * 9)) % 41;
  panel(l, r, d, z, t, dusk[a % dusk.length]);
  for (const x of [l, r])
    face(
      v(x, y, z),
      x === l ? Y.scale(d - y) : Z.scale(t - z),
      x === l ? Z.scale(t - z) : Y.scale(d - y),
      lead,
    );
  face(v(l, y, z), X.scale(r - l), Y.scale(d - y), concrete);
  face(v(l, y, t), Y.scale(d - y), X.scale(r - l), ash);
  if (a % 5 < 2)
    panel(l + 0.06, r - 0.06, y + 0.37, t - (t - z) * (0.17 + 0.05 * (a % 10)), t, a % 2 ? linen : pewter);
  if (a % 7 === 0 && r - l > 1.8) panel(l + 0.18, r - 0.21, d - 0.06, z + 0.62, z + 0.84, oak);
  panel(l, r, y + 0.154, z, t, glazing(-7));
  // Keep only visible returns of aluminum frames on remote stacked elevations.
  for (let j = 0; j <= n; j++) {
    const x = l + ((r - l) * j) / n;
    panel(x - 0.032, x + 0.032, y + 0.065, z, t, trim);
    for (const k of pair) face(v(x + k * 0.032, y + 0.065, z), Y.scale(0.105), Z.scale(t - z), trim);
  }
  for (const h of transom ? [z + 0.03, z + (t - z) * transom, t - 0.034] : [z + 0.03, t - 0.034]) {
    panel(l, r, y + 0.052, h - 0.03, h + 0.03, trim);
    face(v(l, y + 0.052, h + 0.03), X.scale(r - l), Y.scale(0.117), trim);
  }
}
export function grille(l, r, y, z, h, m = iron) {
  B(l, y, z, r, y + 0.22, h, ink);
  for (let j = z + 0.08; j < h; j += 0.139) B(l, y - 0.065, j, r, y + 0.05, j + 0.042, m);
  for (let x = l; x < r; x += 1.43) B(x, y - 0.085, z, x + 0.042, y + 0.03, h, m);
}
export function plant(x, y, z, w, d, h, m = concrete) {
  B(x, y, z, x + w, y + d, z + h, m);
  B(x - 0.087, y - 0.087, z + h, x + w + 0.087, y + d + 0.087, z + h + 0.113, zinc);
  for (const end of [y - 0.016, y + d + 0.01])
    for (let j = 0.14; j < h - 0.11; j += 0.24)
      panel(x + 0.124, x + w - 0.124, end, z + j, z + j + 0.1, iron);
  for (let i = 1; i < w / 1.74; i++) {
    const q = v(x + (w * i) / Math.ceil(w / 1.74), y + d * 0.5, z + h + 0.13),
      r = Math.min(0.65, d * 0.4);
    rod(q, q.add(Z.scale(0.25)), r, metal, 12);
    rod(q.add(Z.scale(0.251)), q.add(Z.scale(0.26)), r * 0.9, ink, 12);
    for (let j = 0; j < 4; j++)
      rod(
        q.add(v(-0.57 * r, (j - 1.5) * r * 0.34, 0.272)),
        q.add(v(0.57 * r, (j - 1.5) * r * 0.34, 0.272)),
        0.024,
        zinc,
        4,
      );
  }
}
const metal = new M(0x696764, 0.43);
export function terrace(ring, z, m = lead) {
  crown(ring, z, m, 0.235);
  perimeter(ring, (w) => {
    B(-0.016, -0.087, z + 0.046, w + 0.016, 0.126, z + 0.128, zinc);
    B(0.01, 0.014, z + 0.129, w - 0.01, 0.087, z + 0.37, m);
  });
}
export function rail(a, b, y, z, h = 1.02, m = charcoal, glass = false) {
  const k = Math.max(1, Math.ceil((b - a) / (glass ? 1.48 : 0.17)));
  B(a, y - 0.036, z + h - 0.046, b, y + 0.036, z + h, m);
  B(a, y - 0.024, z + 0.092, b, y + 0.024, z + 0.129, m);
  if (glass) panel(a, b, y, z + 0.108, z + h - 0.022, sea);
  for (let i = 0; i <= k; i++) {
    const x = a + ((b - a) * i) / k;
    B(x - 0.017, y - 0.023, z, x + 0.017, y + 0.023, z + h, m);
  }
}
export function canopy(a, b, y, z, d, m = ink) {
  const n = Math.max(2, Math.ceil((b - a) / 1.1));
  B(a, y - d, z, b, y, z + 0.063, glazing(-8));
  for (let j = 0; j <= n; j++) {
    const x = a + ((b - a) * j) / n;
    B(x - 0.038, y - d - 0.04, z - 0.07, x + 0.038, y + 0.05, z + 0.067, m);
    if (j === 0 || j === n || j % 3 === 0)
      rod(v(x, y - d * 0.82, z + 0.052), v(x, y + 0.015, z + d * 0.57), 0.023, zinc, 6);
  }
  B(a - 0.032, y - d - 0.074, z - 0.066, b + 0.032, y - d + 0.029, z + 0.082, m);
}
export function awning(a, b, y, z, d, m = ink) {
  quad(v(a, y - d, z), v(b, y - d, z), v(b, y, z + 0.47), v(a, y, z + 0.47), m);
  B(a, y - d - 0.032, z - 0.22, b, y - d + 0.018, z, m);
  for (let x of [a, b]) {
    rod(v(x, y - d, z), v(x, y, z + 0.47), 0.029, metal, 6);
    rod(v(x, y - d, z), v(x, y, z - 0.09), 0.021, iron, 5);
  }
}
export function flowers(x, y, size = 0.9, colour = wine) {
  const r = size * 0.365;
  rod(v(x, y, 0.18), v(x, y, 0.18 + size * 0.54), r * 0.7, bronze, 8, r);
  rod(v(x, y, 0.16 + size * 0.54), v(x, y, 0.225 + size * 0.54), r * 1.06, metal, 8);
  for (let i = 0; i < 14; i++) {
    const a = i * 2.4,
      d = r * (0.45 + i * 0.042),
      h = 0.19 + size * (0.83 + 0.064 * (i % 4));
    const p = v(x + d * Math.cos(a), y + d * Math.sin(a), h);
    rod(v(x, y, 0.2 + 0.54 * size), p, 0.034 * size, fern, 4, size * 0.083);
    if (i % 3) rod(p, p.add(v(0, 0, size * 0.085)), size * 0.087, i % 5 ? colour : chalk, 5, 0.012);
  }
}
const goods = [red, sea, oak, cream, ice, wine, fern, brass, iron, linen];
function fixture(a, b, k, s) {
  const x = (a + b) * 0.5,
    w = Math.min((b - a) * 0.44, 1.14);
  if (k === 'coffee' || k === 'diner') {
    const m = k === 'diner' ? wine : oak;
    for (let i = 0; i < 2; i++) {
      const u = 1.15 + i * 1.47;
      rod(v(x, u, 0.26), v(x, u, 0.98), 0.057, zinc, 6);
      rod(v(x, u, 0.942), v(x, u, 1.012), Math.min(0.42, w), m, 12);
      rod(v(x, u, 1.02), v(x, u, 1.14), 0.066, chalk, 8, 0.075);
      for (const t of pair) {
        const q = x + t * w * 0.74;
        B(q - 0.19, u - 0.18, 0.57, q + 0.19, u + 0.18, 0.68, oak);
        B(q - 0.04 + t * 0.159, u - 0.184, 0.36, q + 0.038 + t * 0.159, u + 0.18, 1.12, m);
        for (const o of pair)
          B(q - 0.023, u + o * 0.14 - 0.02, 0.235, q + 0.031, u + o * 0.14 + 0.02, 0.612, iron);
      }
    }
  } else if (k === 'fashion') {
    rod(v(x - w, 1, 0.25), v(x - w, 1, 2.12), 0.023, brass, 7);
    rod(v(x + w, 1, 0.25), v(x + w, 1, 2.12), 0.023, brass, 7);
    rod(v(x - w, 1, 2.12), v(x + w, 1, 2.12), 0.023, brass, 7);
    for (let j = 0; j < 7; j++) {
      const q = x + (j - 3) * w * 0.24,
        c = goods[(s + j) % goods.length];
      rod(v(q, 1, 1.91), v(q, 1, 2.14), 0.011, brass, 5);
      B(q - 0.05, 0.807, 0.66 + (j % 3) * 0.176, q + 0.05, 1.196, 1.93, c);
      B(q - 0.052, 0.73, 1.34, q + 0.052, 1.261, 1.88, c);
    }
  } else if (k === 'art') {
    const t = 1.4 + 0.08 * (s % 5);
    B(x - w, 1.74, 0.36, x + w, 1.93, t + 1.37, oak);
    panel(x - w + 0.075, x + w - 0.075, 1.72, 0.437, t + 1.29, chalk);
    for (let i = 0; i < 3; i++)
      panel(
        x - w * 0.7 + i * 0.28 * w,
        x + w * 0.58 + i * 0.07 * w,
        1.7 - i * 0.021,
        0.7 + i * 0.53,
        t - 0.32 + i * 0.53,
        goods[(s + i * 3) % goods.length],
      );
  } else if (k === 'jewel') {
    B(x - w, 0.63, 0.225, x + w, 1.59, 0.84, ink);
    B(x - w, 0.615, 0.84, x + w, 1.6, 0.91, brass);
    for (let i = -1; i <= 1; i++) {
      const q = x + w * i * 0.58,
        h = 1.29 - 0.16 * Math.abs(i);
      B(q - 0.157, 0.84, 0.91, q + 0.157, 1.37, h, linen);
      rod(v(q, 1, h), v(q, 1, h + 0.26), 0.086, cream, 7, 0.16);
      rod(v(q, 0.93, h + 0.09), v(q, 0.89, h + 0.181), 0.048, brass, 8);
    }
  } else if (k === 'paint' || k === 'market' || k === 'care') {
    for (let i = 0; i < 3; i++) {
      const z = 0.54 + i * 0.59;
      B(x - w, 0.86, z, x + w, 1.47, z + 0.047, zinc);
      for (let j = 0; j < 6; j++) {
        const q = x + (j - 2.5) * w * 0.307,
          size = 0.106 + ((s + j) % 4) * 0.073;
        if (k === 'paint')
          rod(v(q, 1.13, z + 0.053), v(q, 1.13, z + 0.485), w * 0.128, goods[(s + j + i) % 10], 8);
        else B(q - 0.093, 0.925, z + 0.053, q + 0.102, 1.21, z + 0.081 + size, goods[(s + 2 * j + i) % 10]);
      }
    }
  } else {
    B(x - w, 1.7, 0.978, x + w, 2.41, 1.043, oak);
    for (const u of pair) B(x + u * w - 0.048, 1.72, 0.22, x + u * w + 0.048, 2.39, 0.98, bronze);
    B(x - 0.074, 2.1, 1.042, x + 0.074, 2.17, 1.41, iron);
    B(x - 0.39, 2, 1.16, x + 0.39, 2.074, 1.58, ink);
  }
}
// Recesses wrap the entry. Each tenant has its own frontage length,
// glazing rhythm, sidedness, sign type, lighting and furnishings.
export function room(
  a,
  b,
  h,
  name,
  kind = 'desk',
  m = linen,
  sign = ink,
  n = 4,
  entry = 1,
  tint = chalk,
  y = 0,
  letter = 0.31,
  fasciaDepth = 0,
  depth = 3.84,
) {
  const z = 0.19,
    top = h - 0.74,
    L = a + 0.175,
    R = b - 0.175,
    step = (R - L) / n,
    d = y + depth;
  const seed = Math.abs(Math.floor((a + b) * 12));
  const side = kind === 'diner' || kind === 'coffee' ? oak : m;
  B(a, y - 0.085, 0.085, L, y + 0.42, h, m);
  B(R, y - 0.085, 0.085, b, y + 0.42, h, m);
  panel(L, R, d, z, h, dusk[seed % dusk.length]);
  face(v(L, y, z), X.scale(R - L), Y.scale(d - y), stone);
  face(v(L, y, h), Y.scale(d - y), X.scale(R - L), side);
  for (const x of [L, R]) face(v(x, y, z), Y.scale(d - y), Z.scale(h - z), side);
  B(L, y - 0.041, top, R, y + 0.324, h, m);
  if (name) {
    const w = Math.min(b - a - 0.49, Math.max(1.08, name.length * letter + 1.03));
    if (fasciaDepth) {
      B(a + 0.137, y - fasciaDepth + 0.009, top - 0.094, b - 0.14, y - fasciaDepth + 0.113, h - 0.158, m);
      B(a + 0.129, y - fasciaDepth - 0.012, h - 0.173, b - 0.13, y - fasciaDepth + 0.121, h - 0.139, bronze);
    } else if (sign) B((a + b - w) / 2, y - 0.183, top + 0.036, (a + b + w) / 2, y - 0.047, h - 0.06, sign);
    label(
      name,
      (a + b) / 2,
      y - (fasciaDepth || (sign ? 0.2 : 0.061)),
      top + (fasciaDepth ? 0.24 : 0.37) - letter * 0.5,
      w - 0.29,
      letter,
      tint,
      kind === 'diner' ? 0.12 : 0,
    );
  }
  for (let j = 0; j < n; j++) {
    const l = L + j * step,
      r = l + step,
      x = (l + r) * 0.5;
    B(l - 0.043, y + 0.008, z, l + 0.043, y + 0.236, top, iron);
    if (j === entry) {
      const q = y + 0.49,
        g = Math.min(top - 0.059, 2.7);
      for (const u of [l, r]) B(u - 0.045, y + 0.071, z, u + 0.045, q + 0.039, top, iron);
      door(x, q, z, step - 0.084, g - z, ink);
      panel(l, r, q, g, top, glazing());
      B(l, q - 0.062, g - 0.076, r, q + 0.063, g + 0.035, ink);
    } else {
      panel(l, r, y + 0.135, z + 0.213, top, glazing());
      B(l, y - 0.043, 0.109, r, y + 0.23, z + 0.213, ironstone);
      if (top > 3.45) B(l, y + 0.031, top - 0.574, r, y + 0.197, top - 0.511, zinc);
      if (kind !== 'empty') fixture(l, r, kind, seed + j);
    }
    if (kind !== 'empty') B(l + 0.17, y + 0.57, h - 0.153, r - 0.17, y + 0.69, h - 0.103, lamp);
  }
  if (name && kind !== 'empty')
    emitter(v(L + step * (Math.max(0, entry) + 0.5), y + 0.71, top - 0.31), 5.46, 22, 0xffdcac, 2);
}
