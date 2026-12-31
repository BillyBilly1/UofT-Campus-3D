import {cityFloor,cityBarrier} from '../../../src/simulation/campus/downtown/streets.js';
import {jqLocal,jqPoint,jqGrade} from '../../../src/world/campus/downtown/west/john-queen-plan.js';
let points=0,traces=0,walls=0,largest=0;
function trace(label,route){
  for(const chain of [route,route.toReversed()]){
    let h=cityFloor(...jqPoint(...chain[0]),.215);
    for(let i=1;i<chain.length;i++){
      const [a,b]=chain[i-1],[d,e]=chain[i];
      const n=Math.ceil(Math.hypot(a-d,b-e)/.021);
      for(let j=0;j<=n;j++){
        const u=a+(d-a)*j/n,t=b+(e-b)*j/n;
        const p=jqPoint(u,t),uv=jqLocal(...p),z=cityFloor(...p,h),plan=jqGrade(...p);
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
  const p=jqPoint(u,t);
  assert(cityBarrier(...p,.215),'porous '+[u,t,...p].join());
  walls++;
}
import assert from 'node:assert/strict';
for(const [l,r,t] of [[2.518,4.174,.451],[8.331,9.719,.611],[11.722,13.234,1.911],[17.976,18.764,.72],[27.382,27.603,.034],[29.678,30.298,.168]]){
 for(let i=0;i<=8;i++){
  const x=l+(r-l)*i/8;
  trace('entry',[[x,-1.357],[x,t]]);
  reject(x,t+.589);
 }
}
trace('Queen sidewalk',[[1,-1.837],[25,-1.637],[27,-1.521],[35,-1.251]]);
trace('John patio',[[-3.148,.414],[-3.105,16.477],[-1.674,18.034],[-1.166,36.558]]);
trace('court access',[[-3.108,7.531],[-.592,7.581]]);
trace('behind 244',[[16.33,38.127],[26.248,37.996],[27.279,30.124]]);
for(const p of [[20.345,-.241],[21.671,-.351],[-2.4,2.381],[15.164,.025],[28.765,-2.05]])reject(...p);
console.log({traces,points,walls,largest});

