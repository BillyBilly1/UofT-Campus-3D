// Probe the shipped mesh with the same intersection code as the campus suite.
// Inputs are eye xyz, horizontal bearing, material, range and clear depth in metres.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';

const windows = [
  ['Robarts east vestibule', 446, 282.06, 1.85, 144, -6, 13.1628, 2.94],
  ['Robarts Common', 325.81, 268, 12.46, 0, -6, 5.6342, 9.74],
  ['Fisher link', 398.1, 248.7, 6.53, 63, -6, 8.835, 2.46],
  ['Bissell north', 433.41, 372, 9.12, 240, -7, 7.1609, 2.14],
  ['Ramsay Wright lecture wing', 397, 191.77, 3.44, 0, -6, 8.5929, 3.35],
  ['Ramsay Wright west labs', 324.33, 136.73, 3.657, 0, -6, 7.6724, 2.46],
  ['Wright St George middle leaf', 428, 159.32, 3.05, 180, -6, 9.2175, 5.01],
  ['Wright St George side leaf', 427.33, 161.411, 2.97, 180, -6, 8.5649, 5.09],
  ['Wright St George vestibule', 425, 158.553, 3.389, 180, -6, 6.2112, 5.01],
  ['Wright Harbord doors', 359.67, 165, 2.632, 270, -6, 8.183, 4.59],
  ['Wright Harbord west return', 357.166, 165, 2.787, 270, -6, 8.183, 4.57],
  ['Wright Harbord east return', 361.415, 165, 2.714, 270, -6, 8.183, 4.61],
  ['Wright Harbord upper light', 359.893, 164, 7.123, 270, -7, 7.182, 2.41],
  ['Wright auditorium west doors', 402, 166.12, 1.639, 0, -6, 2.2291, 3.34],
  ['Clara Benson', 320, 123, 4.25, 180, -6, 13.6185, 2.87],
  ['Huron houses', 314, 354.91, 2.95, 180, -6, 7.341, 2.58],
  ['Chelsea Shop', 314, 398.87, 2.06, 180, -6, 7.721, 3.46],
  ['Innis College entry', 451.1, 410.29, 1.79, 180, -6, 11.799, 4.34],
  ['Innis Residence', 472, 410.39, 1.75, 0, -6, 6.8144, 2.76],
  ['Innis Residence oriel', 470, 434.55, 8, 0, -7, 6.8233, 5.69],
  ['Innis upper reading room',470,434.55,11,0,-7,6.8233,5.69],
  ['Innis arch entrance',474,433.83,1.898,0,-6,5.725,3.36],
  ['Innis quad entrance',497,434.744,2.148,180,-6,4.2814,3.36],
  ['Rotman lecture hall', 469, 293, 6, 0, -7, 9.906, 1.28],
  ['Newman Centre', 468.97, 258.3, 2.07, 0, -6, 11.348, 1.29],
];
const probes = windows.map((w) => w.slice(1, 5).join(','));
const stdout = execFileSync(process.execPath, ['tests/architecture-sight.mjs', ...probes], { encoding: 'utf8' });
const results = stdout.trim().split('\n');
assert.equal(results.length, probes.length);
for (const [index, row] of results.entries()) {
  const [label, , , , , material, distance, depth] = windows[index];
  assert(row.startsWith(probes[index] + ' '), label);
  const hits = JSON.parse(row.slice(probes[index].length + 1));
  const first = hits[0];
  const solid = hits.find((p) => !p[2]);
  const information = label + ' ' + JSON.stringify(hits.slice(0, 5));
  assert(first && first[2] === 1 && first[1] === material, information);
  assert(Math.abs(first[0] - distance) < 0.004, information);
  assert(solid && solid[0] - first[0] >= depth, information);
}
console.log(windows.length, 'Robarts area glazing and room depth checks passed');
