import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import assert from 'node:assert/strict';
import { Controller } from '../src/simulation/controller.js';
import { blocked } from '../src/simulation/campus/scene.js';
import { list, stillAt } from '../src/simulation/campus/locations.js';
import { ground } from '../src/simulation/campus/trail-grade.js';
import { queensViews, queensStops } from '../src/simulation/campus/queens-views.js';
import {
  collegeFlight,
  macdonaldFlight,
  flightLength,
  frostFlight,
  stewartFlight,
  whitneyFlight,
  landing,
} from '../src/simulation/campus/civic-stairs.js';
import { matches, placesFor } from '../src/ui/places.js';

const data = (k) => gunzipSync(Buffer.from(readFileSync('data/Campus/' + k + '.js', 'ascii').split('"')[1], 'base64'));
const w = new Controller('Campus'),
  boxes = data('sites');
w.colliders(new Float32Array(boxes.buffer, boxes.byteOffset + 4, boxes.readUInt32LE() * 4));
for (const k of ['paths', 'guide']) w.install(data(k), +(k === 'paths'));
const meta = JSON.parse(readFileSync('data/catalogue.js', 'utf8').trim().split(' = ')[1].slice(0, -1)).Campus;
const places = placesFor('Campus', meta.stops);
assert.equal(meta.npcEnabled, false);
assert.equal(list.length, stillAt.length);
const step = (dt = 0, keys = 0) => Array.from(w.step(dt, keys, 0));
const gap = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
function jump(n) {
  assert.equal(w.jump(n - 1), 1);
  assert(gap(step(), meta.stops[n - 1]) < 0.4, 'landing M' + n);
}
function walk(point) {
  let state = step();
  for (let i = 0; i < 800; i++) {
    const d = gap(point, state);
    if (d < 0.078) return state;
    const [x, y, z, yaw] = state;
    w.look((Math.atan2(point[1] - y, point[0] - x) * 180) / Math.PI - yaw, 0);
    state = step(Math.min(0.062, d / 1.68), 1);
    assert(Math.abs(state[2] - z) < 0.2, 'vertical step ' + state.slice(0, 3));
  }
  throw Error('blocked toward ' + point + ' from ' + state.slice(0, 3));
}

// Cross the museum, north park and civic precinct in one running simulation.
const resolve = (key) => (typeof key === 'number' ? key : queensStops.get(key));
for (const [name, x, y, , , zh, en] of queensViews) {
  const id = resolve(name);
  assert(ground(x, y) > 0, 'no surface at ' + name);
  assert.deepEqual(meta.stops[id - 1].slice(0, 2), [x, y]);
  jump(id);
  for (const q of [zh, en, 'M' + id])
    assert(
      matches(places, q).some((p) => p.code === 'M' + id),
      'search ' + q,
    );
}
console.log(queensViews.length, 'new stops, search and landings OK');
// The college on Devonshire must be distinguishable from Lillian Massey.
// The two SGS houses are on different approaches on St George.
for (const [id, zh, en, address] of [
  [395, '梅西学院', 'Massey College', '4 Devonshire Place'],
  [396, '蒙克学院', 'Munk School', '1 Devonshire Place'],
  [397, '威克利夫学院', 'Wycliffe College', '5 Hoskin Avenue'],
  [398, '研究生院', 'John Kay Junior House', '65 St George'],
  [399, '研究生院学生服务', 'Macdonald-Mowat House', '63 St George'],
  [400, '弗拉维尔楼', 'Flavelle House', '78 Queen’s Park'],
  [401, '音乐学院', 'Edward Johnson Building', '80 Queen’s Park'],
  [402, '弗莱明楼', 'Sandford Fleming Building', "10 King's College Road"],
]) {
  jump(id);
  for (const q of [zh, en, address, 'M' + id])
    assert(matches(places, q).some((p) => p.code === 'M' + id), 'search ' + q);
}
console.log('M395–402 address, name and landing checks OK');
for (const y of [-284.61, -243.14]) {
  assert(w.land({ x: 618, y, yaw: 180, pitch: 0 }, 1.625));
  walk([611.45, y]);
  walk([618, y]);
}
jump(373);
walk([653, -308.9]);
walk([663.82, -308.9]);
walk([653, -308.9]);
assert(w.land({ x: 695.62, y: -266, yaw: -90, pitch: 0 }, 1.625));
walk([695.62, -272.09]);
walk([695.62, -266]);
console.log('Fleming side entrances and Mechanical Engineering west and north approaches OK');
for (const x of [484.92, 485.44]) {
  assert(w.land({ x, y: -146.85, yaw: -90, pitch: 0 }, 1.625));
  walk([x, -186.16]);
  walk([x, -146.85]);
}
assert(w.land({ x: 457.1, y: -267.68, yaw: 180, pitch: 0 }, 1.625));
const bahen = walk([449.34, -267.68]);
assert(Math.abs(bahen[2] - 1.625 - 0.801) < 0.052, 'Bahen east landing ' + bahen.slice(0, 3));
walk([457.1, -267.68]);
console.log('Myhal colonnade and Bahen east stairs up and down OK');
for (const y of [345.95, 347.05]) {
  assert(w.land({ x: 843.7, y, yaw: 0, pitch: 0 }, 1.625));
  const top = walk([850.7, y]);
  assert(Math.abs(top[2] - 1.625 - 0.379) < 0.052, 'Flavelle west portico elevation');
  walk([843.7, y]);
}
// Sample both sides of the middle handrail. An occupied cell must
// not turn walkable merely because its elevation is a flight of stairs.
for (const [flight, offsets] of [
  [frostFlight, [-1.07, 1.07]],
  [whitneyFlight, [-0.57, 1.37]],
  [stewartFlight, [0]],
  [collegeFlight, [-1.59, 1.59]],
  [macdonaldFlight, [-4.212, 0, 4.212]],
]) {
  const p = flight;
  for (const offset of offsets) {
    const point = (d, u = offset) => [p.x + p.dx * d + p.dy * u, p.y + p.dy * d - p.dx * u];
    const lower = p.runs && offset === 0 ? 1.31 : offset;
    const [x, y] = point(flightLength(p) + 0.82, lower);
    assert(w.land({ x, y, yaw: 0, pitch: 0 }, 1.625), 'stair approach ' + [x, y]);
    // At 900 Bay the lowest run has a rail on axis. Cross to the
    // central doors on the first broad landing. Check every rail.
    if (p.runs) {
      for (const { start, rails } of p.runs) {
        for (const u of rails) assert(blocked(...point(start+0.41,u), w.sim.boxes, p.base), '900 Bay rail '+[start,u]);
      }
      const first = walk(point(13.8, lower));
      assert(Math.abs(first[2]-1.625-p.base-3*p.rise)<0.052, '900 Bay lower terrace');
      walk(point(12));
      const second = walk(point(6.4));
      assert(Math.abs(second[2]-1.625-p.base-6*p.rise)<0.052, '900 Bay upper terrace');
    }
    const top = walk(point(p.depth * 0.76));
    assert(Math.abs(top[2] - 1.625 - landing(p)) < 0.052, 'landing level ' + top.slice(0, 3));
    if (p.runs) {
      walk(point(0.304));
      assert(blocked(...point(0.057), w.sim.boxes, landing(p)), '900 Bay closed door');
      walk(point(6.4));
      walk(point(12));
      walk(point(13.8, lower));
    }
    const back = walk([x, y]);
    assert(back[2] < 2, 'return ' + back.slice(0, 3));
  }
}
{
  const p = macdonaldFlight;
  const point = (d, u) => [p.x+p.dx*d+p.dy*u, p.y+p.dy*d-p.dx*u];
  const mid = (p.ramp.left+p.ramp.right)/2;
  const [x,y] = point(p.ramp.end + 0.38, mid);
  assert(w.land({x,y,yaw:180,pitch:0},1.625), '900 Bay ramp approach');
  walk(point(12,mid));
  walk(point(0.83,mid));
  const top = walk(point(0.83,4.212));
  assert(Math.abs(top[2]-1.625-landing(p))<0.052,'900 Bay turn from ramp');
  walk(point(0.83,mid));
  walk(point(12,mid));
  walk([x,y]);
}
console.log('Whitney, Frost, Macdonald, Stewart and MaRS stairs up and down OK');
for (const [x, y] of [
  [937.55, 137.36],
  [940.36, 305.18],
  [896.69, -203.23],
  [892.78, -208.07],
  [684, 685],
  [1305.6, 145.24],
])
  assert(!ground(x, y), 'missing obstacle ' + [x, y]);
let routes = 0,
  maxError = 0;
function connect(a, b) {
  const goal = meta.stops[resolve(b) - 1];
  jump(resolve(a));
  const route = a + ' to ' + b;
  assert(w.plan(goal[0], goal[1]) > 1, 'no guide ' + route);
  w.follow();
  for (let i = 0; i < 9000 && step()[7]; i++) step(0.071, 256);
  const error = gap(step(), goal);
  assert(error < 0.65, route + ' residual ' + error);
  maxError = Math.max(maxError, error);
  routes++;
}
const tour = [211, ...queensViews.map((r) => r[0]), 211];
for (let i = 1; i < tour.length; i++) connect(tour[i - 1], tour[i]);
for (const [a, b] of [
  [133, 'highlanders'],
  [239, 'oval'],
  [385, 395],
  [395, 396],
  [397, 122],
  [398, 31],
  [398, 399],
  [402, 373],
  [402, 105],
  [401, 208],
  [401, 400],
  [400, 208],
  [400, 211],
  [211, 'hoskin'],
  ['memorial', 169],
  ['afghan', 'memorial'],
  [226, 'forecourt'],
  [287, 'victoria'],
  ['stewart', 116],
  ['bedford', 'sonesta'],
  ['josephbay', 240],
  ['bayjunction', 'row'],
  ['windsor', 251],
  ['purdy', 'elizabeth'],
]) {
  connect(a, b);
  connect(b, a);
}
console.log(routes, 'guided arrivals, maximum residual', maxError.toFixed(3), 'm');
