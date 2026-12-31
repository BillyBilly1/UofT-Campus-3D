import assert from 'node:assert/strict';
import { Traffic, trafficCars, length } from '../src/simulation/campus/traffic.js';
import { Traffic as Market, noseX, centreY } from '../src/simulation/chinatown/traffic.js';
import { carDir, carY, northFleet } from '../src/simulation/campus/mobility.js';
import { roadPose, Consist } from '../src/simulation/campus/articulation.js';
import { westbound } from '../src/simulation/campus/rail506.js';
import { Controller } from '../src/simulation/controller.js';
import { bodyRadius, collides } from '../src/simulation/barriers.js';
import { V } from '../src/engine/geometry/math.js';

const boxes = [], errors = [];
let cases = 0, samples = 0;
const away = new V(1900, -1400);
const distance = (p, b) => Math.hypot(Math.max(0, b.left - p.x, p.x - b.right),
                                     Math.max(0, b.bottom - p.y, p.y - b.top));

function scenario(dt, route, i, start, target, mode = 'stop', offset = 0) {
  const market = route === 505 || route === 'Dundas';
  const t = market ? new Market() : new Traffic();
  const inside = mode === 'restore', wrap = mode === 'wrap';
  // At the end of the campus collider list: two 5-section trams, each
  // section in five boxes, then three boxes per car. Check the actual
  // walking hull independently of the proposed motion.
  const cars = 3 * trafficCars;
  let p, station, at, count;
  if (route === 510) {
    t.rail = start;
    t.transforms[1].t.y = -start;
    t.dwell = 0;
    t.tramSpeed = 8;
    p = new Consist(target).body[inside ? 2 : 0].along(inside ? length / 2 : 0, offset);
    station = () => t.railDistance();
    at = -cars - 50;
    count = 25;
  } else if (route === 506) {
    t.carltonX = start;
    t.carltonSpeed = 8;
    p = westbound(target).body[inside ? 2 : 0].along(inside ? length / 2 : 0);
    station = () => t.carltonX;
    at = -cars - 25;
    count = 25;
  } else if (route === 505) {
    t.rail = start;
    t.transforms[1].t.x = -start;
    t.dwell = 0;
    t.tramSpeed = 5.76;
    p = new V(target, centreY, 0);
    station = () => t.transforms[1].t.x + noseX;
    at = 0;
    count = 1;
  } else if (route === 'Dundas') {
    const origin = -24 + 86 * i;
    t.travel[i] = start - origin;
    t.transforms[i + 2].t.x = t.travel[i];
    p = new V(target, -7.04, 0);
    station = () => t.transforms[i + 2].t.x + origin;
    at = i + 1;
    count = 1;
  } else {
    t.travel[i] = carDir(i) * (start - carY(i));
    t.transforms[2 + i].t.x = t.travel[i];
    t.speed[i] = 8;
    p = roadPose(i, target).p;
    station = () => t.vehicleY(i);
    at = -cars + 3 * i;
    count = 3;
  }
  t.seconds = market ? 5 : 31;
  const advance = eye => {
    t.seconds += dt;
    t.vehicles(dt, eye);
  };
  const free = () => {
    t.colliders(boxes, 0);
    const j = at < 0 ? boxes.length + at : at;
    ++samples;
    for (let k = j; k < j + count; k++) {
      if (distance(p, boxes[k]) < bodyRadius - 1e-8) return false;
    }
    return true;
  };
  const fail = issue => errors.push({ issue, route, i, mode, dt, start, target, offset, x: p.x, y: p.y });
  cases++;
  if (free() === inside) return fail('invalid initial pose');
  let clear = !inside;
  const seconds = wrap ? .4 : inside ? 6 : 3.6;
  for (let n = 0; n * dt < seconds; n++) {
    advance(p);
    const valid = free();
    if (clear && !valid) return fail('body hit');
    clear = valid;
  }
  if (!clear) return fail('trapped after restore');
  if (wrap) {
    const before = station();
    for (let n = 0; n * dt < 1; n++) advance(away);
    if (Math.abs(station() - before) < 20) fail('did not resume loop');
  }
}

for (const dt of [1 / 120, 1 / 60, 1 / 30, .05]) {
  const run = (...args) => scenario(dt, ...args);
  for (const s of [122, 147, 175, 205, 226, 250, 275, 297]) {
    for (const shift of [0, -1.65, 1.65]) run(510, 0, s - 11, s, 'stop', shift);
  }
  for (const s of [32, 49, 255, 331, 427, 533, 650, 754]) run(506, 0, s + 11, s);
  for (const x of [-46, -29, -3, 19, 42, 75, 93]) run(505, 0, noseX - x - 7, x);
  run(505, 0, 169.98, 222, 'wrap');
  run(510, 0, 299.98, -194, 'wrap');
  run(506, 0, -122.96, 866, 'wrap');
  run(505, 0, 49, noseX - 49 + length / 2, 'restore');
  run(510, 0, 166, 166, 'restore');
  run(506, 0, 275, 275, 'restore');
  for (let i = 0; i < 3; i++) {
    run('Dundas', i, 29, 39);
    run('Dundas', i, 215.98, -41, 'wrap');
    run('Dundas', i, 36, 36, 'restore');
  }
  for (let i = 0; i < trafficCars; i++) {
    const targets = i < 3 ? [-118, -146, -176, -210, -245] : i < 5 ? [-52, 62] :
      i < northFleet ? [37, 248, 423, 653] : [-501, -204, 432, 966, 1420];
    const dir = carDir(i);
    for (const s of targets) run('car', i, s - dir * 12, s);
    const [l, r] = i < 3 ? [-277, 198] : i < 5 ? [-117, 225] : i < northFleet ? [-58, 823] : [-639, 1727];
    run('car', i, dir > 0 ? r - .02 : l + .02, dir > 0 ? l + .03 : r - .03, 'wrap');
    run('car', i, targets[0], targets[0], 'restore');
  }
}
console.log('Traffic clearance', { cases, samples, failures: errors.length });
assert.deepEqual(errors, []);


// The real controller subdivides a long frame before advancing the
// player. Run toward both sides of the bend at full sprint.
let crossings = 0;
for (const dt of [1 / 120, 1 / 60, 1 / 30, .05]) {
  for (const [s, sign] of [[147, -1], [205, 1], [250, -1], [297, 1]]) {
    const c = new Controller('Campus'), t = c.sim.traffic;
    t.seconds = 31;
    t.rail = s - 6;
    t.transforms[1].t.y = -t.rail;
    t.dwell = 0;
    t.tramSpeed = 8;
    const f = new Consist(s).body[0], start = f.along(0, sign * 4.1);
    const yaw = Math.atan2(-sign * f.x.y, -sign * f.x.x) * 180 / Math.PI;
    assert.equal(c.land({ x: start.x, y: start.y, yaw, pitch: 0 }, 1.655), 1);
    for (let j = 0; j * dt < 1.8; j++) {
      c.step(dt, 257);
      const {x, y} = c.player.p;
      assert.ok(!collides(x, y, c.sim.boxes), JSON.stringify({s, sign, dt, j, x, y}));
    }
    assert.ok(Math.hypot(c.player.p.x - start.x, c.player.p.y - start.y) > 6);
    crossings++;
  }
}
console.log('Traffic sprint OK', { crossings });
