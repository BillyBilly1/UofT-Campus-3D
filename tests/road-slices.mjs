// Verify the geometric evidence, then the actual installed paths packet.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {east,north} from '../src/simulation/spadina-origin.js';
import {sliceGroup,wallSlices,readProbes,marketWallSlices,combineProbes,probesFrom} from '../tools/roads/wall-slices.js';
import {facades,sectionIndex} from '../src/simulation/campus/wall-sections.js';
import {VertexBuffer} from '../src/engine/geometry/buffer.js';
import {V} from '../src/engine/geometry/math.js';
import {controller} from '../tools/roads/footing.js';
import {blocked} from '../src/simulation/campus/scene.js';
let trials=0;
for(const angle of [0,1.23,-.512,Math.PI])for(const z of [-2,.21,6.7])for(const size of [2,3,5,31]){
  const core=new VertexBuffer(size),groups=[['entrance',0]],plane=sectionIndex();
  const point=(d,h,t=0)=>new V(-19+d*Math.cos(angle)-t*Math.sin(angle),
    214+d*Math.sin(angle)+t*Math.cos(angle),z+h);
  function panel(l,r,base=0,head=2.2,actor=0){
    for(const [d,h]of [[l,base],[r,base],[r,head],[l,base],[r,head],[l,head]])
      core.put(point(d,h),new V(0,-1,0),0,0,0xffbbaabb,0,.0214,actor);
  }
  panel(-4,-.4);panel(.4,4);panel(-.4,.4,2.2,2.8);panel(-.4,.4,0,2.2,7);
  const samples=[-1,.1,1].map(d=>{const p=point(d,1.4);return [p.x,p.y,p.z];});
  const lines=wallSlices({core,groups},new Map([['entrance',samples]]),false);
  const local=samples.map(([x,y,z])=>[x+east,y+north,z]);
  const market=new Map([['entrance',local]]);
  const projected=marketWallSlices({core,groups},market,false);
  assert.deepEqual(projected,lines.map(([x,y,u,v,z])=>[x+east,y+north,u+east,v+north,z].map(Math.fround)));
  assert.deepEqual(marketWallSlices({core,groups:[]},market,false),[]);
  assert.deepEqual(combineProbes(market,market),[...market]);
  for(const line of lines)plane.add(...line);
  for(let d=-4;d<=4;d+=.1){
    for(const [t,h] of [[0,0],[.17,0],[.26,0],[0,-3],[0,3]]){
      const p=point(d,0,t),hit=plane.hit(p.x,p.y,z+h);
      const want=Math.hypot(Math.max(0,.4-Math.abs(d)),t)<.24&&h===0;
      assert.equal(hit,want,'wall opening '+[angle,z,size,d,t,h]);trials++;
    }
  }
  plane.clear();
  assert.equal(plane.hit(-19,214,z),false);
}
const report={issues:['A020','H019','I098'].map(object=>({
  severity:'error',object,objectName:object,points:[{x:5,y:4,z:.61111}]
}))};
assert.deepEqual(probesFrom(report),[['A020',[[5,4,.6111]]]]);
assert.deepEqual(probesFrom(report,true),[['H019',[[5,4,.6111]]]]);
const deck=sectionIndex();
let calls=0;
const floor=()=>{calls++;return 1.36;};
deck.add(935,-1206,936,-1206,.60);
assert(!deck.hit(935.5,-1205,undefined,floor));
assert(deck.hit(935.5,-1206,0,floor));
assert.equal(calls,0);
assert(!deck.hit(935.5,-1206,undefined,floor));
assert.equal(calls,1);
deck.add(935,-1206,936,-1206,2.1);
assert(deck.hit(935.5,-1206,undefined,floor));
assert.equal(calls,2);
const empty=sliceGroup([[0,0,1.2]]),none=new Map();
empty.add(-1,.1,0,1,.1,2,1,.1,0);
empty.finish(none);
assert.equal(none.size,0,'A past crossing cannot provide its own collider');
assert.throws(()=>facades.add(0,0,1,Infinity,1));
if(!process.argv.includes('--unit')){
  const {sim}=await controller(process.cwd(),f=>fs.readFileSync(f,'utf8'));
  // Wall contacts are in Campus metres, including the local market
  // wall after registration. Check that neither doorway exemptions
  // nor an overly short market wall raster reopen the lane-side face.
  for(const p of [[1431.795633,140.663457,.292],[1409.798,288.999,.201],
      [1424.896,137.927,.292],[473.913842,-914.103738,.108448]]){
    const [x,y,h]=p;
    assert(blocked(x,y,sim.sim.boxes,h),'open solid face '+p);
  }
  for(const [x,y]of [[935.877258,-1206.300903],[935.667297,-1206.305542]]){
    assert(!blocked(x,y,sim.sim.boxes),'360 University deck obstructed '+[x,y]);
    assert(!blocked(x,y,sim.sim.boxes,1.36),'360 University deck navigation '+[x,y]);
  }
  assert(blocked(1562.69,779.14,sim.sim.boxes,.19),'Asquith scaffold railing');
  for(const x of [1562.69,1563.43,1563.91]){
    assert(!blocked(x,777.98,sim.sim.boxes,.19),'M488 scaffold approach '+x);
    if(x>1563)assert(!blocked(x,779.14,sim.sim.boxes,.19),'M488 clear passage '+x);
  }
  for(const [x,y]of [[473.91,-909.5],[481,-909.5]])
    assert(!blocked(x,y,sim.sim.boxes,.13),'Beverley service lane obstructed '+[x,y]);
}
console.log('Wall cross sections',trials,'cases,',readProbes().size,'source groups');
