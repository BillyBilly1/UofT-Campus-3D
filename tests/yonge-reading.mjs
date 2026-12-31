// 927 Yonge, the north display window. Read the actual built cell instead
// of the modelling data so that indexing, deduplication and winding matter.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { readPacket } from '../tools/read-packet.js';
import { rise } from '../src/simulation/campus/yonge-profile.js';

const x = 1563.54, y = 1209.79, z = rise((1200.89 + y) / 2);
const meta = JSON.parse(readFileSync('data/catalogue.js', 'utf8').split(' = ')[1].trim().slice(0, -1)).Campus;
const key = Math.floor(x / meta.width) + '_' + Math.floor(y / meta.width);
const raw = readFileSync('data/Campus/' + key + '.js', 'ascii').split('"')[1];
const bytes = readPacket(Buffer.from(raw, 'base64'));
const halves = Array.from({length: 12}, () => ({up: 0, down: 0}));
let off = 4;
for (let n = bytes.readUInt32LE(); n; n--) {
  const [joint, glass, count, indices] = new Int32Array(bytes.buffer, bytes.byteOffset + off, 4);
  const base = bytes.byteOffset + off + 16, size = joint === meta.firstWalker ? 28 : 24;
  off += 16 + count * size + indices * 4;
  if (joint || glass) continue;
  const p = new Float32Array(bytes.buffer, base, 3 * count);
  const ids = new Uint32Array(bytes.buffer, base + count * size, indices);
  for (let q = 0; q < indices; q += 3) {
    const i = ids[q] * 3, j = ids[q + 1] * 3, k = ids[q + 2] * 3;
    if (p[i] < x + .415 || p[i] > x + .868 || p[i+1] < y - 3.5 || p[i+1] > y - .8) continue;
    const depth = (p[i] + p[j] + p[k]) / 3 - x;
    const u = y - (p[i+1] + p[j+1] + p[k+1]) / 3;
    const h = (p[i+2] + p[j+2] + p[k+2]) / 3 - z;
    const col = Math.round((u - 1.197) / .952);
    const row = Math.round((h - .67) / .743);
    if (col < 0 || col > 2 || row < 0 || row > 1) continue;
    const side = u - (1.197 + col * .952);
    const baseZ = .471 + .743 * row + .236 * (depth - .405) / .482 + Math.abs(side) * .312;
    if (Math.abs(side) > .39 || h - baseZ < .009 || h - baseZ > .035) continue;
    const normalZ = (p[j]-p[i])*(p[k+1]-p[i+1]) - (p[k]-p[i])*(p[j+1]-p[i+1]);
    halves[(row*3 + col)*2 + Number(side > 0)][normalZ > 0 ? 'up' : 'down']++;
  }
}
assert.equal(off, bytes.length);
console.log('927 window, triangles facing up and down per half', halves);
for (const half of halves) assert.deepEqual(half, {up: 16, down: 0});
