// Run with tests/performance.mjs --tour --quality [--webgl]. Only use
// the public picker, controls and the real browser's viewport override.
import assert from 'node:assert/strict';
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { setTimeout as wait } from 'node:timers/promises';
import { PNG } from 'pngjs';

const budgets = [960000, 1584000, 1920 * 1080];
const settle = 2600;
const displacement = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
function inspect() {
  const element = (id) => document.getElementById(id),
    canvas = element('street');
  return {
    ...field.inspect(),
    width: innerWidth,
    height: innerHeight,
    dpr: devicePixelRatio,
    buffer: [canvas.width, canvas.height],
    quality: element('quality').textContent,
    mirror: element('mirror').textContent,
    paused: canvas.dataset.paused === 'true',
    ready: canvas.dataset.ready === 'true',
    faults: window.qualityFaults.slice(),
  };
}
function trackFaults() {
  const faults = (window.qualityFaults = []);
  document.querySelector('#street').addEventListener('webglcontextlost', () => faults.push('lost WebGL context'));
  window.addEventListener('error', (e) => faults.push(e.message));
  window.addEventListener('unhandledrejection', (e) => faults.push(String(e.reason)));
}
async function burst() {
  const log = [];
  for (let i = 0; i < 15; i++) {
    await new Promise(requestAnimationFrame);
    const t = performance.now();
    field.tap('KeyQ');
    log.push({ t: +t.toFixed(2), label: document.getElementById('quality').textContent });
  }
  return log;
}
// Exclude HUD margins from the visual guard. Fail on a blank, solid
// or frozen old frame even if the UI text was updated correctly.
function sample(bytes) {
  const { data, width, height } = PNG.sync.read(bytes);
  let sum = 0,
    squared = 0;
  const pixels = [];
  for (let y = Math.floor(0.15 * height); y < height * 0.85; y += 5)
    for (let x = Math.floor(0.15 * width); x < width * 0.85; x += 5) {
      const i = (y * width + x) * 4;
      const l = (54 * data[i] + 183 * data[i + 1] + 19 * data[i + 2]) / 256;
      sum += l;
      squared += l * l;
      pixels.push(l);
    }
  const mean = sum / pixels.length;
  const sigma = Math.sqrt(Math.max(0, squared / pixels.length - mean * mean));
  assert(mean > 6 && mean < 249 && sigma > 6, 'blank or flat frame');
  return { pixels, mean: +mean.toFixed(2), sigma: +sigma.toFixed(2), width, height };
}
function difference(a, b) {
  assert.equal(a.pixels.length, b.pixels.length);
  return +(a.pixels.reduce((n, v, i) => n + Math.abs(v - b.pixels[i]), 0) / a.pixels.length).toFixed(3);
}

export async function exercise({ evaluate, send, root }) {
  const zh = await evaluate("document.documentElement.lang === 'zh-CN'");
  const modes = zh ? ['流畅', '平衡', '精细'] : ['Fast', 'Balanced', 'High'];
  const reflections = zh ? ['反射已关闭', '反射已开启'] : ['Reflections off', 'Reflections on'];
  const read = () => evaluate('(' + inspect + ')()');
  const key = (letter) => evaluate("field.tap('Key" + letter + "')");
  const setSize = ({ width, height, dpr }) =>
    send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: dpr, mobile: false });
  const expectedBackend = process.argv.includes('--webgl') ? 'WebGL 2' : 'WebGPU';
  const report = { expectedBackend, waitMs: settle, stages: [], walks: [] };
  const write = () => writeFileSync(join(root, 'quality.json'), JSON.stringify(report, null, 2));
  await evaluate('(' + trackFaults + ')()');
  const initial = await read();
  report.viewport = [initial.width, initial.height, initial.dpr];
  let viewport = initial;
  async function resize(width, height) {
    viewport = { width, height, dpr: initial.dpr };
    await setSize(viewport);
  }
  function validate(state, level, mirror, paused, tag) {
    assert(state.ready, tag + ' scene not ready');
    assert.equal(state.backend, expectedBackend);
    assert.equal(state.zone, 'Campus');
    assert.equal(state.quality, modes[level], tag + ' quality');
    assert.equal(state.mirror, reflections[Number(mirror)], tag + ' reflections');
    assert.equal(state.paused, paused, tag + ' pause');
    assert.deepEqual(state.faults, [], tag + ' runtime error');
    assert(state.pose.length === 5 && state.pose.every(Number.isFinite), tag + ' bad pose');
    assert.deepEqual([state.width, state.height, state.dpr], [viewport.width, viewport.height, viewport.dpr]);
    const scale = Math.min(state.dpr, Math.sqrt(budgets[level] / (state.width * state.height)));
    assert.deepEqual(
      state.buffer,
      [Math.round(state.width * scale), Math.round(state.height * scale)],
      tag + ' stale canvas dimensions',
    );
  }
  async function shot(name, level, mirror = true, paused = true, delay = settle) {
    await wait(delay);
    const info = await read();
    validate(info, level, mirror, paused, name);
    if (paused) {
      assert.equal(info.stop, 80);
      assert.deepEqual(info.pose.slice(3), [102, 15], name + ' camera orientation');
      assert(displacement(info.pose, report.start.pose) < 0.01, name + ' drift');
    }
    const data = Buffer.from((await send('Page.captureScreenshot', { format: 'png' })).data, 'base64');
    writeFileSync(join(root, name + '.png'), data);
    const image = sample(data);
    assert.equal(image.width, Math.round(info.width * info.dpr));
    assert.equal(image.height, Math.round(info.height * info.dpr));
    const row = { name, ...info, mean: image.mean, sigma: image.sigma };
    report.stages.push(row);
    console.log(JSON.stringify(row));
    write();
    return image;
  }
  try {
    report.start = await evaluate('field.goto("Campus",80)');
    assert.equal(report.start.stop, 80);
    await evaluate("field.tap('Slash'); document.querySelector('dialog[open]').close()");
    await key('P');
    const p = report.start.pose;
    await evaluate('field.turn(' + (102 - p[3]) + ',' + (15 - p[4]) + ',0,24)');
    const plain = await shot('00-paused', 1, true, true, 550);
    await key('Z');
    const zoom = await shot('01-zoom', 1, true, true, 550);
    report.zoomDelta = difference(plain, zoom);
    assert(report.zoomDelta > 2, 'zoom failed to change the image');
    // The default viewport fits both upper tiers. At 1080p the three
    // budgets must all allocate distinct canvas sizes.
    await resize(1920, 1080);
    const balanced = await shot('02-balanced', 1);
    let fine;
    for (const [name, level] of [
      ['03-fine', 2],
      ['04-low', 0],
      ['05-balanced', 1],
    ]) {
      await key('Q');
      const image = await shot(name, level);
      if (level === 2) fine = image;
      if (level === 0) report.tierDelta = difference(fine, image);
      if (level === 1) report.cycleDelta = difference(balanced, image);
    }
    assert.equal(new Set(report.stages.slice(-3).map((x) => x.buffer.join('x'))).size, 3);
    assert(report.tierDelta > 0.5, 'quality changed the menu only');
    report.burst = await evaluate('(' + burst + ')()');
    assert.equal(report.burst.length, 15);
    for (const [i, event] of report.burst.entries()) assert.equal(event.label, modes[(2 + i) % 3]);
    report.burstMs = +(report.burst.at(-1).t - report.burst[0].t).toFixed(2);
    assert(report.burstMs < 1500, 'burst too slow to exercise queued resize');
    const after = await shot('06-burst', 1);
    report.burstDelta = difference(balanced, after);
    await key('H');
    await shot('07-mirror-off', 1, false);
    await resize(740, 1184);
    await shot('08-compact', 1, false);
    await resize(1610, 900);
    await shot('09-wide', 1, false);
    // Repeat an uneven portrait/landscape burst while the wall and
    // water samplers are inactive, then restore the starting viewport.
    report.windowBurst = [
      [1280, 950],
      [721, 984],
      [900, 1440],
      [1600, 780],
      [1173, 777],
    ];
    for (const [w, h] of report.windowBurst) {
      await resize(w, h);
      await wait(35);
    }
    await shot('09b-resized', 1, false);
    await resize(initial.width, initial.height);
    await shot('10-original', 1, false);
    await key('H');
    const recovered = await shot('11-mirror-on', 1);
    report.restoredDelta = difference(zoom, recovered);
    assert(Math.max(report.cycleDelta, report.burstDelta, report.restoredDelta) < 3, 'paused image did not recover');
    await key('Z');
    const normal = await shot('12-normal', 1, true, true, 550);
    assert(difference(recovered, normal) > 2, 'zoom failed to reset');
    await key('P');
    await evaluate('field.turn(-7,-2,0,24)');
    const start = await read();
    validate(start, 1, true, false, 'resume');
    assert.deepEqual(start.pose.slice(3), [95, 13], 'turn failed after resizing');
    for (const [code, seconds, turn] of [
      ['KeyW', 1.4, -35],
      ['KeyD', 1.2, 35],
    ]) {
      report.walks.push(await evaluate("field.walk('" + code + "'," + seconds + ',true)'));
      await evaluate('field.turn(' + turn + ',0,0,20)');
    }
    const end = await read();
    assert(Math.abs(report.walks[1].pose[3] - start.pose[3]) > 30, 'camera remained frozen during walk');
    assert(Math.abs(end.pose[3] - start.pose[3]) < 0.1, 'camera failed to turn back');
    report.displacement = +displacement(start.pose, end.pose).toFixed(3);
    assert(report.displacement > 0.7, 'no displacement after restoration');
    await shot('13-walk', 1, true, false, 400);
  } finally {
    await setSize(initial);
    await wait(420);
    report.final = await read();
    write();
  }
  validate(report.final, 1, true, false, 'final');
  assert.deepEqual([report.final.width, report.final.height, report.final.dpr], report.viewport);
  console.log(
    JSON.stringify({
      backend: expectedBackend,
      stages: report.stages.length,
      burstMs: report.burstMs,
      zoomDelta: report.zoomDelta,
      restoredDelta: report.restoredDelta,
      displacement: report.displacement,
    }),
  );
}
