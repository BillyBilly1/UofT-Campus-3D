// Summarize raw frame samples, weighting by the number of frames instead
// of averaging stop percentiles. No screenshot or packet writes.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import assert from 'node:assert/strict';
const base = process.env.EVIDENCE || 'qa/upgrade/stream';
const read = (...p) => JSON.parse(readFileSync(join(base, ...p)));
const sum = (values) => values.reduce((a, b) => a + b, 0);
const round = (x) => +x.toFixed(3);
function stats(values) {
  const ordered = [...values].sort((a, b) => a - b);
  const at = (p) => round(ordered[Math.min(ordered.length - 1, Math.floor(ordered.length * p))] ?? 0);
  return {
    median: at(0.5),
    p95: at(0.95),
    p99: at(0.99),
    max: at(1),
    mean: round(sum(values) / Math.max(1, ordered.length)),
  };
}
function measure(folder) {
  const series = read(folder, 'summary.json');
  const motions = series.map((r, j) =>
    read(folder, String(Math.floor(j / 2)).padStart(2, '0') + '-' + r.label + '-' + r.name + '.json'),
  );
  const times = motions.flatMap((r) => r.times),
    rows = motions.flatMap((r) => r.rows);
  assert.equal(times.length, rows.length);
  assert.equal(new Set(series.map((r) => r.backend)).size, 1);
  const shifts = rows.filter((r) => r.change).length;
  return {
    backend: series[0].backend,
    stops: series.filter((r) => r.name === 'walk').map((r) => r.label),
    frames: times.length,
    duration: round(sum(times) / 1000),
    fps: round((times.length * 1000) / sum(times)),
    minRouteFPS: Math.min(...series.map((r) => r.avgFPS)),
    raf: stats(times),
    over24: times.filter((t) => t > 24).length,
    over40: times.filter((t) => t > 40).length,
    draw: stats(rows.map((r) => r.draw)),
    instances: stats(rows.map((r) => r.instances)),
    loads: stats(rows.filter((r) => r.loads).map((r) => r.schedule)),
    mirrorChanges: shifts,
    wallFrames: rows.filter((r) => r.mirror).length,
    waterFrames: rows.filter((r) => r.sheen != null).length,
    routeRSSMaxMiB: Math.max(...series.map((r) => r.rss)),
    backingMaxMiB: Math.max(...series.map((r) => r.buffers)),
    routeDistance: round(sum(series.map((r) => r.distance))),
  };
}
function aggregate(rows) {
  return Object.fromEntries(Object.keys(rows[0]).map((k) => [k, sum(rows.map((a) => a[k]))]));
}
function projections(variant) {
  const data = Object.values(read('panes-' + variant + '.json'));
  return {
    synthetic: aggregate(data.flatMap((d) => [d.turn, d.zoom, d.travel])),
    trajectory: aggregate(data.flatMap((d) => Object.values(d.replay))),
  };
}
function band(folder) {
  const { pose, width, height, peak, at, still, changes, returns } = read(folder, 'band.json');
  const active = changes.filter((x) => x.step > 0);
  return {
    pose,
    width,
    height,
    peak,
    at,
    still,
    returns,
    largeChanges: stats(active.map((x) => x.changed)),
    mae: stats(active.map((x) => x.mae)),
  };
}
const out = {};
for (const variant of ['before', 'after']) {
  out[variant] = {
    regular: measure(variant),
    fallback: measure(variant + '-gl'),
    dense: measure('stress-' + variant),
    denseGL: measure('stress-' + variant + '-gl'),
    repeatGL: measure('repeat-' + variant + '-gl'),
    planes: projections(variant),
    lod: band(variant + '-band'),
    lodGL: band(variant + '-band-gl'),
  };
}
const runs = ['regular', 'fallback', 'dense', 'denseGL', 'repeatGL'];
for (const suffix of ['', '2']) {
  const names = ['before', 'after'].map((stage) => 'night-' + stage + suffix);
  if (
    !names.every(
      (folder) =>
        existsSync(join(base, folder, 'log')) &&
        readFileSync(join(base, folder, 'log'), 'utf8').includes('Offline checks passed.'),
    )
  )
    continue;
  const key = 'night' + suffix;
  out.before[key] = measure(names[0]);
  out.after[key] = measure(names[1]);
  runs.push(key);
}
for (const run of runs) {
  assert.deepEqual(out.before[run].stops, out.after[run].stops);
  assert.equal(out.before[run].backend, out.after[run].backend);
}
for (const run of ['lod', 'lodGL']) {
  assert.deepEqual(out.before[run].pose, out.after[run].pose);
  assert.equal(out.before[run].width, out.after[run].width);
  assert.equal(out.before[run].height, out.after[run].height);
}
out.instances = read('instance-check.json');
writeFileSync(join(base, 'report.json'), JSON.stringify(out, null, 2));
console.log(JSON.stringify(out, null, 2));
