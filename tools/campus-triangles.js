// Read the same per-cell parts as the offline renderer. Spans associate
// authoring groups (which can straddle packets) with ranges of indices.
import { Reader } from '../src/engine/streaming/packet.js';
import { readPacket } from './read-packet.js';

export function addRanges(spans, group, owner) {
  for (const [key, part, start, count] of group.spans ?? []) {
    if (!spans.has(key)) spans.set(key, new Map());
    const batch = spans.get(key);
    if (!batch.has(part)) batch.set(part, []);
    batch.get(part).push([owner, start, start + count]);
  }
}

export function* campusTriangles(read, catalogue, spans, prototype) {
  for (const [key, batch] of spans) {
    const packet = readPacket(Buffer.from(read('data/Campus/' + key + '.js').split('"')[1], 'base64'));
    const input = new Reader(packet.buffer.slice(packet.byteOffset, packet.byteOffset + packet.length));
    for (let j = 0, n = input.number(); j < n; j++) {
      const tag = input.number(),
        pane = input.number(),
        count = input.number(),
        len = input.number();
      const p = input.array(Float32Array, 3 * count);
      input.array(Uint32Array, count); // packed normals
      const rgb = input.array(Uint32Array, count);
      const material = input.array(Float32Array, count);
      if (tag === catalogue.firstWalker) input.array(Uint32Array, count);
      const indices = input.array(Uint32Array, len);
      if (tag < 0 && prototype) prototype(-1-tag, material);
      // A null selection requests all static surfaces, even when
      // an authoring group has no recorded range in this packet.
      if (batch === null) {
        if (tag === 0) yield { p, rgb, material, indices, pane, key, part: j };
      } else if (batch.has(j)) yield { p, rgb, material, indices, pane, runs: batch.get(j) };
    }
    input.check();
  }
}
