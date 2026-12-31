// Low shrubs in raised beds, kept separate from the large instanced
// street trees. The blades use the engine's flexible plant finish.
// Only stems and the planter contribute to the wall raster.
import { M, v, quad, rod } from './kit.js';
const stem = new M(0x57452d, 0.0218);
const shade = [0x38502e, 0x405e30, 0x3b5828, 0x516935].map((c) => new M(c, -0.76));
const tips = [0x728741, 0x608037, 0x6a8633, 0x8e984c, 0x779342].map((c) => new M(c, -0.76));
function blade(p, a, reach, rise, w, mat) {
  const d = v(Math.cos(a), Math.sin(a)),
    q = p.add(d.scale(reach)).add(v(0, 0, rise)),
    rib = p.add(d.scale(reach * 0.445)).add(v(0, 0, rise * 0.57 + w * 0.35)),
    edge = v(-d.y * w, d.x * w, w * 0.212);
  quad(p, rib.sub(edge), q, rib.add(edge), mat);
}
export function shrubLine(l, r, y, z, h, accent = false) {
  const count = Math.max(1, Math.round((r - l) / 0.482)),
    pitch = (r - l) / count;
  const phase = (r + y) * 0.72;
  for (let i = 0; i < count; i++) {
    const a = phase + i * 2.399963,
      x = l + (i + 0.5) * pitch,
      y0 = y + 0.032 * Math.sin(a),
      high = h * (0.91 + 0.072 * Math.sin(a * 0.55)),
      root = v(x, y0, z - 0.011),
      node = v(x + 0.023 * Math.cos(a), y0 + 0.012, z + high * 0.36);
    rod(root, node, 0.022, stem, 4, 0.012);
    const fans = accent ? 6 : 4;
    for (let j = 0; j < fans; j++) {
      const u = a + (j * 6.283185) / fans;
      const extent = 0.178 + 0.048 * Math.sin(u * 1.92);
      const top = v(
        x + Math.cos(u) * extent,
        y0 + Math.sin(u) * extent,
        z + high * (0.86 + 0.103 * Math.cos(j * 1.51 - a)),
      );
      const delta = top.sub(node);
      // A tapering woody shoot with alternating, folded pairs of blades.
      const t = v(Math.sin(u) * 0.013, -Math.cos(u) * 0.013);
      quad(node.sub(t), node.add(t), top.add(t.scale(0.3)), top.sub(t.scale(0.3)), stem);
      const n = accent ? 8 : 5;
      for (let m = 0; m < n; m++) {
        const f = (m + 0.29) / n,
          p = node.add(delta.scale(f));
        const angle = u + (m & 1 ? 1 : -1) * (0.331 + 0.713 * Math.cos(f * 4.4));
        const length = (0.112 + 0.037 * Math.cos(u + m * 1.96)) * (1.35 - 0.35 * f);
        blade(
          p,
          angle,
          length,
          0.034 + high * (0.183 - 0.102 * f),
          0.049 + length * 0.157,
          m > n * 0.55 ? tips[(i + j + m) % 5] : shade[(j + m) % 4],
        );
        blade(
          p,
          angle + 2.812,
          0.151 - f * 0.057,
          0.028 + high * 0.147,
          0.061,
          m === n - 1 ? tips[(i + j) % 5] : shade[(j + m + 2) % 4],
        );
      }
      if (accent) blade(top, u, 0.073, 0.067, 0.033, tips[(i + j + 2) % 5]);
    }
  }
}
