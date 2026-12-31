// Walk along the chamfer, then into both closed-door vestibules.
// Use the packed obstacles and the ordinary player controller.
import { Controller } from '../src/simulation/controller.js';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import assert from 'node:assert/strict';

const sites = gunzipSync(Buffer.from(readFileSync('data/Chinatown/sites.js', 'ascii').split('"')[1], 'base64'));
const w = new Controller('Chinatown');
w.colliders(new Float32Array(sites.buffer, sites.byteOffset + 4, sites.readInt32LE() * 4));
w.player.jump({ x: -30, y: 4, yaw: 0, pitch: 0 }, 1.625);
const path = [
  [-28.37, 4.106],
  [-27, 5.18],
  [-25.46, 6.75],
  [-24.35, 7.84],
  [-24.33, 12.74],
  [-25.3, 12.74],
  [-24.24, 12.74],
  [-24.32, 15.56],
  [-25.31, 15.56],
  [-24.153, 15.56],
  [-24.2, 21],
];
for (const [x, y] of path) {
  for (let i = 0; i < 99; i++) {
    const [u, v, h, yaw] = w.step(0, 0, 0);
    const dx = x - u,
      dy = y - v;
    if (Math.hypot(dx, dy) < 0.072) {
      console.log('Reached', x, y, 'at', u, v, h);
      break;
    }
    assert(i < 98, 'Blocked before ' + [x, y] + ' at ' + [u, v, h]);
    w.look((Math.atan2(dy, dx) * 180) / Math.PI - yaw, 0);
    w.step(Math.min(0.054, Math.hypot(dx, dy) / 1.675), 1, 0);
  }
  if (x < -25 && y > 11) {
    const yaw = w.step(0, 0, 0)[3];
    w.look(180 - yaw, 0);
    for (let n = 0; n < 30; n++) w.step(0.05, 1, 0);
    const [u, v] = w.step(0, 0, 0);
    assert(u > -25.76 && u < -25.2, 'Door missing or false wall at ' + [u, v]);
    console.log('Closed door at', u, v);
  }
}
