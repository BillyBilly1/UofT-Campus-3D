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
        (zone === 'Chinatown' && dir === 'assets' &&
          f
            .toLowerCase()
            .split('/')
            .includes('campus')) ||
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
  // A browser-only update may reuse the world only if its source
  // fingerprint still matches. Linked streets exist in both districts.
  const reuse = cached && ((target === 'Campus' && zone !== target) || args.includes('--web')) && !args.includes('--release');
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
// Validate both the generators and the emitted linked world on every
// delivery path. Keep their global modeling state isolated from the builder.
const roadChecks=[];
for(const file of ['tools/roads/audit.js','tests/road-audit.mjs',
    'tests/road-grosvenor.mjs','tests/road-north-lanes.mjs','tests/campus-road-joins.mjs','tests/spadina-road-ribbons.mjs','tests/spadina-approach-grades.mjs','tests/spadina-approach-ground.mjs',
    'tests/road-inlays.mjs','tests/road-inset-edges.mjs','tests/dundas-arcade.mjs','tests/axis-armoury.mjs','tests/spadina-baldwin-lane.mjs','tests/road-college-courts.mjs','tests/road-ownership.mjs','tests/road-footing.mjs','tests/road-ends.mjs','tests/road-contacts.mjs','tests/road-posts.mjs','tests/road-slices.mjs','tests/road-setbacks.mjs','tests/road-finishes.mjs','tests/road-clearance.mjs','tests/road-frontages.mjs','tests/road-depressions.mjs','tests/south-frontage-bases.mjs','tests/road-interfaces.mjs','tests/road-hydro.mjs','tests/road-bay.mjs','tests/road-eaton.mjs','tests/axis-context.mjs','tests/road-doorways.mjs','tests/spadina-court-joins.mjs','tests/road-trunks.mjs','tests/traffic-clearance.mjs','tests/traffic-landing.mjs','tests/road-pedestrians.mjs','tests/road-bridge.mjs','tests/spadina-surface-cuts.mjs','tests/spadina-track-markings.mjs','tests/spadina-crossing-decks.mjs','tests/spadina-dundas-wire.mjs','tests/yonge-victoria-bed.mjs','tests/yonge-gould.mjs','tests/yonge-sheard.mjs','tests/yonge-queen-level.mjs','tests/axis-paving.mjs','tests/spadina-court-boundaries.mjs','tests/spadina-joined-surfaces.mjs','tests/spadina-tar-inlays.mjs','tests/spadina-joined-returns.mjs','tests/spadina-courts.mjs','tests/spadina-yard-edges.mjs','tests/road-station.mjs','tests/spadina-baldwin-span.mjs','tests/spadina-atkinson-walk.mjs','tests/spadina-yard-levels.mjs','tests/spadina-perimeter.mjs','tests/spadina-darcy-drive.mjs','tests/spadina-beverley-lane.mjs','tests/spadina-beverley-marks.mjs','tests/spadina-masts.mjs','tests/spadina-downtown-joins.mjs','tools/roads/motion.js']){
  const start=Date.now();
  await new Promise((resolve,reject)=>{
    const worker=spawn(process.execPath,[file],{stdio:'inherit'});
    worker.once('error',reject);
    worker.once('exit',code=>code===0?resolve():reject(Error(file+' failed. See the .cache/road-*.json reports and output above.')));
  }).then(()=>roadChecks.push({file,ok:true,ms:Date.now()-start}),error=>{
    console.error(error.message);
    roadChecks.push({file,ok:false,ms:Date.now()-start,error:error.message});
  });
}
const failed=roadChecks.filter(test=>!test.ok);
const manifest=Object.fromEntries(zones.map(zone=>[zone,fs.readFileSync('.cache/'+zone+'.stamp','utf8')]));
for(const zone of zones)if(fingerprint(zone)!==manifest[zone])throw Error(zone+' source changed during the build. Rebuild before inspecting or distributing.');
fs.writeFileSync('.cache/road-checks.json',JSON.stringify({manifest,ok:!failed.length,roadChecks},null,2)+'\n');
if(failed.length)throw Error('Rejected street build. See .cache/road-checks.json, .cache/road-audit.json and .cache/road-*.json. Failed '+failed.map(t=>t.file).join(', '));
await web();
const catalogue = Object.fromEntries(zones.map((z) => [z, JSON.parse(fs.readFileSync('.cache/' + z + '.json'))]));
catalogue.Campus.streets = campusStreets();
fs.writeFileSync('data/catalogue.js', 'window.Toronto = ' + JSON.stringify(catalogue) + ';\n');
await index();
notices();
if (args.includes('--release')) await release(catalogue);
