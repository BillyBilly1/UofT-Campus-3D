import assert from 'node:assert/strict';
import {linkEntries} from '../src/world/campus/spadina-link/plan.js';
import {load} from './access-audit.mjs';
const {pass,sim,height}=load('Campus');
const doors=linkEntries.filter(d=>d.id===141256);
assert.deepEqual(doors.map(d=>d.no),['315','','','','140']);
let probes=0;
for(const [i,o] of doors.entries()){
 const a=o.yaw*Math.PI/180,nx=Math.cos(a),ny=Math.sin(a);
 const sample=(side,d)=>pass(o.x+nx*d-ny*side,o.y+ny*d+nx*side);
 // Recessed glass, closer hardware and door stiles all interrupt a walk-in.
 for(let k=-13;k<=13;k++){
  const side=k*.041;
  let d=-3.3;
  for(;d<1.6&&sample(side,d);d+=.005)probes++;
  const label=JSON.stringify([o.no,i,side,d]);
  if(i===0)assert(d>=1.12&&d<=1.204,label);
  else{
   const depth=i===4?.51:.288,plane=.721+depth;
   assert(d>plane-.389&&d<plane-.155,label);
   assert(!sample(side,plane+.25),'through '+label);
   assert(!sample(Math.sign(side||1)*(i===4?1.43:1.083),.559),'pier '+label);
  }
 }
 const [x,y]=[o.x-3.9*nx,o.y-3.9*ny];
 assert(sim.land({x,y,floor:height(x,y),yaw:o.yaw,pitch:0}));
 assert(sim.plan(o.x,o.y),'unreachable '+i);
 sim.follow();
 let pos;
 for(let k=0;k<700;k++){
  pos=sim.step(.05,256,0);
  if(!pos[7])break;
 }
 assert(Math.hypot(pos[0]-o.x,pos[1]-o.y)<.48,'stalled '+[i,pos[0],pos[1]]);
}
console.log('The Darcy / 5 approaches / 135 cross sections / '+probes+' walkable samples');
