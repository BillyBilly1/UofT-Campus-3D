// Build a file:// report from real measurements. Keep raw samples alongside
// the report so quantiles, pass costs and memory can be audited offline.
import fs from 'node:fs';
import { gzipSync, gunzipSync } from 'node:zlib';
import { resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { stats } from './stats.mjs';
import { routes, frames } from './routes.mjs';
import { shots } from '../../tools/film/shots.mjs';

const dir = resolve(process.argv[2] || 'qa/realtime');
const get = (f) => JSON.parse(fs.readFileSync(join(dir, f + '.json')));
const has = (f) => fs.existsSync(join(dir, f + '.json'));
const data = { frames: {}, runs: [], diagnostics: [], traces: [], jobs: [], legs: [] };
data.archive = fs.existsSync(join(dir, 'Toronto Walk.zip'));
const valid = (ok, message) => {
  if (!ok) throw Error(message);
};
const actual = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const numbers = (arr, k) => arr.map((x) => x[k]).filter(Number.isFinite);
function samples(run, k) {
  const src = join(dir, run, k + '.json');
  let raw;
  if (fs.existsSync(src)) {
    raw = fs.readFileSync(src);
    const gz = gzipSync(raw);
    valid(raw.equals(gunzipSync(gz)), 'gzip');
    fs.writeFileSync(src + '.gz', gz);
  } else raw = gunzipSync(fs.readFileSync(src + '.gz'));
  return JSON.parse(raw);
}
let first = 0;
for (const [key, s] of Object.entries(shots)) {
  const before = get('frames-before/cameras')[key],
    after = get('frames-after/cameras')[key],
    control = get('frames-sun/cameras')[key];
  valid(
    actual(before.camera, after.camera) && actual(after.camera, control.camera) && actual(control.light, after.light),
    'Camera or sun ' + key,
  );
  data.frames[key] = {
    frame: frames[key],
    time: (first + frames[key]) / 60,
    fov: s.fov,
    light: s.light,
    xyz: after.camera.slice(0, 3),
    values: ['before', 'sun', 'after'].map((k) => get('frames-' + k + '/luma')[key].mae),
  };
  first += s.length;
}
function summary(run, k) {
  const d = samples(run, k);
  const s = stats(d);
  valid(s.seconds >= (k === 'roam' ? 300 : 60), 'Short capture ' + run + '/' + k);
  valid(
    s.samples &&
      s.pixels[0] === (run.includes('high') ? 2599 : 1678) &&
      s.pixels[1] === (run.includes('high') ? 1462 : 944),
    'Pixels / timer ' + run + '/' + k,
  );
  valid(
    d.rows.every((x, i) => x.t >= 0 && (!i || x.dt > 0)),
    'Invalid frame clock',
  );
  valid(k !== 'cross' || (s.transfers.length === 3 && d.rows.some((x) => x.zone === 'Chinatown')), 'Trips');
  const m = d.rows.filter((x) => x.geometries != null);
  const memory = {
    geom: [m[0].geometries, Math.max(...numbers(m, 'geometries')), m.at(-1).geometries],
    cells: [m[0].cells, Math.max(...numbers(m, 'cells')), m.at(-1).cells],
    heap: [m[0].heap, s.heap * 1048576, m.at(-1).heap].map((x) => Math.round(x / 1048576)),
  };
  // Keep a long stall visible even if the other 59 frames were short.
  const peaks = Array(k === 'roam' ? 300 : 60).fill(0);
  for (const { t, dt } of d.rows.slice(1)) {
    const i = Math.min(peaks.length - 1, Math.floor((t - dt) / 1000));
    peaks[i] = Math.max(peaks[i], Math.round(dt * 10) / 10);
  }
  if(k==='roam'){
    for(let i=0;i<10;i++){
      const slice=d.rows.filter(x=>x.t>=i*30000 && x.t<(i+1)*30000);
      const elapsed=slice.map(x=>x.dt).filter(x=>x>0).sort((a,b)=>a-b);
      const fps=a=>1000*a.length/a.reduce((x,y)=>x+y,0);
      const low=f=>fps(elapsed.slice(-Math.ceil(elapsed.length*f)));
      const last=slice.findLast(x=>x.geometries);
      data.legs.push({run,start:i*30,avg:fps(elapsed),low1:low(.01),low01:low(.001),max:elapsed.at(-1),heap:Math.round(last.heap/1048576),geometries:last.geometries,cells:last.cells});
    }
  }
  return { k, run, ...s, config: d.config, memory, peaks, browsers:Math.max(...d.loadSamples.map(x=>x.contenders)) };
}
// Keep the first measurement alongside a separately repeated route.
// Never pick a result by a performance threshold.
data.originals = [];
function routeSummary(run, key) {
  const original = summary(run, key);
  const repeat =
    run === 'after' && key === 'cross' ? 'after-transfer' :
    run === 'before-high' && key === 'dense' ? 'before-high-repeat' : null;
  if (!repeat || !has(repeat + '/stats')) return original;
  const measured = summary(repeat, key);
  for (const prop of ['size', 'quality', 'backend', 'camera', 'range', 'sun', 'light', 'shadow'])
    valid(actual(original.config[prop], measured.config[prop]), key + ' ' + prop);
  data.originals.push(original);
  return measured;
}
const all = [...routes, 'roam'];
for (const k of all) {
  const pair = ['before', 'after'].map((run) => routeSummary(run, k));
  const [a, b] = pair.map((x) => x.config);
  for (const prop of ['size', 'range', 'camera', 'quality', 'backend']) valid(actual(a[prop], b[prop]), k + ' ' + prop);
  data.runs.push(...pair);
}
for (const run of ['before-high', 'after-high'])
  if (has(run + '/stats')) for (const k of Object.keys(get(run + '/stats'))) data.diagnostics.push(routeSummary(run, k));
for (const run of ['before', 'after']) {
  const boot = get(run + '/boot');
  valid(boot.warm?.nav === 'reload' && boot.cold.nav === 'navigate' && !boot.cold.npcs, 'Missing cold/reload');
  data[run] = boot;
  const src = 'threads-' + run;
  if(has(src+'/startup-jobs')){
    const {lanes,cores}=get(src+'/startup-jobs');
    const counts=lanes.map(j=>j.length);
    const workers=get(src+'/startup-threads').filter(t=>t.thread.startsWith('DedicatedWorker'));
    const cpu=workers.map(t=>t.cpuMs).filter(Number.isFinite);
      const times = lanes.flat();
      const span = Math.max(...times.map((t) => t.end)) - Math.min(...times.map((t) => t.start));
      valid(Number.isFinite(span) && span > 0, 'Worker timing ' + run);
      data.jobs.push({run,cores,counts,cpu,span});
  }
  if (has(src + '/stats'))
    for (const [k, s] of Object.entries(get(src + '/stats'))) {
      const t = get(src + '/' + k + '-threads');
      const cpu = (n) => {
        const values = numbers(t.filter((x) => x.thread === n), 'cpuMs');
        return values.length ? values.reduce((a, b) => a + b, 0) : null;
      };
      data.traces.push({
        run,
        k,
        seconds: s.seconds,collections:t.filter(x=>x.thread==='CrRendererMain').reduce((n,t)=>n+t.collections,0),
        maxGC:Math.max(0,...t.filter(x=>x.thread==='CrRendererMain').map(t=>t.maxGC)),
        cpu: ['CrRendererMain', 'CrGpuMain', 'VizCompositorThread', 'Compositor', 'DedicatedWorker thread'].map(cpu),
      });
    }
}
if (has('iterations/stats')) data.iterations = get('iterations/stats');
if (has('clock/stats')) data.clock = get('clock/stats');
if (has('controls/pacing')) data.pacing = get('controls/pacing');
if (['before', 'after'].every((v) => has('r19/' + v + '-annex/stats'))) {
  data.annex = ['before', 'after'].map((v) => summary('r19/' + v + '-annex', 'annex'));
  const [a, b] = data.annex;
  for (const prop of ['size', 'quality', 'backend', 'camera', 'range'])
    valid(actual(a.config[prop], b.config[prop]), 'Annex ' + prop);
}
const cols = [
  'run',
  'k',
  'seconds',
  'n',
  'fps',
  'low1',
  'low01',
  'p95',
  'p99',
  'p999',
  'max',
  'over40',
  'threadMs',
  'cpu',
  'cpu99',
  'sim',
  'pre',
  'gpu',
  'gpu99',
  'span',
  'samples',
  'calls',
  'tris',
  'heap',
  'startRSS',
  'endRSS',
  'load',
  'stream',
  'pixels',
  'browsers',
];
const runs = [...data.runs, ...data.diagnostics, ...(data.annex || [])];
const passes = [...new Set(runs.flatMap((r) => Object.keys(r.stages)))].sort();
const csv = [
  cols.concat(passes),
  ...runs.map((r) => [
    ...cols.map((k) => (k === 'pixels' ? r.pixels.join('x') : r[k])),
    ...passes.map((p) => r.stages[p]),
  ]),
];
fs.writeFileSync(join(dir, 'results.csv'), csv.map((r) => r.join(',')).join('\r\n') + '\r\n');
const template = fs.readFileSync(fileURLToPath(new URL('./report.html', import.meta.url)), 'utf8');
fs.writeFileSync(
  join(dir, 'index.html'),
  template.replace('/*MEASUREMENTS*/', () => JSON.stringify(data)),
);
console.table(
  runs.map(({ run, k, fps, low1, low01, max, cpu, gpu, calls, tris }) => ({
    run,
    k,
    fps,
    low1,
    low01,
    max,
    cpu,
    gpu,
    calls,
    tris,
  })),
);
