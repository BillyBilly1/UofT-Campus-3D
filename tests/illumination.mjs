import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import assert from 'node:assert/strict';
import { readLightField } from '../src/engine/renderer/lanterns.js';
import { levels, tile, samples } from '../src/engine/geometry/light-grid.js';
for (const zone of ['Campus', 'Chinatown']) {
  const meta = JSON.parse(readFileSync('.cache/' + zone + '.json'));
  const script = readFileSync('data/' + zone + '/lighting.js', 'ascii');
  const bytes = gunzipSync(Buffer.from(script.split('"')[1], 'base64'));
  const buffer = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.length);
  const atlas = readLightField(buffer);
  assert.throws(() => readLightField(buffer.slice(0, -1)));
  const [, , width, height, side] = new Int32Array(buffer, 0, 5);
  const chart = atlas.index.image.data;
  const field = atlas.bricks.image.data;
  const words = new Uint32Array(field.buffer, field.byteOffset, field.byteLength / 4);
  const find = (x, y) => {
    if (x < 0 || y < 0 || x >= width || y >= height) return 0;
    const i = 4 * (y * width + x);
    return (chart[i] + side * chart[i + 1]) * samples;
  };
  const actual = new Set();
  let lit = 0,
    clipped = 0,
    seams = 0;
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++) {
      const slot = find(x, y);
      if (!slot) continue;
      assert(!actual.has(slot));
      actual.add(slot);
      const right = find(x + 1, y),
        top = find(x, y + 1);
      for (let z = 0; z < levels * 2; z++) {
        const start = side * side * z;
        for (let j = 0; j < tile; j++) {
          if (right) {
            assert.equal(words[start + slot + j * side + tile], words[start + right + j * side]);
            seams++;
          }
          if (top) {
            assert.equal(words[start + slot + tile * side + j], words[start + top + j]);
            seams++;
          }
          if (z < levels)
            for (let i = 0; i < tile; i++) {
              const q = start + slot + j * side + i;
              if (words[q]) lit++;
              if ((words[q] & 255) === 255) clipped++;
            }
        }
      }
    }
  assert.equal(meta.illumination.tiles, actual.size);
  assert.equal(meta.lights.length + (meta.illumination.bakedOnly ?? 0), meta.illumination.sources);
  assert(lit > 10000 && seams > 50000);
  console.log(JSON.stringify({ zone, ...meta.illumination, lit, clipped, seams }));
  atlas.dispose();
}
