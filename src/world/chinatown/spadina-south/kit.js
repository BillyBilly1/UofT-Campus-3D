import {extra} from '../downtown/letters.js';
import { ShapeUtils, Vector2 } from 'three';
import { cuts } from '../../campus/buildings/bloor-annex/shop-cuts.js';
import { characters } from './characters.js';
import { M } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { X, Y, Z } from '../../../simulation/chinatown/coordinates.js';
import { B, face, quad, pole, rod } from '../core/geometry.js';
import { glazing } from '../buildings/interiors.js';
import { litSection as section, lamp } from '../streets/furnishings/lighting.js';
export { M, V, X, Y, Z, B, face, quad, pole, rod, section, lamp };
export const bronze = new M(0x725736, 0.413),
  iron = new M(0x28282a, 0.321),
  zinc = new M(0x898782, 0.46),
  tin = new M(0xb0afab, 0.48),
  cream = new M(0xe1d6c0, 0.0212),
  cast = new M(0xb4aca0, 0.0214),
  oak = new M(0x945e39, 0.0218),
  slate = new M(0x464441, 0.27),
  copper = new M(0x5a8074, 0.4),
  daylight = new M(0xffe7ba, 1.52),
  red = new M(0xa63429, 0.16),
  glass = glazing(),
  windowGlass = glazing(-7),
  balconyGlass = glazing(-8);
export const v = (x, y, z = 0) => new V(x, y, z);
export const panel = (l, r, y, b, t, m) => {
  if (r > l && t > b) face(v(l, y, b), X.scale(r - l), Z.scale(t - b), m);
};
export const roofPanel = (l, r, y, d, z, m) => face(v(l, y, z), X.scale(r - l), Y.scale(d - y), m);
export function roundel(x, y, z, r, m, n = 18, rx = r) {
  const at = (i) => v(x + rx * Math.cos((i * Math.PI * 2) / n), y, z + r * Math.sin((i * Math.PI * 2) / n));
  const a = v(x, y, z);
  for (let i = 0; i < n; i++) quad(a, at(i), at(i + 1), at(i + 1), m);
}

// Both Roman and Han runs are extruded geometry. Reuse the Bloor outlines
// without instantiating Campus materials or its survey/scene dependencies.
const glyphs = new Map();
function han(c) {
  if (glyphs.has(c)) return glyphs.get(c);
  const glyph = [1000];
  for (const loops of characters[c]??extra[c]) {
    const rings = loops.map((loop) => loop.map((p) => new Vector2(...p)));
    const indices = ShapeUtils.triangulateShape(rings[0], rings.slice(1)).flat();
    let last = 0;
    glyph.push([rings.flat().flatMap((p) => [p.x, p.y]), indices, rings.map((a) => (last += a.length))]);
  }
  glyphs.set(c, glyph);
  return glyph;
}
export function letters(s, x, y, z, w, h, m, index = 1, depth = 0) {
  if (!s) return;
  let l = Infinity,
    b = Infinity,
    r = -Infinity,
    t = -Infinity,
    u = 0;
  const parts = [];
  for (const c of s) {
    const [step, ...shapes] = cuts[index][c] ?? han(c);
    for (const [q, indices, ends] of shapes) {
      parts.push([q, indices, ends, u]);
      for (let k = 0; k < q.length; k += 2) {
        l = Math.min(l, u + q[k]);
        r = Math.max(r, u + q[k]);
        b = Math.min(b, q[k + 1]);
        t = Math.max(t, q[k + 1]);
      }
    }
    u += step;
  }
  if (!parts.length) return;
  const dx = Math.min(w / (r - l), (h * 1.28) / (t - b)),
    dz = Math.min(h / (t - b), dx * 1.5);
  for (const [q, idx, ends, u] of parts) {
    const front = [];
    for (let j = 0; j < q.length; j += 2)
      front.push(v(x + (q[j] + u - (l + r) / 2) * dx, y, z + (q[j + 1] - (b + t) / 2) * dz));
    for (let j = 0; j < idx.length; j += 3) {
      const a = front[idx[j]],
        b = front[idx[j + 1]],
        c = front[idx[j + 2]];
      if ((b.x - a.x) * (c.z - a.z) > (c.x - a.x) * (b.z - a.z)) quad(a, b, c, c, m);
      else quad(a, c, b, b, m);
    }
    if (!depth) continue;
    const d = Y.scale(depth);
    let start = 0;
    for (const end of ends) {
      for (let i = start; i < end; i++) {
        const a = front[i],
          b = front[i + 1 === end ? start : i + 1];
        quad(a, b, b.add(d), a.add(d), m);
      }
      start = end;
    }
  }
}
