import { filterGeometry, restoreGeometry } from '../src/engine/geometry/codec.js';
import { readFileSync } from 'node:fs';
import { gzipSync, gunzipSync } from 'node:zlib';
import assert from 'node:assert/strict';
const catalogue = JSON.parse(readFileSync('data/catalogue.js', 'utf8').split(' = ')[1].trim().slice(0, -1));
const selected = process.argv.slice(2);
for (const [zone, meta] of Object.entries(catalogue)) {
  let rawSize = 0,
    compressed = 0,
    filtered = 0,
    old = 0,
    elapsed = 0,
    total = 0;
  for (const key of [...meta.packs, ...meta.cells.map((x) => x.join('_'))]) {
    const id = zone + '/' + key;
    if (selected.length && !selected.includes(id)) continue;
    const current = Buffer.from(readFileSync('data/' + id + '.js', 'utf8').split('"')[1], 'base64');
    const source = restoreGeometry(gunzipSync(current));
    const coded = filterGeometry(source, meta.firstWalker);
    const gz = gzipSync(coded, { level: 4 });
    const unzipped = gunzipSync(gz);
    const t = performance.now(),
      check = restoreGeometry(unzipped);
    const elapsedMs = performance.now() - t;
    assert.equal(Buffer.compare(check, source), 0, id);
    if (!total++) assert.throws(() => restoreGeometry(unzipped.subarray(0, unzipped.length - 1)));
    elapsed += elapsedMs;
    compressed += gz.length;
    old += current.length;
    filtered += coded.byteLength;
    rawSize += source.byteLength;
    if (selected.length)
      console.log(JSON.stringify({ id, raw: source.length, before: current.length, after: gz.length, ms: elapsedMs }));
  }
  console.log(JSON.stringify({ zone, rawSize, old, compressed, filtered, elapsed, total }));
}
