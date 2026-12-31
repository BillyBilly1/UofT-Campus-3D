// Check the packed file ranges themselves. A city-sized triangle goes into
// shared0 even if its source group has a small, geographic name.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { readPacket } from '../tools/read-packet.js';
function placements(base, zone, meta) {
  const encoded = fs.readFileSync(base + '/data/' + zone + '/sites.js', 'ascii').split('"')[1];
  const raw = readPacket(Buffer.from(encoded, 'base64'));
  const offset = 8 + 16 * raw.readUInt32LE();
  assert.equal(raw.readUInt32LE(offset - 4), meta.instances);
  const rows = new Float32Array(raw.buffer, raw.byteOffset + offset, meta.instances * 9);
  const index = new Map();
  for (let i = 0; i < rows.length; i += 9) {
    const [x, y, z, yaw, s, h, detail, model, tint] = rows.subarray(i, i + 9);
    const key = [x, y, yaw, s, h, detail, model, tint].join(',');
    if (!index.has(key)) index.set(key, []);
    index.get(key).push(z);
  }
  return index;
}
function compareSites(zone, old, meta) {
  // Height of trunk bases can follow a repaved yard. Do not silently
  // accept removed instances, horizontal movement or material changes.
  const was = placements(process.env.BASELINE, zone, old);
  const now = placements('.', zone, meta);
  let heightChanges = 0,
    maxDz = 0;
  for (const [key, before] of was) {
    const current = now.get(key);
    assert(current?.length >= before.length, 'Missing ' + zone + ' site ' + key);
    for (const z of before) {
      const index = current.findIndex((t) => t === z);
      const adjusted = current.splice(index >= 0 ? index : 0, 1)[0];
      if (z !== adjusted) {
        heightChanges++;
        maxDz = Math.max(maxDz, Math.abs(z - adjusted));
      }
    }
  }
  assert(maxDz < 0.2, zone + ' vertical offset');
  return { preserved: old.instances, heightChanges, maxDz: +maxDz.toFixed(3) };
}
const catalogue = JSON.parse(fs.readFileSync('data/catalogue.js', 'utf8').trim().split(' = ')[1].slice(0, -1));
const before =
  process.env.BASELINE &&
  JSON.parse(
    fs
      .readFileSync(process.env.BASELINE + '/data/catalogue.js', 'utf8')
      .trim()
      .split(' = ')[1]
      .slice(0, -1),
  );
const result = {};
for (const [zone, meta] of Object.entries(catalogue)) {
  const campus = zone === 'Campus';
  const parts = JSON.parse(fs.readFileSync('.cache/' + zone + '-groups.json', 'utf8'));
  if (campus) {
    assert.equal(meta.streetFar, catalogue.Chinatown.far);
    assert.equal(meta.models, meta.streetStart + catalogue.Chinatown.models);
    parts.push(...JSON.parse(fs.readFileSync('.cache/Campus-market-groups.json', 'utf8')));
  }
  const groups = parts.filter(
    (q) =>
      /world\/(spadina\/|campus\/(spadina-north|spadina-link|spadina-west|dupont)\/|chinatown\/spadina-south\/)/.test(q.file) ||
      q.name === 'Bloor / side street return 357491' ||
      q.name.startsWith('510 / Queen') ||
      q.name.startsWith('510 / Sullivan') ||
      q.name.startsWith('TTC / 510 Spadina at Sullivan'),
  );
  const known = new Set(meta.cells.map((pair) => pair.join('_')));
  let shared = 0,
    faces = 0;
  const cells = new Set();
  for (const g of groups) {
    assert(g.bounds.every(Number.isFinite) && g.triangles > 0, g.name);
    let sum = 0;
    for (const [key, , , n] of g.spans) {
      assert.equal(n % 3, 0);
      sum += n / 3;
      if (key.startsWith('shared')) shared += n / 3;
      else {
        assert(known.has(key), key);
        cells.add(key);
      }
    }
    assert.equal(sum, g.triangles, g.name);
    faces += sum;
  }
  assert.equal(meta.width, 64);
  assert(cells.size > 20);
  assert(shared / faces < 0.005, zone + ' streaming share');
  assert(meta.prototypes.length === 2 * meta.models + meta.far + (meta.streetFar ?? 0));
  const size = (base) =>
    fs
      .readdirSync(base + '/data/' + zone)
      .filter((s) => s.endsWith('.js'))
      .reduce((v, s) => v + fs.statSync(base + '/data/' + zone + '/' + s).size, 0);
  const row = (result[zone] = {
    groups: groups.length,
    triangles: faces,
    shared,
    cells: cells.size,
    cellPercent: +((1 - shared / faces) * 100).toFixed(3),
    totalCells: known.size,
    instances: meta.instances,
    bytes: size('.'),
    stops: meta.stops.length,
  });
  if (before) {
    const old = before[zone];
    assert.deepEqual(meta.stops.slice(0, old.stops.length), old.stops);
    Object.assign(row, {
      originalSites: compareSites(zone, old, meta),
      oldCells: old.cells.length,
      oldInstances: old.instances,
      oldBytes: size(process.env.BASELINE),
      oldStops: old.stops.length,
    });
  }
}
console.log(JSON.stringify(result, null, 2));
