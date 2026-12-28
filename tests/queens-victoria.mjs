// Use the generated campus floor and collider packets, not a simplified
// approximation of the main stair, the east loggia or the Burwash passage.
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import assert from 'node:assert/strict';
import { Controller } from '../src/simulation/controller.js';
import { ground, authored } from '../src/simulation/campus/trail-grade.js';
import { oldVicLevel, vicEast, vicPorch } from '../src/simulation/campus/park-steps.js';

const data = (k) => gunzipSync(Buffer.from(readFileSync('data/Campus/' + k + '.js', 'ascii').split('"')[1], 'base64'));
const w = new Controller('Campus'),
  boxes = data('sites');
w.colliders(new Float32Array(boxes.buffer, boxes.byteOffset + 4, boxes.readUInt32LE() * 4));
for (const k of ['paths', 'guide']) w.install(data(k), +(k === 'paths'));
const step = (dt = 0, keys = 0) => Array.from(w.step(dt, keys, 0));
function walk(x, y) {
  let state = step();
  for (let i = 0; i < 630; i++) {
    const d = Math.hypot(x - state[0], y - state[1]);
    if (d < 0.069) return state;
    const [a, b, z, yaw] = state;
    w.look((Math.atan2(y - b, x - a) * 180) / Math.PI - yaw, 0);
    state = step(Math.min(0.059, d / 1.68), 1);
    assert(Math.abs(state[2] - z) < 0.218, 'vertical discontinuity at ' + state.slice(0, 3));
  }
  throw Error('blocked toward ' + [x, y] + ' from ' + state.slice(0, 3));
}
const go = (n) => assert.equal(w.jump(n - 1), 1);
for (const s of [-1, 1]) {
  go(134);
  const x = vicPorch.x + s * 1.118;
  const first = walk(x, 365.4);
  for (let i = 0; i < vicPorch.lower + vicPorch.upper; i++) {
    const y = vicPorch.y + (i + 0.5) * vicPorch.tread + (i < vicPorch.lower ? 0 : vicPorch.landing);
    assert(Math.abs(oldVicLevel(x, y) - vicPorch.base - (i + 1) * vicPorch.rise) < 0.0001);
    assert.equal(ground(x, y), authored);
    walk(x, y);
  }
  const top = walk(x, 373.41);
  assert(top[2] - first[2] > 1.7, 'height of portico ' + [first[2], top[2]]);
  walk(x, 365.4);
  console.log('south stair ' + s, first.slice(0, 3), top.slice(0, 3));
}
for (const s of [-1, 1]) {
  go(252);
  const y = vicEast.y + s * 1.631;
  walk(1083.234, 368.17);
  const first = walk(1082.011, y);
  const top = walk(1076.17, y);
  assert(top[2] - first[2] > 0.72, 'height of east door ' + [first[2], top[2]]);
  walk(1082.011, y);
  console.log('east loggia ' + s, first.slice(0, 3), top.slice(0, 3));
}
go(135);
walk(1100, 368.14);
walk(1137.72, 368.27);
walk(1100, 368.14);
console.log('Burwash Gate both ways OK');
for (const [stop, ax, ay, x, y, minRise] of [
  [239, 1067.734, 129.001, 1071.55, 129.037, 0.622],
  [266, 1129.399, 466.975, 1129.388, 468.821, 0.356],
  [278, 969.974, 387.114, 973.784, 387.114, 0.472],
  [300, 998.307, 387.537, 995.349, 387.537, 0.647],
  [292, 1014.106, 446.16, 1014.106, 444.023, 0.302],
]) {
  go(stop);
  const start = walk(ax, ay);
  const last = walk(x, y);
  assert(last[2] - start[2] > minRise, 'rise at M' + stop + ' ' + [start[2], last[2]]);
  walk(ax, ay);
  console.log('entry M' + stop, last.slice(0, 3));
}
go(253);
for (const [x, y] of [
  [1139.641, 387],
  [1139.884, 419.623],
  [1136.315, 425.44],
  [1136.364, 448.658],
])
  walk(x, y);
console.log('Northbound elbow to Charles OK');
go(296);
for (const [x, y] of [
  [1178.181, 447.461],
  [1204.877, 447.712],
  [1204.914, 445.796],
  [1204.901, 447.882],
  [1255.057, 447.851],
])
  walk(x, y);
console.log('77 Charles and Stephenson House sidewalk OK');
go(308);
for (const [x, y] of [
  [1255.053, 447.088],
  [1260.231, 447.036],
  [1265.646, 446.83],
  [1272.512, 446.86],
  [1272.555, 444.738],
  [1272.585, 446.972],
  [1287.624, 446.852],
  [1288.188, 421.713],
  [1284.391, 410.111],
  [1284.322, 376.437],
  [1284.466, 407.68],
])
  walk(x, y);
console.log('57 Charles entrance and covered walk both ways OK');
go(262);
for (const [x, y] of [
  [1258.59, 232.192],
  [1262.478, 239.54],
  [1258.756, 240.672],
  [1262.478, 239.54],
])
  walk(x, y);
console.log('St Basil’s east tower entry OK');
go(256);
const stair = walk(1133.85, 69.974),
  loft = walk(1139.31, 70.093);
assert(loft[2] - stair[2] > 3.05, 'coach stair ' + [stair[2], loft[2]]);
walk(1133.85, 69.974);
console.log('Coach House outside stair OK');
go(241);
walk(1070.695, 185.668);
const pathStart = walk(1078.301, 184.852),
  pathTop = walk(1078.284, 186.88);
assert(pathTop[2] - pathStart[2] > 0.39, 'Teefy south entry ' + [pathStart[2], pathTop[2]]);
walk(1078.311, 184.85);
go(263);
for (const [x, y] of [
  [1090.52, 213.487],
  [1092.136, 213.466],
  [1088.086, 213.711],
  [1081.344, 224.109],
  [1076.43, 228.938],
  [1076.401, 231.331],
  [1076.453, 228.981],
])
  walk(x, y);
console.log('Teefy and PIMS three entrances OK');
go(255);
walk(1072.59, 41.021);
const carriage = walk(1074.321, 41.053),
  door = walk(1076.725, 40.848);
assert(door[2] - carriage[2] > 0.359, 'Christie door ' + [carriage[2], door[2]]);
walk(1074.321, 41.053);
console.log('Christie landing OK');
go(236);
const apron = walk(1113.59, 17.465),
  lobby = walk(1113.56, 23.054);
assert(lobby[2] - apron[2] > 0.513, 'Regis atrium ' + [apron[2], lobby[2]]);
walk(1113.59, 17.463);
walk(1109.545, 14.222);
const ramp = walk(1109.54, 22.772);
assert(Math.abs(ramp[2] - lobby[2]) < 0.079, 'ramp to stair landing');
walk(1113.54, 22.768);
walk(1109.54, 22.768);
walk(1109.59, 14.491);
console.log('Regis atrium, four steps and ramp both ways OK');
go(254);
walk(1202, 15.244);
walk(1226.85, 15.214);
const lowStep = walk(1226.92, 19.183),
  school = walk(1226.92, 23.351);
assert(school[2] - lowStep[2] > 0.611, 'split school stair ' + [lowStep[2], school[2]]);
walk(1226.92, 19.183);
console.log('School approach and split stair OK');
go(245);
for (const [x, y] of [
  [1147, 143.7],
  [1169, 143.7],
  [1169, 138.2],
  [1169, 133.3],
  [1169, 143.7],
])
  walk(x, y);
console.log('Kelly colonnade and recessed doors both ways OK');
go(275);
walk(1222.1, 146.387);
const westLanding = walk(1248.278, 146.501);
const head = walk(1248.451, 139.828);
assert(head[2] - westLanding[2] > 2.265, 'Flahiff ascent ' + [westLanding[2], head[2]]);
walk(1252.135, 139.821);
walk(1255.83, 139.924);
walk(1255.653, 146.501);
console.log('Flahiff, west stair to door and down east stair OK');
go(258);
walk(1230.01, 197.526);
walk(1237.739, 197.526);
walk(1230.01, 197.526);
console.log('Sorbara garden door OK');
