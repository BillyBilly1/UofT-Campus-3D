// Check opening returns at pedestrian height. Keep the original unmodified
// fixed-camera sample in qa/spadina-adversary/north10/test-link-splays.mjs.
// This second test extends the vertical search to tall transoms and
// relocates obstructed eyes along the street without changing the target.
import {annexWall} from '../src/simulation/campus/annex.js';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { Ray, Vector3 } from 'three';
import { scene } from '../src/engine/geometry/context.js';
import { spadinaLink } from '../src/world/campus/spadina-link/index.js';
import { sites } from '../src/world/campus/spadina-link/survey.js';
import { linkEntries, baysByWall, nassauGardens } from '../src/world/campus/spadina-link/plan.js';
const priority = [140196, 140124, 141162, 141260, 141166, 141101, 140469, 140476, 140535];
const jobs = [];
function add(id, x, y, kx, ky, r, no, where, type = 'house') {
  jobs.push({ id, no, where, type, x, y, kx, ky, r });
}
function edge(id, i) {
  const p = sites[id][1],
    [x, y] = p[i],
    [a, b] = p[(i + 1) % p.length],
    w = Math.hypot(a - x, b - y),
    kx = (y - b) / w,
    ky = (a - x) / w;
  return {
    w,
    at(s, r, no, where, type) {
      add(id, x + ky * s, y - kx * s, kx, ky, r, no, where, type);
    },
  };
}
for (const e of linkEntries) {
  const { id, no, store, yaw } = e,
    A = (yaw * Math.PI) / 180,
    kx = Math.cos(A),
    ky = Math.sin(A);
  let d = 0.73,
    r = 0.533,
    type = 'house';
  if (id !== 140535) {
    // Locate the actual wall face, rather than aiming at the walking point.
    let best = Infinity;
    const pts = sites[id][1];
    for (const [i, [x, y]] of pts.entries()) {
      const [a, b] = pts[(i + 1) % pts.length],
        w = Math.hypot(a - x, b - y),
        s = (e.x - x) * ky - (e.y - y) * kx;
      if (s < -0.01 || s > w + 0.01 || ((a - x) * ky - (b - y) * kx) / w < 0.9999) continue;
      const h = (x - e.x) * kx + (y - e.y) * ky;
      if (h < 0.02 || h >= best) continue;
      best = h;
      d = h;
      for (const bay of baysByWall.get(id + '/' + i) || [])
        for (const c of bay.cells) {
          if (c.depth && Math.abs(s - (c.a + c.b) / 2) < 0.008) {
            type = 'shop';
            r = (c.b - c.a) / 2;
          }
        }
    }
  }
  if (id === 141166) r = 0.557;
  if (id === 141260 && no === '102') r = 0.574;
  if (id === 140535) type = 'lobby';
  add(id, e.x + kx * d, e.y + ky * d, kx, ky, r, no, store, type);
}
const plant = edge(140469, 3);
plant.at(plant.w * 0.5, 1.089, 'service', 'Oxford plant room', 'service');
const shop = edge(140476, 9);
shop.at(0.99, 0.612, 'service', 'Oxford workshop', 'service');
shop.at(
  (1.963 + shop.w - 0.434) * 0.5,
  (shop.w - 0.434 - 1.963) * 0.5,
  'workshop',
  'Oxford workshop glazing',
  'window',
);
for (const [k, rows] of Object.entries(nassauGardens)) {
  const i = +k,
    e = edge(140535, i),
    pitch = e.w / (i === 17 ? 4 : 5);
  for (const [j, hand] of rows)
    e.at(
      hand === 1 ? j * pitch + 0.791 : (j + 1) * pitch - 0.791,
      0.533,
      '21',
      'Nassau slot ' + i + '/' + j,
      'garden',
    );
}
scene.currentCity = { lights: [] };
scene.ids.matAutoTrim = 1;
// Construct only this independent subscene once, never the rest of Campus.
spadinaLink();
const groups = new Map();
for (const [i, [label, start]] of scene.groups.entries()) {
  const key = /\/ (14\d{4})(?: · \d+)?$/.exec(label);
  if (!key) continue;
  const id = +key[1];
  if (!groups.has(id)) groups.set(id, []);
  groups.get(id).push([start, scene.groups[i + 1]?.[1] ?? scene.v.length]);
}
const rounded = (x) => +x.toFixed(4);
function inspect(job) {
  const { id, kx, ky, x, y, r } = job,
    triangles = [];
  const point = (u, d, z) => new Vector3(x + ky * u + kx * d, y - kx * u + ky * d, z);
  for (const [start, end] of groups.get(id) || []) {
    for (let t = start; t < end; t += 3) {
      const a = scene.v.at(t).p,
        b = scene.v.at(t + 1).p,
        c = scene.v.at(t + 2).p;
      if (Math.min(a.z, b.z, c.z) > 5.36 || Math.max(a.z, b.z, c.z) < 0.4) continue;
      if (
        Math.max(a.x, b.x, c.x) < x - 5 ||
        Math.min(a.x, b.x, c.x) > x + 5 ||
        Math.max(a.y, b.y, c.y) < y - 5 ||
        Math.min(a.y, b.y, c.y) > y + 5
      )
        continue;
      triangles.push([a, b, c, scene.v.at(t).gloss]);
    }
  }
  if (!triangles.length) return { ...job, error: 'No matching group' };
  let misses = 0,
    reverse = 0,
    head = 0,
    right = 0,
    left = 0,
    samples = 0;
  const examples = [], adjustments=[];
  const v = new Vector3(),
    normal = new Vector3(),
    ac = new Vector3();
  function test(eye, target) {
    if(annexWall(eye.x,eye.y)){
      const original=eye;
      for(let i=1;i<=24;i++){
        const p=eye.clone().lerp(point(0,-1.42,eye.z),i/24);
        if(annexWall(p.x,p.y))continue;
        eye=p;break;
      }
      if(eye!==original&&adjustments.length<5)
        adjustments.push([original.toArray().map(rounded),eye.toArray().map(rounded)]);
    }
    const ray = new Ray(eye, target.clone().sub(eye).normalize()),
      d = eye.distanceTo(target);
    let hit = d + 2.94,
      two = hit,
      back;
    samples++;
    for (const tri of triangles) {
      const [a, b, c] = tri;
      if (!ray.intersectTriangle(a, b, c, false, v)) continue;
      const dist = v.distanceTo(eye);
      if (dist < two) {
        two = dist;
        back = tri;
      }
      if (dist < hit && (tri[3] < -5 || ray.intersectTriangle(a, b, c, true, v))) hit = dist;
    }
    if (hit >= d + 2.939) misses++;
    if (hit - two < 0.047 || !back) return;
    normal.subVectors(back[1], back[0]).cross(ac.subVectors(back[2], back[0])).normalize();
    const side = normal.x * ky - normal.y * kx;
    if (Math.abs(side) < 0.995 && normal.z < 0.995) return;
    if (normal.z > 0.995) head++;
    else if (side > 0.995) right++;
    else left++;
    reverse++;
    if (examples.length < 3)
      examples.push({
        eye: eye.toArray().map(rounded),
        target: target.toArray().map(rounded),
        delta: rounded(hit - two),
        first: ray.at(two, v).toArray().map(rounded),
        normal: normal.toArray().map(rounded),
        gloss: rounded(back[3]),
        triangle: back.slice(0, 3).map((q) => [q.x, q.y, q.z].map(rounded)),
      });
  }
  for (const hand of [-1, 1]) {
    const eye = point(-hand * 2.031, -3.11, 1.714);
    for (const u of [0, 0.69, 0.835, 0.904, 0.957])
      for (const z of [0.732, 1.183, 1.675, 2.047, 2.414]) test(eye, point(hand * r * u, 0, z));
  }
  if (priority.includes(id)) {
    // A porch post conceals part of the frame from across the road.
    // Sample each return from just outside the threshold as well.
    for (const s of [-1, 1])
      for (const h of [1.143, 1.633, 2.126])
        test(point(-s * 0.353, -0.621, 1.642), point(s * r * 0.815, 0, h));
  }
  for (const z of [
    2.49, 2.59, 2.643, 2.68, 2.711, 2.773, 2.814, 2.836, 2.889, 3.048, 3.077, 3.113, 3.167, 3.206, 3.256,
  ])
    test(point(0, -1.248, 1.572), point(0.042, 0, z));
  return { ...job, x: rounded(x), y: rounded(y), adjustments, samples, misses, reverse, right, left, head, examples };
}
jobs.sort((a, b) => Number(priority.includes(b.id)) - Number(priority.includes(a.id)));
const results = [];
for (const job of jobs) {
  const row = inspect(job);
  results.push(row);
  if (priority.includes(job.id))
    console.log(
      row.id,
      row.no,
      row.where,
      'sky',
      row.misses,
      'right',
      row.right,
      'left',
      row.left,
      'head',
      row.head,
      row.error || '',
    );
}
function totals(rows) {
  return {
    count: rows.length,
    errors: rows.filter((p) => p.error).length,
    misses: rows.filter((p) => p.misses).length,
    reverse: rows.filter((p) => p.reverse).length,
    right: rows.filter((p) => p.right).length,
    left: rows.filter((p) => p.left).length,
    heads: rows.filter((p) => p.head).length,
  };
}
const stats = {
  all: totals(results),
  required: totals(results.filter((r) => priority.includes(r.id))),
  shops: totals(results.filter((p) => p.type === 'shop')),
};
console.log(stats);

if(process.env.EVIDENCE)fs.writeFileSync(process.env.EVIDENCE+'/street-rays.json',JSON.stringify({stats,results},null,2));
console.log('Repositioned',results.filter(r=>r.adjustments?.length).length,'stations. Samples',results.reduce((s,r)=>s+r.samples,0));
const failures=results.filter(r=>r.error||r.reverse||r.misses&&r.id!==140658);
console.log(failures.map(r=>[r.id,r.no,r.misses,r.reverse,r.head]));
assert.equal(failures.length,0,'Unexplained gaps or reversed faces in pedestrian rays');
assert(stats.shops.count>=154);
