import assert from 'node:assert/strict';
import { load } from './access-audit.mjs';
import { axisAt, junctions, armX } from '../src/simulation/campus/bloor-road.js';
import { list, stillAt } from '../src/simulation/campus/locations.js';
import { bloorFirst, bloorViews } from '../src/simulation/campus/bloor-views.js';
const { meta,sim,pass }=load('Campus');
assert.equal(meta.stops.length,list.length);
assert.equal(stillAt.length,list.length);
let problems=0;
for(const [i,[x,y]] of bloorViews.entries()){
  const id=bloorFirst+i;
  const jumped=sim.jump(id-1);
  const p=sim.step(0,0,true);
  if(!jumped||!pass(x,y)||Math.hypot(p[0]-x,p[1]-y)>.38){
    console.log('spawn',id,x,y,[...p.slice(0,3)],pass(x,y));
    problems++;
  }
}
for(const dir of [-1,1]){
  const [from,to]=dir===1?[-595.70,1655.91]:[1655.91,-595.70];
  assert(sim.land({x:from,y:axisAt(from),yaw:dir<0?180:0,pitch:0},1.655));
  const n=sim.plan(to,axisAt(to));
  console.log('guide',dir,n,sim.routeLength());
  assert(n>1);
}
for(const j of junctions) for(const s of [-1,1]){
  const {x,y,r,south,north}=j;
  if(!(s===1?north:south))continue;
  let ok=0;
  for(let d=0;d<=50;d+=.5)if([0,.4,-.4,.7,-.7].some(a=>pass(armX(j,s,y+s*d)+a*r,y+s*d)))ok++;
  assert.equal(ok,101,'Incomplete approach '+x+' '+s);
}
let blocked=[];
for(let x=-595.7;x<1656;x+=.25)if(!pass(x,axisAt(x)))blocked.push(+x.toFixed(2));
console.log('centre',blocked.length,blocked.slice(0,12));
assert.equal(problems,0);
assert.equal(blocked.length,0);
for(let y=414;y<561;y+=.5)assert(pass(-495.7,y),'Bathurst south '+y);
// Enter the recessed shop approach from beside the raised restaurant stair.
const {height}=load('Campus');
for(const [x,z] of [[-267,.178],[-267.73,.018],[-268.14,-.142],[-268.94,-.302]]) {
  assert(pass(x,620.61));
  assert(Math.abs(height(x,620.61)-z)<.005);
}
assert(pass(-267,621.38));
assert(!pass(-269.41,621.31));
assert(!pass(-269.41,619.91));
