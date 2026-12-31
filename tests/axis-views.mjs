import { axisBase, yongeBase, list } from '../src/simulation/campus/locations.js';
// EVIDENCE=qa/axis/final node tests/performance.mjs --tour --axis
// AXIS_VIEWS=name,stop,turn,pitch,period,flight-or-walk-seconds|...
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import { axisStops } from '../src/simulation/campus/axis.js';

async function prepare() {
  const id = (k) => document.getElementById(k);
  const high = () => /High|精细/.test(id('quality').textContent);
  for (let i = 0; i < 3 && !high(); i++) id('quality').click();
  if (!/on$|开启/.test(id('mirror').textContent)) id('mirror').click();
  return {
    high: high(),
    mirror: id('mirror').textContent,
    n: Toronto.Campus.stops.length,
    readyMs: window.readyMs,
    width: id('street').width,
    height: id('street').height,
  };
}
async function fly(seconds) {
  const canvas = document.querySelector('#street'),
    f = () => new Promise(requestAnimationFrame);
  const key = (code, h) => window.dispatchEvent(new KeyboardEvent(h ? 'keydown' : 'keyup', { code, bubbles: true }));
  document.querySelector('#drone').click();
  const t0 = performance.now();
  while (canvas.dataset.flight !== 'fly' && performance.now() - t0 < 14000) await f();
  if (canvas.dataset.flight !== 'fly') return 'failed';
  const start = await f();
  key('Space', true);
  while (performance.now() - start < seconds * 1000) await f();
  key('Space', false);
  return canvas.dataset.flight;
}
export async function exercise({ evaluate, send, root }) {
  const report = await evaluate('(' + prepare + ')()');
  console.log(report);
  assert(report.high && /on$|开启/.test(report.mirror));
  const base = axisBase;
  if (process.env.YONGE_MAP) return mapAudit({ evaluate, send, root }, yongeBase, list.length);
  if (process.env.AXIS_MAP) return mapAudit({ evaluate, send, root }, base, base + axisStops.length);
  if (process.env.YONGE_RUN) return roundTrip({ evaluate, send, root }, yongeBase, report, true);
  if (process.env.AXIS_RUN) return roundTrip({ evaluate, send, root }, base, report);
  const shots = process.env.AXIS_VIEWS
    ? process.env.AXIS_VIEWS.split('|').map((s) => s.split(','))
    : [
        ['uc', 107],
        ['rom-crystal', 172],
        ['conservatory', 174],
        ['gardiner', 214, -90, 13],
        ['law', 400],
        ['whitney', 229],
        ['gate', 108],
        ['elm-west', 20, 186, -20],
        ['elm-high', 20, 188, -43, 0, 3],
        ['orde', 15, -61, -22],
        ['orde-air', 15, -52, -51, 0, 3],
        ['davenport', 1],
        ['davenport-cross', 2],
        ['corner', 3],
        ['bernard', 4],
        ['webster', 5],
        ['north-row', 6],
        ['boswell', 7],
        ['yorkville', 8],
        ['lowther', 9],
        ['prince', 10],
        ['court', 11],
        ['cumberland', 12],
        ['arcade', 13],
        ['hyatt', 216],
        ['redeemer', 217],
        ['rom', 214],
        ['museum', 215],
        ['victoria', 133],
        ['gardens', 348],
        ['legislature', 169],
        ['college', 210],
        ['mars', 14],
        ['oncology', 15],
        ['general', 16],
        ['sinai', 17],
        ['rehab', 18],
        ['sickkids', 19],
        ['elm', 20],
        ['research', 21],
        ['dundas', 22],
        ['maclean', 23],
        ['rbc', 24],
        ['rcmi', 25],
        ['offices', 26],
        ['club', 27],
        ['consulate', 28],
        ['court-west', 29],
        ['canada', 30],
        ['campbell', 31],
        ['osgoode', 32],
        ['osgoode-gate', 33],
        ['opera', 34],
        ['armoury', 35],
        ['queen', 36],
        ['work-zone', 10, -81, -8],
        ['queen-car', 31, -151, -11],
        ['opera-night', 34, 0, 0, 2],
        ['lane-dusk', 10, -41, -11, 1],
        ['gerrard-night', 17, 0, 0, 2],
        ['queen-night', 36, 0, 0, 2],
        ['avenue-air', 1, 0, -21, 0, 2],
        ['hospital-air', 15, 60, -40, 0, 2],
        ['civic-air', 36, -48, -33, 0, 2],
      ];
  const records = [];
  for (const [name, num, dx = 0, dy = 0, light = 0, flight = 0, rain = 0] of shots) {
    const id = +num <= axisStops.length ? base + +num : +num;
    const land = await evaluate('field.goto("Campus",' + id + ')');
    assert.equal(land.stop, id);
    if (+flight > 0) {
      const state = await evaluate('(' + fly + ')(' + flight + ')');
      assert.equal(state, 'fly', 'takeoff ' + name);
    }
    const wet = await evaluate('document.getElementById("rain").getAttribute("aria-pressed")==="true"');
    if (wet !== !!+rain)
      await evaluate('field.tap("KeyY")').then(() => evaluate('field.turn(0,0,' + light + ',125)'));
    assert.equal(await evaluate('document.getElementById("rain").getAttribute("aria-pressed")==="true"'), !!+rain);
    const view = await evaluate('field.turn(' + [dx, dy, light, process.env.AXIS_FRAMES || 24] + ')');
    const capture = await send('Page.captureScreenshot', { format: 'jpeg', quality: 92 });
    writeFileSync(join(root, name + '.jpg'), Buffer.from(capture.data, 'base64'));
    const walk = +flight < 0 ? await evaluate('field.walk("KeyW",' + -flight + ',false)') : null;
    if (walk) {
      const after = await send('Page.captureScreenshot', { format: 'jpeg', quality: 92 });
      writeFileSync(join(root, name + '-after.jpg'), Buffer.from(after.data, 'base64'));
    }
    records.push({ name, land, view, walk, rain: !!+rain });
    writeFileSync(join(root, 'views.json'), JSON.stringify({ report, records }, null, 2));
    console.log(name, view.pose, view.period, view.metrics.fps, walk?.fps ?? '');
    if (+flight > 0) await evaluate('field.tap("KeyX")');
  }
}
// Accelerate only the frame clock in this test tab. Use the map, Shift and
// the normal guide for the full trip. Never write a pose or bypass collision.
function journeyClock() {
  const raf = window.requestAnimationFrame.bind(window);
  const t0 = performance.now();
  // Retain position samples during screenshot capture and map interaction.
  const street = document.getElementById('street');
  const trace = (window.journeyTrace = []);
  new MutationObserver(() => {
    const [a, b] = street.dataset.location.split(',').map(Number);
    if (trace.at(-1)?.[0] !== a || trace.at(-1)?.[1] !== b) trace.push([a, b]);
  }).observe(street, { attributes: true, attributeFilter: ['data-location'] });
  window.requestAnimationFrame = (fn) => raf((t) => fn(t0 + (t - t0) * 9));
}
async function sampleLeg(id, first) {
  const street = document.getElementById('street');
  const key = (down) =>
    window.dispatchEvent(
      new KeyboardEvent(down ? 'keydown' : 'keyup', { code: 'ShiftLeft', shiftKey: down, bubbles: true }),
    );
  if (first) {
    document.getElementById('go').click();
    key(true);
  }
  const [x, y] = Toronto.Campus.stops[id - 1];
  const start = performance.now();
  let done = false;
  do {
    await new Promise(requestAnimationFrame);
    done = street.dataset.walking === 'false' && (!first || performance.now() - start > 180);
  } while (!done && performance.now() - start < 1850);
  const state = field.inspect();
  const trace = window.journeyTrace.splice(0);
  if (done) key(false);
  return { id, done, trace, ...state, error: Math.hypot(state.pose[0] - x, state.pose[1] - y) };
}
async function roundTrip({ evaluate, send, root }, base, report, yonge = false) {
  const start = await evaluate('field.goto("Campus",' + (base + 1) + ')');
  await evaluate('(' + journeyClock + ')()');
  const frames = [];
  let previous = start.pose,
    distance = 0,
    maxStep = 0;
  const yStop = (term) => {
    const idx = list.findIndex((q, i) => i >= yongeBase && q.title.includes(term));
    assert(idx >= 0, 'missing Yonge marker ' + term);
    return idx + 1;
  };
  const south = yonge
    ? [
        'railway bridge',
        'Shops of Summerhill',
        'Ramsden Park',
        'Baxter Street',
        'Masonic Temple',
        'Reference Library',
        'Hayden Street',
        'CAA Theatre',
        'Irwin Avenue',
        'Richardsonian storefronts',
        'TeaHouse',
        'Oddfellows',
        'College Park Apartments',
        'Aura at College',
        'Sankofa Square',
        'Shuter Street',
        'Yonge and Queen',
      ].map(yStop)
    : [base + 6, base + 12, 217, 241, 239, 229, 226, 389, base + 14, base + 17, base + 22, base + 28, base + 36];
  const north = yonge
    ? [
        'Elgin and Winter',
        'TMU Station',
        'Aura at College',
        'The Carlu',
        'St Charles clock',
        'Romanesque shops',
        'Five at St',
        'Masonic Hall',
        'Postal Station',
        'One Yorkville',
        'Canadian Tire',
        'Rosedale Station',
        'The Rebel House',
        'Summerhill LCBO',
        'Summerhill Station',
      ].map(yStop)
    : [base + 30, base + 25, base + 22, base + 15, 210, 357, 161, 349, 212, 215, base + 13, base + 7, base + 1];
  for (const [direction, ids] of [
    ['south', south],
    ['north', north],
  ]) {
    for (const id of ids) {
      if (yonge) {
        if (id === yStop('Aura at College'))
          await evaluate('field.turn(0,0,' + (direction === 'south' ? 2 : 1) + ',16)');
        if (id === yStop('Shuter Street') || id === yStop('The Carlu')) await evaluate('field.tap("KeyY")');
        if (id === yStop('Postal Station')) await evaluate('field.turn(0,0,0,16)');
      }
      const card = await evaluate('(' + trip + ')("M' + id + '",false)');
      assert(card?.valid, 'no route to M' + id);
      for (let k = 0; k < (yonge ? 100 : 50); k++) {
        const r = await evaluate('(' + sampleLeg + ')(' + id + ',' + (k === 0) + ')');
        assert(r && r.zone === 'Campus', 'lost district');
        for (const p of r.trace) {
          const d = Math.hypot(p[0] - previous[0], p[1] - previous[1]);
          maxStep = Math.max(maxStep, d);
          distance += d;
          previous = p;
        }
        const file = String(frames.length + 1).padStart(3, '0') + '-' + direction + '.jpg';
        const image = await send('Page.captureScreenshot', { format: 'jpeg', quality: 87 });
        writeFileSync(join(root, file), Buffer.from(image.data, 'base64'));
        frames.push({ ...r, file, distance, route: card.distance });
        writeFileSync(join(root, 'trip.json'), JSON.stringify({ report, start, maxStep, distance, frames }));
        if (r.done) {
          console.log(
            file,
            'M' + id,
            Math.round(distance),
            'm, remaining',
            r.error.toFixed(2),
            'max sample gap',
            maxStep.toFixed(2),
          );
          assert(r.error < 0.7, 'stopped short of M' + id + ' at ' + r.pose);
          break;
        }
        assert(k < (yonge ? 99 : 49), 'timeout to M' + id);
      }
    }
  }
  assert(distance > (yonge ? 6700 : 5500) && maxStep < 3.2);
}
// Exercise the actual Offline UI. Test the long path in both directions,
// then switch districts to check that the map does not keep stale layers.
async function trip(goal, drive) {
  const el = (id) => document.getElementById(id),
    frame = () => new Promise(requestAnimationFrame);
  if (!drive) {
    field.tap('KeyM');
    const now = performance.now();
    while (!el('panel').open && performance.now() - now < 3500) await frame();
    el('goal').value = goal;
    el('goal').dispatchEvent(new Event('input'));
    for (let i = 0; i < 5; i++) await frame();
    return { valid: el('panel').open && !el('go').disabled, distance: el('length').textContent };
  }
  const from = field.inspect();
  el('go').click();
  const ms = performance.now();
  while (performance.now() - ms < 2500) await frame();
  const to = field.inspect();
  field.tap('KeyW');
  return Math.hypot(from.pose[0] - to.pose[0], from.pose[1] - to.pose[1]);
}
async function mapAudit({ evaluate, send, root }, base, n) {
  const records = [];
  for (const [from, to] of [
    [base + 1, n],
    [n, base + 1],
  ]) {
    await evaluate('field.goto("Campus",' + from + ')');
    const card = await evaluate('(' + trip + ')("M' + to + '",false)');
    assert(card.valid, JSON.stringify(card));
    const image = await send('Page.captureScreenshot', { format: 'jpeg', quality: 90 });
    writeFileSync(join(root, 'map-' + from + '.jpg'), Buffer.from(image.data, 'base64'));
    card.walked = await evaluate('(' + trip + ')("",true)');
    assert(card.walked > 0.5);
    records.push(card);
  }
  for (const [zone, id] of [
    ['Chinatown', 35],
    ['Campus', n],
  ]) {
    const r = await evaluate('field.goto("' + zone + '",' + id + ')');
    assert.equal(r.zone, zone);
    records.push(r);
  }
  console.log('Round trip map', records);
  writeFileSync(join(root, 'map.json'), JSON.stringify(records, null, 2));
}
