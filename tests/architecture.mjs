import { selectProject } from '../src/world/campus/buildings/survey/buildings.js';
import { bloorLot } from '../tools/bloor.js';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { scene } from '../src/engine/geometry/context.js';
import { V } from '../src/engine/geometry/math.js';
import { frontageIndex, portals } from '../src/world/campus/buildings/trail-frontage.js';
import { coursing, trailsWall, trailsPanels } from '../src/world/campus/buildings/trail-facades.js';
import { entrances } from '../src/world/campus/buildings/trail-doors.js';

scene.currentCity = { lights: [] };
const rows = JSON.parse(readFileSync('assets/Campus/survey/facades.json')).map((row) => row.map(Math.fround));
const plan = frontageIndex(rows);
const stats = {
  segments: rows.length,
  oids: new Set(rows.map((row) => row[8])).size,
  insetBuildings: 0,
  insetFaces: 0,
  rooms: 0,
  windows: 0,
  candidates: entrances.length,
  doors: 0,
  types: {},
  closedDoorNodes: [],
  windowsByFamily: [0, 0, 0, 0, 0, 0],
};
const buildings = new Set();
// Keep testing the full set of municipal wall shapes as buildings move to
// individual modules. Count only parcels rendered by trailsWall in the game
// stats and in --coordinates. The other shapes exercise the window generator
// in memory only. Their delivered meshes are covered by architecture-sight.
const fixtures = { buildings: new Set(), nodes: new Set(), rooms: 0 };
const templates = new Map();
const bearings = [];

for (const row of rows) {
  const [x, y, x1, y1, z, h, k, f, oid] = row;
  // These have separate, non-modular landmark builders.
  if (
    oid === 137696 ||
    bloorLot(oid) ||
    (oid >= 138620 && oid <= 138624) ||
    (oid >= 139197 && oid <= 139199) ||
    (oid >= 139202 && oid <= 139206) ||
    (oid === 138689 && y < -188 && y1 < -188)
  )
    continue;
  const custom = !!selectProject(row);
  scene.v.length = 0;
  trailsPanels.length = 0;
  const frontage = plan(row);
  trailsWall(new V(x, y), new V(x1, y1), z, h, k, f, oid, frontage);
  const panes = trailsPanels.filter((b) => b.inset);
  for (const b of trailsPanels) {
    if (!custom) stats.windows += b.count * b.levels;
    if (!b.inset) continue;
    templates.set([b.family, b.count, b.levels, b.inset].join(','), b);
    fixtures.rooms += b.count * b.levels;
    if (custom) continue;
    stats.rooms += b.count * b.levels;
    stats.windowsByFamily[k] += b.count * b.levels;
  }
  // A non-instanced transparent door has one rectangle (two triangles).
  let leaves = 0;
  for (let i = 0; i < scene.v.length; i += 3) if (scene.v[i].gloss === -6) ++leaves;
  if (!panes.length && !leaves) continue;
  assert.equal(leaves % 2, 0);
  fixtures.buildings.add(oid);
  if (!custom) {
    buildings.add(oid);
    stats.insetFaces++;
  }
  if (leaves) {
    const length = Math.hypot(x1 - x, y1 - y);
    const count = Math.max(1, Math.min(57, Math.round(length / (k === 4 ? 3.11 : k === 2 ? 3.71 : 3.39))));
    const doors = portals(frontage.points, length / count, count);
    assert.equal(doors.length, leaves / 2);
    const wx = (x1 - x) / length,
      wy = (y1 - y) / length;
    const total = doors.reduce((w, d) => w + d.right - d.left, 0) + panes.reduce((w, b) => w + b.count * b.width, 0);
    assert.ok(Math.abs(total - length) < 0.0001, 'Unclosed ground floor ' + oid);
    let last = 0;
    for (const { station, kind, node, left, right } of doors) {
      assert.ok(left >= last - 0.001 && station > left + 0.52 && station < right - 0.52, 'Door spacing ' + oid);
      last = right;
      assert(!fixtures.nodes.has(node), 'Reused entrance ' + node);
      fixtures.nodes.add(node);
      if (custom) continue;
      stats.closedDoorNodes.push(node);
      stats.types[kind] = (stats.types[kind] || 0) + 1;
      stats.doors++;
      bearings.push({ oid, node, k, kind, center: [x + wx * station, y + wy * station], normal: [wy, -wx] });
    }
  }
}
stats.insetBuildings = buildings.size;
assert.equal(stats.closedDoorNodes.length, new Set(stats.closedDoorNodes).size);
stats.generatorCoverage = {
  doors: fixtures.nodes.size,
  rooms: fixtures.rooms,
  insetBuildings: fixtures.buildings.size,
};
const { doors, rooms, insetBuildings } = stats.generatorCoverage;
assert.ok(doors >= 40 && rooms >= 12000 && insetBuildings >= 350, JSON.stringify(stats.generatorCoverage));
// District regression floor after the move to landmark builders.
assert.ok(
  stats.doors >= 28 && stats.rooms >= 10690 && stats.insetBuildings >= 296 && stats.insetFaces >= 1991,
  JSON.stringify(stats),
);

// Every actual opening should have an optical pane, a separate illuminated
// rear wall at least one local metre behind it and a continuous lower sill.
// Shoot through a point in the upper right pane away from the horizontal bars.
function hits(x, z) {
  const intersections = [];
  for (let i = 0; i < scene.v.length; i += 3) {
    const a = scene.v[i].p,
      b = scene.v[i + 1].p,
      c = scene.v[i + 2].p;
    const d = (b.z - c.z) * (a.x - c.x) + (c.x - b.x) * (a.z - c.z);
    if (Math.abs(d) < 1e-9) continue;
    const u = ((b.z - c.z) * (x - c.x) + (c.x - b.x) * (z - c.z)) / d;
    const v = ((c.z - a.z) * (x - c.x) + (a.x - c.x) * (z - c.z)) / d;
    if (u < 0 || v < 0 || u + v > 1) continue;
    intersections.push({ depth: u * a.y + v * b.y + (1 - u - v) * c.y, gloss: scene.v[i].gloss });
  }
  return intersections.sort((a, b) => a.depth - b.depth);
}
let checked = 0;
for (const b of templates.values()) {
  for (const near of [true, false]) {
    scene.v.length = 0;
    coursing(b.family, b.count, b.levels, near, b.inset);
    for (let i = 0; i < scene.v.length; i += 3) {
      const a = scene.v[i].p,
        q = scene.v[i + 1].p,
        c = scene.v[i + 2].p;
      assert.ok(q.sub(a).cross(c.sub(a)).len() > 1e-8, 'Degenerate triangle');
      assert.ok(Math.abs(scene.v[i].n.len() - 1) < 0.0001, 'Non-unit normal');
    }
    for (let i = 0; i < b.count; i++)
      for (let j = 0; j < b.levels; j++) {
        const list = hits(3.03 * (i + 0.5) + 0.231, 3.78 * j + 1.848);
        assert.ok(
          list[0]?.gloss === -7 && Math.abs(list[0].depth - 0.041) < 0.001,
          'Facade blocked ' + JSON.stringify({ b, list, near }),
        );
        assert.ok(list.at(-1).depth > 1.06, 'Missing rear wall');
        assert.ok(hits(3.03 * (i + 0.5) + 0.231, 3.78 * j + 0.28).some((h) => Math.abs(h.depth) < 0.0001));
        checked++;
      }
  }
}
stats.windowPrototypes = templates.size;
stats.openingsTestedAcrossLODs = checked;
console.log(JSON.stringify(stats, null, 2));
if (process.argv.includes('--coordinates')) console.log(JSON.stringify(bearings));
