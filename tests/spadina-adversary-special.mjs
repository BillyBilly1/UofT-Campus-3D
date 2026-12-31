// A focused retest. Keep decisions here separate from the previous full review.
import fs from 'node:fs';
import { join, relative } from 'node:path';
import { createHash } from 'node:crypto';
const root = 'qa/spadina-adversary';
const run = process.argv[2] || 'final';
const dir = join(root, run);
const read = (n, d = dir) => JSON.parse(fs.readFileSync(join(d, n + '.json')));
const has = (n, d = dir) => fs.existsSync(join(d, n));
const log = (d) =>
  fs
    .readFileSync(join(d, 'log.jsonl'), 'utf8')
    .trim()
    .split('\n')
    .map((s) => JSON.parse(s));
const round = run === 'final' ? 6 : 7;
const parents = (round === 6 ? ['round2'] : ['round2', 'final']).map((d) => join(root, d));
const prior = new Map(parents.flatMap((d) => log(d).map((p) => [p.name, { ...p, d }])));
const primary = round === 7 ? { ...read('photos').Campus, ...read('shopShots').Campus } : {};
const photos = log(dir).filter((p) => !primary[p.name]);
const labels = {
  U: 'UC 正门参照',
  D: '已查看，实景及完整细部仍需核实',
  L: '可见较完整细部，待实景复核',
  T: '相邻的门窗或陈列重复',
  B: '本视角未见主门，需核对朝向',
  F: '可见空暗窗面或陈列不足',
  C: '画面被遮挡或偏离目标',
  S: '近景层次仍有限',
  G: '疑见几何叠面或开缝',
  P: '地面或入口疑有断差',
};
const votes = fs.readFileSync(join(dir, 'spot-votes.txt'), 'utf8').replace(/\s/g, '');
const notes = has('spot-notes.json') ? read('spot-notes') : {};
if (votes.length !== photos.length) throw Error('Missing manual votes');
const locks = has('spot-ids.json') ? read('spot-ids') : {};
const seen = {};
const records = photos.map((v, i) => {
  const key = v.name,
    image = key + '.jpg',
    old = prior.get(key),
    tag = votes[i];
  if (!labels[tag] || seen[key]) throw Error('duplicate or invalid ' + key);
  const digest = createHash('sha256')
    .update(fs.readFileSync(join(dir, image)))
    .digest('hex');
  if (locks[key] && digest !== locks[key]) throw Error('changed photo ' + key);
  seen[key] = digest;
  const same =
    old &&
    old.zone === v.zone &&
    old.period === v.period &&
    old.view.slice(0, 6).every((x, k) => Math.abs(x - v.view[k]) < 0.01);
  const verified = v.zone === 'Campus' && v.eye.every((x, k) => Math.abs(x - v.view[k]) < 0.01);
  return {
    key,
    tag,
    status: labels[tag],
    note: notes[key] || '',
    image,
    previous: same ? relative(dir, join(old.d, image)) : null,
    verified,
    eye: v.eye.join(' '),
    target: v.view.slice(3, 6).join(' '),
    backend: v.backend,
    period: v.period,
  };
});
const rays = read('rays'),
  entrance = read('entrance-rays'),
  land = read('landings'),
  doors = read('doors'),
  route = read('route'),
  grade = read('grade'),
  turf = read('door-grade');
const old = new Map(read('rays', parents.at(-1)).map((r) => [r.key, r]));
const compact = (t) => JSON.stringify({ ...t, groups: null });
const altered = rays.filter((r) => !old.has(r.key) || compact(old.get(r.key)) !== compact(r)).map((r) => r.key);
const shop = doors.filter((r) => ['fraction', 'steps', 'recess'].includes(r.where)).flatMap((r) => r.access);
const summary = {
  round,
  images: records.length,
  hand: records.length,
  verified: records.filter((r) => r.verified).length,
  sameView: records.filter((r) => r.previous).length,
  byTag: Object.fromEntries(Object.entries(Object.groupBy(records, (r) => r.tag)).map(([k, v]) => [k, v.length])),
  measured: rays.length,
  parcels: rays.filter((r) => !r.unit).length,
  slots: rays.filter((r) => r.unit).length,
  changedProjections: altered.length,
  entrances: land.length,
  noLane: land.filter((r) => !r.pass).length,
  pavementAtBody: land.filter((r) => !r.cameraPass).map((r) => r.key),
  apronsMissing: entrance.filter((r) => r.apronGap > 0.18).length,
  shopPaths: shop.length,
  outerBlock: shop.filter((q) => !q.atEntry).length,
  recesses: shop.filter((q) => q.nominalRecess != null).length,
  blockRecess: shop.filter((q) => q.threshold === false).length,
  porous: shop.filter((q) => q.inner).length,
  grassAtStore: turf.filter((q) => q.turf.length >= 2).length,
  routeResets: route.map((r) => r.misses),
  roadGrid: grade.total,
  missing: grade.buckets.reduce((n, g) => n + g.missing, 0),
  grass: grade.clusters.filter((g) => g.type === 'grass').length,
  gradeClusters: grade.clusters.filter((g) => g.type === 'high' || g.type === 'low').length,
};
for (const [file, obj] of Object.entries({
  'spot-ids': seen,
  'spot-review': records,
  'spot-summary': summary,
  'projection-changes': altered,
}))
  fs.writeFileSync(join(dir, file + '.json'), JSON.stringify(obj, null, 2) + '\n');
const cols = Object.keys(records[0]);
const cell = (s) => '"' + String(s ?? '').replaceAll('"', '""') + '"';
fs.writeFileSync(
  join(dir, 'spot-review.csv'),
  '\ufeff' + [cols.join(','), ...records.map((r) => cols.map((k) => cell(r[k])).join(','))].join('\n') + '\n',
);
const esc = (x) =>
  String(x).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const shot = (path) => '<a href="' + esc(path) + '"><img loading="lazy" src="' + esc(path) + '"></a>';
const markup = [
  '<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Spadina 街面专项复核</title><style>body{max-width:1500px;margin:auto;background:#f5f3ed;color:#243731;font:15px/1.6 system-ui;padding:20px}main{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(410px,100%),1fr));gap:16px;align-items:start}article{background:white;padding:12px;border:1px solid #c8d0c8}img{width:100%;display:block}code{display:block;margin-top:6px}p{margin:.5em 0}small{color:#627067}a{color:#1e5347}summary{cursor:pointer}</style>',
  '<h1>Spadina 第 ' +
    round +
    ' 包专项复核</h1><p>审阅实机图 ' +
    summary.images +
    ' 张，核对机位 ' +
    summary.verified +
    ' 张，其中 ' +
    summary.sameView +
    ' 张有同角度旧图。专项复测不对未拍摄的建筑重新判级。相同角度不代表相同照明和交通状态。</p>',
  '<p>复测 ' +
    summary.measured +
    ' 个投影、' +
    summary.entrances +
    ' 个北区入口、' +
    summary.shopPaths +
    ' 道店门和 ' +
    summary.roadGrid +
    ' 个通行地面采样点。几何与通行检查不能代替建筑细节及真实街景对照。</p>',
  '<p><a href="spot-review.csv">逐图记录</a> · <a href="spot-summary.json">专项汇总</a> · <a href="../round2/index.html">第 5 包逐栋总表</a> · <a href="grade.json">地面</a> · <a href="tea-stairs.json">台阶</a></p><main>',
  ...records.map(
    (q) =>
      '<article>' +
      shot(q.image) +
      '<code>' +
      esc(q.key) +
      '</code><small>' +
      esc(q.period) +
      ' · ' +
      esc(q.eye) +
      '</small><p>' +
      esc(q.status) +
      '</p>' +
      (q.note ? '<p>' + esc(q.note) + '</p>' : '') +
      (q.previous ? '<details><summary>同机位前次实拍</summary>' + shot(q.previous) + '</details>' : '') +
      '</article>',
  ),
  '</main></html>',
];
fs.writeFileSync(join(dir, 'spot-review.html'), markup.join('\n'));
console.log(summary);
