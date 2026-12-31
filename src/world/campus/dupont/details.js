// A single reveal is shared by street and courtyard elevations. The glass
// sits behind the masonry aperture, with returns, sill and a separate room.
import {
  B,
  M,
  v,
  quad,
  tri,
  panel,
  rod,
  Y,
  lights,
  pair,
  cream,
  ink,
  iron,
  chalk,
} from '../buildings/axis-north/fabric.js';
export const strawberry = new M(0xad5334, 0.0215),
  plum = new M(0x784037, 0.0215),
  ochre = new M(0xb28359, 0.0215),
  sandBrick = new M(0xb9a78d, 0.0215),
  coal = new M(0x454646, 0.0219),
  shale = new M(0x4f4c49, 0.24),
  olive = new M(0x465b46, 0.31),
  roof = new M(0x60524a, 0.23),
  limestone = new M(0xc3b6a1, 0.0216),
  turf = new M(0x76834f, 0.0217),
  tar = new M(0x655f5d, 0.0213),
  stucco = new M(0xbdb4a1, 0.0214);

export function lightwell(a, b, bottom, top, wall, w, sill, head, frame = cream, bars = 1, detail = 1, depth) {
  const x = (a + b) / 2,
    r = Math.min(w * 0.5, (b - a) * 0.425),
    l = x - r,
    u = x + r;
  panel(a, l, 0, bottom, top, wall);
  panel(u, b, 0, bottom, top, wall);
  panel(l, u, 0, bottom, sill, wall);
  panel(l, u, 0, head, top, wall);
  lights(l, u, sill, head, bars, frame, 0, depth ?? Math.min(1.26, r * 1.55));
  if (!detail) {
    panel(l, u, 0.065, (head + sill) / 2 - 0.027, (head + sill) / 2 + 0.03, frame);
    return;
  }
  for (const d of [l, u]) panel(d - 0.041, d + 0.041, 0.069, sill, head, frame);
  for (const z of [sill + 0.035, head - 0.037, sill + (head - sill) * 0.52])
    panel(l, u, 0.06, z - 0.034, z + 0.034, frame);
  B(l - 0.089, -0.134, sill - 0.122, u + 0.089, 0.19, sill, limestone);
  if (detail === 2) {
    B(l - 0.13, -0.076, head, u + 0.13, 0.013, head + 0.191, frame);
    for (const q of pair)
      B(x + q * (r + 0.062) - 0.052, -0.048, sill, x + q * (r + 0.062) + 0.052, 0.061, head, frame);
  }
}
export function stack(x, y, h, wall, w = 0.78) {
  B(x - w / 2, y - 0.296, h - 2.865, x + w / 2, y + 0.296, h, wall);
  B(x - w / 2 - 0.058, y - 0.328, h - 0.286, x + w / 2 + 0.058, y + 0.33, h - 0.173, wall);
  B(x - w / 2 - 0.075, y - 0.36, h - 0.082, x + w / 2 + 0.075, y + 0.36, h + 0.052, limestone);
  for (const q of pair) {
    B(
      x + q * w * 0.226 - 0.132,
      y - 0.14,
      h + 0.05,
      x + q * w * 0.226 + 0.132,
      y + 0.14,
      h + 0.295,
      strawberry,
    );
    B(x + q * w * 0.226 - 0.096, y - 0.096, h + 0.296, x + q * w * 0.226 + 0.096, y + 0.096, h + 0.3, ink);
  }
}
// Cross gable with its own side cheeks, bargeboards and paired sash.
export function dormer(x, y, z, w, h, m, frame = chalk, skin = shale, d = 1.83) {
  const l = x - w / 2,
    r = x + w / 2,
    t = z + h * 0.7;
  for (const u of [l, r]) {
    tri(v(u, y, z), v(u, y + d, t), v(u, y, t), m);
    const p = v(u, y - 0.13, t),
      q = v(x, y - 0.13, z + h);
    quad(p, q, q.add(Y.scale(d + 0.19)), p.add(Y.scale(d + 0.19)), skin);
    rod(p, q, 0.071, frame, 4);
  }
  tri(v(l, y, t), v(r, y, t), v(x, y, z + h), m);
  panel(l, r, y, z, z + 0.119, frame);
  for (const u of [l, r]) panel(u - 0.064, u + 0.064, y, z + 0.12, t, frame);
  lights(l + 0.047, r - 0.047, z + 0.12, t, 2, frame, y, 0.59);
  B(l - 0.038, y - 0.061, t - 0.065, r + 0.038, y + 0.064, t + 0.052, frame);
  B(l - 0.063, y - 0.101, z - 0.079, r + 0.063, y + 0.081, z + 0.07, frame);
}
export function rear(w, h, m, levels = 2, base = 0.11) {
  const count = Math.max(1, Math.floor(w / 3.56));
  if (w < 3.22 || h - base < 2.3) {
    panel(0, w, 0, base, h, m);
    return;
  }
  for (let i = 0; i < levels; i++) {
    const z = base + ((h - base) * i) / levels,
      dh = (h - base) / levels;
    for (let j = 0; j < count; j++)
      lightwell(
        (w * j) / count,
        (w * (j + 1)) / count,
        z,
        z + dh,
        m,
        1.22,
        z + dh * 0.32,
        z + dh * 0.79,
        iron,
        1,
        0,
      );
  }
}
