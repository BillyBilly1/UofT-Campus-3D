// Use real geometry and survey axes, not lowerFlight(), as the oracle.
// The negative control is the original world-axes walk resolution.
import assert from 'node:assert/strict';
import { load } from './access-audit.mjs';
import { walk } from '../src/simulation/walking.js';
import { blocked } from '../src/simulation/campus/scene.js';
import { marketLots } from '../src/world/campus/spadina-link/market-perimeter.js';

const {sim, height, pass} = load('Campus');
const boxes = sim.sim.boxes;
const results = [];
const close = (a,b,e=1e-7)=>assert(Math.abs(a-b)<e, a+' vs '+b);

for(const [id,index,l,r,nose,door] of [
  [140260,8,6.538,7.868,-2.891,-.505],
  [140599,25,5.354,6.891,-3.172,-.321],
  [140285,2,1.853,4.644,-2.172,.691]
]){
  const ring=marketLots[id][1];
  const [ox,oy]=ring[index],[ex,ey]=ring[index+1];
  const length=Math.hypot(ex-ox,ey-oy);
  const u=(ex-ox)/length,v=(ey-oy)/length;
  const angle=Math.atan2(v,u)*180/Math.PI;
  const mid=(l+r)*.5;
  const pos=(s,d)=>[ox+u*s-v*d,oy+v*s+u*d];
  const local=p=>[(p.x-ox)*u+(p.y-oy)*v,(p.y-oy)*u-(p.x-ox)*v];
  let direct=0,oblique=0,legacyFails=0,worstLegacy=0,worstDrift=0;
  function push(d,side,tilt,hz,legacy=false){
    const [x,y]=pos(mid,d);
    const yaw=angle+(side===1?tilt:180-tilt);
    const p={x,y,yaw,floor:height(x,y)};
    const actor={p,keys:new Set([13]),turn(){},eye:1.655,standingEye:1.655,
      z:p.floor+1.655,bob:0,phase:0,fast:false};
    assert(pass(x,y)&&p.floor<0);
    const dx=1.68*Math.cos(yaw*Math.PI/180)/hz;
    const dy=1.68*Math.sin(yaw*Math.PI/180)/hz;
    let frames=Math.round(2.2*hz);
    for(let i=0;i<frames;i++){
      const prev={...p};
      if(legacy){
        const check=(a,b)=>!blocked(a,b,boxes,p.floor)&&Math.abs(height(a,b,p.floor)-p.floor)<=.34;
        if(check(p.x+dx,p.y))p.x+=dx;
        if(check(p.x,p.y+dy))p.y+=dy;
        p.floor=height(p.x,p.y,p.floor);
      }else walk(actor,1/hz,prev,boxes,blocked,height);
      assert(pass(p.x,p.y));
      assert(Math.abs(prev.floor-p.floor)<.181);
    }
    const [a,b]=local(p),drift=b-d;
    if(legacy){
      if(Math.abs(drift)>.03)legacyFails++;
      worstLegacy=Math.max(worstLegacy,Math.abs(drift));
      return;
    }
    assert(a>=l+.24 && a<=r-.24);
    const gap=side===1?r-a:a-l;
    assert(gap<.295+1.68/hz,'premature stop '+id+' '+gap);
    if(tilt===0){
      close(drift,0);
      worstDrift=Math.max(worstDrift,Math.abs(drift));
      direct++;
    }else{
      close(drift,frames*1.68/hz*Math.sin(tilt*Math.PI/180));
      oblique++;
    }
    return gap;
  }
  for(let d=nose+.154;d<door-.446;d+=.187){
    for(const sign of [-1,1])push(d,sign,0,60,true);
    for(const hz of [30,60,144])close(push(d,1,0,hz),push(d,-1,0,hz));
  }
  for(const tilt of [-9,-2.5,-.5,.5,2.5,9])for(const hz of [30,60,144])
    close(push((nose+door)/2,1,tilt,hz),push((nose+door)/2,-1,tilt,hz));
  if(id===140260)assert.equal(legacyFails,20,'legacy oblique rail drift not reproduced');
  results.push({id,direct,oblique,worstDrift,legacyFails,worstLegacy});
}
console.table(results);
