// Compare a freshly extracted official delivery with the tested workspace.
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
import { list as campusStops } from '../src/simulation/campus/locations.js';
import { list as chinatownStops } from '../src/simulation/chinatown/locations.js';

const directory = process.argv[2];
if (!directory) throw Error('node tests/archive.mjs <extracted UofT Campus 3D folder>');
assert.equal(path.basename(path.resolve(directory)), 'UofT Campus 3D');
const delivery = 'release/UofT-Campus-3D.zip';
const list = (base) =>
  fs
    .readdirSync(base, { recursive: true })
    .filter((name) => {
      const info = fs.lstatSync(path.join(base, name));
      assert(!info.isSymbolicLink(), name);
      return info.isFile();
    })
    .sort();
const visible = (file) => !file.split('/').some((p) => p.startsWith('.'));
const game = 'UofT Campus 3D.html';
const required = [
  game,
  ...list('data')
    .filter(visible)
    .map((name) => 'data/' + name),
].sort();
assert.deepEqual(list(directory), required);
assert.deepEqual(list('release').filter(visible), ['UofT-Campus-3D.zip']);
assert.deepEqual(fs.readFileSync(path.join(directory, 'data/notices/UofT-Campus-3D-LICENSE.txt')), fs.readFileSync('LICENSE'));
const fileHash = (file) => createHash('sha256').update(fs.readFileSync(file)).digest('hex');
let bytes = 0;
const files = {};
for (const name of required) {
  const file = path.join(directory, name);
  assert(!/\.(mp3|mp4|m4v|mov|mkv|jpeg|jpg|webp|png|heic|wav|zip|tgz)$/i.test(name), name);
  assert(visible(name));
  const digest = fileHash(file);
  assert.equal(digest, fileHash(name), name);
  if (process.argv[3]) assert.equal(digest, fileHash(path.join(process.argv[3], name)), 'QA mismatch ' + name);
  bytes += fs.statSync(file).size;
  files[name] = digest;
}
const catalogue = JSON.parse(
  fs.readFileSync(path.join(directory, 'data/catalogue.js'), 'utf8').split(' = ')[1].trim().slice(0, -1),
);
for (const [zone, total] of [
  ['Campus', campusStops.length],
  ['Chinatown', chinatownStops.length],
]) {
  assert.equal(catalogue[zone].stops.length, total);
  assert.equal(catalogue[zone].npcEnabled, false);
  assert.equal(catalogue[zone].visitors.length, 0);
}
const summary = { fileCount: required.length, bytes, zip: fs.statSync(delivery).size, sha256: fileHash(delivery) };
console.error(summary);
console.log(JSON.stringify({ ...summary, files }, null, 2));
