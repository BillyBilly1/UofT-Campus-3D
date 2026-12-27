import { boardForm, exposedAggregate } from '../../../../engine/materials/masonry.js';
import { pours, bronzeWindow } from './formwork.js';
// Cast concrete and bronze framing common to the 1973 library complex.
// The outline runs clockwise. Positive offsets project towards the street.
import { M, V, Z, v, quad, rod, place, inscription, glazing, upperPane, charcoal, lamp } from '../bloor/detail.js';
import { Front } from '../context-skin.js';
import { cityscapeRoof } from '../context.js';
import { reveal } from '../reveals.js';

export { M, V, Z, v, quad, rod, glazing, upperPane, charcoal, lamp, reveal };
export { group } from '../../../../engine/geometry/context.js';
export { B, tile } from '../../core/geometry.js';
export const stone = new M(0xb5b0a8, boardForm),
  warm = new M(0xc1bdb3, boardForm),
  pebbles = new M(0x83817e, exposedAggregate),
  grout = new M(0x67635e, boardForm),
  sill = new M(0xcdc8bf, boardForm),
  deck = new M(0x737574, 0.0213),
  black = new M(0x292a2c, 0.23),
  zinc = new M(0x939793, 0.43),
  bronze = new M(0x3c3836, 0.38),
  shade = new M(0x34393a, 0.14);
export const wall = (a, b) => new Front(v(...a), v(...b));
export const rect = (x, y, r, t) => [
  [x, y],
  [x, t],
  [r, t],
  [r, y],
];
export const edges = (ring, fn) => ring.forEach((p, i) => fn(wall(p, ring[(i + 1) % ring.length]), i));
export const lid = (ring, h, m = deck, under = false) =>
  cityscapeRoof(
    ring.map((p) => v(...p)),
    h,
    m,
    under,
  );

export function closed(ring, z, h, m = stone, cap = deck, soffit = false) {
  edges(ring, (f) => f.panel(0, f.width, z, h, 0, m));
  lid(ring, h, cap);
  if (soffit) lid(ring, z, m, true);
}

// Two rings with matching corners. The flare is solid even from below.
export function taper(a, b, z, h, m, flutes = 0) {
  a.forEach((p, i) => {
    const j = (i + 1) % a.length;
    const A = v(...a[j], z),
      D = v(...a[i], z),
      B = v(...b[j], h),
      C = v(...b[i], h);
    quad(A, D, C, B, m);
    if (!flutes) return;
    const step = Math.max(1, Math.round(A.sub(D).len() / flutes));
    let n = D.sub(A).cross(B.sub(A)).unit().scale(0.014);
    for (let k = 1; k < step; k++) {
      const q = (t) => A.add(D.sub(A).scale(t)).add(n),
        r = (t) => B.add(C.sub(B).scale(t)).add(n);
      quad(q((k - 0.08) / step), q((k + 0.08) / step), r((k + 0.08) / step), r((k - 0.08) / step), grout);
    }
  });
}

export function sign(f, word, x, z, w, h, d, m = black) {
  place(f.at(x, z, d), f.u.scale(-1), () => inscription(word, -w / 2, 0, 0, w, h, m));
}

// Board-form joints wrap adjoining faces at a common elevation. A separate
// pale bottom edge catches low-angle light on the deep horizontal rebates.
export function bands(f, a, b, z, h, d = 0, pitch = 0.83) {
  pours(f, a, b, z, h, d, pitch, b-a>1.03 && h-z>1.41);
}
export function pier(f, a, b, z, h, d = 0.46, mat = stone, back = -0.29) {
  f.ledge(a, b, z, h, back, d, mat);
  bands(f, a, b, z, h, d);
}
export function curtain(f, a, b, z, h, divisions, plane = -0.22, depth = 2.2, options = {}) {
  const { frame = bronze, split = 0.68, light = true, tint = 0x353c40 } = options;
  reveal(f, a, b, z, h, {
    frame,
    divisions,
    transom: 0,
    blind: false,
    depth,
    plane,
    tint,
    sill: false,
    glass: glazing(z < 6 ? -6 : upperPane),
  });
  const dx = (b - a) / divisions;
  for (let i = 0; i <= divisions; i++) {
    const x = a + dx * i;
    f.ledge(Math.max(a, x - 0.038), Math.min(b, x + 0.038), z, h, plane + 0.03, plane + 0.115, frame);
  }
  for (const t of split ? [z + 0.045, z + (h - z) * split, h - 0.045] : [z + 0.045, h - 0.045])
    f.ledge(a, b, t - 0.043, t + 0.043, plane + 0.034, plane + 0.121, frame);
  bronzeWindow(f, a, b, z, h, plane, divisions, frame);
  if (light && depth > 1) {
    // Recessed, lit acoustic panels inside the opening. Kept behind the
    // glass, so that the side and sill reveals remain visible at night.
    if (h - z > 2.6) {
      const lining = new M(0x81776b, -1.24);
      f.panel(a + 0.128, b - 0.128, z + 0.191, h - 0.29, plane - depth + 0.04, lining);
      const n = Math.max(1, Math.round((b - a) / 1.86));
      for (let i = 1; i < n; i++) {
        const x = a + ((b - a) * i) / n;
        f.ledge(x - 0.035, x + 0.035, z + 0.154, h - 0.26, plane - depth + 0.021, plane - depth + 0.186, bronze);
      }
    }
    f.ledge(a + 0.16, b - 0.16, h - 0.31, h - 0.25, plane - depth + 0.34, plane - depth + 0.49, lamp);
    f.ledge(a + 0.08, b - 0.08, z, z + 0.14, plane - depth, plane - 0.06, pebbles);
  }
}
export function entry(f, c, z, w = 3.52, top = z + 3.51, word = '', plane = -0.15) {
  const a = c - w / 2,
    b = c + w / 2;
  curtain(f, a, b, z, top, 4, plane, 3.41, { split: 2.46 / (top - z), tint: 0x494238 });
  for (const s of [-1, 1]) {
    const x = c + s * 0.137;
    rod(f.at(x, z + 0.79, plane + 0.24), f.at(x, z + 1.49, plane + 0.24), 0.027, zinc, 7);
    for (const t of [0.84, 1.44]) rod(f.at(x, z + t, plane + 0.08), f.at(x, z + t, plane + 0.24), 0.023, zinc, 6);
    f.ledge(x - 0.045, x + 0.045, z + 0.43, z + 1.68, plane + 0.02, plane + 0.09, bronze);
    const jamb = c + s*w*0.25;
    for (const h of [z+0.245, z+1.198, z+2.181]) {
      rod(f.at(jamb,h,plane+0.153),f.at(jamb,h+0.144,plane+0.153),0.022,zinc,7);
      f.ledge(jamb-0.064,jamb+0.064,h+0.017,h+0.125,plane+0.084,plane+0.13,bronze);
    }
    const mid = c + s*w*0.125;
    f.ledge(mid-0.141,mid+0.141,z+2.317,z+2.407,plane+0.049,plane+0.173,black);
    rod(f.at(mid,z+2.373,plane+0.155),f.at(jamb,z+2.445,plane+0.123),0.013,zinc,5);
    f.ledge(mid-w*0.117,mid+w*0.117,z+0.168,z+0.298,plane+0.013,plane+0.038,zinc);
  }
  f.ledge(a, b, z, z + 0.16, plane, plane + 0.139, zinc);
  f.ledge(a - 0.14, b + 0.14, z - 0.091, z + 0.006, -1.2, 0.78, pebbles);
  if (word) {
    f.ledge(a - 0.11, b + 0.11, top, top + 0.65, plane - 0.12, 0.1, stone);
    sign(f, word, c, top + 0.21, w * 0.9, 0.226, 0.117);
  }
}

// Black baffles and warm rectangular luminaires are visible from the
// entrance and the galleries. A low oak seat leaves the door line free.
const oak = new M(0x885534, 0.0218),
  terrazzo = new M(0x958779, 0.0213);
export function foyer(f, a, b, z, h, plane, depth, seat = false) {
  if (b - a < 1.3) return;
  const rear = plane - depth;
  f.ledge(a + 0.06, b - 0.06, z + 0.126, z + 0.153, rear + 0.03, plane - 0.062, terrazzo);
  for (let t = a + 0.173; t < b - 0.109; t += 0.211)
    f.ledge(t, t + 0.072, h - 0.162, h - 0.065, rear + 0.137, plane - 0.057, black);
  for (let x = a + 0.7; x + 0.43 < b; x += 1.635) {
    f.ledge(x - 0.202, x + 0.202, h - 0.222, h - 0.15, rear + 0.693, plane - 0.412, lamp);
    f.ledge(x - 0.165, x + 0.165, h - 0.156, h - 0.093, rear + 0.68, plane - 0.39, zinc);
  }
  if (seat) {
    const x = (a + b) * 0.5,
      l = x - Math.min(1.36, (b - a) * 0.38),
      r = 2 * x - l;
    for (const k of [l, r - 0.133]) f.ledge(k, k + 0.133, z + 0.15, z + 0.49, plane - 1.297, plane - 0.808, oak);
    f.ledge(l - 0.03, r + 0.03, z + 0.489, z + 0.62, plane - 1.33, plane - 0.774, oak);
    for (const t of [l + 0.241, r - 0.239])
      f.ledge(t, t + 0.011, z + 0.605, z + 0.628, plane - 1.311, plane - 0.79, grout);
  }
}

export function libraryVestibule(f, l, r, z, top, plane) {
  foyer(f, l, r, z, top, plane, 3.41);
  const c = (l + r) * 0.5;
  const rear = plane - 2.77;
  const a = c - 0.991,
    b = c + 0.991;
  for (const [x, y] of [
    [l + 0.079, a],
    [b, r - 0.079],
  ]) {
    f.ledge(x, y, z + 0.15, top - 0.18, rear - 0.24, rear, oak);
    if (y - x > 0.46) {
      f.ledge(x + 0.119, y - 0.119, z + 0.968, z + 1.873, rear, rear + 0.052, bronze);
      f.panel(x + 0.152, y - 0.152, z + 1.004, z + 1.838, rear + 0.061, sill);
      for (let j = 0; j < 5; j++)
        f.panel(x + 0.217, y - 0.217, z + 1.21 + j * 0.121, z + 1.24 + j * 0.121, rear + 0.073, pebbles);
    }
  }
  for (const x of [a, c, b]) f.ledge(x - 0.037, x + 0.037, z + 0.15, top - 0.18, rear - 0.06, rear + 0.093, black);
  f.panel(a, b, z + 0.157, top - 0.17, rear, glazing(-6));
  f.ledge(a, b, z + 0.997, z + 1.072, rear - 0.052, rear + 0.085, black);
  for (const x of [l + (r - l) * 0.375, l + (r - l) * 0.625]) {
    f.ledge(x - (r - l) * 0.112, x + (r - l) * 0.112, z + 0.968, z + 1.04, plane + 0.041, plane + 0.127, bronze);
    f.panel(x - 0.112, x + 0.112, z + 1.417, z + 1.684, plane + 0.061, warm);
    f.panel(x - 0.08, x + 0.08, z + 1.501, z + 1.547, plane + 0.068, black);
  }
}
