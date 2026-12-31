// Use the shipped colliders in both surveying frames, including the actual
// triangle-slice mask, rather than testing the source wall list in isolation.
import assert from 'node:assert/strict';
import { load } from './access-audit.mjs';
import { east, north } from '../src/simulation/spadina-origin.js';
import { southRoads, sectionAt } from '../src/simulation/spadina.js';
let samples = 0;
for (const city of ['Campus', 'Chinatown']) {
  const { sim, pass, height } = load(city);
  const dx = city === 'Campus' ? east : 0,
    dy = city === 'Campus' ? north : 0;
  const free = (x, y) => pass(x + dx, y + dy),
    floor = (x, y) => height(x + dx, y + dy);
  // Threshold centre lines measured independently in the completed shops.
  for (const [no, up, down] of [
    [81, 48.112, 45.148],
    [79, 43.289, 40.5065],
    [77, 38.423, 35.502],
    [75, 33.66, 30.666],
  ]) {
    for (const [y, rise] of [
      [up, 0.165],
      [down, -0.176],
    ]) {
      for (const e of [-0.203, 0, 0.203]) {
        let prev = 0.149;
        for (let i = 0; i <= 256; i++) {
          const x = 161.731 + i * 0.0108;
          const z = floor(x, y + e);
          const n = Math.max(0, Math.min(7, 1 + Math.floor((x - 162.64) / 0.267)));
          assert(free(x, y + e), [city, no, x, y + e, 'blocked']);
          assert(Math.abs(z - prev) < 0.18 && Math.abs(z - (0.149 + rise * n)) < 0.011, [
            city,
            no,
            x,
            y + e,
            n,
            z,
          ]);
          prev = z;
          samples++;
        }
        assert(!free(164.728, y + e), [city, no, 'walk through glass']);
      }
      assert(sim.land({ x: dx + 164.343, y: dy + y, floor: floor(164.343, y), yaw: 0, pitch: 0 }), [
        city,
        no,
        'landing',
      ]);
    }
  }
  // Keep the 501 reserved paths clear across the old cut at -215 and
  // the former -232 m wall-mask limit. New shop backs must stay closed.
  const q = southRoads.find((r) => r.name === 'Queen St W');
  for (let x = -271.78; x < -208; x += 0.025) {
    const c = sectionAt(q, x)[0];
    for (const d of [-9.648, -1.54, 1.54, 8.762]) {
      assert(free(x, c + d), [city, 'Queen', x, c + d]);
      assert(Math.abs(floor(x, c + d) - (Math.abs(d) > 7 ? 0.147 : 0.004)) < 0.014, [city, x, c + d, 'grade']);
      samples++;
    }
  }
  for (const [x, y] of [
    [-237, -475],
    [-250, -509],
    [-266, -476],
    [-272.87, -489.62],
  ])
    assert(!free(x, y), [city, x, y, 'open shell']);
  if (city === 'Campus') {
    // The 2017 demolition must leave neither the old wall nor its collider.
    for (let y = 119.19; y < 128.34; y += 0.032) {
      assert(free(190.251, y), [city, 106, y, 'obsolete wall']);
      samples++;
    }
    for (const [x, y] of [
      [83, 270],
      [103, 311],
      [116, 266],
    ])
      assert(!pass(x, y), ['Spadina', x, y]);
  }
}
console.log('Huron flights, Queen approaches, 106 D’Arcy and 664/666 Spadina', samples);
