// One queue per rerun. Preserve the same key/eye for direct before-after comparisons.
// Additional obliques have their own keys and logs.
import fs from 'node:fs';
import { join } from 'node:path';
const dir = process.env.EVIDENCE || 'qa/spadina-adversary/round2';
const base = process.env.PREVIOUS || 'qa/spadina-adversary/round1';
const read = (f, d = base) => JSON.parse(fs.readFileSync(join(d, f + '.json')));
const main = { ...read('photos', dir).Campus, ...read('shopShots', dir).Campus };
const side = read('side-views').Campus;
const selected = read('side-priority').Campus;
const full = {},
  priority = {},
  extras = {},
  priorityList = [];
const logs = Object.fromEntries(
  fs
    .readFileSync(join(base, 'log.jsonl'), 'utf8')
    .trim()
    .split('\n')
    .map((row) => {
      const x = JSON.parse(row);
      return [x.name, x.view];
    }),
);
const focus = read('review');
const byKey = new Map(focus.map((r) => [r.key, r]));
function add(key, pose = main[key] || side[key] || logs[key], goal = priority) {
  if (!pose || goal[key]) return;
  goal[key] = pose;
}
const middle = focus.filter((q) => q.source === 'Campus middle' && q.clear === 0.017);
const link = focus.filter((q) => /^alink1411(41|46)s/.test(q.key));
const shop = focus.filter((q) => /^alink141156s/.test(q.key));
for (const row of [...middle, ...link]) add(row.key);
for (const name of Object.keys(logs).filter((k) => /^sussex/.test(k))) add(name);
for (const name of [
  'h140762',
  'h140247',
  'h140247s2u0',
  'h140247s3u0',
  'h140247s3u1',
  'a359974',
  'a360456',
  'a358475',
  'h140835',
  'h140835s7u0',
  'h140789',
  'h140790',
  'h141429',
  'h141425',
  'h141433',
  'h140799',
])
  add(name);
add('archives-south', [153, 1753, 1.72, 158.2, 1765, 3.29]);
add('archives-corner', [135, 1759, 1.72, 157, 1765, 3.3]);
for (const row of shop) add(row.key);
for (const name of [
  'a359974',
  'a360456',
  'a357470',
  'h140762',
  'h140247',
  'h140835',
  'hNcontextw50',
  'h141134',
  'a139676',
  'a139679',
  'a139596',
  'a139597',
  'a137817',
  'a138454',
  'a138455',
  'a138834',
  'a138808',
  'a358475',
  'a137788',
  'a139598',
  'a139599',
])
  add('rake-' + name);
for (const row of [...middle, ...link, ...shop]) add('rake-' + row.key);
for (const row of focus.filter((r) => r.key.startsWith('alink') && /内凹门槛受阻/.test(r.reason))) add(row.key);
for (const name of Object.keys(selected)) add(name);
for (const key of Object.keys(logs)) if (!main[key]) add(key);
for (const key of Object.keys(priority)) {
  const entry = byKey.get(key.replace(/^rake-/, ''));
  priorityList.push({ key, label: entry?.label || key });
}
for (const [name, pose] of Object.entries(main)) if (!priority[name]) extras[name] = pose;
Object.assign(full, priority, extras);
const store = (name, object) => fs.writeFileSync(join(dir, name + '.json'), JSON.stringify(object) + '\n');
store('priority', { Campus: priority });
store('priority-list', priorityList);
store('remainder', { Campus: extras });
store('queue', { Campus: full });
console.log({
  priority: Object.keys(priority).length,
  middle: middle.length,
  link: link.length,
  shop: shop.length,
  extraMain: Object.keys(extras).length,
  total: Object.keys(full).length,
});
