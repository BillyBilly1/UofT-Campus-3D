// The ordinary packet has no UV channel. Pack quad corners as binary red
// and green so linear colour conversion preserves the display coordinates.
import { scene } from '../../../../engine/geometry/context.js';
import { M, quad, v, emitter } from '../../buildings/bloor/detail.js';
export function led(x, y, z, width, height, channel = 0) {
  const u = width / 2,
    h = height / 2;
  // Blue carries the panel aspect through the renderer's sRGB decode.
  const a = Math.min(4, width / height) / 4;
  const ratio = Math.round(255 * (1.055 * a ** (1 / 2.4) - 0.055));
  const offset = (Math.abs(17 * x + width + z * 3.6) % 1) * 0.011;
  const n = scene.v.length;
  quad(
    v(x - u, y, z - h),
    v(x + u, y, z - h),
    v(x + u, y, z + h),
    v(x - u, y, z + h),
    new M(0, 4 + (channel % 8) * 0.0375 + offset),
  );
  for (let i = n; i < scene.v.length; i++) {
    const t = scene.v[i];
    t.rgb = (t.u > 0.5 ? 0xff0000 : 0) | (t.v > 0.5 ? 0x00ff00 : 0) | ratio;
  }
  emitter(
    v(x, y - 0.54, z - h * 0.68),
    Math.min(26, 8 + u),
    Math.min(174, width * height * 1.7),
    [0xffb795, 0x9dccff, 0xff9e85, 0xbccffb][channel % 4],
  );
}
