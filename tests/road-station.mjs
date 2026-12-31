// Exercise the actual triangulation and the College curb cutouts. A single
// asphalt plate through the shipping court and the loading doors erases
// the grass island and leaves the surveyed College lane behind a kerb.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {inputs} from '../tools/source.js';
import {supply} from '../src/engine/geometry/input.js';
import {scene} from '../src/engine/geometry/context.js';
import {loadingBays,loadingLip,serviceHeight} from '../src/simulation/campus/station-service.js';
import {inside} from '../src/simulation/campus/axis.js';
import {applySurvey} from '../tools/roads/survey.js';
import {roadFace} from '../tools/roads/contacts.js';
for (const [key,data] of inputs('Campus')) supply(key,key.endsWith('.gz')?gunzipSync(data):data);
const {beginDistrict}=await import('../src/world/campus/core/district.js');
const {southPavement}=await import('../src/world/campus/streets/college.js');
beginDistrict();
southPavement();
const survey=JSON.parse(fs.readFileSync('assets/Campus/survey/surfaces.json'));
applySurvey(survey);
const at=(x,y)=>survey[12].polygons.some(([r,...holes])=>inside(x,y,r,0)&&!holes.some(h=>inside(x,y,h,0)));
for(const [x,y] of [[167,-329],[181,-331],[204,-327],[206,-313],[216,-326]])assert(at(x,y),'shipping '+[x,y]);
for(const [x,y] of [[202.682,-334.68],[171,-334.07],[191,-334],[192,-341],[193,-347],[202,-341]])
  assert(!at(x,y),'island / loading '+[x,y]);
const tris=[];
for(let i=0;i<scene.v.length;i+=3) {
  const p=[0,1,2].map(j=>{const {x,y,z}=scene.v[i+j].p;return [x,y,z];});
  if(p.every(([x])=>x<168)||p.every(([x])=>x>209)||p.every(([,y])=>y> -340))continue;
  const f=roadFace(i,0,0,...p);
  if(f&&f.hi>0)tris.push(f);
  if(!f&&p.some(v=>v[2]>.1)&&p.some(v=>v[2]<.02)) {
    const x=p.reduce((n,q)=>n+q[0]/3,0),y=p.reduce((n,q)=>n+q[1]/3,0);
    if(loadingBays.some(([a,b])=>x>a+.002&&x<b-.002))
      assert(Math.abs(loadingLip(x)-y)>.22,'curb across bay '+[x,y]);
  }
}
let probes=0,maximum=0;
for(const [a,b,back,run,z]of loadingBays)for(let j=0;j<31;j++){
  const x=a+(b-a)*(j+.37)/31,y0=loadingLip(x);
  let last=.021;
  for(let k=-9;k<=100;k++){
    const y=y0+(y0-back)*(.11-k)/101,h=serviceHeight(x,y);
    assert(Number.isFinite(h)&&h<=z+.00001&&h>=last-.0001&&h-last<.025,'grade '+[x,y,h,last]);
    last=h;
    const hits=tris.filter(q=>x>=q.l&&x<=q.r&&y>=q.d&&y<=q.t&&inside(x,y,q.p,0));
    assert.equal(hits.length,1,'ground count '+[x,y]+': '+hits.map(q=>q.id));
    const {dx,dy,p:[[u,v,w]]}=hits[0];
    const d=Math.abs(w+dx*(x-u)+dy*(y-v)-h);
    assert(d<.00001,'ramp '+[x,y,d]);
    maximum=Math.max(d,maximum);++probes;
  }
}
console.log({serviceBays:loadingBays.length,probes,maximum});
