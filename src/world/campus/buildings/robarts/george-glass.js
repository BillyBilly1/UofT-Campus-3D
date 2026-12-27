import { M } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { B, rod, face } from '../../core/geometry.js';
import { panel, sides } from '../circle-west-masonry.js';
import { iron, lamp, stone, clear, glowBar } from './george-craft.js';

export const zinc = new M(0x808e98, 0.321);
export const satin = new M(0xb4b9b7, 0.358);
export const black = new M(0x1d232a, 0.351);
export const charcoal = new M(0x414a50, 0.294);
export const maple = new M(0xa08463, 0.0218);
export const wall = new M(0xbab5a4, 0.0214);
export const warm = new M(0xc5955b, -1.42);
export const soft = new M(0xb0a18f, -1.43);

export function curtain(a, b, y, z, h, n, frame = charcoal, pane = clear, width = 0.068) {
  panel(a, b, y, z, h, pane);
  for (let i = 0; i <= n; i++) {
    const x = a + ((b - a) * i) / n;
    B(x - width / 2, y - 0.051, z, x + width / 2, y + 0.109, h, frame);
  }
  for (const t of [z, h]) B(a, y - 0.064, t - width / 2, b, y + 0.103, t + width / 2, frame);
}

// Set inside the wide curtain-wall opening. Include the second row of
// doors at the back of the vestibule and kick plates on the street leaves.
export function pair(x, y, z, top, paint = charcoal) {
  const h = z + 2.543;
  curtain(x - 1.028, x + 1.028, y, z, h, 2, paint);
  if (top > h + 0.034) curtain(x - 1.028, x + 1.028, y, h + 0.04, top, 2, paint);
  curtain(x - 1.074, x + 1.074, y + 2.536, z, h + 0.163, 2, paint);
  B(x - 1.037, y - 0.041, z, x + 1.037, y + 0.089, z + 0.171, paint);
  for (const s of sides) {
    const a = x + s * 0.142;
    face(new V(x + s * 1.114, y, z), new V(0, 2.553), new V(0, 0, h + 0.122 - z), clear);
    B(x + s * 1.151, y, z, x + s * 1.072, y + 2.553, z + 0.082, paint);
    B(a, y - 0.056, z + 0.969, x + s * 0.991, y + 0.023, z + 1.046, paint);
    rod(new V(a, y - 0.167, z + 0.669), new V(a, y - 0.167, z + 1.498), 0.024, satin, 6);
    for (const t of [z + 0.706, z + 1.45]) B(a - 0.021, y - 0.16, t, a + 0.02, y + 0.012, t + 0.043, satin);
  }
  B(x - 1.161, y + 0.042, h + 0.131, x + 1.163, y + 2.641, h + 0.201, wall);
  B(x - 0.543, y + 0.943, h + 0.086, x + 0.543, y + 1.19, h + 0.132, lamp);
}

export function chair(x, y, z, dir, cloth = iron) {
  B(x - 0.228, y - 0.215, z + 0.403, x + 0.228, y + 0.227, z + 0.474, cloth);
  B(x - 0.223, y + dir * 0.179, z + 0.449, x + 0.223, y + dir * 0.238, z + 0.864, cloth);
  for (const s of sides) B(x + s * 0.183, y - 0.057, z, x + s * 0.218, y + 0.057, z + 0.435, charcoal);
}

export function seminar(x, y, z, length) {
  B(x - length / 2, y - 0.383, z + 0.713, x + length / 2, y + 0.383, z + 0.788, maple);
  for (const s of sides) {
    const v = x + s * (length * 0.384);
    B(v - 0.055, y - 0.278, z, v + 0.055, y + 0.278, z + 0.73, charcoal);
    for (let i = 0; i < Math.floor(length / 0.73); i++)
      chair(x - length * 0.5 + 0.466 + i * 0.73, y + 0.552 * s, z, s);
  }
}

// Inset teaching rooms for the north wing. The sill return and the soffit
// meet the actual glass, so an oblique view cannot see the neighbouring bay.
export function office(a, b, y, z, h, columns, frame, id, depth = 2.68, rows = 0) {
  const back = y + depth;
  const bottom = z - Math.min(z - 0.131, 0.757);
  const top = h + 0.241;
  curtain(a, b, y, z, h, columns, frame);
  for (let j = 1; j <= rows; j++) {
    const level = z + ((h - z) * j) / (rows + 1);
    B(a, y - 0.064, level - 0.023, b, y + 0.051, level + 0.025, frame);
  }
  B(a - 0.037, y - 0.171, z - 0.086, b + 0.039, y + 0.019, z, frame);
  B(a - 0.037, y - 0.123, h, b + 0.039, y + 0.03, h + 0.047, frame);
  B(a - 0.077, y + 0.005, bottom - 0.063, b + 0.081, back, bottom, stone);
  B(a - 0.077, y + 0.014, top, b + 0.081, back, top + 0.051, wall);
  for (const x of [a, b]) {
    B(x - 0.022, y - 0.151, z, x + 0.023, back, h, frame);
    if (y > 0) {
      B(x - 0.022, y, bottom, x + 0.023, back, z, frame);
      B(x - 0.022, y, h, x + 0.023, back, top, frame);
    }
  }
  panel(a, b, back, bottom, top, id % 4 < 2 ? new M(0x686660, 0.0214) : soft);
  if (id % 4 > 1) glowBar(a + (b - a) * 0.19, y + 0.923, top, (b - a) * 0.609);
  for (let i = 0; i < columns; i++) {
    const l = a + ((b - a) * i) / columns;
    const r = a + ((b - a) * (i + 1)) / columns;
    const k = (id * 13 + i * 5) % 12;
    if (k < 4) {
      const edge = Math.max(z + 0.076, h - (h - z) * (0.173 + k * 0.213));
      panel(l, r, y + 0.236, edge, h, new M(k & 1 ? 0x918e82 : 0xa6acaa, 0.0214));
      B(l, y + 0.206, edge - 0.019, r, y + 0.254, edge + 0.019, charcoal);
    }
    if (k > 5 && r - l > 0.55) {
      const mid = (l + r) * 0.5;
      B(l + 0.019, back - 1.087, bottom + 0.692, r - 0.019, back - 0.327, bottom + 0.758, maple);
      B(mid - 0.042, back - 0.549, bottom, mid + 0.042, back - 0.385, bottom + 0.965, charcoal);
      B(mid - 0.246, back - 0.589, bottom + 0.882, mid + 0.25, back - 0.512, bottom + 1.26, black);
    }
  }
}
