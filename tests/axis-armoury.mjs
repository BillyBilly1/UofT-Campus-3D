// Centre × Armoury. Exercise the generated approach triangles, with
// a separate assertion for the downtown-owned section of the turn.
import assert from 'node:assert/strict';
import {prepare} from '../tools/source.js';
import {scene} from '../src/engine/geometry/context.js';
import {beginDistrict} from '../src/world/campus/core/district.js';
import {paving} from '../src/world/campus/streets/axis/paving.js';
import {armouryHeight} from '../src/simulation/campus/axis-armoury.js';
import {surface} from '../src/simulation/campus/grade.js';
import {joinedBeverley as downtown} from '../src/simulation/spadina-beverley.js';

prepare('Campus');
beginDistrict();
paving();

const triangles=[];
const side=([x,y],[u,v],[a,b])=>(u-x)*(b-y)-(v-y)*(a-x);
for (const [k,[name,start]] of scene.groups.entries()){
  if(!name.endsWith('CENTRE AVE')&&!name.endsWith('ARMOURY ST'))continue;
  const end=scene.groups[k+1]?.[1]??scene.v.length;
  for(let i=start;i<end;i+=3){
    const rgb=scene.v.at(i).rgb;
    if(rgb===0x716e6a||rgb===0xe8e5d9||rgb===0xeaa830)continue;
    const tri=[0,1,2].map(j=>{
      const {x,y,z}=scene.v.at(i+j).p;
      return [x,y,z].map(Math.fround);
    });
    if(tri.every(([x])=>x<1064)||tri.every(([x])=>x>1093)
      ||tri.every(([,y])=>y< -1178.87)||tri.every(([,y])=>y> -1162.5))continue;
    assert.ok(side(...tri)>0,'folded approach');
    triangles.push({tri,rgb});
  }
}
function onAxis(p){
  const hits=[];
  for(const {tri:[a,b,c],rgb} of triangles){
    const i=side(b,c,p),j=side(c,a,p),k=side(a,b,p);
    if(i>=0&&j>=0&&k>=0)hits.push([rgb,(i*a[2]+j*b[2]+k*c[2])/(i+j+k)]);
  }
  return hits;
}
// Three former footways across the surveyed turn. Check a moving
// strip, including the approach to both straight legs of the handoff.
let samples=0;
for(const [a,b] of [
  [[1065,-1170.17],[1065.99,-1176.12]],
  [[1065.17,-1177.22],[1071.21,-1176.24]],
  [[1067.14,-1175.73],[1071.55,-1175.66]],
  [[1072.37,-1176.83],[1077.67,-1175.34]],
  [[1078.8,-1175.58],[1083.82,-1173.86]],
]){
  for(let i=0;i<117;i++){
    const p=a.map((value,k)=>value+(b[k]-value)*(i+.521)/117);
    const hits=onAxis(p);
    assert.equal(hits.length,1,'gap or double surface '+p);
    const [[rgb,z]]=hits;
    assert.equal(rgb,0x555558,'isolated asphalt '+p);
    assert.ok(Math.abs(armouryHeight(...p)-z)<.00001,'grade '+p);
    assert.ok(Math.abs(surface(...p,z)-z)<.00001,'player '+p);
    samples++;
  }
}
for(const p of [[1067.55,-1174.48],[1068.21,-1174.40],[1069.66,-1175.11]]){
  const hits=onAxis(p);
  assert.equal(hits.length,downtown?0:1,'shared deck ownership '+p);
  if(!downtown)assert.equal(hits[0][0],0x555558);
  assert.ok(Math.abs(surface(...p,.105)-.105)<.001,'missing bend '+p);
}
console.log('Centre × Armoury',downtown?'joined':'standalone',samples,'approach samples');
