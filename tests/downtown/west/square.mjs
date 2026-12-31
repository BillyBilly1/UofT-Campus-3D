// Independent cuts at all of the residential entries, not just the curb.
import assert from 'node:assert/strict';
import {cityFloor,cityBarrier} from '../../../src/simulation/campus/downtown/streets.js';
import {sqLocal,sqPoint,sqGrade,sqCaps,arches,sqTrees} from '../../../src/world/campus/downtown/west/square-plan.js';
let points=0,traces=0,walls=0,largest=0;
function trace(label,route){
  for(const chain of [route,route.toReversed()]){
    let h=cityFloor(...sqPoint(...chain[0]),.215);
    for(let i=1;i<chain.length;i++){
      const [a,b]=chain[i-1],[d,e]=chain[i];
      const n=Math.ceil(Math.hypot(a-d,b-e)/.021);
      for(let j=0;j<=n;j++){
        const u=a+(d-a)*j/n,t=b+(e-b)*j/n;
        const p=sqPoint(u,t),uv=sqLocal(...p),z=cityFloor(...p,h),plan=sqGrade(...p);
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
  const p=sqPoint(u,t);
  assert(cityBarrier(...p,.215),'porous '+[u,t,...p].join());
  walls++;
}
for(const [id,x,y,depth] of [['21',-21.288,.104,.522],['23',-22.715,.901,1.332],
 ['11A',.792,.235,.57],['11',6.559,.241,.719],['9',8.439,.25,.68]]){
  for(let i=-3;i<=3;i++){
    const u=x+i*.055;
    trace('House '+id,[[u,-1.948],[u,y]]);
    reject(u,depth);
  }
}
// Negative checks at the projecting shared electric meters and
// entrance lights. The covered central step remains accessible.
for(const p of [[-22.134,.213],[-21.948,.191],[-22.296,.394],[-25.331,.205]])reject(...p);
for(const {id,a,b,back,l,r} of arches){
  for(let i=-4;i<=4;i++){
    const x=(a+b)/2+i*.076;
    trace('Porch '+id,[[x,-1.956],[x,back-.447]]);
    reject(x,back);
  }
  reject(l+.119,.329);reject(r-.343,.134);
}
trace('Front walk',[[-25.803,-2.606],[-17.421,-2.511],[-6.63,-2.386],[15.713,-2.592]]);
for(const p of [[662.364,-1355.086],[662.674,-1375.409]])reject(...sqLocal(...p));
trace('South lane',[[16.793,-.911],[16.876,13.591],[16.876,14.911]]);
trace('Service lane',[[16.425,14.973],[8,14.983],[1,15.015],[-5,15.102]]);
for(const tree of sqTrees)reject(...tree);
assert.equal(sqCaps.length,12);
console.log({traces,points,walls,largest});
