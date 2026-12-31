// W152 used to be a facade joint at the east jamb. The doorway axis remains
// in the same survey frame across the original and linked Chinatown scenes.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {Controller} from '../src/simulation/controller.js';
import {Spawn} from '../src/simulation/campus/coordinates.js';
import {cityPosition} from '../src/simulation/spadina-origin.js';
import {blocked} from '../src/simulation/campus/scene.js';
import {surface} from '../src/simulation/campus/grade.js';
import {approaches} from '../tools/roads/approaches.js';

const survey=new URL('../src/world/chinatown/downtown/bank-plan.js',import.meta.url);
const linked=fs.existsSync(survey);
const bank=linked?await import(survey):null;
const entry=bank?.retailDoors.find(d=>d[4]==='cibc');
if(linked)assert(entry,'CIBC 483 Dundas is missing from the front-door survey');
const frame=(u,d)=>{
  const L=Math.hypot(26.692,.276);
  return [75.968-(26.692*u+.276*d)/L,-17.978+(.276*u-26.692*d)/L];
};
const [name,x,y,z]=approaches[152];
const [X,Y]=cityPosition((bank?.bankXY??frame)(entry?.[0]??22.608,-.136));
assert.match(name,/cibc/i);
assert(Math.hypot(x-X,y-Y)<.001,'W152 must be aligned to the opening');
assert(Math.abs(z-(entry?.[3]??.392))<.001);
const unpack=k=>gunzipSync(Buffer.from(fs.readFileSync(
  new URL('../data/Campus/'+k+'.js',import.meta.url),'ascii').split('"')[1],'base64'));
const sites=unpack('sites'),s=new Controller('Campus');
s.colliders(new Float32Array(sites.buffer,sites.byteOffset+4,sites.readUInt32LE(0)*4));
s.install(unpack('paths'),true);
s.install(unpack('guide'),false);
function approach(px,py,h,yaw,n){
  const x0=px-n*Math.cos(yaw),y0=py-n*Math.sin(yaw),floor=surface(x0,y0,h);
  if(blocked(x0,y0,s.sim.boxes,floor))return;
  s.player.jump(Object.assign(new Spawn(x0,y0,yaw*180/Math.PI,0),{floor}));
  const p=s.player.p;
  let rise=0;
  for(let j=0;j<38;j++){
    const before=p.floor;
    s.step(.0625,1,true);
    rise=Math.max(rise,Math.abs(p.floor-before));
    if((p.x-x0)*Math.cos(yaw)+(p.y-y0)*Math.sin(yaw)>n+.52)break;
  }
  return {reach:(p.x-x0)*Math.cos(yaw)+(p.y-y0)*Math.sin(yaw),rise,z:p.floor};
}
const tests=Array.from({length:8},(_,i)=>approach(x,y,z,i*Math.PI/4,1.26));
assert(tests.filter(q=>q?.reach>=1.24).length>=3,'Restricted W152 approaches');
if(linked){
  // Keep the old jamb as a negative control. A shifting anchor must not
  // mask a new walk directly through the door frame.
  const h=surface(206.52792,-978.86542,.392);
  assert(blocked(206.52792,-978.86542,s.sim.boxes,h),'CIBC east jamb is open');
  for(const [u,,depth,level,title]of bank.retailDoors){
    for(const du of [-.18,0,.18]){
      const [a,b]=cityPosition(bank.bankXY(u+du,0));
      const [l,m]=cityPosition(bank.bankXY(u+du,-2.8));
      const t=approach(a,b,level,Math.atan2(b-m,a-l),2.8);
      assert(t&&t.reach>2.9&&t.reach<2.8+depth&&t.rise<.15&&Math.abs(t.z-level)<.015,
        'Dundas threshold '+[title,u,du,JSON.stringify(t)]);
    }
  }
}
console.log('W152 CIBC approach',linked?'and linked retail doors':'in original Chinatown');
