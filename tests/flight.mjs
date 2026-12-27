import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { Vector3 } from 'three/webgpu';
import { silhouette } from '../src/engine/renderer/distance.js';
import { Airspace, Flight, handoff } from '../src/simulation/flight.js';
import { Controller } from '../src/simulation/controller.js';

const site = { pad: new Vector3(0, 0, 0), yaw: 0 };
const free = { obstruction() {} };
const boost = 256, up = 512, down = 1024;
for (const hz of [7, 30, 60, 144]) {
  for (const mask of [1, 5, 8 | up, 9 | up, 6 | down, down]) {
    const f = new Flight(free, site);
    f.lift(handoff);
    const last = new Vector3();
    for (let i = 0; i < 4 * hz; i++) {
      last.copy(f.position);
      f.update(1 / hz, boost | mask);
      assert(f.speed <= 88.000001);
      assert(last.distanceTo(f.position) * hz * 3.6 <= 88.000001);
    }
    assert(Math.abs(f.speed - 88) < 1e-6);
    for (let i = 0; i < 2 * hz; i++) f.update(1 / hz, 0);
    assert.equal(f.speed, 0);
    const p = f.position.clone();
    f.update(0.1, 0);
    assert(p.equals(f.position));
  }
}
console.log('88 km/h cap, combined axes, braking and hover passed at 7–144 Hz');

// A single thin vertical face and a horizontal roof. The budget of one
// 150 ms frame is bigger than the distance to either plane.
const space = new Airspace({ campus: false, w: { sim: { boxes: [] } } }, [
  2,-4,0, 2,4,0, 2,0,14,
  -3,-3,4, 3,-3,4, 0,3,4,
]);
space.grade = () => 0;
for (const [axis, mask, direction, limit] of [
  ['x', 1, 1, 2], ['z', up, 1, 4], ['z', down, -1, 0],
]) {
  const f = new Flight(space, site);
  f.lift(handoff);
  f.velocity[axis] = direction * 88 / 3.6;
  f.update(0.15, mask | boost);
  assert((limit - f.position[axis]) * direction > 0.19);
  assert.equal(f.warning, 'obstacle');
  assert.equal(f.speed, 0);
}
assert.equal(space.obstruction(new Vector3(0, 0, 72.1)), 'flightLimit');
assert.equal(space.obstruction(new Vector3(-38, 0, 3)), 'flightLimit');

const meta = JSON.parse(readFileSync('data/catalogue.js','utf8').split(' = ')[1].trim().slice(0,-1));
for (const [zone, info] of Object.entries(meta)) {
  const campus = zone === 'Campus';
  const packet = (name) => {
    const text = readFileSync('data/' + zone + '/' + name + '.js', 'ascii');
    return gunzipSync(Buffer.from(text.split('"')[1], 'base64'));
  };
  const w = new Controller(zone), sites = packet('sites');
  w.colliders(new Float32Array(sites.buffer, sites.byteOffset + 4, info.boxes * 4));
  if (campus) w.install(packet('paths'), 1);
  const shape = silhouette(Uint8Array.from(packet('outline')).buffer);
  const airspace = new Airspace({campus, w}, shape.attributes.position.array);
  const blocked = [];
  for (let n = 0; n < info.stops.length; n++) {
    w.jump(n);
    const start = w.step(0).slice(0, 5);
    const pad = airspace.launchSite(w.player);
    if (!pad) {
      blocked.push(n + 1);
      continue;
    }
    const f = new Flight(airspace, pad);
    f.look(100, -100);
    assert.equal(f.yaw, pad.yaw);
    for (let i = 0; i < 400; i++) f.update(1/60, 0);
    assert(!f.launching && !airspace.obstruction(f.position));
    assert(f.camera().every(Number.isFinite));
    f.look(55, -120);
    assert.equal(f.pitch, -88);
    f.update(0.15, 1 | boost | up);
    assert.deepEqual(w.step(0).slice(0, 5), start);
  }
  assert(!blocked.includes(campus ? 107 : 21));
  console.log(zone, info.stops.length - blocked.length, 'launch sites. Insufficient clearance at', blocked);
}
