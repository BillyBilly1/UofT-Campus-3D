// Compare actual road and sidewalk triangles with the player's analytical
// elevation on both sides of the entire Spadina alignment, including every
// historical join and the railway underpass. Index only static street cells.
import fs from 'node:fs';
import { join } from 'node:path';
import { load } from './access-audit.mjs';
import { addRanges, campusTriangles } from '../tools/campus-triangles.js';
const dir = process.env.EVIDENCE || 'qa/spadina-adversary/after';
const queen=process.argv.includes('--queen');
const routes = queen?[]:JSON.parse(fs.readFileSync(join(dir, 'route.json')));
const read = (p) => fs.readFileSync(p, 'utf8');
const { meta, pass, height } = load('Campus');
const campusOnly = process.env.CAMPUS_ONLY === '1';
const west = queen ? -120.23 : -32.83,
  south = queen ? -1465.1 : campusOnly ? -875.27 : -1668.87,
  north = queen ? -1439.98 : 1885,
  east = queen ? 398.2 : 262.38,
  h = queen ? .125 : 0.4;
const w = Math.ceil((east - west) / h),
  n = Math.ceil((north - south) / h);
const floor = new Float32Array(w * n).fill(-999),
  groups = new Uint16Array(w * n),
  finish = new Float32Array(w * n);
const support=queen?new Float32Array(w*n).fill(-999):null;
const spans = new Map(),
  labels = ['—'];
for (const name of campusOnly ? ['Campus'] : ['Campus', 'Campus-market']) {
  const list = JSON.parse(read('.cache/' + name + '-groups.json'));
  for (const [i, g] of list.entries()) {
    if (
      !g.spans?.length ||
      // Local-space bus/traffic rigs do not have a world-space floor.
      !g.bounds?.every(Number.isFinite) ||
      g.bounds[2] > 0.39 ||
      g.bounds[5] < -0.39 ||
      g.bounds[0] > east ||
      g.bounds[3] < west ||
      g.bounds[1] > north ||
      g.bounds[4] < south
    )
      continue;
    if (g.file?.match(/\/(cast|vehicles)\//)) continue;
    const k = labels.push((name === 'Campus' ? 'A' : 'H') + (i + 1) + ' ' + g.name) - 1;
    addRanges(spans, g, k);
  }
}
for (const key of [...spans.keys()]) {
  if (key.startsWith('shared')) continue;
  const x = +key.split('_')[0] * 64;
  if (x - 64 > east || x + 128 < west) spans.delete(key);
}
for (const { p, pane, indices, runs, material } of campusTriangles(read, meta, spans)) {
  if (pane) continue;
  for (const [owner, start, end] of runs)
    for (let q = start; q < end; q += 3) {
      const i = indices[q] * 3,
        j = indices[q + 1] * 3,
        k = indices[q + 2] * 3;
      const z = p[i + 2],
        r = p[j + 2],
        s = p[k + 2];
      if (Math.min(z, r, s) > 0.39 || Math.max(z, r, s) < -0.39) continue;
      const x = (p[i] - west) / h,
        y = (p[i + 1] - south) / h,
        u = (p[j] - west) / h,
        v = (p[j + 1] - south) / h,
        a = (p[k] - west) / h,
        b = (p[k + 1] - south) / h;
      const lo = Math.max(0, Math.ceil(Math.min(x, u, a))),
        hi = Math.min(w - 1, Math.floor(Math.max(x, u, a)));
      if (lo > hi) continue;
      const low = Math.max(0, Math.ceil(Math.min(y, v, b))),
        high = Math.min(n - 1, Math.floor(Math.max(y, v, b)));
      if (low > high) continue;
      const ax = u - x,
        ay = v - y,
        bx = a - x,
        by = b - y,
        det = ax * by - ay * bx;
      if (Math.abs(det) < 1e-8) continue;
      for (let j = low; j <= high; j++)
        for (let i = lo; i <= hi; i++) {
          const l = ((i - x) * by - (j - y) * bx) / det,
            t = ((j - y) * ax - (i - x) * ay) / det;
          if (l < -0.00001 || t < -0.00001 || l + t > 1.00001) continue;
          const m = i + j * w,
            level = z + (r - z) * l + (s - z) * t;
          if (level < -0.39 || level > 0.39) continue;
          if(queen && det>0){
            const target=height(west+i*h,south+j*h);
            if(Math.abs(target-level)<Math.abs(target-support[m]))support[m]=level;
          }
          if(level < floor[m])continue;
          floor[m] = level;
          groups[m] = owner;
          finish[m] = material[indices[q]];
        }
    }
}
const round = (x) => +x.toFixed(3);
if(queen){
 const parts=[], f=x=>+x.toFixed(4),cols=Math.ceil(w/80);
 for(let a=0;a<cols;a++){
   const x=west+a*h*80;
   const q={west:f(x),east:f(Math.min(east,x+h*80)),walk:0,absent:0,high:0,low:0,lowerSupport:0,match:0,owners:{},issues:[]};
   for(let i=80*a;i<Math.min(w,a*80+80);i++)for(let j=0;j<n;j++){
     const u=west+i*h,v=south+j*h;
     if(!pass(u,v))continue;
     const z=height(u,v),m=j*w+i,t=support[m],g=floor[m],name=labels[groups[m]];
     q.walk++;
     const missing=t< -1,err=missing?'absent':t-z>.075?'low':t-z<-.075?'high':null;
     if(g-z>.075&&Math.abs(t-z)<=.075)q.lowerSupport++;
     if(!err){q.match++;continue;}
     q[err]++;
     q.owners[name]=(q.owners[name]||0)+1;
     if(q.issues.length<24)q.issues.push({x:f(u),y:f(v),z:f(z),top:f(g),closest:f(t),owner:name,material:f(finish[m])});
   }
   parts.push(q);
 }
 const totals=Object.fromEntries(['walk','absent','high','low','lowerSupport','match'].map(k=>[k,parts.reduce((a,b)=>a+b[k],0)]));
 console.log(totals);
 fs.writeFileSync(join(dir,'queen.json'),JSON.stringify({west,east,south,north,h,w,n,totals,parts},null,2)+'\n');
 process.exit();
}
// Do not limit the grass test to the road centre. Project each store door onto
// the floor from just outside the facade to the first two metres of approach.
// A row must hit turf over most of the aperture, not a planter at one corner.
if (!campusOnly && fs.existsSync(join(dir, 'inventory.json')) && fs.existsSync(join(dir, 'doors.json'))) {
  const inventory = JSON.parse(read(join(dir, 'inventory.json')));
  const doors = new Map(JSON.parse(read(join(dir, 'doors.json'))).map((q) => [q.key, q]));
  const entries = [];
  for (const q of inventory)
    for (const f of q.pieces) {
      const site = doors.get(f.key);
      if (!site || q.replaced) continue;
      for (const [index, a] of site.access.entries()) {
        const observations = new Map(),
          depths = [];
        for (let j = 0; j < 6; j++) {
          const outward = j * h + 0.27 - (a.stairRun ? 0.45 : 0.705);
          let turf = 0,
            count = 0;
          for (const skew of [-0.41, 0, 0.41]) {
            const x = a.x + outward * f.nx + skew * f.ux,
              y = a.y + outward * f.ny + skew * f.uy;
            const i = Math.round((x - west) / h),
              k = Math.round((y - south) / h);
            if (i < 0 || i >= w || k < 0 || k >= n) throw new Error('Expand ground audit extent for ' + f.key);
            const cell = i + k * w;
            if (process.env.GRADE_KEY === f.key && skew === 0)
              console.log(
                f.key,
                round(x),
                round(y),
                round(floor[cell]),
                +finish[cell].toFixed(5),
                labels[groups[cell]],
              );
            if (floor[cell] === -999) continue;
            count++;
            if (Math.abs(finish[cell] - 0.0217) < 0.00001) {
              observations.set(labels[groups[cell]], round(floor[cell]));
              turf++;
            }
          }
          if (count >= 2 && turf >= 2) depths.push(round(j * h + 0.27));
        }
        entries.push({ key: f.key, index, x: a.x, y: a.y, turf: depths, owners: Object.fromEntries(observations) });
      }
    }
  fs.writeFileSync(join(dir, 'door-grade.json'), JSON.stringify(entries) + '\n');
  console.log(
    'Shop turf',
    entries.length,
    entries
      .filter((q) => q.turf.length >= 2)
      .map((q) => q.key)
      .join(' '),
  );
}
const sections = [-1640, -1500, -1041, -1031, -890, -875, -469, -436, -259, -112, 558, 741, 761, 1616, 1667, 1873];
const buckets = sections
  .slice(0, -1)
  .map((start, i) => ({ start, end: sections[i + 1], samples: 0, missing: 0, high: 0, low: 0 }));
const state = new Uint8Array(n * w);
let total = 0;
function lane({ samples }, y) {
  const i = Math.max(0, Math.min(samples.length - 2, Math.floor((y - samples[0][0]) / 10)));
  const [b, x] = samples[i],
    [d, u] = samples[i + 1];
  return x + (u - x) * ((y - b) / (d - b));
}
for (let j = 0; j < n; j++) {
  const y = south + j * h,
    range = buckets.find((b) => b.start <= y && y < b.end);
  if (!range) continue;
  const ends = routes.map((r) => lane(r, y)),
    radius = y >= 748 ? 7.7 : 11.1;
  for (const c of ends)
    for (
      let i = Math.max(0, Math.ceil((c - radius - west) / h));
      i <= Math.min(w - 1, Math.floor((c + radius - west) / h));
      i++
    ) {
      const x = west + i * h,
        m = i + j * w;
      if (state[m] || !pass(x, y)) continue;
      const delta = floor[m] - height(x, y);
      total++;
      range.samples++;
      state[m] = 1;
      if (floor[m] === -999) {
        state[m] = 2;
        range.missing++;
      } else if (Math.abs(x - c) < 2.4 && Math.abs(finish[m] - 0.0217) < 0.00001) {
        state[m] = 5;
      } else if (delta > 0.115) {
        state[m] = 3;
        range.high++;
      } else if (delta < -0.115) {
        state[m] = 4;
        range.low++;
      }
    }
}
const clusters = [];
for (let m = 0; m < state.length; m++)
  if (state[m] > 1) {
    const type = state[m],
      queue = [m];
    state[m] = 1;
    for (let head = 0; head < queue.length; head++) {
      const p = queue[head];
      for (const q of [p - 1, p + 1, p - w, p + w])
        if (state[q] === type) {
          state[q] = 1;
          queue.push(q);
        }
    }
    if (queue.length < 5) continue;
    const at = queue[Math.floor(queue.length / 2)],
      x = west + (at % w) * h,
      y = south + Math.floor(at / w) * h;
    clusters.push({
      type: ['', '', 'missing', 'high', 'low', 'grass'][type],
      area: round(queue.length * h * h),
      x: round(x),
      y: round(y),
      geometry: floor[at] === -999 ? null : round(floor[at]),
      player: round(height(x, y)),
      material: +finish[at].toFixed(5),
      owner: labels[groups[at]],
    });
  }
for (let y = -425; y >= -621; y -= 10) {
  const frame = [y];
  for (const x of [137, 144, 147, 151, 156]) {
    const m = Math.round((y - south) / h) * w + Math.round((x - west) / h);
    frame.push([labels[groups[m]].split(' ')[0], round(floor[m]), +finish[m].toFixed(5)].join(','));
  }
  console.log(frame.join(' '));
}
clusters.sort((a, b) => b.area - a.area);
fs.writeFileSync(join(dir, 'grade.json'), JSON.stringify({ total, buckets, clusters }, null, 2) + '\n');
console.log('total', total, 'clusters', clusters.length);
for (const c of clusters.slice(0, 24))
  console.log(c.type, c.area, c.x, c.y, c.geometry, c.player, c.owner.slice(0, 55));
