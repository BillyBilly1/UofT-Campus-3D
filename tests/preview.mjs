// One fresh process per model keeps procedural global state isolated.
import { spawnSync } from 'node:child_process';
import { entries, zones } from '../tools/index.js';
import assert from 'node:assert/strict';
// Numbered groups shift when a district is rebuilt. Keep the same landmarks
// covered, and compare each independent Robarts model against its zone.
const featured = [
  'Bahen Centre / St George portico', 'Convocation Hall / curved Ionic',
  'University College / paired round arches', 'Robarts Common / west curtain',
  '79 St George / Helen Gardiner', 'Playhouse / show cases', 'Trinity / inner quad',
  'Massey College / 4 Devonshire', 'Royal Conservatory of Music',
  'St Nicholas cottages, Oak to Beech', '6–14 Irwin, five arched storefronts',
  '7–19 Irwin houses and salons', '23–29 Irwin', '496 Yonge slate mansard',
];
const groups = zones.flatMap(entries).filter((g) =>
  g.parcel || g.fn === 'surveyedBuildings' || featured.some(name => g.name.includes(name)) || g.file.includes('/buildings/robarts/') || g.name.includes('Ontario Legislative Building') || g.file.includes('/buildings/bloor/'),
);
for (const name of featured) assert(groups.some(g => g.name.includes(name)), 'Missing preview for ' + name);
assert(groups.length >= 65);
let mismatches = 0;
for (const g of groups) {
  const result = spawnSync(process.execPath, ['tools/preview.js', g.id, '--fresh', '--verify'], { encoding: 'utf8' });
  if (result.status !== 0) {
    console.error(g.id, g.name, result.stderr);
    mismatches++;
  } else console.log(result.stdout.trim().split('\n').at(-1));
}
assert.equal(mismatches, 0);
console.log(groups.length, 'independent models match the district triangle counts.');
