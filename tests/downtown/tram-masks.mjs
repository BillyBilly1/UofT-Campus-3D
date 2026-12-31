// The masks consumed by the University markings must contain the physical
// grooves and Queen casting but leave the divided road between lines open.
import assert from 'node:assert/strict';
import {tramMasks} from '../../src/world/campus/downtown/streets/axis-bed.js';
import {railFootprints} from '../../src/world/campus/downtown/streets/rail.js';
import {tracks} from '../../src/world/campus/downtown/streets/rails.js';

const cuts=tramMasks(),samples={};
let n=0,area=0;
const on=(m,x,y)=>m.left<=x&&m.right>=x&&m.bottom<=y&&m.top>=y&&m.sides.every(side=>side({x,y})>=-.0000001);
railFootprints((points,kind)=>{
 const i=n++,m=cuts[i];
 assert.equal(points.length,4);
 let x=0,y=0;
 for(const [k,a] of points.entries()){
   const b=points[(k+1)%4];
   x+=a.x/4;y+=a.y/4;
   assert.ok(on(m,a.x,a.y),'convex projected footprint '+i);
   area+=(a.x*b.y-a.y*b.x)/2;
 }
 assert.ok(on(m,x,y),'track centre '+i);
 samples[kind]=(samples[kind]||0)+1;
});
assert.equal(cuts.length,n);
let head=0;
for(const [id,kind,line] of tracks){
 if(kind==='siding')continue;
 for(let j=1;j<line.length-1;j++){
   const [x,y]=line[j];
   if(x<875||x>1069)continue;
   const [a,b]=line[j-1],[p,q]=line[j+1],r=Math.hypot(p-a,q-b);
   for(const s of [-.7475,.7475]){
     assert.ok(cuts.some(m=>on(m,x-s*(q-b)/r,y+s*(p-a)/r)),'unmasked rail '+id+' '+j);
     head++;
   }
 }
}
assert.ok(head>200&&samples['501 concrete']>80&&samples['Dundas rail']>50);
for(const y of [-1402,-1205,-1007,-935,-908])
 for(let x=905;x<1020;x+=.35)
   assert.ok(!cuts.some(m=>on(m,x,y)),'unrelated lane at '+y);
console.log({head,area,n,samples});
