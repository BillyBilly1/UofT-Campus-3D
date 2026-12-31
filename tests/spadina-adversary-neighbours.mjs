// Preserve the exact selection made before the edits. The reviewer compares
// the street views, never promotes buildings solely because the score moved.
import fs from 'node:fs';
import { join } from 'node:path';
const dir = process.env.EVIDENCE || 'qa/spadina-adversary/recheck';
const read = (name) => JSON.parse(fs.readFileSync(join(dir, name + '.json')));
const key = (pair) => [pair.a.key, pair.b.key].sort().join('+');
const match = new Map(read('near-neighbours').map((p) => [key(p), p]));
const photos = new Map(
  [...read('review').map((q) => ({ ...q, previous: q.interim?.image, note: q.reason })), ...read('spot-review')].map(
    (r) => [r.key, r],
  ),
);
const selected = read('pairs');
const notes = fs.readFileSync(join(dir, 'pair-notes.txt'), 'utf8').trim().split('\n');
if (notes.length !== selected.length) throw Error('Missing pair decisions');
const compare = selected.map((p, i) => {
  const q = match.get(key(p));
  const frames = [p.a, p.b].map((o) => ({ ...o, ...photos.get(o.key) }));
  const gross = q ? +(q.overlap - p.overlap).toFixed(4) : null;
  return {
    a: frames[0],
    b: frames[1],
    source: p.source,
    street: p.street,
    distance: p.distance,
    prior: p.overlap,
    latest: q?.overlap ?? null,
    delta: gross,
    observation: notes[i],
  };
});
const missing = compare.filter((t) => !t.a.verified || !t.b.verified);
if (missing.length)
  console.warn(
    'Unmatched images',
    missing.map((q) => [q.a.key, q.b.key]),
  );
const esc = (x) =>
  String(x).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const pc = (x) => (x == null ? '—' : (x * 100).toFixed(1) + '%');
const pic = (p, label) =>
  p ? '<a href="' + esc(p) + '"><img loading="lazy" alt="' + esc(label) + '" src="' + esc(p) + '"></a>' : '<p>未拍</p>';
const card = (r) =>
  '<div><h3>' +
  esc(r.label) +
  '</h3><code>' +
  esc(r.key) +
  '</code>' +
  pic(r.image, r.key) +
  '<p>' +
  esc(r.status || '待复测') +
  '。' +
  esc(r.note || '') +
  '</p></div>';
const grid = (a, b) => '<div class="grid">' + a + b + '</div>';
const article = (t) =>
  '<article><h2>' +
  esc(t.street) +
  ' · ' +
  t.distance +
  ' m</h2><small>玻璃及墙面进深分格重合度　' +
  pc(t.prior) +
  ' → ' +
  pc(t.latest) +
  '</small><p>' +
  esc(t.observation) +
  '</p>' +
  grid(card(t.a), card(t.b)) +
  '<details><summary>同机位前次实拍</summary>' +
  grid(pic(t.a.previous, t.a.key), pic(t.b.previous, t.b.key)) +
  '</details></article>';
const html = [
  '<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>相邻门面复查</title><style>body{margin:auto;padding:22px;max-width:1320px;background:#efeee7;color:#233635;font:15px/1.55 system-ui}img{width:100%;display:block;margin:6px 0}article{padding:14px;background:white;margin:20px 0;border:1px solid #c8cfcc}.grid{display:grid;gap:12px;grid-template-columns:repeat(2,minmax(0,1fr))}p,h3,h2{margin:.4em 0}small,code{color:#365c53}a{color:#2a5341}summary{cursor:pointer}@media(max-width:650px){.grid{display:block}}</style>',
  '<h1>Spadina 相邻门面复查</h1><p>按第 6 包选定的 ' +
    compare.length +
    ' 对邻房，以第 7 包原机位复拍。点开照片可放大。每对下方可展开前次同机位照片。</p>',
  '<p>重合度只衡量同街、相近宽度的立面上玻璃与墙面进深分格的相似性。可左右反射，首层权重加倍。受遮挡、采样和真实联排布局影响，不能直接用于判定复制、还原度或验收通过。</p><a href="spot-review.html">本轮全部实拍</a> · <a href="pair-review.json">逐对数据</a>',
  ...compare.map(article),
  '</html>',
];
fs.writeFileSync(join(dir, 'pair-review.json'), JSON.stringify(compare, null, 2) + '\n');
fs.writeFileSync(join(dir, 'pair-review.html'), html.join('\n'));
console.log(
  'paired',
  compare.length,
  'incomplete',
  missing.length,
  'no comparable projection',
  compare.filter((t) => t.delta === null).length,
  'declined >5 pts',
  compare.filter((t) => t.delta < -0.05).length,
  'still above .75',
  compare.filter((t) => t.latest > 0.75).length,
);
