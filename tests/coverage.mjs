import { bloorFront } from '../src/world/campus/buildings/bloor/sites.js';
import { bloorLot, bloorRoofs } from '../tools/bloor.js';
import { readPacket } from '../tools/read-packet.js';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import { gunzipSync } from 'node:zlib';
import { createHash } from 'node:crypto';
const read = (f) => fs.readFileSync(f, 'utf8');
const catalogue = (dir) =>
  JSON.parse(
    read(dir + '/data/catalogue.js')
      .split(' = ')[1]
      .trim()
      .slice(0, -1),
  );
const model = catalogue('.');
const baseline = process.env.BASELINE ? catalogue(process.env.BASELINE) : null;
const digest = (data) => createHash('sha256').update(data).digest('hex');
const zipData = (dir, zone, key) =>
  readPacket(Buffer.from(read(dir + '/data/' + zone + '/' + key + '.js').split('"')[1], 'base64'));
const survey = JSON.parse(read('assets/Campus/survey/facades.json'));
const counts = {};
for (const [zone, meta] of Object.entries(model)) {
  const groups = JSON.parse(read('.cache/' + zone + '-groups.json'));
  if (meta.streetStart !== undefined) {
    const market = JSON.parse(read('.cache/' + zone + '-market-groups.json'));
    assert(market.length && market.every(g => g.triangles === 0 ||
      g.bounds.every(Number.isFinite) || g.spans.every(([key]) => key.startsWith('shared'))));
    groups.push(...market);
  }
  const context = read('assets/' + zone + '/context.txt')
    .trim()
    .split('\n');
  const ids = new Set(context.map((x) => x.split(' ')[0]));
  const total = groups.reduce((n, g) => n + g.triangles, 0);
  assert.equal(total * 3, meta.vertices);
  const sites = zipData('.', zone, 'sites');
  const boxes = sites.readUInt32LE(),
    start = 4 + boxes * 16,
    count = sites.readUInt32LE(start);
  assert.equal(boxes, meta.boxes);
  assert.equal(count, meta.instances);
  for (let i = 4; i < sites.length; i += 4) assert(Number.isFinite(sites.readFloatLE(i)));
  for (let j = 0; j < count; j++) {
    const k = sites.readFloatLE(start + 4 + 36 * j + 28);
    assert(Number.isInteger(k) && k >= 0 && k < meta.models);
  }
  const info = (counts[zone] = {
    contextRecords: context.length,
    contextIds: ids.size,
    facadeIds: zone === 'Campus' ? new Set(survey.map((row) => row[8])).size : 0,
    groups: groups.length,
    triangles: total,
    prototypes: meta.prototypes.length,
    prototypeTriangles: meta.prototypes.reduce((a, b) => a + b, 0),
    boxes,
    count,
    lights: meta.lights.length,
    stops: meta.stops.length,
    cells: meta.cells.length,
  });
  if (baseline) {
    const was = baseline[zone];
    for (const key of ['npcEnabled', 'joints', 'models', 'instances', 'boxes', 'firstWalker', 'stride'])
      assert.equal(meta[key], was[key], zone + ' ' + key);
    assert.equal(meta.lights.length, was.lights.length);
    assert.equal(meta.stops.length, was.stops.length);
    assert.equal(meta.prototypes.length, was.prototypes.length);
    const previous = zipData(process.env.BASELINE, zone, 'sites');
    const distance = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
    const pairs = (a, b) => Math.max(0, ...a.map((p, i) => distance(p, b[i])));
    info.maxStopDisplacement = pairs(meta.stops, was.stops);
    info.maxLightDisplacement = pairs(meta.lights, was.lights);
    assert(info.maxStopDisplacement < 0.001);
    for (let i = 0; i < was.stops.length; i++) assert.equal(was.stops[i][2], meta.stops[i][2]);
    function locations(buf, offset, n, step) {
      return Array.from({ length: n }, (_, j) => [
        buf.readFloatLE(offset + step * j),
        buf.readFloatLE(offset + step * j + 4),
      ]);
    }
    info.maxBoxOriginDisplacement = pairs(locations(sites, 4, boxes, 16), locations(previous, 4, boxes, 16));

    info.maxBoxCornerDisplacement = Math.max(
      info.maxBoxOriginDisplacement,
      pairs(locations(sites, 12, boxes, 16), locations(previous, 12, boxes, 16)),
    );
    assert(info.maxBoxCornerDisplacement < 0.002);
    assert(info.maxLightDisplacement < 0.001);
    // Tree and ground-cover batches are traversed in different orders. Require
    // a unique nearby predecessor for every placement, including overlaps.
    const original = locations(previous, start + 4, count, 36),
      current = locations(sites, start + 4, count, 36);
    const buckets = new Map();
    for (const [i, [x, y]] of original.entries()) {
      const key = Math.floor(x) + ',' + Math.floor(y);
      if (!buckets.has(key)) buckets.set(key, []);
      buckets.get(key).push(i);
    }
    const candidates = current.map(([x, y]) => {
      const ids = [];
      for (let i = -1; i <= 1; i++)
        for (let j = -1; j <= 1; j++) {
          for (const k of buckets.get(Math.floor(x) + i + ',' + (Math.floor(y) + j)) ?? [])
            if (distance([x, y], original[k]) < 0.1) ids.push(k);
        }
      return ids.sort((a, b) => distance([x, y], original[a]) - distance([x, y], original[b]));
    });
    const taken = new Map();
    function pair(i, visited) {
      for (const k of candidates[i]) {
        if (visited.has(k)) continue;
        visited.add(k);
        if (!taken.has(k) || pair(taken.get(k), visited)) {
          taken.set(k, i);
          return true;
        }
      }
      return false;
    }
    for (let i = 0; i < count; i++) assert(pair(i, new Set()), 'instance ' + i + ' ' + current[i]);
    info.maxInstanceDisplacement = Math.max(...Array.from(taken, ([k, i]) => distance(original[k], current[i])));

    assert(info.maxInstanceDisplacement < 0.005);
    info.originalTriangles = was.vertices / 3;
    info.originalPrototypeTriangles = was.prototypes.reduce((a, b) => a + b, 0);
    const oldCells = new Set(was.cells.map(String)),
      cells = new Set(meta.cells.map(String));
    info.removedCells = [...oldCells].filter((c) => !cells.has(c));
    info.addedCells = [...cells].filter((c) => !oldCells.has(c));
    assert.equal(info.removedCells.length, 0);
    assert.equal(
      digest(read('assets/' + zone + '/context.txt')),
      digest(read(process.env.BASELINE + '/world/inputs/' + zone + '/context.txt')),
    );
    if (zone === 'Campus')
      for (const f of ['paths', 'guide']) {
        const sha = digest(zipData('.', zone, f));
        assert.equal(sha, digest(zipData(process.env.BASELINE, zone, f)));
        info[f] = sha;
      }
  }
}
// Triangulation may change. Compare the original surveyed features separately
// from triangle ordering, including every secondary façade ID and height.
function layers(path) {
  const data = gunzipSync(fs.readFileSync(path));
  assert.equal(data.toString('ascii', 0, 4), 'UTW4');
  const records = {};
  let pos = 4;
  while (data[pos]) {
    const k = data[pos++],
      count = data.readInt32LE(pos);
    pos += 4;
    if (k === 1) {
      const points = data.readInt32LE(pos);
      pos += 12 + 8 * points + 12 * count;
    } else {
      const name = ['', '', 'curbs', 'crossings', 'lines', 'steps', 'facades', 'planting', 'bands', 'joints'][k];
      assert(name, 'Unknown ' + k + ' at ' + pos);
      const end = pos + 4 * count * [0, 0, 4, 3, 4, 5, 9, 7, 4, 4][k];
      const batch = (records[name] ??= { count: 0, hash: createHash('sha256') });
      batch.count += count;
      batch.hash.update(data.subarray(pos, end));
      pos = end;
    }
  }
  assert.equal(pos + 1, data.length);
  for (const row of Object.values(records)) {
    row.sha256 = row.hash.digest('hex');
    delete row.hash;
  }
  return records;
}
const features = layers('.cache/survey/campus.gz');
// The legislature and Bloor landmarks are independent. Every other surveyed wall must
// still be present with its exact original coordinates, height and ID.
const ordinary = survey.filter((row) => row[8] !== 137696 && !bloorLot(row[8]) && !bloorFront(row[8]));
const roof = bloorRoofs();
const surfaces = JSON.parse(read('assets/Campus/survey/surfaces.json'));
const replacements = surfaces.filter(s => s.surface === 9).flatMap(s => s.polygons.filter(([p]) => roof(s.z,p)));
assert.equal(replacements.length, 43);
assert.equal(survey.filter(row => bloorLot(row[8])).length, 363);
const bloor = JSON.parse(read('.cache/Campus-groups.json')).filter(g => g.file.includes('/buildings/bloor/') && !g.file.endsWith('/returns.js'));
assert.deepEqual(bloor.map(g => g.file.split('/').pop()), ['rom.js','conservatory.js','bata.js','arena.js']);
// ROM now includes the equipment supports above the curatorial roof.
// The crystal tip is checked separately in quad-south. The arena now has
// its measured raised ridge and two hipped ends (quad-rink). The old
// Conservatory test ended at the brass tip in local coordinates. The
// belfry is now on the higher crossing and the iron finial extends above it.
const ihnatowyczFinial = 3.14 + 29.369;
for (const [i,top] of [37.21,ihnatowyczFinial,18.52,19.4].entries()) {
  assert(Math.abs(bloor[i].bounds[5]-top)<.2, bloor[i].name + ' height ' + bloor[i].bounds[5]);
  assert(bloor[i].triangles>10000);
}
const building = JSON.parse(read('.cache/Campus-groups.json')).filter(
  (g) => g.file === 'src/world/campus/buildings/legislature.js',
);
assert.equal(survey.length - ordinary.length, 177 + 363 + survey.filter(row => bloorFront(row[8]) && !bloorLot(row[8]) && row[8] !== 137696).length);
assert.equal(building.length, 1);
assert.equal(building[0].bounds[5], 55.5);
assert.equal(features.facades.count, ordinary.length);
assert.equal(features.facades.sha256, digest(new Float32Array(ordinary.flat())));
if (baseline) assert.deepEqual(features, layers(process.env.BASELINE + '/world/inputs/Campus/campus.gz'));
counts.Campus.surveyRecords = Object.fromEntries(Object.entries(features).map(([key, v]) => [key, v.count]));
console.log(JSON.stringify(counts, null, 2));
