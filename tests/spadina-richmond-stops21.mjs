// Richmond, District Lofts. The eight door leaves are further in than the
// neighbouring shop windows. Project into the Campus walking frame without
// reusing shop-sills or the point list from the collision builder.
import assert from 'node:assert/strict';
import {load} from './access-audit.mjs';
import {bodyRadius} from '../src/simulation/barriers.js';
import {east,north} from '../src/simulation/spadina-origin.js';
import {edgeLots} from '../src/world/chinatown/spadina-south/edge-plan.js';
import {districtUnits} from '../src/world/chinatown/spadina-south/district-plan.js';
const {pass}=load('Campus');
const [,,lots]=edgeLots.find(([id])=>id===136986);
const [x,y]=lots[2],[a,b]=lots[3],length=Math.hypot(a-x,b-y);
const c=(a-x)/length,s=(b-y)/length;
const failures=[];
let count=0;
assert.equal(districtUnits.length,8);
for(const [id,l,r,u,w,plane] of districtUnits){
 const at=(along,d)=>pass(east+x+along*c-d*s,north+y+along*s+d*c);
 const door=plane+.419;
 // The lobby has a 65 mm bar, the retail doors have a 64 mm rail.
 const stop=door-bodyRadius-(id===0?.065:.064);
 const z=[];
 for(const dx of [-.129,0,.108]){
   if(!at(u+dx,stop-.002)||at(u+dx,stop+.002))z.push(['stop',dx]);
   count++;
 }
 // Every point behind the door must reject map teleportation.
 for(let j=-9;j<=9;j++){
   const along=u+(w/2-bodyRadius)*j/9;
   for(const d of [.43,.91,1.67,2.53]){
     if(at(along,door+d))z.push(['interior',along,d]);
     count++;
   }
 }
 if(z.length)failures.push({id,defects:z.length,examples:z.slice(0,5)});
}
assert.deepEqual(failures,[]);
console.log('District Lofts 8 doors, '+count+' checks including 608 indoor targets.');
