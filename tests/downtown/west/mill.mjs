// 14 McCaul. Two recessed gates and the fire escape over the alley.
import assert from 'node:assert/strict';
import {cityFloor,cityBarrier} from '../../../src/simulation/campus/downtown/streets.js';
import {millLocal,millPoint,millGrade,millChecks} from '../../../src/world/campus/downtown/west/mill-plan.js';
let points=0,traces=0,walls=0,largest=0;
function trace(label,route){
  for(const chain of [route,route.toReversed()]){
    let h=cityFloor(...millPoint(...chain[0]),.215);
    for(let i=1;i<chain.length;i++){
      const [a,b]=chain[i-1],[d,e]=chain[i];
      const n=Math.ceil(Math.hypot(a-d,b-e)/.021);
      for(let j=0;j<=n;j++){
        const u=a+(d-a)*j/n,t=b+(e-b)*j/n;
        const p=millPoint(u,t),uv=millLocal(...p),z=cityFloor(...p,h),plan=millGrade(...p);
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
  const p=millPoint(u,t);
  assert(cityBarrier(...p,.215),'porous '+[u,t,...p].join());
  walls++;
}
for(const [l,r,t] of millChecks)for(let i=0;i<17;i++){
 const u=l+(r-l)*i/16;
 trace('gate',[[u,-1.31],[u,t]]);
 reject(u,t+.421);
}
for(const t of [-1.159,-1.236])trace('front',[[.115,t],[20.872,t],[21.467,-.727],[23.537,-.731],[24.043,t],[32.863,t]]);
for(const t of [17.819,18.322])trace('escape',[[6.366,t],[15.201,t]]);
trace('lane',[[7.231,18.894],[-1.952,18.817],[-2.614,14.664],[-2.512,.124]]);
for(let i=0;i<9;i++)reject(5.044+i*2.774,16.54);
for(const [x,y] of [[698.757,-1370.684],[698.727,-1374.821],[698.667,-1380.953],[698.62,-1390.129]])reject(...millLocal(x,y));
console.log({traces,points,walls,largest});
