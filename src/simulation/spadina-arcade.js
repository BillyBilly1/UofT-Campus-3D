// 2025 Toronto massing OID 140793, edge 4. The April street views
// establish the stacked storefronts, front rail and opposing slips.
// Step counts, landing depth and interior partitions are estimates.
// u is north along the front, d is west into the recess.
import {east,north} from './spadina-origin.js';
const x=-24.13,y=-481.12;
const w=Math.hypot(.13,27.12),u=.13/w,v=27.12/w;
export const arcadePoint=(s,d)=>[x+s*u-d*v,y+s*v+d*u];
const globalPoint=(s,d)=>[x+east+s*u-d*v,y+north+s*v+d*u];
const street=.14,edge=.946;
export const upper=street+7*.169,lower=street-8*.174;
export const arcadeBounds=[w*.44,w*.619,w*.813,w];
const [a,b,c,r]=arcadeBounds;
const down=(l,r)=>({l,r,count:8,rise:-.174,run:.271,nose:-1.593,depth:1.871});
const up=(l,r)=>({l,r,count:7,rise:.169,run:.279,nose:-.262,depth:2.643});
export const arcadeSteps=[
  down(a+.287,a+1.762),up(b-1.882,b-.218),
  down(c+.224,c+1.774),up(r-1.936,r-.213)
];
// A single cut avoids narrow slivers of pavement between contiguous
// cellar voids. The side and back walls meet the bottom of the slab.
export const arcadeCut=[globalPoint(a+.034,edge),globalPoint(r-.046,edge),
  globalPoint(r-.046,7.837),globalPoint(a+.034,7.837)];
export const arcadeFlights=arcadeSteps.filter(s=>s.rise<0)
  .flatMap(s=>[[s,x+east,y+north,u,v],[s,x,y,u,v]]);
export const arcadeCuts=[arcadeCut,...arcadeSteps.filter(f=>f.rise<0).map(({l,r,nose})=>[
  globalPoint(l,nose),globalPoint(r,nose),globalPoint(r,edge),globalPoint(l,edge)])];
// Compare with the endpoints as actually stored in the float32 mesh.
const breakLines=arcadeSteps.map(f=>Array.from({length:f.count},(_,i)=>{
  const d=f.nose+i*f.run;
  const [x,y]=arcadePoint(f.l,d).map(Math.fround);
  const [a,b]=arcadePoint(f.r,d).map(Math.fround);
  return [x,y,a-x,b-y];
}));
export function arcadeHeight(px,py){
  const dx=px-x,dy=py-y;
  const s=dx*u+dy*v,d=dy*u-dx*v;
  if(s<a||s>r||d< -1.608||d>7.837)return;
  for(let j=0;j<arcadeSteps.length;j++){
    const f=arcadeSteps[j];
    if(s<f.l||s>f.r)continue;
    for(let i=f.count-1;i>=0;i--){
      const [a,b,h,k]=breakLines[j][i];
      if(h*(py-b)>=k*(px-a))return street+f.rise*(i+1);
    }
    return street;
  }
  if(d>=edge)return lower;
}
