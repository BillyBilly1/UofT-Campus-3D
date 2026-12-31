// Axis and slope checks use independent survey positions. In particular
// the old central 123 doorway must not still lead to an open landing.
import assert from 'node:assert/strict';
import {scene} from '../src/engine/geometry/context.js';
import {load} from './access-audit.mjs';
import {annexWall} from '../src/simulation/campus/annex.js';
import {linkFloor} from '../src/simulation/spadina-corridor.js';
import {darcyWest} from '../src/world/campus/spadina-link/darcy-west.js';
import {doorLeaf} from '../src/world/campus/spadina-link/blocks.js';
import {linkEntries} from '../src/world/campus/spadina-link/plan.js';
const w=Math.hypot(-23.76,.26),vx=-23.76/w,vy=.26/w;
const at=(u,d)=>[254.63+vx*u-vy*d,-865.07+vy*u+vx*d];
const packed=!process.argv.includes('--local');
const {pass,height}=packed?load('Campus'):{pass:(x,y)=>!annexWall(x,y),height:linkFloor};
scene.currentCity={lights:[]};
darcyWest(140918,2,w,10.71,doorLeaf);
const faces=[];
for(let i=0;i<scene.v.length;i+=3){
 const [a,b,c]=[i,i+1,i+2].map(j=>scene.v.at(j).p);
 const u=b.x-a.x,v=b.y-a.y,h=c.x-a.x,k=c.y-a.y,t=u*k-v*h;
 if(Math.abs(t)<1e-7)continue;
 if(Math.min(a.y,b.y,c.y)>-.22||Math.max(a.x,b.x,c.x)<6.9||Math.min(a.z,b.z,c.z)>3.12)continue;
 faces.push([a.x,a.y,a.z,u,v,h,k,t,b.z-a.z,c.z-a.z]);
}
let walks=0,contacts=0,rails=0;
for(const d of [-.796,-1.06,-1.28,-1.543,-1.821]){
 let last=.16,down=0;
 const line=faces.filter(([,y,,,v,,k])=>y+Math.min(0,v,k)<=d&&y+Math.max(0,v,k)>=d);
 for(let u=7.0371;u<22.16;u+=.0033){
   const p=at(u,d),z=height(...p);
   assert(pass(...p)&&!annexWall(...p),'blocked ramp '+[u,d]);
   assert(Math.abs(z-last)<.15001,'jump '+[u,d,z,last]);
   if(last-z>.12)down++;
   last=z;walks++;
   if(walks%3)continue;
   let floor=-10;
   for(const [ax,ay,az,r,s,h,k,t,b,c]of line){
     const i=((u-ax)*k-(d-ay)*h)/t,j=((d-ay)*r-(u-ax)*s)/t;
     if(Math.min(i,j)<-.000002||i+j>1.000002)continue;
     const level=az+i*b+j*c;
     assert(level<=z+.011||level>=z+2.009,'clearance '+[u,d,z,level]);
     if(level<=z+.011)floor=Math.max(floor,level);
   }
   assert(Math.abs(floor-z)<.011,'missing support '+[u,d,floor,z]);contacts++;
 }
 assert.equal(down,6);
}
const gates=linkEntries.filter(p=>p.id===140918);
assert.equal(gates.length,2);
for(const [x,d]of [[5.428,-5.67],[18.493,-1.413]]){
 for(const j of [-.127,0,.127]){
  for(let y=d;y<-.294;y+=.0032)assert(pass(...at(x+j,y)),[x+j,y].join(' '));
  assert(!pass(...at(x+j,.186)));
 }
 assert(gates.some(g=>Math.hypot(...at(x,0).map((v,i)=>v-(i?g.y:g.x)))<1.18&&pass(g.x,g.y)));
}
for(const [start,end,y]of [[.14,3.41,-4.685],[7.68,23.56,-4.685],[8.07,21.22,-2.151],[8.05,17.39,-.442],[19.61,21.21,-.442]]){
 for(let u=start;u<end;u+=.035){
   assert(!pass(...at(u,y)));rails++;
 }
}
assert(!pass(...at(w*.5,0)));
console.log({packed,walks,contacts,rails,doors:gates.length});
