// Keep historical camera positions fixed. Append lots that have since been
// claimed by the south model, including shops split after the first survey.
import fs from 'node:fs';
import { join } from 'node:path';
import { cityCamera } from '../src/simulation/spadina-origin.js';
const dir = process.env.EVIDENCE || 'qa/spadina-adversary/round2';
const read = (k, d = dir) => JSON.parse(fs.readFileSync(join(d, k + '.json')));
const inventory = read('inventory'),
  primary = read('photos').Campus,
  shops = read('shopShots').Campus,
  added = {},
  units = [];
const recent = read('inventory', process.argv[2]);
const move = (q) => cityCamera(q.pose).map((x) => +x.toFixed(3));
const previous = read('queue').Campus;
for (const q of recent.filter((r) => r.zone === 'Chinatown')) {
  let main = inventory.find((t) => q.key === t.key);
  if (!main) {
    inventory.push(q);
    main = q;
  }
  if (!previous[q.key]) added[q.key] = primary[q.key] = move(q);
  for (const f of q.pieces) {
    const old = main.pieces.find((t) => t.key === f.key);
    if (!old) main.pieces.push(f);
    else old.name = f.name;
    // plate-glass.js: tea() places the ICHA door at .27+(.11+1.218)/2.
    // The four stone steps project 1.297 m, with an extra 51 mm nosing.
    if (f.key === 'h141462s0u0') {
      const physical = old || f;
      physical.door = 0.934 / physical.w;
      physical.stairRun = 1.348;
    }
    if (!previous[f.key]) added[f.key] = shops[f.key] = move(f);
  }
}
for (const q of inventory)
  for (const f of q.pieces) units.push({ owner: q.key, key: f.key, label: f.name, pose: shops[f.key] });
for (const [name, object] of Object.entries({
  inventory,
  units,
  photos: { Campus: primary },
  shopShots: { Campus: shops },
  supplement: { Campus: added },
}))
  fs.writeFileSync(join(dir, name + '.json'), JSON.stringify(object) + '\n');
console.log(inventory.length, units.length, Object.keys(added));
