import { trace } from './threads.mjs';
// TORONTO_CHROME=/path/to/chrome node tests/realtime/run.mjs
import fs from 'node:fs';
import { spawn, execFileSync } from 'node:child_process';
import { once } from 'node:events';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { tmpdir } from 'node:os';
import { setTimeout as delay } from 'node:timers/promises';
import { bundle } from '../../tools/web.js';
import { routes, frames } from './routes.mjs';
import { stats } from './stats.mjs';
import { exercise, measurePacing } from './exercise.mjs';
const env = process.env;
const source = resolve(env.SOURCE || '.'),
  data = resolve(env.PACKETS || 'data');
const out = resolve(env.OUT || 'qa/realtime/check');
const tmp = fs.mkdtempSync(join(tmpdir(), 'walk-meter-'));
const film = !!env.FILM,
  q = +(env.Q ?? (film ? 2 : 1)),
  seconds = +(env.SECONDS_RT || 60);
const exe = env.TORONTO_CHROME;
if (!exe) throw Error('Set TORONTO_CHROME');
fs.mkdirSync(out, { recursive: true });
function write(name, value) {
  fs.writeFileSync(join(out, name + '.json'), JSON.stringify(value));
}
async function page() {
  fs.cpSync(join(source, 'src'), join(tmp, 'src'), { recursive: true });
  fs.cpSync('tests/realtime', join(tmp, 'tests/realtime'), { recursive: true });
  for (const dir of ['assets', 'tools']) fs.symlinkSync(resolve(dir), join(tmp, dir));
  fs.symlinkSync(data, join(tmp, 'data'));
  const html = fs.readFileSync(join(source, 'UofT Campus 3D.html'), 'utf8').replace('data/walk.js', 'bench.js');
  if (!html.includes('bench.js')) throw Error('Missing bundle tag');
  let setup = '';
  if (env.NO_WORKERS) setup = 'window.Worker = undefined;';
  if (env.THREADS) setup = `
      const jobs=window.workerJobs=[];
      window.Worker=class extends Worker {
        constructor(...args){
          super(...args);
          const lane=[];
          jobs.push(lane);
          this.addEventListener('message',e=>{
            if(e.data.id===-1){lane.push(e.data.task);e.stopImmediatePropagation();}
          });
        }
      };`;
  const injected = setup ? html.replace('</head>', '<script>' + setup + '</script></head>') : html;
  fs.writeFileSync(join(tmp, 'index.html'), injected);
  let js = fs.readFileSync(join(tmp, 'src/ui/main.js'), 'utf8');
  const patch = (a, b) => {
    if (!js.includes(a)) throw Error(a);
    js = js.replace(a, b);
  };
  // Optional throughput experiment. Never mix it with the default frame pacing results.
  if (env.UNPACED) patch('const pacing = new Pacing();', 'const pacing = new Pacing(); pacing.set(0);');
  patch(
    'async function start()',
    `import {meter} from '../../tests/realtime/meter.mjs';
let rt;
async function start()`,
  );
  patch(
    'await view.init();',
    `view.quality=${q};await view.init();rt=meter(view,()=>district,travel,${env.BARE ? 0 : +(env.STRIDE ?? 7)});`,
  );
  patch('const period = params.get', `rt.ready=performance.now();const period = params.get`);
  patch('&& !panel.open && !document.hidden) {', '&& !panel.open && !document.hidden && !rt.hold) {');
  patch('const dt = Math.max', 'rt.begin(time); const dt = Math.max');
  patch(
    'const pose = drone ? drone.frame(view, district, state, dt, mask, paused) : state;',
    'rt.step("sim");const pose = rt.pose(time,drone ? drone.frame(view, district, state, dt, mask, paused) : state);',
  );
  patch(
    'view.draw(pose, district, drone);',
    'rt.step("pre"); view.draw(pose,district,pose.length===6?{zoom:pose[5]}:drone); rt.end();',
  );
  fs.writeFileSync(join(tmp, 'src/ui/main.js'), js);
  let worker = await bundle(join(tmp, 'src/engine/streaming/worker.js'));
  if(env.THREADS){
    // Independent of production code. Report asynchronous job spans only
    // during the separate diagnostic run. CPU times come from tracing.
    worker += `
      ;const original=self.onmessage;
      self.onmessage=async event=>{
        const start=performance.timeOrigin+performance.now();
        await original(event);
        self.postMessage({id:-1,task:{id:event.data.id,start,end:performance.timeOrigin+performance.now()}});
      };`;
  }
  fs.writeFileSync(join(tmp, 'bench.js'), await bundle(join(tmp, 'src/ui/main.js'), { PACKET_WORKER: worker }));
}
function rss(pid) {
  const rows = execFileSync('ps', ['-A', '-o', 'pid=,ppid=,rss='], { encoding: 'utf8' })
    .trim()
    .split('\n')
    .map((s) => s.trim().split(/\s+/).map(Number));
  const mem = (p) => rows.filter((r) => r[1] === p).reduce((a, r) => a + r[2] + mem(r[0]), 0);
  return Math.round((mem(pid) + (rows.find((r) => r[0] === pid)?.[2] || 0)) / 1024);
}
let browser, ws;
try {
  await page();
  browser = spawn(
    exe,
    [
      '--headless=new',
      ...(env.UNPACED ? ['--disable-frame-rate-limit', '--disable-gpu-vsync'] : []),
      '--no-first-run',
      '--no-default-browser-check',
      '--disable-backgrounding-occluded-windows',
      '--disable-background-timer-throttling',
      '--disable-renderer-backgrounding',
      '--enable-precise-memory-info',
      '--remote-debugging-port=0',
      '--user-data-dir=' + join(tmp, 'profile'),
      'about:blank',
    ],
    { stdio: 'ignore' },
  );
  const portFile = join(tmp, 'profile/DevToolsActivePort');
  for (let i = 0; !fs.existsSync(portFile) && i < 120; i++) await delay(100);
  const port = parseInt(fs.readFileSync(portFile, 'utf8'));
  const tabs = await (await fetch('http://127.0.0.1:' + port + '/json/list')).json();
  ws = new WebSocket(tabs.find((x) => x.type === 'page').webSocketDebuggerUrl);
  await once(ws, 'open');
  const wait = new Map(),
    errors = [];
  let seq = 0,
    capture;
  ws.onmessage = (e) => {
    const m = JSON.parse(e.data);
    capture?.feed(m);
    if (m.id) return wait.get(m.id)?.(m);
    if (env.DEBUG && (m.method === 'Runtime.consoleAPICalled' || m.method === 'Log.entryAdded'))
      console.log(
        (m.params.entry?.text || m.params.args.map((a) => a.value ?? a.description).join(' ')).slice(0, 1100),
      );
    if (
      m.method === 'Runtime.exceptionThrown' ||
      m.method === 'Inspector.targetCrashed' ||
      m.params?.entry?.level === 'error' ||
      (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') ||
      /^https?:/.test(m.params?.request?.url)
    ) {
      const msg = JSON.stringify(m).slice(0, 1600);
      if (errors.length < 3) console.error(msg);
      errors.push(msg);
    }
  };
  function send(method, params = {}) {
    return new Promise((ok, no) => {
      const id = ++seq;
      const timer = setTimeout(
        () => no(Error('Timeout ' + method)),
        Math.max(seconds + 40, +(env.ROAM || 300) + 50, 90) * 1000,
      );
      wait.set(id, ({ error, result }) => {
        clearTimeout(timer);
        wait.delete(id);
        if (error || result.exceptionDetails)
          no(Error(JSON.stringify(error || result.exceptionDetails).slice(0, 1600)));
        else ok(result);
      });
      ws.send(JSON.stringify({ id, method, params }));
    });
  }
  const run = async (expression) =>
    (await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })).result.value;
  for (const k of ['Runtime', 'Log', 'Network', 'Inspector', 'Performance']) await send(k + '.enable');
  const dims = {
    width: +(env.W || 1600),
    height: +(env.H || 900),
    deviceScaleFactor: +(env.DPR || (film ? 2 : 1)),
    mobile: false,
  };
  await send('Emulation.setDeviceMetricsOverride', dims);
  const url = pathToFileURL(join(tmp, 'index.html')).href + (env.GL ? '?webgl' : '');
  const metrics = async () =>
    Object.fromEntries((await send('Performance.getMetrics')).metrics.map((m) => [m.name, m.value]));
  const boot = async (reload = false) => {
    if (reload) {
      await run('window.rt.ready=0');
      await send('Page.reload', { ignoreCache: false });
    } else await send('Page.navigate', { url });
    await delay(200);
    for (let i = 0; !(await run('window.rt?.ready')); i++) {
      if (i > 200 || errors.length || (await run('document.getElementById("retry")?.hidden===false')))
        throw Error('startup ' + (await run('document.body.innerText.slice(-300)')));
      await delay(150);
    }
    const info =
      await run(`({ms:rt.ready,renderer:rt.view.canvas.dataset.backend,features:[...(rt.view.renderer.backend.device?.features||[])],
      pixels:[rt.view.canvas.width,rt.view.canvas.height],cells:rt.district.cells.size,
      phases:rt.phases,nav:performance.getEntriesByType("navigation")[0].type,version:navigator.userAgent,zone:rt.district.zone,npcs:rt.district.meta.npcEnabled})`);
    if (info.npcs || (!env.GL && info.renderer !== 'WebGPU')) throw Error(JSON.stringify(info));
    return { ...info, rss: rss(browser.pid), dims };
  };
  if (env.THREADS) {
    capture=trace();
    await send('Tracing.start',{categories:'toplevel,devtools.timeline,v8',transferMode:'ReportEvents',options:'record-as-much-as-possible'});
  }
  const cold = await boot();
  if (env.NO_WORKERS && !(await run('window.Worker === undefined'))) throw Error('Worker override failed');
  if(capture){
    await send('Tracing.end');
    write('startup-threads',await capture.finish(1));
    capture=null;
    write('startup-jobs',await run('({lanes:workerJobs,cores:navigator.hardwareConcurrency,memory:navigator.deviceMemory})'));
  }
  console.log('first', cold.ms, cold.renderer, cold.pixels, cold.features.includes('timestamp-query'));
  write('boot', { cold, warm: env.RELOAD ? await boot(true) : null });
  await run("document.getElementById('hud').hidden=true");
  if (env.SWITCH) write('quality', await run('(' + exercise.toString() + ')()'));
  if (env.SWITCH && !env.GL) write('pacing', await run('(' + measurePacing.toString() + ')()'));
  const all = {};
  for (const name of env.ONLY?.split(',') || (film ? Object.keys(frames) : [...routes, 'roam'])) {
    if (!(film ? Object.keys(frames) : [...routes, 'roam', 'annex', 'bloor_spadina', 'dundas', 'dupont', 'sullivan', 'queen']).includes(name)) throw Error('Unknown route');
    const start = Date.now(),
      config = await run(`rt.place("${name}",${film},${!!env.SOLAR})`);
    config.loadMs = Date.now() - start;
    if (!film && q === 1 && !config.size.every((x, i) => x === cold.pixels[i])) throw Error('Resolution changed');
    if (env.PROBE) console.log(await run(env.PROBE));
    const duration = name === 'roam' ? +(env.ROAM || 300) : seconds;
    if (env.BARE) {
      // Capture the callback clock once with drawing suspended. Never
      // include this control in the game performance tables.
      if (name === 'roam' || name === 'cross' || film) throw Error('Select a single-zone timed route');
      const tests = !Object.keys(all).length && env.IDLE ? ['idle', name] : [name];
      for (const test of tests) {
        const times = await run(`rt.observe(${duration * 1000}, ${test === 'idle'})`);
        const rows = times.map((t,i) => ({ t:t - times[0], dt:i ? t - times[i-1] : 0 }));
        const {n,seconds,fps,low1,low01,p95,p99,p999,max} = stats({ rows, config, before:{}, after:{} });
        all[test] = {n,seconds,fps,low1,low01,p95,p99,p999,max};
        write(test,{config, times});
        write('stats', all);
        console.log(test, all[test]);
      }
      if (errors.length) throw Error('Browser reported '+errors.length+' errors');
      continue;
    }
    if (!film) {
      if (env.THREADS) {
        capture = trace();
        await send('Tracing.start', {
          categories: 'toplevel,devtools.timeline,v8',
          transferMode: 'ReportEvents',
          options: 'record-as-much-as-possible',
        });
      }
      const before = await metrics(),
        startRSS = rss(browser.pid);
      const load = [];
      const stamp = Date.now();
      // Inspect only the number of other Chrome for Testing browsers.
      // Never store process names, arguments, identifiers or paths.
      function sample() {
        const rows = execFileSync('ps', ['-A', '-o', 'pid=,%cpu=,comm='], { encoding: 'utf8' }).trim().split('\n');
        const contenders = rows.filter(
          (x) => x.endsWith('/Google Chrome for Testing') && parseInt(x) !== browser.pid,
        ).length;
        load.push({ ms: Date.now() - stamp, contenders });
      }
      const timer = setInterval(sample, 10000);
      let data;
      try {
        sample();
        data = await run('rt.run(' + duration * 1000 + ')');
      } finally {
        clearInterval(timer);
      }
      data.loadSamples = load;
      const after = await metrics();
      const result = { config, ...data, startRSS, endRSS: rss(browser.pid), before, after };
      if (capture) {
        await send('Tracing.end');
        write(name + '-threads', await capture.finish(data.rows.length - 1));
        capture = null;
      }
      write(name, result);
      const st = stats(result);
      console.log(name, JSON.stringify(st));
      all[name] = st;
      write('stats', all);
    }
    if (film || env.SNAP) {
      if (!film) await run(`rt.place("${name}",false)`);
      const shot = { data: await run('rt.capture()') };
      fs.writeFileSync(join(out, name + '.png'), Buffer.from(shot.data, 'base64'));
      if (film) {
        all[name] = config;
        write('cameras', all);
        console.log(name, config.camera, config.size);
      }
    }
    if (errors.length) throw Error('Browser reported ' + errors.length + ' errors');
  }
} finally {
  ws?.close();
  if (browser && browser.exitCode === null) {
    const stop = once(browser, 'exit');
    browser.kill();
    await stop;
  }
  fs.rmSync(tmp, { recursive: true, force: true, maxRetries: 3 });
}
