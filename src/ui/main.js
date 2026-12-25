import { District } from '../engine/streaming/district.js';
import { View } from '../engine/renderer/render.js';
import { createMap } from './map.js';
import { currentPlace, placesFor, matches } from './places.js';

const $ = (id) => document.getElementById(id);
const canvas = $('street'),
  panel = $('panel');
const view = new View(canvas);
const motion = new Map(
  ['KeyW', 'KeyS', 'KeyA', 'KeyD', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].map((key, i) => [key, 1 << i]),
);
const locations = {};
const clock = ['日间 · Day', '斜阳 · Sunset', '入夜 · Night'];
let district, state, currentStop, selectedZone, previousDistrict, expiry;
let busy = true,
  paused = false,
  hidden = false;
let last = performance.now(),
  lastLighting = 0,
  toastTimer,
  drag,
  snapshot;
let mask = 0, statusTime = 0, returnPanel;
const map = createMap(
  () => {
    paused = false;
    panel.close();
  },
  (item) => go(district.zone, item.index ?? null, 0, item.title),
);

function release() {
  mask = 0;
  drag = null;
  if (document.pointerLockElement) document.exitPointerLock();
}
function toast(text) {
  clearTimeout(toastTimer);
  $('toast').textContent = text;
  $('toast').hidden = false;
  toastTimer = setTimeout(() => ($('toast').hidden = true), 2200);
}
function fatal(error) {
  console.error(error);
  release();
  busy = true;
  if (panel.open) panel.close();
  $('loading').hidden = false;
  $('destination').textContent = '载入失败 · Loading failed';
  $('status').textContent = '无法载入街景 · Street view unavailable';
  $('retry').hidden = $('compat').hidden = false;
}
$('retry').onclick = () => location.reload();
$('compat').onclick = () => {
  const url = new URL(location.href);
  url.searchParams.set('webgl', '1');
  location.replace(url);
};

function describe() {
  let nearest = currentStop,
    d = Infinity;
  const stops = district.meta.stops;
  for (let i = 0; i < stops.length; i++) {
    const [x, y] = stops[i];
    const dist = (state[0] - x) ** 2 + (state[1] - y) ** 2;
    if (dist < d) {
      nearest = i;
      d = dist;
    }
  }
  if (currentStop !== undefined && d < 4) {
    const [x, y] = stops[currentStop];
    if ((state[0] - x) ** 2 + (state[1] - y) ** 2 < 4) nearest = currentStop;
  }
  const title = currentPlace(district.zone, district.meta.streets, district.w.player.p, nearest, d);
  if ($('place').textContent !== title) $('place').textContent = title;
  $('light').textContent = clock[view.time];
  canvas.dataset.walking = String(!!state[7]);
  canvas.dataset.paused = String(paused);
  canvas.dataset.zone = district.zone;
  canvas.dataset.stop = (nearest + 1).toString();
  canvas.dataset.location = [state[0], state[1], state[2], state[3], state[4]].map((v) => v.toFixed(3)).join(',');
}

async function travel(zone, stop, action, mapTitle) {
  release();
  busy = true;
  canvas.dataset.ready = 'false';
  if (panel.open) panel.close();
  $('loading').hidden = false;
  $('progress').value = 0.01;
  $('destination').textContent = action
    ? ['', '沿街导览 · Street tour', '后校园 · Back Campus', '街车 · Streetcar'][action]
    : mapTitle ?? locations[zone][stop].title;
  $('status').textContent = '正在载入 · Loading…';
  await new Promise((resolve) => requestAnimationFrame(resolve));
  if (district?.zone !== zone) {
    clearTimeout(expiry);
    const reuse = previousDistrict;
    previousDistrict = null;
    if (district) {
      if (navigator.deviceMemory && navigator.deviceMemory <= 4) district.dispose();
      else {
        district.suspend();
        previousDistrict = district;
        expiry = setTimeout(() => {
          previousDistrict.dispose();
          previousDistrict = null;
        }, 45000);
      }
    }
    district = reuse ?? new District(zone, view.materials);
    view.scene.add(district.group);
    if (!reuse) await district.open((p) => ($('progress').value = 0.06 + p * 0.48));
  }
  paused = false;
  view.zoom = false;
  view.frame = 0;
  let occupied = false;
  if (action) {
    district.w.mode(action);
    currentStop = undefined;
  } else {
    const landed = stop === null ? district.w.jumpToPreview() : district.w.jump(stop);
    occupied = !landed;
    currentStop = landed ? stop ?? undefined : undefined;
  }
  state = district.tick(0, 0, false, view.time);
  district.updateInstances(state[0], state[1], view.range);
  await district.refresh(state[0], state[1], view.range, (p) => ($('progress').value = 0.55 + 0.39 * p));
  view.draw(state, district);
  $('progress').value = 0.96;
  await view.prepare(district);
  $('progress').value = 1;
  await new Promise((resolve) => requestAnimationFrame(resolve));
  $('loading').hidden = true;
  $('hud').hidden = hidden;
  if (occupied) toast('落点被占用 · Landing occupied');
  describe();
  canvas.focus({ preventScroll: true });
  canvas.dataset.ready = 'true';
  last = performance.now();
  busy = false;
}

function go(zone, index, action = 0, mapTitle) {
  if (!busy) travel(zone, index, action, mapTitle).catch(fatal);
}
function switchZone() {
  if (district.campus) go('Chinatown', 20);
  else go('Campus', 44);
}
function show(which) {
  release();
  $('toast').hidden = true;
  $('heading').textContent = {
    picker: '地点 · Places',
    atlas: district.campus ? '校园地图 · Campus map' : '唐人街地图 · Chinatown map',
    options: '帮助 · Help',
  }[which];
  for (const id of ['picker', 'atlas', 'options']) $(id).hidden = id !== which;
  $('panelHelp').hidden = which === 'options';
  panel.classList.toggle('wide', which === 'atlas');
  if (!panel.open) panel.showModal();
  panel.scrollTop = 0;
}
function listStops(zone) {
  selectedZone = zone;
  for (const b of panel.querySelectorAll('[data-zone]')) b.classList.toggle('active', b.dataset.zone === zone);
  const root = $('stops');
  root.replaceChildren();
  for (const { title, code, index } of matches(locations[zone], $('filter').value)) {
    const button = document.createElement('button');
    const number = document.createElement('b');
    number.textContent = code;
    button.append(number, title);
    button.onclick = () => go(zone, index);
    root.append(button);
  }
  if (!root.childElementCount) root.textContent = '未找到地点 · No places found';
  root.scrollTop = 0;
}
function places() {
  show('picker');
  $('filter').value = '';
  listStops(district.zone);
  $('filter').focus();
}
async function atlas() {
  busy = true;
  release();
  try {
    await district.map();
    show('atlas');
    map.show(district, state, locations[district.zone]);
  } catch (e) {
    console.error(e);
    toast('地图载入失败 · Map unavailable');
  } finally {
    busy = false;
  }
}
function settings() {
  $('quality').textContent = ['流畅 · Fast', '平衡 · Balanced', '精细 · High'][view.quality];
  $('mirror').textContent = view.reflections ? '反射开 · Reflections on' : '反射关 · Reflections off';
  $('backend').textContent = canvas.dataset.backend + ' · ' + canvas.width + ' × ' + canvas.height;
}
// Coalesce a burst of resize / quality commands before replacing the
// canvas drawing buffer and its multisample and mirror attachments.
let resizeTimer;
function queueResize() {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    view.resize();
    settings();
  }, 135);
}
function quality() {
  view.quality = (view.quality + 1) % 3;
  queueResize();
  settings();
  if (!panel.open) toast($('quality').textContent);
}
function reflection() {
  view.reflections = !view.reflections;
  if (view.reflections && view.quality === 0) {
    view.quality = 1;
    queueResize();
  }
  view.frame = 0;
  settings();
  if (!panel.open) toast($('mirror').textContent);
}
function light(mode) {
  if (mode !== 1) lastLighting = mode;
  view.light(mode);
  $('light').textContent = clock[mode];
}
function save() {
  if (snapshot) return;
  panel.close();
  snapshot = true;
}
function saveFrame() {
  snapshot = false;
  canvas.toBlob((blob) => {
    if (!blob) return toast('保存失败 · Save failed');
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Toronto-' + district.zone + '-' + Date.now() + '.png';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  });
}
function help() {
  returnPanel = panel.open ? ($('atlas').hidden ? 'picker' : 'atlas') : null;
  settings();
  show('options');
  panel.querySelector('.close').focus({ preventScroll: true });
}
function dismiss() {
  if (!returnPanel) return panel.close();
  const which = returnPanel;
  returnPanel = null;
  show(which);
  if (which === 'atlas') map.draw();
  $(which === 'atlas' ? 'plan' : 'filter').focus({ preventScroll: true });
}
function fullscreen() {
  const result = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.();
  result?.catch(() => toast('全屏不可用 · Full screen unavailable'));
}
$('places').onclick = places;
$('filter').oninput = () => listStops(selectedZone);
for (const b of panel.querySelectorAll('[data-zone]')) {
  b.onclick = () => {
    $('filter').value = '';
    listStops(b.dataset.zone);
    $('filter').focus();
  };
}
$('map').onclick = atlas;
$('help').onclick = $('panelHelp').onclick = help;
$('fullscreen').onclick = fullscreen;
$('quality').onclick = quality;
$('mirror').onclick = reflection;
$('switch').onclick = switchZone;
$('light').onclick = () => light((view.time + 1) % 3);
$('tour').onclick = () => go(district.zone, 0, 1);
$('tram').onclick = () => go(district.zone, 0, 3);
$('photo').onclick = save;
panel.querySelector('.close').onclick = dismiss;
panel.addEventListener('cancel', (event) => {
  event.preventDefault();
  dismiss();
});
panel.addEventListener('close', () => {
  if (panel.open) return;
  returnPanel = null;
  map.close();
  last = performance.now();
});
panel.addEventListener('click', (event) => {
  if (event.target === panel && !panel.matches(':hover')) panel.close();
});

function key(event) {
  const code = event.code;
  if (busy || event.isComposing) return;
  if (panel.open) {
    if (event.repeat || event.ctrlKey || event.metaKey) return;
    if (code === 'Enter' && event.target === $('filter')) {
      event.preventDefault();
      $('stops').querySelector('button')?.click();
    } else if (code === 'Enter' && !$('atlas').hidden && !event.target.closest?.('button')) {
      event.preventDefault();
      $('go').click();
    } else if (code === 'Slash' && (event.shiftKey || event.target.tagName !== 'INPUT')) {
      event.preventDefault();
      if ($('options').hidden) help();
      else dismiss();
    } else if (event.target.tagName !== 'INPUT' &&
      ((code === 'KeyM' && !$('atlas').hidden) || (code === 'KeyF' && !$('picker').hidden))) panel.close();
    return;
  }
  if (event.ctrlKey || event.metaKey) {
    if (code === 'KeyS') {
      event.preventDefault();
      save();
    }
    return;
  }
  if (code === 'Tab' || motion.has(code) || code === 'Slash') event.preventDefault();
  if (event.repeat) return;
  if (motion.has(code)) {
    mask |= motion.get(code);
    return;
  }
  if (code.startsWith('Digit')) {
    go(district.zone, (Number(code.at(-1)) || 10) - 1);
    return;
  }
  switch (code) {
    case 'ShiftLeft':
    case 'ShiftRight':
      mask |= 256;
      break;
    case 'Tab':
      switchZone();
      break;
    case 'BracketLeft':
      go('Chinatown', 20);
      break;
    case 'BracketRight':
      go('Campus', 0);
      break;
    case 'Backslash':
      go('Campus', 44);
      break;
    case 'KeyR':
      go(district.zone, 0);
      break;
    case 'KeyF':
      event.preventDefault();
      places();
      break;
    case 'KeyM':
      atlas();
      break;
    case 'KeyV':
      go(district.zone, 0, 3);
      break;
    case 'KeyG':
      go(district.zone, 0, 1);
      break;
    case 'KeyB':
      if (district.campus) go(district.zone, 0, 2);
      break;
    case 'KeyQ':
      quality();
      break;
    case 'KeyH':
      reflection();
      break;
    case 'KeyC':
      district.w.mode(4);
      break;
    case 'KeyZ':
      view.zoom = !view.zoom;
      view.frame = 0;
      break;
    case 'KeyT':
      light(lastLighting === 2 ? 0 : 2);
      break;
    case 'KeyL':
      light(view.time === 1 ? lastLighting : 1);
      break;
    case 'KeyP':
      paused = !paused;
      district.w.mode(0);
      break;
    case 'KeyI':
      hidden = !hidden;
      $('hud').hidden = hidden;
      break;
    case 'Slash':
      help();
      break;
    case 'Escape':
      release();
      break;
  }
}
window.addEventListener('keydown', key);
window.addEventListener('keyup', (event) => {
  if (event.code.startsWith('Shift') && !event.shiftKey) mask &= ~256;
  else if (motion.has(event.code)) mask &= ~motion.get(event.code);
});
window.addEventListener('blur', release);
document.addEventListener('visibilitychange', () => {
  release();
  last = performance.now();
});
window.addEventListener('resize', () => {
  if (view.renderer && view.range) queueResize();
  if (panel.open) {
    map.draw();
    settings();
  }
});
canvas.oncontextmenu = (e) => {
  e.preventDefault();
  release();
};
canvas.onpointerdown = (e) => {
  if (e.button !== 0 || busy || panel.open) return;
  drag = { x: e.clientX, y: e.clientY };
  if (!document.pointerLockElement && e.pointerType === 'mouse') {
    canvas.requestPointerLock?.()?.catch(() => {}); // Drag still works without pointer lock.
  }
};
document.addEventListener('pointerup', () => (drag = null));
document.addEventListener('pointermove', (e) => {
  if (busy || panel.open) return;
  if (document.pointerLockElement === canvas) district.w.look(-e.movementX * 0.105, -e.movementY * 0.105);
  else if (drag) {
    district.w.look((drag.x - e.clientX) * 0.16, (drag.y - e.clientY) * 0.16);
    drag = { x: e.clientX, y: e.clientY };
  }
});
document.addEventListener('pointerlockchange', () => {
  drag = null;
  statusTime = 0;
});

function frame(time) {
  if (!busy && !panel.open && !document.hidden) {
    const dt = Math.max(0, (time - last) / 1000);
    state = district.tick(dt, mask, paused, view.time);
    if (!paused) view.breeze.value += Math.min(0.04, dt) * 0.916;
    const [x, y] = state;
    district.updateInstances(x, y, view.range);
    district.refresh(x, y, view.range)?.catch(fatal);
    view.draw(state, district);
    if (snapshot) saveFrame();
    if (time - statusTime > 240) {
      describe();
      statusTime = time;
    }
  }
  last = time;
  requestAnimationFrame(frame);
}
async function start() {
  if (!window.Toronto) throw new Error('缺少游戏数据 · Missing game data');
  for (const [zone, meta] of Object.entries(window.Toronto)) locations[zone] = placesFor(zone, meta.stops);
  await view.init();
  const params = new URLSearchParams(location.search);
  const zone = params.get('zone') === 'Chinatown' ? 'Chinatown' : 'Campus';
  const stop = Number(params.get('stop')) - 1;
  await travel(zone, window.Toronto[zone].stops[stop] ? stop : zone === 'Campus' ? 106 : 20);
  // A review link can reproduce a camera at a named stop, without
  // bypassing the landing tests or changing collision geometry.
  const period = params.get('period');
  if (period === '1' || period === '2') light(Number(period));
  const angle = (key) => Math.max(-360, Math.min(360, Number(params.get(key)) || 0));
  if (params.has('turn') || params.has('tilt')) district.w.look(angle('turn'), angle('tilt'));
  requestAnimationFrame(frame);
}
window.addEventListener('error', (e) => {
  if (e.error) fatal(e.error);
});
start().catch(fatal);
