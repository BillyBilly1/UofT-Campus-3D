// Serial, identical runs, one GPU user at a time. SOURCE in the child
// selects the renderer, PACKETS always names the same world on disk.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';

const root = resolve(process.env.RESULTS || 'qa/realtime');
const packets = resolve(process.env.PACKETS || 'data');
if (!process.env.BASELINE || !process.env.TORONTO_CHROME) throw Error('Set BASELINE and TORONTO_CHROME');
const source = { before: resolve(process.env.BASELINE), after: resolve(process.env.CANDIDATE || '.') };
const modes = process.argv.slice(2);
const selected = (task) => !modes.length || modes.includes(task);
mkdirSync(root, { recursive: true });

function digest() {
  const h = createHash('sha256');
  for (const f of [
    'catalogue.js',
    ...['Campus', 'Chinatown'].flatMap((zone) =>
      readdirSync(join(packets, zone))
        .filter((x) => x.endsWith('.js'))
        .sort()
        .map((x) => zone + '/' + x),
    ),
  ]) {
    h.update(f);
    h.update(readFileSync(join(packets, f)));
  }
  return h.digest('hex');
}
const signature = join(root, 'world.sha256');
const expected = existsSync(signature) ? readFileSync(signature, 'utf8').trim() : digest();
const verify = () => {
  if (digest() !== expected)
    throw Error('Street packets changed. Keep runs with different geometry in separate directories.');
};
verify();
writeFileSync(signature, expected + '\n');
function call(script, params, env) {
  const r = spawnSync(process.execPath, ['tests/realtime/' + script + '.mjs', ...params], { stdio: 'inherit', env });
  if (r.status !== 0) throw r.error ?? Error(script + ' ' + r.status);
}
function test(label, version, settings) {
  const out = join(root, label);
  const env = { ...process.env };
  for (const key of ['ONLY', 'SNAP', 'GL', 'SWITCH', 'FILM', 'SOLAR', 'THREADS', 'RELOAD', 'PROBE', 'DEBUG','BARE','IDLE','NO_WORKERS'])
    delete env[key];
  Object.assign(env, {
    DPR: '2',
    Q: '1',
    W: '1600',
    H: '900',
    SECONDS_RT: '60',
    ROAM: '300',
    STRIDE: '7',
    SOURCE: source[version],
    PACKETS: packets,
    OUT: out,
    ...settings,
  });
  console.log(new Date().toISOString(), label);
  call('run', [], env);
  if (env.FILM) call('images', [out], env);
  verify();
}
for (const v of Object.keys(source)) if (selected(v)) test(v, v, { RELOAD: '1' });
if (selected('high')) for (const v of Object.keys(source)) test(v + '-high', v, { Q: '2', ONLY: 'dense,air,rain' });
if (selected('frames')) {
  for (const v of Object.keys(source)) {
    test('frames-' + v, v, { Q: '2', FILM: '1' });
    test('street-' + v, v, { ONLY: 'dense,bloor,air,rain,pond', SNAP: '1', SECONDS_RT: '1' });
  }
  test('frames-sun', 'before', { Q: '2', FILM: '1', SOLAR: '1' });
}
if (selected('threads'))
  for (const v of Object.keys(source))
    test('threads-' + v, v, { THREADS: '1', SECONDS_RT: '6', ONLY: 'dense,air,speed,rain' });
if (selected('smoke')) {
  test('controls', 'after', { SWITCH: '1', SECONDS_RT: '2', ONLY: 'college,turn,dense' });
  test('compatibility', 'after', {
    GL: '1',
    DPR: '1',
    W: '1280',
    H: '720',
    SWITCH: '1',
    SECONDS_RT: '20',
    ONLY: 'cross',
  });
}
if (selected('diagnostics')) {
  test('clock', 'after', { ONLY: 'rotunda', BARE: '1', IDLE: '1' });
  test('no-worker', 'after', { ONLY: 'college,air', NO_WORKERS: '1', SECONDS_RT: '2' });
}
// Explicit repeats keep the original full run intact. Do not automatically
// substitute an isolated route in a normal consecutive suite.
if (modes.includes('repeat-transfer')) test('after-transfer', 'after', { ONLY: 'cross', RELOAD: '1' });
if (modes.includes('repeat-dense')) test('before-high-repeat', 'before', { ONLY: 'dense', Q: '2' });
if (modes.includes('annex')) {
  for (const version of Object.keys(source)) test(version + '-annex', version, { ONLY: 'annex', SNAP: '1' });
}
if (selected('report')) call('report', [root], process.env);
