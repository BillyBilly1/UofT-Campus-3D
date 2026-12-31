import {load} from './access-audit.mjs';
import {rowDoors} from '../src/world/chinatown/spadina-south/market-row-site.js';
import {east,north} from '../src/simulation/spadina-origin.js';
const f=rowDoors[141];const path=[];
for(const zone of ['Campus','Chinatown']){
 const {pass,height,sim}=load(zone),o=+(zone==='Campus'), stops=[],blocks=[],errors=[];let count=0;
 for(let j=-40;j<=40;j++){
  let prev=-1;
  for(let i=-360;i<=0;i++) {
   const u=j*.01,v=i*.005,x=f.ax+f.c*u-f.s*v+east*o,y=f.ay+f.s*u+f.c*v+north*o;
   const h=height(x,y),goal=.145+.15*([-.746,-1.023,-1.3].filter(k=>v>=k-.0001).length);
   if(!pass(x,y))blocks.push({u,v,x,y});
   if(Math.abs(h-goal)>.001)errors.push({u,v,h,goal});
   if(!j&&Math.abs(h-prev)>.002)stops.push([u,v,h]);prev=h;count++;
  }
 }
 const centerStops=Array.from({length:17},(_,j)=>({u:(j-8)*.05,v:blocks.find(b=>Math.abs(b.u-(j-8)*.05)<.0001)?.v??'further'})); const pos=[f.ax-2.8+east*o,f.ay+north*o], goal=[f.ax-.41+east*o,f.ay+north*o],landed=sim.land({x:pos[0],y:pos[1],floor:height(...pos),yaw:0,pitch:0});
 let routed;try{routed=!!sim.plan(...goal)}catch(e){routed=e.message}
 path.push({zone,landed,routed,centerStops,count,stops,centralApproach:{width:.5,endToWall:.12,blocked:blocks.filter(b=>Math.abs(b.u)<=.25&&b.v<=-.12).length},closedCentre:!pass(f.x+.01+east*o,f.y+north*o),blocks:blocks.length,errors:errors.length,first:[blocks[0],errors[0]]});
}
console.log(JSON.stringify({f,path},null,1))
