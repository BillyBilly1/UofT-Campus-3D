import fs from 'node:fs';
import { local } from './collect.js';
const query = process.argv.slice(2);
const [x, y] = query[0] === '--gps' ? local(+query[1], +query[2]) : query[0].split(',').map(Number);
const oid = Number.isFinite(y) ? null : x;
const zones = query[0] === '--gps' ? ['Campus'] : ['Campus', 'Chinatown'];
const rows = [];
for (const zone of zones) {
  const file = 'assets/' + zone + '/context.txt';
  fs.readFileSync(file, 'utf8')
    .trim()
    .split('\n')
    .forEach((s, i) => {
      const [id, h, n, ...p] = s.split(/\s+/).map(Number);
      for (let j = 0; j < n; j++) rows.push([zone, id, h, p[2 * j], p[2 * j + 1], file + ':' + (i + 1)]);
    });
}
const facades = 'assets/Campus/survey/facades.json';
JSON.parse(fs.readFileSync(facades)).forEach(([a, b, , , z, h, , , id], i) =>
  rows.push(['Campus', id, h, a, b, facades + ' [' + i + ']']),
);
const nearest = new Map();
for (const [zone, id, h, a, b, source] of rows) {
  if (oid != null && id !== oid) continue;
  const d = oid == null ? Math.hypot(a - x, b - y) : 0,
    key = zone + ' ' + id;
  if (!nearest.has(key) || d < nearest.get(key).d) nearest.set(key, { zone, id, h, d, a, b, source });
}
for (const { zone, id, h, d, a, b, source } of [...nearest.values()].sort((a, b) => a.d - b.d).slice(0, 10))
  console.log(zone, 'OID', id, 'vertex', a, b, 'top', h, 'distance', d.toFixed(2), source);
