// Exercise the public place picker, camera controls and actual movement in a
// continuous offline tab. Never move the simulated eye through a debug hook.
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { PNG } from 'pngjs';

export function driver() {
  const canvas = document.querySelector('#street'),
    data = canvas.dataset;
  const el = (id) => document.getElementById(id);
  const key = (code, down) =>
    window.dispatchEvent(new KeyboardEvent(down ? 'keydown' : 'keyup', { code, bubbles: true }));
  function tap(code) {
    key(code, true);
    key(code, false);
  }
  function inspect() {
    if (!el('retry').hidden) throw Error(el('status').textContent);
    return {
      zone: data.zone,
      backend: data.backend,
      stop: +data.stop,
      pose: data.location.split(',').map(Number),
      period: el('light').textContent,
    };
  }
  const frame = () => new Promise(requestAnimationFrame);
  async function frames(n) {
    let start = await frame(),
      last = start,
      max = 0;
    for (let k = 0; k < n; k++) {
      const t = await frame();
      max = Math.max(max, t - last);
      last = t;
    }
    return { ms: Math.round(last - start), fps: +((1000 * n) / (last - start)).toFixed(2), max: +max.toFixed(2) };
  }
  async function goto(zone, stop) {
    const t0 = performance.now();
    tap('KeyF');
    if(zone==='Chinatown') {
      const first=Toronto.Campus.stops.findIndex(([, , ,group])=>group.startsWith('Chinatown　'));
      if(first<0)throw Error('Missing city stop index');
      stop+=first;
      zone='Campus';
    }
    el('filter').value = 'M' + stop;
    el('filter').dispatchEvent(new Event('input'));
    const button = el('stops').querySelector('button');
    if (!button) throw Error('Missing M' + stop);
    button.click();
    while (data.ready !== 'true') {
      if (!el('retry').hidden || performance.now() - t0 > 90000)
        throw Error(zone + ' ' + stop + ' ' + el('status').textContent);
      await frame();
    }
    const ms = Math.round(performance.now() - t0);
    if (!el('hud').hidden) tap('KeyI');
    const expected = Toronto[zone].stops[stop - 1];
    const capture = inspect();
    const offset = Math.hypot(capture.pose[0] - expected[0], capture.pose[1] - expected[1]);
    if (offset > 1.82 || capture.zone !== zone) throw Error('Unexpected landing ' + [zone, stop, offset]);
    return { ms, offset: +offset.toFixed(3), expected: expected[2], ...capture };
  }
  async function turn(angle, pitch, period, steps = 18) {
    const goal = (document.documentElement.lang === 'zh-CN' ? ['日间', '斜阳', '夜间'] : ['Day', 'Sunset', 'Night'])[period];
    for (let k = 0; k < 3 && el('light').textContent !== goal; ++k) el('light').click();
    const event = (type, x, y) =>
      new PointerEvent(type, { clientX: x, clientY: y, button: 0, pointerType: 'pen', bubbles: true });
    canvas.dispatchEvent(event('pointerdown', 0, 0));
    document.dispatchEvent(event('pointermove', -angle / 0.16, -pitch / 0.16));
    document.dispatchEvent(event('pointerup', 0, 0));
    const metrics = await frames(steps);
    return { ...inspect(), metrics };
  }
  async function walk(code, seconds, fast) {
    const start = await frame(),
      times = [];
    let t = start;
    key(code, true);
    if (fast) key('ShiftLeft', true);
    while (t - start < 1000 * seconds) {
      let a = await frame();
      times.push(a - t);
      t = a;
    }
    key('ShiftLeft', false);
    key(code, false);
    const pose = inspect();
    times.sort((a, b) => a - b);
    const slow = times.slice(-Math.ceil(times.length / 100));
    return {
      ...pose,
      frames: times.length,
      fps: +((times.length * 1000) / (t - start)).toFixed(2),
      p99: +times[Math.floor(times.length * 0.99)].toFixed(2),
      low1: +((1000 * slow.length) / slow.reduce((a, b) => a + b, 0)).toFixed(2),
      max: +times.at(-1).toFixed(2),
      over40: times.filter((v) => v > 40).length,
    };
  }
  window.field = { goto, turn, walk, inspect, tap };
  return Object.fromEntries(['Campus', 'Chinatown'].map((zone) => [zone, Toronto[zone].stops.length]));
}

function lightRange(bytes) {
  const image = PNG.sync.read(bytes);
  const values = new Uint32Array(256);
  let clipped = 0,
    dark = 0,
    sum = 0,
    sum2 = 0;
  for (let j = 0; j < image.data.length; j += 4) {
    const r = image.data[j],
      g = image.data[j + 1],
      b = image.data[j + 2];
    const y = (r * 54 + g * 183 + b * 19) >>> 8;
    values[y]++;
    if (y > 250) clipped++;
    if (y < 7) dark++;
    sum += y;
    sum2 += y * y;
  }
  const pixels = image.width * image.height,
    mean = sum / pixels;
  return {
    mean: +mean.toFixed(2),
    sigma: +Math.sqrt(Math.max(0, sum2 / pixels - mean * mean)).toFixed(2),
    dark: +(dark / pixels).toFixed(4),
    clipped: +(clipped / pixels).toFixed(4),
    distinct: values.filter((n) => n > 0).length,
  };
}

export async function tour({ evaluate, send, rss }) {
  const root = process.env.EVIDENCE;
  if (!root) throw Error('Set EVIDENCE to an output directory');
  mkdirSync(root, { recursive: true });
  const totals = await evaluate('(' + driver + ')()');
  if (process.argv.includes('--axis')) return (await import('./axis-views.mjs')).exercise({ evaluate, send, root });
  if (process.argv.includes('--robarts')) return (await import('./robarts-tour.mjs')).exercise({ evaluate, send, root });
  if (process.argv.includes('--park-east')) return (await import('./park-east-tour.mjs')).exercise({ evaluate, send, root });
  if (process.argv.includes('--philosophers')) return (await import('./philosophers-tour.mjs')).exercise({ evaluate, send, root });
  if (process.argv.includes('--heritage')) return (await import('./heritage-tour.mjs')).exercise({ evaluate, send, root });
  if (process.argv.includes('--circle')) return (await import('./circle-route.mjs')).exercise({ evaluate, send, root });
  if (process.argv.includes('--quality')) return (await import('./quality.mjs')).exercise({ evaluate, send, root });
  if (process.argv.includes('--grandstand'))
    return (await import('./grandstand.mjs')).exercise({ evaluate, send, root });
  if (process.argv.includes('--turns')) return (await import('./turns.mjs')).exercise({ evaluate, send, root });
  if (process.argv.includes('--east')) return (await import('./east.mjs')).exercise({ evaluate, send, root });
  if (process.argv.includes('--bank')) return (await import('./bank.mjs')).exercise({ evaluate, send, root });
  if (process.argv.includes('--sidewalk')) return (await import('./sidewalk.mjs')).exercise({ evaluate, send, root });
  if (process.argv.includes('--tower')) return (await import('./tower.mjs')).exercise({ evaluate, send, root });
  if (process.argv.includes('--visitors')) return (await import('./visitors.mjs')).exercise({ evaluate, send, root });
  if (process.argv.includes('--portal')) return (await import('./portal.mjs')).exercise({ evaluate, send, root });
  if (process.argv.includes('--furnishings'))
    return (await import('./furnishings-route.mjs')).exercise({ evaluate, send, root });
  if (process.argv.includes('--legislature'))
    return (await import('./legislature-route.mjs')).exercise({ evaluate, send, root });
  if (process.argv.includes('--lawn')) return (await import('./lawn-route.mjs')).exercise({ evaluate, send, root });
  const selection = process.env.STOPS?.split(',').map(Number);
  const stops = selection ?? [
    ...Array.from({ length: totals.Campus }, (_, i) => i + 1),
  ];
  const walking = process.argv.includes('--roam');
  const regular = process.argv.includes('--cardinal');
  const first = Number(process.env.SEED ?? 128517);
  let stream = first;
  const seed = () => (stream = (Math.imul(stream, 1664525) + 1013904223) >>> 0) / 4294967296;
  const images = Number(process.env.SAMPLES ?? (regular ? 4 : 3));
  async function snap(name) {
    const shot = await send('Page.captureScreenshot', { format: 'png' });
    const bytes = Buffer.from(shot.data, 'base64');
    writeFileSync(join(root, name + '.png'), bytes);
    return lightRange(bytes);
  }
  for (const [index, n] of stops.entries()) {
    const zone = n > 0 ? 'Campus' : 'Chinatown';
    const name = zone[0] + zone[1] + '-' + String(Math.abs(n)).padStart(3, '0');
    const info = await evaluate('field.goto("' + zone + '",' + Math.abs(n) + ')');
    const row = { name, n, first, ...info, views: [] };
    for (let i = 0; i < images; i++) {
      const period = regular ? 0 : i % 3;
      const angle = regular ? (i ? 90 : 0) : i || walking ? Math.round(seed() * 168) + 87 : 0;
      const tilt = regular ? 0 : i || walking ? Math.round(seed() * 29) - 16 : 0;
      const pose = await evaluate('field.turn(' + [angle, tilt, period, 20] + ')');
      const filename = name + '-' + i;
      const light = await snap(filename);
      row.views.push({ filename, angle, tilt, period, ...pose, light });
      if (light.sigma < 2 || light.dark > 0.96 || light.clipped > 0.96) console.error('Check image', filename, light);
    }
    if (walking) {
      const length = Number(process.env.SECONDS ?? 5.4);
      row.walk = await evaluate('field.walk("KeyW",' + length + ',true)');
      row.travelled = +Math.hypot(row.walk.pose[0] - info.pose[0], row.walk.pose[1] - info.pose[1]).toFixed(2);
      row.walk.light = await snap(name + '-walk');
    }
    if (process.env.PROBE_GC === '1') await send('HeapProfiler.collectGarbage');
    const heap = await send('Runtime.getHeapUsage');
    row.rssMiB = rss();
    row.buffersMiB = Math.round(heap.backingStorageSize / 1048576);
    console.log(JSON.stringify(row));
  }
}
