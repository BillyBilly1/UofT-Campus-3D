// Reproject the final near packets and indexed skyline from both sides of
// every grid cell. This is a diagnostic for missing large surfaces. It does
// not guarantee that the skyline is correct at other angles or below 4 m.
// Usage: node tools/campus-visibility.js qa/campus-detail/visibility.csv [angle-degrees] [contact-file.json]
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { indexedOutline, makeSkyData } from '../src/engine/renderer/horizon-data.js';
import { outlinePacket, resolveSkyline } from './skyline-ownership.js';
import { addRanges, campusTriangles } from './campus-triangles.js';

const contacts = process.argv[4];
const file = process.argv[2], heading = Number(process.argv[3] ?? 0);
if (!Number.isFinite(heading)) throw Error('Expected the first projection axis in degrees');
const read = path => readFileSync(path, 'utf8');
const city = JSON.parse(read('data/catalogue.js').split(' = ')[1].trim().slice(0, -1)).Campus;
const packet = outlinePacket();
const survey = resolveSkyline(JSON.parse(read('assets/skyline.json')), packet);
const distant = makeSkyData('Campus', survey);
const outline = indexedOutline(packet.buffer.slice(packet.byteOffset, packet.byteOffset + packet.byteLength));

// A 100 m cell plus a three metre gutter at both ends. The 300 m depth
// accounts for occlusion by neighbouring properties. Check the central
// 104 m of that depth so that adjoining cells overlap. Z runs from 4 to 76.
const scale = 3, cols = scale * 106, rows = scale * 72;
const views = [], bins = new Map();
const depthMap = () => new Float32Array(cols * rows).fill(Infinity);
for (let x = -590; x <= 1760; x += 100) for (let y = -1630; y <= 2170; y += 100) {
  for (const angle of [heading, heading + 90]) {
    const dx = Math.cos(angle * Math.PI / 180), dy = Math.sin(angle * Math.PI / 180);
    const width = Math.abs(dx)*53 + Math.abs(dy)*150;
    const height = Math.abs(dy)*53 + Math.abs(dx)*150;
    const view = {
      x, y, angle, dx, dy, x0: x - 53 * dx + 150 * dy, y0: y - 53 * dy - 150 * dx,
      left: x - width, right: x + width, bottom: y - height, top: y + height,
      owners: contacts ? [new Uint16Array(cols*rows), new Uint16Array(cols*rows)] : null,
      depths: [depthMap(), depthMap(), depthMap(), depthMap()],
    };
    views.push(view);
    // For a triangle smaller than 16 m its centre lies within this
    // padded interval whenever any part of the triangle is visible.
    for (let u = Math.floor((view.left - 8) / 32); u <= Math.floor((view.right + 8) / 32); u++)
      for (let v = Math.floor((view.bottom - 8) / 32); v <= Math.floor((view.top + 8) / 32); v++) {
        const key = u + v * 2048;
        if (!bins.has(key)) bins.set(key, []);
        bins.get(key).push(view);
      }
  }
}

// Optional diagnostic export. Retain the source group of the nearest
// static triangle per pixel. This also works when a group spans cells.
// Unassigned geometry is still tested but never given another owner's name.
const spans = new Map(), names = [''], found = new Map();
if (contacts) {
  for (const suffix of ['', '-market']) {
    for (const group of JSON.parse(read('.cache/Campus'+suffix+'-groups.json'))) {
      if (names.length > 65535) throw Error('Too many groups for the contact map');
      addRanges(spans, group, names.length);
      names.push(group.name);
    }
  }
  for (const parts of spans.values()) {
    for (const ranges of parts.values()) ranges.sort((a, b) => a[1] - b[1]);
  }
}
const empty = [];
function draw(positions, ids, layer, ranges = empty) {
  let run = 0;
  for (let k = 0; k < ids.length; k += 3) {
    while (run < ranges.length && ranges[run][2] <= k) run++;
    const owner = run < ranges.length && ranges[run][1] <= k ? ranges[run][0] : 0;
    const a = 3 * ids[k], b = 3 * ids[k + 1], c = 3 * ids[k + 2];
    const x = positions[a], y = positions[a + 1], z = positions[a + 2];
    const bx = positions[b], by = positions[b + 1], bz = positions[b + 2];
    const cx = positions[c], cy = positions[c + 1], cz = positions[c + 2];
    const low = Math.min(z, bz, cz), high = Math.max(z, bz, cz);
    if (high < 4 || low > 76) continue;
    const left = Math.min(x, bx, cx), right = Math.max(x, bx, cx);
    const bottom = Math.min(y, by, cy), top = Math.max(y, by, cy);
    const key = Math.floor((left + right) / 64) + Math.floor((bottom + top) / 64) * 2048;
    const nearby = right - left < 16 && top - bottom < 16 ? bins.get(key) ?? empty : views;
    for (const v of nearby) {
      if (v.left > right || v.right < left || v.top < bottom || v.bottom > top) continue;
      const s0 = (x - v.x0) * v.dx + (y - v.y0) * v.dy;
      const ds = (bx - x) * v.dx + (by - y) * v.dy;
      const dt = (cx - x) * v.dx + (cy - y) * v.dy;
      const dz = bz - z, dw = cz - z;
      const det = ds * dw - dt * dz;
      if (Math.abs(det) < 1e-6) continue;
      const depth = (y - v.y0) * v.dx - (x - v.x0) * v.dy;
      const du = (by - y) * v.dx - (bx - x) * v.dy;
      const dv = (cy - y) * v.dx - (cx - x) * v.dy;
      const endX = Math.min(cols, Math.ceil((s0 + Math.max(0, ds, dt)) * scale));
      const endY = Math.min(rows, Math.ceil((high - 4) * scale));
      const startX = Math.max(0, Math.floor((s0 + Math.min(0, ds, dt)) * scale));
      const front = v.depths[layer], back = v.depths[layer + 1];
      for (let j = Math.max(0, Math.floor((low - 4) * scale)); j < endY; j++) {
        const height = (j + .5) / scale + 4 - z;
        for (let i = startX; i < endX; i++) {
          const s = (i + .5) / scale - s0;
          const r = (s * dw - height * dt) / det, t = (height * ds - s * dz) / det;
          if (r < 0 || t < 0 || r + t > 1) continue;
          const d = depth + du * r + dv * t;
          if (d < 0 || d > 300) continue;
          const at = i + cols * j;
          if (d < front[at]) {
            front[at] = d;
            if (v.owners && !layer) v.owners[0][at] = owner;
          }
          if (300 - d < back[at]) {
            back[at] = 300 - d;
            if (v.owners && !layer) v.owners[1][at] = owner;
          }
        }
      }
    }
  }
}
draw(outline.xyz, outline.blocks.indices, 2);
draw(distant.positions, distant.ids, 2);
// The first two shared streams contain the oversize opaque and glass
// geometry. Ignore dynamic actors, vehicles and prototype meshes.
const keys = [...city.cells.map(cell => cell.join('_')), ...city.packs.slice(0, 2)];
const batches = new Map(keys.map(key => [key, null]));
for (const { p, indices, key, part } of campusTriangles(read, city, batches)) {
  draw(p, indices, 0, spans.get(key)?.get(part));
}

const mark = new Uint8Array(cols * rows), queue = new Uint32Array(cols * rows);
const neighbours = [-1, 1, -cols, cols];
function measure(view, side) {
  const near = view.depths[side], far = view.depths[side + 2];
  let visible = 0, count = 0, largest = 0, x = 0, y = 0, z = 0;
  for (let j = 1; j < rows - 1; j++) for (let i = 1; i < cols - 1; i++) {
    const k = i + cols * j;
    if (Math.abs(near[k] - 150) > 52) continue;
    visible++;
    const limit = near[k] + 4;
    if (far[k] > limit && far[k - 1] > limit && far[k + 1] > limit &&
        far[k + cols] > limit && far[k - cols] > limit) {
      mark[k] = 1;
      count++;
    }
  }
  for (let k = 0; k < mark.length; k++) {
    if (!mark[k]) continue;
    mark[k] = 0;
    queue[0] = k;
    let end = 1, sx = 0, sz = 0, depth = 0;
    for (let n = 0; n < end; n++) {
      const q = queue[n];
      sx += q % cols + .5;
      sz += Math.floor(q / cols) + .5;
      depth += near[q];
      for (const step of neighbours) if (mark[q + step]) {
        mark[q + step] = 0;
        queue[end++] = q + step;
      }
    }
    if (contacts && end >= 5 * scale * scale) {
      const sign = side ? -1 : 1;
      const axes = [];
      if (Math.abs(view.dy) > 1e-5) axes.push(sign * Math.sign(view.dy));
      if (Math.abs(view.dx) > 1e-5) axes.push(-2 * sign * Math.sign(view.dx));
      for (let j = 0; j < end; j++) {
        const hit = queue[j], name = names[view.owners[side][hit]];
        if (!name) continue;
        const u = (hit % cols + .5) / scale - 53, distance = sign * (near[hit] - 150);
        const p = [view.x + u * view.dx - distance * view.dy,
          view.y + u * view.dy + distance * view.dx,
          4 + (Math.floor(hit / cols) + .5) / scale].map(value => Math.round(value * 100));
        if (!found.has(name)) found.set(name, new Set());
        for (const axis of axes) found.get(name).add([...p,axis].join(','));
      }
    }
    if (end > largest) {
      largest = end;
      const s = sx / (end * scale) - 53, d = (depth / end - 150) * (side ? -1 : 1);
      x = view.x + s * view.dx - d * view.dy;
      y = view.y + s * view.dy + d * view.dx;
      z = 4 + sz / (end * scale);
    }
  }
  const sqm = n => n / (scale * scale);
  return [view.x, view.y, view.angle, side, sqm(visible), sqm(count), sqm(largest), x, y, z].map(q => +q.toFixed(2));
}

const out = views.flatMap(v => [measure(v, 0), measure(v, 1)]).sort((a, b) => b[6] - a[6]);
if (contacts) {
  mkdirSync(dirname(contacts), {recursive:true});
  const records = [...found].sort(([a],[b]) => a.localeCompare(b)).map(([name,set]) =>
    JSON.stringify(name)+':['+[...set].sort().map(row=>'['+row+']').join(',')+']');
  writeFileSync(contacts, '{\n'+records.join(',\n')+'\n}\n');
}
if (file) {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, ['cx,cy,angle,side,visible,missing,largest,x,y,z', ...out.map(row => row.join(','))].join('\n') + '\n');
}
console.log(out.length, 'directions, maximum connected discrepancy', out[0][6], 'm²');
const flagged = out.filter(row => row[6] >= 5);
console.log(flagged.length, 'directions with a patch of at least 5 m²');
if (flagged.length) {
  console.log(flagged.slice(0, 10));
  process.exitCode = 1;
}
