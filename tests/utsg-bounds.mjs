// Check the exported geometry, not just local-space construction parameters.
// A tower's setback emitted inside a rotated wall frame can project into
// another neighbourhood, even if the ground ring and top elevation are right.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {lots,surveyKey} from '../src/world/campus/buildings/yonge-returns/lots.js';
import {clues} from '../src/world/campus/buildings/yonge-returns/finish.js';
import {medicalReturns} from '../src/simulation/campus/medical-returns.js';
import {sickKidsRings} from '../src/simulation/campus/sickkids-plan.js';
import {axisBlocked,inside} from '../src/simulation/campus/axis.js';
const world=JSON.parse(readFileSync('docs/world.json','utf8'));
const local=world.filter(r=>r.zone==='Campus'&&r.file.includes('/buildings/survey/'));
assert(local.length>100);
for(const {name,bounds} of local){
  const [l,b,,r,t]=bounds;
  // These are individual surveyed buildings, distinct from street groups.
  assert(r-l<245&&t-b<245, 'distant outlier in '+name+' '+bounds);
}
for(const [prefix,left,bottom,right,top,z]of [
  ['763 Bay / Residences',1350,-513,1395,-470,154.3],
  ['761 Bay / Residences',1350,-580,1395,-532,141.8],
  ['770 Bay / Lumiere',1273,-495,1329,-450,111],
  ['750 Bay / The Penrose',1270,-541,1328,-494,91],
  ['736 Bay / Conservatory',1270,-583,1330,-540,95.11],
]){
 const found=local.filter(r=>r.name.startsWith(prefix));
 assert.equal(found.length,1,prefix);
 const [l,b,,r,t,h]=found[0].bounds;
 assert(l>=left&&r<=right&&b>=bottom&&t<=top&&h>=z-.05&&h<z+3, prefix+' '+found[0].bounds);
}
const map=new Map(lots.map(([id],i)=>[surveyKey(i),id]));
for(const [key,id] of clues)assert.equal(map.get(key),id,'stale Yonge reference '+key);
assert(!lots.some(([id])=>id>=142079&&id<=142094),'old ROCP balcony generator');
let n=0;
for(const p of [...medicalReturns,...sickKidsRings]){
  const x=p.map(t=>t[0]),y=p.map(t=>t[1]);
  for(let u=Math.min(...x);u<Math.max(...x);u+=.4)
    for(let v=Math.min(...y);v<Math.max(...y);v+=.4)if(inside(u,v,p,0)){
      assert(axisBlocked(u,v),'unblocked parcel '+u+','+v);n++;
    }
}
console.log(local.length,'building envelopes,',map.size,'street records,',n,'interior ground probes');
