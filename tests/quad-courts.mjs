// Check the first surface actually visible from overhead, using the
// packaged mesh rather than the dimensions used to author the roofs.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { addRanges, campusTriangles } from '../tools/campus-triangles.js';

const read = (path) => readFileSync(path, 'utf8');
const catalogue = JSON.parse(read('data/catalogue.js').split(' = ')[1].trim().slice(0, -1)).Campus;
const groups = JSON.parse(read('.cache/Campus-groups.json'));
const spans = new Map();
const tests = [];
function probe(name, x, y, low, high, material) {
  tests.push({ name, x, y, low, high, material, top: -Infinity });
}
// No upper storey over the Wycliffe light court. The shadows on the
// paving come from the east dormitory and the two unequal links.
for (const x of [729.18, 730.41, 731.55, 732.713, 733.396])
  for (const y of [188.7, 190.3, 191.51, 192.904]) probe('open court', x, y, 0.147, 0.19);
for (const y of [188.12, 190.352, 192.36]) probe('passage', 726.019, y, 6.22, 6.765);
for (const y of [181.293, 183.133, 185.249]) probe('south link', 731.31, y, 10.085, 10.548);
probe('library western slope', 701.08, 173.321, 12.67, 14.932);
probe('dormitory', 739.779, 191.12, 17.6, 17.877);
for (const y of [297.87, 304.62, 313.45, 324.23, 335.74])
  probe('ravine planting', 812.719, y, 12.7, 13.011, 0.0217);
for (const x of [819.287, 825.31, 828.87]) probe('south planting', x, 298.77, 12.7, 13.011, 0.0217);
probe('south exhaust', 829.869, 309.01, 13.351, 13.425);
probe('north exhaust', 834.78, 334.099, 13.54, 13.62);
probe('raised west cover', 821.47, 321.675, 16.67, 16.762);
probe('plant roof', 842.47, 324.138, 16.265, 16.342);
probe('service lane', 831.12, 313.746, 12.56, 12.625);
// UC Union. The former solid hip hid the entire lower fan deck.
probe('auditorium ridge', 519.691, 131.491, 11.19, 11.33);
probe('union link', 500.871, 137.543, 9.63, 9.65);
probe('east deck', 526.034, 142.283, 8.02, 8.05);
probe('west deck', 508.473, 139.716, 8.02, 8.05);
for (const x of [506.916, 514.523, 523.546]) probe('duct', x, 138.223, 9.168, 9.201);
for (const [x,y,r] of [
  [508.514,138.463,.672],[511.92,139.01,.311],[515.925,138.855,.61],[519.8,138.69,.82],
  [511.717,142.393,.56],[516.462,142.886,.723],[525.254,141.11,.581],
]) {
  probe('fan grille', x, y, 8.672, 8.713);
  for(const [u,v] of [[-1,0],[1,0],[0,-1],[0,1]])
    probe('fan surround', x+u*r*.9, y+v*r*.9, 8.631, 8.641);
}
const locations = [
  ['Wycliffe College / Hoskin', t => t.x >= 700 && t.x < 800],
  ['Bora Laskin Law Library / limestone', t => t.x >= 800],
  ['79 St George / Helen Gardiner', t => t.x < 700],
];
for (const [title, inBounds] of locations) {
  const matched = groups.filter((g) => g.name.startsWith(title));
  assert.equal(matched.length, 1, title);
  addRanges(spans, matched[0], tests.filter(inBounds));
}
assert(tests.every(t => locations.filter(([,inside]) => inside(t)).length === 1));
for (const { p, material, indices, runs } of campusTriangles(read, catalogue, spans)) {
  for (const [points, begin, end] of runs) {
    for (let j = begin; j < end; j += 3) {
      const a = indices[j] * 3,
        b = indices[j + 1] * 3,
        c = indices[j + 2] * 3;
      const dx = p[b] - p[a],
        dy = p[b + 1] - p[a + 1],
        ex = p[c] - p[a],
        ey = p[c + 1] - p[a + 1];
      const det = dx * ey - dy * ex;
      if (Math.abs(det) < 1e-9) continue;
      const x1 = Math.min(p[a], p[b], p[c]),
        x2 = Math.max(p[a], p[b], p[c]);
      const y1 = Math.min(p[a + 1], p[b + 1], p[c + 1]),
        y2 = Math.max(p[a + 1], p[b + 1], p[c + 1]);
      for (const t of points) {
        if (t.x < x1 || t.x > x2 || t.y < y1 || t.y > y2) continue;
        const x = t.x - p[a],
          y = t.y - p[a + 1];
        const u = (x * ey - y * ex) / det,
          v = (dx * y - dy * x) / det;
        if (u < 0 || v < 0 || u + v > 1) continue;
        const z = (1 - u - v) * p[a + 2] + u * p[b + 2] + v * p[c + 2];
        if (z > t.top) Object.assign(t, { top: z, face: Math.sign(det), hit: material[a / 3] });
      }
    }
  }
}
const failed = tests.filter(
  (t) =>
    t.top < t.low ||
    t.top > t.high ||
    t.face !== 1 ||
    (t.material !== undefined && t.hit !== Math.fround(t.material)),
);
assert.deepEqual(failed, []);
console.log(
  tests.length,
  'vertical sections through Wycliffe court, library planting and UC Union roof, fans and ducts.',
);
