
// 1921 George Reid building faces west, the projecting three-bay block
// faces south. The semicircular entry belongs on the short west end.
import {reidPlan} from './sharp-plan.js';
export const reidDoors=[
  {o:reidPlan[7],a:[.01099,-.9999396],cx:6.329,pad:2.344,n:6,w:1.519},
  {o:reidPlan[0],a:[.999935,.011389],cx:7.154,pad:1.361,n:6,w:.914},
];
const at=({o,a},x,y)=>[o[0]+x*a[0]-y*a[1],o[1]+x*a[1]+y*a[0]];
export const entryColumns=Array.from({length:4},(_,i)=>{
  const t=[-.918,-.734,-.266,-.082][i]*Math.PI;
  return [6.329+2.197*Math.cos(t),2.197*Math.sin(t)];
});
export const reidSolids=[
  ...entryColumns.map(([x,y])=>[[-.177,-.17],[.187,-.166],[.189,.179],[-.18,.181]].map(([a,b])=>at(reidDoors[0],x+a,y+b))),
  ...reidDoors.flatMap(d=>[-d.w,d.w].map(u=>{
    const r=d.cx+u;
    return [[r-.056,-d.pad-d.n*.327-.18],[r+.061,-d.pad-d.n*.327-.18],[r+.061,-.038],[r-.056,-.04]].map(([a,b])=>at(d,a,b));
  })),
];
export function reidGrade(x,y) {
  if(x<605||x>623||y< -1086||y> -1068)return;
  for(const {o,a,cx,pad,n,w} of reidDoors){
    const i=x-o[0],j=y-o[1],s=i*a[0]+j*a[1]-cx,t=j*a[0]-i*a[1];
    if(t>.22||Math.abs(s)>2.59)continue;
    if(pad>2&&Math.hypot(s,t)<2.542)return 1.245;
    if(Math.abs(s)<=w&&t>= -pad-n*.327)return 1.245-.172*Math.max(0,Math.floor((-pad-t)/.327));
  }
}
