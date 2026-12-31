// Independent check of grass contacts, using the actual emitted vertices and
// the final instance jitter. Run after a full build. --rays checks all cells.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { readPacket } from '../tools/read-packet.js';
import { Pasture, GroundCover } from '../src/engine/renderer/ground-cover.js';
import { modelCount, diameter } from '../src/world/campus/landscape/tree-sites.js';
import * as T from 'three/webgpu';

const catalogue = JSON.parse(readFileSync('data/catalogue.js', 'utf8').split(' = ')[1].trim().slice(0, -1));
const meta = catalogue.Campus;
assert(meta.lawn && !catalogue.Chinatown.lawn);
const compressed = (key) => Buffer.from(readFileSync('data/Campus/' + key + '.js', 'ascii').split('"')[1], 'base64');
const zipped = compressed('lawn');
const restored = readPacket(zipped),
  bytes = restored.buffer.slice(restored.byteOffset, restored.byteOffset + restored.byteLength);
const area = new Pasture(bytes),
  stats = { raw: bytes.byteLength, gzip: zipped.byteLength, tiles: area.table.size, covered: 0 };
assert(bytes.byteLength < 12 * 1024 * 1024);
assert.throws(() => new Pasture(bytes.slice(0, -8)));
assert.throws(() => new Pasture(Uint32Array.of(1, 1, 2, 1, 1).buffer));
const control = [
  [638, -47, 95],
  [642, -89, 95],
  [612, 150, null],
  [642, 524, null],
  [403, -70, null],
  [526.1, -241, null],
  [715, 277, null],
  [670, -174, 95],
  [638, -175, null],
  [693, 79, null],
  [642, -15, null],
  [590, -189, null],
];
function sample(x, y) {
  const tileX = Math.floor(x / 8) * 8,
    tileY = Math.floor(y / 8) * 8;
  const n = area.table.get((tileX << 16) | (tileY & 65535));
  if (!n) return null;
  const h = area.read(n)[Math.floor((y - tileY) * 8) * 64 + Math.floor((x - tileX) * 8)];
  return h ? (h & 8191) - 1024 : null;
}
for (const [x, y, mm] of control) assert.equal(sample(x, y), mm, x + ',' + y);

let count = 0;
for (const off of area.table.values()) {
  const data = area.read(off);
  for (const c of data) if (c) count++;
}
stats.covered = count / 64;
assert(stats.covered > 275000 && stats.covered < 500000);
// Check the actual emitted site stream. No candidate, including a candidate
// on a neighbouring tile, may begin on a tree centre or inside its root flare.
{
  const sites = readPacket(compressed('sites'));
  const offset = 8 + sites.readUint32LE() * 16;
  const positions = new Float32Array(sites.buffer, sites.byteOffset + offset, sites.readUint32LE(offset - 4) * 9);
  let trees = 0,
    checks = 0;
  for (let i = 0; i < positions.length; i += 9) {
    const model = positions[i + 7];
    if (model >= modelCount) continue;
    const x = positions[i],
      y = positions[i + 1];
    const radius = diameter[model] * 0.005 * positions[i + 4] + 0.25;
    assert.equal(sample(x, y), null, 'tree centre');
    for (let side = 0; side < 16; side++) {
      const a = (side * Math.PI) / 8;
      assert.equal(sample(x + radius * Math.cos(a), y + radius * Math.sin(a)), null, 'tree rim');
      checks++;
    }
    trees++;
  }
  assert(trees > 3000);
  stats.trees = { trees, checks };
}
const holder = new T.Group();
const cover = new GroundCover(bytes, holder, {
  viewer: { value: new T.Vector3() },
  material: new T.MeshBasicMaterial(),
});
assert.equal(holder.children.length, 1);
assert(cover.mesh.castShadow && cover.mesh.receiveShadow);
const active = () => cover.mesh.geometry.instanceCount;
const stride = cover.fields.stride;
const first = () => {
  const n = active();
  const data = cover.fields.array.slice(0, n * stride);
  assert(data.every(Number.isFinite));
  return data;
};
cover.update(612, 150, 156);
assert(cover.mesh.visible && active() === 1);
assert.deepEqual([...first()], [612, 150, 0, 1, 0, 0, 0, 0, 0, 0], 'empty first frame has zero scale');
const prime = cover.fields.version;
cover.update(612, 150, 156);
assert.equal(cover.fields.version, prime);
assert(!cover.mesh.visible && active() === 0, 'no persistent work outside lawns');
cover.update(638, -47, 156);
const original = first();
const version = cover.fields.version;
cover.update(638, -46.92, 156);
assert.equal(cover.fields.version, version);
cover.update(612, 150, 156);
assert(!cover.mesh.visible, 'hockey pitch');
cover.update(638, -47, 156);
assert.deepEqual(first(), original, 'deterministic return after crossing cells');
stats.quality = [];
for (const range of [98, 156, 226]) {
  cover.update(638, -47, range);
  const times = [],
    counts = [];
  for (let i = 0; i < 160; i++) {
    const t = performance.now();
    cover.update(620 + (i % 40) * 1.42, -107 + Math.floor(i / 40) * 9.21, range);
    times.push(performance.now() - t);
    counts.push(active());
  }
  const p = (q) => +times[Math.min(times.length - 1, Math.floor(times.length * q))].toFixed(3);
  times.sort((a, b) => a - b);
  stats.quality.push({
    range,
    maxRoots: Math.max(...counts),
    trianglesPerRoot: cover.mesh.geometry.index.count / 3,
    medianMs: p(0.5),
    p95Ms: p(0.95),
    maxMs: p(1),
  });
}
assert(stats.quality[2].maxRoots > stats.quality[1].maxRoots && stats.quality[1].maxRoots > stats.quality[0].maxRoots);

// Replay the 23.27 m brick lane sweep from the paired M38 run, including
// movement below the refresh threshold. CPU only, without geometry draws.
{
  const path = [];
  let peak = 0,
    uploads = 0,
    initial = 0;
  for (let i = 0; i <= 312; i++) {
    const prior = cover.fields.version;
    const t = performance.now();
    cover.update(508.13 + (i * (531.215 - 508.13)) / 312, 121.703 + (i * (118.787 - 121.703)) / 312, 156);
    const elapsed = performance.now() - t;
    if (i === 0) initial = elapsed;
    else path.push(elapsed);
    if (cover.fields.version !== prior) uploads++;
    peak = Math.max(peak, active());
  }
  path.sort((a, b) => a - b);
  stats.brickPath = {
    peak,
    uploads,
    firstMs: +initial.toFixed(3),
    p99Ms: +path[Math.floor(0.99 * path.length)].toFixed(3),
    maxMs: +path.at(-1).toFixed(3),
  };
}

// At the farthest point before a cache refresh, compare each noncollapsed
// blade against a fresh gather centred exactly there. IDs are quantised
// positions, with 12.5 cm cells and independently jittered roots.
stats.continuity = [];
for (const range of [98, 156, 226]) {
  const fresh = new Float32Array(cover.fields.array.length);
  const visible = (buf, n, x, y, scale) => {
    const keys = new Set();
    for (let i = 0; i < n * stride; i += stride) {
      const d2 = (buf[i] - x) ** 2 + (buf[i + 1] - y) ** 2;
      if (d2 >= (buf[i + 3] * scale) ** 2) continue;
      keys.add(Math.round(buf[i] * 1000) * 2 ** 21 + Math.round(buf[i + 1] * 1000));
    }
    return keys;
  };
  let checked = 0;
  for (let step = 0; step < 18; step++) {
    const x = 628 + step * 1.69,
      y = -75 + step * 2.282;
    cover.update(x, y, range);
    const angle = step * 2.399;
    const u = x + Math.cos(angle) * 1.229,
      v = y + Math.sin(angle) * 1.229;
    const ver = cover.fields.version;
    cover.update(u, v, range);
    assert.equal(ver, cover.fields.version);
    const factor = cover.viewer.value.z;
    const n = area.gather(u, v, factor, fresh);
    const refreshed = visible(fresh, n, u, v, factor);
    const held = visible(cover.fields.array, active(), u, v, factor);
    assert.deepEqual(held, refreshed, 'grass LOD continuity');
    checked += held.size;
  }
  stats.continuity.push({ range, checked });
}

if (process.argv.includes('--rays')) {
  const samples = [],
    bins = new Map();
  let seed = +(process.env.GRASS_SEED ?? 60517);
  stats.seed = seed;
  const next = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const cell = (x) => Math.floor(x / 4);
  function point(x, y, z, label) {
    const ray = { x, y, z, top: -Infinity, label };
    samples.push(ray);
    const key = cell(x) * 65536 + cell(y);
    if (!bins.has(key)) bins.set(key, []);
    bins.get(key).push(ray);
  }
  for (const key of area.table.keys()) {
    const tile = area.tile((key >> 16) / 8, ((key << 16) >> 16) / 8);
    const roots = tile.placements;
    if (!tile.used) continue;
    for (let i = 0; i < 3; i++) {
      const p = Math.floor(next() * (tile.used / stride)) * stride;
      const x = roots[p],
        y = roots[p + 1],
        z = roots[p + 2];
      point(x, y, z, 'centre');
      const angle = next() * Math.PI * 2;
      const dx = 0.064 * Math.cos(angle),
        dy = 0.064 * Math.sin(angle);
      point(x + dx, y + dy, z + roots[p + 8] * dx + roots[p + 9] * dy, 'edge');
    }
  }
  for (const key of [...meta.packs, ...meta.cells.map((v) => v.join('_'))]) {
    const b = readPacket(compressed(key));
    let off = 4;
    for (let n = b.readUInt32LE(); n; n--) {
      const [joint, pane, nv, nt] = new Int32Array(b.buffer, b.byteOffset + off, 4);
      off += 16;
      const stride = joint === meta.firstWalker ? 28 : 24,
        base = b.byteOffset + off;
      off += nv * stride + nt * 4;
      if (joint) continue;
      const xyz = new Float32Array(b.buffer, base, 3 * nv);
      const tag = new Float32Array(b.buffer, base + 20 * nv, nv);
      const colour = new Uint32Array(b.buffer, base + 16 * nv, nv);
      const idx = new Uint32Array(b.buffer, base + stride * nv, nt);
      for (let q = 0; q < nt; q += 3) {
        const i = idx[q] * 3,
          j = idx[q + 1] * 3,
          k = idx[q + 2] * 3;
        const x = xyz[i],
          y = xyz[i + 1],
          z = xyz[i + 2];
        const u = xyz[j] - x,
          v = xyz[j + 1] - y,
          a = xyz[k] - x,
          d = xyz[k + 1] - y;
        const den = u * d - v * a;
        if (den < 1e-7 || Math.min(z, xyz[j + 2], xyz[k + 2]) > 6) continue;
        const bottom = cell(y + Math.min(0, v, d)),
          top = cell(y + Math.max(0, v, d));
        const left = cell(x + Math.min(0, u, a)),
          right = cell(x + Math.max(0, u, a));
        for (let column = left; column <= right; column++)
          for (let row = bottom; row <= top; row++) {
            const group = bins.get(column * 65536 + row);
            if (!group) continue;
            for (const ray of group) {
              const s = ((ray.x - x) * d - (ray.y - y) * a) / den;
              const t = ((ray.y - y) * u - (ray.x - x) * v) / den;
              if (s < 0 || t < 0 || s + t > 1) continue;
              const level = z + (xyz[j + 2] - z) * s + (xyz[k + 2] - z) * t;
              if (level > ray.z + 0.22) {
                if (!ray.overhead || level < ray.overhead.level) {
                  ray.overhead = { level, tag: +tag[idx[q]].toFixed(5), colour: colour[idx[q]].toString(16), key };
                }
                continue;
              }
              if (Math.abs(tag[idx[q]] + 0.692) < 0.00001) {
                ray.blade = true;
                continue;
              }
              if (level > ray.top) {
                ray.top = level;
                ray.tag = +tag[idx[q]].toFixed(5);
                ray.colour = colour[idx[q]].toString(16);
                ray.key = key;
              }
            }
          }
      }
    }
  }
  const metrics = {};
  for (const label of ['centre', 'edge']) {
    const rays = samples.filter((r) => r.label === label);
    const off = rays.filter((q) => q.tag !== 0.0217 && q.tag !== -0.693);
    const high = rays.filter((q) => q.z - q.top > 0.005);
    const low = rays.filter((q) => q.top - q.z > 0.01);
    metrics[label] = {
      n: rays.length,
      belowObjects: rays.filter((r) => r.overhead).length,
      overhead: rays.filter((r) => r.overhead).slice(0, 8),
      interwoven: rays.filter((r) => r.blade).length,
      off: off.length,
      floating: high.length,
      occluded: low.length,
      examples: [...off.slice(0, 4), ...high.slice(0, 3), ...low.slice(0, 4)],
    };
  }
  stats.contacts = metrics;
  // A few tiny scraps of litter or an overhanging leaf can be hit before
  // the soil. Report them, and fail if there is a systematic registration
  // error (one in 2,000) or missing coverage anywhere in the district.
  for (const m of Object.values(metrics)) {
    assert(m.n > 30000);
    assert(Math.max(m.off, m.occluded, m.floating) / m.n < 0.0005, JSON.stringify(m));
  }
}
console.log(JSON.stringify(stats, null, 2));
