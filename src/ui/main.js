import { Pacing } from './pacing.js';
import { District } from '../engine/streaming/district.js';
import { View } from '../engine/renderer/render.js';
import { createMap } from './map.js';
import { currentPlace, placesFor, matches, placeName } from './places.js';
import { initLanguage, choose } from './language.js';
import { t, translatePage } from './messages.js';
import { launch } from './flight.js';

const $ = (id) => document.getElementById(id);
const canvas = $('street'),
  panel = $('panel');
const view = new View(canvas);
const motion = new Map(
  ['KeyW', 'KeyS', 'KeyA', 'KeyD', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].map((key, i) => [key, 1 << i]),
);
const locations = {};
const pacing = new Pacing();
const presets = ['day', 'gold', 'night'];
const clock = ['day', 'sunset', 'night'];
const params = new URLSearchParams(location.search);
const initialZone = params.get('zone') === 'Chinatown' ? 'Chinatown' : 'Campus';
let loadingTitle = () => t(initialZone);
let district, state, currentStop, selectedZone, previousDistrict, expiry;
let busy = true,
  paused = false,
  hidden = false;
let last = performance.now(),
  lastLighting = 0,
  toastTimer,
  drag,
  snapshot;
let mask = 0,
  statusTime = 0,
  returnPanel;
let drone, walkingZoom, walkingPause;
const vertical = new Map([
  ['Space', 512],
  ['KeyC', 1024],
]);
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
function endFlight() {
  if (!drone) return;
  drone.end();
  drone = null;
  view.zoom = walkingZoom;
  paused = walkingPause;
  view.frame = statusTime = 0;
  delete canvas.dataset.flight;
  release();
}
function returnToPilot(next) {
  // A long flight can retire the pilot's cells. Reload them under the
  // normal travel screen without teleporting or changing the player's pose.
  const { x, y } = drone.position;
  if (Math.hypot(x - state[0], y - state[1]) > 48) {
    travel(district.zone, currentStop, 'pilot').then(next).catch(fatal);
    return;
  }
  endFlight();
  next?.();
}
function toggleFlight() {
  if (busy || panel.open) return;
  if (drone) return returnToPilot();
  drone = launch(district, view);
  if (!drone) return toast(t('noLaunch'));
  mask = 0;
  walkingPause = paused;
  paused = false;
  walkingZoom = view.zoom;
  view.zoom = false;
  view.frame = statusTime = 0;
  canvas.focus({ preventScroll: true });
  last = performance.now();
}
function toast(text) {
  clearTimeout(toastTimer);
  $('toast').textContent = text;
  $('toast').hidden = false;
  toastTimer = setTimeout(() => ($('toast').hidden = true), 2200);
}
function renderLoading() {
  const failed = !$('retry').hidden;
  $('destination').textContent = failed ? t('failed') : loadingTitle();
  $('status').textContent = t(failed ? 'unavailable' : 'loading');
}
function fatal(error) {
  changing = false;
  console.error(error);
  endFlight();
  release();
  busy = true;
  if (panel.open) panel.close();
  $('hud').hidden = true;
  $('loading').hidden = false;
  $('retry').hidden = $('compat').hidden = false;
  renderLoading();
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
  const title = placeName(currentPlace(district.zone, district.meta.streets, district.w.player.p, nearest, d));
  if ($('place').textContent !== title) $('place').textContent = title;
  $('light').textContent = t(clock[view.time]);
  canvas.dataset.sun = view.preset;
  canvas.dataset.walking = String(!!state[7]);
  canvas.dataset.paused = String(paused);
  canvas.dataset.zone = district.zone;
  canvas.dataset.stop = (nearest + 1).toString();
  const pose = drone && !drone.launching ? drone.camera() : state;
  canvas.dataset.location = Array.from(pose.slice(0, 5), (v) => v.toFixed(3)).join(',');
}

let changing = false,
  submitted;
function park(old) {
  old.suspend(view.gpu && navigator.deviceMemory >= 8 ? 192 : 16);
  previousDistrict = old;
  expiry = setTimeout(() => {
    previousDistrict.dispose();
    previousDistrict = null;
  }, 45000);
}

async function travel(zone, stop, action, mapTitle) {
  endFlight();
  release();
  busy = true;
  canvas.dataset.ready = 'false';
  if (panel.open) panel.close();
  const returning = action === 'pilot';
  const switchArea = district && district.zone !== zone;
  const small = navigator.deviceMemory && navigator.deviceMemory <= 4;
  // Continue simulating and drawing the origin until the incoming scene
  // can take over. Input stays locked while the landing point is pending.
  changing = !!switchArea && !small;
  loadingTitle = returning
    ? () => t(zone)
    : action
      ? () => t([null, 'tour', 'backCampus', 'tram'][action])
      : () => placeName(mapTitle ?? locations[zone][stop].title);
  if (!changing) {
    $('hud').hidden = true;
    $('loading').hidden = false;
    $('progress').value = 0.01;
    renderLoading();
    await new Promise(requestAnimationFrame);
  } else {
    toast(t('loading') + ' · ' + loadingTitle());
  }
  let next = district;
  if (!district || switchArea) {
    clearTimeout(expiry);
    if (switchArea && small) district.dispose();
    next = previousDistrict ?? new District(zone, view.materials);
    previousDistrict = null;
    if (!next.w) await next.open((p) => ($('progress').value = 0.06 + p * 0.48));
  }
  let occupied = false,
    landedStop = currentStop;
  if (!action) {
    const landed = stop === null ? next.w.jumpToPreview() : next.w.jump(stop);
    occupied = !landed;
    landedStop = landed ? (stop ?? undefined) : undefined;
  } else if (!returning) {
    next.w.mode(action);
    landedStop = undefined;
  }
  const target = next.tick(0, 0, false, view.time);
  next.updateInstances(target[0], target[1], view.range, target[2]);
  next.entering = changing;
  await Promise.all([
    changing && next.stage(view),
    next.refresh(target[0], target[1], view.range, (p) => {
      $('progress').value = 0.55 + 0.39 * p;
      if (changing) next.prewarm(view.renderer, true);
    }),
  ]);
  next.entering = false;
  if (changing) {
    const until = performance.now() + 120;
    while (next.uploads.size && performance.now() < until) {
      await new Promise(requestAnimationFrame);
      next.prewarm(view.renderer, true);
    }
    park(district);
    $('toast').hidden = true;
  }
  if (next !== district) view.scene.add(next.group);
  district = next;
  state = target;
  currentStop = landedStop;
  if (!returning) paused = view.zoom = false;
  view.frame = 0;
  if (!changing) {
    view.draw(state, district);
    $('progress').value = 0.96;
    await view.prepare(district);
    $('progress').value = 1;
    await new Promise(requestAnimationFrame);
  } else {
    // Publish the new stop only after its first actual game draw, including
    // when pacing has skipped a callback on a faster screen.
    await new Promise((resolve) => (submitted = resolve));
  }
  changing = false;
  $('loading').hidden = true;
  $('hud').hidden = hidden;
  if (occupied) toast(t('occupied'));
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
  const heading = which === 'atlas' ? (district.campus ? 'campusMap' : 'chinatownMap') : which;
  $('heading').dataset.text = heading;
  $('heading').textContent = t(heading);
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
    button.append(number, placeName(title));
    button.onclick = () => go(zone, index);
    root.append(button);
  }
  if (!root.childElementCount) root.textContent = t('noPlaces');
  root.scrollTop = 0;
}
function places() {
  if (drone) return returnToPilot(places);
  show('picker');
  $('filter').value = '';
  listStops(district.zone);
  $('filter').focus();
}
async function atlas() {
  if (drone) return returnToPilot(atlas);
  busy = true;
  release();
  try {
    await district.map();
    show('atlas');
    map.show(district, state, locations[district.zone]);
  } catch (e) {
    console.error(e);
    toast(t('mapFailed'));
  } finally {
    busy = false;
  }
}
function settings() {
  $('sunPreset').textContent = t('sun_' + view.preset);
  $('frameRate').textContent =
    pacing.limit && (pacing.period || !pacing.hz || pacing.limit === pacing.hz)
      ? choose('帧率 · ', 'FPS · ') + pacing.limit
      : choose('显示同步', 'Display sync');
  $('rain').textContent = t(view.rain.value ? 'rainOn' : 'rainOff');
  $('rain').setAttribute('aria-pressed', String(!!view.rain.value));
  $('quality').textContent = t(['fast', 'balanced', 'high'][view.quality]);
  $('mirror').textContent = t(view.reflections ? 'reflectionsOn' : 'reflectionsOff');
  const mode = choose(view.gpu ? '标准渲染' : '兼容渲染', canvas.dataset.backend);
  $('backend').textContent = mode + ' · ' + canvas.width + ' × ' + canvas.height;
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
  view.light(mode, presets[mode]);
  settings();
  $('light').textContent = t(clock[mode]);
}
function save() {
  if (snapshot) return;
  panel.close();
  snapshot = true;
}
function saveFrame() {
  snapshot = false;
  canvas.toBlob((blob) => {
    if (!blob) return toast(t('saveFailed'));
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = t('app') + '-' + t(district.zone) + '-' + Date.now() + '.png';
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
  const result = document.fullscreenElement
    ? document.exitFullscreen()
    : document.documentElement.requestFullscreen?.();
  result?.catch(() => toast(t('fullscreenFailed')));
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
$('drone').onclick = toggleFlight;
$('skip').onclick = () => {
  drone?.skip();
  canvas.focus({ preventScroll: true });
};
$('help').onclick = $('panelHelp').onclick = help;
$('fullscreen').onclick = fullscreen;
function cycleSun() {
  const order = ['east', 'day', 'late', 'gold', 'night'];
  const preset = order[(order.indexOf(view.preset) + 1) % order.length];
  const mode = preset === 'night' ? 2 : preset === 'day' || preset === 'east' ? 0 : 1;
  presets[mode] = preset;
  light(mode);
  if (!panel.open) toast(t('sun_' + view.preset));
}
$('sunPreset').onclick = cycleSun;
$('frameRate').onclick = () => {
  pacing.cycle();
  settings();
};
$('quality').onclick = quality;
$('mirror').onclick = reflection;
$('rain').onclick = () => {
  view.rain.value = 1 - view.rain.value;
  view.light(view.time, view.preset);
  settings();
  if (!panel.open) toast($('rain').textContent);
};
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
  selectedZone = null;
  $('stops').replaceChildren();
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
    } else if (
      event.target.tagName !== 'INPUT' &&
      ((code === 'KeyM' && !$('atlas').hidden) || (code === 'KeyF' && !$('picker').hidden))
    )
      panel.close();
    return;
  }
  if (event.ctrlKey || event.metaKey) {
    if (code === 'KeyS') {
      event.preventDefault();
      save();
    }
    return;
  }
  if (code === 'Tab' || motion.has(code) || code === 'Slash' || (drone && vertical.has(code))) event.preventDefault();
  if (event.repeat) return;
  if (code === 'KeyX' || (drone && code === 'Escape')) return toggleFlight();
  if (drone && code === 'Enter' && drone.launching) {
    event.preventDefault();
    drone.skip();
    return;
  }
  if (drone && vertical.has(code)) {
    mask |= vertical.get(code);
    return;
  }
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
    case 'KeyY':
      $('rain').click();
      break;
    case 'KeyJ':
      cycleSun();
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
      if (!drone) district.w.mode(0);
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
  else if (vertical.has(event.code)) mask &= ~vertical.get(event.code);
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
  if (drone && paused) return;
  const camera = drone ?? district.w;
  if (document.pointerLockElement === canvas) camera.look(-e.movementX * 0.105, -e.movementY * 0.105);
  else if (drag) {
    camera.look((drag.x - e.clientX) * 0.16, (drag.y - e.clientY) * 0.16);
    drag = { x: e.clientX, y: e.clientY };
  }
});
document.addEventListener('pointerlockchange', () => {
  drag = null;
  statusTime = 0;
});

function frame(time) {
  if (!pacing.due(time)) {
    requestAnimationFrame(frame);
    return;
  }
  if ((!busy || changing) && !panel.open && !document.hidden) {
    const dt = Math.max(0, (time - last) / 1000);
    state = district.tick(dt, drone ? 0 : mask, paused, view.time);
    if (!paused) view.breeze.value += Math.min(0.04, dt) * 0.916;
    const pose = drone ? drone.frame(view, district, state, dt, mask, paused) : state;
    if (drone) canvas.dataset.flight = drone.launching ? 'launch' : 'fly';
    const [x, y] = pose;
    district.updateInstances(x, y, view.range, pose[2]);
    district.refresh(x, y, view.range)?.catch(fatal);
    view.draw(pose, district, drone);
    if (submitted) {
      submitted();
      submitted = null;
    }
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
  if (!window.Toronto) throw new Error('Missing game data');
  for (const [zone, meta] of Object.entries(window.Toronto)) locations[zone] = placesFor(zone, meta.stops);
  await view.init();
  const stop = Number(params.get('stop')) - 1;
  await travel(initialZone, locations[initialZone][stop] ? stop : initialZone === 'Campus' ? 106 : 20);
  // A review link can reproduce a camera at a named stop, without
  // bypassing the landing tests or changing collision geometry.
  const period = params.get('period');
  const sun = params.get('sun');
  if (sun === 'east' || sun === 'day') {
    presets[0] = sun;
    light(0);
  } else if (sun === 'late' || sun === 'gold') {
    presets[1] = sun;
    light(1);
  } else if (period === '1' || period === '2') light(Number(period));
  const angle = (key) => Math.max(-360, Math.min(360, Number(params.get(key)) || 0));
  if (params.has('turn') || params.has('tilt')) district.w.look(angle('turn'), angle('tilt'));
  requestAnimationFrame(frame);
}
window.addEventListener('error', (e) => {
  if (e.error) fatal(e.error);
});
initLanguage(() => {
  translatePage();
  renderLoading();
  $('toast').hidden = true;
  $('toast').textContent = '';
  if (!$('loading').hidden) return;
  describe();
  settings();
  if (selectedZone) {
    const scroll = $('stops').scrollTop;
    listStops(selectedZone);
    $('stops').scrollTop = scroll;
  }
  map.translate();
});
start().catch(fatal);
