import {marketBase} from '../src/simulation/spadina-origin.js';
// Node 22+ and a Chromium executable. Run from the project root with
// TORONTO_CHROME=/path/to/chrome node tests/performance.mjs [--webgl] [--long] [--realism]
import { exercise } from './interface.mjs';
import { spawn, execFileSync } from 'node:child_process';
import { once } from 'node:events';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { pathToFileURL } from 'node:url';

async function measure(walkTime) {
  const canvas = document.getElementById('street');
  const key = (code, down) => window.dispatchEvent(new KeyboardEvent(down ? 'keydown' : 'keyup', { code }));
  const frame = () => new Promise(requestAnimationFrame);
  async function sample(keys, duration) {
    const times = [];
    let prev = await frame();
    const start = prev;
    for (const code of keys) key(code, true);
    while (prev - start < duration) {
      const t = await frame();
      times.push(t - prev);
      prev = t;
    }
    for (const code of keys) key(code, false);
    times.sort((a, b) => a - b);
    const round = (n) => Math.round(n * 10) / 10;
    const percentile = (p) => round(times[Math.floor(p * times.length)]);
    return {
      low1: round(
        1000 / (times.slice(-Math.ceil(times.length / 100)).reduce((a, b) => a + b, 0) / Math.ceil(times.length / 100)),
      ),
      meanMs: round((prev - start) / times.length),
      fps: round((times.length * 1000) / (prev - start)),
      p95: percentile(0.95),
      p99: percentile(0.99),
      max: round(times.at(-1)),
      over40: times.filter((t) => t > 40).length,
      location: canvas.dataset.location,
    };
  }
  const initial = canvas.dataset.location;
  const result = {
    initial,
    cache: canvas.dataset.cache,
    zone: canvas.dataset.zone,
    stop: canvas.dataset.stop,
    backend: canvas.dataset.backend,
    width: canvas.width,
    height: canvas.height,
    readyMs: Math.round(window.readyMs),
    walk: await sample(['ShiftLeft', 'KeyW'], walkTime),
    turn: await sample(['ArrowRight'], 3900),
  };
  if (!document.getElementById('retry').hidden) throw Error(document.getElementById('status').textContent);
  const [x, y] = initial.split(',').map(Number);
  const [endX, endY] = result.walk.location.split(',').map(Number);
  result.distance = +Math.hypot(x - endX, y - endY).toFixed(2);
  if (!(result.distance >= 0.25)) throw Error('No displacement at ' + result.zone + '/M' + result.stop);
  return result;
}

const exe = process.env.TORONTO_CHROME;
if (!exe) throw Error('Set TORONTO_CHROME to a Chromium executable.');
const profile = await mkdtemp(join(tmpdir(), 'uoft-campus-3d-'));
const chrome = spawn(
  exe,
  [
    '--headless=new',
    '--no-first-run',
    '--no-default-browser-check',
    '--disable-backgrounding-occluded-windows',
    '--disable-renderer-backgrounding',
    '--disable-background-timer-throttling',
    '--remote-debugging-port=0',
    '--user-data-dir=' + profile,
    'about:blank',
  ],
  { stdio: process.env.CHROME_LOG ? ['ignore', 'ignore', 'inherit'] : 'ignore' },
);
const finished = once(chrome, 'exit').catch(() => {});
let ws;
try {
  let port;
  for (let i = 0; i < 100 && !port; i++) {
    await delay(100);
    const info = await readFile(join(profile, 'DevToolsActivePort'), 'utf8').catch(() => '');
    port = parseInt(info, 10);
  }
  if (!port) throw Error('Chromium did not start');
  let page;
  for (let i = 0; i < 80 && !page; i++) {
    const tabs = await (await fetch('http://127.0.0.1:' + port + '/json/list')).json();
    page = tabs.find((tab) => tab.type === 'page');
    if (!page) await delay(100);
  }
  if (!page) throw Error('No inspectable Chromium tab');
  ws = new WebSocket(page.webSocketDebuggerUrl);
  await once(ws, 'open');
  const pending = new Map(),
    network = [],
    problems = [];
  const gpuError = /INVALID_(ENUM|OPERATION|VALUE|FRAMEBUFFER_OPERATION)|mipLevelCount|GPUValidationError|Destroyed texture/;
  let id = 0, browserFailure;
  function failBrowser(message) {
    browserFailure ??= Error(message);
    console.error(message);
    problems.push(message);
    for (const notify of pending.values()) notify({ error: { message } });
  }
  ws.onclose = () => {
    if (pending.size) failBrowser('Browser closed while a command was pending.');
  };
  ws.onmessage = (e) => {
    const reply = JSON.parse(e.data);
    if (reply.method === 'Inspector.targetCrashed') failBrowser('The browser renderer crashed.');
    if (reply.method === 'Log.entryAdded') {
      const { level, text } = reply.params.entry;
      if (level === 'error' || /shader|WebGPU|WebGL/i.test(text)) console.error(level, text.slice(0, 2000));
      if (level === 'error' || gpuError.test(text)) problems.push(text.slice(0, 600));
    }
    if (reply.method === 'Runtime.consoleAPICalled' && ['error', 'warning'].includes(reply.params.type)) {
      const message = reply.params.args
        .map((a) => a.value ?? a.description)
        .join(' ')
        .slice(0, 2000);
      console.error(message);
      if (reply.params.type === 'error' || gpuError.test(message)) problems.push(message);
    }
    if (reply.method === 'Network.requestWillBeSent' && /^https?:/.test(reply.params.request.url))
      network.push(reply.params.request.url);
    if (reply.method === 'Runtime.exceptionThrown') {
      const detail = reply.params.exceptionDetails;
      console.error('Uncaught page exception', JSON.stringify(detail).slice(0, 4096));
      problems.push(detail.exception?.description || detail.text || 'Page exception');
    }
    pending.get(reply.id)?.(reply);
  };
  function send(method, params = {}) {
    // A detached renderer cannot honour the final Debugger.disable.
    // Preserve the first failure and close the browser immediately.
    if (browserFailure) return Promise.reject(browserFailure);
    return new Promise((resolve, reject) => {
      const seq = ++id;
      const timer = setTimeout(() => {
        pending.delete(seq);
        reject(Error('Timeout in ' + method));
      }, 120000);
      pending.set(seq, (reply) => {
        pending.delete(seq);
        clearTimeout(timer);
        const err = reply.error || reply.result?.exceptionDetails;
        if (err) reject(Error(JSON.stringify(err)));
        else resolve(reply.result);
      });
      ws.send(JSON.stringify({ id: seq, method, params }));
    });
  }
  const evaluate = async (expression) =>
    (await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })).result.value;
  await send('Page.enable');
  await send('Inspector.enable');
  await send('Log.enable');
  await send('Runtime.enable');
  await send('Network.enable');
  await send('Network.emulateNetworkConditions', {
    offline: true,
    latency: 0,
    downloadThroughput: 0,
    uploadThroughput: 0,
  });
  const circleReview = process.argv.includes('--circle-review');
  const gallery = process.argv.includes('--gallery');
  const survey = process.argv.includes('--survey');
  const atlas = process.argv.includes('--atlas');
  const studio = process.argv.includes('--studio');
  const hoskinPortrait = process.argv.includes('--architecture-photos') && process.env.BUILDINGS === 'hoskinPortrait';
  const patrolSweep = process.argv.includes('--quad') && process.env.ROAD_PATROL==='1' && process.env.ROAD_SWEEP==='1';
  const viewport = patrolSweep ? { width: 752, height: 424 } : hoskinPortrait ? { width: 1350, height: 1800 } : { width: 1694, height: 935 };
  await send('Emulation.setDeviceMetricsOverride', { ...viewport, deviceScaleFactor: 1, mobile: false });
  await send('Page.addScriptToEvaluateOnNewDocument', {
    source: `
        new MutationObserver((_, observer) => {
            if (document.querySelector('canvas')?.dataset.ready === 'true') {
                window.readyMs = performance.now();
                observer.disconnect();
            }
        }).observe(document, {attributeFilter:['data-ready'], subtree:true});
    `,
  });
  const long = process.argv.includes('--long');
  const photos = process.argv.includes('--photos');
  const ui = process.argv.includes('--ui');
  const flight = process.argv.includes('--flight');
  const stability = process.argv.includes('--stability');
  const maps = process.argv.includes('--maps');
  const sweep = process.argv.includes('--tour') || process.argv.includes('--roam');
  const architecture = process.argv.includes('--architecture-photos');
  const quad = process.argv.includes('--quad');
  const benchmark = process.argv.includes('--benchmark-stops');
  const views = process.argv.includes('--city') ? ['zone=Chinatown&stop=21','stop=108'] : stability ? ['stop=107&tilt=-9'] : hoskinPortrait ? ['stop=123'] : architecture || quad || benchmark ? ['stop=108'] : maps
    ? ['stop=108', 'zone=Chinatown&stop=32']
    : sweep
      ? ['stop=45']
      : process.env.VIEWS
        ? process.env.VIEWS.split('|')
        : ui || flight
          ? [flight ? 'stop=107' : 'stop=45']
          : studio
            ? ['A236', 'A237', 'A051', 'H010', 'chapel', 'market', 'canopy']
            : photos
              ? [
                  1, 6, 9, 13, 14, 17, 18, 22, 26, 32, 36, 41, 43, 45, 46, 55, 61, 79, 89, 91, 92, 94, 102, 103, 105,
                  108, 112, 118, 119, 124, 126, 129, 130, 134, 140, 148, 151, -1, -2, -5, -9, -10, -13, -17, -21, -25,
                  -28,
                ].map(
                  (n, i) =>
                    (n < 0 ? 'zone=Chinatown&' : '') +
                    'stop=' +
                    Math.abs(n) +
                    '&period=' +
                    ([9, 22, 46, 91, 103, 112, 124, 148, -5, -9, -25].includes(n) ? 2 : i % 8 === 1 ? 1 : 0) +
                    (n === 129 ? '&turn=180&tilt=-18' : ''),
                )
              : process.argv.includes('--realism')
                ? [
                    'stop=91&period=2',
                    'stop=103&period=2',
                    'stop=129&turn=180&tilt=-18',
                    'stop=46&period=2',
                    'zone=Chinatown&stop=9&period=2',
                  ]
                : long
                  ? ['stop=13']
                  : ['stop=45', 'stop=13', 'zone=Chinatown&stop=1'];
  if (process.argv.includes('--warm')) views.push(...views);
  function rss() {
    if (process.platform === 'win32') return;
    const rows = execFileSync('ps', ['-axo', 'pid=,ppid=,rss='], { encoding: 'utf8' })
      .trim()
      .split('\n')
      .map((s) => s.trim().split(/\s+/).map(Number));
    const ids = new Set([chrome.pid]);
    for (let n = 0; n < 5; n++) for (const [pid, parent] of rows) if (ids.has(parent)) ids.add(pid);
    return Math.round(rows.reduce((v, [pid, , kb]) => (ids.has(pid) ? v + kb : v), 0) / 1024);
  }
  if (atlas) {
    await send('Page.navigate', { url: pathToFileURL('docs/atlas.html').href });
    for (let i = 0; i < 60; i++) {
      if (await evaluate("document.querySelector('article h2')?.textContent")) break;
      await delay(100);
    }
    const atlasNames = await evaluate(`(() => {
      const title = () => document.querySelector('article h2').textContent;
      const toggle = () => document.querySelector('[data-language]').click();
      const first = title();
      toggle();
      const next = title();
      toggle();
      return [first, next, title()];
    })()`);
    if (atlasNames[0] !== atlasNames[2] || !atlasNames.some(s => s.startsWith('大礼堂')) ||
        !atlasNames.some(s => s.startsWith('Convocation Hall'))) throw Error('Atlas language switch failed');
    function lookup(value) {
      const input = document.querySelector('#search');
      input.value = value;
      input.dispatchEvent(new Event('input'));
      return [
        document.querySelector('nav button')?.dataset.id,
        document.querySelector('article h2')?.textContent,
        document.querySelectorAll('nav button').length,
      ];
    }
    const hall = JSON.parse(await readFile('docs/world.json', 'utf8')).find(g => g.name.startsWith('Convocation Hall /'));
    if (!hall) throw Error('Missing Convocation Hall in world index');
    for (const [value, target] of [
      ['A237', 'A237'],
      ['H010', 'H010'],
      ['福顺小馆', 'H010'],
      ['A236', 'A236'],
      ['大礼堂', hall.id],
      ['M106', null],
      ['590,-189', null],
    ]) {
      const result = await evaluate('(' + lookup + ')(' + JSON.stringify(value) + ')');
      console.log(value, result);
      if (!result?.[2] || (target && target !== result[0])) throw Error('Atlas search failed: ' + value);
    }
    await evaluate("document.querySelector('#clear').click()");
    if (process.env.EVIDENCE) {
      const shot = await send('Page.captureScreenshot', { format: 'png' });
      (await import('node:fs')).writeFileSync(process.env.EVIDENCE + '/atlas.png', Buffer.from(shot.data, 'base64'));
    }
  }
  if (survey) await (await import('./check-survey.mjs')).checkSurvey({ send, evaluate });
  if (gallery) await (await import('./gallery.mjs')).gallery({ send, evaluate });
  if (circleReview) await (await import('./circle-review.mjs')).review({send, evaluate});
  for (const query of atlas || gallery || survey || circleReview ? [] : views) {
    let peak = 0;
    const url = pathToFileURL(studio ? 'preview/' + query + '.html' : process.env.GAME || 'UofT Campus 3D.html');
    url.search = query + (process.argv.includes('--webgl') ? '&webgl' : '');
    await send('Page.navigate', { url: url.href });
    await delay(450);
    for (let i = 0; !(await evaluate('window.readyMs')); i++) {
      if (i > (studio ? 28 : 360) || (await evaluate('document.getElementById("retry")?.hidden === false'))) {
        throw Error(await evaluate('document.body.innerText.slice(-1300)'));
      }
      if (!photos && !studio) peak = Math.max(peak, rss() || 0);
      await delay(500);
    }
    await delay(800);
    const mem = await send('Runtime.getHeapUsage');
    if (process.argv.includes('--photo-mode')) {
      const { checkPhotoMode } = await import('./photo-mode.mjs');
      console.log(JSON.stringify(await evaluate('(' + checkPhotoMode + ')(' + process.argv.includes('--8k') + ')')));
      continue;
    }
    if (process.argv.includes('--city')) {
      const {verifyCity}=await import('./city-camera.mjs');
      await verifyCity({send,evaluate,query});
      continue;
    }
    if (process.argv.includes('--spadina')) {
      await (await import('./spadina-camera.mjs')).capture({send, evaluate});
      continue;
    }
    if (benchmark) {
      // Retain one live game between locations. Sample after landing and streaming settle.
      const { driver } = await import('./tour.mjs');
      await evaluate('(' + driver + ')()');
      const quality = await (await import('./heritage-camera.mjs')).setArchitectureQuality(evaluate);
      for (const stop of process.env.STOPS.split(',').map(Number)) {
        if (!Number.isInteger(stop) || stop === 0) throw Error('Invalid stop');
        const arrival = await evaluate('field.goto("' + (stop < 0 ? 'Chinatown' : 'Campus') + '",' + Math.abs(stop) + ')');
        await delay(1550);
        const stats = await evaluate('(' + measure + ')(5400)');
        const backend = process.argv.includes('--webgl') ? 'WebGL' : 'WebGPU';
        if (!stats.backend.startsWith(backend) || arrival.stop !== (stop<0?marketBase-stop:stop)) throw Error(JSON.stringify(arrival));
        console.log(JSON.stringify({ label: arrival.expected, quality, ...stats }));
      }
      continue;
    }
    if (quad) {
      if(process.env.ARCH_QUALITY==='high') console.log('Camera quality',await (await import('./heritage-camera.mjs')).setArchitectureQuality(evaluate));
      await (await import('./quad-camera.mjs')).capture({send, evaluate});
      continue;
    }
    if (architecture) {
      await (await import('./heritage-camera.mjs')).photograph({ send, evaluate });
      continue;
    }
    if (sweep) {
      const { tour } = await import('./tour.mjs');
      await tour({ evaluate, send, rss });
      continue;
    }
    if (maps) {
      const { mapCheck } = await import('./map.mjs');
      console.log(JSON.stringify(await mapCheck({ send, evaluate, query })));
      continue;
    }
    if (stability) {
      const { checkStability } = await import('./walk-camera.mjs');
      console.log(JSON.stringify(await evaluate('(' + checkStability + ')()')));
      continue;
    }
    if (flight) {
      const { fly } = await import('./flight-camera.mjs');
      console.log(JSON.stringify(await evaluate('(' + fly + ')()')));
      continue;
    }
    if (ui) {
      console.log(JSON.stringify(await evaluate('(' + exercise + ')()')));
      continue;
    }
    if (!photos && !studio) {
      mem.processRSSMiB = rss();
      mem.maxObservedLoadRSSMiB = Math.max(peak, mem.processRSSMiB || 0);
      mem.storageBytes = await evaluate('navigator.storage?.estimate().then(s=>s.usage).catch(()=>null)');
    }
    if (studio) {
      await evaluate('document.querySelector(\'[data-light="1"]\').click()');
      const versions = await evaluate(`(() => {
        const text = () => document.body.innerText;
        const first = text();
        document.querySelector('[data-language]').click();
        return document.documentElement.lang === 'en' ? [first, text()] : [text(), first];
      })()`);
      if (!versions[0].includes('线框') || /[a-z]/i.test(versions[0]) ||
          !versions[1].includes('Wireframe') || /\p{Script=Han}/u.test(versions[1])) throw Error('Preview languages ' + versions);
      await delay(180);
      const shot = await send('Page.captureScreenshot', { format: 'png' });
      const { writeFileSync } = await import('node:fs');
      writeFileSync(process.env.EVIDENCE + '/' + query + '.png', Buffer.from(shot.data, 'base64'));
      if (process.argv.includes('--orbit')) {
        await (await import('./circle-orbit.mjs')).orbit({ send, evaluate, query });
      }
      console.log(query, await evaluate('document.body.innerText.slice(0,150)'));
      continue;
    }
    if (photos) {
      if (process.argv.includes('--clean')) {
        await evaluate("window.dispatchEvent(new KeyboardEvent('keydown',{code:'KeyI'}))");
      }
      await evaluate("window.dispatchEvent(new KeyboardEvent('keydown',{code:'KeyP'}))");
      await delay(350);
      const shot = await send('Page.captureScreenshot', { format: 'png' });
      const { writeFileSync } = await import('node:fs');
      const id = String(views.indexOf(query) + 1).padStart(2, '0');
      writeFileSync(process.env.EVIDENCE + '/' + id + '.png', Buffer.from(shot.data, 'base64'));
      console.log(
        JSON.stringify({
          id,
          query,
          mem,
          ...(await evaluate("({readyMs:window.readyMs,...document.getElementById('street').dataset})")),
        }),
      );
      continue;
    }
    console.log(JSON.stringify({ mem }));
    console.log(JSON.stringify(await evaluate('(' + measure + ')(' + (long ? 18500 : 5400) + ')')));
  }
  if (network.length || problems.length) throw Error(JSON.stringify({ network, problems }));
  console.error('Offline checks passed. No remote requests or page exceptions.');
} finally {
  ws?.close();
  chrome.kill();
  await finished;
  await rm(profile, { recursive: true, force: true, maxRetries: 4 });
}
