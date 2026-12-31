// Exercise the shipped path and guide packets, including the moving door leaves.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { gunzipSync } from 'node:zlib';
import { Controller } from '../src/simulation/controller.js';
import { firstGerstein, firstWalker } from '../src/simulation/campus/traffic.js';
import { list, stillAt } from '../src/simulation/campus/locations.js';
import { vestibule, vestibuleAxis, vestibuleBack, sill } from '../src/simulation/campus/gerstein.js';
import { ground } from '../src/simulation/campus/trail-grade.js';
import { libraryRoof } from '../src/world/campus/buildings/gerstein-mask.js';
import { placesFor } from '../src/ui/places.js';

const read = (path) => readFileSync(path, 'utf8');
const { Campus: meta } = JSON.parse(read('data/catalogue.js').trim().split(' = ')[1].slice(0, -1));
const groups = JSON.parse(read('.cache/Campus-groups.json'));
const unpack = (key) => gunzipSync(Buffer.from(read('data/Campus/' + key + '.js').split('"')[1], 'base64'));
assert.equal(meta.npcEnabled, false);
assert.equal(meta.joints, firstWalker);
assert.equal(meta.stops.length, list.length);
assert.equal(list.length, stillAt.length);
assert(placesFor('Campus', meta.stops).every((place) => place.title));
for (const key of [
  'Gerstein / Sigmund',
  'Gerstein / Old',
  'Gerstein / Morrison',
  'Canadiana Gallery /',
  'Gerstein / heritage',
]) {
  const [group, ...duplicates] = groups.filter((g) => g.name.startsWith(key));
  assert(group?.triangles > 10000 && !duplicates.length, key);
  console.log(
    group.name,
    group.triangles,
    group.bounds.map((q) => +q.toFixed(2)),
  );
}
const lids = JSON.parse(read('assets/Campus/survey/surfaces.json'))
  .filter((g) => g.surface === 9)
  .flatMap((g) =>
    g.polygons.filter(([p]) =>
      p.every(([x, y]) => {
        const a = { x, y };
        return libraryRoof(a, a, a, g.z);
      }),
    ),
  );
assert.equal(lids.length, 8, 'Gerstein roof envelope');

const w = new Controller('Campus');
const sites = unpack('sites');
w.colliders(new Float32Array(sites.buffer, sites.byteOffset + 4, meta.boxes * 4));
for (const k of ['paths', 'guide']) w.install(unpack(k), +(k === 'paths'));
const step = (dt = 0, input = 0) => Array.from(w.step(dt, input, 0));
function jump(n) {
  assert.equal(w.jump(n - 1), 1, 'M' + n);
  const [x, y] = step(),
    p = list[n - 1].pose;
  assert(Math.hypot(x - p.x, y - p.y) < 0.55, 'M' + n + ' landing ' + [x, y]);
}
for (let i = 177; i <= list.length; i++) jump(i);

function walk(x, y) {
  let state = step(),
    max = 0;
  for (let i = 0; i < 700; i++) {
    const [a, b, z, yaw] = state,
      d = Math.hypot(x - a, y - b);
    if (d < 0.07) {
      assert(max < 0.17, 'height change ' + max);
      return state;
    }
    w.look((Math.atan2(y - b, x - a) * 180) / Math.PI - yaw, 0);
    state = step(Math.min(0.075, d / 1.68), 1);
    max = Math.max(max, Math.abs(z - state[2]));
  }
  throw Error('Blocked approaching ' + [x, y] + ' from ' + state.slice(0, 3));
}
const local = (depth, right = 0) => {
  const p = vestibule.add(vestibuleBack.scale(depth)).add(vestibuleAxis.scale(right));
  return [p.x, p.y];
};
function checkDoor(open) {
  for (const n of [firstGerstein, firstGerstein + 1]) {
    const cos = w.matrices()[n * 16];
    assert(open ? cos < 0.1 : cos > 0.999, 'Gerstein hinge ' + n + ' cosine ' + cos);
  }
}
function wait() {
  for (let j = 0; j < 33; j++) step(0.11);
}
function guide(x, y) {
  assert(w.plan(x, y) > 1, 'guide to ' + [x, y]);
  w.follow();
  for (let i = 0; i < 1300 && step()[7]; i++) step(0.075, 256);
  const loc = step();
  console.log('guide', x, y, 'landed', loc.slice(0, 3));
  assert(Math.hypot(loc[0] - x, loc[1] - y) < 0.63, 'guide missed ' + [x, y]);
}
jump(177);
checkDoor(false);
walk(...local(-4.31));
walk(...local(-0.91));
checkDoor(true);
const inside = walk(...local(2.25));
assert(Math.abs(inside[2] - sill - 1.655) < 0.08, 'interior floor');
walk(...local(7.987));
wait();
checkDoor(false);
walk(...local(0.829));
checkDoor(true);
walk(...local(-6.415));
wait();
checkDoor(false);
console.log('Gerstein stairs, double leaves, vestibule and return passed');
jump(177);
guide(...local(7.96));
guide(721, -72.43);
jump(185);
walk(830.15, -124.66);
walk(841.1, -124.73);
console.log('Gallery forecourt and stair passed');

for (const side of [-1, 1]) {
  jump(177);
  walk(...local(-5.4, side * 1.83));
  walk(...local(-3.43, side * 1.054));
  // Stay outside the short handrail, then turn on the level landing.
  walk(...local(-0.967, side * 0.971));
  walk(...local(-0.713, side * 0.224));
  walk(...local(2.683, side * 0.215));
  walk(...local(-0.769, side * 0.16));
  walk(...local(-0.953, side * 0.942));
  walk(...local(-4.621, side * 1.153));
}
console.log('Both oblique approaches passed');
jump(192);
walk(735.001, -104.458);
walk(737.517, -104.472);
walk(731.73, -104.445);
console.log('Tower threshold passed');
jump(180);
walk(810.644, -104.29);
walk(810.607, -122.283);
walk(800.852, -122.369);
walk(800.953, -132.479);
console.log('Stack court to Anatomy Lane passed');
for (const [x, y] of [
  [752, -61],
  [781, -107],
  [765, -46],
  [758, -127],
  [790, -116],
  [780.26, -116],
  [799.4, -114],
  [789, -43],
  [785, -120.5],
  [792, -122],
]) {
  assert.equal(ground(x, y), 0, 'Unmodelled interior reachable at ' + [x, y]);
}
console.log('Stack and gallery envelope closed');

jump(177);
walk(...local(-4.3));
walk(...local(4.9));
walk(756.509, -72.324);
walk(756.529, -104.97);
walk(756.555, -116.353);
walk(756.56, -72.323);
walk(...local(6.331));
walk(...local(-6.81));
console.log('West door, reading room, arcade, return passed');
jump(177);
guide(756.53, -115.94);
guide(720.3, -72.42);
