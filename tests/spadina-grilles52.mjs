// The barrier must meet a door or a window before reaching a new
// guard. Check both the room geometry and the navigation surfaces.
import {load} from './access-audit.mjs';
import {scene} from '../src/engine/geometry/context.js';
import {baysByWall,linkEntries} from '../src/world/campus/spadina-link/plan.js';
import {shopGuards} from '../src/world/campus/spadina-link/security-grilles.js';
import {sites} from '../src/world/campus/spadina-link/survey.js';
import {annexWall} from '../src/simulation/campus/annex.js';
import assert from 'node:assert/strict';
scene.currentCity={lights:[]};
const {pass}=load('Campus');
let checks=0,faces=0;
for(const [id,number]of [[140654,'352'],[140654,'356'],[140652,'366–366A'],[140652,'362']]){
 const q=baysByWall.get(id+'/2').find(q=>q.no===number);
 const [[x,y],[u,v]]=sites[id][1].slice(2,4),w=Math.hypot(u-x,v-y),a=(u-x)/w,b=(v-y)/w;
 const at=(s,d)=>[x+a*s-b*d,y+b*s+a*d];
 const i0=scene.v.length;
 shopGuards(q,3.062);
 const each=new Map();
 for(let i=i0;i<scene.v.length;i+=3){
   const [p,t,r]=[0,1,2].map(j=>scene.v.at(i+j).p);
   assert(t.sub(p).cross(r.sub(p)).len()>1e-10);
   if(Math.min(p.y,t.y,r.y)<0||Math.min(p.z,t.z,r.z)>2.42){assert(Math.min(p.z,t.z,r.z)>2.3);continue;}
   const mid=(p.x+t.x+r.x)/3,c=q.cells.find(c=>mid>=c.a&&mid<=c.b);
   assert(c,JSON.stringify([p,t,r].map(({x,y,z})=>[x,y,z])));
   for(const point of [p,t,r]){
     assert(point.x>=c.a&&point.x<=c.b);
     assert(point.y>=(c.depth?c.depth-.001:.036));
   }
   each.set(c,(each.get(c)||0)+1);faces++;
 }
 for(const c of q.cells){
   if(number!=='356'||c===q.cells[0])assert(each.get(c)>60);
   const centre=(c.a+c.b)/2;
   if(!c.depth)continue;
   const [X,Y]=at(centre,-.705);
   assert(linkEntries.some(p=>p.no===number&&Math.hypot(p.x-X,p.y-Y)<.001));
   for(const shift of [-.16,-.08,0,.08,.16]){
     for(let j=0;j<181;j++){
       const [px,py]=at(centre+shift,-1.54+j/180*(1.54+c.depth-.46));
       assert(pass(px,py)&&!annexWall(px,py));checks++;
     }
     const [px,py]=at(centre+shift,c.depth-.178);
     assert(!pass(px,py)&&annexWall(px,py));checks++;
   }
 }
}
console.log({checks,faces});
