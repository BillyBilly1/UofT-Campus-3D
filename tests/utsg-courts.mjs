// Run from any completed game source tree. Reads the baked sites, navigation,
// path raster and game controller. Does not construct or mutate geometry.
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import assert from 'node:assert/strict';
import { Controller } from '../src/simulation/controller.js';
import { blocked } from '../src/simulation/campus/scene.js';
import { ground } from '../src/simulation/campus/trail-grade.js';
const bytes=key=>gunzipSync(Buffer.from(readFileSync('data/Campus/'+key+'.js','ascii').split('"')[1],'base64'));
const world=new Controller('Campus'), s=bytes('sites'), n=s.readUInt32LE(), off=4+16*n;
const sites=new Float32Array(s.buffer,s.byteOffset+off+4,s.readUInt32LE(off)*9);
world.colliders(new Float32Array(s.buffer,s.byteOffset+4,4*n));
for(const key of ['paths','guide'])world.install(bytes(key),+(key==='paths'));
for(const [x,y,count] of [[475.145,-52.899,2],[478.419,-51.566,1],[481.433,-58.65,1],[481.433,-57.347,0]]){
 let seen=0;
 for(let i=0;i<sites.length;i+=9)if(Math.hypot(sites[i]-x,sites[i+1]-y)<.01){
  ++seen;
  console.log('site',x,y,sites[i+2],sites[i+7]);
  assert(Math.abs(sites[i+2]-.139)<.013,'wrong root height');
 }
 assert.equal(seen,count,'unexpected placements '+[x,y]);
 if(count)assert(blocked(x,y,world.sim.boxes,.125),'missing collision '+[x,y]);
}
for(const [x,y] of [[477.12,-58.61],[475.22,-49.57]])assert(blocked(x,y,world.sim.boxes,.125),'missing plaque '+[x,y]);
assert(ground(479.055,-55.083)&&!blocked(479.055,-55.083,world.sim.boxes,.175),'obsolete plaque blocks walk');
for(const y of [-54.02,-55.083,-56.24]){
 const x=472, stop=y===-54.02?491.79:485.81;
 assert(world.land({x,y,yaw:0,pitch:0},1.655));
 let state=world.step();
 for(const next of [stop,x]){
  for(let i=0;i<400;i++){
   const dist=Math.hypot(next-state[0],y-state[1]);
   if(dist<.064)break;
   world.look(Math.atan2(y-state[1],next-state[0])*180/Math.PI-state[3],0);
   state=world.step(Math.min(.046,dist/1.68),1);
   assert(i<399,'blocked '+state+' to '+next+','+y);
  }
  console.log('walk',Array.from(state.slice(0,3)));
 }
}
console.log('M399 trees, two signs, porch, former plaque and service approach passed');

const wings=[
  [[422.5,-415.33],[421.71,-467.55]],
  [[450.78,-415.77],[450.03,-467.98]],
];
function coord(i,x,d) {
 const [[a,b],[c,e]]=wings[i],l=Math.hypot(c-a,e-b);
 return [a+((b-e)*x+(c-a)*d)/l,b+((c-a)*x+(e-b)*d)/l];
}
const runs=[
 [0,'219 gate to west door',[[9.015,-3.515],[9.015,3.489],[7.166,6.102],[5.547,8.635],[4.513,11.276],[.508,11.276]]],
 [0,'219 garden path',[[4.513,11.276],[5.919,13.07],[9.114,17.551],[8.989,24.43],[8.753,38.746],[8.543,44.022]]],
 [1,'215 gate to door',[[10.541,-3.633],[10.541,2.611],[9.086,5.229],[6.394,7.283],[5.478,10.758],[.512,10.758]]],
 [1,'211 gate to door',[[10.541,-3.633],[10.541,2.611],[12.182,4.196],[13.481,6.782],[15.019,10.948],[20.017,10.948]]],
 [1,'215 eastern garden',[[5.478,10.758],[6.481,12.458],[10.261,16.603],[10.027,32.244],[9.862,43.051]]]
];

for(const [n,label,points] of runs){
 const route=points.map(([x,y])=>coord(n,x,y));
 const [x,y]=route[0];
 assert(world.land({x,y,yaw:0,pitch:0},1.655),label+' landing');
 let state=world.step(),max=.0;
 for(const [a,b] of [...route.slice(1),...route.slice(0,-1).reverse()]){
   for(let i=0;i<400;i++){
     const dist=Math.hypot(a-state[0],b-state[1]);
     if(dist<.068)break;
     world.look(Math.atan2(b-state[1],a-state[0])*180/Math.PI-state[3],0);
     const z=state[2];
     state=world.step(Math.min(.046,dist/1.68),1);
     max=Math.max(max,Math.abs(state[2]-z));
     assert(i<399,'blocked '+label+' '+state+' to '+a+','+b);
   }
 }
 assert(max<.19,label+' jump '+max);
 console.log(label,'max step',max);
}
for(const [i,u,d] of [[0,9.2,10.02],[1,10.64,11.63],[1,12.53,39.93],[0,5.32,36.13],[1,6.257,.356],[0,13.923,.619]]){
 const [x,y]=coord(i,u,d);
 assert(blocked(x,y,world.sim.boxes,.152),'missing barrier '+[x,y]);
}
console.log('Cawthra Mansions passed');
