// Inspect every real glass/wet patch. Probe the selected oblique projection
// using the actual Three.js projection inverse and its far frustum corner,
// independently of the fast test in Reflectors.select.
import fs from 'node:fs';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import * as T from 'three/webgpu';
import { readPacket } from '../tools/read-packet.js';
import { unpack } from '../src/engine/streaming/packet.js';
import { Reflectors, samePlane } from '../src/engine/streaming/panes.js';

const meta = JSON.parse(fs.readFileSync('data/catalogue.js', 'utf8').split(' = ')[1].trim().slice(0, -1));
const aspect = 1694 / 935;
const mirror = new T.PerspectiveCamera((2 * Math.atan(1 / 1.49) * 180) / Math.PI, aspect, 0.068, 72);
const plane = new T.Plane(),
  corner = new T.Vector4(),
  clip = new T.Vector4(),
  target = new T.Vector3();
const eye = new T.Vector3(),
  dir = new T.Vector3();
function denominator(patch) {
  const normal = plane.normal.set(patch.nx, patch.ny, patch.nz);
  plane.constant = -patch.d;
  const d = plane.distanceToPoint(eye);
  mirror.position.copy(eye).addScaledVector(normal, -2 * d);
  mirror.up.set(0, 0, 1).reflect(normal);
  mirror.lookAt(target.copy(dir).reflect(normal).add(mirror.position));
  mirror.updateMatrixWorld();
  if (d < 0) plane.negate();
  plane.applyMatrix4(mirror.matrixWorldInverse);
  clip.set(normal.x, normal.y, normal.z, plane.constant);
  corner.set(Math.sign(clip.x), Math.sign(clip.y), 1, 1).applyMatrix4(mirror.projectionMatrixInverse);
  return clip.dot(corner);
}
const stats = () => ({ frames: 0, wall: 0, water: 0, unstable: 0, changes: 0, short: 0, blink: 0 });
const same = (a, b) => a === b || samePlane(a, b);
function survey(set, out, zoom, wet) {
  mirror.zoom = zoom;
  mirror.updateProjectionMatrix();
  let prev = null,
    older = null,
    first = true,
    last;
  return (x, y, z, yaw, pitch) => {
    eye.set(x, y, z);
    dir.set(Math.cos(yaw) * Math.cos(pitch), Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch));
    const { glass, pool } = set.select(eye, dir, prev, wet, aspect, zoom);
    out.frames++;
    if (glass) {
      out.wall++;
      if (!(denominator(glass) > 0.00001)) out.unstable++;
    }
    if (pool) {
      out.water++;
      if (!(denominator(pool) > 0.00001)) out.unstable++;
    }
    if (!first && !same(glass, prev)) {
      out.changes++;
      if (last !== undefined && out.frames - last < 10) {
        out.short++;
        if (same(older, glass)) out.blink++;
      }
      older = prev;
      last = out.frames;
    }
    prev = glass;
    first = false;
  };
}
async function collect(zone, store, owner) {
  const m = meta[zone];
  const sample = (k) => fs.readFileSync('data/' + zone + '/' + k + '.js', 'ascii').split('"')[1];
  const layout = { firstWalker: m.firstWalker, stride: m.stride, campus: zone === 'Campus' };
  const bytes = readPacket(Buffer.from(sample('sites'), 'base64'));
  const sites = new Float32Array(bytes.buffer, bytes.byteOffset + 8 + bytes.readUInt32LE() * 16, m.instances * 9);
  const windows = new Map();
  for (const key of [...m.packs, ...m.cells.map(([a, b]) => a + '_' + b)]) {
    for (const part of await unpack({ encoded: sample(key), layout })) {
      if (!part.pane || !part.patches?.length) continue;
      const id = -part.tag - 1;
      if (part.tag === 0) store.add(owner, part.patches);
      if (id >= 0 && id < m.models) {
        if (!windows.has(id)) windows.set(id, []);
        windows.get(id).push(...part.patches);
      }
    }
  }
  store.instances(owner, sites, windows);
}
const result = {};
let failures = 0;
for (const zone of ['Campus', 'Chinatown']) {
  const store = new Reflectors(),
    owner = {};
  await collect(zone, store, owner);
  const out = (result[zone] = {
    stops: meta[zone].stops.length,
    patches: store.members.get(owner).length,
    turn: stats(),
    zoom: stats(),
    travel: stats(),
    replay: {},
  });
  for (const [i, [x, y]] of meta[zone].stops.entries()) {
    const angle = i * 2.399963;
    for (const zoom of [1, 2]) {
      const probe = survey(store, zoom === 1 ? out.turn : out.zoom, zoom, true);
      for (let j = 0; j < 240; j++) {
        const a = angle + (2 * Math.PI * j) / 240;
        probe(x, y, 1.78, a, Math.sin(a * 2) * 0.21 - 0.14);
      }
    }
    const travel = survey(store, out.travel, 1, true);
    const c = Math.cos(angle),
      s = Math.sin(angle);
    for (let j = -120; j <= 120; j++)
      travel(x + c * j * 0.075, y + s * j * 0.075, 1.78, angle + 0.04 * Math.sin(j * 0.1), -0.09);
  }
  if (process.env.REPLAY) {
    const base = process.env.REPLAY;
    for (const name of fs
      .readdirSync(base)
      .filter((n) => n.endsWith('.json') && n.includes(zone === 'Campus' ? '-CA' : '-CH'))) {
      const { rows, summary } = JSON.parse(fs.readFileSync(join(base, name)));
      const probe = survey(store, (out.replay[name] = stats()), 1, summary.period === 2);
      for (const p of rows) probe(p.x, p.y, p.z, (p.yaw * Math.PI) / 180, (p.pitch * Math.PI) / 180);
    }
  }
  store.remove(owner);
  assert.equal(store.grid.size, 0);
  for (const s of [out.turn, out.zoom, out.travel, ...Object.values(out.replay)]) failures += s.unstable;
}
console.log(JSON.stringify(result, null, 2));
assert.equal(failures, 0, 'invalid oblique clip denominator');
