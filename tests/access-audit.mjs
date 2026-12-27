import { westOffset, cols, rows } from '../src/simulation/campus/grid.js';
// Topological audit independent of the guide graph. Probe the real free-walk
// rule on a regular lattice. The grid is a diagnostic, not proof that every
// physically passable sub-grid gap is connected.
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { pathToFileURL } from 'node:url';
import { PNG } from 'pngjs';
import { Controller } from '../src/simulation/controller.js';
import { blocked as campus } from '../src/simulation/campus/scene.js';
import { blocked as china, surface as street } from '../src/simulation/chinatown/scene.js';
import { surface as grade } from '../src/simulation/campus/grade.js';

const input = (key) => gunzipSync(Buffer.from(fs.readFileSync('data/' + key + '.js', 'ascii').split('"')[1], 'base64'));
export function load(zone) {
  const meta = JSON.parse(fs.readFileSync('data/catalogue.js', 'utf8').trim().split(' = ')[1].slice(0, -1))[zone];
  const sim = new Controller(zone);
  const sites = input(zone + '/sites');
  sim.colliders(new Float32Array(sites.buffer, sites.byteOffset + 4, meta.boxes * 4));
  if (sim.campus) {
    sim.install(input(zone + '/paths'), true);
    sim.install(input(zone + '/guide'), false);
  }
  const blocked = sim.campus ? campus : china;
  // Use local bins even when auditing the previous game's all-box scan.
  const grid = new Map(),
    empty = [];
  for (const r of sim.sim.boxes) {
    for (let y = Math.floor((r.bottom - 0.3) / 8); y <= Math.floor((r.top + 0.3) / 8); ++y)
      for (let x = Math.floor((r.left - 0.3) / 8); x <= Math.floor((r.right + 0.3) / 8); ++x) {
        const i = x + y * 1024;
        if (!grid.has(i)) grid.set(i, []);
        grid.get(i).push(r);
      }
  }
  const pass = (x, y) => !blocked(x, y, grid.get(Math.floor(x / 8) + Math.floor(y / 8) * 1024) ?? empty);
  return { meta, sim, pass, height: sim.campus ? grade : street };
}

export function inventory() {
  const { features, boundary } = JSON.parse(gunzipSync(fs.readFileSync('assets/Campus/walks.json.gz')));
  const ring = [...boundary.matchAll(/(-?[\d.]+) (-?[\d.]+)/g)].map(([, x, y]) => [Number(x), Number(y)]);
  function inside(x, y) {
    let b = ring.at(-1),
      result = false;
    for (const a of ring) {
      if (a[1] > y !== b[1] > y && x < a[0] + ((y - a[1]) * (b[0] - a[0])) / (b[1] - a[1])) result = !result;
      b = a;
    }
    return result;
  }
  const rows = [];
  for (const [id, t, points] of features) {
    if (
      !['footway', 'steps', 'path', 'pedestrian'].includes(t.highway) ||
      t.area === 'yes' ||
      t.access === 'private' ||
      t.access === 'no' ||
      t.foot === 'no' ||
      t.indoor === 'yes' ||
      t.tunnel === 'yes' ||
      t.bridge === 'yes' ||
      (t.level && Number(t.level) !== 0) ||
      (t.layer && Number(t.layer) !== 0)
    )
      continue;
    const samples = [];
    for (let j = 1; j < points.length; ++j) {
      const [x, y] = points[j - 1],
        [u, v] = points[j];
      const n = Math.ceil(Math.hypot(u - x, v - y) * 2);
      for (let k = 0; k < n; k++) {
        const a = x + ((u - x) * (k + 0.5)) / n,
          b = y + ((v - y) * (k + 0.5)) / n;
        if (inside(a, b)) samples.push([a, b]);
      }
    }
    if (samples.length) rows.push([id, t.highway, samples]);
  }
  return rows;
}
export function audit(zone, dir) {
  const { pass, meta, height, sim } = load(zone);
  const [left, bottom, scale, width, depth] = sim.campus ? [-westOffset, -460, 2, cols, rows] : [-100, -110, 6, 1980, 1260];
  const n = width * depth;
  const cells = new Int32Array(n),
    floor = new Float32Array(n);
  let open = 0,
    ledges = 0,
    uncharted = 0;
  for (let j = 0, k = 0; j < depth; j++)
    for (let i = 0; i < width; ++i, ++k) {
      const x = left + i / scale,
        y = bottom + j / scale;
      if (!pass(x, y)) continue;
      ++open;
      if (sim.campus && !sim.guide.edges[k]) ++uncharted;
      cells[k] = -1;
      floor[k] = height(x, y);
      if (i && cells[k - 1] && Math.abs(floor[k - 1] - floor[k]) > 0.4) ++ledges;
      if (j && cells[k - width] && Math.abs(floor[k - width] - floor[k]) > 0.4) ++ledges;
    }
  const queue = new Int32Array(open);
  const groups = [];
  for (let i = 0; i < n; ++i) {
    if (cells[i] !== -1) continue;
    const tag = groups.length + 1;
    let tail = 1;
    queue[0] = i;
    cells[i] = tag;
    for (let head = 0; head < tail; head++) {
      const k = queue[head];
      for (let next of [k + 1, k - 1, k + width, k - width]) {
        if (cells[next] !== -1 || Math.abs(floor[k] - floor[next]) > 0.42) continue;
        const x = left + ((k % width) + (next % width)) / (2 * scale);
        const y = bottom + (Math.floor(k / width) + Math.floor(next / width)) / (2 * scale);
        if (!pass(x, y)) continue;
        cells[next] = tag;
        queue[tail++] = next;
      }
    }
    const k = queue[Math.floor(tail / 2)];
    groups.push({
      tag,
      area: Math.round((tail / (scale * scale)) * 100) / 100,
      point: [left + (k % width) / scale, bottom + Math.floor(k / width) / scale],
    });
  }
  groups.sort((a, b) => b.area - a.area);
  const main = groups[0].tag;
  const connected = (x, y) => cells[Math.round((y - bottom) * scale) * width + Math.round((x - left) * scale)] === main;
  const stats = {
    zone,
    scale,
    samples: n,
    staticBoxes: meta.boxes,
    openArea: open / scale ** 2,
    mainArea: groups[0].area,
    disconnected10m2: groups.filter((g) => g.area >= 10).length - 1,
    largestIslands: groups.slice(1, 10),
    steepNeighbours: ledges,
    offGuideArea: uncharted / scale ** 2,
    stops: meta.stops.length,
    blockedStops: [],
    isolatedStops: [],
  };
  meta.stops.forEach(([x, y], i) => {
    if (!pass(x, y)) stats.blockedStops.push(i + 1);
    if (
      !connected(x, y) &&
      ![
        [0, 0.5],
        [0, -0.5],
        [0.5, 0],
        [-0.5, 0],
      ].some(([a, b]) => connected(x + a, y + b))
    )
      stats.isolatedStops.push(i + 1);
  });
  if (sim.campus) {
    const ways = inventory();
    const bad = [];
    const totals = (stats.osm = { ways: ways.length, samples: 0, free: 0, nearMain: 0, steps: 0, nearSteps: 0 });
    // Within 1.0 m of reachable, physically open ground. A centreline can
    // legitimately run inside a modelled wall, column or planted island.
    const offsets = [];
    for (let x = -2; x <= 2; x++) for (let y = -2; y <= 2; y++) if (x * x + y * y <= 4) offsets.push([x / 2, y / 2]);
    offsets.sort(([a, b], [c, d]) => a * a + b * b - c * c - d * d);
    for (const [id, kind, points] of ways) {
      let missed = 0;
      for (const [x, y] of points) {
        ++totals.samples;
        if (pass(x, y)) ++totals.free;
        const near = offsets.some(
          ([u, v]) =>
            Math.hypot(x - Math.round((x + u) * 2) / 2, y - Math.round((y + v) * 2) / 2) <= 1 &&
            connected(x + u, y + v),
        );
        if (near) ++totals.nearMain;
        else ++missed;
        if (kind === 'steps') {
          ++totals.steps;
          if (near) ++totals.nearSteps;
        }
      }
      if (missed) bad.push({ id, kind, missed, total: points.length, from: points[0], to: points.at(-1) });
    }
    if (dir)
      fs.writeFileSync(
        dir + '/missed.json',
        JSON.stringify(
          bad.sort((a, b) => b.missed - a.missed),
          null,
          2,
        ),
      );
  }
  if (dir) {
    const image = new PNG({ width, height: depth });
    for (let i = 0; i < n; i++) {
      const k = 4 * ((depth - 1 - Math.floor(i / width)) * width + (i % width));
      const c = cells[i] === main ? 0x82d9ad : cells[i] ? 0xeb9947 : 0x14232b;
      image.data.writeUInt32BE((c * 256 + 255) >>> 0, k);
    }
    fs.writeFileSync(dir + '/' + zone + '.png', PNG.sync.write(image));
    fs.writeFileSync(dir + '/' + zone + '.json', JSON.stringify(stats, null, 2) + '\n');
  }
  return stats;
}
if (import.meta.url === pathToFileURL(process.argv[1] ?? '.').href) {
  const dir = process.env.EVIDENCE;
  if (dir) fs.mkdirSync(dir, { recursive: true });
  for (const zone of ['Chinatown', 'Campus']) console.log(JSON.stringify(audit(zone, dir)));
}
