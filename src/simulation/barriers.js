// Fixed objects share spatial buckets. The tail of the collider array is
// rebuilt by traffic (including swinging doors) and must never be cached.
export const bodyRadius = 0.24;
const buckets = new WeakMap();
const cell = (x) => Math.floor(x / 8);
const stride = 2048;
export function indexBarriers(boxes, fixed) {
  const grid = new Map();
  for (let i = 0; i < fixed; i++) {
    const b = boxes[i];
    for (let j = cell(b.bottom - bodyRadius); j <= cell(b.top + bodyRadius); ++j)
      for (let u = cell(b.left - bodyRadius); u <= cell(b.right + bodyRadius); ++u) {
        const k = u + stride * j;
        const group = grid.get(k);
        if (group) group.push(b);
        else grid.set(k, [b]);
      }
  }
  buckets.set(boxes, { fixed, grid });
}

function hits(x, y, boxes, first) {
  for (let i = first; i < boxes.length; i++) {
    const b = boxes[i];
    const dx = x < b.left ? b.left - x : x > b.right ? x - b.right : 0;
    if (dx >= bodyRadius) continue;
    const dy = y < b.bottom ? b.bottom - y : y > b.top ? y - b.top : 0;
    if (dx * dx + dy * dy < bodyRadius * bodyRadius) return true;
  }
  return false;
}

export function collides(x, y, boxes) {
  const index = buckets.get(boxes);
  if (!index) return hits(x, y, boxes, 0);
  const near = index.grid.get(cell(x) + stride * cell(y));
  return (near && hits(x, y, near, 0)) || hits(x, y, boxes, index.fixed);
}

// Continuous collision for straight navigation segments. The swept body
// is the union of two end discs and a rectangle aligned with the walk.
// The separating axes of that rectangle and a static box are X, Y,
// the heading and its normal. No fixed sampling rate can guarantee
// detection of a tangent that clips only a few millimetres of a corner.
export function sweep(a, b, boxes) {
  if (collides(a.x, a.y, boxes) || collides(b.x, b.y, boxes)) return true;
  const u = b.x - a.x,
    v = b.y - a.y;
  const len = Math.hypot(u, v);
  if (len < 1e-9) return false;
  const x = 0.5 * (a.x + b.x),
    y = 0.5 * (a.y + b.y),
    l = u / len,
    m = v / len;
  const u0 = Math.abs(l),
    v0 = Math.abs(m);
  const rx = 0.5 * Math.abs(u) + bodyRadius * v0;
  const ry = 0.5 * Math.abs(v) + bodyRadius * u0;
  function crosses(list, first = 0) {
    for (let i = first; i < list.length; i++) {
      const p = list[i];
      if (x - rx >= p.right || x + rx <= p.left || y - ry >= p.top || y + ry <= p.bottom) continue;
      const dx = x - 0.5 * (p.left + p.right),
        dy = y - 0.5 * (p.bottom + p.top);
      const w = 0.5 * (p.right - p.left),
        h = 0.5 * (p.top - p.bottom);
      if (Math.abs(dx * l + dy * m) >= 0.5 * len + w * u0 + h * v0) continue;
      if (Math.abs(dx * m - dy * l) < bodyRadius + w * v0 + h * u0) return true;
    }
    return false;
  }
  const index = buckets.get(boxes);
  if (!index) return crosses(boxes);
  // Barriers already extend to all cells within one body radius.
  for (let j = cell(Math.min(a.y, b.y)); j <= cell(Math.max(a.y, b.y)); j++) {
    for (let i = cell(Math.min(a.x, b.x)); i <= cell(Math.max(a.x, b.x)); i++) {
      const group = index.grid.get(i + stride * j);
      if (group && crosses(group)) return true;
    }
  }
  return crosses(boxes, index.fixed);
}
