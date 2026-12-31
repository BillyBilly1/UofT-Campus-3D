// Exercise the same controller state consumed by View.draw with real ground
// and collision packets. Frame schedules are simulated, not GPU benchmarks.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { Controller } from '../src/simulation/controller.js';
import { surface } from '../src/simulation/campus/grade.js';
import { surface as curb } from '../src/simulation/chinatown/scene.js';

const schedules = [15, 24, 30, 48, 60, 90, 120, 144, 240].map(hz => [1 / hz]);
schedules.push([1 / 120, 0.0333, 0.0334, 1 / 60, 1 / 24, 0.11, 1 / 144]);
const near = (a, b, tolerance = 1e-8) => assert(Math.abs(a - b) < tolerance, `${a} vs ${b}`);

for (const zone of ['Campus', 'Chinatown']) {
  const w = new Controller(zone);
  const ground = w.campus ? surface : curb;
  const packet = key => gunzipSync(Buffer.from(readFileSync(`data/${zone}/${key}.js`, 'ascii').split('"')[1], 'base64'));
  const sites = packet('sites');
  w.colliders(new Float32Array(sites.buffer, sites.byteOffset + 4, sites.readUInt32LE() * 4));
  if (w.campus) w.install(packet('paths'), 1);

  // The default viewpoint in both districts has its own standing height.
  // Starting to walk must not silently switch to the generic eye height.
  assert(w.jump(w.campus ? 106 : 20));
  const [x0, y0, z0, yaw0, pitch0] = w.step();
  for (let i = 1; i <= 60; i++) {
    const [x, y, z, yaw, pitch] = w.step(1 / 60, 1);
    near(z, z0, 0.0007);
    near(Math.hypot(x - x0, y - y0), i * 1.68 / 60);
    near(yaw, yaw0);
    near(pitch, pitch0);
  }
  for (const crouch of [true, false]) {
    w.mode(4);
    for (let i = 0; i < 60; i++) w.step(1 / 60);
    const [x, y, z, , pitch] = w.step();
    near(z, crouch ? ground(x, y) + 0.423 : z0);
    if (!crouch) near(pitch, pitch0);
  }
  assert(w.jump(w.campus ? 15 : 19));
  const low = w.step(0, 0, true)[2];
  near(w.step(0.15, 0, true)[2], low);
  const [sx, sy, first] = w.step(1 / 60, 1, true);
  assert(first > low && first - low < 0.025);
  for (let i = 0; i < 60; i++) w.step(1 / 60, 0, true);
  near(w.step(0, 0, true)[2], ground(sx, sy) + 1.655);

  let worst = 0;
  for (const schedule of schedules) for (const fast of [0, 256]) {
    // The far end of campus magnifies position rounding at high refresh.
    const [x, y] = w.campus ? [1570, 638] : [25, 2.73];
    const speed = fast ? 30 / 3.6 : 1.68;
    w.player.jump({ x, y, yaw: 0, pitch: 0 });
    const base = w.step(0, 0, true)[2];
    let min = base, max = base, t = 0;
    for (let i = 0; t < 3 - 1e-9; i++) {
      const dt = Math.min(3 - t, schedule[i % schedule.length]);
      const [u, v, z] = w.step(dt, fast | 1, true);
      t += dt;
      near(u, x + t * speed);
      near(v, y);
      near(ground(u, v), ground(x, y));
      near(w.player.z, base);
      min = Math.min(min, z);
      max = Math.max(max, z);
    }
    // A stride is still perceptible. At 1080p the full excursion of a
    // feature two metres away is less than 0.6 px at the normal zoom.
    assert(max > base + 0.0003 && min < base - 0.0003);
    worst = Math.max(worst, (max - min) * 1080 * 1.49 / 4);
    assert(worst < 0.6, `projected shake ${worst}px`);
    for (let i = 0; i < 12; i++) {
      const [u, v, z] = w.step(1 / 120, 0, true);
      near(u, x + 3 * speed);
      near(v, y);
      if (i >= 6) near(z, base);
    }

    // One second of W + left. Test every delivered pose against the
    // analytical arc, including variable frames that straddle a substep.
    const [a, b] = w.campus ? [642, -89] : [25, -5];
    w.player.jump({ x: a, y: b, yaw: 0, pitch: 0 });
    const omega = 95 * Math.PI / 180, radius = speed / omega;
    t = 0;
    for (let i = 0; t < 1 - 1e-9; i++) {
      const dt = Math.min(1 - t, schedule[i % schedule.length]);
      const [u, v, , yaw] = w.step(dt, fast | 17, true);
      t += dt;
      near(u, a + radius * Math.sin(omega * t));
      near(v, b + radius * (1 - Math.cos(omega * t)));
      near(yaw, t * 95);
    }
    w.look(-2.243, 3.129);
    const pose = w.step(0, 0, true);
    near(pose[3], 95 - 2.243);
    near(pose[4], 3.129);
  }

  // A held movement key against a thin barrier cannot generate footsteps.
  const [x, y] = w.campus ? [642, -89] : [25, 2.73];
  w.player.jump({ x, y, yaw: 0, pitch: 0 });
  w.sim.boxes.push({ left: x + 1, right: x + 1.01, bottom: y - 1, top: y + 1 });
  for (let i = 0; i < 5; i++) w.step(0.15, 257, true);
  const rest = w.step(0.15, 257, true).slice(0, 5);
  assert(rest[0] > x && rest[0] < x + 1);
  near(rest[2], ground(rest[0], y) + 1.655);
  for (let i = 0; i < 10; i++) assert.deepEqual(w.step(0.15, 257, true).slice(0, 5), rest);
  w.sim.boxes.pop();
  console.log(zone, schedules.length, 'schedules at both speeds, peak-to-peak at 2 m', worst.toFixed(3), 'px');
}
