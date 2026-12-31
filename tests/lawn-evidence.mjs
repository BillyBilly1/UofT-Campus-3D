// Check the paired measurements and station identities, then emit a summary.
// node tests/lawn-evidence.mjs > qa/upgrade/ground-cover/score.json
import { readFileSync } from 'node:fs';
import { strict as assert } from 'node:assert';
import { join } from 'node:path';

const root = process.argv[2] ?? 'qa/upgrade/ground-cover';
const lines = (folder) =>
  readFileSync(join(root, folder, 'results.jsonl'), 'utf8')
    .trim()
    .split('\n')
    .map((s) => JSON.parse(s));
const sum = (values) => values.reduce((a, b) => a + b, 0);
const bound = (values) => ({
  min: Math.min(...values),
  mean: +(sum(values) / values.length).toFixed(2),
  max: Math.max(...values),
});
const score = {};

const original = lines('before'),
  after = lines('after');
assert.equal(original.length, 16);
assert.equal(after.length, original.length);
score.pairs = original.map((entry, i) => {
  const next = after[i];
  for (const k of ['id', 'query', 'location', 'backend', 'engine', 'zone', 'stop'])
    assert.equal(entry[k], next[k], k + ' at ' + i);
  const size = (folder) => {
    const png = readFileSync(join(root, folder, next.id + '.png'));
    assert.equal(png.toString('ascii', 1, 4), 'PNG');
    return [png.readUInt32BE(16), png.readUInt32BE(20)];
  };
  assert.deepEqual(size('before'), size('after'));
  return { frame: next.id, query: next.query, location: next.location, size: size('before') };
});

function performance(folder) {
  const data = lines(folder);
  const memory = data.filter((q) => q.mem).map((q) => q.mem);
  const samples = data.filter((q) => q.walk);
  assert.equal(samples.length, 5);
  const runs = samples.flatMap((q) => [q.walk, q.turn]);
  return {
    readyMs: bound(samples.map((q) => q.readyMs)),
    fps: bound(runs.map((q) => q.fps)),
    slowest1PercentFps: Math.min(...runs.map((q) => q.low1)),
    p99Ms: bound(runs.map((q) => q.p99)),
    maxMs: Math.max(...runs.map((q) => q.max)),
    over40: sum(runs.map((q) => q.over40)),
    backingMiB: bound(memory.map((m) => +(m.backingStorageSize / (1024 * 1024)).toFixed(2))),
    chromePeakMiB: Math.max(...memory.map((m) => m.maxObservedLoadRSSMiB)),
    starts: samples.map((q) => [q.zone, q.stop, q.initial, q.backend, q.width, q.height]),
  };
}
score.before = performance('fps-before');
score.cold = performance('fps-after');
score.recheck = performance('fps-recheck');
score.after = performance('fps-final');
assert.deepEqual(score.before.starts, score.after.starts);
assert.deepEqual(score.before.starts, score.cold.starts);
assert.deepEqual(score.before.starts, score.recheck.starts);
const initial = lines('fps-before').find((q) => q.stop === '38').initial;
for (const folder of ['prewarm-M38', 'prewarm-GL']) {
  const s = lines(folder).filter((q) => q.walk);
  assert(s.length >= 2 && s.every((q) => q.initial === initial));
  score[folder] = {
    backend: s[0].backend,
    readyMs: bound(s.map((q) => q.readyMs)),
    walks: s.map((q) => ({ fps: q.walk.fps, p99: q.walk.p99, max: q.walk.max, over40: q.walk.over40 })),
  };
}
for (const folder of ['route-final', 'route-gl']) {
  const shots = lines(folder);
  const runs = shots.map((s) => s.motion);
  assert.equal(runs.length, 20);
  assert(shots.every((s) => Math.abs(s.metres - s.delta) < 0.6));
  assert(shots.every((s) => s.backend === runs[0].backend));
  score[folder] = {
    backend: runs[0].backend,
    walks: runs.length,
    metres: +sum(shots.map((s) => s.delta)).toFixed(2),
    fps: bound(runs.map((q) => q.fps)),
    frames: sum(runs.map((q) => q.frames)),
    p99Ms: bound(runs.map((q) => q.p99)),
    maxMs: Math.max(...runs.map((q) => q.max)),
    over40: sum(runs.map((q) => q.over40)),
  };
}
assert.notEqual(score['route-final'].backend, score['route-gl'].backend);
const checks = ['a', 'b', 'c'].map((id) => JSON.parse(readFileSync(join(root, 'contacts-6-' + id + '.json'), 'utf8')));
assert.equal(new Set(checks.map((s) => s.seed)).size, 3);
score.rays = checks.map((q) => ({
  seed: q.seed,
  contacts: Object.values(q.contacts).map((m) => ({ n: m.n, off: m.off, occluded: m.occluded, floating: m.floating })),
}));
console.log(JSON.stringify(score, null, 2));
