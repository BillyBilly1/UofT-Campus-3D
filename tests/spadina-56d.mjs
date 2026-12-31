import assert from 'node:assert/strict';
import {kerbDoors} from '../src/world/campus/spadina-link/market-limits.js';
import '../src/world/campus/spadina-link/plan.js';
import {load} from './access-audit.mjs';
const doors=kerbDoors.filter(e=>e.id===140609&&e.no==='56D');
assert.equal(doors.length,1);
const {x,y,nx,ny,depth}=doors[0];
// Toronto address point 14208545 is a structure entrance inside the lot.
// Constrain its station along the wall, not the depth behind the pavement.
const dx=-14.2991-x,dy=-775.9895-y;
assert(Math.abs(dx*(-ny)+dy*nx)<.002);
assert(Math.abs(dx*nx+dy*ny+4.9034)<.005);
const {pass,height,sim}=load('Campus');
const at=(u,v)=>[x-ny*u-v*nx,y+nx*u-v*ny];
// Project a player circle onto the two frame corners and each segment
// of the octagonal pull, independently of the generated walking polygon.
const radius=.24;
function expectContact(u){
  const corner=(p,v)=>Math.abs(u-p)>radius?Infinity:v-Math.sqrt(radius*radius-(u-p)**2);
  const width=1.023;
  let first=Math.min(depth-.082-radius,corner(-width/2+.046,-.049),corner(width/2-.053,-.049));
  const grip=t=>[-width/2+.343+.025*Math.cos(t),depth-.134+.025*Math.sin(t)];
  for(let i=0;i<8;i++){
    const [a,b]=grip(i*Math.PI/4),[c,d]=grip((i+1)*Math.PI/4);
    const h=Math.hypot(c-a,d-b);
    const px=u-radius*(d-b)/h;
    first=Math.min(first,corner(a,b));
    if(c>a && px>=a&&px<=c)first=Math.min(first,b+(px-a)*(d-b)/(c-a)-radius*(c-a)/h);
  }
  return first;
}
const cuts=[];
for(let j=-9;j<=9;j++){
  const u=j*.032;
  let d=-1.55;
  for(;d<.8&&pass(...at(u,d));d+=.005);
  cuts.push(+d.toFixed(3));
  const expected=expectContact(u);
  assert(d>=expected-.0015&&d<=expected+.0065,JSON.stringify({u,d,expected}));
  assert(pass(...at(u,expected-.003))&&!pass(...at(u,expected+.003)));
  assert(!pass(...at(u,depth+.088)));
}
for(const s of [-.707,.714,2.29])assert(!pass(...at(s,.06)),'flank '+s);
const [a,b]=at(0,-3.29), [u,v]=at(0,-.51);
assert(sim.land({x:a,y:b,floor:height(a,b),yaw:180,pitch:0}));
assert(sim.plan(u,v));
console.log('56D',x,y,depth,'first obstruction',Math.min(...cuts),Math.max(...cuts),'19 approaches, 3 flanks, 1 route');
