// Compare floor contact with opaque triangles from the actual loaded
// packets. Localised around the repaired JCC steps and the south end.
// Keep both the highest low surface and the best matching supporting
// plane. Railings and kerbs may legitimately sit above the foot plane.
import fs from 'node:fs';
import { join } from 'node:path';
import { addRanges, campusTriangles } from '../tools/campus-triangles.js';
import { load } from './access-audit.mjs';
const dir = process.env.EVIDENCE || 'qa/spadina-adversary/facades9';
const read = (p) => fs.readFileSync(p, 'utf8'),
  { meta, pass, height } = load('Campus');
const yards = process.argv.includes('--yards');
const planes = yards ? [
  { name: 'a141686', west: 163.5, south: -451, east: 205.8, north: -437, h: 0.05, cap: 0.34 },
  { name: 'a358053', west: 72.7, south: 759.5, east: 132.4, north: 771.9, h: 0.05, cap: 0.34 },
  { name: 'a139579', west: 125.7, south: -321.4, east: 132.2, north: -318.9, h: 0.05, cap: 0.34 },
  { name: 'a141690', west: 205.05, south: -410.4, east: 215.25, north: -403.5, h: 0.05, cap: 0.34 },
] : [
  { name: 'JCC', west: 112.038, south: 581.025, east: 123.44, north: 599.18, h: 0.05, cap: 0.62 },
  { name: 'south', west: 129.93, south: -1658.584, east: 170.5, north: -1638.55, h: 0.1, cap: 0.34 },
];
if(yards && /facades(?:1[23456789]|2[0-9])$/.test(dir)){
  planes.push({name:'alink140535',west:89.72,south:-643.37,east:90.721,north:-630.17,h:.05,cap:.34});
  for(const no of [18,20])planes.push({name:'alink140196-'+no,west:56.6,south:-526,east:64.431,north:-516,h:.05,cap:.34});
  for(const no of [658,660,662])planes.push({name:'a139591-'+no,west:124.7,south:247.2,east:132,north:263.9,h:.05,cap:.34});
}
if(yards && /facades(?:1[3456789]|2[0-9])$/.test(dir)){
  planes.push({name:'hNcontextw76',west:66.74,south:-965.25,east:77.044,north:-957.24,h:.05,cap:.34});
  planes.push({name:'hNcontextw76-8090',west:75.49,south:-965.25,east:77.044,north:-956.4,h:.05,cap:.34});
  planes.push({name:'hNcontextw67',west:77.07,south:-965.25,east:88.315,north:-957.24,h:.05,cap:.34});
}
if(yards && /facades(?:1[56789]|2[0-9])$/.test(dir)){
 for(const {key,no,x,y,nx} of JSON.parse(read(dir+'/shop-doors.json')))
  planes.push({name:key+'-'+no,west:x+(nx<0?-5.7:-.5),east:x+(nx>0?5.7:.5),south:y-.65,north:y+.65,h:.025,cap:.34});
}
if(yards && /facades(?:1[456789]|2[0-9])$/.test(dir)){
  for(const [name,p] of Object.entries(JSON.parse(read(dir+'/south14.json')))){
    const [x,y]=p.campus;planes.push({name,west:x-.7,south:y-1.7,east:x+6.3,north:y+1.7,h:.035,cap:.34});
  }
  for(const [name,p] of Object.entries(JSON.parse(read(dir+'/south-portals.json')))){
    const [a,b]=p.local,x=a+152.17,y=b-961.01,[nx,ny]=p.normal;
    planes.push({name,west:Math.min(x,x+nx*3.16)-.75,south:Math.min(y,y+ny*3.16)-.75,east:Math.max(x,x+nx*3.16)+.75,north:Math.max(y,y+ny*3.16)+.75,h:.035,cap:.34});
  }
  for(const [i,y] of [-463.754,-464.735,-465.823].entries())planes.push({name:'alink141141s0u3-'+i,west:160.5,south:y-.49,east:167.81,north:y+.49,h:.025,cap:.34});
}
if(yards && /facades(?:1[456789]|2[0-9])$/.test(dir)){
  planes.push({name:'green',west:50,south:-790,east:79.65,north:-714,h:.12,cap:.34});
  planes.push({name:'westcross',west:-212.69,south:1546.05,east:-143.9,north:1567.15,h:.1,cap:.34});
  planes.push({name:'brunswick',west:-174.1,south:1529.2,east:-162.05,north:1546.05,h:.1,cap:.34});
  for (const id of [552,554]){
    const west=id===552?79.5:82.65,south=id===552?-140.1:-136.3;
    planes.push({name:'Crescent-'+id,west,south,east:west+7.5,north:south+7.57,h:.04,cap:.34});
  }
}
const spans = new Map();
const labels = ['?'];
for (const q of planes) {
  q.width = Math.ceil((q.east - q.west) / q.h);
  q.height = Math.ceil((q.north - q.south) / q.h);
  const N = q.width * q.height;
  q.floor = new Float32Array(N).fill(-999);
  q.material = new Float32Array(N);
  q.owner = new Uint16Array(N);
  q.match = new Float32Array(N).fill(-999);
  q.level = new Float32Array(N).fill(-999);
  const w = Math.hypot(10.845, 53.585);
  for (let j = 0; j < q.height; j++)
    for (let i = 0; i < q.width; i++) {
      const x = q.west + i * q.h,
        y = q.south + j * q.h;
      if (q.name === 'JCC') {
        const u = ((y - 559.161) * 53.585 - (x - 120.573) * 10.845) / w;
        const d = ((x - 120.573) * 53.585 + (y - 559.161) * 10.845) / w;
        if (u < 22 || u > 38.7 || d < -0.52 || d > 5) continue;
      }
      if (pass(x, y)) q.level[i + j * q.width] = height(x, y);
    }
}
for (const packet of ['Campus', 'Campus-market']) {
  const groups = JSON.parse(read('.cache/' + packet + '-groups.json'));
  for (const [i, g] of groups.entries()) {
    if (!g.spans?.length || !g.bounds?.every(Number.isFinite) || g.file?.match(/\/(cast|vehicles)\//)) continue;
    const [x, y, z, a, b, c] = g.bounds;
    if (c < -0.39 || !planes.some((q) => x <= q.east && a >= q.west && y <= q.north && b >= q.south && z <= q.cap))
      continue;
    const id = labels.push((packet === 'Campus' ? 'A' : 'H') + (i + 1) + ' ' + g.name) - 1;
    addRanges(spans, g, id);
  }
}
for (const key of [...spans.keys()]) {
  if (key.startsWith('shared')) continue;
  const [x, y] = key.split('_').map((k) => Number(k) * 64);
  if (!planes.some((q) => x - 64 <= q.east && x + 128 >= q.west && y - 64 <= q.north && y + 128 >= q.south))
    spans.delete(key);
}
for (const { p, pane, material, indices, runs } of campusTriangles(read, meta, spans)) {
  if (pane) continue;
  for (const [owner, start, end] of runs)
    for (let k = start; k < end; k += 3) {
      const i = 3 * indices[k],
        j = 3 * indices[k + 1],
        l = 3 * indices[k + 2];
      const z = p[i + 2],
        b = p[j + 2],
        c = p[l + 2];
      if (Math.min(z, b, c) > 0.62 || Math.max(z, b, c) < -0.39) continue;
      const x = p[i],
        y = p[i + 1],
        u = p[j] - x,
        v = p[j + 1] - y,
        a = p[l] - x,
        t = p[l + 1] - y;
      const det = u * t - a * v;
      if (Math.abs(det) < 1e-8) continue;
      const minX = x + Math.min(0, u, a),
        minY = y + Math.min(0, v, t),
        maxX = x + Math.max(0, u, a),
        maxY = y + Math.max(0, v, t);
      for (const q of planes) {
        if (minX > q.east || minY > q.north || maxX < q.west || maxY < q.south) continue;
        const x0 = Math.max(0, Math.ceil((minX - q.west) / q.h)),
          x1 = Math.min(q.width - 1, Math.floor((maxX - q.west) / q.h));
        const y0 = Math.max(0, Math.ceil((minY - q.south) / q.h)),
          y1 = Math.min(q.height - 1, Math.floor((maxY - q.south) / q.h));
        for (let r = y0; r <= y1; r++)
          for (let s = x0; s <= x1; s++) {
            const m = r * q.width + s,
              h = q.level[m];
            if (h === -999) continue;
            const dx = q.west + s * q.h - x,
              dy = q.south + r * q.h - y;
            const f = (dx * t - dy * a) / det,
              g = (dy * u - dx * v) / det;
            if (f < -0.00001 || g < -0.00001 || f + g > 1.00001) continue;
            const e = z + (b - z) * f + (c - z) * g;
            if (e < -0.39 || e > q.cap) continue;
            if (Math.abs(e - h) < Math.abs(q.match[m] - h)) q.match[m] = e;
            if (e > q.floor[m]) {
              q.floor[m] = e;
              q.owner[m] = owner;
              q.material[m] = material[indices[k]];
            }
          }
      }
    }
}
const round = (x) => +x.toFixed(4);
const courts = yards ? JSON.parse(read(join(dir, 'courts.json'))).routes : [];
const result = planes.map((q) => {
  const samples = { missing: [], turf: [], high: [], low: [], mismatch: [] };
  let checked = 0;
  for (let i = 0; i < q.level.length; i++) {
    const level = q.level[i];
    if (level === -999) continue;
    checked++;
    const hit = q.floor[i];
    const row = [
      round(q.west + (i % q.width) * q.h),
      round(q.south + Math.floor(i / q.width) * q.h),
      round(level),
      round(hit),
      round(q.match[i]),
      labels[q.owner[i]],
    ];
    if (hit === -999) {
      samples.missing.push(row);
      continue;
    }
    if (Math.abs(q.material[i] - 0.0217) < 0.00001) samples.turf.push(row);
    if (hit - level > 0.105) samples.high.push(row);
    if (level - hit > 0.105) samples.low.push(row);
    if (Math.abs(q.match[i] - level) > 0.105) samples.mismatch.push(row);
  }
  const counts = Object.fromEntries(Object.entries(samples).map(([k, v]) => [k, v.length]));
  console.log(q.name, checked, counts, samples.mismatch.slice(0, 3));
  // Classify the nearest five-centimetre grid support on the final
  // approach. Do not treat adjacent lawns as door defects.
  let controls=courts.find(t=>t.key===q.name)?.runs;
  if(q.name.startsWith('Crescent-')){
    const f=q.name.endsWith('552')?[79.505,-135.16,2.85,3.2,5.31]:[82.71,-129.45,2.92,2.36,6.71];
    const [x,y,a,b,d]=f,len=Math.hypot(a,b);
    controls=[-.46,-.24,0,.24,.46].map(side=>({side,samples:Array.from({length:Math.ceil((d-1.75)/.025)},(_,i)=>{
      const t=d-.025*i,px=x+(b*t+a*side)/len,py=y+(b*side-a*t)/len;
      return [px,py,height(px,py)];
    })}));
  }
  const runs = controls?.map(({side,samples})=>{
    const route=samples.flatMap(([x,y,z])=>{
      const i=Math.round((x-q.west)/q.h), j=Math.round((y-q.south)/q.h);
      if(i<0||j<0||i>=q.width||j>=q.height)return [];
      const key=j*q.width+i;
      const hit=q.floor[key];
      return [{x,y,z,top:round(hit),match:round(q.match[key]),material:+q.material[key].toFixed(5),owner:labels[q.owner[key]]}];
    });
    const turf=route.filter(p=>p.material===.0217);
    const mismatch=route.filter(p=>Math.abs(p.match-p.z)>.105);
    return {side,count:route.length,turf:turf.length,first:turf[0],last:turf.at(-1),mismatch:mismatch.length,ending:route.at(-1)};
  });
  if(runs)console.log(q.name,runs);
  return { key: q.name, spacing: q.h, cap: q.cap, checked, counts, runs, samples };
});
fs.writeFileSync(
  join(dir, yards ? 'yard-grade.json' : 'front-grade.json'),
  JSON.stringify({ fields: ['x', 'y', 'grade', 'top', 'closest', 'owner'], result }) + '\n',
);
