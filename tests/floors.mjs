// Reproduce the named multi-level map clicks from both floors, run
// each through the real steering loop at multiple input frequencies.
import { Controller } from '../src/simulation/controller.js';
import { list } from '../src/simulation/campus/locations.js';
import { surface } from '../src/simulation/campus/grade.js';
import { blocked } from '../src/simulation/campus/scene.js';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import assert from 'node:assert/strict';

const w = new Controller('Campus');
const read = (k) => gunzipSync(Buffer.from(readFileSync('data/Campus/' + k + '.js', 'ascii').split('"')[1], 'base64'));
const a = read('sites');
w.colliders(new Float32Array(a.buffer, a.byteOffset + 4, a.readUInt32LE() * 4));
w.install(read('paths'), 1);
w.install(read('guide'), 0);
let failures = 0,
  trials = 0;
const upper = (n) => n === 166 || n === 161;
for (const [from, to] of [
  [166, 131],
  [167, 166],
  [166, 167],
  [131, 166],
  [161, 160],
  [160, 161],
  [159, 161],
  [166, 130],
  [167, 132],
]) {
  const q = list[to - 1].pose;
  let failed = 0,
    d = 0;
  for (const hz of [15, 20, 24, 29, 30, 34, 50, 59, 60, 75, 90, 120]) {
    w.jump(from - 1);
    assert(w.plan(q.x, q.y, upper(to)), [from, to]);
    d = w.routeLength();
    w.follow();
    const p = w.player.p,
      route = w.player.itinerary;
    let worst = 0;
    for (let i = 0; route.active() && i < hz * (d + 10); i++) {
      w.step(Math.min(1 / hz, 0.05), 256, true);
      worst = Math.max(worst, route.waiting);
      if (route.waiting > 0.7) break;
    }
    const expected = surface(q.x, q.y, upper(to) ? 5 : 0);
    trials++;
    if (Math.hypot(q.x - p.x, q.y - p.y) > 1 || Math.abs(expected - p.floor) > 0.24 || worst > 0.7) {
      if (!failed) {
        const v = route.points.slice(Math.max(0, route.next - 2), route.next + 2);
        console.log('failed', JSON.stringify({ from, to, hz, x: p.x, y: p.y, z: p.floor, expected, worst, v }));
        if (v.length >= 3) {
          const [a, b] = v.slice(1);
          let gaps = [];
          for (let i = 0; i <= 1000; i++) {
            const x = a.x + ((b.x - a.x) * i) / 1000,
              y = a.y + ((b.y - a.y) * i) / 1000;
            if (blocked(x, y, w.sim.boxes, p.floor)) gaps.push([x, y]);
          }
          console.log('edge blocked', gaps.length, gaps[0], gaps.at(-1));
        }
      }
      failures++;
      failed++;
    }
  }
  console.log(from, to, d.toFixed(2), failed);
}
console.log({ trials, failures });
assert.equal(failures, 0);
