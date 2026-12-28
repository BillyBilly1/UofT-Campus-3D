// Run after a Campus build. Exercise the actual player and collision grid,
// not just the authored profiles. No camera teleport at the top of a stair.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { load } from './access-audit.mjs';
import { selectProject } from '../src/world/campus/buildings/survey/buildings.js';
import {
  hildaDoor,
  oiseMain,
  lawsonDoor,
  larkinDoor,
  hartEast,
  hartWest,
  wycliffeDoor,
  kayStair,
  mowatStair,
  masseyDoor,
  musicDoor,
  lawDoor,
  falconerStairs,
  edwards,
  plazaTop,
  stairTop,
  parkWestLevel,
} from '../src/simulation/campus/park-west.js';

const { sim, pass, height } = load('Campus');
const rows = JSON.parse(readFileSync('assets/Campus/survey/facades.json'));
const assignments = new Map([
  ...Array.from({ length: 7 }, (_, i) => [138533 + i, 'St Hilda']),
  ...[138544, 138545, 138546].map((id) => [id, 'Devonshire House']),
  ...[138554, 138555].map((id) => [id, 'Varsity Pavilion']),
  ...[360520, 360521].map((id) => [id, 'Enrolment Services']),
  [359582, 'St George Station'],
  [359583, 'The York Club'],
  [359584, 'The York Club'],
  [360519, 'Ontario Institute'],
  [356905, 'Factor-Inwentash'],
  [359578, 'St George Station'],
  [138547, 'Gerald Larkin'],
  [138548, 'Gerald Larkin'],
  ...[138588, 138589, 138590, 138591].map((id) => [id, 'Hart House']),
  ...[138686, 138695, 138706, 138709, 138704, 138710].map((id) => [id, 'Medical Sciences']),
  [137741, 'Rosebrugh Building'],
  [138593, 'Wycliffe College'],
  [137770, 'Wycliffe College'],
  [137699, 'Lillian Massey'],
  [139291, 'Gardiner'],
  [137748, 'Falconer'],
  [138572, 'Flavelle'],
  ...[138571, 138573, 138574].map((id) => [id, 'Bora Laskin']),
  ...[138575, 138576, 138577, 138578].map((id) => [id, 'Jackman Law']),
  ...Array.from({ length: 8 }, (_, i) => [138563 + i, 'Edward Johnson']),
]);
for (const r of rows) {
  const prefix = assignments.get(r[8]);
  if (prefix) assert.ok(selectProject(r)?.[0].startsWith(prefix), 'unassigned ' + r[8]);
}
const eps = 0.018;
for (const p of [
  hildaDoor,
  oiseMain,
  lawsonDoor,
  larkinDoor,
  hartEast,
  hartWest,
  wycliffeDoor,
  masseyDoor,
  musicDoor,
  lawDoor,
  falconerStairs,
  edwards,
])
  assert(Math.abs(parkWestLevel(p.x, p.y) - stairTop(p)) < eps, 'threshold ' + [p.x, p.y]);

const runs = [
  ['St Hilda portico', 575.918, 393.242, 566.485, 393.242, stairTop(hildaDoor)],
  ['Munk pool north', 607.549, 294.507, 638.526, 294.507, 0.174],
  ['Munk pool south', 607.549, 286.714, 638.526, 286.714, 0.174],
  ['Graham Library doors', 638.526, 294.507, 638.526, 290.668, 0.174],
  ['Graham Library threshold', 638.526, 290.668, 639.844, 290.668, 0.174],
  ['Devonshire gallery', 607.435, 263.947, 607.435, 317.029, 0.174],
  ['Varsity west approach', 591.26, 427.571, 591.26, 439.671, 0.171],
  ['Varsity west sidewalk', 593.471, 441.117, 593.471, 461.394, 0.171],
  ['Flavelle service entrance', 863.62, 372.115, 863.62, 367.337, 0.181],
  ['Varsity gallery fence', 616.733, 435.066, 650.024, 435.066, 0.142],
  ['St George west sidewalk', 454.115, 696.463, 454.115, 709.043, 0.174],
  ['OISE west stair', 571.16, 639.72, 571.16, 646.62, stairTop(oiseMain)],
  ['OISE main stair', 589.42, 639.69, 589.42, 646.62, stairTop(oiseMain)],
  ['OISE east stair', 598.01, 639.55, 598.01, 646.62, stairTop(oiseMain)],
  ['OISE approach', 575.201, 639.819, 575.201, 643.171, 0.216],
  ['OISE ramp', 575.201, 643.169, 585.112, 643.169, stairTop(oiseMain)],
  ['OISE turn', 583.01, 643.171, 583.01, 646.65, stairTop(oiseMain)],
  ['Factor entrance', 649.11, 639.514, 649.11, 644.629, 0.174],
  ['Bedford sidewalk', 656.426, 642.105, 656.426, 661.679, 0.174],
  ['Larkin south flight', 595.031, 354.61, 609.7, 354.61, stairTop(larkinDoor)],
  ['Larkin north flight', 595.031, 356.647, 609.7, 356.647, stairTop(larkinDoor)],
  ['Ignatieff apron', 595.017, 385.67, 607.661, 385.67, 0.17],
  ['Scace entrance', 595.267, 410.241, 602.814, 410.241, stairTop(lawsonDoor)],
  ['Scace ramp', 600.412, 395.418, 600.412, 409.218, stairTop(lawsonDoor)],
  ['Lawson east court', 715.165, 365.833, 715.165, 396.11, 0.175],
  ['Lawson inner lawn', 633.113, 390.316, 653.559, 390.316, 0.175],
  ['Hart east stairs', 773.89, 84.32, 773.89, 90.411, stairTop(hartEast)],
  ['Hart west stairs', 728.99, 85.89, 728.99, 90.41, stairTop(hartWest)],
  ['Hart side ramp', 758.21, 90.126, 773.711, 90.126, stairTop(hartEast)],
  ['Hart south passage', 733.468, 88.1, 733.468, 124.53, 0.175],
  ['Hart terraces', 727.218, 124.53, 783.26, 124.53, 0.175],
  ['Hart north lane', 797.34, 157.17, 703.726, 157.17, 0.175],
  ['Devonshire to Massey cloister', 582.6, 271.06, 548.6, 271.06, 0.167],
  ['Massey pool to green', 562.03, 271, 562.03, 291.11, 0.15],
  ['Munk reading gallery', 637.63, 285.63, 637.63, 294.58, 0.175],
  ['Emmanuel quad entrance', 1002.41, 387.54, 995.23, 387.54, 0.898],
  ['Emmanuel west door', 968.83, 387.11, 974.05, 387.11, 0.72],
  ['Mowat south porch', 472, -54.02, 491.79, -54.02, stairTop(mowatStair)],
  ['Kay open porch', 473.03, -23.11, 483.1, -23.11, stairTop(kayStair)],
  ['Wycliffe Hoskin portal', 726.31, 214.91, 726.21, 209.56, stairTop(wycliffeDoor)],
  ['Johnson N flight', 865.027, 404.51, 859.28, 404.51, stairTop(musicDoor)],
  ['Johnson S flight', 865.027, 402.16, 859.28, 402.16, stairTop(musicDoor)],
  ['Johnson return ramp', 861.241, 381.19, 860.925, 401.23, stairTop(musicDoor)],
  ['Flavelle to Edwards', 859.67, 370.306, 849.226, 370.306, 0.183],
  ['Edwards to library', 849.226, 370.306, 846.531, 346.939, 0.181],
  ['Law lawn bend', 846.531, 346.939, 831.92, 346.939, 0.181],
  ['Law to ravine', 831.92, 346.939, 815.63, 346.963, 0.181],
  ['Edwards centre', 837.84, 361.11, 837.84, 369.02, stairTop(edwards)],
  ['Edwards east flight', 848.949, 369.61, 841.712, 369.61, stairTop(edwards)],
  ['Falconer north portal', 909.21, 415.63, 904.91, 415.63, stairTop(falconerStairs)],
  ['Jackman threshold', 897.08, 321.761, 886.75, 327.713, stairTop(lawDoor)],
  ['Laskin entrance', 831.921, 345.79, 831.921, 338.25, 0.185],
  ['Gardiner double flight', 953.13, 533.561, 973.97, 533.561, plazaTop],
  ['Gardiner ramp', 953.81, 524.721, 970.81, 524.721, plazaTop],
  ['Gardiner ramp turn', 970.245, 524.83, 970.245, 533.453, plazaTop],
  ['Massey flight', 948.43, 581.579, 955.893, 581.579, stairTop(masseyDoor)],
  ['Massey return ramp', 954.14, 561.93, 954.14, 580.83, stairTop(masseyDoor)],
];
const failures = [];
for (const [name, x, y, u, w, z] of runs) {
  const length = Math.hypot(u - x, w - y),
    n = Math.ceil(length / 0.1);
  let error;
  for (let i = 0; i <= n; i++) {
    const a = x + ((u - x) * i) / n,
      b = y + ((w - y) * i) / n;
    if (!pass(a, b)) {
      error = 'blocked ' + [a, b].map((v) => v.toFixed(2));
      break;
    }
  }
  if (!sim.land({ x, y, yaw: (Math.atan2(w - y, u - x) * 180) / Math.PI, pitch: 0, floor: height(x, y) }, 1.655))
    error = 'spawn';
  let max = 0;
  for (const [action, a, b, h] of [
    [1, u, w, z],
    [2, x, y, height(x, y)],
  ]) {
    if (error) break;
    let point = sim.player.p;
    for (let i = 0; i < Math.ceil(length / 0.061) + 13; i++) {
      const f = point.floor;
      sim.step(0.044, action);
      point = sim.player.p;
      max = Math.max(max, Math.abs(point.floor - f));
      if (Math.hypot(point.x - a, point.y - b) < 0.08) break;
    }
    if (Math.hypot(point.x - a, point.y - b) > 0.218 || Math.abs(point.floor - h) > 0.115 || max > 0.26)
      error = 'halt ' + [point.x, point.y, point.floor, max].map((v) => v.toFixed(3));
  }
  if (error) failures.push([name, error]);
  console.log(name, error ?? 'both ways, peak step ' + max.toFixed(3) + ' m');
}
assert.deepEqual(failures, []);
