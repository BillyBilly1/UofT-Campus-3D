// Exercise the full district walker queries, including the transition
// to the below-ground collision index and the two levels at the same XY.
import {strict as assert} from 'node:assert';
import {readFileSync} from 'node:fs';
import {cityFloor,cityBarrier} from '../../../src/simulation/campus/downtown/streets.js';
import {stair50,stairMouth} from '../../../src/world/campus/downtown/west/office-plan.js';
import {galleryOfficeCut} from '../../../src/world/campus/downtown/west/beverley-cut.js';
import {at168,basement} from '../../../src/world/campus/downtown/west/manor-plan.js';
import {at260,columns260,lifts260,bays260} from '../../../src/world/campus/downtown/west/queen-260-plan.js';
import {at23} from '../../../src/world/campus/downtown/west/settlement-plan.js';
const pits=JSON.parse(readFileSync(new URL('../../../qa/downtown/west/pits.json',import.meta.url)));
assert.deepEqual(galleryOfficeCut,[...pits[4][0],...pits[4][2]]);
let count=0, walls=0;
const close=(x,y)=>assert.ok(Math.abs(x-y)<.005,'level '+x+' wanted '+y);
function walk(label,path,start,target,risers){
  let z=start,n=0;
  for(let j=1;j<path.length;j++){
    const [x,y]=path[j-1],[a,b]=path[j];
    const steps=Math.ceil(Math.hypot(x-a,y-b)/.026);
    for(let i=0;i<=steps;i++){
      const u=x+(a-x)*i/steps,v=y+(b-y)*i/steps, h=cityFloor(u,v,z);
      assert.ok(!cityBarrier(u,v,z),label+' obstruction '+[u,v,z]);
      assert.ok(Math.abs(h-z)<.172,label+' jump '+[u,v,z,h]);
      if(Math.abs(h-z)>.12)n++;
      z=h;count++;
    }
  }
  assert.equal(n,risers,label);
  close(z,target);
}
function reversible(label,path,start,target,risers){
  walk(label,path,start,target,risers);
  walk(label+' return',[...path].reverse(),target,start,risers);
}
function deny(p,h){
  assert.ok(cityBarrier(...p,h),'unblocked wall '+[...p,h]);
  walls++;
}
const {top,middle,bottom}=stair50;
for(let k=-.102;k<.116;k+=.023){
  const a=543.743+k,b=544.933+k;
  reversible('Office well',[[a,-1261.342],[a,-1264.887+k],[b,-1264.887+k],
    [b,-1262.411],[543.711,-1262.411]],top,bottom,16);
  close(cityFloor(a,-1262.411,bottom),bottom);
  close(cityFloor(a,-1262.411,top),top);
  deny([b,stairMouth+.027],top);
  deny([a,stairMouth+.027],bottom);
  deny([a,-1262.191],bottom);
  deny([b,-1262.191],bottom);
}
for(let x=543.3;x<=543.58;x+=.014){
  for(let y=-1263.231;y<=-1262.501;y+=.017)deny([x,y],top);
}
for(let y=stair50.turn;y<stairMouth;y+=.033){
  for(let z of [middle,top,bottom]){
    deny([stair50.divider,y],z);
    deny([stair50.east,y],z);
    deny([stair50.west,y],z);
  }
}
for(let y of [-1271.376,-1269.971,-1267.66]){
  reversible('50 Stephanie garage',[[518,y],[530.296,y]],.211,.211-.224*12.296,0);
  deny([530.741,y],-2.45);
}
for(let x=519.973;x<530.42;x+=.058){
  deny([x,-1272.143],-1.65);deny([x,-1267.071],-1.65);
}
for(let x=1.903;x<3.126;x+=.069){
  reversible('Black Market',[at168(x,2.297),at168(x,7.559)],.234,-2.605,17);
  deny(at168(x,7.833),-2.605);
}
for(let t=2.424;t<basement.end;t+=.074){
  deny(at168(1.279,t),-1.35);deny(at168(3.565,t),-1.35);
}
for(let y=25.831;y<29.193;y+=.146){
  reversible('11 Beverley',[at260(1.311,y),at260(26.45,y),at260(26.45,18.276)],.224,-2.734,0);
}
for(const [x,y] of [...columns260,...lifts260,...bays260])deny(at260(x,y),-2.734);
for(let x=49.173;x<49.849;x+=.048){
  reversible('Pool blue doors',[at23(x,26.335),at23(x,24.216)],.211,-.809,6);
  deny(at23(x,23.936),-.809);
}
for(let y=24.204;y<25.891;y+=.047){
  deny(at23(48.792,y),-.476);deny(at23(50.197,y),-.476);
}
// First penetrations reported by independent free-roaming tests.
for(let [x,y,z] of [[549.081,-1437.407,-.267],[551.512,-1435.548,-1.269],
  [551.655,-1437.407,-.267],[549.796,-1432.259,-2.605],[642.0605,-1199.3462,.211],
  [649.9985,-1198.0232,-.129],[651.3215,-1198.0232,-.129]])deny([x,y],z);
for(let i=0;i<16;i++)deny([519.48+.143*i,-1416.529],-.2136);
for(let i=0;i<=54;i++)for(let j=0;j<=12;j++){
  const x=519.305+i*.0084,y=-1416.247+j*.0024;
  const z=cityFloor(x,y,.13);
  assert.equal(cityBarrier(x,y,.13),cityBarrier(x,y,z),'drive edge '+[x,y,z]);
}
console.log('Five below-grade routes',count,'walk samples,',walls,'barrier samples');
