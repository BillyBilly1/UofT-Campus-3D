// Compare the cache stress route in the same exported city. "all" measures
// live renderer buffers, not driver allocations or maximum process memory.
import { strict as assert } from 'node:assert';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { PNG } from 'pngjs';
const dir = process.env.EVIDENCE || 'qa/upgrade/stream/cache';
const read = (...p) => readFileSync(join(dir, ...p));
function summarize(rows) {
  const result = { stops: rows.length };
  for (const [label, get] of Object.entries({
    gpuMiB: (r) => r.active.all + (r.parked?.all || 0),
    idleMiB: (r) => r.active.hidden,
    backingMiB: (r) => r.backing,
    processMiB: (r) => r.rss,
    loadMs: (r) => r.ms,
    worstFrameMs: (r) => r.draw.max,
  })) {
    const a = rows.map(get);
    result[label] = { mean: +(a.reduce((v, n) => v + n, 0) / a.length).toFixed(2), max: Math.max(...a) };
  }
  return result;
}
function compare(prefix, suffix) {
  const a = prefix + 'base' + suffix,
    b = prefix + 'check' + suffix;
  const load = (name) => {
    const log = read(name, 'log').toString().trim();
    assert.equal(log, 'Offline checks passed. No remote requests or page exceptions.');
    return JSON.parse(read(name, 'summary.json'));
  };
  const left = load(a),
    right = load(b);
  assert.equal(left.length, right.length);
  const photos = [];
  for (const [i, r] of left.entries()) {
    const s = right[i];
    assert.equal(r.n, s.n);
    assert.equal(r.backend, s.backend);
    assert.deepEqual(r.pose, s.pose);
    assert.equal(r.active.drawn, s.active.drawn, 'visible instance buffers');
    if (s.parked) assert(s.parked.tiles <= 16, 'parked tile budget');
    if (!prefix || r.n !== 13) continue;
    const images = [a, b].map((name) => PNG.sync.read(read(name, 'stop-' + i + '.png')));
    const [x, y] = images;
    assert(x.width === y.width && x.height === y.height);
    // The centre crop includes branches and the canopy at eye level.
    // Wind phase can differ between browser sessions.
    let changed = 0,
      delta = 0,
      count = 0,
      light = 0;
    for (let py = 0; py < y.height * 0.5; py++)
      for (let px = Math.floor(y.width * 0.2); px < y.width * 0.8; px++) {
        let sum = 0;
        const start = (py * y.width + px) * 4;
        for (let j = start; j < start + 3; j++) {
          sum += Math.abs(x.data[j] - y.data[j]);
          light += y.data[j];
        }
        count++;
        delta += sum;
        changed += sum > 90;
      }
    assert(light / count > 30, 'empty frame');
    photos.push({ i, mae: +(delta / count / 3).toFixed(2), largePercent: +((100 * changed) / count).toFixed(2) });
  }
  return { before: summarize(left), after: summarize(right), photos };
}
const output = {
  gpu: compare('', ''),
  gl: compare('', '-gl'),
  naturalGPU: compare('natural-', ''),
  naturalGL: compare('natural-', '-gl'),
};
function loop(folder) {
  const samples = JSON.parse(read(folder, 'summary.json'));
  const ends = samples.filter((row) => row.n === -33);
  const totals = ends.map((row) => +(row.active.all + row.parked.all).toFixed(2));
  const counts = ends.map((row) => row.geometries);
  return {
    rounds: ends.length,
    finalResidentMiB: totals,
    geometries: counts,
    backingMiB: ends.map((r) => r.backing),
    rssMiB: ends.map((r) => r.rss),
    lifecycle: ends.map((r) => r.lifecycle).filter(Boolean),
  };
}
for (const name of ['long-base', 'long', 'long-base-gl', 'long-gl', 'watch', 'watch-gl']) {
  if (!existsSync(join(dir, name, 'summary.json'))) continue;
  if (!read(name, 'log').toString().includes('Offline checks passed.')) continue;
  output[name] = loop(name);
}
writeFileSync(join(dir, 'summary.json'), JSON.stringify(output, null, 2));
console.log(JSON.stringify(output));
