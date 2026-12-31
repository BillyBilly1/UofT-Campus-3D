import { Controller } from '../src/simulation/controller.js';
import { sprintSpeed } from '../src/simulation/sprint.js';
import { aisles, shortRows, aisle, sideOf, tier, rows, front, pitch, gallery, apron } from '../src/simulation/campus/grandstand.js';
import { blocked } from '../src/simulation/campus/scene.js';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import assert from 'node:assert/strict';
import { exercise as traverse } from './furnishings-route.mjs';
import { pathToFileURL } from 'node:url';
export async function exercise(context) {
  return traverse(context, [
    [
      166,
      0,
      [
        [692.36, 531.125, 178, 1, 'west'],
        [694.026, 531.125, -81, -8, 'gallery'],
        [694.026, 555.125, 4, 16, 'aisle'],
        [702.5, 555.125, -133, -9, 'tiers'],
        [708.92, 555.125, 159, -11, 'field'],
        [697.14, 555.125, -72, -2, 'blue'],
        [694.11, 555.125],
        [692.36, 555.125, 90, -29, 'landing'],
        [692.36, 560.3, 32, 5, 'exit'],
      ],
    ],
    [
      167,
      2,
      [
        [691.09, 499.73, 12, 21, 'stair-through'],
        [702.55, 499.73, 182, 5, 'return'],
        [702.55, 479.14, -84, 8, 'concourse'],
        [702.55, 525.18, -161, 3, 'rake'],
      ],
    ],
    [
      131,
      1,
      [
        [689.04, 473, 32, 12, 'stand'],
        [689.04, 466.56],
        [692.36, 466.56, 91, 12, 'toe'],
        [692.36, 471.625, 14, -5, 'top'],
      ],
    ],
  ]);
}
if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const w = new Controller('Campus');
  const read = (k) =>
    gunzipSync(Buffer.from(readFileSync('data/Campus/' + k + '.js', 'ascii').split('"')[1], 'base64'));
  const a = read('sites');
  w.colliders(new Float32Array(a.buffer, a.byteOffset + 4, a.readUInt32LE() * 4));
  w.install(read('paths'), 1);
  const start = performance.now();
  w.install(read('guide'), 0);
  console.log('Guide open ms', Math.round(performance.now() - start));
  let distance = 0,
    peak = 0,
    n = 0,
    worst = 0;
  const pos = () => w.player.p;
  function walk(x, y, fast = true) {
    let count = 0;
    while (Math.hypot(x - pos().x, y - pos().y) > 0.012) {
      const p = pos(),
        goal = Math.hypot(x - p.x, y - p.y);
      const old = [p.x, p.y, p.floor];
      w.look((Math.atan2(y - p.y, x - p.x) * 180) / Math.PI - p.yaw, 0);
      w.step(Math.min(1 / 30, goal / (fast ? sprintSpeed : 1.68)), fast ? 257 : 1, true);
      const now = pos();
      const run = Math.hypot(now.x - old[0], now.y - old[1]);
      if (run < 0.000001 || ++count > 5000) throw Error('Blocked at ' + old + ' toward ' + [x, y]);
      distance += run;
      peak = Math.max(peak, now.floor);
      worst = Math.max(worst, Math.abs(now.floor - old[2]));
    }
    n++;
  }
  w.jump(166 - 1);
  assert(Math.abs(pos().floor - gallery) < 0.005);
  walk(694.081, aisle(6));
  // Walk down and ascend each of the 12 field-side stairs, take every
  // aisle all the way to the rail, and sample both sides of each seating bank.
  for (let i = 0; i < aisles; i++) {
    const y = aisle(i),
      s = sideOf(i);
    walk(694.081, y);
    walk(692.36, y);
    walk(692.36, y + 4.98 * s);
    assert(pos().floor < 0.192);
    walk(692.36, y);
    walk(694.081, y);
    const limit = i >= 5 && i <= 7 ? shortRows : rows;
    walk(front + pitch * limit - 0.45, y);
    assert(Math.abs(pos().floor - tier(limit)) < 0.002);
    assert(blocked(front + pitch * limit - 0.179, y, w.sim.boxes, pos().floor));
    const x = front + pitch * (3 + (i % 8)) + 0.26;
    walk(x, y);
    for (const dy of [-5, 5]) {
      walk(x, y + dy, false);
      assert(blocked(x + 0.346, y + dy, w.sim.boxes, pos().floor));
      walk(x, y, false);
    }
    walk(694.081, y);
  }
  // Check the end banks on both sides of the media box and the two
  // outer end sections which have seating beyond the last aisle.
  for (const [i, dy] of [[11, 9.8], [8, -6.24], [4, 5.77], [0, -8.21]]) {
    const y = aisle(i), x = front + pitch * (rows - 1) + 0.26;
    walk(694.081, y);
    walk(x, y);
    walk(x, y + dy, false);
    assert.equal(pos().floor, tier(rows));
    walk(x, y, false);
    walk(694.081, y);
  }
  w.jump(167 - 1);
  walk(690.56, 499.73);
  for (let i = 0; i < aisles; i++) {
    const y = aisle(i) + sideOf(i) * 1.35;
    walk(690.56, y);
    walk(694.11, y);
    assert.equal(pos().floor, apron);
    assert(blocked(692.34, aisle(i) + sideOf(i) * 1.63, w.sim.boxes, apron), 'low beam');
    walk(690.56, y);
  }
  w.jump(167 - 1);
  walk(702.55, 457.19);
  walk(702.55, 598.16);
  assert.equal(pos().floor, apron);
  console.log({ segments: n, metres: distance, peak, worst });
  assert(worst < 0.22);
  function route(x, y, upper) {
    if (!w.plan(x, y, upper)) throw Error('No route to ' + [x, y] + ' from ' + [pos().x, pos().y]);
    const d = w.routeLength();
    w.follow();
    for (let i = 0; i < 9500 && w.player.itinerary.active(); i++) w.step(1 / 30, 256, true);
    console.log('route', d.toFixed(2), [x, y], pos().x, pos().y, pos().floor);
    assert(Math.hypot(pos().x - x, pos().y - y) < 0.81);
  }
  w.jump(165);
  route(709, aisle(8));
  assert(pos().floor > 8);
  route(689.1, 524.7);
  assert(pos().floor < 0.25);
  route(692.38, aisle(3), true);
  assert(pos().floor > 2.8);
  route(702.55, 479.1, false);
  assert(pos().floor < 0.25);
}
