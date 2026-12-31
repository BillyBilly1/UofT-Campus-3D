// Measure the east stairs on the as-built Campus, using the entrance
// axis from the centre of screen() bay 1 in bloor-annex/jcc.js.
import { load } from './access-audit.mjs';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
const d = process.env.EVIDENCE || 'qa/spadina-adversary/facades9';
const version = process.argv[2];
if (!version?.match(/^[a-z0-9-]+$/)) throw Error('Snapshot name required');
const { pass, height } = load('Campus');
const w = Math.hypot(10.845, 53.585),
  u = 0.546 * w + (1.714 + 8.622 - 0.233) / 2;
const r = (t) => +t.toFixed(4);
const point = (t, s) => [
  r(120.573 + (-10.845 * (u + s) + 53.585 * t) / w),
  r(559.161 + (53.585 * (u + s) + 10.845 * t) / w),
];
const section = (n, fn) =>
  Array.from({ length: n }, (_, i) => {
    let [x, y] = fn(i);
    return [x, y, pass(x, y), r(height(x, y))];
  });
const jcc = [-0.4, -0.2, 0, 0.2, 0.4].map((offset) => {
  const samples = section(210, (k) => point(9 - k * 0.05, offset));
  let first = samples.findIndex((q) => !q[2]);
  if (first < 0) first = samples.length;
  const levels = samples.slice(0, first).map((q) => q[3]);
  return {
    offset,
    last: samples[first - 1],
    first: samples[first],
    stopOffset: r(9 - first * 0.05),
    rise: Math.max(...levels),
    series: samples,
  };
});
const ramp = [0.75, 0.95, 1.15].map((d) => {
  const start = 21.5,
    turn = 33.35;
  const segment = (a, b) =>
    section(Math.ceil(Math.hypot(a[0] - b[0], a[1] - b[1]) / 0.05) + 1, (k) => {
      const n = Math.ceil(Math.hypot(a[0] - b[0], a[1] - b[1]) / 0.05);
      return point(a[1] + ((b[1] - a[1]) * k) / n, a[0] + ((b[0] - a[0]) * k) / n - u);
    });
  const path = [
    [start, 4.3],
    [start, d],
    [turn, d],
    [turn, 0],
    [u, 0],
    [u, -0.4],
  ];
  const samples = path.slice(1).flatMap((p, i) => segment(path[i], p));
  return {
    distance: d,
    free: samples.every((q) => q[2]),
    maxChange: r(Math.max(...samples.slice(1).map((q, i) => Math.abs(samples[i][3] - q[3])))),
    series: samples,
  };
});
const south = [131, 132.73, 135.32, 142, 152, 162, 170].map((x) => {
  const samples = section(901, (k) => [x, r(-1639 - k * 0.05)]);
  const first = samples.findIndex((q) => !q[2]);
  return { x, first: samples[first], last: samples[first === -1 ? samples.length - 1 : first - 1], series: samples };
});
// Check the actual portal axes in addition to the geometric units from
// the recheck survey. The last bay is centred 2.031 m north of the end.
const entries = [
  ...(Number(version)>=14?Object.entries(JSON.parse(fs.readFileSync(d+'/south14.json'))).map(([key,q])=>[key,q.campus[0]+q.normal[0]*q.doorSetback,q.campus[1]+q.normal[1]*q.doorSetback,q.normal[0],q.doorSetback,q.normal[1]]):[['h136623s0u0', 129.8684, -1645.619, 1, 0.641]]),
  ['h140882s5u1', 167.9526, -1282.928, -1, 0.544],
  ['h140882s5u0', 167.9635, -1273.615, -1, 0.544],
  ['a358502', 96.839, 1824.119, 1, 0.418],
].map(([key, x, y, n, recess, ny=0]) => {
  const points = [-0.2, 0, 0.2].map((offset) => {
    const glass = x - n * recess;
    const pos=(s)=>[r(glass+n*s-ny*offset),r(y-ny*recess+ny*s+n*offset)];
    const samples = section(401, (k) => pos(3-k*.01));
    const first = samples.findIndex((q) => !q[2]);
    return {
      offset,
      stop: first < 0 ? null : r(3 - first * 0.01),
      last: samples[first - 1],
      first: samples[first],
      outer: pass(...pos(.705+recess)),
      inner: pass(...pos(-.43)),
      series: samples,
    };
  });
  return { key, x, y, n, ny, recess, points };
});
const checksum = (path) => createHash('sha256').update(fs.readFileSync(path)).digest('hex');
const sources = Object.fromEntries(
  [
    'data/catalogue.js',
    'data/Campus/sites.js',
    'src/simulation/campus/grade.js',
    'src/simulation/campus/scene.js',
    'src/simulation/campus/jcc.js',
    'src/simulation/chinatown/scene.js',
    'src/world/campus/buildings/bloor-annex/jcc.js',
  ].map((k) => [k, checksum(k)]),
);
const report = {
  version,
  date: new Date().toISOString(),
  sources,
  sample: ['x', 'y', 'free', 'grade'],
  step: 0.05,
  portalStep: 0.01,
  eastPlane: point(0, 0),
  entry: point(-1.241, 0),
  outerStep: point(2.71, 0),
  jcc,
  ramp,
  south,
  entries,
};
fs.writeFileSync(d + '/approach-' + version + '.json', JSON.stringify(report) + '\n', { flag: 'wx' });
console.log(
  report.entry,
  report.outerStep,
  jcc.map(({ series, ...v }) => v),
  ramp.map(({ series, ...v }) => v),
  south.map(({ series, ...v }) => v),
);
