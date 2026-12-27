// Extract actual full opaque rectangles, never window or building bounds.
// Two triangles must share the diagonal with matching winding and depth.
export function screens(p, indices) {
  const result = [];
  for (let i = 0; i + 5 < indices.length; i += 3) {
    const a = indices[i] * 3,
      b = indices[i + 1] * 3,
      c = indices[i + 2] * 3;
    const axis = p[a] === p[b] && p[a] === p[c] ? 0 : p[a + 1] === p[b + 1] && p[a + 1] === p[c + 1] ? 1 : -1;
    if (axis < 0) continue;
    const u = 1 - axis,
      x = p[a + u],
      y = p[b + u],
      z = p[c + u],
      h = p[a + 2],
      j = p[b + 2],
      k = p[c + 2];
    const cross = (y - x) * (k - h) - (z - x) * (j - h);
    if (Math.abs(cross) < 24) continue;
    const l = Math.min(x, y, z),
      r = Math.max(x, y, z),
      lo = Math.min(h, j, k),
      hi = Math.max(h, j, k);
    if (hi - lo < 2.8 || r - l < 3) continue;
    const plane = p[a + axis];
    let mask = 0,
      other = 0;
    for (let t = 0; t < 6; t++) {
      const v = indices[i + t] * 3,
        s = p[v + u],
        q = p[v + 2];
      if (p[v + axis] !== plane || (s !== l && s !== r) || (q !== lo && q !== hi)) {
        mask = 0;
        break;
      }
      const corner = 1 << ((s === r ? 1 : 0) + (q === hi ? 2 : 0));
      if (t < 3) mask |= corner;
      else other |= corner;
    }
    const common = mask & other;
    if ((mask | other) !== 15 || (common !== 6 && common !== 9)) continue;
    const d = indices[i + 3] * 3,
      e = indices[i + 4] * 3,
      f = indices[i + 5] * 3;
    const reverse = (p[e + u] - p[d + u]) * (p[f + 2] - p[d + 2]) - (p[f + u] - p[d + u]) * (p[e + 2] - p[d + 2]);
    if (cross * reverse <= 0) continue;
    result.push({
      axis,
      plane,
      sign: Math.sign(cross) * (axis ? -1 : 1),
      center: (l + r) * 0.5,
      left: l + 0.06,
      right: r - 0.06,
      bottom: lo + 0.06,
      top: hi - 0.06,
      area: Math.abs(cross),
      weight: 0,
    });
    i += 3;
  }
  if (!result.length) return null;
  return result.sort((a, b) => b.area - a.area).slice(0, 8);
}
