import {pullStandOff,pullRadius} from './plan.js';
// All components use the native Campus matrix stack, including lights.
// +Y goes into the room, and the east wall faces the opposite way in plan.
import { ShapeUtils, Vector2 } from 'three';
import {
  v,
  M,
  B,
  tri,
  quad,
  panel,
  rod,
  X,
  Y,
  Z,
  face,
  cream,
  ink,
  iron,
  brass,
  zinc,
  glazing,
} from '../buildings/axis-north/fabric.js';
import { typeLine } from '../buildings/bloor-annex/shop-type.js';
import { cuts } from '../buildings/bloor-annex/shop-cuts.js';
import { han } from './glyphs.js';
export * from '../buildings/axis-north/fabric.js';

function palette(map, d) {
  return Object.fromEntries(Object.entries(map).map(([name, c]) => [name, new M(c, d)]));
}
export const wall = palette(
  {
    ox: 0x7e3c35,
    brick: 0x9e493b,
    rust: 0x964f40,
    red: 0xa85540,
    warm: 0xb96646,
    scarlet: 0x924535,
    clay: 0xab5342,
    honey: 0xbf6d40,
    brown: 0x6e4035,
    plum: 0x71433f,
    cream: 0xc8b79a,
    rose: 0xae6c5d,
    gold: 0xbc8e5b,
    grey: 0x979593,
    ink: 0x3a3940,
    sand: 0xc69560,
    pale: 0xc1b7a2,
  },
  0.0215,
);
export const paint = palette(
  {
    black: 0x181820,
    ink: 0x272730,
    red: 0xb72120,
    scarlet: 0x9f221e,
    wine: 0x8f1d23,
    maroon: 0x6e2028,
    rose: 0xe59292,
    mango: 0xe9a732,
    yellow: 0xf4bb29,
    gold: 0xe2b95d,
    orange: 0xe8671b,
    bronze: 0x6b533a,
    bottle: 0x1a523d,
    leaf: 0x005247,
    green: 0x137042,
    lime: 0xc7ce43,
    aqua: 0x007b82,
    sky: 0x73b2c6,
    blue: 0x1c477d,
    indigo: 0x27315d,
    violet: 0x634578,
    spruce: 0x355342,
    charcoal: 0x383536,
    gray: 0x998d7f,
    ivory: 0xe0d7bb,
    cream: 0xe3d8c6,
    white: 0xf0efe9,
  },
  0.28,
);
export const lit = palette(
  {
    white: 0xfff6db,
    gold: 0xffce61,
    yellow: 0xffdb66,
    red: 0xe03c24,
    mint: 0x65e09a,
    blue: 0x78d8fc,
    rose: 0xff8177,
  },
  1.15,
);
export const maple = new M(0x925133, 0.0218),
  fir = new M(0x5c3625, 0.0218),
  enamel = new M(0xcbc4b6, 0.49),
  sandstone = new M(0xb8a48b, 0.0216),
  limestone = new M(0xcabda5, 0.0216),
  mortar = new M(0x856d5e, 0.0216),
  turf = new M(0x697842, 0.0217),
  roof = new M(0x65594f, 0.217),
  tar = new M(0x564f49, 0.0213),
  shadow = new M(0x292427, 0.37913),
  satin = new M(0x959b9b, 0.48),
  deep = new M(0x3f3938, 0.37915),
  glow = new M(0xe7d89c, 1.02),
  glass = glazing(),
  outerGlass = glazing(-8);

export function line(s, x, y, z, w, h, m, style = 1, depth = 0, slant = 0) {
  if (!s) return;
  const text = s.replaceAll("'", '’').replaceAll('–', '-');
  if (![...text].every((c) => cuts[style][c])) style = 1;
  const width = Math.min(w, Math.max(h * 0.39, text.length * h * (style === 1 ? 0.82 : 0.73)));
  typeLine(text, x, y, z, width, h, m, style, depth, m, slant);
}
const cache = new Map();
function outlines(c) {
  if (!cache.has(c)) {
    const glyph = han[c];
    if (!glyph) throw Error('Missing contour for ' + c);
    cache.set(
      c,
      glyph.map((loops) => {
        const rings = loops.map((path) => path.map((p) => new Vector2(...p)));
        return [rings.flat(), ShapeUtils.triangulateShape(rings[0], rings.slice(1))];
      }),
    );
  }
  return cache.get(c);
}
export function chinese(s, x, y, z, w, h, m, vertical = false) {
  const k = Math.min(vertical ? w : h, ((vertical ? h : w) / s.length) * 0.94),
    gap = k * 1.044;
  for (let i = 0; i < s.length; i++) {
    const d = gap * (i - (s.length - 1) * 0.5);
    for (const [shape, indices] of outlines(s[i])) {
      const p = shape.map((q) =>
        v(
          x + (vertical ? 0 : d) + k * (q.x * 0.001 - 0.5),
          y,
          z - (vertical ? d : 0) + k * (q.y * 0.001 - 0.378),
        ),
      );
      for (const [a, b, c] of indices) tri(p[a], p[b], p[c], m);
    }
  }
}
export function ellipse(x, y, z, w, h, m, n = 20) {
  const at = (i) =>
    v(x + w * 0.5 * Math.cos((i * 2 * Math.PI) / n), y, z + h * 0.5 * Math.sin((i * 2 * Math.PI) / n));
  for (let i = 0; i < n; i++) tri(v(x, y, z), at(i), at(i + 1), m);
}
export function arc(x, y, z, w, h, r, m, n = 16, lo = 0, hi = Math.PI) {
  const at = (i) =>
    v(x + w * Math.cos(lo + ((hi - lo) * i) / n), y, z + h * Math.sin(lo + ((hi - lo) * i) / n));
  for (let i = 0; i < n; i++) tube(at(i), at(i + 1), r, m, 5);
}
export function ring(x, y, z, w, h, m, cut = 0.09, n = 16) {
  const p = (i, t) =>
    v(x + (w - t) * Math.cos((i * 2 * Math.PI) / n), y, z + (h - t) * Math.sin((i * 2 * Math.PI) / n));
  for (let i = 0; i < n; i++) quad(p(i, 0), p(i + 1, 0), p(i + 1, cut), p(i, cut), m);
}
export function pipe(x, y, z, t, r, m, sides = 7) {
  rod(v(x, y, z), v(x, y, t), r, m, sides);
}
// +Y is in the room. A soffit faces down, a tread faces up.
// The exposed riser of a descending stair faces back up the flight
// from the landing. Its outward normal is +Y, opposite to a storefront.
export function lowerRiser(l,r,y,z,t,m){
  face(v(l,y,z),Z.scale(t-z),X.scale(r-l),m);
}
export function under(a, b, y, d, z, m, down = false) {
  const width=X.scale(b-a), depth=Y.scale(d-y);
  face(v(a,y,z),down?depth:width,down?width:depth,m);
}
// An opening and a projecting stile have opposite exposed sides.
export function side(x, l, r, z, t, m, left = false) {
  const depth=Y.scale(r-l), height=Z.scale(t-z);
  face(v(x,l,z),left?height:depth,left?depth:height,m);
}
export function casing(a, b, y, z, t, m, u = 0.04) {
  panel(a, a + u, y, z, t, m);
  panel(b - u, b, y, z, t, m);
  panel(a + u, b - u, y, z, z + u, m);
  panel(a + u, b - u, y, t - u, t, m);
}
export function pull(x, y, z, metal = brass, w = 0.47) {
  const p = v(x, y - pullStandOff, z),
    q = v(x, y - pullStandOff, z + w);
  tube(p, q, pullRadius, metal, 7);
  for (const t of [p, q]) {
    tube(t, t.add(Y.scale(0.095)), 0.016, metal, 6);
    ellipse(t.x, y + 0.011, t.z, 0.068, 0.068, metal, 8);
  }
}
export function meter(x, y, z, skin = zinc) {
  B(x - 0.133, y - 0.096, z - 0.25, x + 0.13, y + 0.05, z + 0.092, skin);
  rod(v(x, y - 0.09, z), v(x, y - 0.17, z), 0.079, iron, 9);
  ellipse(x, y - 0.172, z, 0.121, 0.121, cream, 9);
  panel(x - 0.04, x + 0.04, y - 0.174, z - 0.017, z + 0.005, ink);
  for (const t of [x - 0.081, x + 0.074]) pipe(t, y - 0.036, 0.114, z - 0.246, 0.014, skin, 5);
}
export function flood(x, y, z, r = 0.135) {
  const lamp = v(x, y - 0.53, z - 0.1),
    a = v(x, y, z);
  B(x - 0.071, y - 0.06, z - 0.105, x + 0.071, y + 0.01, z + 0.111, iron);
  tube(a, lamp, 0.024, iron, 6);
  rod(lamp, lamp.add(v(0, 0.055, -0.07)), r, iron, 9);
  rod(lamp.add(v(0, 0.055, -0.07)), lamp.add(v(0, 0.066, -0.083)), r * 0.87, glow, 9);
}
export function ledge(a, b, d, z, h, m) {
  panel(a, b, -d, z, z + h, m);
  under(a, b, -d, 0.031, z, m, true);
  under(a, b, -d, 0.031, z + h, m);
  side(a, -d, 0.031, z, z + h, m, true);
  side(b, -d, 0.031, z, z + h, m);
}
export function shade(a, b, y, z, d, fall, m, trim, valance = 0.172) {
  quad(v(a, y, z), v(a, y - d, z - fall), v(b, y - d, z - fall), v(b, y, z), m);
  panel(a, b, y - d, z - fall - valance, z - fall, m);
  panel(a, b, y - d - 0.002, z - fall - valance, z - fall - valance + 0.026, trim);
  for (const x of [a, b]) {
    const p=v(x,y,z), q=v(x,y-d,z-fall), r=v(x,y,z-fall);
    if(x===a)tri(p,r,q,m);else tri(p,q,r,m);
    rod(v(x, y - 0.018, z - fall - 0.48), v(x, y - d + 0.037, z - fall - 0.059), 0.017, iron, 5);
  }
}

// Joinery whose ends are buried in the wall or in another rail. Model only
// the exposed front and returns. Both sides still cast the normal shadows.
export function stile(l, y, z, r, d, t, m) {
  panel(l, r, y, z, t, m);
  side(l, y, d, z, t, m, true);
  side(r, y, d, z, t, m);
}
export function rail(l, y, z, r, d, t, m) {
  panel(l, r, y, z, t, m);
  under(l, r, y, d, z, m, true);
  under(l, r, y, d, t, m);
}
export function tube(a, b, r, m, n = 6) {
  const axis = b.sub(a).unit(),
    u = axis.cross(Math.abs(axis.z) > 0.91 ? Y : Z).unit(),
    w = axis.cross(u);
  const p = (k) =>
    u.scale(r * Math.cos((k * Math.PI * 2) / n)).add(w.scale(r * Math.sin((k * Math.PI * 2) / n)));
  let c = p(0);
  for (let i = 1; i <= n; i++) {
    const d = p(i);
    quad(a.add(c), a.add(d), b.add(d), b.add(c), m);
    c = d;
  }
}
// Large plates must stay in the ordinary city cells, including the full
// 97-metre College row. Long triangles would otherwise enter the shared pack.
export function roofPlate(r, z, m, flip = false, opening = []) {
  const points = r.map(([x, y]) => new Vector2(x, y));
  const cut = (a, b, c) => {
    const ab = a.sub(b).len(),
      bc = b.sub(c).len(),
      ca = c.sub(a).len();
    if (Math.max(ab, bc, ca) < 32) return tri(a, b, c, m);
    if (bc >= ab && bc >= ca) [a, b, c] = [b, c, a];
    else if (ca >= ab && ca >= bc) [a, b, c] = [c, a, b];
    const middle = a.add(b).scale(0.5);
    cut(a, middle, c);
    cut(middle, b, c);
  };
  const holes = opening.length ? [opening.map(([x, y]) => new Vector2(x, y))] : [];
  const verts = opening.length ? r.concat(opening) : r;
  for (const [a, b, c] of ShapeUtils.triangulateShape(points, holes))
    cut(v(...verts[a], z), v(...verts[flip ? c : b], z), v(...verts[flip ? b : c], z));
}
