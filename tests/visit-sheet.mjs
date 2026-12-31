// Build an offline contact index. Every link derives from a real captured pose.
import assert from 'node:assert/strict';
import { statSync, readFileSync, writeFileSync } from 'node:fs';
const root = 'qa/upgrade/';
const sample = process.argv[2] ?? 'release';
assert(/^[\w-]+$/.test(sample));
const folder = 'tour/' + sample + '/';
const rows = readFileSync(root + folder + 'views.jsonl', 'utf8')
  .trim()
  .split('\n')
  .map(JSON.parse);
const stats = {};
const absAngle = (x) => ((x % 360) + 360) % 360;
const times = ['日间', '斜阳', '入夜'];
for (const [zone, count] of [
  ['Campus', 176],
  ['Chinatown', 38],
]) {
  const group = rows.filter((r) => r.zone === zone);
  assert.equal(group.length, count);
  assert.deepEqual(
    group.map((row) => row.stop),
    Array.from({ length: count }, (_, i) => i + 1),
  );
  const maxOffset = Math.max(...group.map((r) => r.offset));
  const views = group.flatMap((r) => r.views);
  const record = (key, sign) => {
    const v = views.reduce((last, next) => (last.light[key] * sign > next.light[key] * sign ? last : next));
    return [v.filename, v.light[key]];
  };
  stats[zone] = {
    count,
    maxOffset,
    images: views.length,
    darkest: record('mean', -1),
    lowestContrast: record('sigma', -1),
    peakDarkArea: record('dark', 1),
    peakWhiteArea: record('clipped', 1),
    fewestLevels: record('distinct', -1),
  };
}
assert.equal(rows.length, 214);
const list = rows.map((r) => {
  const { zone, stop, expected, pose, views, name } = r;
  assert.equal(views.length, 3);
  assert.equal(r.backend, 'WebGPU');
  const frames = views.map(({ zone: area, period, stop: n, pose: eye, filename, light }, i) => {
    assert.equal(period, times[i]);
    assert.equal(n, stop);
    assert.equal(area, zone);
    assert.equal(filename, name + '-' + i);
    assert.deepEqual(eye.slice(0, 3), pose.slice(0, 3));
    assert(eye.every(Number.isFinite));
    assert(statSync(root + folder + filename + '.png').size > 10000);
    assert(light.sigma >= 2 && light.dark <= 0.96 && light.clipped <= 0.96);
    const query = new URLSearchParams({
      zone,
      stop,
      period: i,
      turn: absAngle(eye[3] - pose[3]),
      tilt: eye[4] - pose[4],
    });
    return {
      src: folder + filename + '.png',
      camera: eye.slice(0, 3).concat(absAngle(eye[3]), eye[4]),
      url: '../../UofT%20Campus%203D.html?' + query,
    };
  });
  return { zone, stop, name, title: expected.replace(/^\d+\s+/, ''), frames };
});
const html = readFileSync('tests/visit-sheet.html', 'utf8').replace('/* VIEWS */', () =>
  JSON.stringify(list).replaceAll('<', '\\u003c'),
);
const output = sample === 'release' ? root + 'survey.html' : root + 'survey-preview.html';
writeFileSync(output, html);
writeFileSync(root + folder + 'summary.json', JSON.stringify(stats, null, 2) + '\n');
console.log(stats);
