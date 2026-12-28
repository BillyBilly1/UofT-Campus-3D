import assert from 'node:assert/strict';
import { gzipSync, gunzipSync } from 'node:zlib';
import { readFileSync } from 'node:fs';
import { unpack } from '../src/engine/streaming/packet.js';
import { restoreGeometry } from '../src/engine/geometry/codec.js';
const original = globalThis.self;
const native = globalThis.DecompressionStream;
let starts = 0;
globalThis.DecompressionStream = class extends native {
  constructor(type) {
    super(type);
    starts++;
  }
};
const read = (bytes) => unpack({ encoded: bytes.toString('base64') });
const payload = Buffer.from(Array.from({ length: 348193 }, (_, n) => n * 3 + (n >> 3)));
const file = gzipSync(payload);
const wrongCrc = Buffer.from(file),
  wrongLength = Buffer.from(file);
wrongCrc[wrongCrc.length - 6] ^= 1;
wrongLength.writeUInt32LE(payload.length + 524, wrongLength.length - 4);
const broken = [wrongCrc, wrongLength, file.subarray(0, 11), file.subarray(0, file.length - 11)];
try {
  for (const worker of [true, false]) {
    if (worker) globalThis.self = globalThis;
    else delete globalThis.self;
    const n = starts;
    const out = await read(file);
    assert.equal(starts - n, worker ? 1 : 0);
    assert.equal(Buffer.compare(Buffer.from(out), payload), 0);
    for (const sample of broken) await assert.rejects(() => read(sample));
    const small = gzipSync(payload.subarray(0, 19));
    assert.equal((await read(small)).byteLength, 19);
    for (const zone of ['Campus', 'Chinatown']) {
      const meta = JSON.parse(readFileSync('.cache/' + zone + '.json', 'utf8'));
      const layout = { ...meta, campus: zone === 'Campus' };
      const sample = meta.packs[Math.floor(meta.packs.length / 2)];
      const encoded = readFileSync('data/' + zone + '/' + sample + '.js', 'utf8').split('"')[1];
      const bytes = gunzipSync(Buffer.from(encoded, 'base64'));
      const expected = restoreGeometry(bytes);
      // Pooled Node buffers and sliced browser views may not start at offset 0.
      const store = Buffer.alloc(expected.length + 31, 127);
      store.set(expected, 17);
      const raw = store.subarray(17, store.length - 14);
      const a = await unpack({ encoded, layout });
      const b = await unpack({ raw, layout });
      assert.deepEqual(a, b);
      assert.deepEqual(store.subarray(17, store.length - 14), Buffer.from(expected));
      console.log({ worker, zone, sample, parts: a.length, length: expected.length });
    }
  }
} finally {
  if (original !== undefined) globalThis.self = original;
  else delete globalThis.self;
  globalThis.DecompressionStream = native;
}
for (const raw of [
  new Int32Array([-1]),
  new Int32Array([1, 0, 0, 0, 0]),
  new Int32Array([0, 5]),
  new Int32Array([1, 0, 0, -1, -1]),
]) {
  await assert.rejects(() => unpack({ raw: raw.buffer, layout: { firstWalker: 25 } }));
}
console.log('Worker, fallback, sliced buffer, CRC, truncation and invalid mesh counts passed');
