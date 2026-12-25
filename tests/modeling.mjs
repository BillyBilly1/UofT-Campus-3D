import assert from 'node:assert/strict';
import { createBuilding, material, emit } from '../src/modeling/index.js';
import { scene } from '../src/engine/geometry/context.js';
import { compile } from '../src/engine/geometry/pack.js';
import { unpack } from '../src/engine/streaming/packet.js';
import { local, extract, collectLots } from '../tools/collect.js';
import { BoxGeometry, Matrix4, InstancedMesh, DataTexture } from 'three';
import { readFileSync, existsSync } from 'node:fs';
import { npcEnabled } from '../src/simulation/config.js';
assert.equal(npcEnabled, false);
assert.deepEqual(local(-79.4031284576122, 43.6609264355332).map(Math.abs), [0, 0]);
assert.equal(
  extract('<osm><node id="123" lat="43.66" lon="-79.4"><tag k="natural" v="tree"/></node></osm>').features[0][0],
  -123,
);
assert.equal(
  collectLots([
    [
      5,
      9,
      [
        [0, 0],
        [10, 0],
        [10, 20],
        [0, 0],
      ],
    ],
  ]).lots.length,
  1,
);
const b = createBuilding({ position: [11, 4, 0], rotation: 90 });
b.wall({ width: 10, height: 6, depth: 0.24, collision: true, openings: [{ width: 2, height: 4, style: 'arch' }] });
b.mirror('x', (c) => c.box({ width: 2, depth: 0.4, height: 0.35, radius: 0.07, bevel: 0.04, position: [4, 0, 0.5] }));
b.local({ rotation: [10, 15, 90] }, (c) => {
  c.slope({});
  c.spire({});
  c.dome({});
  c.arcade({});
  c.railing({ rise: 0.45 });
  c.utilityPole({});
  c.shrub({});
  c.lawn({});
  c.polygon({
    points: [
      [0, 0],
      [1, 0],
      [1, 1],
      [0, 1],
    ],
    holes: [
      [
        [0.3, 0.3],
        [0.3, 0.7],
        [0.7, 0.7],
        [0.7, 0.3],
      ],
    ],
  });
  c.sweep({
    profile: [
      [-0.25, 0],
      [0.25, 0],
      [0.25, 0.37],
      [-0.25, 0.37],
    ],
    path: [
      [0, 0, 0],
      [1, 2, 0],
      [4, 5, 1],
    ],
  });
});
const texture = new DataTexture(new Uint8Array([255, 0, 0, 255]), 1, 1);
b.custom({
  vertices: [
    [0, 0, 0],
    [1, 0, 0],
    [1, 1, 0],
  ],
  faces: [[0, 1, 2]],
  uv: [
    [0, 0],
    [1, 0],
    [1, 1],
  ],
  material: { texture },
});
assert.throws(() => b.custom({ vertices: [0, 0, 0], faces: [0, 1, 2] }));
const inst = new InstancedMesh(new BoxGeometry(), material('limestone'), 2);
inst.setMatrixAt(1, new Matrix4().makeTranslation(4, 5, 6));
b.add(inst);
assert(emit(b) > 1000);
assert.equal(scene.obstacles.length, 2);
assert(!scene.obstacles.some((o) => o.bottom < 4 && o.top > 4));
assert(Math.abs(scene.obstacles[0].left - 10.88) < 1e-6);
for (const example of ['chapel', 'canopy', 'market']) {
  const object = (await import('../examples/' + example + '.js')).default();
  assert(emit(object) > 3000);
}
const meta = { firstWalker: 50, stride: 12 };
let packets = [];
const groups = compile(
  { core: scene.v, tiles: ['plain'], groups: scene.groups, prototypes: [] },
  meta,
  (key, raw) => packets.push(raw),
  true,
);
let tris = 0,
  glass = 0;
for (const raw of packets) {
  for (const part of await unpack({ raw, layout: meta })) {
    assert(part.positions.every(Number.isFinite));
    assert(part.indices.every((i) => i < part.positions.length / 3));
    assert(part.finish.every(Number.isFinite));
    tris += part.indices.length / 3;
    if (part.pane) glass++;
  }
}
assert.equal(
  tris,
  groups.reduce((a, g) => a + g.triangles, 0),
);
assert.equal(
  tris,
  groups.flatMap((g) => g.spans).reduce((a, s) => a + s[3] / 3, 0),
);
assert(glass > 0);
const index = JSON.parse(readFileSync('docs/world.json'));
for (const r of index) {
  for (const file of [r.file, r.parcel, r.detail].filter(Boolean)) assert(existsSync(file), file);
}
assert(index.filter((r) => r.parcel).length >= 63);
assert(index.filter((r) => r.zone === 'Campus').length >= 284);
assert(index.filter((r) => r.zone === 'Chinatown').length >= 108);
console.log(
  'Authoring, placement, glass, UV, packet ranges and source links verified.',
  tris,
  'triangles',
  index.length,
  'groups.',
);
