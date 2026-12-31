// Build a self-contained local index over two saved tours, without fetching external media.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { parkFirst, parkViews } from '../src/simulation/campus/park-east.js';
import { parkStreetViews } from '../src/ui/park-names.js';
import { local } from './collect.js';

const root = 'qa/park-east/';
const read = (path) => fs.readFileSync(path, 'utf8');
const tour = (dir) => new Map(JSON.parse(read(root + dir + '/tour.json')).map((item) => [item.name, item]));
const before = tour('before'),
  after = tour('after');
const groups = [];
let section;
for (const line of read('docs/park-east.md').split('\n')) {
  if (line.startsWith('## ')) section = line.slice(3);
  if (!line.includes(' | M')) continue;
  const [title, ids, note, source] = line.split(' | ');
  const stops = [...ids.matchAll(/M(\d+)/g)].map((m) => Number(m[1]));
  const markdown = /\[([^\]]*)\]\((https?:\/\/[^)]+)\)/g;
  const links = [...source.matchAll(markdown)].map(([, text, url]) => [text, url]);
  const extra = source
    .replace(markdown, '')
    .split(' · ')
    .map((s) => s.trim())
    .filter(Boolean);
  assert.ok(stops.length && (links.length || extra.length), title);
  groups.push({ section, title, stops, note, links, extra });
}
function location(x, y, yaw) {
  const a = 444.1188778580719,
    b = 128.71377430210822,
    r = Math.hypot(a, b);
  const lat = 43.6609264355332 + (x * b + y * a) / r / 111105.63493802775;
  const lon = -79.4031284576122 + (x * a - y * b) / r / 80660.77906857332;
  assert.deepEqual(local(lon, lat), [x, y]);
  const heading = (90 - yaw - (Math.atan2(b, a) * 180) / Math.PI + 360) % 360;
  return { lat: +lat.toFixed(7), lon: +lon.toFixed(7), heading: +heading.toFixed(1) };
}
function frame(record, dir, name, stop, x, y, yaw, pitch) {
  assert.ok(record && record.stop === stop, dir + '/' + name + ' M' + stop);
  const [u, v, z, az, el] = record.pose;
  assert.ok(
    Math.hypot(u - x, v - y) < 0.4 && Math.abs(((az - yaw + 540) % 360) - 180) < 0.2 && Math.abs(el - pitch) < 0.2,
    name,
  );
  assert.ok(fs.statSync(root + dir + '/' + name + '.jpg').size > 12000, name);
  return z;
}
const periods = [
  ['', 'Day'],
  ['-sunset', 'Sunset'],
  ['-night', 'Night'],
];
const views = parkViews.map(([name, x, y, yaw, pitch, zh, en], i) => {
  const stop = i + parkFirst,
    old = before.get(name);
  const matches = groups.filter((g) => g.stops.includes(stop));
  assert.equal(matches.length, 1, 'One evidence entry per view M' + stop);
  const oldZ = frame(old, 'before', name, stop, x, y, yaw, pitch);
  for (const [suffix, period] of periods) {
    const rec = after.get(name + suffix);
    frame(rec, 'after', name + suffix, stop, x, y, yaw, pitch);
    assert.equal(rec.period, period);
    assert.equal(rec.zone, 'Campus');
  }
  return {
    name,
    stop,
    zh,
    en,
    group: groups.indexOf(matches[0]),
    pitch,
    ...location(x, y, yaw),
    fixed: old.fixed,
    oldZ,
    z: after.get(name).pose[2],
  };
});
assert.equal(groups.flatMap((g) => g.stops).length, views.length);
assert.equal(after.get('transfer').zone, 'Chinatown');
assert.equal(after.get('return').zone, 'Campus');
assert.ok(fs.statSync(root + 'after/plant-court.jpg').size > 12000);
const summary = {
  first: parkFirst,
  last: views.at(-1).stop,
  viewpoints: views.length,
  sourceGroups: groups.length,
  sourceLinks: new Set(groups.flatMap((g) => g.links.map(([, url]) => url))).size,
  modelsWithStreetViews: parkStreetViews.length,
  fixedBefore: views.filter((v) => v.fixed).length,
  beforeFrames: views.length,
  afterFrames: views.length * periods.length,
  courtSideFrames: 1,
  districtTransitions: 2,
  renderers: [...new Set([...after.values()].map((v) => v.backend))],
};
const data = JSON.stringify({ views, groups, summary }).replaceAll('<', '\\u003c');
const template = read('tools/park-east-review.html');
assert.ok(template.includes('__DATA__'));
fs.writeFileSync(
  root + 'index.html',
  template.replace('__DATA__', () => data),
);
fs.writeFileSync(root + 'summary.json', JSON.stringify(summary, null, 2) + '\n');
console.log(summary);
