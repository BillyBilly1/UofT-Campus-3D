import assert from 'node:assert/strict';
import { Controller } from '../src/simulation/controller.js';
import { east, north } from '../src/simulation/spadina-origin.js';
import { Consist } from '../src/simulation/campus/articulation.js';
import { westbound } from '../src/simulation/campus/rail506.js';
import { blocked } from '../src/simulation/campus/scene.js';
import { noseX, centreY, length } from '../src/simulation/chinatown/traffic.js';

// No packed city is needed. These locations lie in the core playable
// footprint, including the curve and the translated Dundas car.
const c = new Controller('Campus');
const { traffic: t, market } = c.sim;
const pose = ({x, y}) => ({ x, y, yaw: -90, pitch: 0 });
let cases = 0;
function land(route, center) {
  const label = route + ' at ' + center.x + ', ' + center.y;
  assert.equal(c.land(pose(center), 1.655), 1, label);
  const p = c.player.p;
  assert.ok(!blocked(p.x, p.y, c.sim.boxes), label);
  assert.ok(Math.hypot(p.x - center.x, p.y - center.y) <= 2.700001, label);
  for (const b of c.sim.boxes.slice(c.sim.fixed)) {
    const dx = Math.max(0, b.left - p.x, p.x - b.right);
    const dy = Math.max(0, b.bottom - p.y, p.y - b.top);
    assert.ok(Math.hypot(dx, dy) >= .52, label);
  }
  cases++;
}
for (let s = 108; s < 300; s += 6) {
  t.rail = s;
  t.transforms[1].t.y = -s;
  t.dwell = 0;
  land(510, new Consist(s).body[2].along(length / 2));
}
for (const x of [255, 331, 427, 533]) {
  t.carltonX = x;
  land(506, westbound(x).body[2].along(length / 2));
}
for (const s of [0, 29, 49, 73]) {
  const tram = market.traffic;
  tram.rail = s;
  tram.transforms[1].t.x = -s;
  tram.dwell = 0;
  land(505, { x: east + noseX - s + length / 2, y: north + centreY });
}

// A clear stop is unchanged. Neither a preset nor a free map click
// may search through a fixed barrier, even if the target is in a car.
const free = pose({x: 212.74, y: -958.66});
assert.equal(c.land(free, 1.655, true), 1);
assert.deepEqual(pose(c.player.p), free);
const here = pose(new Consist(t.rail).body[2].along(length / 2));
c.colliders([here.x - .12, here.y - .12, here.x + .12, here.y + .12,
             free.x - .12, free.y - .12, free.x + .12, free.y + .12]);
for (const p of [here, free]) {
  for (const preset of [false, true]) {
    assert.equal(c.land(p, 1.655, preset), 0);
    assert.deepEqual(pose(c.player.p), free);
  }
}
console.log('Traffic landing OK', { cases, wallChecks: 4 });
