// Run after both zones have been rebuilt. Read the actual game barriers
// rather than independently inserting fixtures at the expected positions.
import assert from 'node:assert/strict';
import { load } from './access-audit.mjs';
import { bodyRadius } from '../src/simulation/barriers.js';
import { east, north } from '../src/simulation/spadina-origin.js';
import { beverleyDoors } from '../src/world/campus/spadina-link/beverley-plan.js';
import { peterDoors } from '../src/world/chinatown/spadina-south/peter20-plan.js';

const { pass } = load('Campus');
const failures = [];
function stop(name, clear, distance) {
  if (!clear(distance + 0.002)) failures.push(name + ' stops early');
  if (clear(distance - 0.002)) failures.push(name + ' enters the door');
  if (clear(-0.43)) failures.push(name + ' admits an interior map target');
}
const glazed = new Set(['140885/150', '141273/177', '140932/69', '141233/64']);
assert.equal(beverleyDoors.length, 65);
for (const { id, no, s, at, d } of beverleyDoors) {
  const key = id + '/' + no;
  // Probe the right-hand raised panel clear of the handle, or the
  // centre stile of a double glazed door. No reliance on leaf profiles.
  const face = glazed.has(key) ? 0.082 : 0.096;
  const offset = glazed.has(key) ? 0 : 0.133;
  stop(key, (u) => pass(...at(s + offset, d - u)), bodyRadius + face);
  if (key === '141011/157') {
    // This path previously ran into a trunk overlapping the railing.
    for (let i = 0; i <= 100; i++)
      assert(pass(...at(s - 0.2722, -1.55 + 0.0155 * i)), '157 access obstructed');
  }
  if (key === '140928/186') {
    // The square collar projects 50 mm past the shaft. Aim a glancing
    // disc at its front inner corner from either side of this stair.
    const along = 0.417 + Math.sqrt(bodyRadius ** 2 - (1.207 - 0.269 - 0.72) ** 2);
    for (const lateral of [-0.72, 0.72])
      stop(key + ' collar ' + lateral, (u) => pass(...at(s + lateral, d - u)), along + d);
  }
}
assert.equal(Object.keys(peterDoors).length, 7);
for (const { no, s, c, x, y, w } of Object.values(peterDoors)) {
  const clear = (u, lateral = 0) => pass(east + x + s * u + c * lateral, north + y - c * u + s * lateral);
  // At 129 the two grips are now 342 mm apart. A centre approach
  // contacts the 104 mm astragal first. Probe both seven-sided pulls
  // independently, including the transition back to the stile.
  if (no === '129') {
    stop(no, clear, bodyRadius + 0.104);
    for (const sign of [-1, 1]) {
      const x = sign * 0.171;
      for (const l of [x, sign * 0.05, sign * 0.1, sign * 0.23]) {
        const offsets = [];
        for (let i = 0; i < 7; i++) {
          const angle = i * 2 * Math.PI / 7;
          const dx = x + 0.022 * Math.cos(angle) - l;
          offsets.push(0.119 - 0.022 * Math.sin(angle) + Math.sqrt(bodyRadius ** 2 - dx ** 2));
        }
        const plate = Math.max(x - 0.025 - l, 0, l - x - 0.026);
        offsets.push(0.127 + Math.sqrt(bodyRadius ** 2 - plate ** 2));
        stop(no + ' grip ' + l, (u) => clear(u, l), Math.max(...offsets));
      }
    }
  } else stop(no, clear, bodyRadius + (no === '373' ? 0.073 : 0.063));
  if (no === '129' || no === '137')
    for (let i = -10; i <= 10; i++)
      for (const u of [-0.43, -0.8, -1.5, -3.6])
        if (clear(u, i * (w / 2 - bodyRadius) / 10)) failures.push(no + ' leaked behind glass at ' + [i, u]);
}
assert.deepEqual(failures, []);
console.log('72 door stops, 8 pull approaches, both George Brown House collars, 157 approach and 168 interior targets checked.');
