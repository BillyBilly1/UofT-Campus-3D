import { readPacket } from './read-packet.js';
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import { gzipSync } from 'node:zlib';
import { spawn } from 'node:child_process';
import { entries, zones } from './index.js';
import { prepare } from './source.js';
import { bundle } from './web.js';
import { compile, merge, packet } from '../src/engine/geometry/pack.js';
import { scene, group } from '../src/engine/geometry/context.js';
import { Reader, unpack } from '../src/engine/streaming/packet.js';
const args = process.argv.slice(2),
  query = args.filter((a) => !a.startsWith('--')).join(' ') || 'examples/chapel.js';
const source = fs.existsSync(query) && fs.statSync(query).isFile();
const entry = source
  ? null
  : zones
      .flatMap(entries)
      .find(
        (g) => g.id === query.toUpperCase() || [g.name, g.title].join(' ').toLowerCase().includes(query.toLowerCase()),
      );
if (!source && !entry) throw Error('No match. Use node tools/index.js NAME');
const zone = entry?.zone ?? 'Campus';
const meta = entry ? JSON.parse(fs.readFileSync('.cache/' + zone + '.json')) : { firstWalker: 9999, stride: 1 };
const layout = {
  firstEntry: meta.firstEntry,
  firstWalker: meta.firstWalker,
  stride: meta.stride,
  campus: zone === 'Campus',
};
let groups = [entry],
  packets;
// The last context group also contains the campus-wide subgrade. Its
// bounds would frame two kilometres of terrain around the display cases.
const theatre = entry?.fn === 'theatreBuild' && zone === 'Campus';
const fresh = source || theatre || args.includes('--fresh') || args.includes('--watch');
if (fresh) {
  if (source) {
    const { emit } = await import('../src/modeling/emit.js');
    const model = await (await import(pathToFileURL(query))).default();
    emit(model);
  } else {
    prepare(zone);
    const { beginDistrict } = await import('../src/world/' + zone.toLowerCase() + '/core/district.js');
    beginDistrict((label) => {
      if (label !== entry.name || !entry.snapshot) return;
      const { cursor, stream } = entry.snapshot;
      new Uint8Array(scene.gen.s.buffer).set(Buffer.from(stream, 'base64'));
      scene.gen.i = cursor;
    });
    const mod = await import(pathToFileURL(entry.file)),
      fn = mod[entry.fn] ?? mod.previewGroup;
    if (entry.detail) {
      group(entry.name);
      const { huronCorner } = await import(pathToFileURL(entry.detail));
      huronCorner();
    } else if (entry.fn === 'surveyedBuildings') {
      const { selectProject } = mod;
      const { frontageIndex } = await import('../src/world/campus/buildings/trail-frontage.js');
      const rows = JSON.parse(fs.readFileSync('assets/Campus/survey/facades.json'))
        .map((row) => row.map(Math.fround))
        .filter((row) => selectProject(row)?.[0] === entry.name);
      fn(rows, frontageIndex(rows));
    } else if (mod.previewSelection) {
      mod.previewSelection(entry.name);
    } else if (entry.parcel) {
      const parcel = (await import(pathToFileURL(entry.parcel))).default();
      fn(parcel, entry.name.startsWith('S / ') ? -1 : 1);
    } else if (entry.file.includes('/campus/dupont/')) {
      if (mod.escarpment) mod.escarpment();
      else if (mod.dupontEdges) mod.dupontEdges();
      else (await import('../src/world/campus/dupont/index.js')).dupont();
    } else if (entry.file.includes('/campus/spadina-link/')) {
      // The public entrance for a parcel emits its shared roof first and
      // then any independently streamed shops with their own transforms.
      const { spadinaLink } = await import('../src/world/campus/spadina-link/index.js');
      spadinaLink(entry.name);
    } else if (entry.file.includes('/campus/spadina-north/')) {
      const { spadinaNorth } = await import('../src/world/campus/spadina-north/index.js');
      spadinaNorth(entry.name);
    } else if (entry.file.includes('/chinatown/spadina-south/')) {
      if (mod.queenEdges) mod.queenEdges();
      else (await import('../src/world/chinatown/spadina-south/index.js')).spadinaSouth();
    } else if (entry.fn==='southPlatforms' || entry.name.startsWith('TTC / 510 Spadina at Sullivan')) {
      // The 510 has a different destination, an island-relative origin
      // and a 90-degree turn from the east/west Dundas vehicle.
      (await import('../src/world/spadina/rail.js')).southRails();
    } else if (entry.file.includes('/world/spadina/')) {
      const { northRoads, southRoads } = await import('../src/simulation/spadina.js');
      const campus=zone==='Campus',roads=campus?northRoads:southRoads;
      if (entry.file.endsWith('/paving.js')) mod.paving(roads,campus);
      if (entry.file.endsWith('/furniture.js')) mod.furnishings(roads,campus);
      if (entry.file.endsWith('/trees.js')) mod.treePits();
      if (entry.file.endsWith('/rail.js')) mod.southRails();
    } else if (entry.file.includes('/streets/yonge/')) {
      // Crossings and pavement segments take their inputs from the road
      // profile. Recreate the parent pass before selecting the named group.
      const { yongeRoad } = await import('../src/world/campus/streets/yonge/road.js');
      yongeRoad();
    } else if (entry.file.includes('/buildings/yonge-')) {
      const section = entry.file.split('/').at(-2);
      const create = {
        'yonge-returns': 'yongeReturns',
        'yonge-north': 'yongeNorth',
        'yonge-mid': 'yongeMid',
        'yonge-park': 'yongePark',
        'yonge-college': 'yongeCollege',
        'yonge-square': 'square',
      }[section];
      const build = await import('../src/world/campus/buildings/' + section + '/index.js');
      build[create]();
    } else {
      if (!fn || fn.length)
        throw Error('This group requires district inputs. Rebuild its zone and use the cached preview.');
      fn();
      if (theatre && args.includes('--verify')) {
        const { perimeterSlab } = await import('../src/world/campus/buildings/context.js');
        perimeterSlab();
      }
    }
  }
  packets = new Map();
  groups = compile(
    { core: scene.v, groups: scene.groups, tiles: scene.tiles, prototypes: [] },
    { ...layout },
    (name, data) => packets.set(name, data),
    true,
  );
  if (entry && groups.some((g) => g.name === entry.name)) groups = groups.filter((g) => g.name === entry.name);
}
const spans = new Map();
const bounds = [Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity];
for (const g of groups) {
  if (g.bounds[0] == null) continue;
  for (let i = 0; i < 3; i++) {
    bounds[i] = Math.min(bounds[i], g.bounds[i]);
    bounds[i + 3] = Math.max(bounds[i + 3], g.bounds[i + 3]);
  }
  for (const [key, part, first, count] of g.spans ?? []) {
    if (!spans.has(key)) spans.set(key, new Map());
    const rows = spans.get(key);
    if (!rows.has(part)) rows.set(part, []);
    rows.get(part).push([first, count]);
  }
}
if (!spans.size) throw Error('No static surfaces in this group. Use the in-game dynamic view.');
let parts = [],
  triangles = 0;
for (const [key, rows] of spans) {
  const data = packets
    ? packets.get(key)
    : readPacket(Buffer.from(fs.readFileSync('data/' + zone + '/' + key + '.js', 'ascii').split('"')[1], 'base64'));
  const input = new Reader(data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength));
  for (let j = 0, n = input.number(); j < n; j++) {
    const tag = input.number(),
      pane = input.number(),
      count = input.number(),
      length = input.number();
    const positions = input.array(Uint32Array, count * 3);
    const fields = Array.from({ length: 3 }, () => input.array(Uint32Array, count));
    if (tag === layout.firstWalker) input.array(Uint32Array, count);
    const ids = input.array(Uint32Array, length);
    if (!rows.has(j)) continue;
    const slices = rows.get(j).map(([start, size]) => ids.subarray(start, start + size));
    const len = slices.reduce((a, b) => a + b.length, 0);
    triangles += len / 3;
    // A packet may include neighbouring buildings. Keep only referenced
    // vertices so the standalone mesh has valid counts and local bounds.
    const remap = new Int32Array(count).fill(-1);
    const used = new Uint32Array(count);
    const indices = new Uint32Array(len);
    let vertices = 0, cursor = 0;
    for (const slice of slices) {
      for (const id of slice) {
        if (id >= count) throw Error('Invalid preview vertex ' + id);
        if (remap[id] === -1) {
          remap[id] = vertices;
          used[vertices++] = id;
        }
        indices[cursor++] = remap[id];
      }
    }
    const selected = used.subarray(0, vertices);
    const xyz = new Uint32Array(vertices * 3);
    selected.forEach((id, i) => xyz.set(positions.subarray(id * 3, id * 3 + 3), i * 3));
    const attributes = fields.map(field => selected.map(id => field[id]));
    parts.push(merge([new Int32Array([0, pane, vertices, len]), xyz, ...attributes, indices]));
  }
}
const name = groups[0].name;
if (entry && args.includes('--verify') && triangles !== entry.triangles) {
  throw Error(entry.id + ': independent ' + triangles + ' vs district ' + entry.triangles);
}
if (args.includes('--verify')) {
  await unpack({ raw: packet(parts), layout });
  console.log(entry.id, name, triangles);
  process.exit(0);
}
const encoded = gzipSync(packet(parts), { level: 3 }).toString('base64');
const html = `<!doctype html><html><meta charset=utf-8><meta name="viewport" content="width=device-width, initial-scale=1"><title></title><style>*{box-sizing:border-box}body{margin:0;font:15px system-ui;background:#183338;color:#fff}canvas{display:block;width:100vw;height:100vh}aside{position:absolute;left:18px;top:18px;padding:15px 20px;border-radius:12px;background:#102426dd;max-width:80vw}small{display:block;margin:5px 0 12px;color:#c3dbd5}button{padding:6px 10px;background:#ffffff19;color:white;border:0;border-radius:6px;margin:2px 4px 2px 0;cursor:pointer}button:hover{background:#c04d35}footer{position:absolute;bottom:14px;left:18px;text-shadow:0 1px 3px #000}</style>
<canvas></canvas><aside><b id=name></b><small></small><button data-light=0></button><button data-light=1></button><button data-light=2></button><button id=wire></button><button id=reset></button><button id=save></button></aside><footer></footer>
<script>window.preview=${JSON.stringify({ name, layout, encoded, bounds, triangles }).replaceAll('<', '\\u003c')}</script><script src="studio.js"></script>`;
const out = 'preview/' + (entry?.id ?? query.split('/').pop().replace(/\.js$/, '')) + '.html';
fs.mkdirSync('preview', { recursive: true });
if (!args.includes('--reuse') || !fs.existsSync('preview/studio.js'))
  fs.writeFileSync('preview/studio.js', await bundle('src/ui/studio.js'));
let watch = args.includes('--watch') || args.includes('--reuse');
const token = Date.now(),
  version = out.split('/').at(-1) + '.js';
const reload = watch
  ? `<script>setInterval(()=>{const s=document.createElement('script');s.src='${version}?t='+Date.now();s.onload=()=>{s.remove();if(window.build>${token})location.reload()};document.head.append(s)},900)</script>`
  : '';
fs.writeFileSync(out, html + reload);
if (watch) fs.writeFileSync('preview/' + version, 'window.build=' + token);
console.log(pathToFileURL(out).href, name, triangles);
if (args.includes('--watch')) {
  let timer,
    building = false,
    again = false;
  function restart() {
    if (building) {
      again = true;
      return;
    }
    building = true;
    const child = spawn(process.execPath, ['tools/preview.js', query, '--fresh', '--reuse'], { stdio: 'inherit' });
    child.once('exit', () => {
      building = false;
      if (again) {
        again = false;
        restart();
      }
    });
  }
  for (const dir of ['src', 'examples'])
    fs.watch(dir, { recursive: true }, () => {
      clearTimeout(timer);
      timer = setTimeout(restart, 240);
    });
}
