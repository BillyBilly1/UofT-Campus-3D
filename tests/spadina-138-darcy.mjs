import assert from 'node:assert/strict';
import {sites} from '../src/world/campus/spadina-link/survey.js';
import {linkEntries} from '../src/world/campus/spadina-link/plan.js';
import {load} from './access-audit.mjs';
const {pass,sim,height}=load('Campus');
const [h,r]=sites[141258],[rear,s]=sites[141259];
const area=ring=>ring.reduce((n,[x,y],i)=>{
  const [u,v]=ring[(i+1)%ring.length];return n+(x*v-y*u)*.5;
},0);
assert(Math.abs(area(r)-333.68)<.02,'Street frontage must reach the 2025 south wall');
assert(h===5.52&&rear===7.1);
assert.deepEqual(r[0],s[1]);assert.deepEqual(r[3],s[2]);
const approaches=linkEntries.filter(e=>e.id===141258);
assert.equal(approaches.length,2);
let tested=0;
for(const gate of approaches){
  assert(gate.y< -843&&gate.y> -845);
  for(let j=-9;j<=9;j++){
    const x=gate.x+j*.022;
    for(let i=0;i<=180;i++){
      const y=gate.y+(i/180-1)*3.211;
      assert(pass(x,y),'blocked '+[x,y]);tested++;
    }
    assert(!pass(x,-842.071),'opening entered the building');
  }
  assert(sim.land({x:gate.x,y:-846.08,floor:height(gate.x,-846.08),yaw:90,pitch:0}));
  assert(sim.plan(gate.x,gate.y),'route to 138 D’Arcy');
}
for(let a=0;a<45;a++)for(let b=0;b<48;b++)
  assert(!pass(216.6+.25*a,-842+.553*b),'street through the house');
console.log(area(r),area(s),tested,'approach samples, 2160 enclosed samples and both routes');
