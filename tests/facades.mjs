// Geometry of the new one-off facades plus navigation in the distributed game.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { scene } from '../src/engine/geometry/context.js';
import { supply } from '../src/engine/geometry/input.js';
import { Controller } from '../src/simulation/controller.js';
import { bahenStair as stair } from '../src/simulation/campus/bahen.js';
import { grade } from '../src/simulation/campus/paths.js';
import { projects, selectProject, surveyedBuildings } from '../src/world/campus/buildings/survey/buildings.js';
import { districtProjects } from '../src/world/campus/buildings/survey/streets.js';
import { frontageIndex } from '../src/world/campus/buildings/trail-frontage.js';
import { activePlans, mass, survey } from '../src/world/campus/buildings/context.js';
import { Exposure } from '../src/world/campus/buildings/context-skin.js';
import { bahen } from '../src/world/campus/buildings/bahen.js';
import { readPacket } from '../tools/read-packet.js';

import { beginDistrict } from '../src/world/campus/core/district.js';
// The Margaret Addison service court uses the campus parked fleet.
for (const file of ['type.mesh', 'autos.mesh', 'Campus/context.txt', 'Campus/materials.txt', 'Campus/pbr/layers.tsv'])
  supply(file, readFileSync('assets/' + file));
beginDistrict();
const w = JSON.parse(readFileSync('assets/Campus/survey/facades.json'))
  .map((r) => r.map(Math.fround))
  .filter(selectProject);
const ids = projects.flatMap((p) => p[2]);
assert.equal(ids.length, new Set(ids).size);
const stats = [];
function check(name, start, end) {
  let glass = 0,
    top = 0;
  for (let i = start; i < end; i += 3) {
    const a = scene.v[i],
      b = scene.v[i + 1],
      c = scene.v[i + 2];
    const area = b.p.sub(a.p).cross(c.p.sub(a.p)).len();
    assert(Number.isFinite(area) && area > 1e-9, name + ' invalid area at ' + i);
    assert(Math.abs(a.n.len() - 1) < 0.0001, name + ' normal at ' + i);
    if ([-6, -7, -8].includes(a.gloss)) glass++;
    top = Math.max(top, a.p.z, b.p.z, c.p.z);
  }
  assert(glass > 0, name + ' missing glazing');
  stats.push({ name: name.split(' /')[0], triangles: (end - start) / 3, glass, top: top.toFixed(2) });
  return top;
}
surveyedBuildings(w, frontageIndex(w));
assert.deepEqual(
  scene.groups.map((g) => g[0]),
  projects.map((p) => p[0]),
);
for (const [i, [name, start]] of scene.groups.entries()) check(name, start, scene.groups[i + 1]?.[1] ?? scene.v.length);
survey();
const active = activePlans(),
  sun = new Exposure(active);
for (const [name, , parts] of [...districtProjects, ['Bahen Centre', null, [138719, 138723, 138724, 138725]]]) {
  let count = 0;
  scene.v.length = 0;
  for (const p of active.filter((plan) => parts.includes(plan.id))) {
    mass(p, active, sun, (kind) => {
      assert.equal(kind, 'exposed', name + ' fell back to ' + kind);
      count++;
    });
  }
  assert(count > 0, name);
  if (name === 'Bahen Centre') {
    const start = scene.v.length;
    bahen();
    // Transparent door leaves, with a second row at the rear of the vestibule.
    for (const x of [0.08, 3.72])
      for (let i = 0; i < 5; i++) {
        let found = false;
        const y = stair.y - 2.96 + i * 1.07;
        for (let j = start; j < scene.v.length; j++) {
          const v = scene.v[j],
            p = v.p;
          if (
            v.gloss === -6 &&
            Math.abs(p.x - (stair.x - x)) < 0.11 &&
            p.y >= y - 0.001 &&
            p.y <= y + 1.071 &&
            p.z < 3.22
          )
            found = true;
        }
        assert(found, 'Bahen door ' + i + ' row ' + x);
      }
  }
  const top = check(name, 0, scene.v.length);
  if (name.startsWith('Knox')) assert(top > 27);
  if (name.startsWith('Central Steam')) assert(top > 65);
}
console.table(stats);
const read = (key) =>
  readPacket(Buffer.from(readFileSync('data/Campus/' + key + '.js', 'ascii').split('"')[1], 'base64'));
const sim = new Controller('Campus'),
  data = read('sites');
sim.colliders(new Float32Array(data.buffer, data.byteOffset + 4, data.readUInt32LE() * 4));
sim.install(read('paths'), 1);
sim.install(read('guide'), 0);
const step = (dt = 0, keys = 0) => Array.from(sim.step(dt, keys, 0));
const { x, y, run } = stair;
for (let u = 0.01; u < run - 0.03; u += 0.03) assert(grade(x + u, y) >= grade(x + u + 0.03, y));
for (const stop of [61, 74]) {
  assert(sim.jump(stop - 1));
  assert(sim.plan(x + 0.74, y) > 1);
  sim.follow();
  for (let i = 0; i < 900 && step()[7]; i++) step(0.06, 256);
  const p = step();
  assert(!p[7] && Math.hypot(p[0] - x - 0.74, p[1] - y) < 0.7, 'M' + stop + ' landing');
  sim.look(180 - p[3], 0);
  for (let i = 0; i < 30; i++) step(0.06, 1);
  const door = step();
  assert(door[0] > x && door[0] < x + 0.79 && Math.abs(door[2] - 2.456) < 0.06, 'M' + stop + ' door');
  for (let i = 0; i < 90; i++) step(0.06, 2);
  const back = step();
  assert(back[0] > x + run + 0.4 && back[2] < 1.99, 'M' + stop + ' return');
  console.log('M' + stop, 'door and return', door.slice(0, 3), back.slice(0, 3));
}
assert(sim.jump(153));
