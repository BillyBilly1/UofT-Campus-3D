// Audit delivered triangles by authoring group. Groups are NOT building IDs:
// a single college can span many of them, a street group can cover many lots.
// Usage: node tools/campus-envelope-audit.js [snapshot directory] [output.csv]
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { addRanges, campusTriangles } from './campus-triangles.js';
import assert from 'node:assert/strict';

const root = process.argv[2] || '.';
const read = (path) => readFileSync(join(root, path), 'utf8');
const catalogue = JSON.parse(read('data/catalogue.js').split(' = ')[1].trim().slice(0, -1)).Campus;
const snapshot = existsSync(join(root, 'groups.json'));
const groups = JSON.parse(read(snapshot ? 'groups.json' : '.cache/Campus-groups.json'));
const world = JSON.parse(read(snapshot ? 'world.json' : 'docs/world.json')).filter((g) => g.zone === 'Campus');
const spans = new Map();
// Colour and gloss of the recessed surfaces in buildings/flues.js. This
// deliberately excludes passive weather caps, fans and unrelated dark roofs.
const lining = Math.fround(0.121);
const pigment = 0x17181a;
const mouths = [];
function addFloor(row, p, offsets, area) {
  // Endpoints may belong to different packets and have different indices.
  // Collect connected triangles in world coordinates at float32 precision.
  const vertices = offsets.map((i) => [p[i], p[i + 1], p[i + 2]]);
  const keys = vertices.map((v) => v.join(','));
  const adjacent = new Set(keys.map((k) => row.floors.get(k)).filter(Boolean));
  const floor = adjacent.values().next().value ?? { points: new Map(), triangles: 0, area: 0 };
  for (const other of adjacent) {
    if (other === floor) continue;
    for (const [k, v] of other.points) {
      floor.points.set(k, v);
      row.floors.set(k, floor);
    }
    floor.area += other.area;
    floor.triangles += other.triangles;
  }
  keys.forEach((k, i) => {
    row.floors.set(k, floor);
    floor.points.set(k, vertices[i]);
  });
  floor.triangles++;
  floor.area += area;
}
const stats = groups.map((g, i) => {
  assert.equal(g.name, world[i].name);
  const row = {
    total: 0,
    glazed: 0,
    facade: 0,
    above: 0,
    biggestWall: 0,
    biggestDeck: 0,
    finishes: new Set(),
    floors: new Map(),
  };
  addRanges(spans, g, row);
  return row;
});
const parts = () => campusTriangles(read, catalogue, spans);
for (const { p, rgb, material, indices, pane, runs } of parts()) {
  for (const [row, start, end] of runs) {
    row.total += (end - start) / 3;
    if (pane) row.glazed += (end - start) / 3;
    assert(end <= indices.length && start >= 0 && end % 3 === 0);
    for (let i = start; i < end; i += 3) {
      const a = indices[i] * 3,
        b = indices[i + 1] * 3,
        c = indices[i + 2] * 3;
      row.finishes.add(material[indices[i]]);
      const x = p[b] - p[a],
        y = p[b + 1] - p[a + 1],
        z = p[b + 2] - p[a + 2];
      const u = p[c] - p[a],
        v = p[c + 1] - p[a + 1],
        w = p[c + 2] - p[a + 2];
      const nx = y * w - z * v,
        ny = z * u - x * w,
        nz = x * v - y * u;
      const area = Math.sqrt(nx * nx + ny * ny + nz * nz) * 0.5;
      if (
        material[indices[i]] === lining &&
        rgb[indices[i]] === pigment &&
        nz > 0 &&
        p[a + 2] > 4 &&
        z === 0 &&
        w === 0
      )
        addFloor(row, p, [a, b, c], area);
      if (Math.abs(nz) < area * 0.44) {
        row.facade += area;
        if (!pane) row.biggestWall = Math.max(row.biggestWall, area);
      } else if (nz > area && (p[a + 2] + p[b + 2] + p[c + 2]) / 3 > 5) {
        row.above += area;
        row.biggestDeck = Math.max(row.biggestDeck, area);
      }
    }
  }
}
const lines = [
  'group,name,source,triangles,glass_triangles,finish_codes,vertical_m2,upward_over_5m_m2,max_wall_triangle_m2,max_upper_triangle_m2',
];
const quote = (x) => '"' + String(x).replaceAll('"', '""') + '"';
let total = 0;
stats.forEach((row, i) => {
  const g = world[i];
  // Moving traffic has no static spans. Never report its nominal triangle count as a surface.
  if (!groups[i].spans?.length) return;
  assert.equal(groups[i].triangles, row.total, g.name);
  total += row.total;
  for (const floor of new Set(row.floors.values())) {
    const points = Array.from(floor.points.values());
    const [x, y, z] = [0, 1, 2].map((j) => points.reduce((n, p) => n + p[j], 0) / points.length);
    const probes = [[x, y], ...points.map(([u, v]) => [x + 0.58 * (u - x), y + 0.58 * (v - y)])];
    mouths.push({
      id: g.id,
      name: g.name,
      x,
      y,
      z,
      triangles: floor.triangles,
      area: floor.area,
      probes,
      hit: Infinity,
    });
  }
  lines.push(
    [
      g.id,
      quote(g.name),
      quote(g.file),
      row.total,
      row.glazed,
      row.finishes.size,
      ...[row.facade, row.above, row.biggestWall, row.biggestDeck].map((x) => x.toFixed(2)),
    ].join(','),
  );
});
const out = process.argv[3] || 'qa/campus-detail/envelopes.csv';
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, lines.join('\n') + '\n');
console.log(lines.length - 1, 'Campus groups,', total, 'triangles,', spans.size, 'packets');

// Trace vertical rays from each lining through the actual surrounding
// triangles, including neighbouring groups. Use conservative spatial bins.
// A hit can be intentional (e.g. an overhanging tree), so report its source.
if (mouths.length) {
  const bins = new Map(),
    names = new Map(stats.map((row, i) => [row, world[i].id]));
  const cell = (x) => Math.floor(x / 4),
    key = (u, v) => 4096 * u + v;
  for (const m of mouths)
    for (const [x, y] of m.probes) {
      const k = key(cell(x), cell(y));
      if (!bins.has(k)) bins.set(k, []);
      bins.get(k).push({ x, y, m });
    }
  for (const { p, indices, runs } of parts())
    for (const [row, start, end] of runs) {
      for (let i = start; i < end; i += 3) {
        const a = 3 * indices[i],
          b = 3 * indices[i + 1],
          c = 3 * indices[i + 2];
        const maxZ = Math.max(p[a + 2], p[b + 2], p[c + 2]);
        if (maxZ <= 4) continue;
        const ax = p[a],
          ay = p[a + 1],
          bx = p[b],
          by = p[b + 1],
          cx = p[c],
          cy = p[c + 1];
        const dx = bx - ax,
          dy = by - ay,
          ex = cx - ax,
          ey = cy - ay;
        const det = dx * ey - dy * ex;
        if (Math.abs(det) < 1e-10) continue;
        const l = Math.min(ax, bx, cx),
          r = Math.max(ax, bx, cx),
          s = Math.min(ay, by, cy),
          t = Math.max(ay, by, cy);
        for (let u = cell(l); u <= cell(r); u++)
          for (let v = cell(s); v <= cell(t); v++) {
            const rays = bins.get(key(u, v));
            if (!rays) continue;
            for (const { x, y, m } of rays) {
              if (maxZ <= m.z + 0.002 || x < l || x > r || y < s || y > t) continue;
              const f = ((x - ax) * ey - (y - ay) * ex) / det,
                g = (dx * (y - ay) - dy * (x - ax)) / det;
              if (f < 0 || g < 0 || f + g > 1) continue;
              const h = p[a + 2] + f * (p[b + 2] - p[a + 2]) + g * (p[c + 2] - p[a + 2]) - m.z;
              if (h > 0.002 && h < m.hit) {
                m.hit = h;
                m.source = names.get(row);
              }
            }
          }
      }
    }
  const csv = ['group,name,x,y,floor_z,floor_triangles,area_m2,hit_above_m,hit_group'];
  mouths.sort((a, b) => a.id.localeCompare(b.id) || a.x - b.x || a.y - b.y);
  for (const m of mouths)
    csv.push(
      [
        m.id,
        quote(m.name),
        ...[m.x, m.y, m.z].map((n) => n.toFixed(3)),
        m.triangles,
        m.area.toFixed(4),
        isFinite(m.hit) ? m.hit.toFixed(3) : '',
        m.source || '',
      ].join(','),
    );
  writeFileSync(join(dirname(out), 'flues.csv'), csv.join('\n') + '\n');
  console.log(
    mouths.length,
    'individual flue linings,',
    mouths.filter((m) => m.hit < Infinity).length,
    'with geometry overhead',
  );
}
