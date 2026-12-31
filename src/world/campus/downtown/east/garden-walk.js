import { plaza, concourse } from './civic-plan.js';
import { feet, hills, peacePads, peaceStairs, flamePond, peace, shade, spirit, planting, teaching, turtlePond, canoe, memorials } from './garden-plan.js';
import { inside, closeTo, beside, within, tread, flightBlock, ring } from './navigation.js';

export const gardenSolids=[...feet.map(ring),teaching,turtlePond,ring(memorials[3])];
export const gardenStops=[
  ['灵园 · 教学屋','Spirit Garden · Teaching Lodge',1169.78,-1349.21,165,3],
  ['和平花园 · 长明火','Peace Garden · Eternal Flame',1165.16,-1282.13,242,2],
];
export function gardenGrade(x,y,previous) {
  if(!within(x,y,1152.2,-1393.3,1188.67,-1278.93))return;
  if(y< -1337.27){
    if(!inside(x,y,spirit))return;
    if(beside(x,y,...canoe,2.24,.744))return plaza+.169;
    return plaza+.095;
  }
  if(within(x,y,1173.19,-1310.31,1188.29,-1306.08)){
    for(const p of peaceStairs) {
      const t=tread(x,y,p);
      if(t)return t[0];
    }
    for(const [l,b,r,t,h] of peacePads)if(within(x,y,l,b,r,t))return h;
  }
  if(previous>3.61&&x>1188.1)return;
  if(beside(x,y,[1161.529,-1290.253],[1164.901,-1290.109],.772))return plaza+.323;
  if(beside(x,y,[1161.12,-1290.269],[1161.529,-1290.253],.78))return plaza+.207;
  if(beside(x,y,[1164.901,-1290.109],[1165.331,-1290.09],.78))return plaza+.189;
  if(inside(x,y,shade))return plaza+.115;
  if(inside(x,y,peace))return plaza+.048;
}
function pondEdge(x,y){
  // A round player must be able to turn around the northeast pool
  // corner. Square-ended capsules close the real passage by its planting.
  return turtlePond.some(([a,b],i)=>{
    const [u,t]=turtlePond[(i+1)%turtlePond.length];
    const dx=u-a,dy=t-b,k=Math.max(0,Math.min(1,((x-a)*dx+(y-b)*dy)/(dx*dx+dy*dy)));
    return (x-a-k*dx)**2+(y-b-k*dy)**2<.389**2;
  });
}
export function gardenBlocked(x,y,previous) {
  if(!within(x,y,1152.04,-1393.3,1188.86,-1278.91)||previous>4.84)return false;
  if(y< -1337.27){
    if(closeTo(x,y,teaching,.198)||pondEdge(x,y))return true;
    if(planting.some(p=>inside(x,y,p)||closeTo(x,y,p,.204)))return true;
    if(beside(x,y,...canoe,1.001,.153))return true;
    if(within(x,y,1161.91,-1368.54,1165.54,-1359.89))return true;
    const u=x-1165.24,t=y+1373.52,r=Math.hypot(u,t);
    return r>3.388&&r<4.994&&u+.469*t<.577;
  }
  if(x<1165){
    if(beside(x,y,[1161.529,-1290.253],[1164.901,-1290.109],.601,.132))return false;
    if(inside(x,y,flamePond)||closeTo(x,y,flamePond,.226))return true;
    return feet.some(q=>within(x,y,...q,.177));
  }
  if(x>1170.37&&y>-1332.64&&y<-1296.11){
    if(previous>3.61&&x>1188.36)return false;
    for(const [p] of hills)if(inside(x,y,p)||closeTo(x,y,p,.177))return true;
    for(const stair of peaceStairs)if(flightBlock(x,y,stair,previous))return true;
    if(x>=1174&&x<1188.3&&Math.abs(y+1308.19)<2.337&&Math.abs(y+1308.19)>1.809)return true;
  }
  return false;
}
