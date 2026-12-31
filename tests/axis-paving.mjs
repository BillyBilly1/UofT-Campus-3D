// Independent pre-pack and Float32 tests on actual Avenue / University
// pavement, not just the reference curves. Includes the two return networks.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { inputs } from '../tools/source.js';
import { supply } from '../src/engine/geometry/input.js';
import { scene } from '../src/engine/geometry/context.js';
for (const [name, bytes] of inputs('Campus')) supply(name, name.endsWith('.gz') ? gunzipSync(bytes) : bytes);
const { beginDistrict } = await import('../src/world/campus/core/district.js');
const { paving } = await import('../src/world/campus/streets/axis/paving.js');
const { axisSurface } = await import('../src/simulation/campus/axis.js');
// The old playable axis stopped at x=810. St Patrick is opened by
// the district scene, which also owns this approach's collision boxes.
const active = readFileSync(new URL('../src/simulation/campus/scene.js',import.meta.url),'utf8')
  .includes('./downtown/streets.js');
const playable = active ? (await import('../src/simulation/campus/scene.js')).playable : undefined;
beginDistrict();
paving();
const finish = new Set([0x555558,0xa9a7a4,0x716e6a,0xe8e5d9,0xeaa830,0x40836d,0xb7b3aa,
  0xb9b7b3,0xb3b0ac,0xb8b5af,0xbebcb7,0x646467,0xb98e65,0x6d7e46]);
const faces = [], seen = new Set(),south=[];
finish.add(0xb7ac9e).add(0x807167).add(0x82766d).add(0x687947);
let source = 0, packed = 0, passage = 0;
for (const [k,[name,start]] of scene.groups.entries()) {
  if (!/^(支路|横街|大道西侧|Avenue Road|University Avenue) · /.test(name)) continue;
  const end = scene.groups[k+1]?.[1] ?? scene.v.length;
  for (let i=start; i<end; i+=3) {
    const rgb = scene.v[i].rgb;
    if (!finish.has(rgb)) continue;
    const tri = [scene.v[i].p,scene.v[i+1].p,scene.v[i+2].p];
    if (tri.some(p => p.z < .09 || p.z > .30)) continue;
    // Cylindrical delineators have a legitimate underside above the divider.
    if (rgb === 0xe8e5d9 && tri.every(p => p.z > .21)) continue;
    for (const round of [Number, Math.fround]) {
      const [[x,y,z],[u,t,h],[r,s,w]] = tri.map(p => [round(p.x),round(p.y),round(p.z)]);
      const nx=(t-y)*(w-z)-(h-z)*(s-y), ny=(h-z)*(r-x)-(u-x)*(w-z);
      const nz=(u-x)*(s-y)-(t-y)*(r-x);
      if (Math.abs(nz) < Math.max(1e-9, .9 * Math.hypot(nx,ny,nz))) continue;
      assert(nz > 0, [name, round.name, rgb.toString(16), x,y,z,nz].join(' '));
      if (round === Number) { source++; continue; }
      packed++;
      if(name==='支路 · UNIVERSITY AVE')south.push({x,y,z,u,t,h,r,s,w,nz,rgb});
      seen.add(name.split(' · ')[0]);
      const measured=name === '支路 · ST PATRICK ST' && Math.max(y,t,s) > -956 ||
        name === '横街 · ELM ST' && Math.max(x,u,r) >= 987 ||
        name === '横街 · ORDE ST' && Math.min(x,u,r) <= 924;
      if (measured && ![0x716e6a,0xeaa830,0xe8e5d9].includes(rgb))
        faces.push({x,y,z,u,t,h,r,s,w,nz,rgb});
    }
  }
}
assert.equal(seen.size, 5);
// Test the actual Float32 packet coordinates below the lamps and along
// each lane, including the diagonal seam between the three EOR records.
const {richmond}=await import('../src/simulation/campus/richmond-survey.js');
const {richmondGrade}=await import('../src/simulation/campus/richmond.js');
let checks=0;
function probe(x,y,expected,island){
  const found=[];
  for(const q of south){
    const u=((x-q.x)*(q.s-q.y)-(y-q.y)*(q.r-q.x))/q.nz;
    const t=((y-q.y)*(q.u-q.x)-(x-q.x)*(q.t-q.y))/q.nz;
    if(u< -1e-6||t< -1e-6||u+t>1.000001)continue;
    found.push([q.z+u*(q.h-q.z)+t*(q.w-q.z),q.rgb]);
  }
  const z=richmondGrade(x,y);
  assert(found.length && found.every(([h,c])=>Math.abs(z-h)<.00012 &&
    Math.abs(z-expected)<.00012 && (island ? [0xb7ac9e,0x807167,0x82766d,0x687947] :
      [0x555558,0xe8e5d9]).includes(c)), 'Richmond support '+JSON.stringify({x,y,found,z}));
  checks++;
}
assert.equal(richmond.standards.length,3);
assert(richmond.trees.length>=5 && richmond.islandArea>540);
for(const [x,y] of [...richmond.standards,...richmond.trees])
  for(let i=0;i<48;i++)probe(x+.184*Math.cos(i*Math.PI/24),y+.184*Math.sin(i*Math.PI/24),.228,true);
for(const path of richmond.routes)for(const [x,y,r] of path)
  for(let i=-9;i<=9;i++)probe(x+r*i/10,y,.109,false);
console.log('Richmond verifications',checks);
assert(source > 1e5 && packed > 1e5);
function check(x, y, asphalt) {
  const hits=[];
  for (const q of faces) {
    const a = ((x-q.x)*(q.s-q.y)-(y-q.y)*(q.r-q.x))/q.nz;
    const b = ((y-q.y)*(q.u-q.x)-(x-q.x)*(q.t-q.y))/q.nz;
    if (a < -1e-6 || b < -1e-6 || a+b > 1.000001) continue;
    hits.push({z:q.z+a*(q.h-q.z)+b*(q.w-q.z), asphalt:q.rgb===0x555558});
  }
  const z = axisSurface(x,y);
  assert(hits.length && hits.every(q => q.asphalt === asphalt && Math.abs(q.z-z) < .002),
    'axis terminal surface '+JSON.stringify({x,y,z,hits}));
  if (active) assert(playable(x,y,z), 'axis terminal blocked at '+[x,y]);
  passage++;
}
// City 56277 inferred from the independent kerb vertices. Probe the seam
// inside the legacy strip, including the service cut on the east return.
for (const [y,left,right] of [[-935.08,789.562,796.429],[-939.27,789.649,796.467],
  [-941.75,789.700,796.510],[-947.34,789.816,796.603],[-954.6,789.966,796.761]]) {
  for (let x=left+.021; x<right-.012; x+=.104) check(x,y,true);
  for (const dist of [.02,.15,.36,.81,1.36]) {
    check(left-dist,y,false);
    check(right+dist,y,false);
  }
}
for (const [x,y,u,t] of [[789.561,-935.034,792,-935.004],[792,-935.004,792.846,-934.995],
  [792.846,-934.995,796.428,-934.95]]) {
  for (let f=.01; f<1; f+=.017) check(x+(u-x)*f,y+(t-y)*f-.003,true);
}
// Elm / Orde measured south and north edges. The road, curb and two
// courses of adjoining sidewalk remain tied to the external deck.
for (const [x,lo,hi] of [
  [987.215,-816.075,-803.849],[1015.282,-815.943,-803.691],
  [1039.28,-815.841,-803.663],[1054.338,-815.871,-803.568],
  [843.033,-535.851,-529.041],[846.957,-535.587,-528.987],
  [890.44,-535.34,-528.826],[916.038,-535.194,-528.661],
  [921.431,-535.197,-528.586],[923.772,-535.244,-528.719],
]) {
  for(let y=lo+.019; y<hi-.01; y+=.052)check(x,y,true);
  for(const d of [.04,.17,.42,.8]) {
    check(x,lo-d,false);
    check(x,hi+d,false);
  }
}
console.log({active,source,packed,passage, groups:[...seen]});

// A skew street may be narrower at the kerb than at the far edge of
// a ramp. Check full polygons after Float32 conversion, including the
// 18-sided castings near the south end and the Pears return.
import {finishIndex,roadFace} from '../tools/roads/contacts.js';
const index=finishIndex(),linework=[];
const pavingColors=new Set([0xa9a7a4,0x716e6a,0xb9b7b3,0xb3b0ac,0xb8b5af,0xbebcb7,0xb98e65,0x777475]);
for (const [k,[name,start]] of scene.groups.entries()) {
  if (!/^(横街|大道西侧|Avenue Road|University Avenue) · /.test(name)) continue;
  const end=scene.groups[k+1]?.[1]??scene.v.length;
  for(let i=start;i<end;i+=3){
    const col=scene.v[i].rgb;
    if(!pavingColors.has(col)&&![0xf1eeea,0xeaa830,0xe8e5d9].includes(col))continue;
    if(scene.v[i].p.z<.09||scene.v[i].p.z>.25)continue;
    const p=[0,1,2].map(j=>{
      const {x,y,z}=scene.v[i+j].p;
      return [x,y,z].map(Math.fround);
    });
    if (pavingColors.has(col))index.scan(k,214,col,p.flat(),0,3,6);
    else if(p.every(q=>q[2]<.19)){
      const f=roadFace(k,120,col,...p,true);
      if(f)linework.push(f);
    }
  }
}
const hidden=[];
const stats=index.audit(linework,(type,a,b,h)=>hidden.push([scene.groups[a.id][0],scene.groups[b.id][0],a.col.toString(16),b.col.toString(16),h.x,h.y,h.area]));
console.log('Avenue and University',linework.length,stats,hidden.slice(0,3));
assert(linework.length>2500);
assert.equal(hidden.length,0);
