// Run against real packets, including long placements near the outer fog.
// Distinguish a model's centre from actual authored vertices inside the view.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import * as T from 'three/webgpu';
import { readPacket } from '../tools/read-packet.js';
import { unpack } from '../src/engine/streaming/packet.js';
globalThis.window = {
  Toronto: JSON.parse(fs.readFileSync('data/catalogue.js', 'utf8').split(' = ')[1].trim().slice(0, -1)),
};
const { District } = await import('../src/engine/streaming/district.js');
const { canopyBands } = await import('../src/engine/materials/canopy.js');
const mock = new T.MeshBasicMaterial();
async function setup(zone) {
  const d = new District(zone, { model: mock, modelGlass: mock, crown: mock, sprays: mock });
  const sample = (k) => fs.readFileSync('data/' + zone + '/' + k + '.js', 'ascii').split('"')[1];
  const buf = readPacket(Buffer.from(sample('sites'), 'base64'));
  d.sites = new Float32Array(buf.buffer, buf.byteOffset + 8 + buf.readUInt32LE() * 16, d.meta.instances * 9);
  d.indexSites();
  for (const key of d.meta.packs) {
    const parts = await unpack({ encoded: sample(key), layout: d.layout });
    d.decode(
      parts.filter((p) => p.tag < 0),
      d.group,
    );
  }
  return d;
}

function inside(parts, data, i, x, y, r) {
  const dx = data[i] - x,
    dy = data[i + 1] - y;
  const c = Math.cos(data[i + 3]) * data[i + 4],
    s = Math.sin(data[i + 3]) * data[i + 4];
  for (const { geo } of parts) {
    const pos = geo.attributes.position.array;
    for (let k = 0; k < pos.length; k += 3) {
      if ((dx + pos[k] * c - pos[k + 1] * s) ** 2 + (dy + pos[k] * s + pos[k + 1] * c) ** 2 < r * r) return true;
    }
  }
  return false;
}

const results = {};
for (const zone of ['Campus', 'Chinatown']) {
  const d = await setup(zone),
    m = d.meta,
    data = d.sites;
  const tallies = (results[zone] = {
    sites: m.instances,
    stops: m.stops.length,
    cameras: 0,
    bands: 0,
    landmarks: 0,
    formerlyClipped: 0,
    active: 0,
    fullBytes: 0,
    dirtyBytes: 0,
  });
  const levels = new Uint8Array(m.instances);
  const shadow = new WeakMap();
  const vec = new T.Vector3();
  function check(x, y, r, edge) {
    d.updateInstances(x, y, r);
    tallies.cameras++;
    levels.fill(0);
    for (const [id, parts] of d.prototypes) {
      const list = d.bins[id],
        layer = Math.floor(id / m.models);
      for (const i of list) {
        const slot = i / 9;
        const offset = id - 2*m.models - m.far;
        const source = offset >= 0 && offset < m.streetFar ? m.streetStart+offset : id % m.models;
        assert.equal(data[i + 7], source);
        assert.equal(levels[slot] & (1 << layer), 0);
        levels[slot] |= 1 << layer;
        tallies.active++;
      }
      const batches = parts.batches ?? [parts];
      if (parts.batches) {
        const active = batches.flatMap(batch => batch.previous ?? []);
        assert.deepEqual(active.sort((a,b) => a-b), [...list].sort((a,b) => a-b), 'partition lost or repeated an instance');
        for (const batch of batches.slice(1)) {
          assert.equal(batch.length, parts.length);
          for (const [i, part] of batch.entries()) {
            assert.equal(part.geo.index, parts[i].geo.index);
            for (const stream of ['position','normal','color','finish'])
              assert.equal(part.geo.attributes[stream], parts[i].geo.attributes[stream]);
          }
        }
      }
      for (const batch of batches) {
        const list = parts.batches ? batch.previous ?? [] : d.bins[id];
        for (const p of batch) {
          assert.equal(!!p.mesh?.visible, list.length > 0);
          if (!list.length) continue;
          assert.equal(p.geo.instanceCount, list.length);
          // Simulate a periodically culled draw pass that delays pending
          // uploads. A range must survive until its data is consumed.
          if ((id + tallies.cameras) % 7 === 0) continue;
          const { array, stride, updateRanges } = p.buffer;
          if (!shadow.has(p)) shadow.set(p, new Float32Array(array.length).fill(NaN));
          const uploaded = shadow.get(p);
          if (updateRanges.length > 0) tallies.fullBytes += 4 * list.length * stride;
          for (const { start, count } of updateRanges) {
            assert(start >= 0 && count > 0 && start + count <= array.length);
            uploaded.set(array.subarray(start, start + count), start);
            tallies.dirtyBytes += 4 * count;
          }
          p.buffer.clearUpdateRanges();
          for (let j = 0; j < list.length; j++) {
            const i = list[j],
              v = d.placements,
              k = (i / 9) * 10;
            for (let z = 0; z < 10; z++) assert.equal(uploaded[j * stride + z], v[k + z]);
            if (stride === 11) assert.equal(uploaded[j * stride + 10], layer === 1 ? 1 : data[i + 6] <= 0 ? 0 : -1);
            const { center: c, radius } = p.sphere;
            vec.set(
              v[k] + v[k + 6] * (c.x * v[k + 4] - c.y * v[k + 5]),
              v[k + 1] + v[k + 6] * (c.x * v[k + 5] + c.y * v[k + 4]),
              v[k + 2] + v[k + 3] * c.z,
            );
            const outer =
              vec.distanceTo(p.geo.boundingSphere.center) + radius * Math.max(Math.abs(v[k + 3]), Math.abs(v[k + 6]));
            assert(outer <= p.geo.boundingSphere.radius + 1e-4);
          }
        }
      }
    }
    if (edge)
      for (let i = 0; i < data.length; i += 9) {
        const model = data[i + 7];
        const flat = (data[i] - x) ** 2 + (data[i + 1] - y) ** 2;
        if (flat + data[i + 2] ** 2 <= r * r) {
          assert(levels[i / 9]);
          continue;
        }
        if (flat > (r + d.reach[model] * Math.abs(data[i + 4])) ** 2) continue;
        const street = model >= m.streetStart && model < m.streetStart + m.streetFar;
        const layer = model < m.far || street ? 2 : data[i + 6] <= 0 ? 0 : 1;
        const slot = street ? m.far+model-m.streetStart : model;
        if (inside(d.prototypes.get(slot + layer * m.models), data, i, x, y, r - 0.5)) {
          tallies.formerlyClipped++;
          assert(levels[i / 9] & (1 << layer));
        }
      }
    if (d.campus) {
      const { crownStart, crownEnd, sprayStart, sprayEnd } = canopyBands;
      for (const i of d.trees) {
        const v = (data[i] - x) ** 2 + (data[i + 1] - y) ** 2 + data[i + 2] ** 2;
        if (v >= r * r) continue;
        const dist = Math.sqrt(v),
          hero = data[i + 6] <= 0;
        const mask = levels[i / 9];
        if (dist < (hero ? sprayEnd : crownEnd)) assert(mask & 1);
        if (!hero && dist > crownStart && dist < sprayEnd) assert(mask & 2);
        if (dist > sprayStart) assert(mask & 4);
        if ((!hero && dist > crownStart && dist < crownEnd) || (dist > sprayStart && dist < sprayEnd)) tallies.bands++;
        if (hero) tallies.landmarks++;
      }
    }
  }
  for (const r of [98, 156, 226]) for (const [x, y] of m.stops) check(x, y, r, true);
  for (const index of zone === 'Campus' ? [13, 91] : [1, 33]) {
    const [x, y] = m.stops[index - 1];
    for (let j = 0; j < 480; j++) check(x + j * 0.074, y + Math.sin(j * 0.013) * 4, 156, false);
  }
  d.dispose();
}
console.log(JSON.stringify(results, null, 2));
