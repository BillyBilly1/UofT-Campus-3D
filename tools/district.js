import { compactLightGrid } from '../src/engine/geometry/light-pages.js';
import {southSource,joinCity} from './join-city.js';
import {marketBase} from '../src/simulation/spadina-origin.js';
import { outline } from './outline.js';
import { lawn } from './lawn.js';
import { lighting } from './light-field.js';
import { filterGeometry } from '../src/engine/geometry/codec.js';
import { scene } from '../src/engine/geometry/context.js';
import { walkable } from './geo.js';
import { prepare } from './source.js';
import { compile, sites } from '../src/engine/geometry/pack.js';
import { npcEnabled } from '../src/simulation/config.js';
import { renameSync, readdirSync, mkdtempSync, mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { visitors, first } from '../src/simulation/campus/plaza-life.js';
import { bloor, siteAxis } from '../src/simulation/campus/site-levels.js';
const zone = process.argv[2],
  id = zone.toLowerCase();
if (!['Campus', 'Chinatown'].includes(zone)) throw Error('Unknown zone');
prepare(zone);
const { generateCity } = await import('../src/world/' + id + '/core/district.js');
const { list } = await import('../src/simulation/' + id + '/locations.js');
const { firstEntry, firstWalker, firstMarket, jointsPerPerson, Traffic } = await import('../src/simulation/' + id + '/traffic.js');
mkdirSync('data', { recursive: true });
mkdirSync('.cache', { recursive: true });
const dir = mkdtempSync('.cache/pack-' + zone + '-') + '/';
const store = (key, bytes) =>
  writeFileSync(
    dir + key + '.js',
    'document.currentScript.receive("' + Buffer.from(bytes).toString('base64') + '");\n',
  );
const write = (key, bytes) => store(key, gzipSync(bytes, { level: 4 }));
console.time(zone);
const sources = [];
// Snapshot the procedural random stream at each group boundary. Only the
// authoring cache needs this, never the distributed game or public index.
const snapshots = [];
const linked = zone === 'Campus' && southSource();
const mesh = generateCity(() => {
  snapshots.push({ cursor: scene.gen.i, stream: Buffer.from(scene.gen.s.buffer).toString('base64') });
  const frame = new Error().stack.split('\n').find((line) => /\/src\/(world|modeling|simulation)\//.test(line));
  const match = frame?.match(/at (?:([^ ]+) .*?)?.*\/(src\/.*?\.js):(\d+):/);
  sources.push(
    match
      ? { file: match[2], fn: match[1] ?? '', line: Number(match[3]) }
      : { file: 'src/world/' + id + '/core/district.js', line: 1 },
  );
});
console.timeLog(zone, 'modeled', mesh.core.length, mesh.placements.length, mesh.prototypes.length);
const marketSource = linked ? await linked : null;
walkable(zone, mesh, zone==='Campus' ? list.slice(0,marketBase) : list,marketSource?.marketWalls);
if (marketSource) joinCity(mesh,marketSource,firstMarket);
const meta = {
  width: 64,
  npcEnabled,
  firstEntry,
  firstWalker,
  stride: jointsPerPerson,
  joints: new Traffic().transforms.length,
  stops: list.map((s) => [s.pose.x, s.pose.y, s.title, s.group ?? '']),
  lights: mesh.lights.map((l) => [l.bulb.x, l.bulb.y, l.bulb.z, l.radius, l.power, l.color, l.kind]),
  visitors: mesh.grove && npcEnabled ? visitors.map((v, i) => [first + i, v.hours]) : [],
  bloor: mesh.grove
    ? bloor.map((p) => {
        const x = p.x;
        return [x, siteAxis(x)];
      })
    : [],
  prototypes: mesh.prototypes.map((p) => p.length / 3),
  streetStart: mesh.cityModels ? mesh.grove.high.length : undefined,
  streetFar: mesh.streetFar,
  models: mesh.cityModels ?? mesh.grove?.high.length ?? mesh.propModels ?? 1,
  far: mesh.prototypes.length - (mesh.streetFar||0) - 2 * (mesh.cityModels ?? mesh.grove?.high.length ?? mesh.propModels ?? 1),
  boxes: mesh.boxes.length,
  instances: mesh.placements.length,
};
write('sites', sites(mesh));
write('outline', outline(mesh, zone));
meta.outline = true;
if (zone === 'Campus') {
  write('lawn', lawn(zone, mesh));
  meta.lawn = true;
}
const illumination = lighting(mesh, meta, zone);
const probes = illumination.byteLength > 64 * 1024 * 1024 ? compactLightGrid(illumination) : illumination;
if (probes.byteLength > 256 * 1024 * 1024) throw Error('Lighting packet too large');
console.log(zone,'lighting packet bytes',probes.byteLength,'atlas',illumination.byteLength);
write('lighting', probes);
if (mesh.grove) for (let key of ['paths', 'guide']) store(key, readFileSync('.cache/survey/live-' + key + '.gz'));
const built = compile(mesh, meta, (key, raw) => write(key, filterGeometry(raw, firstWalker)), true);
if(linked)writeFileSync('.cache/Campus-market-groups.json',JSON.stringify(built.slice(sources.length)));
const groups = built
  // Chinatown retains independent author previews at its original coordinates.
  // Its translated spans are rendered from the same Campus cells at runtime.
  .slice(0,sources.length).map((g, i) => ({
  ...g,
  ...sources[i],
  snapshot: snapshots[i],
}));
const live = 'data/' + zone;
mkdirSync(live, { recursive: true });
const files = new Set(readdirSync(dir));
for (const file of files) renameSync(dir + file, live + '/' + file);
for (const old of readdirSync(live)) {
  if (!files.has(old) && /^(?:-?\d+_-?\d+|shared\d+)\.js$/.test(old)) renameSync(live + '/' + old, dir + old);
}
if (!readdirSync(dir).length) (await import('node:fs')).rmdirSync(dir);
writeFileSync('.cache/' + zone + '.json', JSON.stringify(meta));
writeFileSync('.cache/' + zone + '-groups.json', JSON.stringify(groups, null, 2));
console.timeEnd(zone);
