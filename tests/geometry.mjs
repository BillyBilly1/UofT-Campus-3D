import { readPacket } from '../tools/read-packet.js';
// Inspect the exported geometry, including large faces kept in shared packets.
// No build directory, browser or network access required.
import { readFileSync, readdirSync } from 'node:fs';
import assert from 'node:assert/strict';

const meta = JSON.parse(readFileSync('data/catalogue.js', 'utf8').split(' = ')[1].trim().slice(0, -1));
for (const [zone, data] of Object.entries(meta)) {
  const names = ['sites', ...data.packs, ...data.cells.map((xy) => xy.join('_'))];
  if (zone === 'Campus') names.push('guide', 'paths');
  if (data.lawn) names.push('lawn');
  if (data.outline) names.push('outline');
  if (data.illumination) names.push('lighting');
  assert.deepEqual(
    readdirSync('data/' + zone)
      .filter((n) => n.endsWith('.js'))
      .sort(),
    names.map((n) => n + '.js').sort(),
  );
}

function grid(name, x0, y0, x1, y1, step, limit) {
  const w = Math.floor((x1 - x0) / step) + 1,
    h = Math.floor((y1 - y0) / step) + 1;
  return {
    name,
    x0,
    y0,
    x1,
    y1,
    w,
    h,
    step,
    limit,
    top: new Float32Array(w * h).fill(-999),
    tag: new Float32Array(w * h),
  };
}
const samples = [
  grid('M91 west', 400.93, -100.18, 401.54, -60.92, 0.0231, 0.21),
  grid('M91 east', 404.42, -100.18, 405.73, -60.92, 0.0231, 0.21),
  grid('M123', 714.04, 270.55, 717.83, 291.66, 0.059, 0.5),
  grid('M141 south', 525.84, -255.8, 529.31, -235.33, 0.059, 0.5),
  grid('M141 north', 525.36, -235.3, 529.79, -225.93, 0.059, 0.5),
  grid('M126', 794.155, 265.223, 794.267, 265.304, 0.007, 0.35),
];
function raster(g, v, i, j, k, tag) {
  const ax = v[i],
    ay = v[i + 1],
    az = v[i + 2],
    bx = v[j],
    by = v[j + 1],
    bz = v[j + 2],
    cx = v[k],
    cy = v[k + 1],
    cz = v[k + 2];
  if (
    Math.min(az, bz, cz) > g.limit ||
    Math.max(ax, bx, cx) < g.x0 ||
    Math.min(ax, bx, cx) > g.x1 ||
    Math.max(ay, by, cy) < g.y0 ||
    Math.min(ay, by, cy) > g.y1
  )
    return;
  const area = (bx - ax) * (cy - ay) - (by - ay) * (cx - ax);
  if (Math.abs(area) < 1e-9) return;
  const i0 = Math.max(0, Math.floor((Math.min(ax, bx, cx) - g.x0) / g.step));
  const i1 = Math.min(g.w - 1, Math.ceil((Math.max(ax, bx, cx) - g.x0) / g.step));
  const j0 = Math.max(0, Math.floor((Math.min(ay, by, cy) - g.y0) / g.step));
  const j1 = Math.min(g.h - 1, Math.ceil((Math.max(ay, by, cy) - g.y0) / g.step));
  for (let r = j0; r <= j1; r++)
    for (let c = i0; c <= i1; c++) {
      const x = g.x0 + c * g.step - ax,
        y = g.y0 + r * g.step - ay;
      const u = (x * (cy - ay) - y * (cx - ax)) / area,
        t = ((bx - ax) * y - (by - ay) * x) / area;
      if (u < -1e-7 || t < -1e-7 || u + t > 1.0000001) continue;
      const z = az + u * (bz - az) + t * (cz - az),
        a = r * g.w + c;
      if (z <= g.limit && z > g.top[a]) {
        g.top[a] = z;
        g.tag[a] = tag;
      }
    }
}

function read(file, grids, zone = 'Campus') {
  const district = meta[zone];
  const raw = readFileSync('data/' + zone + '/' + file + '.js', 'ascii').split('"')[1];
  const b = readPacket(Buffer.from(raw, 'base64'));
  let off = 4;
  for (let n = b.readUInt32LE(); n; n--) {
    const [joint, glass, nv, nt] = new Int32Array(b.buffer, b.byteOffset + off, 4);
    off += 16;
    if (!district.npcEnabled) assert(joint < district.firstWalker, zone + '/' + file + ' contains an NPC mesh');
    const stride = joint === district.firstWalker ? 28 : 24,
      base = b.byteOffset + off;
    off += nv * stride + nt * 4;
    if (joint || glass || !grids.length) continue;
    const xyz = new Float32Array(b.buffer, base, 3 * nv);
    const tag = new Float32Array(b.buffer, base + 20 * nv, nv);
    const idx = new Uint32Array(b.buffer, base + stride * nv, nt);
    for (let q = 0; q < nt; q += 3) {
      const i = idx[q],
        j = idx[q + 1],
        k = idx[q + 2];
      for (const field of grids) raster(field, xyz, i * 3, j * 3, k * 3, tag[i]);
    }
  }
  assert.equal(off, b.length, file);
}
for (const name of meta.Campus.packs) read(name, samples);
for (const name of meta.Chinatown.packs) read(name, [], 'Chinatown');
const w = meta.Campus.width;
for (const [x, y] of meta.Campus.cells) {
  const local = samples.filter((s) => s.x0 < (x + 1) * w && s.x1 > x * w && s.y0 < (y + 1) * w && s.y1 > y * w);
  if (local.length) read(x + '_' + y, local);
}
for (const { name, top, tag } of samples) {
  const grass = tag.reduce((n, f) => n + (Math.abs(f - 0.0217) < 0.00004), 0);
  assert(
    top.every((z) => z > -0.08),
    name + ' has a hole',
  );
  if (name.startsWith('M91')) {
    const open = top.filter((z) => Math.abs(z + 0.041) < 0.001).length;
    assert(open / top.length > 0.56 && open / top.length < 0.84, name + ' grate covered or missing');
    assert(
      top.every((z) => z > 0.18 || z < -0.04),
      name + ' old ground in channel',
    );
    console.log(name, open, 'open samples of', top.length);
  } else if (name === 'M126') {
    assert.equal(grass, top.length, 'old curb at the stair');
    console.log(name, grass, 'bank samples');
  } else {
    assert.equal(grass, 0, name + ' exposed grass');
    assert(
      top.every((z) => z > 0.16),
      name + ' floor missing',
    );
    console.log(name, top.length, 'samples without exposed grass');
  }
}
