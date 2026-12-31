// Regional triage lists. These are prompts to inspect, not manual votes.
import fs from 'node:fs';
import { join } from 'node:path';
const root = process.env.EVIDENCE || 'qa/spadina-adversary/round1';
const read = (name) => JSON.parse(fs.readFileSync(join(root, name + '.json')));
const probes = new Map(read('doors').map((r) => [r.key, r])),
  inv = new Map(read('inventory').map((q) => [q.key, q]));
const entries = Object.groupBy(read('entrance-rays'), (q) => q.owner);
const paths = Object.groupBy(read('landings'), (q) => q.key);
const doorTurf = Object.groupBy(fs.existsSync(join(root, 'door-grade.json')) ? read('door-grade') : [], (q) => q.key);
const output = join(root, 'regions');
fs.mkdirSync(output, { recursive: true });
const area = (q) =>
  ['Annex', 'Dupont', 'Annex outer', 'Castle Hill'].includes(q.source)
    ? 'north'
    : q.source === 'Campus middle'
      ? 'middle'
      : q.source === 'Link'
        ? 'link'
        : ['Spadina south', 'Queen outer'].includes(q.source)
          ? 'south'
          : 'dundas';
const unique = new Set();
const all = [];
for (const r of read('rays')) {
  const p = probes.get(r.key),
    q = inv.get(r.owner);
  if (!p || q.replaced || r.source === 'Reference') continue;
  const hash = q.zone + JSON.stringify(q.ring);
  if (!r.unit && unique.has(hash)) continue;
  if (!r.unit) unique.add(hash);
  const f = [];
  if (r.unit && r.hiddenGlass > 0.97) f.push('玻璃全遮');
  if (p.access.some((d) => d.threshold === false)) f.push('门槛内被挡');
  if (p.access.some((d) => d.inner)) f.push('能越门背');
  if (p.access.some((d) => !d.atEntry)) f.push('门外点被挡');
  if (paths[r.key]?.some((d) => !d.pass)) f.push('台阶外无直达带');
  if (entries[r.key]?.some((d) => d.apronGap > 0.18)) f.push('铺装间断');
  if (doorTurf[r.key]?.some((d) => d.turf.length >= 2)) f.push('门外疑似草地');
  const hard = f.length;
  if (r.flags.includes('back-wall') && !['hNcontextw42', 'hNcontextw50', 'hNscotiaw33'].includes(r.key))
    f.push('窗后首障碍 ' + Math.round(r.clearMedian * 1000) + ' mm');
  if (r.glass < 0.017) f.push('未见有效玻璃');
  if (r.flags.includes('flat')) f.push('立面平');
  if (r.flags.includes('sill')) f.push('墙脚缺口');
  if (r.flags.includes('roof')) f.push('屋面核查');
  if (r.trimRatio < 0.25) f.push('小凹凸不足UC四分之一');
  const risk = !p.cameraFree || r.flags.includes('camera');
  if (risk) f.push('重选机位');
  const grade = hard ? 'P0' : risk ? '复拍' : f.length ? 'P1' : '待图审';
  all.push({
    grade,
    key: r.key,
    owner: r.owner,
    label: r.label.slice(0, 125),
    area: area(r),
    frame: r.zone,
    road: r.road,
    x: r.pivot[0],
    y: r.pivot[1],
    sourceX: r.zone === 'Campus' ? r.pivot[0] : +(r.pivot[0] - 152.17).toFixed(3),
    sourceY: r.zone === 'Campus' ? r.pivot[1] : +(r.pivot[1] + 961.01).toFixed(3),
    issues: f.join('，'),
    trimRatio: r.trimRatio,
    glass: r.glass,
    clearMedian: r.clearMedian,
    flags: r.flags.join(','),
    groups: r.groups.join(' '),
  });
}
for (const [name, rows] of Object.entries(Object.groupBy(all, (r) => r.area))) {
  rows.sort((a, b) => a.grade.localeCompare(b.grade) || a.trimRatio - b.trimRatio);
  const cols = Object.keys(rows[0]);
  const esc = (s) => '"' + String(s ?? '').replaceAll('"', '""') + '"';
  fs.writeFileSync(
    join(output, name + '.csv'),
    '\ufeff' + [cols.join(','), ...rows.map((r) => cols.map((c) => esc(r[c])).join(','))].join('\n') + '\n',
  );
  console.log(
    name,
    rows.length,
    rows.filter((r) => r.grade === 'P0').length,
    rows.filter((r) => r.grade === 'P1').length,
  );
}
