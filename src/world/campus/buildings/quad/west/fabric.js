// Joinery and roofing parts, all in a local elevation with -Y facing out.
// Outlines, openings, materials and the order of assembly live at the site.
import { roofSlate } from '../../../../../engine/materials/masonry.js';
import { B, V, M, X, Y, face, quad, line, place, turn, stroke, red, concrete } from '../../robarts/sussex-detail.js';
import { ivory, sill, iron, zinc, cut, wall, guard } from '../../robarts/huron-detail.js';

export const ashlar = new M(0xb9a997, 0.0216);
export const pale = new M(0xd4c3aa, 0.0212);
export const shadow = new M(0x242327, 0.16);
export const grey = new M(0x49464a, roofSlate);
export const tar = new M(0x38383d, 0.23);
export const copper = new M(0x435e55, 0.29);
export const fir = new M(0x254d45, 0.0218);
export const oak = new M(0xaa8262, 0.0218);
export const cedar = new M(0x7f5541, 0.0218);
export const wine = red(0x874035);
export const fired = red(0x9f523e);
export const directions = [-1, 1];

export function segment(x, y, u, v, draw) {
  const width = Math.hypot(u - x, v - y);
  if (width < 0.01) throw Error('Empty masonry return');
  place(new V(x, y), new V((u - x) / width, (v - y) / width), () => draw(width));
}

// A projecting bed joint. Expose the upper face even when close to the eave.
export function drip(l, r, y, z, depth, h, m) {
  const a = new V(l, y - depth, z), u = X.scale(r - l), v = Y.scale(depth + 0.01), w = new V(0, 0, h);
  face(a, u, w, m);
  face(a.add(w), u, v, m);
  face(a, v, u, m);
}
export function wedge(x, y, z, r, R, rise, m, depth = 0.08) {
  const a = new V(x - r, y, z), b = new V(x + r, y, z);
  const c = new V(x + R, y, z + rise), d = new V(x - R, y, z + rise);
  const t = Y.scale(depth);
  quad(a, b, c, d, m);
  quad(b, b.add(t), c.add(t), c, m);
  quad(a, d, d.add(t), a.add(t), m);
  quad(d, c, c.add(t), d.add(t), m);
  quad(a, a.add(t), b.add(t), b, m);
}

// Flat jack arch with tapering joints, soldier bricks and a dropped key.
export function jack(x, y, z, width, brick = wine, key = pale, rise = 0.28) {
  const n = 2 * Math.ceil(width / 0.256) + 1;
  const a = (width + 0.08) / n, b = (width + 0.34) / n;
  for (let i = 0; i < n; i++) {
    const l = i - n / 2, r = l + 1;
    if (Math.abs(l) < 0.6 && l < 0 && key) continue;
    quad(new V(x + l * a + 0.006, y - 0.029, z), new V(x + r * a - 0.006, y - 0.029, z),
      new V(x + r * b - 0.006, y - 0.029, z + rise), new V(x + l * b + 0.006, y - 0.029, z + rise), brick);
  }
  if (key) wedge(x, y - 0.085, z - 0.035, 0.086, 0.164, rise + 0.105, key, 0.11);
}
export function hood(x, d, z, w, paint = pale) {
  B(x - w / 2 - 0.113, d - 0.078, z, x + w / 2 + 0.113, d + 0.013, z + 0.174, paint);
  drip(x - w / 2 - 0.167, x + w / 2 + 0.167, d, z + 0.174, 0.128, 0.043, paint);
}
export function sash(x, width, bottom, h, count = 1, trim = ivory, extra = {}) {
  return cut(x, width, bottom, bottom + h, { trim, count, sill, split: bottom + h * 0.538, ...extra });
}
export function cellar(x, w, bottom = 0.34, h = 0.54, count = 2, trim = iron) {
  return cut(x, w, bottom, bottom + h, { trim, count, bar: 0.043, split: 0, room: 0.95, depth: 0.21 });
}
export function pilaster(x, y, a, b, w, paint) {
  B(x - w * 0.5, y - w * 0.5, a, x + w * 0.5, y + w * 0.5, b, paint);
  for (const [z, t, k] of [[a, 0.126, 0.665], [a + 0.126, 0.053, 0.59], [b - 0.207, 0.059, 0.604],
    [b - 0.11, 0.11, 0.686]]) B(x - w * k, y - w * k, z, x + w * k, y + w * k, z + t, paint);
}
export function pipe(x, y, z, h, m = zinc, r = 0.044) {
  line(x, y - 0.079, z + 0.146, x, y - 0.079, h, r, m, 7);
  line(x, y - 0.079, z + 0.146, x, y - 0.241, z, r, m, 7);
  for (let v = z + 0.49; v < h; v += 1.96)
    B(x - r - 0.01, y - r - 0.093, v, x + r + 0.01, y + 0.015, v + 0.046, m);
}
export function meter(x, y, z) {
  line(x, y, z, x, y - 0.235, z, 0.138, zinc, 8);
  line(x, y - 0.233, z, x, y - 0.251, z, 0.092, ivory, 8);
  line(x, y - 0.119, z - 0.104, x, y - 0.119, 0.165, 0.027, zinc, 6);
  B(x - 0.065, y - 0.254, z - 0.024, x + 0.065, y - 0.247, z + 0.025, iron);
}

// Four sloping fields, their lead hip rolls and a separately sized membrane.
// The cap may be off centre to follow asymmetrical extensions.
function course(a, b, c, d, m, pitch) {
  quad(a, b, c, d, m);
  if (!pitch) return;
  const h = c.z - b.z, n = Math.max(1, Math.round(h / pitch));
  const offset = new V(0, 0, 0.012);
  for (let i = 1; i < n; i++) {
    const left = a.add(d.sub(a).scale(i / n)).add(offset), right = b.add(c.sub(b).scale(i / n)).add(offset);
    const rise = Math.min(0.02 / h, 0.023);
    quad(left, right, right.add(c.sub(b).scale(rise)), left.add(d.sub(a).scale(rise)), tar);
  }
}
export function hip(a, b, y, rear, eave, z, l, r, f, t, paint = grey, lid = paint, edge = iron, pitch = 0.268) {
  const low = [new V(a, y, eave), new V(b, y, eave), new V(b, rear, eave), new V(a, rear, eave)];
  const high = [new V(l, f, z), new V(r, f, z), new V(r, t, z), new V(l, t, z)];
  B(a, y, eave - 0.143, b, rear, eave - 0.012, edge);
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4;
    course(low[i], low[j], high[j], high[i], paint, pitch);
    line(low[i].x, low[i].y, eave, high[i].x, high[i].y, z, 0.045, edge, 5);
    const p = low[i].sub(new V(0, 0, 0.036)), q = low[j].sub(new V(0, 0, 0.036));
    quad(p, q, low[j], low[i], edge);
  }
  if (r - l > 0.01 && t - f > 0.01) {
    quad(...high, lid);
    for (let i = 0; i < 4; i++) {
      const p = high[i], q = high[(i + 1) % 4];
      line(p.x, p.y, z, q.x, q.y, z, 0.027, edge, 5);
    }
  } else if (t > f || r > l) line(l, f, z, r, t, z, 0.082, edge, 7);
}
export function gableRoof(x, y, rear, eave, peak, w, finish = grey, ridge = iron, pitch = 0.23) {
  const l = x - w / 2, r = x + w / 2;
  const p = new V(x, y, peak), q = new V(x, rear, peak);
  course(new V(l, rear, eave), new V(l, y, eave), p, q, finish, pitch);
  course(new V(r, y, eave), new V(r, rear, eave), q, p, finish, pitch);
  line(x, y - 0.046, peak, x, rear + 0.044, peak, 0.073, ridge, 6);
  for (const u of [l, r]) {
    stroke(u, y - 0.022, eave - 0.027, x, peak - 0.027, 0.145, ridge, 0.172);
    B(u - 0.042, y, eave - 0.119, u + 0.042, rear, eave, ridge);
  }
}
export function triangle(x, y, z, half, h, paint) {
  const p = new V(x, y, z + h);
  quad(new V(x - half, y, z), new V(x + half, y, z), p, p, paint);
}
export function sheet(a, b, y, rear, z, paint, spacing = 1.39, seam = zinc) {
  B(a, y, z - 0.122, b, rear, z, paint);
  const n = Math.round((b - a) / spacing);
  for (let i = 1; i < n; i++) {
    const x = a + (b - a) * i / n;
    face(new V(x - 0.009, y, z + 0.011), new V(0.018, 0), Y.scale(rear - y), seam);
  }
}
export function vent(x, y, z, h = 0.46, r = 0.145, m = zinc) {
  B(x - r - 0.135, y - r - 0.135, z - 0.036, x + r + 0.135, y + r + 0.135, z + 0.077, tar);
  line(x, y, z + 0.064, x, y, z + h, r, m, 8);
  line(x, y, z + h, x, y, z + h + 0.117, r * 1.42, m, 8, r * 0.69);
  line(x, y, z + h + 0.113, x, y, z + h + 0.128, r * 0.47, tar, 8);
}

// The step mesh uses exactly the transverse or frontal section in quad-west.js.
export function treads(f, rail = iron, finish = concrete, closed = true) {
  const { a, b, front, rear, top, rise, count, flights } = f;
  B(a, front, top - 0.154, b, rear, top, finish);
  for (const [side, centre, width, run] of flights) {
    const x = side ? (side < 0 ? a : b) : centre, y = side ? centre : front;
    turn(x, y, side === -1 ? 3 : side === 1 ? 1 : 0, () => {
      const w = width / 2, reach = (count - 1) * run;
      B(-w - 0.123, -count * run - 0.452, 0.067, w + 0.123, -reach + 0.034, f.pad, concrete);
      for (let i = 1; i < count; i++) {
        const z = top - i * rise;
        B(-w, -i * run, closed ? 0.135 : z - 0.071, w, (1 - i) * run, z, finish);
        B(-w - 0.018, -i * run - 0.042, z - 0.047, w + 0.018, -i * run + 0.014, z, finish);
      }
      for (const k of directions) {
        const u = k * (w - 0.031), post = Math.max(0.038, width * 0.023);
        const h = top + 0.873;
        line(u, -reach, h - rise * (count - 1), u, 0, h, 0.047, rail);
        if (!closed) line(u, -reach, 0.165, u, 0, top - 0.133, 0.095, finish, 4);
        for (let i = 0; i < count; i++) {
          const z = top - i * rise, r = i === 0 || i === count - 1 ? post : 0.026;
          B(u - r, -i * run - r, z - 0.112, u + r, -i * run + r, z + 0.876, rail);
        }
      }
    });
  }
}
export function sideGuard(x, y, d, z, m, height = 0.94) {
  turn(x, y, 1, () => guard(0, d - y, 0, z, height, m));
}

const voile = new M(0xc5bca9, 0.0218);
const fold = new M(0x998f7c, 0.0218);
const blind = new M(0x827b6a, 0.142);
const spruce = new M(0x506452, 0.18);
// Domestic interiors. Retain the deep room with a separate wall, floor
// and ceiling, replacing the office desk where the room is residential.
// Treatment names are chosen by the elevation, not seeded by address.
export function houseWall(a, b, base, h, m, windows = [], seed, y = 0) {
  wall(a, b, base, h, m, windows.map(f => ({ use: 'residential', ...f })), seed, y);
  for (const f of windows) {
    if (!f.drape || f.empty) continue;
    const l = f.x - f.r + 0.014, r = f.x + f.r - 0.014;
    const v = y + (f.depth ?? 0.159) + 0.159;
    const z = f.z - 0.034;
    if (f.drape === 'reed' || f.drape === 'slat') {
      const b = f.drape === 'slat' ? f.low + 0.497 * (z - f.low) : f.low + 0.046;
      for (let t = b; t < z; t += 0.078)
        face(new V(l, v, t), X.scale(r - l), new V(0, 0.059, 0.053), f.drape === 'reed' ? fold : voile);
      for (const k of [-0.56, 0.56]) {
        const x = f.x + f.r * k;
        face(new V(x - 0.009, v - 0.007, b), X.scale(0.018), new V(0, 0, z - b), blind);
      }
      B(l, v - 0.021, b - 0.027, r, v + 0.081, b + 0.022, fold);
      continue;
    }
    // Folded cotton curtains at the bay or recessed casement. No alpha
    // sheet outside the window. The void behind it remains visible.
    const late = f.drape === 'closed', open = f.drape === 'parted';
    for (const k of directions) {
      const x = k < 0 ? l : r;
      const u = f.x + k * f.r * (late ? 0.034 : open ? 0.636 : 0.313);
      const width = Math.abs(u - x);
      const n = Math.max(2, Math.ceil(width / 0.071));
      for (let i = 0; i < n; i++) {
        const p = Math.min(x, u) + i * width / n;
        const left = new V(p, v + (i % 2) * 0.082, f.low + 0.014);
        face(left, new V(width / n, (1 - 2 * (i % 2)) * 0.082), new V(0, 0, z - left.z), i % 2 ? fold : voile);
      }
    }
    B(l, v + 0.022, z - 0.026, r, v + 0.102, z + 0.041, iron);
    if (!open) continue;
    // Painted rail with a small terracotta pot between the curtains.
    const x = f.x + f.r * 0.208;
    B(l, v + 0.153, f.low - 0.01, r, v + 0.501, f.low + 0.044, oak);
    line(x, v + 0.273, f.low + 0.044, x, v + 0.273, f.low + 0.193, 0.073, wine, 7, 0.102);
    for (const k of directions) {
      const p = new V(x + 0.16 * k, v + 0.25, f.low + 0.404);
      quad(new V(x - 0.046, v + 0.265, f.low + 0.178), new V(x + 0.046, v + 0.265, f.low + 0.178), p, p, spruce);
    }
  }
}
