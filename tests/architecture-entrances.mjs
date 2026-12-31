// Match OSM entrance nodes to an exterior face from the civic solid. Do not
// spread the same node across three adjacent fragments of a curved building.
// The game only needs this compact subset of the development surveys.
import { readFileSync, writeFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { strict as assert } from 'node:assert';

const source = JSON.parse(gunzipSync(readFileSync('assets/Campus/walks.json.gz'))).features;
const walls = JSON.parse(readFileSync('assets/Campus/survey/facades.json'));
export function matchEntrances() {
  const points = [];
  for (const [id, tags, geometry] of source) {
    if (!tags.entrance || tags.entrance === 'no' || tags.railway || geometry.length !== 1) continue;
    const [[x, y]] = geometry;
    let best = 1.65,
      winner;
    for (const [x1, y1, x2, y2, z, h, , , oid] of walls) {
      if (z > 0.26 || h < 2.9) continue;
      const length = Math.hypot(x2 - x1, y2 - y1);
      if (length < 0.03) continue;
      const dx = (x2 - x1) / length,
        dy = (y2 - y1) / length;
      const offset = (x - x1) * dx + (y - y1) * dy;
      const clamped = Math.max(0, Math.min(length, offset));
      const dist = Math.hypot(x - x1 - clamped * dx, y - y1 - clamped * dy);
      if (dist >= best) continue;
      best = dist;
      if (length < 1.63 || Math.min(offset, length - offset) < 0.57) {
        winner = undefined;
        continue;
      }
      const main = tags.entrance === 'main';
      const service = ['emergency', 'exit', 'service', 'staff'].includes(tags.entrance);
      winner = [oid, +x1.toFixed(2), +y1.toFixed(2), +offset.toFixed(2), main ? 1 : service ? 2 : 0, Math.abs(id)];
    }
    if (winner) points.push(winner);
  }
  return points.sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2] || a[3] - b[3]);
}
const values = matchEntrances();
const filename = 'src/world/campus/buildings/trail-doors.js';
const lines = [
  '// © OpenStreetMap contributors, ODbL. Derived from assets/Campus/walks.json.gz.',
  '// Civic feature, baseline start X/Y, station in metres, type (1 main, 2 service), OSM node.',
  '// Refresh with node tests/architecture-entrances.mjs --write.',
  'export const entrances = [',
  ...values.map((r) => '  [' + r.join(', ') + '],'),
  '];',
  '',
];
if (process.argv.includes('--write')) writeFileSync(filename, lines.join('\n'));
assert.equal(readFileSync(filename, 'utf8'), lines.join('\n'));
console.log('OSM entrances geometry candidates', values.length);
