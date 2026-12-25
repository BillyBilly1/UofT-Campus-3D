import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { survey } from './geo.js';
import { supply } from '../src/engine/geometry/input.js';
import { npcEnabled } from '../src/simulation/config.js';
export function inputs(zone) {
  const shared = ['type.mesh', 'autos.mesh', ...(npcEnabled ? ['cast.mesh'] : [])];
  const load = (key, path = 'assets/' + key) => [key, fs.readFileSync(path)];
  const files = shared.map((f) => load(f));
  const assets =
    zone === 'Campus'
      ? ['materials.txt', 'pbr/layers.tsv', 'context.txt']
      : ['tiles.lst', 'quality.cfg', 'pbr/layers.tsv', 'context.txt', 'pole.mesh', 'materials.txt'];
  for (const f of assets) files.push(load(zone + '/' + f));
  if (zone === 'Campus')
    for (const name of ['ground.dat', 'paths.gz', 'campus.gz'])
      files.push(load(zone + '/' + name, '.cache/survey/' + name));
  return files;
}
export function prepare(zone) {
  if (zone === 'Campus') survey();
  for (const [file, data] of inputs(zone)) supply(file, file.endsWith('.gz') ? gunzipSync(data) : data);
}
