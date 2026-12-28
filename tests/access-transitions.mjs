import { westOffset } from '../src/simulation/campus/grid.js';
// Regression probes for the independent review. Run against the same
// generated paths, guide, fixed structures and vehicle update as the game.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { load } from './access-audit.mjs';
import { R, authored, bands, ground } from '../src/simulation/campus/trail-grade.js';
const { sim, height, pass } = load('Campus');
const report = { traversals: [], sections: [], seams: null };
const rounded = (n) => +n.toFixed(4);
function run(stop, yaw, seconds, hz) {
  assert.equal(sim.jump(stop - 1), 1, 'M' + stop);
  const p = sim.player.p;
  const start = [p.x, p.y];
  p.yaw = yaw;
  let z = height(p.x, p.y),
    peak = 0;
  const count = Math.round(hz * seconds);
  for (let i = 0; i < count; i++) {
    sim.step(seconds / count, 257);
    const h = height(p.x, p.y);
    peak = Math.max(peak, Math.abs(h - z));
    z = h;
  }
  const d = Math.hypot(start[0] - p.x, start[1] - p.y);
  const edge = { stop, yaw, hz, seconds, start, end: [rounded(p.x), rounded(p.y)], m: rounded(d), peak: rounded(peak) };
  report.traversals.push(edge);
  assert.ok(d > 4.48 * seconds - 0.021 && peak < 0.18, JSON.stringify(edge));
}
// Walking only down the centre of a lane can miss a narrow off-axis seam.
// Sweep along both roads and cross the 255/terrain boundary in 2 mm steps.
function section(l, r, b, t, dx, dy) {
  const sample = { l, r, b, t, count: 0, peak: 0 };
  for (let x = l; x <= r + 1e-7; x += dx) {
    let z = height(x, b);
    for (let y = b; y <= t + 1e-7; y += dy) {
      if (!pass(x, y)) assert.fail('Blocked at ' + x + ',' + y);
      const h = height(x, y);
      sample.peak = Math.max(sample.peak, Math.abs(h - z));
      sample.count++;
      z = h;
    }
  }
  sample.peak = rounded(sample.peak);
  report.sections.push(sample);
  assert.ok(sample.peak < 0.19, JSON.stringify(sample));
}
for (const hz of [15, 30, 60, 120]) {
  run(145, 180, 2, hz);
  run(145, 254, 1, hz);
  run(50, 292, 8.5, hz);
  run(51, 284, 8.5, hz);
}
// Cross the last flag into both exposed shoulders in 2 mm increments.
for (const [x,y] of [[503.5,-440.95],[601.5,-454.86]]) {
  assert.ok(Math.abs(height(x,y) - .054) < .003, 'Visible edge of paving at ' + x + ',' + y);
  let a = height(x-.89,y);
  for(let k=1;k<=445;k++) {
    const u=x-.89+k*.002,b=height(u,y);
    assert.ok(pass(u,y) && Math.abs(a-b)<.18, 'Verge discontinuity at ' + u + ',' + y);
    a=b;
  }
}
section(492.7, 499, -418.19, -417.94, 0.05, 0.002);
section(589, 596, -418.19, -417.94, 0.05, 0.002);
section(417.5, 425.5, 115, 119, 0.05, 0.05);
section(491.321, 491.7, 42.72, 44.97, 0.01, 0.005);
// Cluster centres from the original thin-wall audit, including the
// north-side lanes reached from M119 and M145.
for (const [x, y] of [
  [375.167, 194.167],
  [390, 162],
  [369.167, 163.833],
  [424.667, 194.5],
  [424.833, 117],
  [390.5, 194.167],
  [420.167, 158.333],
]) {
  assert.ok(pass(x, y), 'Thin barrier ' + x + ',' + y);
}
assert.ok(height(180, -176.9) > 0.6, 'Daniels apron edge');
assert.ok(height(443.33, 29.74) < 0.16, 'Sidney east stair foot');
assert.ok(height(412.83, 81) > -0.14, 'Sidney north rear yard');
// The coarse guide does not see very thin ridges. At every accessible
// seam with an authored cell, sample both cell centres and both sides of
// the transition. Keep true high terraces separate from transient spikes.
const data = { pairs: 0, high: 0, transient: 0, regions: [] };
const regions = new Map();
function edge(i, j, di, dj) {
  const x = i / R - westOffset,
    y = j / R - 460,
    dx = di / R,
    dy = dj / R;
  if (!pass(x, y) || !pass(x + dx, y + dy)) return;
  const a = height(x, y),
    b = height(x + dx, y + dy);
  const c = height(x + dx * 0.49, y + dy * 0.49),
    d = height(x + dx * 0.51, y + dy * 0.51);
  data.pairs++;
  if (Math.max(Math.abs(c - d), Math.abs(c - a), Math.abs(d - b), Math.abs(a - b)) <= 0.34) return;
  const spike =
    Math.abs(b - a) < 0.27 && (Math.min(c, d) < Math.min(a, b) - 0.17 || Math.max(c, d) > Math.max(a, b) + 0.17);
  data.high++;
  if (spike) data.transient++;
  const key = Math.floor(x / 12) + ',' + Math.floor(y / 12);
  const group = regions.get(key) ?? { n: 0, spikes: 0, example: null };
  group.n++;
  if (spike) group.spikes++;
  if (!group.example || (spike && group.spikes === 1)) group.example = [x, y, di, dj, a, c, d, b].map(rounded);
  regions.set(key, group);
}
for (let j = 1; j < bands.length - 1; j++)
  for (const { first, last, z } of bands[j]) {
    if (z !== authored) continue;
    edge(first, j, -1, 0);
    edge(last, j, 1, 0);
    for (let k = first; k <= last; k++) {
      const x = k / R - westOffset;
      if (ground(x, (j - 1) / R - 460) !== authored) edge(k, j, 0, -1);
      if (ground(x, (j + 1) / R - 460) !== authored) edge(k, j, 0, 1);
    }
  }
data.regions = Array.from(regions.values()).sort((a, b) => b.spikes - a.spikes || b.n - a.n);
report.seams = data;
console.log(JSON.stringify(report));
if (process.env.EVIDENCE) {
  fs.mkdirSync(process.env.EVIDENCE, { recursive: true });
  fs.writeFileSync(process.env.EVIDENCE + '/transitions.json', JSON.stringify(report, null, 2) + '\n');
}
