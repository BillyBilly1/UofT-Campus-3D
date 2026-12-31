// Test station and approach independently of which shop name is current.
import assert from 'node:assert/strict';
import {beverleyDoors} from '../src/world/campus/spadina-link/beverley-plan.js';
import {kerbDoors} from '../src/world/campus/spadina-link/market-limits.js';
import '../src/world/campus/spadina-link/plan.js';
import {load} from './access-audit.mjs';
const {pass,height,sim}=load('Campus');
const shop=kerbDoors.find(e=>e.id===140609 && e.no==='56B');
const house=beverleyDoors.find(e=>e.id===140947 && e.no==='44');
assert(shop && house);
assert(Math.abs((-14.2734-shop.x)*(-shop.ny)+(-779.2604-shop.y)*shop.nx)<.002);
const door44=house.at(house.s,0);
// Land 789311 associates the house with 5453003. Check the whole
// opening inside the parcel rather than assuming its centroid is a door.
for(const v of [0,1,2,3,4,5,6])for(const edge of [house.l,house.r]){
  const [x,y]=house.at(edge,v);
  assert(x>556.1469&&x<561.5761&&y>-844.9873&&y< -816.066);
}
for(const [name,at,depth,width] of [
 ['56B',(u,v)=>[shop.x-shop.ny*u-shop.nx*v,shop.y+shop.nx*u-shop.ny*v],shop.depth,1.02],
 ['44',(u,v)=>house.at(house.s+u,v),house.d,house.width],
]){
  const cuts=[];
  for(let j=-6;j<=6;j++){
    const u=j*.031;
    let v=-3.33;
    for(;v<depth+.2&&pass(...at(u,v));v+=.004);
    cuts.push(+v.toFixed(3));
    assert(v>depth-.43&&v<depth-.18,JSON.stringify({name,u,v}));
    assert(!pass(...at(u,depth+.06)));
  }
  for(const sign of [-1,1])assert(!pass(...at(sign*(width*.5+.19),.081)));
  const [x,y]=at(0,-3.57);
  assert(sim.land({x,y,floor:height(x,y),yaw:90,pitch:0}));
  assert(sim.plan(...at(0,-.527)),name);
  console.log(name,at(0,0),cuts);
}
const levels=new Set();
for(let i=0;i<300;i++){
 const p=house.at(house.s,-.231-i*.009);
 assert(pass(...p));
 levels.add(+height(...p).toFixed(3));
}
assert(levels.has(.446)&&levels.has(.294));
console.log('44 steps',Array.from(levels));
