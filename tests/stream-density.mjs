// Rank stops for the stress route by unculled tree geometry in a common
// 156 m circle. This is a workload proxy, not a count of rendered faces.
import fs from 'node:fs';
import { readPacket } from '../tools/read-packet.js';
import { canopyBands } from '../src/engine/materials/canopy.js';
const meta = JSON.parse(fs.readFileSync('data/catalogue.js', 'utf8').split(' = ')[1].trim().slice(0, -1)).Campus;
const bytes = readPacket(Buffer.from(fs.readFileSync('data/Campus/sites.js', 'ascii').split('"')[1], 'base64'));
const data = new Float32Array(bytes.buffer, bytes.byteOffset + 8 + bytes.readUInt32LE() * 16, meta.instances * 9);
const { crownStart, crownEnd, sprayStart, sprayEnd } = canopyBands;
const guard = 0.375;
const stops = meta.stops.map(([x, y, name], j) => {
  const out = { id: j + 1, name, trees: 0, crowns: 0, middle: 0, sprays: 0, oldTriangles: 0, triangles: 0 };
  for (let i = 0; i < data.length; i += 9) {
    const id = data[i + 7];
    if (id >= meta.far) continue;
    const d = Math.hypot(data[i] - x, data[i + 1] - y, data[i + 2]);
    if (d > 156) continue;
    const hero = data[i + 6] <= 0;
    out.trees++;
    if (d <= (hero ? sprayEnd : crownEnd) + guard) {
      out.crowns++;
      out.triangles += meta.prototypes[id];
    }
    if (!hero && d >= crownStart - guard && d <= sprayEnd + guard) {
      out.middle++;
      out.triangles += meta.prototypes[id + meta.models];
    }
    if (d >= sprayStart - guard) {
      out.sprays++;
      out.triangles += meta.prototypes[id + 2 * meta.models];
    }
    const previous = d > 88.32 ? 2 : !hero && d > 19.5 ? 1 : 0;
    out.oldTriangles += meta.prototypes[id + previous * meta.models];
  }
  return out;
});
console.log(
  JSON.stringify(
    stops.sort((a, b) => b.triangles - a.triangles),
    null,
    2,
  ),
);
