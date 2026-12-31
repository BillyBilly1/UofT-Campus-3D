// World metres. 64 m load cells, 16 m culling groups. Persistent passes use the
// same camera-independent catalogue. Vertex positions and finishes stay float32.
const pigments = {
  terracotta: [0xae6d50, 0.0215],
  wine: [0x995044, 0.0215],
  sand: [0xba8e6e, 0.0215],
  buff: [0xbca582, 0.0215],
  coal: [0x57504c, 0.0215],
  road: [0x6e6c70, 0.0213],
  sidewalk: [0xbcb6ae, 0.0214],
  curb: [0xb7b2aa, 0.0214],
  bed: [0x96918e, 0.0214],
  aging: [0x8a8580, 0.0214],
  grit: [0xb4aca0, 0.0214],
  poleWest: [0x696763, 0.0214],
  poleEast: [0x5e605a, 0.0214],
  matAutoTrim: [0xcececa, 0],
  rbcwall: [0x817b71, 0.0214],
  kiosk: [0x31353a, 0],
  rooftop: [0x403e39, 0],
  rooftop2: [0x5d5850, 0],
  conduit: [0x696966, 0],
  mural: [0x90452e, 0.0215],
};
function color(c, t) {
  return (
    (c & 0xff000000) |
    ((((((c >> 16) & 255) * ((t >> 16) & 255)) / 255) | 0) << 16) |
    ((((((c >> 8) & 255) * ((t >> 8) & 255)) / 255) | 0) << 8) |
    (((c & 255) * (t & 255)) / 255) |
    0
  );
}
class List {
  used = 0;
  values = new Uint32Array(96);
  add(value) {
    if (this.used === this.values.length) {
      const prev = this.values;
      this.values = new Uint32Array(this.used * 2);
      this.values.set(prev);
    }
    this.values[this.used++] = value;
  }
}
export function merge(buffers) {
  const raw = new Uint8Array(buffers.reduce((n, v) => n + v.byteLength, 0));
  let cursor = 0;
  for (let b of buffers) {
    raw.set(new Uint8Array(b.buffer, b.byteOffset, b.byteLength), cursor);
    cursor += b.byteLength;
  }
  return raw;
}
function normalByte(x) {
  return (x < 0 ? -Math.round(-x * 127) : Math.round(x * 127)) & 255;
}
function hash(a, x) {
  return Math.imul(a ^ x, 16777619);
}
function slots(n) {
  return 2 ** Math.ceil(Math.log2(Math.max(16, n * 1.6)));
}
function part(src, { tag, pane, ids }, layers, walker) {
  const count = ids.used * 3,
    mask = slots(count) - 1,
    table = new Uint32Array(mask + 1),
    indices = new Uint32Array(count);
  const xyz = new Float32Array(count * 3),
    normal = new Uint32Array(count),
    rgb = new Uint32Array(count),
    finish = new Float32Array(count),
    bones = tag === walker ? new Uint32Array(count) : null;
  let n = 0;
  for (let k = 0; k < count; k++) {
    const j = ids.values[Math.floor(k / 3)] + (k % 3),
      page = Math.floor(j / src.size),
      i = (j % src.size) * 12,
      a = src.pages[page],
      w = src.words[page];
    let nx = a[i + 3],
      ny = a[i + 4],
      nz = a[i + 5],
      l = nx * nx + ny * ny + nz * nz;
    if (Math.abs(l - 1) > 0.0004) {
      let r = 1 / Math.sqrt(l);
      nx *= r;
      ny *= r;
      nz *= r;
    }
    const x = a[i],
      y = a[i + 1],
      z = a[i + 2],
      packed = normalByte(nx) | (normalByte(ny) << 8) | (normalByte(nz) << 16);
    let col = w[i + 8],
      g = a[i + 10],
      layer = a[i + 9],
      joint = w[i + 11];
    if (layer) {
      let m = layers[layer];
      col = color(col, m[0]) >>> 0;
      if (g === 0) g = Math.fround(m[1]);
    }
    let h = hash(hash(hash(hash(hash(2166136261, w[i]), w[i + 1]), w[i + 2]), packed), col);
    h = (h ^ (h >>> 16)) & mask;
    for (; ; h = (h + 1) & mask) {
      const id = table[h] - 1;
      if (id < 0) {
        xyz[3 * n] = x;
        xyz[3 * n + 1] = y;
        xyz[3 * n + 2] = z;
        normal[n] = packed;
        rgb[n] = col;
        finish[n] = g;
        if (bones) bones[n] = joint;
        indices[k] = n;
        table[h] = ++n;
        break;
      }
      if (
        xyz[3 * id] === x &&
        xyz[3 * id + 1] === y &&
        xyz[3 * id + 2] === z &&
        normal[id] === packed &&
        rgb[id] === col &&
        finish[id] === g &&
        (!bones || bones[id] === joint)
      ) {
        indices[k] = id;
        break;
      }
    }
  }
  const fields = [
    new Int32Array([tag, +pane, n, count]),
    xyz.subarray(0, 3 * n),
    normal.subarray(0, n),
    rgb.subarray(0, n),
    finish.subarray(0, n),
  ];
  if (bones) fields.push(bones.subarray(0, n));
  return merge([...fields, indices]);
}
export function packet(parts) {
  return merge([new Uint32Array([parts.length]), ...parts]);
}
export function sites(mesh) {
  return merge([
    new Uint32Array([mesh.boxes.length]),
    new Float32Array(mesh.boxes.flatMap((b) => [b.left, b.bottom, b.right, b.top])),
    new Uint32Array([mesh.placements.length]),
    new Float32Array(mesh.placements.flat()),
  ]);
}
function pageAt(src, k) {
  return src.pages[Math.floor(k / src.size)];
}
function duplicate(src, i, j) {
  const a = pageAt(src, i),
    u = (i % src.size) * 12,
    b = pageAt(src, i + 1),
    v = ((i + 1) % src.size) * 12,
    c = pageAt(src, i + 2),
    w = ((i + 2) % src.size) * 12;
  for (let k = j; k < j + 3; k++) {
    let d = pageAt(src, k),
      h = (k % src.size) * 12;
    if (
      !(
        (a[u] === d[h] && a[u + 1] === d[h + 1] && a[u + 2] === d[h + 2]) ||
        (b[v] === d[h] && b[v + 1] === d[h + 1] && b[v + 2] === d[h + 2]) ||
        (c[w] === d[h] && c[w + 1] === d[h + 1] && c[w + 2] === d[h + 2])
      )
    )
      return false;
  }
  return true;
}
function bucket(map, x, y, tag, pane, j, actor = 0, groupId) {
  const key =
    tag === 0 ? (x * 65536 + y) * 2 + Number(pane) : x + ',' + y + ',' + tag + ',' + Number(pane) + ',' + actor;
  let batch = map.get(key);
  if (!batch) {
    batch = { x, y, tag, pane, actor, ids: new List() };
    map.set(key, batch);
  }
  if (groupId !== undefined) {
    const spans = (batch.spans ??= []);
    const span = spans.at(-1);
    if (span?.[0] === groupId) span[2] += 3;
    else spans.push([groupId, batch.ids.used * 3, 3]);
  }
  batch.ids.add(j);
}
const order = (a, b) => a.x - b.x || a.y - b.y || a.actor - b.actor || a.tag - b.tag || a.pane - b.pane;
export function compile(mesh, meta, write, trace = false) {
  const layers = mesh.tiles.map((name) => pigments[name] ?? [0x827366, 0.0214]);
  const common = new Map(),
    cells = new Map(),
    src = mesh.core.raw,
    groups = mesh.groups,
    walker = meta.firstWalker;
  let vertices = 0,
    skipped = 0,
    duplicates = 0;
  const bounds = [];
  for (let g = 0; g < groups.length; g++) {
    const [name, start] = groups[g],
      end = groups[g + 1]?.[1] ?? src.length;
    if (end < start || start % 3 || end % 3 || end > src.length) throw Error('Invalid group ' + name);
    let minX = Infinity,
      minY = Infinity,
      minZ = Infinity,
      maxX = -Infinity,
      maxY = -Infinity,
      maxZ = -Infinity;
    const mask = slots((end - start) / 3) - 1,
      seen = new Uint32Array(mask + 1);
    const before = vertices;
    for (let j = start; j < end; j += 3) {
      const p = Math.floor(j / src.size),
        a = src.pages[p],
        words = src.words[p],
        i = (j % src.size) * 12,
        b = pageAt(src, j + 1),
        v = ((j + 1) % src.size) * 12,
        c = pageAt(src, j + 2),
        w = ((j + 2) % src.size) * 12;
      const x = a[i],
        y = a[i + 1],
        z = a[i + 2],
        bx = b[v],
        by = b[v + 1],
        bz = b[v + 2],
        cx = c[w],
        cy = c[w + 1],
        cz = c[w + 2];
      if (!Number.isFinite(x + y + z + bx + by + bz + cx + cy + cz + a[i + 10]))
        throw Error('Nonfinite geometry ' + [name, j, x, y, z, bx, by, bz, cx, cy, cz, a[i + 10]]);
      const u0 = bx - x,
        u1 = by - y,
        u2 = bz - z,
        v0 = cx - x,
        v1 = cy - y,
        v2 = cz - z;
      const nx = u1 * v2 - u2 * v1,
        ny = u2 * v0 - u0 * v2,
        nz = u0 * v1 - u1 * v0,
        q = nx * nx + ny * ny + nz * nz;
      if (
        q < 1e-16 ||
        u0 * u0 + u1 * u1 + u2 * u2 < 1e-12 ||
        v0 * v0 + v1 * v1 + v2 * v2 < 1e-12 ||
        (cx - bx) ** 2 + (cy - by) ** 2 + (cz - bz) ** 2 < 1e-12
      ) {
        skipped++;
        continue;
      }
      let h =
        Math.imul(Math.trunc((x + bx + cx) * 4096), 73856093) ^
        Math.imul(Math.trunc((y + by + cy) * 4096), 19349663) ^
        Math.imul(Math.trunc((z + bz + cz) * 4096), 83492791);
      h = (h ^ (h >>> 16)) & mask;
      let found = false;
      while (seen[h]) {
        if (duplicate(src, j, seen[h] - 1)) {
          found = true;
          break;
        }
        h = (h + 1) & mask;
      }
      if (found) {
        duplicates++;
        continue;
      }
      seen[h] = j + 1;
      if (!(Math.abs(a[i + 3]) + Math.abs(a[i + 4]) + Math.abs(a[i + 5]) > 1e-9)) {
        for (const k of [j, j + 1, j + 2]) {
          const buf = pageAt(src, k),
            t = (k % src.size) * 12 + 3,
            r = 1 / Math.sqrt(q);
          buf[t] = nx * r;
          buf[t + 1] = ny * r;
          buf[t + 2] = nz * r;
        }
      }
      vertices += 3;
      const joint = words[i + 11],
        pane = a[i + 10] < -5;
      if (joint) {
        bucket(
          common,
          0,
          0,
          Math.min(walker, joint),
          pane,
          j,
          joint >= walker ? Math.floor((joint - walker) / meta.stride) : 0,
          // Entrance leaves are authored in their closed world position. Keep
          // these in the building preview, excluding rolling stock and actors.
          trace && joint >= meta.firstEntry && joint < walker ? g : undefined,
        );
        continue;
      }
      const l = Math.min(x, bx, cx),
        r = Math.max(x, bx, cx),
        d = Math.min(y, by, cy),
        t = Math.max(y, by, cy);
      minX = Math.min(minX, l);
      maxX = Math.max(maxX, r);
      minY = Math.min(minY, d);
      maxY = Math.max(maxY, t);
      minZ = Math.min(minZ, z, bz, cz);
      maxZ = Math.max(maxZ, z, bz, cz);
      if (r - l > 48 || t - d > 48) {
        bucket(common, -9000, 0, 0, pane, j, 0, trace ? g : undefined);
        continue;
      }
      const tx = Math.floor((x + bx + cx) / 48),
        ty = Math.floor((y + by + cy) / 48),
        key = (tx >> 2) + '_' + (ty >> 2);
      let batches = cells.get(key);
      if (!batches) {
        batches = new Map();
        batches.extent = [l,d,r,t];
        cells.set(key, batches);
      }
      // The key is the centroid, not the coverage. A diagonal face can
      // reach up to 32 m beyond either edge of its 64 m cell.
      const box = batches.extent;
      box[0] = Math.min(box[0], l);
      box[1] = Math.min(box[1], d);
      box[2] = Math.max(box[2], r);
      box[3] = Math.max(box[3], t);
      bucket(batches, tx, ty, 0, pane, j, 0, trace ? g : undefined);
    }
    bounds.push({ name, start, end, triangles: (vertices - before) / 3, bounds: [minX, minY, minZ, maxX, maxY, maxZ] });
  }
  console.log('Geometry', vertices, 'vertices', skipped, 'degenerate', duplicates, 'duplicates', cells.size, 'cells');
  meta.vertices = vertices;
  meta.cells = [...cells.keys()].map((key) => key.split('_').map(Number)).sort(([x, y], [a, b]) => x - a || y - b);
  meta.cellBounds = meta.cells.map(([a,b]) =>
    cells.get(a + '_' + b).extent.map((v,k) => k < 2 ? Math.floor(v) : Math.ceil(v)));
  const encode = (source, row) => part(source, row, layers, walker);
  const index = (row, key, i) => {
    if (trace && row.spans)
      for (const [id, start, count] of row.spans) (bounds[id].spans ??= []).push([key, i, start, count]);
  };
  let packed = [],
    size = 0;
  meta.packs = [];
  function flush() {
    if (packed.length) {
      let key = 'shared' + meta.packs.length;
      meta.packs.push(key);
      write(key, packet(packed));
      packed = [];
      size = 0;
    }
  }
  function push(b) {
    packed.push(b);
    size += b.byteLength;
    if (size >= 8000000) flush();
  }
  const shared = [...common.values()].sort(order);
  for (const row of shared.filter((r) => r.x < 0)) {
    index(row, 'shared' + meta.packs.length, packed.length);
    push(encode(src, row));
  }
  for (let k = mesh.prototypes.length - 1; k >= 0; k--) {
    const proto = mesh.prototypes[k].raw,
      rows = new Map();
    for (let j = 0; j < proto.length; j += 3) {
      const a = pageAt(proto, j),
        i = (j % proto.size) * 12;
      if (!Number.isFinite(a[i] + a[i + 1] + a[i + 2] + a[i + 10])) throw Error('Invalid prototype ' + k + ' at ' + j);
      bucket(rows, 0, 0, -1 - k, a[i + 10] < -5, j);
    }
    for (let row of [...rows.values()].sort(order)) push(encode(proto, row));
  }
  for (const row of shared.filter((r) => r.x >= 0)) {
    index(row, 'shared' + meta.packs.length, packed.length);
    push(encode(src, row));
  }
  flush();
  for (const [x, y] of meta.cells) {
    const key = x + '_' + y;
    write(
      key,
      packet(
        [...cells.get(key).values()].sort(order).map((row, i) => {
          index(row, key, i);
          return encode(src, row);
        }),
      ),
    );
  }
  return bounds;
}
