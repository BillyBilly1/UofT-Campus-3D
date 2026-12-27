// Green roofs seen from the library. Keep the pale washed-stone perimeter
// parallel to the actual outline, including the oblique south parapet.
// Convex rings here run clockwise, as for the wall() facade convention.
import { M, v, quad, wall, edges, lid } from './cast.js';

const edging = new M(0xa5a397, 0.38);
const ballast = new M(0xb2afa2, 0.0213);
const cover = new M(0x58653e, 0.0217);
const beds = [0x656f44, 0x4e633d, 0x726943, 0x495839, 0x7c794a, 0x56583a].map((c) => new M(c, 0.0217));
const tips = [0x8b925a, 0x778747, 0x847443, 0x997258, 0x586339].map((c) => new M(c, 0.12));

function inset(planes, d) {
  return planes.map(({ o, n }, i) => {
    const prev = planes[(i + planes.length - 1) % planes.length].n;
    const q = o.sub(prev.add(n).scale(d / (1 + prev.x * n.x + prev.y * n.y)));
    return [q.x, q.y];
  });
}

export function sedum(ring, z, rim = 0.74, clear = () => false) {
  const boundaries = ring.map((a, i) => wall(a, ring[(i + 1) % ring.length]));
  const outer = inset(boundaries, rim - 0.051),
    inner = inset(boundaries, rim);
  lid(ring, z + 0.021, ballast);
  lid(inner, z + 0.149, cover);
  edges(outer, (f, i) => {
    const k = (i + 1) % ring.length;
    f.panel(0, f.width, z + 0.013, z + 0.163, 0, edging);
    quad(
      v(...outer[k], z + 0.163),
      v(...outer[i], z + 0.163),
      v(...inner[i], z + 0.163),
      v(...inner[k], z + 0.163),
      edging,
    );
  });
  // Shallow irregular canopies sit at different heights over a continuous
  // planted surface. A local hash keeps the rest of the campus deterministic.
  const hash = (s) => {
    const a = Math.sin(s * 72.109 + z * 2.411) * 43329.997;
    return a - Math.floor(a);
  };
  const range = (i) => [Math.min(...inner.map((p) => p[i])), Math.max(...inner.map((p) => p[i]))];
  const [west, east] = range(0),
    [south, north] = range(1);
  for (let j = 0; j < (east - west) * (north - south) * 1.525; j++) {
    const x = west + (east - west) * hash(j + 0.89),
      y = south + (north - south) * hash(j + 0.37);
    const r = 0.114 + 0.367 * hash(j + 0.286);
    if (clear(x, y, r) || boundaries.some((f) => (x - f.o.x) * f.n.x + (y - f.o.y) * f.n.y > -rim - r)) continue;
    const angle = 6.28 * hash(j + 0.62),
      c = v(x, y, z + 0.176 + hash(j) * 0.063);
    const color = beds[Math.floor(hash(j + 0.11) * beds.length)];
    const p = (t) => v(x + r * Math.cos(t), y + r * 0.769 * Math.sin(t), z + 0.139);
    for (let k = 0; k < 5; k++) {
      const a = angle + Math.PI * 0.4 * k;
      quad(c, p(a), p(a + Math.PI * 0.4), c, color);
    }
    if (j % 3 === 0)
      for (let k = 0; k < 4; k++) {
        const a = angle + k * 1.571,
          s = 0.082 + hash(j + k) * 0.093;
        const q = (t) => c.add(v(s * Math.cos(t), s * Math.sin(t), 0.047));
        quad(c, q(a), q(a + 0.411), c, tips[(k + j) % tips.length]);
      }
  }
}
