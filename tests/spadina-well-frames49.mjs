import {load} from './access-audit.mjs';
import {marketLots} from '../src/world/campus/spadina-link/market-perimeter.js';
import assert from 'node:assert/strict';
// Full controller, including 33.34 ms subdivision and the 150 ms frame clamp.
let errors=0,all=0;
const {sim,height,pass}=load('Campus');
const p=sim.player.p;
for(const [id,n,l,r,nose,end]of [[140260,8,6.538,7.868,-2.891,-.505],[140599,25,5.354,6.891,-3.172,-.321],[140285,2,1.853,4.644,-2.172,.691]]){
 const ring=marketLots[id][1], [a,b]=ring[n],[s,t]=ring[n+1],h=Math.atan2(t-b,s-a),u=Math.cos(h),v=Math.sin(h);
 for(const hz of [6,8,9,10,11,12,15,17.5,18,18.5,21,24,30,32,35,36,37,38,60,120,144])for(const fast of [true,false]){
   let bad=0,position=[],count=0,lo=1e3,hi=-1;
   for(const offset of [.001,.004,.102,.22,.228,.31])for(const x of [l+.322,(l+r)/2,r-.322]){
     const ahead=nose-offset;
     for(const sign of [1,-1]){
       const dir=sign*90+h*180/Math.PI,init=sign>0?ahead:end-.44;
       Object.assign(p,{x:a+x*u-init*v,y:b+x*v+init*u,yaw:dir,pitch:0});
       p.floor=height(p.x,p.y);
       assert(pass(p.x,p.y));
       let d=init,stationary=0;
       for(let frame=0;frame<Math.ceil(hz*3);frame++){
         let previous=d;
         sim.step(1/hz,fast?257:1,true);
         d=(p.y-b)*u-(p.x-a)*v;
         if(sign===-1&&d<nose-.001)break;
         if(Math.abs(previous-d)<1e-9)stationary++;else stationary=0;
         if(stationary>=3)break;
       }
       all++; count++;
       if(!pass(p.x,p.y)||(sign>0?(p.floor> -1||d>end-.22):(p.floor<.1||d>nose-.001))){
         errors++;bad++;
         if(position.length<2)position.push([sign,init,d,x,p.floor]);
       }
       if(sign>0){lo=Math.min(lo,d);hi=Math.max(hi,d);}
     }
   }
   if(bad)console.log(id,hz,fast,bad,JSON.stringify(position));
 }
}
console.log({all,errors});
assert.equal(errors,0);
