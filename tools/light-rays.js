// Build-time occlusion for the sparse lighting volume. Only static opaque
// faces of architectural scale take part. Glass, foliage cutouts, tiny
// fixture trim and mobile geometry do not form sealed walls.
function spans(raw, index, callback) {
  const { size, pages } = raw;
  const page = Math.floor(index / size);
  let a = (index % size) * 12;
  const b = ((index + 1) % size) * 12,
    c = ((index + 2) % size) * 12;
  const f = pages[page],
    g = a < b ? f : pages[page + 1],
    h = a < c ? f : pages[page + 1];
  callback(f[a], f[a + 1], f[a + 2], g[b], g[b + 1], g[b + 2], h[c], h[c + 1], h[c + 2]);
}

const key = (i, j) => i * 16384 + j;
export function wallGrid(raw, lights) {
  const bins = new Map(),
    span = 12;
  for (const [x, y, , r] of lights) {
    for (let i = Math.floor((x - r) / span); i <= Math.floor((x + r) / span); i++)
      for (let j = Math.floor((y - r) / span); j <= Math.floor((y + r) / span); j++) {
        bins.set(key(i, j), []);
      }
  }
  const { pages, words, size, length } = raw;
  let id = 0;
  function put(x, y, z, a, b, c, d, e, f) {
    if (Math.min(z, c, f) > 14 || Math.max(z, c, f) < -1.4) return;
    const u = a - x,
      v = b - y,
      w = c - z,
      s = d - x,
      t = e - y,
      h = f - z;
    const nx = v * h - w * t,
      ny = w * s - u * h,
      nz = u * t - v * s;
    if (nx * nx + ny * ny + nz * nz < 0.0049) return;
    const lowX = Math.floor(Math.min(x, a, d) / span),
      highX = Math.floor(Math.max(x, a, d) / span);
    const lowY = Math.floor(Math.min(y, b, e) / span),
      highY = Math.floor(Math.max(y, b, e) / span);
    for (let i = lowX; i <= highX; i++) for (let j = lowY; j <= highY; j++) bins.get(key(i, j))?.push(id);
  }
  for (; id < length; id += 3) {
    const p = Math.floor(id / size),
      i = (id % size) * 12;
    const f = pages[p],
      finish = f[i + 10];
    if (words[p][i + 11] || finish < -0.66 || finish > 1.001 || f[i + 2] > 28) continue;
    spans(raw, id, put);
  }
  return ([x, y, z, r]) => {
    // Store vertices relative to the light so each test is simply a
    // direction vector with an interval in [0,1] along the segment.
    const items = [],
      seen = new Set();
    function add(a, b, c, d, e, f, g, h, i) {
      const minX = Math.min(a, d, g) - x,
        maxX = Math.max(a, d, g) - x;
      const minY = Math.min(b, e, h) - y,
        maxY = Math.max(b, e, h) - y;
      const minZ = Math.min(c, f, i) - z,
        maxZ = Math.max(c, f, i) - z;
      if (minX > r || minY > r || minZ > r || maxX < -r || maxY < -r || maxZ < -r) return;
      const u = d - a,
        v = e - b,
        w = f - c,
        s = g - a,
        t = h - b,
        l = i - c;
      a -= x;
      b -= y;
      c -= z;
      const nx = v * l - w * t,
        ny = w * s - u * l,
        nz = u * t - v * s;
      const plane = nx * a + ny * b + nz * c;
      if (Math.abs(plane) < 1e-7) return;
      const inv = 1 / plane;
      // Edge half-spaces through the shared ray origin.
      const bx = (b * l - c * t) * inv,
        by = (c * s - a * l) * inv,
        bz = (a * t - b * s) * inv;
      const cx = (v * c - w * b) * inv,
        cy = (w * a - u * c) * inv,
        cz = (u * b - v * a) * inv;
      items.push({
        minX,
        maxX,
        minY,
        maxY,
        minZ,
        maxZ,
        nx: nx * inv,
        ny: ny * inv,
        nz: nz * inv,
        bx,
        by,
        bz,
        cx,
        cy,
        cz,
      });
    }
    for (let i = Math.floor((x - r) / span); i <= Math.floor((x + r) / span); i++)
      for (let j = Math.floor((y - r) / span); j <= Math.floor((y + r) / span); j++)
        for (const id of bins.get(key(i, j)) || []) {
          if (seen.has(id)) continue;
          seen.add(id);
          spans(raw, id, add);
        }
    const tree = branch(items);
    return (dx, dy, dz, len) => {
      if (len < 0.61 || !items.length) return false;
      return hit(
        tree,
        dx,
        dy,
        dz,
        1 / (dx || 1e-12),
        1 / (dy || 1e-12),
        1 / (dz || 1e-12),
        0.227 / len,
        1 - 0.19 / len,
      );
    };
  };
}
const axes = [
  (a, b) => a.minX + a.maxX - b.minX - b.maxX,
  (a, b) => a.minY + a.maxY - b.minY - b.maxY,
  (a, b) => a.minZ + a.maxZ - b.minZ - b.maxZ,
];
function branch(items) {
  let a = Infinity,
    b = Infinity,
    c = Infinity,
    d = -Infinity,
    e = -Infinity,
    f = -Infinity;
  for (const r of items) {
    a = Math.min(a, r.minX);
    b = Math.min(b, r.minY);
    c = Math.min(c, r.minZ);
    d = Math.max(d, r.maxX);
    e = Math.max(e, r.maxY);
    f = Math.max(f, r.maxZ);
  }
  const node = { a, b, c, d, e, f, items: null, left: null, right: null };
  if (items.length <= 10) {
    node.items = items;
    return node;
  }
  const w = d - a,
    h = e - b,
    k = f - c;
  items.sort(axes[k > w && k > h ? 2 : w > h ? 0 : 1]);
  const m = items.length >> 1;
  node.left = branch(items.slice(0, m));
  node.right = branch(items.slice(m));
  return node;
}
function hit(tree, x, y, z, ix, iy, iz, lo, hi) {
  const t0 = Math.max(
    lo,
    (ix < 0 ? tree.d : tree.a) * ix,
    (iy < 0 ? tree.e : tree.b) * iy,
    (iz < 0 ? tree.f : tree.c) * iz,
  );
  const t1 = Math.min(
    hi,
    (ix < 0 ? tree.a : tree.d) * ix,
    (iy < 0 ? tree.b : tree.e) * iy,
    (iz < 0 ? tree.c : tree.f) * iz,
  );
  if (t0 > t1) return false;
  if (tree.items) {
    for (const q of tree.items) {
      const w = q.nx * x + q.ny * y + q.nz * z;
      if (w * hi < 1 || w * lo > 1) continue;
      const u = -(q.bx * x + q.by * y + q.bz * z);
      if (u < 0 || u > w) continue;
      const v = -(q.cx * x + q.cy * y + q.cz * z);
      if (v >= 0 && u + v <= w) return true;
    }
    return false;
  }
  return hit(tree.left, x, y, z, ix, iy, iz, lo, hi) || hit(tree.right, x, y, z, ix, iy, iz, lo, hi);
}
