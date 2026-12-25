// Authoring tools use Node's native gzip checks, then the same lossless
// geometry expansion as the browser. Other data packets pass through.
import { gunzipSync } from 'node:zlib';
import { restoreGeometry } from '../src/engine/geometry/codec.js';
export function readPacket(compressed) {
  const bytes = restoreGeometry(gunzipSync(compressed));
  return Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength);
}
