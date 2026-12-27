// Trim and roofs shared by the two Victorian houses and the chapel.
// +x runs to a viewer's right, +y into a room, +z up.
import { roofSlate } from '../../../../engine/materials/masonry.js';
import { joinery, foldedSlate } from './george-carving.js';
export { houseStack as chimney } from './george-carving.js';
import { M } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { X, Y } from '../../../../simulation/campus/coordinates.js';
import { B, quad, rod, face } from '../../core/geometry.js';
import { place } from '../design.js';
import { skin, surround, pane, room, arch, stroke, panel, sides } from '../circle-west-masonry.js';

export const slate = new M(0x52575b, roofSlate);
export const shadow = new M(0x282428, 0.171);
export const walnut = new M(0x4e3228, 0.0218);
export const cream = new M(0xdacbad, 0.18);
export const sandstone = new M(0x936952, 0.0212);
export const sill = new M(0x866453, 0.0216);
export const linen = new M(0xceb993, 0.0212);
export const lead = new M(0x474b50, 0.31);
export const tin = new M(0x96a1a7, 0.32);
export const dark = new M(0x25292c, 0.25);
export const iron = new M(0x343435, 0.38);
export const lamp = new M(0xffefca, 1.35);
export const stone = new M(0xaba292, 0.0214);
export const clear = new M(0xb3c2c7, -6);
export const west = (x, y, draw) => place(new V(x, y), new V(0, -1), draw);
export const east = (x, y, draw) => place(new V(x, y), Y, draw);
export const north = (x, y, draw) => place(new V(x, y), new V(-1, 0), draw);
export const south = (x, y, draw) => place(new V(x, y), X, draw);

export function segment(a, b, draw) {
  const start = new V(...a),
    line = new V(...b).sub(start);
  place(start, line.unit(), () => draw(line.len()));
}

// The residences have drawn drapes, some books and shaded lamps.
// Keep the alcoves and the two angled faces of each bay self-contained.
function study(f, y, depth, seed) {
  const { x, r, low, z, rise } = f;
  const key = (seed * 7 + 13) % 17;
  if (key === 3 || (z > 4.1 && rise > 0.65)) {
    room(f, seed, y, depth, 'library');
    return;
  }
  if (key === 0 || key === 4) {
    room(f, seed, y, depth, 'study');
    return;
  }
  const a = x - r - 0.051,
    b = x + r + 0.051;
  const dim = new M(key % 2 ? 0x625148 : 0x50423d, 0.0214);
  const wall = new M(key % 3 ? 0x897563 : 0xb1936e, key % 5 < 2 ? -1.421 : 0.0214);
  const floor = Math.max(0.13, low - 0.767),
    cap = z + rise + 0.11,
    d = y + depth;
  const run = new V(b - a, 0),
    back = new V(0, depth),
    height = new V(0, 0, cap - floor);
  face(new V(a, y, floor), run, back, walnut);
  face(new V(a, y, cap), back, run, stone);
  face(new V(a, y, floor), back, height, dim);
  face(new V(b, y, floor), height, back, dim);
  panel(a, b, d, floor, cap, wall);
  const shelf = floor + 0.871;
  const width = (key % 3 === 1 ? 0.68 : 0.21) * r;
  for (const side of sides) {
    const edge = x + side * r;
    const seam = edge - side * width;
    const curtain = new M(key % 4 === 1 ? 0xae9172 : key % 4 === 2 ? 0x724e43 : 0xaeab9d, 0.141);
    const fold = new M(key % 4 === 1 ? 0x928067 : key % 4 === 2 ? 0x603e38 : 0x8a887b, 0.14);
    for (let i = 0; i < 4; i++) {
      const l = edge + ((seam - edge) * i) / 4,
        q = edge + ((seam - edge) * (i + 1)) / 4;
      panel(Math.min(l, q), Math.max(l, q), y + 0.15 - (i % 2) * 0.035, low - 0.021, z, i % 2 ? fold : curtain);
    }
  }
  if (key % 4 === 1) {
    panel(a, b, d - 0.012, shelf + 0.401, cap - 0.079, walnut);
    panel(a + 0.106, b - 0.106, d - 0.018, shelf + 0.516, cap - 0.178, dim);
    return;
  }
  B(a + 0.051, d - 0.619, shelf - 0.066, b - 0.054, d - 0.108, shelf, walnut);
  B(a + 0.109, d - 0.421, floor, b - 0.108, d - 0.137, shelf - 0.035, shadow);
  if (key % 3 === 0) {
    for (let j = 0; j < 4; j++) {
      const l = x - r * 0.512 + j * r * 0.229;
      B(
        l,
        d - 0.426,
        shelf,
        l + r * 0.205,
        d - 0.231,
        shelf + 0.198 + (j % 3) * 0.041,
        [sill, walnut, lead, linen][j],
      );
    }
  } else if (cap - shelf > 0.821 && r > 0.362) {
    const l = x + (key % 2 ? 0.19 : -0.22) * r;
    B(l - 0.019, d - 0.454, shelf, l + 0.023, d - 0.414, shelf + 0.463, sandstone);
    rod(
      new V(l, d - 0.434, shelf + 0.406),
      new V(l, d - 0.434, shelf + 0.615),
      0.15,
      key % 5 < 2 ? lamp : linen,
      6,
      0.098,
    );
  }
}

// Glazing and joinery sit behind a real opening. Keep the coloured
// transoms distinct from the stone hood and the copper drip across it.
export function hung(f, seed, timber = walnut, trim = sandstone, columns = 1, y = 0, depth = 1.87) {
  const { x, r, z, low, rise, pointed } = f;
  const back = y + 0.248;
  surround(f, 0.124, trim, y, 0.255);
  study(f, back + 0.005, depth, seed);
  pane(f, back, clear);
  const transom = z - (z - low) * (columns > 1 ? 0.39 : 0.324);
  joinery(f, back, columns, trim, timber, transom, seed);
  for (let i = 0; i <= columns; i++) {
    const a = x - r + (2 * i * r) / columns;
    B(a - 0.041, back - 0.074, low, a + 0.041, back, z, timber);
    if (i && columns > 1) {
      const u = a - r / columns;
      panel(u - 0.012, u + 0.012, back - 0.04, transom, z, timber);
    }
  }
  for (const h of [low, transom, z]) B(x - r, back - 0.084, h - 0.034, x + r, back, h + 0.034, timber);
  if (rise) {
    arch(x, back - 0.077, z, r - 0.037, rise - 0.037, 0.039, 0.077, timber, pointed, 16);
    if (rise > 0.34 && !pointed) {
      for (let i = 1; i < 5; i++) {
        const a = (Math.PI * i) / 5;
        stroke(x, back - 0.065, z, x + r * Math.cos(a), z + rise * Math.sin(a), 0.026, timber);
      }
    }
  }
}

export function range(w, h, paint, lights, seed, timber, trim, cols, bottom = -0.16) {
  skin(0, w, bottom, h, paint, lights);
  for (const f of lights) hung(f, seed++, timber, trim, cols);
}

// Gabled roof: both pitched planes, end bargeboards, underside and
// gutters are actual profiles. The ridge runs from the front to the back.
export function gable(cx, r, a, b, h, peak, paint = slate, edge = shadow, seam = 0.55, hip = 0) {
  const rise = peak - h;
  const left = new V(cx - r, a, h);
  const right = new V(cx + r, a, h);
  const ridge = new V(cx, a, peak);
  const t = new V(0, b - a);
  const drop = new V(0, 0, -0.17);
  const far = (p) => p.add(t).sub(new V(0, p === ridge ? hip : 0, 0));
  const slope = (u, v) => {
    quad(u, v, far(v), far(u), paint);
    quad(u.add(drop), far(u).add(drop), far(v).add(drop), v.add(drop), edge);
    quad(u, u.add(drop), v.add(drop), v, edge);
    if (!hip) quad(far(v), far(v).add(drop), far(u).add(drop), far(u), edge);
  };
  if (paint === slate) foldedSlate(cx, r, a, b, h, peak, hip);
  slope(left, ridge);
  slope(ridge, right);
  if (hip) {
    const tip = far(ridge),
      l = far(left),
      q = far(right);
    quad(q, l, tip, tip, paint);
    quad(l.add(drop), q.add(drop), tip.add(drop), tip.add(drop), edge);
    quad(l, q, q.add(drop), l.add(drop), edge);
    for (const u of [l, q]) {
      const line = tip.sub(u);
      rod(u, tip, 0.081, lead, 6);
      for (let i = 1; i < 15; i++)
        rod(u.add(line.scale(i / 15)), u.add(line.scale(i / 15 + 0.006)), 0.093, edge, 6);
    }
  }
  for (const s of sides) {
    const x = cx + s * r;
    B(x - 0.063, a, h - 0.172, x + 0.063, b, h + 0.01, edge);
    if (seam && paint !== slate) {
      for (let z = h + seam; z < peak - 0.089; z += seam) {
        const p = new V(cx + s * r * (1 - (z - h) / rise), a, z + 0.012);
        const q = p.add(new V(-s * 0.025, 0, (0.025 * rise) / r));
        if (s < 0) quad(p, q, q.add(t), p.add(t), edge);
        else quad(q, p, p.add(t), q.add(t), edge);
      }
    }
  }
  B(cx - 0.092, a - 0.017, peak - 0.109, cx + 0.092, b - hip + 0.017, peak + 0.044, edge);
}

export function triangle(cx, r, y, z, high, paint) {
  const p = new V(cx, y, high);
  quad(new V(cx - r, y, z), new V(cx + r, y, z), p, p, paint);
}

export function apron(a, b, c, d, z, pitch, paint = stone) {
  B(a, b, 0.067, c, d, z, paint);
  const joint = new M(0x706d68, 0.0214);
  for (let x = a + pitch; x < c; x += pitch) face(new V(x, b, z + 0.005), X.scale(0.012), Y.scale(d - b), joint);
  for (let y = b + pitch; y < d; y += pitch) face(new V(a, y, z + 0.005), X.scale(c - a), Y.scale(0.012), joint);
}

export function glowBar(x, y, z, length) {
  B(x, y, z - 0.05, x + length, y + 0.079, z, lamp);
}
