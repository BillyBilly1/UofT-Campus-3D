// Temporary instrumented build for relative timings on identical exported
// packets. It never touches the game's data, profile or generated assets.
import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
import { join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';
const dir = fs.mkdtempSync(join(tmpdir(), 'walk-stream-'));
const evidence = resolve(process.env.EVIDENCE || 'qa/upgrade/stream/check');
fs.mkdirSync(evidence, { recursive: true });
const source = process.cwd();
function patch(file, needle, replacement) {
  const text = fs.readFileSync(file, 'utf8');
  if (!text.includes(needle)) throw Error('Missing instrumentation target ' + file);
  fs.writeFileSync(file, text.replace(needle, replacement));
}
try {
  for (const name of ['tests', 'tools', 'src', 'assets', 'data', 'package.json', 'UofT Campus 3D.html'])
    fs.cpSync(name, join(dir, name), { recursive: true });
  fs.symlinkSync(resolve('node_modules'), join(dir, 'node_modules'), 'dir');
  process.chdir(dir);
  patch(
    'tests/tour.mjs',
    "  const totals = await evaluate('(' + driver + ')()');",
    `  await evaluate('(' + driver + ')()'); return (await import('./stream-traverse.mjs')).traverse({evaluate,send,rss});`,
  );
  patch(
    'src/ui/main.js',
    'const view = new View(canvas);',
    `import { observe } from '../../tests/stream-meter.mjs';
const view = new View(canvas);
observe(District,view);`,
  );
  if (process.env.CHECK === 'cache') {
    patch(
      'src/ui/main.js',
      'await view.init();',
      `await view.init();
    let warnings=0;
    view.renderer.backend.device?.addEventListener('uncapturederror',event=>{if(++warnings<=3)console.error(event.error.message)});`,
    );
    patch('tests/tour.mjs', "import('./stream-traverse.mjs')).traverse", "import('./stream-cache.mjs')).record");
    patch(
      'src/ui/main.js',
      'observe(District,view);',
      `import {residency} from '../../tests/stream-residency.mjs';
window.cacheInfo=()=>residency(view,district,previousDistrict,${process.env.WATCH_CROWNS === '1'});`,
    );
  }
  if (process.env.CHECK === 'band') {
    // Isolate LOD selection from parallax. Move only the sampling origin
    // during this diagnostic, leaving the actual camera and scene paused.
    const picker = 'district.updateInstances(x, y, view.range, pose[2]);';
    patch(
      'src/ui/main.js',
      picker,
      `
    const theta=state[3]*Math.PI/180,d=window.probeDistance??0;
    const x0=x+d*Math.cos(theta),y0=y+d*Math.sin(theta);
    view.probeEye?.set(x0,y0,state[2]);
    district.updateInstances(x0,y0,view.range,pose[2]);`,
    );
    const shader = 'src/engine/materials/canopy.js';
    if (fs.readFileSync(shader, 'utf8').includes('uniform(view.cam.position)'))
      patch(shader, 'uniform(view.cam.position)', 'uniform(view.probeEye??=view.cam.position.clone())');
  }
  const { web } = await import(pathToFileURL(join(dir, 'tools/web.js')));
  await web();
  const result = spawnSync(process.execPath, ['tests/performance.mjs', '--tour', ...process.argv.slice(2)], {
    stdio: 'inherit',
    cwd: dir,
    env: { ...process.env, GAME: join(dir, 'UofT Campus 3D.html'), EVIDENCE: evidence },
  });
  if (result.error) throw result.error;
  process.exitCode = result.status ?? 1;
} finally {
  process.chdir(source);
  fs.rmSync(dir, { recursive: true, force: true });
}
