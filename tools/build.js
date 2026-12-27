import { index, zones } from './index.js';
import { notices, release } from './release.js';
import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import { web } from './web.js';
import { campusStreets } from './streets.js';
const args = process.argv.slice(2);
const target = args.includes('--zone') ? args[args.indexOf('--zone') + 1] : null;
if (target !== null && !zones.includes(target)) throw Error('Use --zone Campus or --zone Chinatown');
fs.mkdirSync('data', { recursive: true });
fs.mkdirSync('.cache', { recursive: true });
function fingerprint(zone) {
  const hash = createHash('sha256');
  for (const dir of ['assets', 'src', 'tools']) {
    for (const f of fs.readdirSync(dir, { recursive: true }).sort()) {
      const path = dir + '/' + f;
      if (
        (dir === 'assets' &&
          f
            .toLowerCase()
            .split('/')
            .includes(zone === 'Campus' ? 'chinatown' : 'campus')) ||
        f.startsWith('ui/') ||
        f.startsWith('engine/renderer/') ||
        f.startsWith('engine/streaming/') ||
        !fs.statSync(path).isFile()
      )
        continue;
      hash.update(path);
      hash.update(fs.readFileSync(path));
    }
  }
  return hash.digest('hex');
}
async function build(zone) {
  const cache = '.cache/' + zone;
  const exists = fs.existsSync(cache + '.json') && fs.existsSync('data/' + zone + '/sites.js');
  const signature = fingerprint(zone);
  const cached = exists && fs.existsSync(cache + '.stamp') && fs.readFileSync(cache + '.stamp', 'utf8') === signature;
  const reuse = exists && ((target && zone !== target) || args.includes('--web')) && !args.includes('--release');
  if (reuse || (cached && args.includes('--incremental'))) {
    const m = JSON.parse(fs.readFileSync(cache + '.json'));
    if (
      [
        ...m.packs,
        ...m.cells.map((a) => a.join('_')),
        ...(zone === 'Campus' ? ['guide', 'paths', 'lawn'] : []),
        'lighting',
        'outline',
      ].every((k) => fs.existsSync('data/' + zone + '/' + k + '.js'))
    ) {
      console.log(zone, 'unchanged');
      return;
    }
  }
  await new Promise((resolve, reject) => {
    const child = spawn(process.execPath, ['tools/district.js', zone], { stdio: 'inherit' });
    child.once('error', reject);
    child.once('exit', (code) => (code === 0 ? resolve() : reject(Error(zone + ' build exited ' + code))));
  });
  fs.writeFileSync(cache + '.stamp', signature);
}
await Promise.all(zones.map(build));
await web();
const catalogue = Object.fromEntries(zones.map((z) => [z, JSON.parse(fs.readFileSync('.cache/' + z + '.json'))]));
catalogue.Campus.streets = campusStreets();
fs.writeFileSync('data/catalogue.js', 'window.Toronto = ' + JSON.stringify(catalogue) + ';\n');
await index();
notices();
if (args.includes('--release')) await release(catalogue);
