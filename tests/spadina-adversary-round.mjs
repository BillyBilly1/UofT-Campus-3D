// Reproduce the same legacy viewpoints in the single campus coordinate
// system and append individually measured bridge lots. Keep source-frame
// geometry for the contact sheets, visibility tests and alias checks.
import fs from 'node:fs';
import { join } from 'node:path';
import { linkClaims, sites } from '../src/world/campus/spadina-link/survey.js';
import { cityCamera } from '../src/simulation/spadina-origin.js';
const root = 'qa/spadina-adversary';
const dir = process.env.EVIDENCE || join(root, 'after');
const read = (d) => JSON.parse(fs.readFileSync(join(root, d, 'inventory.json')));
const photos = {},
  shopShots = {},
  units = [],
  frames = [...read('before'), ...read('link')];
const move = (q, p) => (q.zone === 'Chinatown' ? cityCamera(p) : p).map((v) => +v.toFixed(3));
for (const q of frames) {
  if (photos[q.key]) throw Error('Duplicate view ' + q.key);
  if (linkClaims.has(+q.id)) q.replaced = sites[q.id] ? 'alink' + q.id : 'Link';
  photos[q.key] = move(q, q.pose);
  for (const p of q.pieces) {
    if (shopShots[p.key]) throw Error('Duplicate shop ' + p.key);
    // kaiWei() replaces generic storefronts with a six-bay west wall
    // and a seven-bay south wall. Sample their third and second bays.
    if (p.key === 'h141134s2u0') p.door = 2.5 / 6;
    if (p.key === 'h141134s3u0') p.door = 1.5 / 7;
    const pose = move(q, p.pose);
    shopShots[p.key] = pose;
    units.push({ owner: q.key, key: p.key, label: p.name, pose });
  }
}
fs.mkdirSync(dir, { recursive: true });
for (const [name, data] of Object.entries({
  inventory: frames,
  photos: { Campus: photos },
  shopShots: { Campus: shopShots },
  units,
})) {
  fs.writeFileSync(join(dir, name + '.json'), JSON.stringify(data) + '\n');
}
console.log(
  frames.length,
  'legacy + bridge frames, including',
  frames.filter((q) => q.replaced).length,
  'overlaps,',
  units.length,
  'shop views',
);
