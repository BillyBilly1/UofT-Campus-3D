import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { Controller } from '../src/simulation/controller.js';
import { currentPlace, placesFor, labelsFor, matches } from '../src/ui/places.js';

const catalogue = JSON.parse(readFileSync('data/catalogue.js', 'utf8').split(' = ')[1].trim().slice(0, -1));
function bilingual(title) {
  assert.match(title, /[\p{Script=Han}].* · .*[A-Za-z]/u);
  assert.doesNotMatch(title, /[东南西北]行|[东南西北]望|看向|回望|全景|点击|WASD|↑|^M\d/);
}

for (const [zone, meta] of Object.entries(catalogue)) {
  const places = placesFor(zone, meta.stops);
  const landmarks = labelsFor(zone, places);
  const world = new Controller(zone);
  const packet = (key) => gunzipSync(Buffer.from(readFileSync('data/' + zone + '/' + key + '.js', 'ascii').split('"')[1], 'base64'));
  const sites = packet('sites');
  world.colliders(new Float32Array(sites.buffer, sites.byteOffset + 4, meta.boxes * 4));
  if (world.campus) {
    world.install(packet('paths'), 1);
    world.install(packet('guide'), 0);
    for (const [title] of meta.streets) bilingual(title);
    assert.match(currentPlace(zone, meta.streets, { x: 465, y: -310 }, 59, 100), /圣乔治街 · St. George Street/);
  }
  for (const place of places) {
    const { index, title, code, x, y } = place;
    bilingual(title);
    assert.deepEqual(matches(places, code), [place]);
    for (const part of title.split(' · ')) assert(matches(places, part).includes(place), code + ' ' + part);
    assert(world.jump(index), code);
    const p = world.player.p;
    const d = (p.x - x) ** 2 + (p.y - y) ** 2;
    assert.equal(currentPlace(zone, meta.streets, p, index, d), title, code);
  }
  for (const { title } of landmarks) bilingual(title);
  assert.equal(world.jumpToPreview(), 0, 'No stale preview after travel');
  const journeys = world.campus ? [[160, 161, true], [161, 160, false], [167, 166, true], [166, 167, false]] : [[32, 35]];
  for (const [from, to, upper] of journeys) {
    const { x, y, title } = places[to - 1];
    assert(world.jump(from - 1));
    assert(world.plan(x, y, upper));
    assert.equal(world.jumpToPreview(), 1);
    const p = world.player.p;
    const d = (p.x - x) ** 2 + (p.y - y) ** 2;
    assert(d < 1, 'Missed ' + title);
    if (world.campus) assert.equal(p.floor > 2.4, upper, title);
    assert.equal(currentPlace(zone, meta.streets, p, to - 1, d), title);
    assert.equal(world.step()[7], 0);
    assert.equal(world.jumpToPreview(), 0);
  }
  console.log(zone, places.length, 'bilingual places,', landmarks.length, 'labels,', journeys.length, 'map landings');
}
