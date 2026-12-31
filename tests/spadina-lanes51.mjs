// Walk the backs of Oxford and Cecil and both passenger sides of the
// occupied bays at Nassau. Probe the controller including the placed cars.
import assert from 'node:assert/strict';
import {load} from './access-audit.mjs';
import {yards,nassauCars,nassauBays} from '../src/world/campus/spadina-link/back-lanes.js';
import {linkEntries} from '../src/world/campus/spadina-link/plan.js';
const {pass,height}=load('Campus');
let walls=0,through=0,garages=0,fences=0;
const misses=new Map();
function probe(x,y,open,label){
  if(open)through++;else walls++;
  if(pass(x,y)!==open){
    const k=label+' '+open;
    const v=misses.get(k)||{count:0,start:[x,y]};
    v.end=[x,y];v.count++;misses.set(k,v);
  }
}
for(const {sheds,fences:rails} of Object.values(yards)){
  for(const [l,b,r,t]of sheds){
    garages++;
    for(let i=0;i<=100;i++){
      const x=l+(r-l)*i/100,y=b+(t-b)*i/100;
      for(const h of [t,b])probe(x,h,false,'garage');
      for(const w of [l,r])probe(w,y,false,'garage');
      probe(x,b-.67,true,'apron');
    }
  }
  for(const [x,b,t]of rails){
    fences++;
    for(let i=0;i<=150;i++)probe(x,b+(t-b)*i/150,false,'fence');
  }
}
for(const [l,r,y]of [[38,65,-578.5],[216,245,-643.2],[247,277,-650.5]]){
  for(let j=-5;j<=5;j++){
    let z;
    for(let x=l;x<=r;x+=.04){
      const v=y+j*.2,h=height(x,v);
      assert(Number.isFinite(h)&&(z===undefined||Math.abs(h-z)<.075),[x,v,h,z].join(' '));
      z=h;
      probe(x,v,true,'lane');
    }
  }
}
for(const {x,y,yaw}of nassauCars){
  const u=Math.cos(yaw),v=Math.sin(yaw);
  for(const side of [-1,1])for(let j=-100;j<=100;j++){
    const along=j*.0239;
    for(const width of [1.047,1.54])
      probe(x+u*along-v*side*width,y+v*along+u*side*width,width>1.1,'car '+x+' '+side);
    probe(x+u*side*2.387-v*.0105*j,y+v*side*2.387+u*.0105*j,false,'end');
  }
}
const doors=linkEntries.filter(o=>o.id===140470);
for(const g of doors){
  const yaw=g.yaw*Math.PI/180;
  for(let k=0;k<=125;k++)for(const side of [-.164,0,.164]){
    const d=k*.023;
    probe(g.x-d*Math.cos(yaw)+side*Math.sin(yaw),g.y-d*Math.sin(yaw)-side*Math.cos(yaw),true,'door');
  }
}
assert.deepEqual([garages,fences,nassauBays.length,nassauCars.length,doors.length],[12,17,7,3,3]);
console.log({garages,fences,cars:nassauCars.length,through,walls});
assert.deepEqual([...misses],[]);
