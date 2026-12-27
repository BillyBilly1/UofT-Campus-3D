import { choose, initLanguage } from './language.js';
import { t } from './messages.js';
import { placeName } from './places.js';

const data = JSON.parse(document.querySelector('#atlas').textContent);
const $ = (s) => document.querySelector(s),
  canvas = $('canvas'),
  ctx = canvas.getContext('2d'),
  zone = $('#zone'),
  search = $('#search');
const groups = () => data.models.filter((g) => g.zone === zone.value);
const stops = () => data.stops[zone.value];
const limits = { Campus: [695, 103, 1520, 1300], Chinatown: [103, 0, 260, 130] };
let cx, cy, k, match, selection, pin, drag, origin;
function view() {
  const [x, y, w, h] = limits[zone.value];
  cx = x;
  cy = y;
  k = Math.min(canvas.clientWidth / w, canvas.clientHeight / h);
}
function coords(e) {
  return [cx + (e.offsetX - canvas.clientWidth / 2) / k, cy - (e.offsetY - canvas.clientHeight / 2) / k];
}
const center = ({ bounds: [a, b, , c, d] }) => [(a + c) / 2, (b + d) / 2];
function shape(polys) {
  const p = new Path2D();
  for (const loop of polys) {
    if (!loop.length) continue;
    p.moveTo(...loop[0]);
    for (let i = 1; i < loop.length; i++) p.lineTo(...loop[i]);
    p.closePath();
  }
  return p;
}
const layers = data.outlines.map(shape),
  footprints = Object.fromEntries(Object.entries(data.footprints).map(([z, r]) => [z, shape(r)]));
function draw() {
  const ratio = Math.min(2, window.devicePixelRatio),
    w = canvas.clientWidth,
    h = canvas.clientHeight;
  canvas.width = Math.round(w * ratio);
  canvas.height = Math.round(h * ratio);
  ctx.setTransform(k * ratio, 0, 0, -k * ratio, (w / 2 - k * cx) * ratio, (h / 2 + k * cy) * ratio);
  if (zone.value === 'Campus')
    layers.forEach((p, i) => {
      ctx.fillStyle = ['#d0dfc8', '#c8c8be', '#fffef8', '#e0d0c2', '#b2cda6'][i];
      ctx.fill(p, 'evenodd');
    });
  ctx.fillStyle = '#b3bcb890';
  ctx.fill(footprints[zone.value], 'evenodd');
  const box = (g, fill, stroke) => {
    const [a, b, , c, d] = g.bounds;
    if (a == null) return;
    ctx.fillStyle = fill;
    ctx.fillRect(a, b, c - a, d - b);
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.5 / k;
    ctx.strokeRect(a, b, c - a, d - b);
  };
  for (const g of groups()) {
    const [a, b, , c, d] = g.bounds;
    if (a != null && Math.hypot(c - a, d - b) < (zone.value === 'Campus' ? 110 : 36))
      box(g, '#2a77651a', '#42756866');
  }
  for (const g of match) {
    if (g.bounds[0] == null) continue;
    ctx.beginPath();
    ctx.arc(...center(g), 3.4 / k, 0, Math.PI * 2);
    ctx.fillStyle = '#176357';
    ctx.fill();
  }
  if (selection && selection.bounds[0] != null) {
    box(selection, '#dd562624', '#b93c18');
    ctx.beginPath();
    ctx.arc(...center(selection), 6 / k, 0, Math.PI * 2);
    ctx.fillStyle = '#c3451c';
    ctx.fill();
  }
  if (pin) {
    ctx.beginPath();
    ctx.arc(...pin, 10 / k, 0, Math.PI * 2);
    ctx.strokeStyle = '#13383c';
    ctx.lineWidth = 2 / k;
    ctx.stroke();
  }
}
function add(to, tag, text, href) {
  const a = document.createElement(tag);
  a.textContent = text;
  if (href) {
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener';
  }
  to.append(a);
  return a;
}
function select(g, pan = true) {
  selection = g;
  const el = $('article');
  el.replaceChildren();
  for (const b of $('nav').children) b.classList.toggle('active', b.dataset.id === g?.id);
  if (!g) {
    add(el, 'h2', choose('未找到对应分组', 'No matching models'));
    add(el, 'small', choose('检查街区、拼写或尝试在地图上点选。', 'Check the district or spelling, or click a point on the map.'));
    draw();
    return;
  }
  const [x, y] = center(g),
    isStatic = g.bounds[0] != null;
  if (pan && isStatic) {
    cx = x;
    cy = y - (canvas.clientHeight * 0.11) / k;
  }
  add(
    el,
    'small',
    g.id +
      ' · ' +
      g.triangles.toLocaleString(document.documentElement.lang) +
      choose(' 个三角面', ' triangles') +
      (isStatic ? choose(' · 中心 ', ' · Centre ') + x.toFixed(2) + ', ' + y.toFixed(2) + choose(' 米', ' m')
        : choose(' · 动态对象', ' · Moving object')),
  );
  add(el, 'h2', choose(...g.names));
  for (const f of [g.parcel, g.detail, g.file].filter(Boolean)) {
    const p = add(el, 'p', '');
    add(p, 'a', f + (f === g.file ? '  L' + g.line : ''), '../' + f + (f === g.file ? '#L' + g.line : ''));
  }
  if (isStatic) add(el, 'code', 'node tools/preview.js ' + g.id);
  if (g.stop) {
    const title = placeName(stops()[g.stop - 1][3]);
    add(el, 'a', choose('在游戏中打开', 'Open in game') + ' · M' + g.stop + ' · ' + title,
      '../UofT%20Campus%203D.html?zone=' + g.zone + '&stop=' + g.stop);
  }
  draw();
}
function update(focus = true) {
  const s = search.value.trim().toLowerCase(),
    numbers = s.split(/[,，]/).map(Number);
  const id = s.match(/^([ah])\d{3}$/);
  if (id) zone.value = id[1] === 'a' ? 'Campus' : 'Chinatown';
  pin = numbers.length === 2 && numbers.every(Number.isFinite) ? numbers : null;
  const named = data.models.find((g) => g.title?.toLowerCase().includes(s)) ??
    data.models.find((g) => g.names.some(n => n.toLowerCase().includes(s)));
  if (s && named && !id) zone.value = named.zone;
  const stop = stops().find((r, i) => 'm' + (i + 1) === s || (s && r.slice(2).join(' ').toLowerCase().includes(s)));
  match = groups().filter((g) =>
    [g.id, g.name, g.title, ...g.names, g.file, g.fn, g.parcel, g.detail].join(' ').toLowerCase().includes(s),
  );
  if (!match.length && !pin && stop) pin = stop.slice(0, 2);
  if (pin) {
    function dist({ bounds: [a, b, , c, d] }) {
      return (
        Math.hypot(Math.max(a - pin[0], pin[0] - c, 0), Math.max(b - pin[1], pin[1] - d, 0)) +
        Math.hypot(c - a, d - b) * 0.025
      );
    }
    match = groups()
      .filter((g) => g.bounds[0] != null)
      .sort((a, b) => dist(a) - dist(b))
      .slice(0, 20);
    if (focus) {
      [cx, cy] = pin;
    }
  }
  list();
  $('nav').scrollTop = 0;
  select(
    s ? match[0] : match.find((g) =>
      zone.value === 'Campus' ? g.name.startsWith('Convocation Hall /') : g.parcel?.endsWith('/stone-71.js'),
    ) ?? match[0],
    !!s && focus && !pin,
  );
}
function list() {
  $('#count').textContent = pin
    ? choose('附近分组 · ', 'Nearby models · ') + pin.map((x) => x.toFixed(2)).join(', ') + choose(' 米', ' m')
    : match.length + choose(' 个生成分组 · ', match.length === 1 ? ' model · ' : ' models · ') +
      stops().length + choose(' 个街区机位', ' viewpoints');
  const nav = $('nav');
  nav.replaceChildren();
  for (const g of match) {
    const b = add(nav, 'button', '');
    b.dataset.id = g.id;
    add(b, 'small', g.id + '  /  ' + (g.parcel || g.detail || g.file).split('/').at(-1));
    add(b, 'b', choose(...g.names));
    b.onclick = () => select(g);
  }
}
function reset() {
  search.value = '';
  view();
  update();
}
zone.onchange = reset;
$('#clear').onclick = reset;
$('#fit').onclick = () => {
  view();
  draw();
};
search.oninput = () => update();
function zoom(f, p = [cx, cy]) {
  const z = Math.min(42, Math.max(0.06, k * f));
  cx = p[0] - ((p[0] - cx) * k) / z;
  cy = p[1] - ((p[1] - cy) * k) / z;
  k = z;
  draw();
}
$('#plus').onclick = () => zoom(1.6);
$('#minus').onclick = () => zoom(1 / 1.6);
canvas.onwheel = (e) => {
  e.preventDefault();
  zoom(Math.exp(-e.deltaY * 0.002), coords(e));
};
canvas.onpointerdown = (e) => {
  canvas.setPointerCapture(e.pointerId);
  drag = [e.clientX, e.clientY, cx, cy];
  origin = coords(e);
};
canvas.onpointermove = (e) => {
  if (drag) {
    cx = drag[2] - (e.clientX - drag[0]) / k;
    cy = drag[3] + (e.clientY - drag[1]) / k;
    draw();
  }
};
canvas.onpointercancel = () => (drag = null);
canvas.onpointerup = (e) => {
  if (drag && Math.hypot(e.clientX - drag[0], e.clientY - drag[1]) < 4) {
    search.value = origin.map((x) => x.toFixed(2)).join(',');
    update(false);
  }
  drag = null;
};
window.onresize = draw;
initLanguage(() => {
  const heading = choose('建模地图', 'Model atlas');
  document.title = t('app') + ' · ' + heading;
  $('h1 span').textContent = t('app');
  $('h1 small').textContent = '/ ' + heading;
  zone.setAttribute('aria-label', choose('街区', 'District'));
  zone.options[0].textContent = choose('校园', 'Campus');
  zone.options[1].textContent = t('Chinatown');
  $('#clear').textContent = choose('重置', 'Reset');
  search.placeholder = choose('名称、门牌、编号或坐标', 'Name, address, ID or coordinates');
  search.setAttribute('aria-label', choose('查找模型', 'Find a model'));
  canvas.setAttribute('aria-label', heading);
  $('#hint').textContent = choose('点选地点 · 拖动平移 · 滚轮缩放', 'Click to select · Drag to pan · Scroll to zoom');
  $('#plus').setAttribute('aria-label', t('zoomIn'));
  $('#minus').setAttribute('aria-label', t('zoomOut'));
  $('#fit').textContent = t('fit');
  if (!match) return reset();
  const scroll = $('nav').scrollTop;
  list();
  $('nav').scrollTop = scroll;
  select(selection, false);
});
