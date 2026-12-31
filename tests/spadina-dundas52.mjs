// Test the installed controller, raster and precise contacts. Probe
// independent positions, not the constructor's own threshold records.
// Run against both completed districts, or pass a single district name.
import assert from 'node:assert/strict';
import {load} from './access-audit.mjs';
import {east,north} from '../src/simulation/spadina-origin.js';
import {vintageDoors} from '../src/simulation/kensington-heritage.js';
const zones=process.argv.length>2?process.argv.slice(2):['Chinatown','Campus'];
const straight=(x,y,start,z,count)=>({x,y,length:y-start,z,c:1,s:0,count});
const shop=(u,z,d=.544,extra=.67)=>{
  const span=Math.hypot(11.84,.16),c=11.84/span,s=.16/span;
  return {x:-122.52+c*u-s*d,y:2.636+s*u+c*d,z,c,s,length:d+extra,count:z>.2?2:0};
};
const doors={
  '476':straight(96.44,7.161,3.91,1.242,7),
  '478 below':straight(88.49,8.362,3.458,-1.41,10),
  '478 above':straight(90.018,6.694,3.458,.93,5),
  '546':shop(7.531,.397,.683,1.54),
  '548 east':shop(5.885,.145),
  '548':shop(4.233,.145),
  '548A':shop(1.0435,.145),
};
for(const [no,entry] of Object.entries(vintageDoors)){
  const {d,pad,n,tread}=entry;
  doors[no+' Kensington']={...entry,length:d+pad+Math.max(0,n-1)*tread+.67,count:n};
}
for(const zone of zones){
  assert.ok(['Campus','Chinatown'].includes(zone));
  const {sim,pass,height}=load(zone);
  const ex=zone==='Campus'?east:0,ey=zone==='Campus'?north:0;
  const issues=[];
  let attempts=0,usable=0,routes=0;
  for(const [name,{x,y,c,s,z,length,count}] of Object.entries(doors)){
    const point=(a,off=0)=>[x+ex+s*a+c*off,y+ey-c*a+s*off];
    const [u,v]=point(length);
    if(!sim.land({x:u,y:v,floor:height(u,v),yaw:90,pitch:0})||!sim.plan(...point(.55))){
      issues.push({name,route:false});
    }else routes++;
    const stops=[];
    for(const off of [0,-.13,.13,-.222,.222]){
      let last,stop,grade=0,steps=0,reopen=0;
      for(let j=Math.ceil(length/.004);j>=-22;j--){
        const a=j*.004,p=point(a,off);
        attempts++;
        if(!pass(...p)){stop??=a;continue;}
        if(stop!==undefined)reopen++;
        const h=height(...p);
        if(last!==undefined){
          const d=h-last;
          grade=Math.max(grade,Math.abs(d));
          if(Math.abs(d)>.07)steps+=Math.sign(d);
        }
        last=h;usable++;
      }
      stops.push(stop);
      if(!(stop>.15&&stop<.57&&reopen===0&&Math.abs(last-z)<.012&&
         grade<.18&&steps===Math.sign(z)*count&&!pass(...point(0,off))))
        issues.push({name,off,stop,last,grade,reopen,steps});
    }
    console.log(zone,name,stops.map(d=>d?.toFixed(3)).join(' '));
  }
  // Tree trunks, the separating pier and the closed doors must stay
  // solid. A straight bypass beside the garden is independently open.
  for(const [x,y] of [[194.996,65.338],[199.769,64.542],[89.197,4.748],[89.197,5.851],
      [88.49,8.362],[90.018,6.694],[96.44,7.161],[85.992,3.948]]){
    if(pass(x+ex,y+ey))issues.push({x,y,walkedThrough:true});
  }
  for(let i=0;i<700;i++)for(const x of [201.941,202.131,202.432]){
    if(!pass(x+ex,62.19+i*.01+ey))issues.push({x,i,detour:false});
  }
  console.log({zone,attempts,usable,routes,issues:issues.length});
  assert.deepEqual(issues.slice(0,15),[]);
}
