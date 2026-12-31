// Standalone, CPU-only annex / Dupont geometry and access test. Does not
// read generated groups or build a city. Run with node from any directory.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { scene, group } from '../../../engine/geometry/context.js';
import { supply } from '../../../engine/geometry/input.js';
import { northRoads, asphalt } from '../../../simulation/spadina.js';
import { parcels, audley, lowther175Ring } from './plan.js';
import { annexWall } from '../../../simulation/campus/annex.js';
import { edgeLots } from './edge-plan.js';
import { lots } from '../dupont/lots.js';
import { edgeLots as district } from '../dupont/edge-lots.js';
import { spadinaNorth } from './index.js';
import { annexEdges } from './edges.js';
import { dupont } from '../dupont/index.js';
import { dupontEdges } from '../dupont/extension.js';
import { backs } from '../buildings/bloor/backs.js';
import { library } from './library.js';
import { madison } from './madison.js';
import { roofLines } from './roof-lines.js';
import { doorPaths } from './walks.js';
import { motors } from '../buildings/assets.js';
import { planting } from '../landscape/house-flora.js';
import { ShapeUtils, Vector2 } from 'three';

const read = (path) => readFileSync(new URL('../../../../' + path, import.meta.url));
const plans = JSON.parse(read('tests/spadina-dupont.json'));
const survey = new Map([
  [357880, [8.62, lowther175Ring, 'Annex return / 173 Lowther Avenue · 359953']],
  [357501, [10.05, audley, 'Annex return / 63–65 Kendal Avenue · 357506']],
  ...parcels.map(([id, h, label, p]) => [id, [h, p, label]]),
  ...edgeLots.map(([id, h, label, , p]) => [id, [h, p, label]]),
  ...Object.entries({ ...lots, ...district }).map(([id, [h, p]]) => [+id, [h, p, plans[id]]]),
]);
const area = (p) =>
  p.reduce((s, [x, y], i) => {
    const [u, t] = p[(i + 1) % p.length];
    return s + 0.5 * (x * t - y * u);
  }, 0);
let facets = 0;
for (const [id, [nodes, faces]] of Object.entries(roofLines)) {
  const [, p] = survey.get(+id),
    points = [...p, ...nodes];
  const edges = new Map();
  const total = faces.reduce((sum, indices) => {
    facets++;
    const q = indices.map((i) => points[i]);
    const triangles = ShapeUtils.triangulateShape(
      q.map(([x, y]) => new Vector2(x, y)),
      [],
    );
    const surface = triangles.reduce((s, triangle) => s + Math.abs(area(triangle.map((j) => q[j]))), 0);
    assert(Math.abs(surface - Math.abs(area(q))) < 0.005, 'Self-intersection ' + id);
    for (const [j, i] of indices.entries()) {
      const b = indices[(j + 1) % indices.length],
        key = [Math.min(i, b), Math.max(i, b)].join('/');
      edges.set(key, (edges.get(key) ?? 0) + 1);
    }
    return sum + surface;
  }, 0);
  for (const [key, count] of edges)
    assert.equal(count, +key.split('/')[1] < p.length ? 1 : 2, 'Open ridge ' + id + ' ' + key);
  for (let i = 0; i < p.length; i++)
    assert(edges.has([i, (i + 1) % p.length].sort((a, b) => a - b).join('/')), 'Missing eave ' + id);
  assert(Math.abs(area(p) - total) < 0.006, 'Coverage ' + id);
}
for (const [id, [page, , , line]] of Object.entries(madison)) {
  assert(page > 52 && page < 101 && survey.has(+id) && /[adp]/.test(line), 'Check inventory ' + id);
}

supply('../autos.mesh', read('assets/autos.mesh'));
// Texture index is inert here. Only world positions, UVs and normals are
// checked. The material catalogue is supplied by the full city compiler.
scene.ids.matAutoTrim = 1;
scene.currentCity = { lights: [] };
group('Bloor / side street return 357491');
library(backs.find(([id]) => id === 357491)[2]);
const lib = scene.v.length;
spadinaNorth();
annexEdges();
const annex = scene.v.length - lib;
dupont();
dupontEdges();
const groups = new Map(),
  circle = [],
  madisonApron = [];
function covers([a, b, c], x, y) {
  const cross = (p, q) => (q.x - p.x) * (y - p.y) - (q.y - p.y) * (x - p.x);
  const f = [cross(a, b), cross(b, c), cross(c, a)];
  return Math.max(...f) <= 1e-7 || Math.min(...f) >= -1e-7;
}
for (const [i, [label, first]] of scene.groups.entries()) {
  const end = scene.groups[i + 1]?.[1] ?? scene.v.length;
  const bounds = [Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity];
  for (let j = first; j < end; j++) {
    const { p, n, u, v } = scene.v.at(j);
    assert(Number.isFinite(p.x + p.y + p.z + n.x + n.y + n.z + u + v), 'Nonfinite ' + label);
    bounds[0] = Math.min(bounds[0], p.x);
    bounds[1] = Math.min(bounds[1], p.y);
    bounds[2] = Math.min(bounds[2], p.z);
    bounds[3] = Math.max(bounds[3], p.x);
    bounds[4] = Math.max(bounds[4], p.y);
    bounds[5] = Math.max(bounds[5], p.z);
  }
  assert((end - first) % 3 === 0 && end > first, 'Empty ' + label);
  groups.set(label, bounds);
  if (label.endsWith(' · 357190')) {
    for (let j = first; j < end; j += 3) {
      const tri = [0, 1, 2].map((n) => scene.v.at(j + n).p);
      if (tri.every((q) => Math.abs(q.z - 0.185) < 0.0001)) madisonApron.push(tri);
    }
  }
  if (label.endsWith(' · 357471')) {
    // The stair bulkhead is 14.24 m. Measure the real roof of the body
    // on its west wing, independently of this small rooftop projection.
    let max = -Infinity;
    for (let j = first; j < end; j++) {
      const { p } = scene.v.at(j);
      if (p.x < -47) max = Math.max(max, p.z);
    }
    assert(max >= 12 && max < 12.35, '40 Walmer main roof ' + max);
  }
  if (label.includes('The Vincennes'))
    for (let j = first; j < end; j += 3) {
      const tri = [0, 1, 2].map((a) => scene.v.at(j + a).p);
      if (tri.every((p) => Math.abs(p.z - 0.186) < 0.0001)) circle.push(tri);
    }
}
for (const [id, [h, p, label]] of survey) {
  const candidates = [...groups].filter(
    ([key]) => key === label || (key.endsWith(' · ' + id) && key.includes(label)),
  );
  assert.equal(candidates.length, 1, 'Unresolved ' + id + ' ' + label);
  const [[, [l, b, base, r, t, top]]] = candidates;
  for (const [x, y] of p)
    assert(x >= l - 0.2 && x <= r + 0.2 && y >= b - 0.2 && y <= t + 0.2, 'Outside ' + id);
  assert(base < top && top >= h - 0.25, 'Elevation ' + id + ' ' + [top, h]);
}
for (const [id, x, y] of [
  [357778, 110.414, 1370.036],
  [357894, 111.142, 1375.552],
  [357255, 138.206, 1361.154],
  [357880, -98.041, 863.667],
]) {
  const doors = doorPaths.filter((p) => p.id === id);
  assert.equal(doors.length, 1, 'Single residential entry ' + id);
  assert(Math.hypot(doors[0].entry.x - x, doors[0].entry.y - y) < 0.005, 'Approach moved ' + id);
}
const shared181 = doorPaths.filter((p) => p.id === 357190);
assert.equal(shared181.length, 2, 'Madison must retain both independent front doors');
for (const [j, p] of shared181.entries()) {
  assert(Math.abs(p.entry.y - (1424.31 + j * 1.1)) < 0.003 && p.entry.x > 243, 'Madison slot ' + j);
  for (const f of [-0.22, 0, 0.22])
    for (let s = p.yStart + 0.016; s < p.d - 0.024; s += 0.027) {
      const x = p.entry.x - s * p.k.x + f * p.k.y,
        y = p.entry.y - s * p.k.y - f * p.k.x;
      assert(!annexWall(x, y), 'Solid wall in Madison slot ' + [j, f, s]);
      assert(
        madisonApron.some((tri) => covers(tri, x, y)),
        'Missing central paving ' + [j, f, s],
      );
    }
}
for (const { id, entry: p, k, width, yStart, d, road, bend } of doorPaths) {
  if ([357501, 359952, 358027].includes(id)) {
    // The arch, the repositioned stoop and the open portico need space
    // all the way to the pavement, including the width of both shoulders.
    const station =
      id === 357501 ? [-88.34, 1349.295] : id === 358027 ? [74.056, 1038.997] : [-76.21, 865.855];
    assert(Math.hypot(p.x - station[0], p.y - station[1]) < 0.003, 'Shifted door ' + id);
    for (let s = yStart + 0.365; s < d + 0.264; s += 0.031) {
      for (const f of [-0.424, 0, 0.424])
        assert(!annexWall(p.x - s * k.x + f * k.y, p.y - s * k.y - f * k.x), 'Solid wall in approach ' + id);
    }
  }
  if (id === 360456) {
    // The measured approach turns across two walk segments. Test the actual
    // horizontal triangles, not only endpoints and logical path lengths.
    for (let a = yStart + 0.013; a < d; a += 0.027)
      assert(
        circle.some((tri) => covers(tri, p.x - a * k.x, p.y - a * k.y)),
        'Gap at Walmer Circle ' + a,
      );
  }
  assert(road && Number.isFinite(d) && d > yStart && width > 0.32, 'Walk ' + id);
  for (let j = 0; j <= 16; j++) {
    const t = Math.min(1, 0.452 / (d - yStart) + j / 16),
      s = yStart + t * (d - yStart);
    const x = p.x - s * k.x + t * bend * k.y,
      y = p.y - s * k.y - t * bend * k.x;
    assert(!asphalt(northRoads, x, y), 'Path in road ' + id);
    for (const o of scene.obstacles) {
      const dx = Math.max(o.left - x, x - o.right, 0),
        dy = Math.max(o.bottom - y, y - o.top, 0);
      assert(dx * dx + dy * dy >= 0.315 ** 2, 'Blocked approach ' + id + ' ' + JSON.stringify(o));
    }
  }
}
console.log({
  groups: scene.groups.length,
  municipal: survey.size,
  roofLayouts: Object.keys(roofLines).length,
  facets,
  inventory: Object.keys(madison).length,
  walks: doorPaths.length,
  blocks: scene.obstacles.length,
  vehicles: motors.reduce((s, m) => s + m.sites.length, 0),
  planting: planting.length,
  triangles: { library: lib / 3, annex: annex / 3, dupont: (scene.v.length - lib - annex) / 3 },
});
