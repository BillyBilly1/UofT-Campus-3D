// Re-select survey records by name. Build order controls A/H identifiers.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { entries } from '../tools/index.js';

const landmarks = {
  Campus: [
    'Bloor / side street return 357491',
    'Annex / 16 Spadina Road Native',
    'Annex / 85 Spadina',
    '18–20 Oxford / 140196',
    '7–17 Oxford / 140124',
    '21 Nassau · former school rooms',
    '28–36 St Andrew at Kensington',
    'Spadina · 396 PRINTORIUM',
    'Walmer Road Baptist Church',
    'Annex / 100 Spadina',
    'Dupont Station NW',
    'Dupont Station SE',
    'CPKC span',
    '255 Spadina Road / Archives',
    'ANX / Teeple',
    '271 Spadina',
    '264–270 Spadina',
    'Davenport escarpment',
    'Baldwin Steps',
    'Annex / Spadina Rd road',
    'Annex / Lowther Ave W road',
    'Macpherson lots',
    'Annex / courts and gardens',
    'Annex / rear access and service yards',
    'Dupont perimeter',
    'Spadina Road parking 1731',
    'Lowther at Walmer parking',
  ],
  Chinatown: [
    'TTC / 510 Spadina at Sullivan',
    '501 track slabs and diamond crossings',
    'Spadina South / Spadina Ave road',
    '195 Spadina / Hotel Ocho',
    'Atkinson / basketball courts',
    'Atkinson / central court',
    'Napanee Court / Cameron parking',
    'Sullivan northbound platform',
    'Chinatown Centre / north rotunda',
    'Phoebe north / front walks',
    '501 westbound Spadina stop',
    'Robertson Building, Sonic Boom',
    'Bulwer St crossing',
    'Queen St W road & walk',
    'Spadina South / boulevard tree wells',
    'Paul Lane Gardens parking',
    'Spadina Avenue parking -299',
    'Paul Lane Gdns road',
  ],
};
const failed = [];
for (const [zone, names] of Object.entries(landmarks)) {
  if (process.argv[2] && process.argv[2] !== zone) continue;
  const groups = entries(zone);
  for (const name of names) {
    const g = groups.find((q) => q.name.includes(name));
    if (!g) {
      failed.push(name);
      continue;
    }
    const result = spawnSync(process.execPath, ['tools/preview.js', g.id, '--fresh', '--verify'], { encoding: 'utf8' });
    if (result.status) {
      failed.push(g.name);
      console.error(g.id, result.stderr);
    } else console.log(result.stdout.trim().split('\n').at(-1));
  }
}
assert.deepEqual(failed, []);
