import { firstEntry, firstCollege, firstVisitors } from '../src/simulation/campus/traffic.js';
import { Controller } from '../src/simulation/controller.js';
// Verify the actual offline packets (including the controller), without a browser.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { gunzipSync } from 'node:zlib';
const meta = JSON.parse(readFileSync('data/catalogue.js', 'utf8').trim().split(' = ')[1].slice(0, -1));
assert.equal(typeof meta.Campus.npcEnabled, 'boolean');
assert.equal(meta.Campus.npcEnabled, meta.Chinatown.npcEnabled);

async function simulate(name) {
  const district = meta[name];
  if (!district.npcEnabled) {
    assert.deepEqual(district.visitors, []);
    assert.equal(district.joints, district.firstWalker, name + ' has pedestrian joints');
    if (name === 'Chinatown') assert.equal(district.joints, 11, 'unexpected scooter or rider joints');
  }
  const unpack = (key) => {
    const text = readFileSync('data/' + name + '/' + key + '.js', 'ascii');
    return gunzipSync(Buffer.from(text.split('"')[1], 'base64'));
  };
  const w = new Controller(name);
  const sites = unpack('sites');
  assert.equal(sites.readInt32LE(), district.boxes);
  w.colliders(new Float32Array(sites.buffer, sites.byteOffset + 4, district.boxes * 4));
  if (name === 'Campus') {
    for (const key of ['paths', 'guide']) {
      const b = unpack(key);
      w.install(b, +(key === 'paths'));
    }
  }
  const step = (dt = 0, mask = 0) => {
    return Array.from(w.step(dt, mask, 0));
  };
  const jump = (n) => {
    assert.equal(w.jump(n - 1), 1, 'M' + n);
    return step();
  };
  // Use a short tick to measure full speed before reaching the first wall.
  const spawn = name === 'Campus' ? 107 : 21;
  for (const mask of [1, 9]) {
    const [x, y] = jump(spawn);
    const [u, v] = step(1 / 60, mask | 256);
    assert(Math.abs(Math.hypot(u - x, v - y) - 30 / 3.6 / 60) < 0.0001, name + ' sprint speed');
    const [a, b] = step(0.01, mask);
    assert(Math.abs(Math.hypot(a - u, b - v) - 0.0168) < 0.0001, name + ' walk speed');
  }
  jump(spawn);
  const wallY = w.player.p.y + 1;
  w.sim.boxes.push({ left: w.player.p.x - 1, right: w.player.p.x + 1, bottom: wallY, top: wallY + 0.01 });
  w.player.p.yaw = 90;
  const [, stopped] = Array.from(w.step(0.15, 257, true));
  w.sim.boxes.pop();
  assert(stopped > wallY - 1 && stopped < wallY, name + ' sprint through wall');
  let maxOffset = 0;
  for (let n = 1; n <= district.stops.length; n++) {
    const [x, y] = district.stops[n - 1];
    const state = jump(n);
    maxOffset = Math.max(maxOffset, Math.hypot(x - state[0], y - state[1]));
    assert(state.every(Number.isFinite) && maxOffset < 1.82);
    assert(w.matrices().every(Number.isFinite));
  }
  console.log(name, district.stops.length, 'stops, max landing offset', maxOffset.toFixed(3));
  if (name !== 'Campus') return;
  function walk(points) {
    let state = step(),
      maxRise = 0,
      min = 100,
      max = -100;
    for (const [x, y] of points) {
      for (let j = 0; j < 280; j++) {
        const [u, v, h, yaw] = state;
        const distance = Math.hypot(x - u, y - v);
        if (distance < 0.089) break;
        w.look((Math.atan2(y - v, x - u) * 180) / Math.PI - yaw, 0);
        state = step(Math.min(0.09, distance / 1.68), 1);
        maxRise = Math.max(maxRise, Math.abs(h - state[2]));
        max = Math.max(max, state[2]);
        min = Math.min(min, state[2]);
        if (j === 279) throw Error('Cannot reach ' + [x, y] + ' from ' + [u, v]);
      }
    }
    console.log('walk to', points.at(-1), 'eye', min.toFixed(3), max.toFixed(3), 'max change', maxRise.toFixed(3));
    assert(maxRise < 0.17);
  }
  jump(126);
  const bend = [
    [792.5, 264.08],
    [794.4, 264.05],
    [796.51, 265.51],
    [798.16, 267.81],
    [800.71, 269.46],
    [804.43, 270.92],
    [806.58, 271.31],
  ];
  walk([...bend, ...bend.slice().reverse()]);
  jump(129);
  walk([
    [797.05, 619.52],
    [797.05, 628.12],
    [797.05, 638.04],
    [790.4, 638.04],
  ]);
  jump(129);
  const count = w.plan(790.5, 638);
  assert(count > 1 && w.routeLength() < 50, 'Bloor guide');
  const line = w.polyline();
  assert(Math.hypot(line.at(-3) - 790.5, line.at(-2) - 638) < 0.51);
  w.follow();
  for (let i = 0; i < 260 && step()[7]; i++) step(0.11, 256);
  const arrival = step();
  assert(Math.hypot(arrival[0] - 790.5, arrival[1] - 638) < 0.51);
  console.log('Bloor via map', arrival.slice(0, 2));
  for (const [x, dt, speed] of [
    [797, 0.15, 256],
    [797, 1 / 60, 256],
    [797, 0.11, 0],
    [956, 0.15, 256],
  ]) {
    w.mode(1);
    jump(129);
    assert(w.plan(x, 638) > 1);
    w.follow();
    for (let i = 0; i < 90 / dt && step()[7]; i++) step(dt, speed);
    const [u, v] = step();
    assert(Math.hypot(u - x, v - 638) < 0.75, 'crossing to ' + [x, 638] + ' stopped at ' + [u, v]);
  }
  // The legacy western section is reachable. Observe it across two
  // former respawn times and verify every vehicle stays clear of a
  // stationary pedestrian in the road.
  w.mode(1);
  jump(129);
  assert(w.plan(493, 628) > 1);
  w.follow();
  for (let j = 0; j < 750 && step()[7]; j++) step(0.15, 256);
  const [x, y] = step();
  assert(Math.hypot(x - 493, y - 628) < 0.75);
  for (let t = 0; t < 550; t++) {
    step(0.15);
    const transforms = w.matrices();
    for (let car = 9; car < 15; car++) {
      const k = (2 + car) * 16;
      const cx = transforms[k + 12] - 7.04 * transforms[k + 4];
      const cy = transforms[k + 13] - 7.04 * transforms[k + 5];
      assert(Math.hypot(x - cx, y - cy) > 2.5, 'Bloor vehicle overlaps the pedestrian');
    }
  }
  console.log('Bloor normal/fast crossing and western traffic loop');
  jump(123);
  walk([[715.94, 292.1]]);
  jump(141);
  walk([[527.57, -257.7]]);
  jump(43);
  walk([
    [547.3, 185.9],
    [533.5, 185.9],
  ]);
  jump(91);
  walk([[403, -61.13]]);
  jump(102);
  walk([
    [739.3, -190],
    [739.3, -187.13],
  ]);
  const entry = firstEntry * 16;
  function doorCosine() {
    return w.matrices()[entry];
  }
  assert(doorCosine() < 0.1, 'The entrance should open');
  walk([[739.3, -192.9]]);
  for (let n = 0; n < 15; n++) step(0.12);
  assert(doorCosine() > 0.999, 'Both leaves should close');
  console.log('Macleod open, enter, exit, close');
  jump(109);
  assert(w.matrices()[firstCollege * 16] > 0.999, 'UC wood doors at rest');
  walk([
    [641.72, -4],
    [641.72, 1.33],
  ]);
  assert(w.matrices()[firstCollege * 16] < 0.1, 'UC open on entry');
  walk([[641.72, 13.72]]);
  for (let n = 0; n < 30; n++) step(0.12);
  assert(w.matrices()[firstCollege * 16] > 0.999, 'UC doors shut after crossing');
  walk([
    [641.72, 1.67],
    [641.72, -4],
  ]);
  assert(w.matrices()[(firstCollege + 1) * 16] < 0.1, 'UC open on exit');
  walk([[641.72, -12]]);
  for (let n = 0; n < 30; n++) step(0.12);
  assert(w.matrices()[firstCollege * 16] > 0.999, 'UC doors shut after exit');
  console.log('UC double leaves, lobby and return');
  jump(168);
  walk([
    [538.22, -133.22],
    [538.17, -130.23],
    [538.14, -129.01],
  ]);
  assert(w.matrices()[firstVisitors * 16] < 0.1, 'Visitors Centre open on entry');
  walk([
    [538.233, -133.08],
    [538.28, -137.1],
  ]);
  for (let n = 0; n < 30; n++) step(0.12);
  for (const i of [0, 1]) assert(w.matrices()[(firstVisitors + i) * 16] > 0.999, 'Visitors Centre shut after exit');
  console.log('Nona Macdonald doors and vestibule');
  const lamps = district.lights.filter((p) => p[6] === 1 && Math.abs(p[0] - 405) < 2 && Math.abs(p[1] + 78) < 24);
  assert.equal(lamps.length, 4);
  assert(Math.hypot(lamps[2][0] - 405.058, lamps[2][1] + 86.022, lamps[2][2] - 3.856) < 0.01);
  if (district.npcEnabled) {
    assert.deepEqual(
      [1, 2, 4].map((mask) => district.visitors.filter(([, bits]) => bits & mask).length),
      [8, 5, 4],
    );
  }
  jump(103);
  walk([
    [699.81, -176.03],
    [694.5, -175.24],
    [682.48, -176.68],
  ]);
  // The outer door must also be passable to a map-guided visitor.
  jump(102);
  assert(w.plan(739.5, -187.5) > 1);
  w.follow();
  for (let i = 0; i < 210 && step()[7]; i++) step(0.1, 256);
  const lobby = step();
  assert(Math.hypot(lobby[0] - 739.5, lobby[1] + 187.5) < 0.6, 'Macleod route');
  w.mode(2);
  for (let j = 0; j < 680 && step()[6]; j++) step(0.14, 256);
  const end = step();
  console.log('Back Campus guide', end.slice(0, 3));
  assert(end[1] > 198 && !end[6]);
}
for (const name of ['Chinatown', 'Campus']) await simulate(name);
