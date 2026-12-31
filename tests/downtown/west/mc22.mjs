// 22 McCaul. Test thresholds, terraces, drive, all sidewalls and the north walk.
import assert from 'node:assert/strict';
import {cityFloor,cityBarrier} from '../../../src/simulation/campus/downtown/streets.js';
import {apt22Local,apt22Point,grade22,court22,livingColumns} from '../../../src/world/campus/downtown/west/mc22-plan.js';
let points=0,traces=0,walls=0,largest=0;
function trace(label,route){
  for(const chain of [route,route.toReversed()]){
    let h=cityFloor(...apt22Point(...chain[0]),.215);
    for(let i=1;i<chain.length;i++){
      const [a,b]=chain[i-1],[d,e]=chain[i];
      const n=Math.ceil(Math.hypot(a-d,b-e)/.021);
      for(let j=0;j<=n;j++){
        const u=a+(d-a)*j/n,t=b+(e-b)*j/n;
        const p=apt22Point(u,t),uv=apt22Local(...p),z=cityFloor(...p,h),plan=grade22(...p);
        assert(Math.hypot(u-uv[0],t-uv[1])<1e-7);
        const msg=label+' '+[u,t,...p,h,z].map(g=>g.toFixed(5)).join(' ');
        assert(!cityBarrier(...p,h)&&!cityBarrier(...p,z),msg+' blocked');
        assert(plan===undefined||Math.abs(plan-z)<.0001,msg+' surface');
        const diff=Math.abs(z-h);
        assert(diff<.179,msg+' step');
        largest=Math.max(largest,diff);
        points++;h=z;
      }
    }
    traces++;
  }
}
function reject(u,t){
  const p=apt22Point(u,t);
  assert(cityBarrier(...p,.215),'porous '+[u,t,...p].join());
  walls++;
}
for(const [i,s] of court22.entries()){
 const {l,r,d,a,b}=s;
 for(let j=0;j<=10;j++){
  const u=(a+b)*.5+.067*(j-5);
  const end=i?d-.362:-3.381;
  trace('entry '+i,[[u,-5.263],[u,end]]);
  reject(u,i?d+.061:-3.013);
 }
 if(r-b>1.1)reject(b+.817,s.t);
}
for(let i=0;i<24;i++){
  const u=7.541+i*.211;
  trace('garage',[[u,-5.311],[u,.443]]);
  reject(u,.784);
}
for(let i=0;i<5;i++){
  const u=46.931+.157*i;
  trace('lobby',[[u,-5.181],[u,-1.057]]);
  reject(u,-.566);
}
for(const [x,y]of livingColumns)reject(x,y);
for(const t of [-5.533,-5.612])trace('East walk',[[-.182,t],[25.943,t],[45.67,t]]);
trace('North',[[59.058,-1.672],[59.015,17.723],[59.086,30.715]]);
trace('Garden',[[37.429,25.224],[33.871,22.385],[16.431,22.976]]);
console.log({traces,points,walls,largest});
