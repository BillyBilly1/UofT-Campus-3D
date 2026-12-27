// At St Joseph, the long white bands wrap the shoulder of One Thousand Bay.
// The more northerly U towers stand behind a continuous pale townhouse wall.
// Floor counts refer to visible bands in each surveyed height interval.
import {
  M,
  shop,
  metal,
  slate,
  ash,
  light,
  bronze,
  aluminium,
  reveal,
  shift,
  letters,
  flat,
  pale,
  limestone,
} from './common.js';
import { band, rooms } from './heritage.js';
const porcelain = new M(0xe3e3dd, 0.0214),
  coal = new M(0x343b43, 0.34),
  rail = new M(0x526569, -6),
  glass = new M(0x5d7d82, -6),
  warm = new M(0xa59f90, 0.0216),
  tile = new M(0xc5c4be, 0.0214);
function plant(f, z, h) {
  f.panel(0, f.width, z, h, 0, metal);
  const n = Math.round((h - z) / 0.36);
  for (let i = 0; i < n; i++) band(f, z + ((h - z) * i) / n, 0.105, slate, 0.106);
  for (let i = 0; i <= f.width; i += 2.613) f.ledge(i, i + 0.095, z, h, -0.034, 0.177, aluminium);
  flat(f, h, ash);
}
function guard(f, l, r, z, d, mat) {
  f.ledge(l, r, z, z + 0.184, -0.161, d, mat);
  f.panel(l, r, z + 0.18, z + 1.146, d - 0.056, rail);
  f.ledge(l, r, z + 1.137, z + 1.185, d - 0.111, d - 0.021, aluminium);
  const n = Math.max(1, Math.round((r - l) / 2.61));
  for (let j = 0; j <= n; j++) {
    const c = l + (j * (r - l)) / n;
    f.ledge(c - 0.018, c + 0.018, z + 0.176, z + 1.16, d - 0.097, d - 0.042, bronze);
  }
}
function curtain(f, l, r, a, h) {
  const w = r - l;
  if (w < 0.52) return f.panel(l, r, a, h, 0, coal);
  reveal(f, l, r, a + 0.115, h, {
    divisions: Math.max(1, Math.round(w / 1.484)),
    frame: coal,
    depth: 1.82,
    plane: -0.186,
    glass,
    blind: false,
    tint: 0x495454,
  });
  f.ledge(l, r, a, a + 0.14, -0.275, 0.028, coal);
}
export function thousand(f, z, h, pts, id) {
  const w = f.width,
    street = f.n.y > 0.93,
    broad = w > 8;
  if (id === 139237 || h - z < 1.04) return plant(f, z, h);
  if (w < 0.89) return f.panel(0, w, z, h, 0.016, coal);
  // Two thin surveyed returns on Bay share the retail mullion line.
  if (id === 139241 || id === 139242) {
    const edge = shift(f, -0.093);
    if (w > 8) shop(edge, z, 4.32, pts, coal, 1.64);
    else curtain(edge, 0, w, z, 4.32);
    curtain(edge, 0, w, 4.32, h);
    band(f, h - 0.31, 0.35, coal, 0.26);
    f.ledge(0, w, 4.26, 4.43, -0.19, w > 8 ? 0.94 : 0.24, coal);
    return;
  }
  if (id === 139240 || id === 139234 || id === 139238 || id === 139239) {
    if (z > 2) {
      curtain(f, 0, w, z, h);
      band(f, h - 0.34, 0.34, coal, 0.22);
      return;
    }
    const lobby = street && w > 15;
    const g = shift(f, -0.33);
    if (w > 2.63) shop(g, z, Math.min(h, 4.35), lobby ? [w * 0.512] : pts, coal, 1.62);
    else curtain(g, 0, w, z, Math.min(h, 4.35));
    if (h > 4.35) curtain(g, 0, w, 4.35, h);
    for (let i = 0; i <= Math.round(w / 3.49); i++) {
      const c = (w * i) / Math.max(1, Math.round(w / 3.49));
      if (lobby && Math.abs(c - w * 0.512) < 1.37) continue;
      f.ledge(c - 0.096, c + 0.096, z, h, -0.36, 0.153, coal);
    }
    if (lobby) {
      const c = w * 0.512;
      f.ledge(c - 2.37, c + 2.37, 3.343, 3.87, -0.436, 1.06, coal);
      f.ledge(c - 2.37, c + 2.37, 3.444, 3.87, 1.05, 2.33, coal);
      f.ledge(c-1.88,c+1.88,3.398,3.45,0.01,2.07,warm);
      letters(f, '57 ST JOSEPH', c, 3.49, 3.26, 0.278, 2.347, new M(0xf4d395,0.36));
      for (const t of [c-1.89,c+1.89]) f.ledge(t-0.086,t+0.082,0.16,7.81,-0.37,0.212,coal);
      f.ledge(c-1.984,c+1.971,7.68,7.83,-0.36,0.21,coal);
      for (const s of [-1, 1]) {
        const x = c + 4.1 * s;
        f.ledge(x - 1.21, x + 1.21, 0.067, 0.764, 0, 1.531, warm);
        f.ledge(x - 1.16, x + 1.16, 0.764, 0.974, 0.093, 1.429, new M(0x54602e, 0.22));
      }
    }
    band(f, h - 0.28, 0.321, coal, 0.266);
    return;
  }
  let start = z;
  if (z < 0.1) {
    curtain(f, 0, w, z, 4.213);
    f.ledge(0, w, 4.186, 4.432, -0.3, 0.129, coal);
    curtain(f, 0, w, 4.431, 7.961);
    curtain(f, 0, w, 7.961, 12.017);
    start = 12.017;
  }
  const n = Math.max(1, Math.round((h - start) / 2.94));
  for (let j = 0; j < n; j++) {
    const a = start + ((h - start) * j) / n,
      b = start + ((h - start) * (j + 1)) / n;
    curtain(f, 0, w, a, b);
    if (id === 139243) {
      guard(f, 0, w, a, 1.067, porcelain);
    } else if (broad) {
      // Pool deck above the south shoulder. At the shoulder's inside edge
      // the main tower dovetails into the lower wing without projecting decks.
      if (!(id === 139236 && f.n.y < -0.94 && a < 45.03)) guard(f, 0, w, a, 1.26, porcelain);
      for (let x = w * 0.25; x < w; x += w * 0.5) f.ledge(x - 0.085, x + 0.085, a + 0.21, b, -0.244, 0.06, coal);
    } else band(f, a, 0.286, porcelain, 0.143);
  }
  flat(f, h, porcelain, 0.341);
}
export function uTowers(f, z, h, pts, id) {
  if (id === 139212 || id === 139213) return plant(f, z, h);
  const w = f.width,
    west = id === 139231;
  if (w < 1.301) {
    f.panel(0, w, z, h, 0.011, tile);
    return;
  }
  let start = z;
  if (z < 0) {
    if (w > 6) shop(f, z, 4.83, pts, bronze, 1.471);
    else curtain(f, 0, w, z, 4.83);
    const count = Math.max(1, Math.round(w / 5.44));
    for (let i = 0; i <= count; i++) {
      const x = (w * i) / count;
      f.ledge(x - 0.252, x + 0.252, z, 5.02, -0.197, 0.36, limestone);
    }
    start = 4.83;
  }
  const levels = Math.round((h - start) / 2.936);
  for (let i = 0; i < levels; i++) {
    const a = start + (i * (h - start)) / levels,
      b = start + ((i + 1) * (h - start)) / levels;
    const edge = w > 14,
      slot = edge ? (west ? 3.562 : 4.149) : 0;
    const right = (f.n.x > 0.85 || f.n.y < -0.91) === west;
    const l = right ? 0 : slot,
      r = right ? w - slot : w;
    curtain(f, l, r, a, b);
    if (slot) {
      const m = right ? w - slot : 0;
      f.panel(m, m + slot, a, b, 0, coal);
      f.panel(m + 0.196, m + slot - 0.202, a + 0.216, b - 0.272, 0.061, glass);
      f.ledge(m + 0.082, m + 0.197, a, b, -0.021, 0.132, tile);
    }
    if (w > 6) {
      guard(f, l, r, a, 1.313, tile);
      for (let j = l + 6.37; j < r - 0.43; j += 6.37) f.ledge(j - 0.051, j + 0.051, a + 0.18, b, -0.134, 1.254, ash);
      if (slot) f.ledge(l, r, a + 0.203, a + 0.406, -0.228, 0.065, coal);
    } else band(f, a, 0.206, tile, 0.132);
  }
  flat(f, h, porcelain, 0.35);
}
export function townhouses(f, z, h, p, id) {
  const w = f.width;
  if (z > 2 || h - z < 6) {
    f.panel(0, w, z, h, 0, z > 8 ? metal : tile);
    if (w > 2) for (let j = 0.7; j < w; j += 1.8) f.ledge(j - 0.058, j + 0.058, z, h, -0.026, 0.082, ash);
    return flat(f, h, ash, 0.096);
  }
  if (w < 1.42) return f.panel(0, w, z, h, 0, tile);
  const facing = (id === 139214 && f.n.y > 0.95) || (id === 139215 && f.n.y < -0.95) || (id === 139219 && f.n.x > 0.95);
  const n = Math.max(1, Math.round(w / 7.57)),
    span = w / n;
  for (let i = 0; i < n; i++) {
    const a = span * i,
      b = span * (i + 1),
      bay = shift(f, -0.081, a, b);
    if (span < 3.95) {
      rooms(
        bay,
        z,
        h,
        [],
        tile,
        [
          [4.04, 0.8, 3.37, 3.92, 0.398, 1],
          [7.86, 4.73, 7.16, 3.92, 0.398, 1],
          [0, 8.123, 10.863, 3.92, 0.408, 1],
        ],
        ash,
        metal,
      );
      continue;
    }
    const u = facing ? (i % 2 ? 0.72 : 0.28) * span : span * 0.5;
    const points = facing ? [u] : p.filter((x) => x >= a && x < b).map((x) => x - a);
    rooms(
      bay,
      z,
      h,
      points,
      tile,
      [
        [3.84, 0.452, 3.272, 4.08, 0.654, 2, 2],
        [7.461, 4.098, 7.125, 3.22, 0.608, 2, 2],
        [0, 7.714, 10.883, 3.22, 0.608, 2, 2],
      ],
      light,
      metal,
    );
    for (const x of [a + 0.018, b - 0.239]) f.ledge(x, x + 0.241, z, h, -0.129, 0.277, pale);
    if (facing) {
      f.ledge(a + u - 1.311, a + u + 1.311, 3.179, 3.359, -0.28, 1.224, metal);
      f.ledge(a + u - 1.047, a + u + 1.047, 0.053, 0.176, -0.31, 1.81, light);
      const x = a + (span - u);
      f.ledge(x - 0.992, x + 0.992, 0.048, 0.644, -0.1, 0.94, warm);
      f.ledge(x - 0.939, x + 0.939, 0.645, 0.9, 0.04, 0.872, new M(0x47532b, 0.214));
    }
  }
  for (const j of [3.79, 7.361]) band(f, j, 0.211, pale, 0.135);
  flat(f, h, limestone);
}
