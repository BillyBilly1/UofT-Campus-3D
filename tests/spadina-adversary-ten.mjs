// Rerender only previously rejected fronts. Keep the old angle, and look
// for a new clear eye when opaque geometry intersects the old sightline.
import fs from 'node:fs';
import { join } from 'node:path';
import { addRanges, campusTriangles } from '../tools/campus-triangles.js';
import { load } from './access-audit.mjs';
const root = 'qa/spadina-adversary',
  prior = join(root, 'recheck'),
  dir = process.env.EVIDENCE || join(root, 'facades10');
const read = (p) => fs.readFileSync(p, 'utf8');
const json = (k, d = prior) => JSON.parse(read(join(d, k + '.json')));
const write = (k, o) => fs.writeFileSync(join(dir, k + '.json'), JSON.stringify(o, null, 2) + '\n');
const { pass, height } = load('Campus');
const ninth = join(root, 'facades9'),
  nine = json('review', ninth),
  old = json('review'),
  lookup = new Map(old.map((q) => [q.key, q]));
const rows = [
  ...nine.map((q) => lookup.get(q.key)),
  ...old.filter((q) => q.status === '退回' && !q.road.startsWith('Spadina')),
];
if (rows.length !== 541 || new Set(rows.map((q) => q.key)).size !== 541) throw Error('Cohort changed');
const meta = JSON.parse(read('data/catalogue.js').split(' = ')[1].trim().slice(0, -1)).Campus;
const poses = new Map(
  read(join(prior, 'log.jsonl'))
    .trim()
    .split('\n')
    .map((l) => JSON.parse(l))
    .map((q) => [q.name, q.view.slice(0, 6)]),
);
const candidates = json('side-views').Campus;
const recent = { ...json('views', ninth).Campus, ...json('extra', ninth).Campus };
const locked = process.argv.includes('--as-built') ? json('views', dir).Campus : null;
const records = locked && fs.existsSync(join(dir,'retargeted.json')) ? json('inventory',dir) : json('inventory');
const sites = new Map(records.flatMap((q) => [q.face, ...q.pieces].map((f) => [f.key || q.key, f])));
const groups = [],
  spans = new Map(),
  cells = new Map();
const key = (x, y) => Math.floor(x / 4) + Math.floor(y / 4) * 1024;
const add = (view) => {
  const [x, y, , u, v] = view,
    t = Math.ceil(Math.hypot(x - u, y - v));
  for (let j = 0; j <= t; j++) {
    const at = key(u + ((x - u) * j) / t, v + ((y - v) * j) / t);
    for (const a of [-1, 0, 1]) for (const b of [-1024, 0, 1024]) if (!cells.has(at + a + b)) cells.set(at + a + b, []);
  }
};
const round = (v) => +v.toFixed(3);
// Municipal polygons can refer to the upper mass behind a podium. For a
// second view aim at the exposed wall. The first shot remains untouched.
const exposed = {
  a139599: [125.41, 261.14],
  a139105: [112.32, 323.7],
  a138815: [173.12, 149.55],
  h140882s5u0: [167.9635, -1273.615],
  h140882s5u1: [167.9526, -1282.928],
  h136623s0u0: [129.87, -1645.619],
  a358502: [96.839, 1824.119],
  a139670: [125.91, 529.0],
  a139672: [125.97, 534.8],
  a139673: [125.92, 540.15],
  a138448: [111.86, 602.0],
  a138451: [117.52, 574.64],
  a138452: [113.74, 592.77],
  a139588: [125.69, -330.13],
  a139598: [125.46, 267.1],
};
const overrides = fs.existsSync(join(dir, 'overrides.json')) ? json('overrides', dir) : {};
Object.assign(exposed, overrides);
const inventory = records,
  rotate = new Map();
const hard = new Set(json('difficult', dir));
const tasks = rows.map((q) => {
  const { key: id } = q,
    f = sites.get(id),
    label = 'rake-' + id;
  const { nx, ny, ux, uy } = f;
  const previous = recent[id] || poses.get(id),
    oldSide = recent[label] || poses.get(label) || candidates[label] || previous;
  const eye = locked?.[id] || previous,
    side = locked?.[label] || oldSide;
  const [x, y] = exposed[id] || eye.slice(3, 5);
  const views = [eye, side];
  if (!locked) {
    const d0 = Math.min(12, Math.max(5.1, f.w * 0.73));
    for (const d of [d0, 6.65, 4.2, 3.08, 8.55, 11.75, 2.32, 14.5])
      for (const k of [0, 0.68, -0.68, 0.19, -0.19, 0.89, -0.89, 0.49, -0.49]) {
        const a = round(x + nx * d + ux * d * k),
          b = round(y + ny * d + uy * d * k);
        if (!pass(a, b) || height(a, b) > 0.81) continue;
        views.push([a, b, height(a, b) + 1.65, x, y, 1.68 + d * (k === 0 ? 0.163 : 0.109)].map(round));
      }
    if (recent['clear-' + id] && !exposed[id]) views.push(recent['clear-' + id]);
  }
  const alternatives = [];
  if (!locked && hard.has(id)) {
    const src = inventory.find((o) => o.key === id);
    const [ox, oy] = src.zone === 'Campus' ? [0, 0] : [152.17, -961.01];
    const ring = src.ring;
    const sign = Math.sign(
      ring.reduce((v, [a, b], j) => v + a * ring[(j + 1) % ring.length][1] - b * ring[(j + 1) % ring.length][0], 0),
    );
    const edges = ring
      .map(([x0, y0], j) => {
        const [x1, y1] = ring[(j + 1) % ring.length],
          w = Math.hypot(x1 - x0, y1 - y0),
          ux = (x1 - x0) / w,
          uy = (y1 - y0) / w,
          nx = uy * sign,
          ny = -ux * sign;
        return { ux, uy, nx, ny, w, x: (x0 + x1) * 0.5 + ox, y: (y0 + y1) * 0.5 + oy, j };
      })
      .filter((e) => e.w > 2.3)
      .sort((a, b) => b.w - a.w)
      .slice(0, 7);
    for (const e of edges) {
      if (e.nx * f.nx + e.ny * f.ny < -0.85 && e.w < 3.4) continue;
      for (const skew of e.w > 8 ? [0, -0.276, 0.276] : [0]) {
        const x = e.x + e.ux * e.w * skew,
          y = e.y + e.uy * e.w * skew;
        const views = [];
        for (const d of [5.3, 3.26, 2.3, 7.7, 10.5])
          for (const k of [0, 0.58, -0.58, 0.91, -0.91, 0.2, -0.2]) {
            const a = round(x + e.nx * d + e.ux * d * k),
              b = round(y + e.ny * d + e.uy * d * k);
            const ok = pass(a, b);
            if (!ok && d !== 5.3 && d !== 7.7) continue;
            const v = [a, b, ok ? height(a, b) + 1.65 : 1.78, x, y, 1.76 + d * 0.126].map(round);
            views.push(v);
            add(v);
          }
        alternatives.push({ f: e, views });
      }
    }
  }
  views.forEach(add);
  return { id, label, eye, side, previous, oldSide, views, f, q, alternatives };
});
const boxes = tasks.map((t) => {
  const v = t.views.concat(t.alternatives.flatMap((r) => r.views)).flatMap((a) => [a.slice(0, 2), a.slice(3, 5)]);
  return [
    Math.min(...v.map((p) => p[0])) - 1.25,
    Math.min(...v.map((p) => p[1])) - 1.25,
    Math.max(...v.map((p) => p[0])) + 1.25,
    Math.max(...v.map((p) => p[1])) + 1.25,
  ];
});
// Extra street shots also need a reachability test. A camera aimed at
// a higher storey cannot be tested against this 0.77-4.55 m slice.
const additional = locked && fs.existsSync(join(dir, 'corrections.json'))
  ? [...json('extra',dir), ...json('more',dir)].filter(q => q.view[2] >= .77 && q.view[2] <= 4.55)
  : [];
for (const {view} of additional) {
  const [x,y,,u,v] = view;
  boxes.push([Math.min(x,u)-1.25,Math.min(y,v)-1.25,Math.max(x,u)+1.25,Math.max(y,v)+1.25]);
  add(view);
}
for (const zone of ['Campus', 'Campus-market']) {
  const lines = JSON.parse(read('.cache/' + zone + '-groups.json'));
  for (const [i, g] of lines.entries()) {
    if (!g.spans?.length || !g.bounds?.every(Number.isFinite) || g.file?.match(/\/(cast|vehicles)\//)) continue;
    const [x, y, z, u, v, h] = g.bounds;
    if (z > 4.55 || h < 0.77 || !boxes.some(([a, b, c, d]) => c >= x && d >= y && a <= u && b <= v)) continue;
    addRanges(spans, g, groups.push((zone === 'Campus' ? 'A' : 'H') + (i + 1) + ' ' + g.name) - 1);
  }
}
for (const { p, pane, indices, runs } of campusTriangles(read, meta, spans)) {
  if (pane) continue;
  for (const [owner, start, end] of runs)
    for (let q = start; q < end; q += 3) {
      const a = 3 * indices[q],
        b = 3 * indices[q + 1],
        c = 3 * indices[q + 2],
        z = p[a + 2],
        r = p[b + 2],
        s = p[c + 2];
      if (Math.min(z, r, s) > 4.55 || Math.max(z, r, s) < 0.77) continue;
      const x = p[a],
        y = p[a + 1],
        u = p[b],
        v = p[b + 1],
        w = p[c],
        h = p[c + 1];
      const l = Math.floor(Math.min(x, u, w) / 4),
        k = Math.floor(Math.min(y, v, h) / 4);
      for (let i = l; i <= Math.max(x, u, w) / 4; i++)
        for (let j = k; j <= Math.max(y, v, h) / 4; j++) {
          const cell = cells.get(i + 1024 * j);
          if (cell) cell.push(x, y, z, u - x, v - y, r - z, w - x, h - y, s - z, owner);
        }
    }
}
function hit(view, f, across, z) {
  const [x, y, h, u, v] = view;
  const dx = u + f.ux * across - x,
    dy = v + f.uy * across - y,
    dz = z - h,
    dist = Math.hypot(dx, dy);
  if (dist < 2) return { owner: 'close' };
  let near = 1 - Math.min(1.2 / dist, 0.32),
    owner;
  const tested = new Set();
  for (let t = 0; t < near; t += 0.37 / dist) {
    const k = key(x + t * dx, y + t * dy);
    if (tested.has(k)) continue;
    tested.add(k);
    const arr = cells.get(k);
    if (!arr) continue;
    for (let i = 0; i < arr.length; i += 10) {
      const a = arr[i + 3],
        b = arr[i + 4],
        c = arr[i + 5],
        d = arr[i + 6],
        e = arr[i + 7],
        g = arr[i + 8];
      const px = dy * g - dz * e,
        py = dz * d - dx * g,
        pz = dx * e - dy * d,
        det = a * px + b * py + c * pz;
      if (Math.abs(det) < 1e-9) continue;
      const vx = x - arr[i],
        vy = y - arr[i + 1],
        vz = h - arr[i + 2];
      const m = (vx * px + vy * py + vz * pz) / det;
      if (m < 0 || m > 1) continue;
      const qx = vy * c - vz * b,
        qy = vz * a - vx * c,
        qz = vx * b - vy * a,
        n = (dx * qx + dy * qy + dz * qz) / det;
      if (n < 0 || m + n > 1) continue;
      const depth = (d * qx + e * qy + g * qz) / det;
      if (depth > 0.055 / dist && depth < near) {
        near = depth;
        owner = arr[i + 9];
      }
    }
  }
  return owner === undefined ? null : { owner: groups[owner], distance: round(near * dist) };
}
const all = { auc: poses.get('auc'), 'reference-uc-rake': poses.get('reference-uc-rake') },
  proof = [];
const identical = (a, b) => a.every((v, i) => Math.abs(v - b[i]) < 0.001);
const used = [],
  lockedFaces = new Map(locked ? json('sightlines', dir).map((r) => [r.key, r.proxy?.face]) : []);
for (const t of tasks) {
  const { id, label, eye, side, views, q } = t;
  const f = locked ? lockedFaces.get(id) || t.f : t.f;
  const inspect = (v, testFace = f) => {
    const width = Math.min(testFace.w * 0.34, 1.26);
    const hits = [-width, 0, width].flatMap((a) => [1.01, 1.75, 2.52, 3.43].map((z) => hit(v, testFace, a, z)));
    const [x, y, , u, w] = v;
    const angle = Math.abs((x - u) * testFace.ux + (y - w) * testFace.uy) / Math.max(0.01, Math.hypot(x - u, y - w));
    return {
      view: v,
      free: pass(x, y),
      angle: round(angle),
      blocked: hits.filter(Boolean).length,
      centre: !!(hits[5] || hits[6]),
      first: hits.filter(Boolean).sort((a, b) => a.distance - b.distance)[0],
    };
  };
  const initial = inspect(eye),
    oldSide = inspect(side);
  const valid = (s, front) =>
    s.free && !s.centre && s.blocked <= 2 && (front ? s.angle <= 0.31 : s.angle >= 0.365 && s.angle < 0.82);
  const choose = (old, pool, front) => {
    if (locked || (!exposed[id] && valid(old, front))) return old;
    const target = front ? Math.min(13, Math.max(6, f.w * 0.72)) : Math.min(10, Math.max(5, f.w * 0.46));
    const score = (s) =>
      Number(!s.free) * 500 +
      Number(s.centre) * 30 +
      s.blocked * 9 +
      Math.abs(s.angle - (front ? 0 : 0.56)) * 4 +
      Math.abs(Math.hypot(s.view[0] - s.view[3], s.view[1] - s.view[4]) - target) * 0.32;
    return pool.slice().sort((a, b) => score(a) - score(b))[0] || old;
  };
  let extra = [];
  if (!locked && (exposed[id] || !valid(initial, true) || !valid(oldSide, false)))
    extra = views.slice(2).map((v) => inspect(v));
  let base = choose(
      initial,
      extra.filter((s) => s.angle <= 0.31),
      true,
    ),
    rake = choose(
      oldSide,
      extra.filter((s) => s.angle >= 0.365),
      false,
    );
  let proxy = null;
  if (t.alternatives.length) {
    const score = (s, front) =>
      Number(!s.free) * 30 +
      Number(s.centre) * 14 +
      s.blocked * 6 +
      Math.abs(s.angle - (front ? 0 : 0.55)) * 4 +
      Math.abs(Math.hypot(s.view[0] - s.view[3], s.view[1] - s.view[4]) - 7) * 0.4;
    let best = score(base, true) + score(rake, false) + (base.angle > 0.31 ? 150 : 0) + (rake.angle < 0.365 ? 150 : 0);
    for (const alt of t.alternatives) {
      const a = alt.f;
      const all = alt.views.map((v) => inspect(v, a));
      const first = (front) =>
        all
          .filter((z) => (front ? z.angle < 0.31 : z.angle > 0.365))
          .sort((p, r) => score(p, front) - score(r, front))[0];
      const b = first(true),
        r = first(false);
      if (!b || !r) continue;
      const value =
        score(b, true) +
        score(r, false) +
        5 * (1 - a.nx * f.nx - a.ny * f.ny) +
        Math.max(0, 6 - a.w) * 0.7 +
        Math.hypot(b.view[3] - eye[3], b.view[4] - eye[4]) * 0.07;
      if (value >= best) continue;
      best = value;
      base = b;
      rake = r;
      proxy = { face: a, sameDirection: a.nx * f.nx + a.ny * f.ny > 0.9 };
    }
  }
  all[id] = base.view;
  all[label] = rake.view;
  const sameAim = used.filter((u) => Math.hypot(base.view[3] - u.x, base.view[4] - u.y) < 0.5).map((u) => u.id);
  const repeated = used
    .filter(
      (u) =>
        Math.hypot(base.view[3] - u.x, base.view[4] - u.y) < 4 &&
        Math.abs(f.nx * u.nx + f.ny * u.ny) > 0.985 &&
        Math.abs((base.view[3] - u.x) * f.nx + (base.view[4] - u.y) * f.ny) < 3.8,
    )
    .map((u) => u.id);
  used.push({ id, x: base.view[3], y: base.view[4], nx: f.nx, ny: f.ny });
  proof.push({
    key: id,
    label: q.label,
    road: q.road,
    source: q.source,
    owner: q.owner,
    prior: q.status,
    reason: q.reason,
    base,
    rake,
    proxy,
    old: t.previous,
    oldSide: t.oldSide,
    moved: !identical(base.view, t.previous),
    sideMoved: !identical(rake.view, t.oldSide),
    manual: !!exposed[id],
    sameAim,
    repeated,
    unclearBase: !valid(base, true),
    unclearSide: !valid(rake, false),
  });
}
if (additional.length) {
  write('supplement-sightlines',additional.map(({id, key, view}) => {
    const [x,y,z,u,v] = view;
    const len = Math.hypot(x-u,y-v);
    const f = {ux: (v-y)/len, uy: (x-u)/len};
    const width = Math.min(1.06,len*.26);
    const hits = [-width,0,width].flatMap(a => [1.01,1.75,2.52,3.43].map(h=>hit(view,f,a,h)));
    return {id,key,view, free: pass(x,y),eyeAboveGround:round(z-height(x,y)),blocked:hits.filter(Boolean).length,centre:hits[5],hits};
  }));
}
if (locked) write('as-built-sightlines', proof);
else {
  write('views', { Campus: all });
  write('sightlines', proof);
  write(
    'jobs',
    proof.map((q, i) => ({ key: q.key, index: i + 1, side: 'rake-' + q.key, label: q.label, extra: null })),
  );
  fs.writeFileSync('/tmp/spcity/facades10.json', JSON.stringify(all) + '\n');
}
const unclear = proof.filter((q) => q.unclearBase || q.unclearSide);
console.log(
  Object.keys(all).length,
  proof.filter((q) => q.moved).length,
  'moved',
  proof.filter((q) => q.sideMoved).length,
  'sides',
  unclear.length,
  'unclear',
);
console.log(
  unclear
    .map((q) => [q.key, q.base.free, q.base.blocked, q.rake.free, q.rake.blocked, q.base.first?.owner].join(' '))
    .join('\n'),
);
