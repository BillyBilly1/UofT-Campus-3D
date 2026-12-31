import {districtUnits} from '../src/world/chinatown/spadina-south/district-plan.js';
// Independent inventory. Keep the two source frames until packet processing.
// OIDs are massing records. Shops split across a lot use separate view IDs.
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { northRoads, southRoads, sectionAt } from '../src/simulation/spadina.js';
import { parcels } from '../src/world/campus/spadina-north/plan.js';
import { edgeLots as annex } from '../src/world/campus/spadina-north/edge-plan.js';
import { lots as north } from '../src/world/campus/dupont/lots.js';
import { edgeLots as dupont, anx, northRows } from '../src/world/campus/dupont/edge-lots.js';
import { terraces } from '../src/world/campus/dupont/plan.js';
import { lots, southClaims } from '../src/world/chinatown/spadina-south/plan.js';
import { edgeLots } from '../src/world/chinatown/spadina-south/edge-plan.js';
import { street, detail, shopsBySide } from '../src/world/chinatown/spadina-south/edge-fronts.js';
import { fronts } from '../src/world/chinatown/spadina-south/frontages.js';
import { backs, mosaicParts } from '../src/world/campus/buildings/bloor/backs.js';
import { beyond } from '../src/world/campus/buildings/bloor/deeper.js';
import { extensions } from '../src/world/chinatown/buildings/laneway-sites.js';

const read = (s) => readFileSync(s, 'utf8');
const plans = JSON.parse(read('tests/spadina-dupont.json'));
const { lots: central } = JSON.parse(gunzipSync(readFileSync('assets/Campus/lots.json.gz')));
const road = (name, north, points) => ({
  name,
  north,
  points: points.map((a) => [...a, 0, 0]),
  start: points[0][0],
  end: points.at(-1)[0],
});
const A = 'Campus',
  H = 'Chinatown';
const p = [
  [-690, 149],
  [-408, 147],
  [-285, 148],
  [-240, 148],
  [-123, 146],
  [-13, 146],
  [389, 146],
  [508, 135],
  [575, 133],
  [630, 124],
  [745, 122],
];
const core = road('Spadina Ave', true, p);
const roads = {
  [A]: [
    ...northRoads,
    core,
    road('Spadina Crescent W', true, [
      [-259, 134],
      [-211, 91],
      [-154, 94],
      [-117, 122],
    ]),
    road('Spadina Crescent E', true, [
      [-255, 159],
      [-210, 199],
      [-151, 195],
      [-114, 166],
    ]),
    road('Bloor St W', false, [
      [-120, 629],
      [310, 629],
    ]),
    road('College St', false, [
      [-120, -389],
      [299, -389],
    ]),
    road('Harbord St', false, [
      [-70, 205],
      [285, 205],
    ]),
    road('Willcocks St', false, [
      [-70, 0],
      [285, 0],
    ]),
  ],
  [H]: [
    ...southRoads,
    road('Spadina Ave', true, [
      [-75, -4.6],
      [300, -5.1],
    ]),
    road('Dundas St W', false, [
      [-125, -5],
      [280, -5],
    ]),
  ],
};
const rect = (a, b, c, d) => [
  [a, b],
  [c, b],
  [c, d],
  [a, d],
];
export const round = (n) => +n.toFixed(3);
export function bbox(ring) {
  const xs = ring.map((p) => p[0]),
    ys = ring.map((p) => p[1]);
  return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
}
export function inside(ring, x, y) {
  let hit = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [a, b] = ring[i],
      [u, v] = ring[j];
    if (y > b !== y > v && x < ((u - a) * (y - b)) / (v - b) + a) hit = !hit;
  }
  return hit;
}
const zip = (p) => Array.from({ length: p.length / 2 }, (_, i) => p.slice(2 * i, 2 * i + 2));
function blocks(z) {
  return read('assets/' + z + '/context.txt')
    .trim()
    .split(/\r?\n/)
    .map((line) => {
      const [id, h, n, ...pts] = line.split(/\s+/).map(Number);
      return [id, h, zip(pts.slice(0, n * 2))];
    });
}
const dirs = { W: [-1, 0], E: [1, 0], S: [0, -1], N: [0, 1] };
function candidates(z, ring, dir = '', label = '') {
  return ring
    .map(([a, b], i) => {
      const [c, d] = ring[(i + 1) % ring.length],
        w = Math.hypot(c - a, d - b);
      if (w < 0.6) return null;
      const ux = (c - a) / w,
        uy = (d - b) / w,
        nx = uy,
        ny = -ux,
        x = (a + c) * 0.5,
        y = (b + d) * 0.5;
      let min = 1e6,
        name = '',
        dist = 0;
      for (const r of roads[z]) {
        const t = r.north ? y : x,
          s = Math.min(r.end, Math.max(r.start, t)),
          k = sectionAt(r, s)[0];
        const dx = (r.north ? k : s) - x,
          dy = (r.north ? s : k) - y,
          D = Math.hypot(dx, dy);
        const sign = (dx * nx + dy * ny) / Math.max(0.01, D);
        if (sign < 0.56) continue;
        const named =
          (label.includes('Spadina') && r.name.startsWith('Spadina')) ||
          [
            'Dupont',
            'MacPherson',
            'Madison',
            'Walmer',
            'Lowther',
            'Queen',
            'Phoebe',
            'Grange',
            'Cameron',
            'Sullivan',
            'Dundas',
            'Bernard',
            'Kendal',
          ].some((key) => r.name.includes(key) && label.toLowerCase().includes(key.toLowerCase()));
        const score = D + (1 - sign) * 50 + Math.abs(t - s) * 3 - (named ? 22 : 0);
        if (score < min) {
          min = score;
          name = r.name;
          dist = D;
        }
      }
      const direction = dir ? 24 * (1 - (dirs[dir][0] * nx + dirs[dir][1] * ny)) : 0;
      const penalty = 1.6 * Math.min(w, 9) + Math.min(w, 30) * 0.19 - 3 / Math.max(w, 1);
      return { i, x, y, w, ux, uy, nx, ny, road: name, dist, score: min - penalty + direction };
    })
    .filter(Boolean);
}
function frame(f, ring) {
  const depths = ring.map(([x, y]) => (f.x - x) * f.nx + (f.y - y) * f.ny);
  const along = ring.map(([x, y]) => (x - f.x) * f.ux + (y - f.y) * f.uy);
  let min = -f.w / 2,
    max = f.w / 2;
  for (let i = 0; i < ring.length; i++)
    if (Math.abs(depths[i]) < 4) {
      min = Math.min(min, along[i]);
      max = Math.max(max, along[i]);
    }
  return { ...f, x: f.x + (f.ux * (max + min)) / 2, y: f.y + (f.uy * (max + min)) / 2, w: max - min };
}
function slope(p) {
  return p.reduce((s, [x, y], i) => s + x * p[(i + 1) % p.length][1] - y * p[(i + 1) % p.length][0], 0) / 2;
}
export function inventory(z, g, link) {
  const rows = new Map();
  function add(id, h, ring, source, label = '', dir = '', base = 0, edge = -1, group = '') {
    const key = String(id);
    if (!ring || ring.length < 3 || rows.has(key)) return;
    const area = slope(ring);
    if (Math.abs(area) < 0.3) return;
    if (area < 0) ring = [...ring].reverse();
    const fs = candidates(z, ring, dir, label || '');
    if (!fs.length) return;
    const front = fs.find((q) => q.i === edge) || fs.sort((a, b) => a.score - b.score)[0];
    rows.set(key, {
      key: (z === A ? 'a' : 'h') + key.replace('-', 'n'),
      id,
      zone: z,
      source,
      label: label || 'OID ' + id,
      ring,
      h,
      base,
      box: bbox(ring),
      face: +id === 357468 && z === A
        ? { ...frame(front, ring), road: 'Spadina Rd' }
        : frame(front, ring),
      pieces: [],
      group,
    });
  }
  if (link) {
    roads[A].unshift(...link.roads);
    for (const [key, [h, r]] of Object.entries(link.sites)) {
      const id = 'link' + key;
      const list = candidates(z, r);
      const faces = list.filter((c) => link.bays.has(key + '/' + c.i)).sort((a, b) => b.w - a.w);
      add(id, h, r, 'Link', 'OID ' + key, '', link.roofStarts[key] || 0, faces[0]?.i ?? -1);
      const q = rows.get(id);
      for (const f of faces) {
        const bays = link.bays.get(key + '/' + f.i);
        for (const [i, bay] of bays.entries()) {
          const { no, store, han, cells, start, end } = bay;
          const entries = cells
            .filter((c) => c.depth)
            .map((c) => ({ offset: (c.a + c.b - start - end) / 2, depth: c.depth, width: c.b - c.a }));
          const along = (start + end - f.w) / 2;
          q.pieces.push({
            ...f,
            key: q.key + 's' + f.i + 'u' + i,
            name: [no, store, han].filter(Boolean).join(' '),
            w: end - start,
            x: f.x + f.ux * along,
            y: f.y + f.uy * along,
            entries,
          });
        }
      }
      if (q.pieces.length) q.label += ' · ' + q.pieces.map((p) => p.name).join(' / ');
    }
  } else if (z === A) {
    add('uc', 20, rect(637.21, -2.12, 646.23, 9), 'Reference', 'University College entry', 'S', 0, 0);
    Object.assign(rows.get('uc').face, { road: 'Front Campus', dist: 0 });
    for (const [id, h, name, r] of parcels) add(id, h, r, 'Annex', name);
    for (const [id, h, name, dir, r] of annex) add(id, h, r, 'Annex outer', name, dir);
    for (const [id, [h, r]] of Object.entries({ ...north, ...dupont }))
      add(+id, h, r, 'Dupont', plans[id], '', id === '358478' ? 18.24 : 0);
    add('anx', 38, anx, 'Dupont', '318–328 Dupont ANX', 'S');
    for (const [i, r] of [...terraces, ...northRows].entries()) {
      const blocks = [
        '207–213 Walmer',
        '215–221 Walmer',
        '223–225 Walmer',
        '226–232 Spadina',
        '234–240 Spadina',
        '242–246 Spadina',
        '248–254 Spadina',
        '256–262 Spadina',
        '229–235 Walmer',
        '237 Walmer',
        '200–204 Walmer',
        '206–212 Walmer',
        '214–224 Walmer',
        '226–236 Walmer',
        '238–248 Walmer',
      ];
      add('castle' + i, 10.5, r, 'Castle Hill', blocks[i], i < 3 || i === 8 || i === 9 ? 'W' : 'E');
    }
    for (const [name, r] of [
      ['nw', rect(95.44, 1590.32, 109.86, 1594.8)],
      ['se', rect(137.72, 1558.7, 153.19, 1563.18)],
    ])
      add('ttc' + name, 5, r, 'Dupont', 'Dupont Station ' + name.toUpperCase(), name === 'nw' ? 'S' : 'N');
    for (const [id, h, r] of [...backs, ...mosaicParts, ...beyond, ...central, ...blocks(A)]) {
      if (!r?.length) continue;
      const [x, y, u, v] = bbox(r);
      if (y > 751 || v < -630) continue;
      const [mid] = sectionAt(core, (y + v) / 2);
      if (u < mid - 69 || x > mid + 69) continue;
      // The 8C/8D entries front Spadina Road, north of the Bloor
      // intersection (One Address points 14237368 and 14237367).
      const names = +id === 357468 ? '8C–8D Spadina Road / 6–24 Annex Lane' : readNames.get(id) || '';
      add(id, h, r, 'Campus middle', names, (x + u) / 2 < mid ? 'E' : 'W');
    }
  } else {
    for (const [id, h, base, r, name] of lots) add(id, h, r, 'Spadina south', name, '', base);
    for (const [id, h, r] of edgeLots) add(id, h, r, 'Queen outer', detail[id]?.[4]);
    for (const [id, h, p] of extensions) if (!southClaims.has(id)) add(id, h, zip(p), 'Dundas return');
    for (const [id, h, r] of blocks(H)) {
      if (!r.length || southClaims.has(id)) continue;
      const [x, y, u, v] = bbox(r);
      if (u < -118 || x > 216 || v < -97 || y > 145) continue;
      add(id, h, r, 'Chinatown context');
    }
    for (const q of g) {
      if (!q.name.match(/^(N|S) \/ /) || q.bounds[5] < 4 || !q.file.match(/shop.js|rexall.js|streets\/spadina.js/))
        continue;
      const [l, b, , r, t, h] = q.bounds;
      if (!q.name.startsWith('S / 493') && r - l > 45) continue;
      const [s, , k, no] = q.name.split(' ');
      const n = s === 'N';
      add(
        s + k.replace(/[^a-zA-Z0-9]/g, '') + (no || '').replace('-', 'w'),
        h,
        rect(l, b, r, t),
        'Dundas shop',
        q.name,
        n ? 'S' : 'N',
        0,
        n ? 0 : 2,
        q.name,
      );
    }
    for (const [k, units] of Object.entries({ ...street, ...fronts, ...shopsBySide })) {
      const [id, no] = k.split('/'),
        lot = rows.get(id);
      if (!lot) continue;
      const face = candidates(z, lot.ring).find((q) => q.i === +no);
      if (!face) continue;
      const light = !!shopsBySide[k];
      let start = 0;
      for (const [num, unit] of units.entries()) {
        const slot=k==='136986/2'?districtUnits.find(([id])=>id===num):null;
        if(slot)start=slot[1]/face.w;
        const end = slot ? slot[2]/face.w : light ? (num + 1) / units.length : unit[0],
          along = ((end + start) / 2 - 0.5) * face.w;
        const name = light ? unit[0] : [unit[1], unit[2], unit[3]].filter(Boolean).join(' ');
        lot.pieces.push({
          key: lot.key + 's' + no + 'u' + num,
          name,
          x: face.x + along * face.ux,
          y: face.y + along * face.uy,
          w: (end - start) * face.w,
          ux: face.ux,
          uy: face.uy,
          nx: face.nx,
          ny: face.ny,
          door: light ? null : (unit[7] ?? null),
          road: face.road,
          dist: face.dist,
        });
        start = end;
      }
    }
  }
  return [...rows.values()];
}
const readNames = new Map();
for (const row of JSON.parse(gunzipSync(readFileSync('assets/Campus/walks.json.gz'))).features) {
  const [id, t] = row;
  if (t.name && t.building) readNames.set(-id, t.name);
}
