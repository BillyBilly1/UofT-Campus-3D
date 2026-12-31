// Local evidence only. Capture before/after in separate builds. The fixed
// camera list lives in docs/facade-sources.json and is independent of M stops.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import assert from 'node:assert/strict';
const root = 'qa/facades/';
const read = (f) => readFileSync(f, 'utf8');
const parse = (f) => JSON.parse(read(f));
const logs = (f) =>
  read(root + f + '.jsonl')
    .trim()
    .split('\n')
    .map((l) => JSON.parse(l));
const projects = parse('docs/facade-sources.json'),
  groups = parse('docs/world.json');
const stats = parse(root + 'stats.json'),
  named = parse(root + 'campus-named.json');
const before = new Map([...logs('before/views'), ...logs('before/china')].map((row) => [row.name, row]));
const after = logs('after/views');
assert.equal(after.length, 214);
assert.equal(new Set(after.map((r) => r.name)).size, before.size);
assert.deepEqual(
  projects
    .filter((p) => p.cameras[0].key.startsWith('Ca'))
    .map((p) => p.name)
    .sort(),
  stats.campus.namedProjects,
);
function pair(key, prefix = '') {
  const files = ['before', 'after'].map((side) => prefix + side + '/' + key + '-0.png');
  for (const file of files) assert.ok(existsSync(root + file), file);
  return files;
}
const stops = after.map((a) => {
  const b = before.get(a.name);
  assert.equal(a.zone, b.zone);
  assert.equal(a.stop, b.stop);
  assert.equal(a.offset, 0);
  const moved = JSON.stringify(a.pose) !== JSON.stringify(b.pose);
  return {
    id: a.name,
    name: (a.zone === 'Campus' ? '校园' : '唐人街') + ' M' + a.stop + ' · ' + a.expected.replace(/^\d+\s+/, ''),
    zone: a.zone,
    stop: a.stop,
    pose: a.pose,
    moved,
    files: pair(a.name),
  };
});
for (const p of projects) {
  p.id = p.cameras[0].key;
  for (const camera of p.cameras) camera.files = pair(camera.key, 'pairs/');
  const studio = groups.filter(
    (g) => g.name?.startsWith(p.name + ' /') || (p.name === 'Bahen Centre' && g.name?.startsWith('Bahen /')),
  );
  p.orbit = studio
    .flatMap(({ id }) => ['', '-1', '-2'].map((s) => 'studio/' + id + s + '.png'))
    .filter((f) => existsSync(root + f));
}
// Suggest the nearest stop by distance to the footprint, without claiming
// a clear line of sight. Several structures can share the same M stop.
for (const n of named) {
  const [l, b, r, t] = n.bounds;
  const distance = ({ pose: [x, y] }) => Math.hypot(Math.max(l - x, 0, x - r), Math.max(b - y, 0, y - t));
  const near = stops.filter((s) => s.zone === 'Campus').sort((a, b) => distance(a) - distance(b))[0];
  n.stop = near.id;
  n.distance = Math.round(distance(near));
}
function page({ projects, stops, named }) {
  const el = (id) => document.getElementById(id);
  const make = (tag, label) => {
    const n = document.createElement(tag);
    n.textContent = label;
    return n;
  };
  function link(label, href) {
    const a = make('a', label);
    a.href = href;
    a.rel = 'noopener noreferrer';
    a.target = '_blank';
    return a;
  }
  const groups = { work: projects, stop: stops, list: named, modules: named.filter((n) => n.moduleWindows > 0) };
  const options = el('choose'),
    mode = el('mode'),
    q = el('q');
  function show() {
    const kind = mode.value,
      row = groups[kind][options.value];
    const ids = ['main', 'sources', 'angles', 'status', 'changes', 'hint', 'title'];
    for (const id of ids) el(id).replaceChildren();
    el('position').textContent = options.length ? options.selectedIndex + 1 + ' / ' + options.length : '0';
    if (!row) {
      el('title').textContent = '没有匹配项';
      return;
    }
    location.hash = kind + '/' + (row.id ?? row.osmId);
    el('title').textContent = row.name;
    function pair(files) {
      el('main').replaceChildren();
      files.forEach((f, i) => {
        const a = link('', f),
          im = new Image();
        im.src = f;
        im.alt = row.name + (i ? ' · 修改后' : ' · 修改前');
        a.append(im, make('span', i ? '修改后' : '修改前'));
        el('main').append(a);
      });
    }
    if (kind === 'work') {
      el('changes').textContent = row.change;
      el('hint').textContent = row.limits;
      const open = (c, b) => {
        for (const button of el('angles').querySelectorAll('button')) button.classList.toggle('on', button === b);
        pair(c.files);
        el('status').textContent = c.name + ' · 固定机位 (' + c.pose.join(', ') + ')';
      };
      row.cameras.forEach((c, i) => {
        const b = make('button', c.name);
        b.onclick = () => open(c, b);
        el('angles').append(b);
        if (!i) open(c, b);
      });
      row.sources.forEach((url, i) =>
        el('sources').append(link('资料 ' + (i + 1) + ' · ' + new URL(url).hostname.replace(/^www\./, ''), url)),
      );
      row.orbit.forEach((f, i) => el('sources').append(link('独立模型 ' + (i + 1), f)));
      if (row.name === 'Bahen Centre')
        el('sources').append(link('游戏 M74', '../../UofT%20Campus%203D.html?zone=Campus&stop=74'));
    } else if (kind === 'stop') {
      pair(row.files);
      el('status').textContent = '游戏落点 · ' + row.pose.join(', ');
      el('changes').textContent = row.moved
        ? '此处调整过游戏镜头。请切到建筑改动查看同机位画面。'
        : '前后游戏落点与朝向相同。';
      el('hint').textContent = '这组画面记录运行结果。画面中可能同时出现多栋未核图的建筑。';
      el('sources').append(link('在游戏中打开', '../../UofT%20Campus%203D.html?zone=' + row.zone + '&stop=' + row.stop));
    } else {
      const near = stops.find((s) => s.id === row.stop);
      el('status').textContent = 'OSM ' + row.osmId + ' · ' + row.check;
      el('changes').textContent =
        '通用窗格 ' +
        row.moduleWindows +
        ' 扇 · 通用墙段 ' +
        row.skinStyle +
        ' 段 · 相交项目 ' +
        (row.project.join('、') || '无');
      el('hint').textContent =
        '市政体块 ' +
        (row.ids.join('、') || '待定位') +
        '。按平面采样匹配，可能跨到隔壁建筑。最近落点距外包矩形约 ' +
        row.distance +
        ' 米，朝向可能偏离。';
      el('sources').append(link('查看附近画面 · ' + near.name, '#stop/' + near.id));
      for (const name of row.project) {
        const project = projects.find((p) => p.name === name);
        if (project) el('sources').append(link('查看改动 · ' + name, '#work/' + project.id));
      }
    }
  }
  function filter(key) {
    const rows = groups[mode.value];
    options.replaceChildren();
    rows.forEach((r, i) => {
      if (![r.name, r.id, r.osmId, r.ids, r.project].join(' ').toLowerCase().includes(q.value.trim().toLowerCase()))
        return;
      const option = new Option(r.name, i);
      options.add(option);
      if (String(r.id ?? r.osmId) === key) option.selected = true;
    });
    show();
  }
  function route() {
    const [kind, key] = location.hash.slice(1).split('/');
    const current = groups[mode.value][options.value];
    if (current && mode.value === kind && String(current.id ?? current.osmId) === key) return;
    mode.value = Object.hasOwn(groups, kind) ? kind : 'work';
    q.value = '';
    filter(key);
  }
  function step(d) {
    if (options.length) {
      options.selectedIndex = (options.selectedIndex + d + options.length) % options.length;
      show();
    }
  }
  el('next').onclick = () => step(1);
  el('prev').onclick = () => step(-1);
  q.oninput = () => filter();
  options.onchange = show;
  mode.onchange = () => {
    q.value = '';
    filter();
  };
  window.onkeydown = (e) => {
    if (e.target.matches('input,select')) return;
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  };
  window.onhashchange = route;
  route();
}
const data = JSON.stringify({ projects, stops, named }).replaceAll('<', '\\u003c');
writeFileSync(
  root + 'index.html',
  `<!DOCTYPE html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>UofT Campus 3D · 建筑实机对照</title>
<style>
*{box-sizing:border-box}body{font:16px/1.6 -apple-system,BlinkMacSystemFont,sans-serif;color:#203631;background:#f2f2ed;margin:0 auto;padding:2.4vw;max-width:2048px}
header,section,nav,footer{display:flex;align-items:center;gap:.65rem;flex-wrap:wrap}header{justify-content:space-between}strong{font-size:15px;letter-spacing:.1em;color:#226655}
nav{margin:1.5em 0 1em}button,select,input,a{color:inherit;font:inherit}button,select,input{background:#fff;border:1px solid #bfc9c6;border-radius:6px;padding:.36em .7em;max-width:100%}
button,select{cursor:pointer}button:hover,.on,#mode{background:#184d43;color:white}#choose{flex:1 0 240px;min-width:0}#q{max-width:15em}a{color:#256655;text-underline-offset:4px}
h1{font-size:clamp(1.65rem,3vw,3.1rem);line-height:1.15;margin:.3em 0;letter-spacing:-.03em}#status,small,#hint{color:#526861}
#main{display:grid;grid-template-columns:1fr 1fr;gap:1vw;margin:1rem 0}#main a{display:block;position:relative}img{display:block;width:100%;border-radius:6px}
#main span{position:absolute;top:.7rem;left:.7rem;border-radius:4px;background:#0f2d2bdf;color:white;padding:.2em .7em;font-weight:550}
p{margin:.6rem 0}#angles button,footer,#sources{font-size:.9rem}#sources,footer{gap:1.2rem;margin-top:1.2rem}footer{border-top:1px solid #c5d2cb;padding-top:1em}
@media(max-width:850px){body{padding:1rem}#main{grid-template-columns:1fr}#q{flex:1;min-width:105px}#choose{flex-basis:100%}}
</style><header><strong>UOFT CAMPUS 3D &nbsp; / &nbsp; 建筑实机对照</strong><small>左右键翻页 · 点击画面打开原图 · 外部资料需联网</small></header>
<nav><select aria-label="范围" id="mode"><option value="work">建筑改动 · ${projects.length} 组</option><option value="stop">游戏落点 · ${stops.length} 处</option><option value="list">校园有名建筑 · ${named.length} 条</option><option value="modules">含通用窗格 · ${stats.campus.namedWithModules} 条</option></select>
<input id="q" type="search" aria-label="筛选" placeholder="搜索楼名或编号"><select id="choose" aria-label="选择地点"></select>
<button id="prev" aria-label="上一项">←</button><span id="position"></span><button id="next" aria-label="下一项">→</button></nav>
<section><h1 id="title"></h1><small id="status"></small></section><section id="angles"></section><main id="main"></main>
<p id="changes"></p><p id="hint"></p><section id="sources"></section>
<footer><strong>光照</strong><a href="after/lighting/01.png">Bahen 日间</a><a href="after/lighting/02.png">黄昏</a><a href="after/lighting/03.png">夜晚</a><a href="after/lighting/04.png">M61</a><a href="after/lighting/05.png">M154</a><a href="after/lighting/06.png">唐人街夜晚</a></footer>
<footer><strong>清单</strong><a href="campus-named.csv">校园有名建筑</a><a href="campus.csv">校园体块</a><a href="campus-osm.csv">校园 OSM</a><a href="chinatown.csv">唐人街轮廓</a><a href="groups.csv">分组</a><a href="skyline.csv">远景</a><a href="../../docs/facades.md">核查说明</a></footer>
<script>(${page.toString()})(${data})</script></html>`,
);
console.log({
  fixed: projects.flatMap((p) => p.cameras).length,
  stops: stops.length,
  moved: stops.filter((s) => s.moved).map((s) => s.id),
  named: named.length,
});
