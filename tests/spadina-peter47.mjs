// Peter at Richmond. Tests against the unmodified file and rendered walls
// in both coordinate systems, including a changed-survey negative control.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import * as owners from '../tools/skyline-ownership.js';
import {makeSkyData} from '../src/engine/renderer/horizon-data.js';
import {linkEntries} from '../src/world/campus/spadina-link/plan.js';
import {plateNumber} from '../src/world/campus/spadina-link/market-porches.js';

const raw=JSON.parse(readFileSync('assets/skyline.json'));
const built=owners.resolveSkyline(structuredClone(raw));
const catalogue={137131:1225,137132:215,137133:1170,137137:1225,137138:215,137139:1170};
for(const zone of ['Campus','Chinatown']){
  const {ground,rows}=built[zone];
  const targets=rows.filter(([id])=>catalogue[id]);
  assert.deepEqual(targets.map(r=>r[1]).sort((a,b)=>a-b),
    zone==='Campus'?[1170,1225]:[215,1170,1225]);
  for(const row of targets){
    const [id,h,z]=row;
    assert.equal(h,catalogue[id]);
    assert.equal(z,ground,zone+' '+id+' has a false podium');
    const source=raw[zone].rows.find(r=>r[0]===id);
    assert.deepEqual(row.slice(3),source.slice(3));
    assert.equal(source[2],1301);
  }
  const mesh=makeSkyData(zone,{[zone]:{...built[zone],rows:targets,caps:null}});
  // Evaluate the same interpolated course attribute as the renderer. A
  // surveyed wall below grade must remain opaque, unlike the first storey.
  let walls=0;
  for(let p=0;p<mesh.positions.length;p+=12){
    const f=p/3*4;
    if(mesh.courses[f+3]<1)continue;
    const a=mesh.positions[p+2],b=mesh.positions[p+11];
    if(a>0||b<3)continue;
    const c=mesh.courses[f+1],d=mesh.courses[f+13];
    const floor=z=>c+(z-a)/(b-a)*(d-c);
    assert(floor(1.5)<mesh.courses[f+2]&&floor(-1.5)>mesh.courses[f+2]);
    assert([21.5,117,122.5].includes(b));
    walls++;
  }
  assert(walls>=4,zone);
  console.log(zone,'street walls',walls,'heights',targets.map(r=>r[1]/10));
}
const negative=structuredClone(raw);
for(const zone of ['Campus','Chinatown']){
  for(const row of negative[zone].rows.filter(([id])=>catalogue[id])){
    if(row[0]>137136)row[2]+=1;
    else row[1]+=1;
  }
}
const original=structuredClone(negative);
owners.alignPeter(negative);
assert.deepEqual(negative,original);
for(const [no,i,row,j,x,y]of [['109',17,'sp',1,290.07772,-748.52021],['111',19,'dr',0,286.9443,-751.09258]]){
  const address=linkEntries.filter(e=>e.id===141263&&e.no===no);
  assert.equal(address.length,1);
  const e=address[0];
  assert.equal(e.store,no+' Baldwin');
  assert.equal(plateNumber(141263,i,row,j,'109–111 Baldwin'),e.no);
  assert(Math.hypot(e.x-x,e.y-y)<.0001,JSON.stringify(e));
}
console.log('Peter datum, updated-source controls and two Baldwin entries checked');
