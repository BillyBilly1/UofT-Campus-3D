// One metre in both districts. Keep source rings in metres. Quantize only
// at the packet boundary. The guide and terrain have independent resolutions.
import fs from 'node:fs';
import { bloorLot, bloorRoofs, bloorTrees } from './bloor.js';
import { gzipSync } from 'node:zlib';
import { ShapeUtils, Vector2 } from 'three';
import { pathToFileURL } from 'node:url';
import { campusAccess, streetAccess } from './walkable.js';
import { north, siteAxis } from '../src/simulation/campus/site-levels.js';
import { bridgeSurface } from '../src/simulation/campus/bridge.js';
import { approaches } from '../src/simulation/campus/approaches.js';
import { links } from '../src/world/campus/streets/walk-links.js';
// Existing paving in streets/access.js. These map rings connect the
// entrances without adding a duplicate rendered surface.
const entries = [
  {
    points: [
      [5.3, 198.93],
      [64.16, 199.38],
      [97.38, 198.95],
      [125.03, 198.46],
      [131.01, 195.72],
    ],
    width: 2.57,
  },
  {
    points: [
      [4.22, 213.92],
      [64.59, 214.32],
      [92.84, 214.02],
      [127.48, 214.32],
      [129.48, 216.08],
    ],
    width: 2.32,
  },
  {
    points: [
      [64.37, 158.35],
      [64.47, 206.64],
      [64.54, 253.95],
      [89.88, 253.59],
      [93.05, 250.83],
      [92.84, 214.02],
      [92.79, 206.18],
    ],
    width: 2.59,
  },
  {
    points: [
      [131.01, 195.72],
      [131.06, 214.54],
      [161.32, 214.39],
      [161.89, 195.57],
      [131.01, 195.72],
    ],
    width: 2.77,
  },
  {
    points: [
      [129.48, 216.08],
      [129.85, 245.75],
    ],
    width: 3.87,
  },
  {
    points: [
      [161.32, 214.39],
      [164.47, 216.32],
      [164.56, 245.91],
      [165.89, 272.29],
    ],
    width: 3.93,
  },
  {
    points: [
      [352.82, -239.4],
      [353.89, -196.48],
    ],
    width: 4.45,
    z: 0.17,
  },
  {
    points: [
      [389.45, -333.04],
      [389.4, -320.87],
      [385.73, -317.84],
      [384.98, -310.13],
      [352.46, -309.55],
    ],
    width: 3.1,
    z: 0.175,
  },
];
const read = (key) => JSON.parse(fs.readFileSync('assets/Campus/survey/' + key + '.json'));
const cols = 2880,
  rows = 2340;
const out = '.cache/survey/';
function triangulate(polygon) {
  const rings = polygon.map((ring) => ring.map(([x, y]) => new Vector2(x, y)));
  const faces = ShapeUtils.triangulateShape(rings[0], rings.slice(1));
  return { faces, points: rings.flat() };
}
function writer(magic) {
  let bytes = Buffer.alloc(65536),
    i = 0;
  function grow(n) {
    if (i + n > bytes.length) {
      const b = Buffer.alloc((i + n) * 2);
      bytes.copy(b);
      bytes = b;
    }
  }
  function append(b) {
    grow(b.length);
    bytes.set(b, i);
    i += b.length;
  }
  append(Buffer.from(magic));
  return {
    u8(n) {
      grow(1);
      bytes.writeUInt8(n, i++);
    },
    u16(n) {
      grow(2);
      i = bytes.writeUInt16LE(n, i);
    },
    int(n) {
      grow(4);
      i = bytes.writeInt32LE(n, i);
    },
    float(n) {
      if (!Number.isFinite(n)) throw Error('Invalid measurement');
      grow(4);
      i = bytes.writeFloatLE(n, i);
    },
    append,
    save(key) {
      fs.writeFileSync(out + key + '.gz', gzipSync(bytes.subarray(0, i), { level: 6 }));
    },
  };
}
export function campus() {
  const w = writer('UTW4'),
    layers = read('layers'),
    surfaces = read('surfaces');
  const kinds = ['', '', 'curbs', 'crossings', 'lines', 'steps', 'facades', 'planting', 'bands', 'joints'];
  // The survey roof has no ID. Match its boundary to the same civic walls
  // as the new building, leaving the original survey and map rings intact.
  const walls = read('facades');
  const replacedRoof = bloorRoofs();
  const keyXY = (x, y) => x.toFixed(2) + ',' + y.toFixed(2);
  const parliament = new Set(walls.filter(r => r[8] === 137696).map(r => keyXY(r[0],r[1])));
  for (const key of layers) {
    if (typeof key === 'number') {
      const { surface, z, polygons } = surfaces[key];
      let vertices = [],
        indices = [];
      for (const polygon of polygons) {
        if (surface === 9 && replacedRoof(z, polygon[0])) continue;
        if (surface === 9 && polygon[0].length === parliament.size &&
            polygon[0].every(([x,y]) => parliament.has(keyXY(x,y)))) continue;
        const { faces, points } = triangulate(polygon);
        for (const face of faces) for (const id of face) indices.push(id + vertices.length);
        for (const p of points) vertices.push(p);
      }
      if (!indices.length) continue;
      w.u8(1);
      w.int(indices.length / 3);
      w.int(vertices.length);
      w.int(surface);
      w.float(z);
      for (const { x, y } of vertices) {
        w.int(Math.round(x * 100));
        w.int(Math.round(y * 100));
      }
      for (const i of indices) w.int(i);
    } else {
      const kind = kinds.indexOf(key),
        features = key === 'facades' ? walls.filter(r => r[8] !== 137696 && !bloorLot(r[8])) : read(key);
      if (kind < 2) throw Error('Unknown layer ' + key);
      w.u8(kind);
      w.int(features.length);
      for (const row of features) {
        if (row.length !== [0, 0, 4, 3, 4, 5, 9, 7, 4, 4][kind]) throw Error('Wrong number of columns in ' + key);
        // Surveyed tree trunks coinciding with rebuilt stone or paving
        // are shifted onto the nearest verge, retaining the same specimen.
        if (key === 'planting' && row[0] < 17) {
          const [tag, x, y] = row;
          if (tag === 1 && y > 612 && y < 620 && x > 734 && x < 759) {
            const target = bloorTrees.get(Math.round(x));
            if (target) [row[1], row[2]] = target;
          }
          // The western display window and the prism need a clear apron.
          // Keep all three trees on the adjacent grass strip instead.
          if (tag === 1 && y > 619 && y < 622 && x > 408 && x < 428) {
            row[1] = x > 426 ? 451.97 : x > 415 ? 395.13 : 390.17;
          }
          // The south approach has an open centre lawn. Retain the tree
          // specimens on the flanks, away from the central walk and lamps.
          if ((tag === 1 || tag === 2) && y > -228 && y < -158 && x > 934 && x < 947) {
            row[1] = x < 940 ? 904 + 2.4*Math.cos(y) : 977 + 3.1*Math.sin(y);
            if (y > -167) row[2] = -175.5;
          }
          // The two measured Back Campus pitches supersede the older
          // verge through the middle. Tower Road already has its own row
          // of whips. Replant the large specimens along the grass strips
          // west and north of the fence without changing the random stream.
          if (x > 556.99 && x < 683.419 && y > 98.86 && y < 209.723) {
            if (tag === 1 || tag === 2) {
              if (y > 206.342) row.splice(1, 3, x, 210.89 + 0.384 * Math.sin(x), 0.113);
              else if (x > 675 && y > 125 && y < 126) row.splice(1, 3, 555.752, 127.171, 0.134);
              else if (x > 675) row.splice(1, 3, 555.071 + 0.322 * Math.sin(y), y - 2.113, 0.134);
              else {
                const u = y > 197 ? 616.31 : y > 190 ? 607.712 : y > 180 ? 659.657 : 590.559;
                row.splice(1, 3, u, 211.09 + 0.28 * Math.cos(u), 0.113);
              }
            }
            if (tag === 10 && y < 200) row.splice(1, 3, 555.953, 106.54, 0.137);
            if (tag === 11) row.splice(1, 3, 614.278, 207.809, 0.134);
          }
          if (tag === 1 && Math.abs(x - 704.484) < 0.01 && Math.abs(y + 382.835) < 0.01)
            row.splice(1, 3, 702.1, -386.3, 0.115);
          if (tag === 1 && Math.abs(x - 847.11) < 0.03 && Math.abs(y - 15.3) < 0.03) row.splice(1, 2, 849.81, 17.19);
          if (tag === 1 && Math.abs(x - 453.39) < 0.03 && Math.abs(y + 255.7) < 0.03)
            row.splice(1, 3, 455.24, -255.7, 0.164);
          if (tag === 1 && Math.abs(x - 453.79) < 0.03 && Math.abs(y + 262.1) < 0.03)
            row.splice(1, 3, 455.36, -262.1, 0.164);
          if (tag === 1 && x > 356.267 && x < 369.857 && y > -316.52 && y < -312.78) row[3] = 0.475;
          if (tag === 1 && Math.abs(x - 531.858) < 0.03 && Math.abs(y + 139.645) < 0.03)
            row.splice(1, 3, 531.858, -134.84, 0.105);
          // The tree in the #186 stone forecourt was on the principal
          // doorway axis. Keep it in the retained bed east of the paving.
          if (tag === 1 && Math.abs(x - 539.586426) < 0.016 && Math.abs(y + 134.657089) < 0.016)
            row.splice(1, 3, 543.182, -133.738, 0.095);
          // Keep the Odette entrance lintel clear of the crown at eye level.
          if (tag === 1 && Math.abs(x - 1276.99988) < 0.016 && Math.abs(y - 244.459412) < 0.016) row[1] += 0.55;
          if (tag === 4 && Math.abs(x - 818.869) < 0.03 && Math.abs(y - 15.87) < 0.03)
            row.splice(1, 3, 824.894, 21.341, 0.168);
          if (x > 812 && x < 858 && y > -64 && y < 83) {
            const ground = bridgeSurface(row[1], row[2]);
            if (ground !== null) row[3] = ground;
          }
        }
        row.forEach(w.float);
      }
    }
  }
  w.u8(0);
  w.save('campus');
}
export function college() {
  const { paving, curbs, lines } = read('college');
  let tris = [],
    area = 0;
  for (const { surface, rings } of paving) {
    const { points, faces } = triangulate(rings);
    for (const f of faces) {
      const [a, b, c] = f.map((i) => points[i]);
      area += Math.abs((b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x)) / 2;
      tris.push([a.x, a.y, b.x, b.y, c.x, c.y, surface]);
    }
  }
  console.log('College', tris.length, 'triangles', area.toFixed(3), 'm²');
  fs.writeFileSync(
    out + 'ground.dat',
    [tris, curbs, lines].map((a) => a.length + '\n' + a.map((r) => r.join(' ')).join('\n')).join('\n'),
  );
}
// Stroke a centreline at both sample densities. Links carry the surveyed
// surface elevation and width. Buildings still clip routes in Guide.safe.
function stroke(grid, resolution, { points, width }, tag) {
  const scale = resolution / 2,
    w = cols * scale,
    r = (width * resolution) / 2;
  for (let j = 1; j < points.length; j++) {
    const [[x, y], [u, v]] = points
      .slice(j - 1, j + 1)
      .map(([x, y]) => [(x + 40) * resolution, (y + 460) * resolution]);
    const dx = u - x,
      dy = v - y,
      l = dx * dx + dy * dy;
    if (!l) continue;
    for (let b = Math.floor(Math.min(y, v) - r); b <= Math.max(y, v) + r; b++)
      for (let a = Math.floor(Math.min(x, u) - r); a <= Math.max(x, u) + r; a++) {
        if (a <= 0 || a >= w - 1 || b <= 0 || b >= rows * scale - 1) throw Error('Walk link outside survey bounds');
        const t = Math.min(1, Math.max(0, ((a - x) * dx + (b - y) * dy) / l));
        if ((x + dx * t - a) ** 2 + (y + dy * t - b) ** 2 <= r * r) grid[b * w + a] = tag;
      }
  }
}
function expand(key, stride) {
  const bands = read(key),
    grid = new Uint8Array(bands.length * stride);
  for (let y = 0; y < bands.length; y++) {
    const row = bands[y];
    for (let i = 0; i < row.length; i += 3) grid.fill(row[i + 2], y * stride + row[i], y * stride + row[i + 1] + 1);
  }
  return grid;
}
function sourceTerrain() {
  const data = expand('terrain', cols * 3);
  for (const link of [...links, ...approaches]) stroke(data, 6, link, Math.round(link.z / 0.005) + 76);
  return data;
}
export function terrain(data = sourceTerrain(), filename = 'paths') {
  const w = writer('WALK'),
    width = cols * 3;
  for (let start = 0; start < data.length; start += width) {
    let runs = [];
    for (let x = 0; x < width; ) {
      let left = x,
        code = data[start + x++];
      while (x < width && data[start + x] === code) x++;
      if (code) runs.push([left, x - 1, code]);
    }
    w.u16(runs.length);
    for (const [l, r, z] of runs) {
      w.u16(l);
      w.u16(r);
      w.u8(z);
    }
  }
  w.save(filename);
}
// Three terrain samples per half-metre node. Check both inner samples
// of each edge, testing both sides of a diagonal through a narrow corner.
function freeEdges(data, free, edges, delta) {
  const width = cols * 3;
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < cols; i++) {
      const p = i + j * cols,
        code = data[3 * (i + j * width)];
      if (!code || i < 1 || j < 1 || i >= cols - 1 || j >= rows - 1) free[p] = 0;
      else {
        if (!free[p]) free[p] = 4;
        if (j >= 2150 && j <= 2206 && i >= 1036 && i <= 2038) {
          const x = i * 0.5 - 40,
            y = j * 0.5 - 460;
          if (north(x, y) && Math.abs(y - siteAxis(x)) < 7.13) free[p] |= 64;
        }
      }
    }
  const along = [1, width, -1, -width, width + 1, width - 1, -width - 1, 1 - width];
  for (let j = 1; j < rows - 1; ++j)
    for (let i = 1; i < cols - 1; ++i) {
      const p = i + j * cols;
      if (!free[p]) continue;
      const k = 3 * (i + j * width);
      let bits = 0;
      for (let m = 0; m < 8; m++) {
        if (!free[p + delta[m]] || !data[k + along[m]] || !data[k + 2 * along[m]]) continue;
        if (m >= 4) {
          const dx = m === 4 || m === 7 ? 1 : -1;
          const dy = m < 6 ? width : -width;
          if (
            !data[k + dx] ||
            !data[k + dy] ||
            !data[k + 2 * dx + dy] ||
            !data[k + dx + 2 * dy] ||
            !data[k + 3 * dx + 2 * dy] ||
            !data[k + 2 * dx + 3 * dy]
          )
            continue;
        }
        bits |= 1 << m;
      }
      edges[p] = bits;
      if (bits !== 255) free[p] = (free[p] & 64) + 1;
    }
}
// A half-metre routing graph can miss a short opening available to
// walking on the finer grid. Avoid exhaustive A* searches into isolated
// cells. This changes only snapping, never the free-walk ground data.
function reachable(free, edges, delta, stops) {
  const queue = new Int32Array(edges.length);
  let read = 0,
    n = 0;
  function visit(i) {
    if (free[i] & 128 || !edges[i]) return;
    free[i] |= 128;
    queue[n++] = i;
  }
  for (const { pose: p } of stops) visit(Math.round((p.y + 460) * 2) * cols + Math.round((p.x + 40) * 2));
  while (read < n) {
    const k = queue[read++],
      mask = edges[k];
    for (let d = 0; d < 8; d++) if (mask & (1 << d)) visit(k + delta[d]);
  }
  for (let i = 0; i < free.length; i++) {
    if (free[i] & 128) free[i] &= 127;
    else free[i] = edges[i] = 0;
  }
}
export function guide(data, filename = 'guide', stops = []) {
  const w = writer('NAV2'),
    free = expand('clearance', cols),
    edges = new Uint8Array(cols * rows);
  const delta = [1, cols, -1, -cols, cols + 1, cols - 1, -cols - 1, 1 - cols];
  for (const link of links) stroke(free, 2, link, Math.max(1, Math.min(20, Math.round(link.width * 3))));
  if (data) freeEdges(data, free, edges, delta);
  else
    for (let i = 0; i < free.length; i++) {
      if (!free[i]) continue;
      let bits = 0;
      for (let k = 0; k < 8; k++) if (free[i + delta[k]]) bits |= 1 << k;
      edges[i] = bits;
    }
  // Junction survey holds exceptions for steep ledges and narrow corners.
  for (const [x, y, mask] of read('junctions')) edges[y * cols + x] &= mask;
  if (data && stops.length) reachable(free, edges, delta, stops);
  w.append(free);
  w.append(edges);
  const outlines = read('outlines');
  for (const link of [...links, ...entries, ...approaches])
    for (let i = 1; i < link.points.length; i++) {
      const [x, y] = link.points[i - 1],
        [u, v] = link.points[i],
        t = link.width / 2 / Math.hypot(u - x, v - y);
      const a = (v - y) * t,
        b = (x - u) * t;
      outlines[2].push([
        [x - a, y - b],
        [x + a, y + b],
        [u + a, v + b],
        [u - a, v - b],
      ]);
    }
  for (const layer of outlines) {
    w.int(layer.length);
    for (const loop of layer) {
      w.int(loop.length);
      for (const [x, y] of loop) {
        w.u16(Math.round((x + 40) * 2));
        w.u16(Math.round((y + 460) * 2));
      }
    }
  }
  w.save(filename);
}
export function walkable(zone, mesh, stops) {
  if (zone !== 'Campus') return streetAccess(mesh, stops);
  const data = campusAccess(mesh, sourceTerrain(), stops);
  terrain(data, 'live-paths');
  guide(data, 'live-guide', stops);
}
export function survey() {
  fs.mkdirSync(out, { recursive: true });
  campus();
  college();
  terrain();
  guide();
}
if (import.meta.url === pathToFileURL(process.argv[1] ?? '.').href) survey();
