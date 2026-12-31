import { rowLots } from '../src/world/chinatown/spadina-south/market-row-site.js';
// Test municipal footprints against compiled geometry in the same local
// coordinate frame, including attached rooms and rooftop silhouettes.
import assert from 'node:assert/strict';
import { entries } from '../tools/index.js';
import { readFileSync } from 'node:fs';
import { lots as station } from '../src/world/campus/dupont/lots.js';
import { edgeLots as ridge } from '../src/world/campus/dupont/edge-lots.js';
import { parcels } from '../src/world/campus/spadina-north/plan.js';
import { edgeLots as annex } from '../src/world/campus/spadina-north/edge-plan.js';
import { edgeLots, edgeTrees } from '../src/world/chinatown/spadina-south/edge-plan.js';
import { detail, street, shopsBySide } from '../src/world/chinatown/spadina-south/edge-fronts.js';
import { lots } from '../src/world/chinatown/spadina-south/plan.js';
import { fronts } from '../src/world/chinatown/spadina-south/frontages.js';
import { northRoads, southRoads, asphalt } from '../src/simulation/spadina.js';
import { markers } from '../src/world/campus/spadina-north/edge-verges.js';
import { annexWall } from '../src/simulation/campus/annex.js';
const north = entries('Campus'),
  south = entries('Chinatown');
const data = [];
function check(group, id, height, ring) {
  assert(group && group.triangles > 0, 'Missing ' + id);
  const [l, b, base, r, t, top] = group.bounds;
  assert(ring.length >= 3 && height > 0, group.name);
  const area = ring.reduce((v, [x, y], i) => {
    const [u, w] = ring[(i + 1) % ring.length];
    assert(x > l - 0.2 && x < r + 0.2 && y > b - 0.2 && y < t + 0.2, group.name + ' outside ' + [x, y]);
    return v + (x * w - u * y) * 0.5;
  }, 0);
  assert(area > 0 && base < top && top >= height - 0.25, group.name);
  // A mean roof height differs from a ridge, tower or parapet height.
  data.push({
    id,
    group: group.id,
    zone: group.zone,
    triangles: group.triangles,
    area: +area.toFixed(2),
    surveyHeight: height,
    top: +top.toFixed(2),
    label: group.name,
  });
}
for (const [id, h, label, r] of [...parcels, ...annex.map(([id, h, label, , p]) => [id, h, label, p])])
  check(
    north.find((g) => g.name.endsWith(' · ' + id) && g.name.includes(label)),
    id,
    h,
    r,
  );
// Keep an explicit building name for every record, including the upper
// storey of the archives and the rooftop plant at 271 Spadina.
const dupont = JSON.parse(readFileSync(new URL('./spadina-dupont.json', import.meta.url), 'utf8'));
const source = { ...station, ...ridge };
assert.deepEqual(Object.keys(dupont), Object.keys(source));
for (const [key, [height, ring]] of Object.entries(source)) {
  const matches = north.filter((g) => g.file.includes('/campus/dupont/') && g.name === dupont[key]);
  assert.equal(matches.length, 1, 'Ambiguous group for ' + key);
  check(matches[0], Number(key), height, ring);
}
for (const [id, h, base, r, name] of lots)
  check(
    south.find(
      (g) => g.file.endsWith('/spadina-south/index.js') && (name ? g.name === name : g.name.endsWith(' ' + id)),
    ),
    id,
    h,
    r,
  );
const marketNumbers=new Set(rowLots.map(([id])=>id));
for (const [id, h, r] of edgeLots) {
  if(marketNumbers.has(id)){
    const [,,,cn,en]=detail[id];
    const groupName='登打士西街 · '+cn+' / '+en;
    const matches=south.filter(g=>g.file.endsWith('/spadina-south/market-row.js')&&g.name===groupName);
    assert.equal(matches.length,1,'Missing or duplicate survey '+id);
    check(matches[0],id,h,r);
    continue;
  }
  const label = detail[id][4];
  check(
    south.find(
      (g) =>
        g.file.endsWith('/spadina-south/edge.js') &&
        (label ? g.name.endsWith(' · ' + label) : g.name.endsWith(' ' + id)),
    ),
    id,
    h,
    r,
  );
}
assert(new Set(data.map((q) => q.id)).size === data.length);
for (const [x, y] of markers) assert(!asphalt(northRoads, x, y) && !annexWall(x, y), 'Walmer/Madison tree ' + [x, y]);
for (const [x, y] of edgeTrees) assert(!asphalt(southRoads, x, y), 'Queen side tree ' + [x, y]);
const runs = { ...fronts, ...street, ...shopsBySide };
const signed = new Map([...lots.map(([id, , , p]) => [id, p]), ...edgeLots.map(([id, , p]) => [id, p])]);
for (const [key, shops] of Object.entries(runs)) {
  const [id, k] = key.split('/').map(Number);
  assert(signed.get(id)?.[k] && shops.length, key);
  if (shopsBySide[key]) continue;
  let f = 0;
  for (const [end] of shops) {
    assert(end > f && end <= 1, key);
    f = end;
  }
  assert.equal(f, 1, key);
}
console.log(
  JSON.stringify(
    {
      checked: data.length,
      streetWalls: Object.keys(runs).length,
      frontageSections: Object.values(runs).reduce((a, list) => a + list.length, 0),
      data,
    },
    null,
    2,
  ),
);
