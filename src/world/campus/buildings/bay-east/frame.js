// Exposed edges start at the roof below, including within a single tower.
// Keep the window headers aligned across the different heights of each wing.
import { M, metal, pale, reveal, ash, flat } from '../park-east/common.js';
export * from '../park-east/common.js';
export const porcelain = new M(0xe1dfd3, 0.0216),
  charcoal = new M(0x32363e, 0.39),
  blue = new M(0x4e647d, -6),
  clear = new M(0x608182, -6),
  smoked = new M(0x33444f, -6),
  ice = new M(0x83a1a3, -6),
  graphite = new M(0x585e64, 0.34);
export function storeys(z, h, base, dy, fn) {
  if (z >= h) return;
  let i = Math.floor((z - base + 0.031) / dy);
  while (z < h - 0.002) {
    const next = Math.min(h, base + (i + 1) * dy);
    if (next > z + 0.001) fn(z, next, i);
    z = next;
    i++;
  }
}
export function windowRun(f, a, b, lo, hi, glass, frame = metal, pitch = 1.57, depth = 0.136, transom = 0) {
  if (b - a < 0.069 || hi - lo < 0.04) {
    f.panel(a, b, lo, hi, 0, frame);
    return;
  }
  reveal(f, a, b, lo, hi, {
    glass,
    frame,
    divisions: Math.max(1, Math.round((b - a) / pitch)),
    depth: 1.67,
    plane: -depth,
    transom,
    blind: false,
    sill: false,
    tint: 0x404a53,
  });
}
export function equipment(f, z, h, m = ash) {
  f.panel(0, f.width, z, h, 0, m);
  if (f.width > 3.2 && h - z > 1.2) {
    f.panel(0.48, f.width - 0.48, z + 0.38, h - 0.35, 0.029, metal);
    for (let k = z + 0.51; k < h - 0.39; k += 0.24) f.panel(0.48, f.width - 0.48, k, k + 0.088, 0.06, graphite);
  }
  flat(f, h, pale);
}
