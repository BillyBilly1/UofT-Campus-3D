// Use the actual offline navigation masks and colliders. Check both the
// guide's destination and what happens when the player continues on foot.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { Controller } from '../src/simulation/controller.js';
import { conservatory, queensPark, threshold } from '../src/simulation/campus/bloor.js';
import { matches, placesFor } from '../src/ui/places.js';

const meta = JSON.parse(readFileSync('data/catalogue.js', 'utf8').split(' = ')[1].trim().slice(0, -1)).Campus;
const places = placesFor('Campus', meta.stops);
for (const [stop, terms] of [
  [172, ['水晶馆', 'Royal Ontario Museum']],
  [173, ['石拱门', 'ROM Queen']],
  [174, ['皇家音乐学院', 'Koerner Hall']],
  [175, ['巴塔鞋博物馆', 'Bata Shoe']],
  [176, ['冰球馆', 'Varsity Arena']],
]) {
  for (const term of terms)
    assert(
      matches(places, term).some((p) => p.code === 'M' + stop),
      term,
    );
}

const read = (key) =>
  gunzipSync(Buffer.from(readFileSync('data/Campus/' + key + '.js', 'ascii').split('"')[1], 'base64'));
const w = new Controller('Campus'),
  data = read('sites');
w.colliders(new Float32Array(data.buffer, data.byteOffset + 4, data.readUInt32LE() * 4));
w.install(read('paths'), 1);
w.install(read('guide'), 0);
const step = (dt = 0, keys = 0) => Array.from(w.step(dt, keys, 0));
const distance = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const format = (p) => p.slice(0, 3).map((v) => +v.toFixed(3));

for (const [stop, x, y, azimuth, barrier, flight] of [
  [172, 855.9, 598.88, -90, 597.68],
  [173, 914.97, 531.61, 180, 914.47, queensPark],
  [174, 748.72, 601.48, -90, 600.06, conservatory],
  [175, 423.36, 616.62, -90, 615.44],
  [176, 723.89, 444.91, 90, 445.8],
  [174, 718.83, 610.93, -90, 610.18],
  [129, 855.9, 598.9, -90, 597.68],
]) {
  const tag = 'M' + stop + ' → ' + [x, y];
  assert(w.jump(stop - 1), tag);
  assert(distance(step(), meta.stops[stop - 1]) < 0.2, 'spawn ' + tag);
  assert(w.plan(x, y) > 1, 'no plan ' + tag);
  const length = w.routeLength();
  w.follow();
  for (let i = 0; i < 1700 && step()[7]; i++) step(0.07, 256);
  const arrived = step();
  assert.equal(arrived[7], 0, 'guide timeout ' + tag);
  assert(distance(arrived, [x, y]) < 0.61, 'arrival ' + tag);
  w.look(azimuth - arrived[3], 0);
  for (let i = 0; i < 42; i++) step(0.07, 1);
  const door = step();
  const gap = azimuth === 180 ? door[0] - barrier : azimuth === 90 ? barrier - door[1] : door[1] - barrier;
  assert(gap > 0 && gap < 1 && distance(door, [x, y]) < 1.5, 'door ' + tag + ' ' + format(door));
  if (flight)
    for (const p of [arrived, door]) {
      assert(Math.abs(p[2] - 1.655 - threshold(flight)) < 0.05, 'landing ' + tag);
    }
  for (let i = 0; i < 47; i++) step(0.07, 2);
  const returned = step();
  assert(distance(door, returned) > 4.9 && returned[2] < 2, 'return ' + tag);
  console.log(tag, length.toFixed(2) + ' m', 'door', format(door), 'return', format(returned));
}
