// Test the generated surfaces, including private approaches. Run after the
// survey build. No camera, map raster or ray-caster tolerance is needed.
import assert from 'node:assert/strict';
import { gunzipSync } from 'node:zlib';
import { inputs } from '../tools/source.js';
import { supply } from '../src/engine/geometry/input.js';
import { scene } from '../src/engine/geometry/context.js';
import { intersections, profile, armY } from '../src/simulation/campus/yonge-profile.js';
import { branches } from '../src/simulation/campus/axis-profile.js';
import { axisBlocked, axisSurface } from '../src/simulation/campus/axis.js';
import { axisAt, junctions } from '../src/simulation/campus/bloor-road.js';
import { contacts, roadFace, paint, asphalt, pedestrianDeck } from '../tools/roads/contacts.js';
import { atStation, bikeBand, throughOffset } from '../src/simulation/campus/bathurst-turn.js';
import { crown } from '../src/simulation/campus/site-levels.js';

for (const [name, bytes] of inputs('Campus')) supply(name, name.endsWith('.gz') ? gunzipSync(bytes) : bytes);
const { beginDistrict } = await import('../src/world/campus/core/district.js');
const { bloorCarriageway } = await import('../src/world/campus/streets/bloor-carriageway.js');
const { paving } = await import('../src/world/campus/streets/axis/paving.js');
const { yongeRoad } = await import('../src/world/campus/streets/yonge/road.js');
const { victoria } = await import('../src/world/campus/buildings/yonge-square/victoria.js');
const { eastDundas } = await import('../src/world/campus/streets/yonge/dundas.js');
const { queen } = await import('../src/world/campus/buildings/axis-civic/lease.js');
const { streets } = await import('../src/world/campus/buildings/charles/streets.js');
const { avenue } = await import('../src/world/campus/buildings/yorkville/avenue.js');
const { backStreets } = await import('../src/world/campus/buildings/yonge-returns/road.js');
beginDistrict();
streets();
avenue();
backStreets();
const bloorStart=scene.groups.length;
bloorCarriageway();
// Inspect the raw paint too. Baking can hide a duplicate if the
// same triangle is returned from two adjacent 4 m spatial bins.
const defects=[];
const ink=contacts(scene.groups.map(([name],id)=>({name,id:String(id)})),
  (type,x,y,id,details)=>{if(/^(paint|mark)-/.test(type))defects.push({type,x,y,id,...details});});
for(let k=bloorStart;k<scene.groups.length;k++){
  const [name,first]=scene.groups[k],end=scene.groups[k+1]?.[1]??scene.v.length;
  for(let i=first;i<end;i+=3){
    const f=scene.v[i],m=Math.round(f.gloss*1e4),c=f.rgb&0xffffff;
    // The Bathurst signal housings share the yellow enamel.
    if(m===1300&&c===0xe0b260&&f.p.z>4)continue;
    const mark=paint(m,c);
    if(!mark&&!asphalt(m,c)&&!pedestrianDeck(m,c,name))continue;
    const point=j=>{
      const p=scene.v[i+j].p;
      return [p.x,p.y,p.z].map(Math.fround);
    };
    ink.add(roadFace(k,m,c,point(0),point(1),point(2),mark));
  }
}
const marked=ink.finish(()=>null);
assert(marked.paintSamples>50000,'missing Bloor markings');
assert.equal(defects.length,0,JSON.stringify(defects.slice(0,3)));
for(const side of [-1,1])for(let d=-14;d<30.9;d+=.073){
  const x=atStation(d,side),[q,w]=bikeBand(d),t=throughOffset(x,side);
  assert(q-w-t>1.09,'vehicle reaches cycle lane at '+x);
  if(d>=0&&d<14.6)assert(6.06-q-w>2.44,'Bathurst pocket width at '+x);
  for(const off of [t,q,4.89,5.92]){
    const y=axisAt(x)+side*off;
    const deck=ink.support(x,y,.15);
    assert(deck&&Math.abs(deck.z-crown(off))<.0002,'Bathurst crossfall at '+[x,y]);
  }
}
paving();
yongeRoad();
victoria();
queen();

// The eastern wing at 180 Queen overhangs Simcoe. A footprint intersection
// is expected, a wall in the laneway or a sealed collision polygon is not.
const lane = branches.find(([name,,p]) =>
  name === 'SIMCOE ST' && p[0][1] < -1400 && p[0][1] > -1410);
assert(lane, 'Simcoe laneway (Toronto Centreline 1145323)');
const [, radius, [[x0, y0], [x1, y1]]] = lane;
const laneX = y => x0 + (x1 - x0) * (y - y0) / (y1 - y0);
// Independent cross sections of Toronto Lane Edge 31594, in campus metres.
for (const [y, left, right] of [[-1412,889.64,893.365],[-1422,889.86,893.439],[-1434,890.105,893.527]]) {
  assert(Math.abs(laneX(y) - radius - left) < .13 && Math.abs(laneX(y) + radius - right) < .13,
    'Simcoe edge drift at ' + y);
}
let passage = 0;
for (let y = -1403.775; y > -1447.9; y -= .25) {
  for (const d of [-2.59, -1.65, 0, 1.65, 2.59]) {
    const x = laneX(y) + d;
    assert(!axisBlocked(x, y), 'Simcoe passage blocked at ' + [x,y]);
    if (Math.abs(d) < radius && y > -1440) assert.equal(axisSurface(x, y), .109);
    passage++;
  }
}
assert(axisBlocked(885, -1422), '180 Queen ground floor must remain solid');
const court = scene.groups.findIndex(([name]) => name.startsWith('Queen West • 180 Federal Court'));
assert(court >= 0, '180 Queen geometry missing');
let canopy = 0;
for (let i = scene.groups[court][1]; i < scene.groups[court + 1][1]; i += 3) {
  const tri = [scene.v[i].p, scene.v[i+1].p, scene.v[i+2].p];
  if (tri.every(p => p.x < 889.5) || tri.every(p => p.x > 893.7) ||
      tri.every(p => p.y < -1441.2) || tri.every(p => p.y > -1406.8)) continue;
  assert(tri.every(p => p.z > 7.6) || tri.every(p => p.z < .15),
    '180 Queen projects below Simcoe soffit at ' + [tri[0].x, tri[0].y, tri[0].z]);
  if (tri.every(p => p.z > 7.6 && p.z < 8.5)) canopy++;
}
assert(canopy > 0, 'Simcoe overhead structure missing');

const mouths = new Set(intersections.map(j => 'Yonge St / ' +
  (j.arms.map(a => a.name).filter(Boolean).join(' & ') || 'crossing ' + j.y)));
const lines = new Set();
const patches = new Map();
const tile = (x, y) => Math.floor(x / 8) + ',' + Math.floor(y / 8);
let green = 0, curbs = 0, tests = 0;
for (const [k, [name, first]] of scene.groups.entries()) {
  const main = name.startsWith('Yonge St / carriageway');
  const side = mouths.has(name);
  const bloor = name.startsWith('Bloor / ');
  const south = name.endsWith('Sultan and St Thomas Streets');
  const park = name.endsWith('Queen’s Park to Avenue Road');
  const irwin = name === 'Yonge St / lane network 192';
  const axis = /^(横街 · |支路 · |大道西侧 · )/.test(name);
  if (!main && !side && !bloor && !axis && !park && !south && !irwin && !name.startsWith('Victoria Street •')) continue;
  const end = scene.groups[k+1]?.[1] ?? scene.v.length;
  for (let i = first; i < end; i += 3) {
    const c = scene.v[i].rgb;
    const tri = () => [scene.v[i].p, scene.v[i+1].p, scene.v[i+2].p];
    if (main && c === 0xe4e1d8) {
      const key = tri().map(p => [p.x,p.y,p.z].join()).sort().join('|');
      assert(!lines.has(key), name + ' duplicate paint ' + key);
      lines.add(key);
    }
    if (side && c === 0xbdb7ab) {
      for (const p of tri()) {
        const [x, w] = profile(p.y);
        assert(Math.abs(p.x - x) >= w - .002, name + ' kerb in travel lane ' + [p.x,p.y]);
        curbs++;
      }
    }
    if (bloor && c === 0x4e8b76) {
      for (const p of tri()) {
        const height = p.z - crown(p.y - axisAt(p.x));
        assert(Math.abs(height - .004) < .0001, name + ' green crossing off crown ' + [p.x,p.y,height]);
        green++;
      }
    }
    const p = scene.v[i].p;
    // In these three dense groups index only the joined surfaces and
    // exclude Charles' buried .088 m plot base.
    if (south && (c !== 0x535355 || p.z < .10 || p.y > 625 || (p.x > 1210 && p.x < 1400) || p.x > 1480)) continue;
    if (irwin && (c !== 0x464649 || p.x > 1482 || p.y > 243)) continue;
    if (park && c !== 0x545558) continue;
    if (![0x535355, 0x545558, 0x464649, 0x555558, 0x555457, 0x525154, 0x464648, 0x565658, 0x988779].includes(c)) continue;
    const pts = tri();
    if (Math.abs(scene.v[i].n.z) < .9) continue;
    const x = pts.map(p => p.x), y = pts.map(p => p.y);
    for (let u = Math.floor(Math.min(...x)/8)*8; u <= Math.max(...x); u += 8)
      for (let t = Math.floor(Math.min(...y)/8)*8; t <= Math.max(...y); t += 8) {
        const id = tile(u,t);
        if (!patches.has(id)) patches.set(id, []);
        patches.get(id).push([name, ...pts]);
      }
  }
}
// Ignore shared boundaries but require a single surface in the interior.
function once(x,y,label) {
  let interior = 0;
  const hits = [];
  for (const [name,a,b,c] of patches.get(tile(x,y)) ?? []) {
    const weight = (p,q) => (p.x-x)*(q.y-y) - (q.x-x)*(p.y-y);
    const a1=weight(a,b), b1=weight(b,c), c1=weight(c,a), det=a1+b1+c1;
    if (Math.abs(det) < 1e-9) continue;
    const min = Math.min(a1/det, b1/det, c1/det);
    if (min < -1e-6) continue;
    if (min > 1e-6) interior++;
    hits.push(name);
  }
  assert(hits.length && interior <= 1, label + ' ' + [x,y] + ' saw ' + hits);
  tests++;
}
for (const [title, w, points] of branches) {
  for (let i=1; i<points.length; i++) {
    const [x,y] = points[i-1], [u,t] = points[i], dx=u-x, dy=t-y, length=Math.hypot(dx,dy);
    for (let l=.331; l<length; l+=1.157) for(const d of [-.65,.21,.63])
      once(x+(l*dx-d*w*dy)/length, y+(l*dy+d*w*dx)/length, title);
  }
}
for (const [x,y] of [[888.77,-1241.29],[800.27,-1240.79],[885.27,-817.29],[889.77,-813.29],
  [1078.77,-1177.29],[1129.27,-1168.79],[1684.77,-1024.79]]) once(x,y,'historical overlap');
for (let i=1;i<eastDundas.length;i++) {
  const [x,y]=eastDundas[i-1], [u,t]=eastDundas[i];
  for(let f=.003;f<1;f+=.027)for(const d of [-5,0,5])once(x+(u-x)*f,y+(t-y)*f+d,'Dundas');
}
for (const j of intersections) for (const a of j.arms)
  for (const f of [-.71,-.26,.38,.72]) for (const d of [j.w-.8,j.w+.356,j.w+3.13,j.w+4.63,j.w+5.97])
    once(j.x+a.s*d,armY(j,a,a.s*d)+a.r*f,a.name||'lane');
for (const {x,y,north,south} of junctions)
  for(const s of [-1,1])if(s>0?north:south)
    for (const d of [5.94,6.18,6.93,7.04,7.27,8.23,9.7,11.79])
      once((north==='Walmer Rd' && s>0?-6.17:x)+.093,y+s*d,north||south);
for (let t = 10.03; t < 65.8; t += .271)
  for (const d of [-2.2, .17, 1.44])
    once(1411.27 + .9289*t + .3703*d, 245.72 - .3703*t + .9289*d, 'Irwin');
assert(lines.size > 1000 && green > 100 && curbs > 1000);
console.log({tests, green, curbs, passage, laneMarks:lines.size, mouths:intersections.flatMap(j=>j.arms).length,
  junctions:junctions.length, branches:branches.length});
