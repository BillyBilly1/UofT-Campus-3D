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
import { Reader } from '../src/engine/streaming/packet.js';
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
const fresh = source || args.includes('--fresh') || args.includes('--watch');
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
      fn = mod[entry.fn];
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
    } else if (entry.parcel) {
      const parcel = (await import(pathToFileURL(entry.parcel))).default();
      fn(parcel, entry.name.startsWith('S / ') ? -1 : 1);
    } else {
      if (!fn || fn.length)
        throw Error('This group requires district inputs. Rebuild its zone and use the cached preview.');
      fn();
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
    const attrs = input.array(Uint8Array, count * (tag === layout.firstWalker ? 28 : 24));
    const ids = input.array(Uint32Array, length);
    if (!rows.has(j)) continue;
    const slices = rows.get(j).map(([start, size]) => ids.subarray(start, start + size));
    const len = slices.reduce((a, b) => a + b.length, 0);
    triangles += len / 3;
    parts.push(merge([new Int32Array([0, pane, count, len]), attrs, ...slices]));
  }
}
const name = groups[0].name;
if (entry && args.includes('--verify') && triangles !== entry.triangles) {
  throw Error(entry.id + ': independent ' + triangles + ' vs district ' + entry.triangles);
}
if (args.includes('--verify')) {
  console.log(entry.id, name, triangles);
  process.exit(0);
}
const encoded = gzipSync(packet(parts), { level: 3 }).toString('base64');
const html = `<!doctype html><html lang=zh><meta charset=utf-8><title>Toronto Walk · 独立模型</title><style>*{box-sizing:border-box}body{margin:0;font:15px system-ui;background:#183338;color:#fff}canvas{display:block;width:100vw;height:100vh}aside{position:absolute;left:18px;top:18px;padding:15px 20px;border-radius:12px;background:#102426dd;max-width:80vw}small{display:block;margin:5px 0 12px;color:#c3dbd5}button{padding:6px 10px;background:#ffffff19;color:white;border:0;border-radius:6px;margin-right:4px;cursor:pointer}button:hover{background:#c04d35}footer{position:absolute;bottom:14px;left:18px;text-shadow:0 1px 3px #000}</style>
<canvas></canvas><aside><b id=name>正在准备独立模型…</b><small></small><button data-light=0>日间</button><button data-light=1>黄昏</button><button data-light=2>夜间</button><button id=wire>线框</button><button id=reset>复位</button><button id=save>截图</button></aside><footer>拖动旋转　右键平移　滚轮缩放</footer>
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
