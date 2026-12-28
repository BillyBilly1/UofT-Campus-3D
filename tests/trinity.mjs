import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import assert from 'node:assert/strict';
import { Controller } from '../src/simulation/controller.js';
import { ground, authored } from '../src/simulation/campus/trail-grade.js';
import {
  centre,
  stair,
  count,
  tread,
  rise,
  descent,
  northStair,
  northTreads,
  trinityLevel,
  quadPivot,
  quadLeaf,
  dining,
  diningToe,
} from '../src/simulation/campus/trinity.js';
import { firstTrinity, firstQuad } from '../src/simulation/campus/traffic.js';

const data = (k) =>
  gunzipSync(Buffer.from(readFileSync('data/Campus/' + k + '.js', 'ascii').split('"')[1], 'base64'));
const w = new Controller('Campus'),
  boxes = data('sites');
w.colliders(new Float32Array(boxes.buffer, boxes.byteOffset + 4, boxes.readUInt32LE() * 4));
for (const k of ['paths', 'guide']) w.install(data(k), +(k === 'paths'));
const step = (dt = 0, keys = 0) => Array.from(w.step(dt, keys, 0));
function walk(x, y) {
  let state = step();
  for (let i = 0; i < 630; i++) {
    const d = Math.hypot(x - state[0], y - state[1]);
    if (d < 0.069) return state;
    const [a, b, z, yaw] = state;
    w.look((Math.atan2(y - b, x - a) * 180) / Math.PI - yaw, 0);
    state = step(Math.min(0.059, d / 1.68), 1);
    assert(Math.abs(state[2] - z) < 0.218, 'vertical discontinuity at ' + state.slice(0, 3));
  }
  throw Error('blocked toward ' + [x, y] + ' from ' + state.slice(0, 3));
}
const go = (n) => assert.equal(w.jump(n - 1), 1);
function doors(open, first = firstTrinity) {
  for (const i of [first, first + 1]) {
    const mat = w.matrices().slice(i * 16, (i + 1) * 16);
    const cos = mat[0];
    assert(open ? cos < 0.1 : cos > 0.999, 'Trinity leaf ' + i + ' cosine ' + cos);
    if (first === firstQuad) {
      const { x, y } = quadPivot;
      const jamb = x + quadLeaf * (i === first ? -1 : 1);
      assert(
        Math.hypot(mat[0] * jamb + mat[4] * y + mat[12] - jamb, mat[1] * jamb + mat[5] * y + mat[13] - y) < 0.001,
      );
      const tip = mat[1] * x + mat[5] * y + mat[13];
      assert(Math.abs(tip - y - (open ? quadLeaf : 0)) < 0.01);
    }
  }
}
function settle() {
  for (let i = 0; i < 32; i++) step(0.095);
}
for (const stop of [122, 123, 124, 125]) {
  go(stop);
  console.log(stop, step().slice(0, 3));
}
for (const s of [-1, 1]) {
  go(122);
  settle();
  doors(false);
  const x = centre + s * 0.481;
  const start = walk(x, stair - 0.35);
  const up = walk(x, stair + count * tread + 0.41);
  assert(Math.abs(up[2] - start[2] - count * rise) < 0.09, 'rise ' + [start[2], up[2]]);
  for (let j = 0; j < count; j++) {
    const y = stair + tread * (j + 0.5);
    assert.equal(ground(x, y), authored);
    assert(Math.abs(trinityLevel(x, y) - 0.176 - rise * (j + 1)) < 1e-5);
  }
  walk(x, 270.06);
  doors(true);
  doors(false, firstQuad);
  walk(x, 275.311);
  const down = walk(x, descent + count * tread + 0.51);
  assert(Math.abs(down[2] - start[2]) < 0.08);
  walk(x, quadPivot.y - 0.41);
  doors(true, firstQuad);
  doors(false);
  walk(x, 296.12);
  settle();
  doors(false);
  doors(false, firstQuad);
  walk(x, quadPivot.y + 1.22);
  doors(true, firstQuad);
  walk(x, 273.7);
  doors(true);
  doors(false, firstQuad);
  walk(x, 245.92);
  console.log('Trinity round trip', s, start[2], up[2], down[2]);
}
go(122);
for (const y of [296, 247]) {
  assert(w.plan(centre, y) > 1);
  w.follow();
  for (let j = 0; j < 1340 && step()[7]; j++) step(0.074, 256);
  const [x, b] = step();
  console.log('guide', x, b);
  assert(Math.hypot(x - centre, b - y) < 0.66);
}
go(124);
walk(718, 326);
walk(747, 326);
walk(718, 326);
console.log('East arch return passed');
go(124);
const nx = northStair.x;
const start = walk(nx, northStair.foot - 0.246);
for (let i = 0; i < northTreads.length; i++) {
  const p = walk(nx, northTreads[i] + 0.165);
  assert(Math.abs(p[2] - start[2] - northStair.rise * (i + 1)) < 0.095, 'north tread ' + i);
}
walk(nx, 342.139);
walk(nx, 336);
console.log('North stair return passed');
go(124);
walk(711.2, 329.1);
walk(700.1, 329.1);
walk(696.589, 331.12);
walk(696.589, 334.803);
walk(693.881, 334.803);
walk(693.37, 341.961);
walk(690.217, 341.961);
walk(690.217, 360.7);
walk(690.217, 341.961);
console.log('Northwest passage return passed');

// The north flight now has a solid return across the former diagonal.
// Check the route round its foot as well as the two ways onto the terrace.
for (const [entry,exit] of [[dining.south,dining.north],[dining.north,dining.south]]) {
  const x=diningToe+.91;
  assert(w.land({x,y:entry,yaw:180,pitch:0},1.655));
  const before=step();
  for(let i=0;i<dining.count;i++){
    const point=walk(diningToe-(i+.5)*dining.run,entry);
    assert(Math.abs(point[2]-(dining.foot+dining.rise*(i+1)+1.655))<.112,'Strachan step '+i);
  }
  walk(693.193,entry);
  walk(693.193,exit);
  const after=walk(x,exit);
  assert(Math.abs(before[2]-after[2])<.11);
  console.log('Strachan terrace',entry,exit,'via both flights');
}
go(124);
for (const [x,y] of [[690.217,359.14],[717.2,328.8]]) {
  assert(w.plan(x,y)>1,'no route through northwest passage');
  w.follow();
  for(let j=0;j<1350&&step()[7];j++)step(.071,256);
  const p=step();
  assert(Math.hypot(x-p[0],y-p[1])<.72,'northwest route ended at '+p.slice(0,3));
  console.log('Northwest guide',p.slice(0,3));
}
