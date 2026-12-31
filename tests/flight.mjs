import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { Vector3 } from 'three/webgpu';
import { silhouette } from '../src/engine/renderer/distance.js';
import { blocksFor } from '../src/engine/renderer/horizon-data.js';
import { Airspace, Flight, handoff } from '../src/simulation/flight.js';
import { boundary } from '../src/simulation/chinatown/scene.js';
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
// The westward extension put the old test point inside Chinatown.
assert.equal(space.obstruction(new Vector3(-38, 0, 3)), undefined);
assert.equal(space.obstruction(new Vector3(boundary.left - 0.1, 0, 3)), 'flightLimit');
assert.equal(space.obstruction(new Vector3(boundary.left + 0.1, 0, 3)), undefined);

// The two walls start in different skyline bins. The second reaches into
// the first bin, where both walls must block the drone at their edges.
const walls = [
  385,1,0, 385,5,0, 385,1,12,
  383,2,0, 390,2,0, 390,2,12,
];
const blocks = blocksFor(walls);
const lazy = new Airspace({ campus: true, w: { sim: { boxes: [] } }, outline: { blocks } }, walls);
lazy.grade = () => 0;
assert.equal(lazy.grid.size, 0);
for (let i = 0; i < 2; i++) {
  assert.equal(lazy.obstruction(new Vector3(384.81, 1.2, 3)), 'obstacle');
  assert.equal(lazy.obstruction(new Vector3(389, 2.19, 3)), 'obstacle');
  assert.equal(lazy.obstruction(new Vector3(389, 2.22, 3)), undefined);
}
// Deliberately interleave the two faces. Both lookup stages must use
// the worker's index buffer, including the second and third corner.
const order = [5, 2, 1, 4, 0, 3];
const indexed = {
  bins: blocks.bins, indices: blocks.indices.map(i => order.indexOf(i)),
};
const shuffled = new Airspace({ campus: true, w: { sim: { boxes: [] } }, outline: { blocks: indexed } },
  order.flatMap(i => walls.slice(3*i,3*i+3)));
shuffled.grade = () => 0;
for (const z of [0.8, 2, 6, 11.2]) for (let x = 382.97; x < 390.3; x += .167) {
  for (let y = .83; y < 5.27; y += .097) {
    const point = new Vector3(x,y,z);
    assert.equal(shuffled.obstruction(point), lazy.obstruction(point));
  }
}
assert.equal(blocks.bins.length, 2);
assert([...lazy.grid.values()].every(faces => new Set(faces).size === faces.length));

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
  const positions = shape.attributes.position.array;
  const flat = new Airspace({campus, w}, positions);
  const airspace = new Airspace({campus, w, outline: { blocks: blocksFor(positions) }}, positions);
  const blocked = [];
  for (let n = 0; n < info.stops.length; n++) {
    w.jump(n);
    const start = w.step(0).slice(0, 5);
    const pad = airspace.launchSite(w.player);
    assert.deepEqual(pad, flat.launchSite(w.player), zone + ' M' + (n + 1));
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

// A roof and a wall exclusive to the worker's city packet. An empty
// near buffer is deliberate. Retain both on the synchronous path too.
{
  const positions = new Float32Array([12,35,27, 12,42,27, 18,35,27, 12,35,9]);
  const ids = new Uint32Array([0,1,2, 0,3,1]);
  for (const source of [
    {outline: {city: {positions, ids}}},
    {background: {mesh: {geometry: {attributes: {position: {array: positions}}, index: {array: ids}}}}},
  ]) {
    const regional = new Airspace({campus:true, w:{sim:{boxes:[]}}, ...source}, []);
    assert.equal(regional.obstruction(new Vector3(13,36,27.17)), 'obstacle');
    assert.equal(regional.obstruction(new Vector3(12.19,36,19)), 'obstacle');
    assert.equal(regional.obstruction(new Vector3(13,36,27.33)), undefined);
    assert.equal(regional.obstruction(new Vector3(17,41,27)), undefined);
  }
}
