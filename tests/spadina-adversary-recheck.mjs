// Photograph high-similarity neighbours at their original eye points, keeping
// controls for earlier fixes and independent sight lines to A217 surface seams.
import fs from 'node:fs';
import { join } from 'node:path';
import { load } from './access-audit.mjs';
const root = 'qa/spadina-adversary';
const dir = join(root, 'recheck');
fs.mkdirSync(dir, { recursive: true });
const read = (d, k) => JSON.parse(fs.readFileSync(join(root, d, k + '.json')));
const log = (d) =>
  fs
    .readFileSync(join(root, d, 'log.jsonl'), 'utf8')
    .trim()
    .split('\n')
    .map((s) => JSON.parse(s));
const m = new Map([...log('round2'), ...log('final')].map((p) => [p.name, p]));
const rows = new Map(read('round2', 'review').map((p) => [p.key, p]));
const pairs = read('final', 'near-neighbours');
const side = read('final', 'side-views').Campus;
const primary = {},
  labels = [],
  compare = [];
const add = (id, pose = m.get(id)?.view || side[id]) => {
  if (!pose || primary[id]) return;
  primary[id] = pose;
  labels.push({ key: id, label: rows.get(id.replace(/^rake-/, ''))?.label || id });
};
const { pass, height } = load('Campus');
const at = (x, y, u, v, z = 1.05) => {
  for (const dy of [0, 2, -2])
    for (const dx of [0, -1, 1, -3, 3, -5, 5]) {
      if (pass(x + dx, y + dy)) return [x + dx, y + dy, +(1.72 + height(x + dx, y + dy)).toFixed(3), u, v, z];
    }
  throw Error('no valid camera ' + x + ' ' + y);
};
for (const [id, x, y, u, v] of [
  ['east-bend', 184, -117, 189.97, -128.87],
  ['west-bend', 115, -118, 106.77, -125.67],
  ['south-east', 196, -222, 197.57, -237.27],
  ['south-fork', 155, -269, 166.37, -257.67],
  ['south-west', 126, -269, 123.57, -257.27],
  ['west-rails', 140.37, -78, 140.37, -60.07],
  ['east-rails', 157.57, -80, 157.57, -60.07],
  ['island', 154.77, 65, 154.77, 95],
])
  add('joint-' + id, at(x, y, u, v));
for (const k of 'sussex-entry sussex-ramp bloor-seam harbord-st harbord-overhead college-at-rails h141462s0u0 alink141141s0u2 alink141146s0u2 alink141156s0u9 rake-alink140463s3u0 alink140462s0u10 dupont-crossing bridge-sky dupont-station archives-south h140247 h140762 h140785 h140684 h140681 h140132 h140753 auc reference-uc-rake dundas-day dundas-gold dundas-night'.split(
  ' ',
))
  add(k);
const choosing = new Set();
for (const [s, want] of Object.entries({
  Annex: 15,
  'Annex outer': 10,
  Dupont: 8,
  'Castle Hill': 3,
  'Campus middle': 10,
  Link: 8,
  'Spadina south': 5,
  'Queen outer': 2,
  'Dundas shop': 4,
})) {
  const nearby = pairs.filter((t) => t.source === s);
  let n = 0;
  for (const q of nearby) {
    if (n >= want) break;
    const a = rows.get(q.a.key),
      b = rows.get(q.b.key);
    if (
      !a ||
      !b ||
      !a.cameraFree ||
      !b.cameraFree ||
      a.same ||
      b.same ||
      [a, b].some((v) => v.vote === 'C' || v.status === '已替换' || choosing.has(v.key))
    )
      continue;
    for (const v of [a, b]) {
      add(v.key);
      choosing.add(v.key);
    }
    compare.push(q);
    n++;
  }
}
for (const q of rows.values()) if (q.source === 'Campus middle' && q.clear === 0.546) add(q.key);
for (const q of compare
  .filter((t) => ['Annex', 'Annex outer', 'Dupont', 'Campus middle'].includes(t.source))
  .filter((t, i) => i % 3 === 0))
  for (const x of [q.a, q.b]) add('rake-' + x.key);
for (const id of process.argv.slice(2)) add(id);
for (const [file, obj] of Object.entries({ priority: { Campus: primary }, 'priority-list': labels, pairs: compare }))
  fs.writeFileSync(join(dir, file + '.json'), JSON.stringify(obj) + '\n');
console.log(Object.keys(primary).length, 'photos', compare.length, 'pairs');
