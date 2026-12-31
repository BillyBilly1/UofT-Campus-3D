// Test the file-backed local surfaces, including contexts with many lots in
// one group. Orthographic depth rays are a diagnostic, never a photo match.
import fs from 'node:fs';
import { join } from 'node:path';
import { addRanges, campusTriangles } from '../tools/campus-triangles.js';
import { inside, round } from './spadina-adversary-sites.mjs';
import { recordLayout, savePairs } from './spadina-adversary-pairs.mjs';
const root = process.env.PACK_ROOT || '.';
const folder = process.env.EVIDENCE || 'qa/spadina-adversary/current';
const read = (path) => fs.readFileSync(join(root, path), 'utf8');
const catalogue = JSON.parse(read('data/catalogue.js').split(' = ')[1].trim().slice(0, -1));
const source = JSON.parse(
  fs.readFileSync(process.env.INVENTORY || 'qa/spadina-adversary/before/inventory.json', 'utf8'),
);
const offset = process.env.OFFSET?.split(',').map(Number);
const merged = !!offset;
fs.mkdirSync(folder, { recursive: true });
const result = [];
const landings = [];
const reports = process.env.PATHS;
const frontPaths = new Map();
if (reports) {
  const paths = JSON.parse(fs.readFileSync(join(reports, 'paths.json')));
  const items = JSON.parse(fs.readFileSync(join(reports, process.env.DRAFT ? 'draft-landings.json' : 'landings.json')));
  if (paths.length !== items.length) throw Error('Missing entrance path or inconsistent snapshot.');
  for (const [i, path] of paths.entries()) {
    const { entry, k, width, road } = path;
    const { key, index } = items[i];
    if (!frontPaths.has(key)) frontPaths.set(key, []);
    frontPaths.get(key).push({
      key: key + 'p' + index,
      name: path.id + ' ' + road,
      x: entry.x,
      y: entry.y,
      w: Math.min(4.6, width + 1.6),
      ux: k.y,
      uy: -k.x,
      nx: -k.x,
      ny: -k.y,
      road,
      entries: [{ offset: 0 }],
      path,
    });
  }
}
const d = 0.055,
  rd = 0.205;
const maxValue = 777;
function grid(w, h, step) {
  const nx = Math.ceil(Math.max(0.5, w) / step),
    ny = Math.ceil(Math.max(0.5, h) / step);
  const dep = () => new Float32Array(nx * ny).fill(maxValue);
  return {
    nx,
    ny,
    step,
    opaque: dep(),
    glass: step === d ? dep() : null,
    colour: step === d ? new Uint32Array(nx * ny) : null,
    finish: step === d ? new Float32Array(nx * ny) : null,
  };
}
function make(q, f, dx, dy, unit = false) {
  const [l, b, r, t] = q.box;
  const roof = unit || q.source === 'Reference' ? null : grid(r - l, t - b, rd);
  const width = Math.min(110, f.w);
  const front = q.base > 0 ? null : grid(width, Math.min(8.8, q.h + 0.04), d);
  return {
    row: q,
    id: f.key || q.key,
    zone: q.zone,
    source: q.source,
    unit,
    f,
    dx,
    dy,
    roof,
    front,
    x: f.x + dx,
    y: f.y + dy,
    w: width,
    left: l + dx,
    bottom: b + dy,
    right: r + dx,
    top: t + dy,
    a: l + dx - 5,
    b: b + dy - 5,
    c: r + dx + 5,
    e: t + dy + 5,
    seen: 0,
    z: -Infinity,
    groups: new Set(),
  };
}
// Evaluate the first triangle hit per orthogonal ray. Positive depth points
// inward for the facade, downward for the roof. Keep glass and solids apart.
function paint(g, x, y, z, u, v, h, w, t, r, pane, colour, finish) {
  const ax = u - x,
    ay = v - y,
    bx = w - x,
    by = t - y,
    det = ax * by - ay * bx;
  if (Math.abs(det) < 1e-8) return;
  const { step, nx, ny } = g,
    i = Math.max(0, Math.ceil(Math.min(x, u, w) / step - 0.5)),
    end = Math.min(nx - 1, Math.floor(Math.max(x, u, w) / step - 0.5));
  if (i > end) return;
  const j = Math.max(0, Math.ceil(Math.min(y, v, t) / step - 0.5)),
    last = Math.min(ny - 1, Math.floor(Math.max(y, v, t) / step - 0.5));
  if (j > last) return;
  const target = pane ? g.glass : g.opaque,
    z1 = h - z,
    z2 = r - z,
    fa = (step * by) / det,
    fb = (-step * ay) / det;
  const ox = (i + 0.5) * step - x;
  for (let k = j; k <= last; k++) {
    const oy = (k + 0.5) * step - y;
    let s = (ox * by - oy * bx) / det,
      m = (oy * ax - ox * ay) / det;
    for (let l = i, n = k * nx + i; l <= end; l++, n++, s += fa, m += fb) {
      if (s < -0.000001 || m < -0.000001 || s + m > 1.000001) continue;
      const value = z + s * z1 + m * z2;
      if (g.glass && (value < -3.5 || value > 6.5)) continue;
      if (value < target[n]) {
        target[n] = value;
        if (g.colour && !pane) {
          g.colour[n] = colour;
          g.finish[n] = finish;
        }
      }
    }
  }
}
function render(q, x, y, z, u, v, h, a, b, c, pane, colour, finish, group) {
  if (q.roof && Math.max(z, h, c) > Math.max(1.3, q.row.h * 0.35)) {
    paint(
      q.roof,
      x - q.left,
      y - q.bottom,
      -z,
      u - q.left,
      v - q.bottom,
      -h,
      a - q.left,
      b - q.bottom,
      -c,
      false,
      colour,
    );
  }
  if (!q.front || Math.min(z, h, c) > 8.9) return;
  const { ux, uy, nx, ny } = q.f;
  x -= q.x;
  y -= q.y;
  u -= q.x;
  v -= q.y;
  a -= q.x;
  b -= q.y;
  const p = -(x * nx + y * ny),
    r = -(u * nx + v * ny),
    s = -(a * nx + b * ny);
  if (q.walk && !pane && z >= 0.1 && z < 0.29 && Math.max(Math.abs(z - h), Math.abs(z - c)) < 0.016) {
    const { yStart, d: depth, bend } = q.f.path;
    const k = bend / Math.max(0.05, depth - yStart);
    // Rectify the swept apron onto a 48 cm strip, following its actual bend.
    paint(
      q.walk,
      x * ux + y * uy + k * (p + yStart) + 0.24,
      -p - yStart,
      -z,
      u * ux + v * uy + k * (r + yStart) + 0.24,
      -r - yStart,
      -h,
      a * ux + b * uy + k * (s + yStart) + 0.24,
      -s - yStart,
      -c,
      false,
      colour,
      finish,
    );
  }
  if (Math.max(p, r, s) < -3.5 || Math.min(p, r, s) > 6.5) return;
  const m = x * ux + y * uy + q.w / 2,
    n = u * ux + v * uy + q.w / 2,
    o = a * ux + b * uy + q.w / 2;
  if (Math.max(m, n, o) < 0 || Math.min(m, n, o) > q.w) return;
  paint(q.front, m, z, p, n, h, r, o, c, s, pane, colour, finish);
  q.groups.add(group);
}
function quant(a, p) {
  return a.length ? round(a[Math.min(a.length - 1, Math.floor(a.length * p))]) : null;
}
function portal(q, offset) {
  const { nx, ny, opaque, glass } = q.front;
  const depths = [],
    behind = [],
    trim = new Set();
  let lower = null,
    visible = 0,
    hidden = 0;
  for (let j = 0; j < ny && (j + 0.5) * d < 2.15; j++) {
    const z = (j + 0.5) * d;
    for (
      let i = Math.max(0, Math.floor((offset + q.w / 2 - 0.33) / d));
      i < nx && (i + 0.5) * d < offset + q.w / 2 + 0.33;
      i++
    ) {
      const k = i + j * nx,
        v = Math.min(opaque[k], glass[k]);
      if (v === maxValue) continue;
      if (lower === null) lower = round(z);
      if (z < 0.33) continue;
      depths.push(v);
      if (glass[k] !== maxValue) {
        if (opaque[k] <= glass[k]) hidden++;
        else {
          visible++;
          if (opaque[k] !== maxValue) behind.push(opaque[k] - glass[k]);
        }
      }
      if (opaque[k] < glass[k]) trim.add(q.front.colour[k]);
    }
  }
  for (const a of [depths, behind]) a.sort((x, y) => x - y);
  return {
    at: round(offset),
    firstSurfaceZ: lower,
    depthMedian: quant(depths, 0.5),
    depth10: quant(depths, 0.1),
    depth90: quant(depths, 0.9),
    glass: round(visible / Math.max(1, depths.length)),
    hidden: round(hidden / Math.max(1, hidden + visible)),
    behind: quant(behind, 0.5),
    colours: trim.size,
  };
}
function describe(q) {
  const { row, f, front, roof } = q;
  const ans = {
    key: q.id,
    zone: row.zone,
    source: row.source,
    owner: row.key,
    unit: q.unit,
    label: f.name || row.label,
    road: f.road,
    pivot: [q.x, q.y].map(round),
    width: round(q.w),
    groups: [...q.groups],
    flags: [],
  };
  if (q.walk) {
    const { opaque, finish, nx, ny, step } = q.walk;
    const len = f.path.d - f.path.yStart;
    let total = 0,
      covered = 0,
      gap = 0,
      longest = 0,
      start = null;
    for (let j = 0; j < ny; j++) {
      const t = (j + 0.5) * step;
      if (t < 0.08 || t > len - 0.1) continue;
      let valid = 0;
      for (let i = 0; i < nx; i++) {
        const m = i + nx * j;
        if (opaque[m] < 0 && Math.abs(finish[m] - 0.0217) > 0.00001) valid++;
      }
      total += nx;
      covered += valid;
      if (valid < nx / 2) {
        gap += step;
        if (gap > longest) {
          longest = gap;
          start = t - gap + step / 2;
        }
      } else gap = 0;
    }
    ans.apronCoverage = total ? round(covered / total) : null;
    ans.apronGap = round(longest);
    if (longest > 0.18) {
      ans.flags.push('apron');
      const u = (start * f.path.bend) / len,
        qm = f.path.yStart + start;
      ans.breakAt = [q.x + qm * f.nx + u * f.ux, q.y + qm * f.ny + u * f.uy].map(round);
    }
  }
  if (roof) {
    let covered = 0,
      possible = 0;
    const levels = [];
    for (let j = 0; j < roof.ny; j++)
      for (let i = 0; i < roof.nx; i++) {
        const x = q.left + (i + 0.5) * rd - q.dx,
          y = q.bottom + (j + 0.5) * rd - q.dy;
        if (!inside(row.ring, x, y)) continue;
        possible++;
        const top = -roof.opaque[j * roof.nx + i];
        if (top >= Math.max(row.h * 0.52, 1.7)) {
          levels.push(top);
          covered++;
        }
      }
    levels.sort((x, y) => x - y);
    ans.roofCover = possible ? round(covered / possible) : null;
    ans.roofMedian = quant(levels, 0.5);
    ans.roofHigh = quant(levels, 0.99);
    if (ans.roofCover < 0.9) ans.flags.push('roof');
    if (ans.roofMedian !== null && Math.abs(ans.roofMedian - row.h) > Math.max(3, row.h * 0.25))
      ans.flags.push('height');
  }
  if (!front) return ans;
  const { nx, ny, opaque, glass, colour, finish } = front;
  const tags = new Map();
  let n = 0,
    seen = 0,
    glazed = 0,
    edges = 0,
    small = 0,
    finishes = 0,
    foot = 0,
    footN = 0,
    frontLevels = [],
    clear = [],
    opq = [],
    hidden = 0,
    canopy = 0;
  const near = new Set();
  function edge(i, j) {
    const l = Math.min(opaque[i], glass[i]),
      r = Math.min(opaque[j], glass[j]);
    if (l === maxValue || r === maxValue) return;
    const diff = Math.abs(l - r);
    if (diff > 0.025) edges++;
    if (diff > 0.012 && diff < 0.21) small++;
    if (colour[i] !== colour[j]) finishes++;
  }
  for (let j = 0; j < ny; j++)
    for (let i = 0; i < nx; i++) {
      const k = j * nx + i,
        depth = Math.min(opaque[k], glass[k]),
        z = (j + 0.5) * d;
      if (z < 0.15) continue;
      const vis = depth < 4.5;
      if (z < 0.32) {
        footN++;
        if (vis) foot++;
      }
      n++;
      if (glass[k] !== maxValue && opaque[k] <= glass[k]) hidden++;
      if (!vis) continue;
      seen++;
      if (i > 0) edge(k, k - 1);
      if (j > 3) edge(k, k - nx);
      frontLevels.push(depth);
      if (depth < -0.28) canopy++;
      if (glass[k] < opaque[k]) {
        glazed++;
        if (opaque[k] !== maxValue) clear.push(opaque[k] - glass[k]);
      } else {
        opq.push(depth);
        near.add(colour[k]);
        const t = Math.round(finish[k] * 1e5) / 1e5;
        tags.set(t, (tags.get(t) || 0) + 1);
      }
    }
  for (const a of [frontLevels, clear, opq]) a.sort((x, y) => x - y);
  const area = Math.max(1, seen) * d * d;
  Object.assign(ans, {
    faceCover: round(seen / Math.max(1, n)),
    atPlinth: round(foot / Math.max(footN, 1)),
    glass: round(glazed / Math.max(seen, 1)),
    hiddenGlass: round(hidden / Math.max(glazed + hidden, 1)),
    clearMedian: quant(clear, 0.5),
    clear10: quant(clear, 0.1),
    clearSupport: round(clear.length / Math.max(1, glazed)),
    reliefEdges: round((edges * d) / area),
    trimEdges: round((small * d) / area),
    colourEdges: round((finishes * d) / area),
    colours: near.size,
    projected: round(canopy / Math.max(1, seen)),
    d05: quant(frontLevels, 0.05),
    d95: quant(frontLevels, 0.95),
  });
  if (ans.faceCover < 0.72) ans.flags.push('elevation');
  if (ans.atPlinth < 0.73) ans.flags.push('sill');
  ans.finish = Array.from(tags)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([code, n]) => [code, round(n / Math.max(1, seen))]);
  if (row.source === 'Reference') {
    ans.road = 'Front Campus';
    ans.portals = [portal(q, 0)];
  } else if (f.entries?.length) ans.portals = f.entries.map((e) => portal(q, e.offset));
  else if (typeof f.door === 'number') ans.portals = [portal(q, (f.door - 0.5) * q.w)];
  if (ans.glass < 0.017 && row.source !== 'Reference') ans.flags.push('no-pane');
  if (ans.glass > 0.015 && ans.clearMedian !== null && ans.clearMedian < 0.21) ans.flags.push('back-wall');
  if (ans.hiddenGlass > 0.85) ans.flags.push('occluded');
  if (ans.reliefEdges < 1 && ans.trimEdges < 0.8) ans.flags.push('flat');
  if (f.occlusionRisk ?? row.occlusionRisk) ans.flags.push('camera');
  if (process.env.PAIRS) recordLayout(q, ans);
  return ans;
}
function scan(zone) {
  const groups = JSON.parse(read('.cache/' + zone + '-groups.json'));
  const firstMarket = groups.length;
  if (merged) {
    // Author-only Chinatown caches sit in a different coordinate frame.
    // These translated runs refer to the actual Campus geometry packets.
    const market = JSON.parse(read('.cache/Campus-market-groups.json'));
    if (!market.some((g) => g.bounds?.[1] < -1060 && g.spans?.length)) throw Error('Missing translated geometry');
    groups.push(...market);
  }
  const rows = source.filter(
    (q) => (merged || zone === q.zone) && (!process.env.PICK || new RegExp(process.env.PICK).test(q.key)),
  );
  const jobs = [],
    bins = new Map();
  for (const q of rows) {
    const [dx, dy] = merged && q.zone === 'Chinatown' ? offset : [0, 0];
    const all = [
      make(q, q.face, dx, dy),
      ...[...q.pieces, ...(frontPaths.get(q.key) || [])].map((f) => make(q, f, dx, dy, true)),
    ];
    for (const j of all) {
      if (j.unit) {
        const hw = j.w / 2;
        const deep = Math.max(7, j.f.path?.d || 0);
        const ex = hw * Math.abs(j.f.ux) + deep * Math.abs(j.f.nx),
          ey = hw * Math.abs(j.f.uy) + deep * Math.abs(j.f.ny);
        j.a = j.x - ex;
        j.c = j.x + ex;
        j.b = j.y - ey;
        j.e = j.y + ey;
        if (j.f.path && j.f.path.d > j.f.path.yStart + 0.23) {
          j.walk = grid(0.48, j.f.path.d - j.f.path.yStart, 0.04);
          const n = j.walk.nx * j.walk.ny;
          j.walk.finish = new Float32Array(n);
          j.walk.colour = new Uint32Array(n);
        }
      }
      jobs.push(j);
      for (let i = Math.floor(j.a / 10); i <= j.c / 10; i++)
        for (let k = Math.floor(j.b / 10); k <= j.e / 10; k++) {
          const key = i + k * 1024;
          if (!bins.has(key)) bins.set(key, []);
          bins.get(key).push(j);
        }
    }
  }
  const spans = new Map();
  for (const [i, g] of groups.entries()) {
    if (
      !g.spans?.length ||
      g.bounds[5] < (reports ? 0.1 : 0.23) ||
      g.file?.match(/\/(cast|landscape|vehicles)\//) ||
      g.file?.match(/spadina\/(furniture|trees|paving|rail)\.js$/)
    )
      continue;
    const [x, y, , u, v] = g.bounds;
    if (!jobs.some((j) => !(j.a > u || j.c < x || j.b > v || j.e < y))) continue;
    const author =
      i >= firstMarket
        ? 'H' + String(i - firstMarket + 1).padStart(3, '0')
        : (zone === 'Campus' ? 'A' : 'H') + String(i + 1).padStart(3, '0');
    if (process.env.CHECK_OWNERS && !new RegExp(process.env.CHECK_OWNERS).test(author)) continue;
    addRanges(spans, g, author);
  }
  for (const k of [...spans.keys()]) {
    if (k.startsWith('shared')) continue;
    const [i, j] = k.split('_').map(Number),
      x = i * 64,
      y = j * 64;
    if (!jobs.some((t) => !(t.a > x + 96 || t.c < x - 32 || t.b > y + 96 || t.e < y - 32))) spans.delete(k);
  }
  let tri = 0;
  const packet = (path) => read(path.replace('/Campus/', '/' + zone + '/'));
  for (const { p, pane, rgb, material, indices, runs } of campusTriangles(packet, catalogue[zone], spans)) {
    for (const [owner, start, end] of runs) {
      for (let q = start; q < end; q += 3) {
        const i = indices[q] * 3,
          j = indices[q + 1] * 3,
          k = indices[q + 2] * 3;
        const x = p[i],
          y = p[i + 1],
          z = p[i + 2],
          u = p[j],
          v = p[j + 1],
          h = p[j + 2],
          a = p[k],
          b = p[k + 1],
          c = p[k + 2];
        if (Math.max(z, h, c) < (reports ? 0.1 : 0.14)) continue;
        const l = Math.min(x, u, a),
          m = Math.max(x, u, a),
          bottom = Math.min(y, v, b),
          top = Math.max(y, v, b);
        tri++;
        for (let s = Math.floor(l / 10); s <= m / 10; s++)
          for (let t = Math.floor(bottom / 10); t <= top / 10; t++) {
            const work = bins.get(s + 1024 * t);
            if (!work) continue;
            for (let r = 0; r < work.length; r++) {
              const job = work[r];
              if (job.seen === tri || job.c < l || job.a > m || job.e < bottom || job.b > top) continue;
              job.seen = tri;
              render(job, x, y, z, u, v, h, a, b, c, pane, rgb[indices[q]], material[indices[q]], owner);
            }
          }
      }
    }
  }
  for (const j of jobs) (j.f.path ? landings : result).push(describe(j));
  console.log(zone, rows.length, 'records', jobs.length, 'frames');
}
for (const z of merged ? ['Campus'] : ['Campus', 'Chinatown']) scan(z);
const ref = result.find((x) => x.key === 'auc');
if (ref)
  for (const q of result)
    if (q.reliefEdges != null) {
      q.reliefRatio = round(q.reliefEdges / ref.reliefEdges);
      q.trimRatio = round(q.trimEdges / ref.trimEdges);
    }
fs.writeFileSync(join(folder, 'rays.json'), JSON.stringify(result) + '\n');
if (process.env.PAIRS) savePairs(folder);
if (reports) {
  fs.writeFileSync(join(folder, 'entrance-rays.json'), JSON.stringify(landings) + '\n');
  console.log(landings.length, 'door scans', landings.filter((q) => q.flags.includes('apron')).length, 'gaps');
}
console.log('Reference', ref);
