// Build a file:// gallery using real screenshots and the game's recorded
// camera poses. Neither PNG is resized, reprojected or colour-corrected.
import fs from 'node:fs';
import { PNG } from 'pngjs';
import assert from 'node:assert/strict';
const dir = 'qa/upgrade/';
const text = (file) => fs.readFileSync(dir + file, 'utf8');
const read = (file) =>
  text(file + '/views.jsonl')
    .trim()
    .split('\n')
    .map(JSON.parse);
const meta = JSON.parse(fs.readFileSync('data/catalogue.js', 'utf8').split(' = ')[1].trim().slice(0, -1));
const pairs = [];
for (const subset of ['', '/streets']) {
  const old = read('before' + subset),
    now = read('after' + subset);
  assert.equal(old.length, now.length, 'Incomplete pose set');
  for (let i = 0; i < old.length; i++) {
    const a = old[i],
      b = now[i];
    for (const key of ['id', 'stop', 'query', 'zone', 'backend']) assert.equal(a[key], b[key], key + ' of ' + a.id);
    const [x, y, z, yaw, tilt] = a.location.split(',').map(Number);
    const delta = b.location.split(',').map((v, k) => +(v - a.location.split(',')[k]).toFixed(4));
    const [before, after] = ['before', 'after'].map((p) => p + subset + '/' + b.id + '.png');
    const [c, d] = [before, after].map((p) => PNG.sync.read(fs.readFileSync(dir + p)));
    assert.equal(c.width, d.width);
    assert.equal(c.height, d.height);
    let total = 0,
      count = 0;
    for (let j = 0; j < c.data.length; j += 4) {
      let q = 0;
      for (let k = 0; k < 3; k++) q += Math.abs(c.data[j + k] - d.data[j + k]);
      total += q;
      if (q > 90) count++;
    }
    const n = c.width * c.height;
    const period = Number(new URLSearchParams(b.query).get('period') || 0);
    const pair = {
      id: pairs.length + 1,
      zone: b.zone,
      stop: Number(b.stop),
      title: meta[b.zone].stops[b.stop - 1][2].replace(/^\d+\s{2,}/, '').trim(),
      period,
      backend: b.backend,
      query: b.query,
      before,
      after,
      x,
      y,
      z,
      yaw,
      tilt,
      delta,
      fixed: delta.every((v) => v === 0),
      w: c.width,
      h: c.height,
      mae: +(total / n / 3).toFixed(2),
      pct: +((100 * count) / n).toFixed(2),
    };
    pairs.push(pair);
    if (!pair.fixed) console.log('Different pose', pair.id, pair.query, pair.delta);
  }
}
const result = JSON.stringify(pairs, null, 2);
fs.writeFileSync(dir + 'pairs.json', result);
fs.writeFileSync(
  dir + 'index.html',
  fs.readFileSync('tests/compare-template.html', 'utf8').replace('/*poses*/[]', result.replaceAll('<', '\\u003c')),
);
console.log({ pairs: pairs.length, exact: pairs.filter((p) => p.fixed).length });
