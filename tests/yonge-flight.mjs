// Fly the corridor with the same steering, acceleration and obstacles as
// an FPV run. The only initial value is a pad at ground level on the axis.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { Vector3 } from 'three/webgpu';
import { Flight, Airspace } from '../src/simulation/flight.js';
import { silhouette } from '../src/engine/renderer/distance.js';
import { profile, roadHeight } from '../src/simulation/campus/yonge-profile.js';
import { load } from './access-audit.mjs';
const { sim: w } = load('Campus');
const outline = gunzipSync(Buffer.from(readFileSync('data/Campus/outline.js', 'ascii').split('"')[1], 'base64'));
const geometry = silhouette(Uint8Array.from(outline).buffer);
const space = new Airspace({ campus: true, w }, geometry.attributes.position.array);
const dt = 1 / 45;
for (const dir of [-1, 1]) {
  const [a, b] = dir === -1 ? [1986, -1443.39] : [-1443.39, 1986];
  const f = new Flight(space, { pad: new Vector3(profile(a)[0], a, roadHeight(a)), yaw: 90 * dir });
  let length = 0,
    max = 0,
    cross = 0,
    frames = 0;
  const prev = new Vector3();
  function move(mask) {
    prev.copy(f.position);
    f.update(dt, mask);
    assert(!f.warning, 'flight blocked at ' + f.position.toArray());
    assert(++frames < 11000, 'failed to arrive');
    assert(f.speed <= 88.00001);
    if (!f.launching) length += prev.distanceTo(f.position);
    max = Math.max(max, f.speed);
  }
  while (f.launching) move(0);
  while (f.position.z < 20) move(512);
  for (let k = 0; k < 39; k++) move(0);
  while (dir * (b - f.position.y) > 0) {
    const { x, y } = f.position;
    cross = Math.max(cross, Math.abs(profile(y)[0] - x));
    const yaw = (Math.atan2(14 * dir, profile(y + 14 * dir)[0] - x) * 180) / Math.PI;
    f.look(yaw - f.yaw, 0);
    move(257);
  }
  assert(cross < 3);
  console.log(dir < 0 ? 'south' : 'north', { length, max, cross, frames, altitude: f.position.z });
}
