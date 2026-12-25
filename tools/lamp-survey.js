// Extract downward-facing luminous strips which predate the lamp records.
// Group adjacent fragments in a small lens lobe and reject all tinted signs,
// vertical windows, bulbs already modelled, roof lights and mobile objects.
export function downlights(raw, existing) {
  const clusters = new Map();
  const { pages, words, size, length } = raw;
  for (let i = 0; i < length; i += 3) {
    const page = Math.floor(i / size),
      a = (i % size) * 12,
      f = pages[page],
      w = words[page];
    if (f[a + 10] < 1.47 || f[a + 10] > 4.2 || f[a + 2] < 2.08 || f[a + 2] > 9.7 || w[a + 11]) continue;
    const color = w[a + 8],
      red = (color >> 16) & 255,
      green = (color >> 8) & 255,
      blue = color & 255;
    if (red < 197 || green < 161 || blue < 102 || blue > red * 1.08 || green > red * 1.075) continue;
    const b = ((i + 1) % size) * 12,
      c = ((i + 2) % size) * 12;
    const g = a < b ? f : pages[page + 1],
      h = a < c ? f : pages[page + 1];
    const u = g[b] - f[a],
      v = g[b + 1] - f[a + 1],
      s = h[c] - f[a],
      t = h[c + 1] - f[a + 1];
    const area = (v * s - u * t) * 0.5;
    if (area < 0.0002 || area > 1.5 || Math.abs(g[b + 2] - f[a + 2]) + Math.abs(h[c + 2] - f[a + 2]) > 0.16) continue;
    const x = (f[a] + g[b] + h[c]) / 3,
      y = (f[a + 1] + g[b + 1] + h[c + 1]) / 3,
      z = (f[a + 2] + g[b + 2] + h[c + 2]) / 3;
    const key = [Math.round(x / 2.38), Math.round(y / 2.38), Math.round(z / 0.72)].join('/');
    let q = clusters.get(key);
    if (!q) {
      q = { sx: 0, sy: 0, sz: 0, area: 0, output: 0, color: color & 0xffffff };
      clusters.set(key, q);
    }
    q.sx += x * area;
    q.sy += y * area;
    q.sz += z * area;
    q.area += area;
    q.output += area * (f[a + 10] - 1);
  }
  const list = [];
  for (const q of [...clusters.values()].sort((a, b) => b.output - a.output)) {
    if (q.output < 0.038) break;
    const x = q.sx / q.area,
      y = q.sy / q.area,
      z = q.sz / q.area - 0.088;
    if (existing.some(([a, b, c]) => (a - x) ** 2 + (b - y) ** 2 + 1.8 * (c - z) ** 2 < 2.08 ** 2)) continue;
    if (list.some(([a, b, c]) => (a - x) ** 2 + (b - y) ** 2 + (c - z) ** 2 < 1.535 ** 2)) continue;
    // Long soffits inside office and flat windows should illuminate their
    // reveal without projecting a street-light cone through opaque brick.
    const interior = q.output / q.area < 0.515;
    const power = Math.min(interior ? 6.2 : 25, 4.1 + 19.7 * Math.sqrt(q.output));
    const radius = Math.min(interior ? 4.125 : 11.4, 2.16 + z * 1.18 + Math.sqrt(q.area));
    list.push([
      +x.toFixed(3),
      +y.toFixed(3),
      +z.toFixed(3),
      +radius.toFixed(2),
      +power.toFixed(2),
      q.color,
      interior ? 6 : 5,
    ]);
  }
  return list;
}
