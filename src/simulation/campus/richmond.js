import {richmond} from './richmond-survey.js';
const grades={island:.228,band:.228,mortar:.228,soil:.228,curb:.192,walk:.192};
export function richmondHeight(kind,y,x){
  const d=Math.max(0,Math.min(1,(-1540-y)/3));
  const arm=Math.max(0,(950.1-x)/11.1,(x-990.3)/11.7);
  return grades[kind]??(.105+.004*d+.007*(1-d)*arm);
}
function contains(ring,x,y){
  let p=ring.at(-1),inside=false;
  for(const q of ring){
    if((p[1]>y)!==(q[1]>y)&&x<p[0]+(q[0]-p[0])*(y-p[1])/(q[1]-p[1]))inside=!inside;
    p=q;
  }
  return inside;
}
const buckets=new Map();
for(const [kind,rings] of richmond.layers){
  const ys=rings[0].map(p=>p[1]);
  for(let k=Math.floor(Math.min(...ys)*.25);k<=Math.floor(Math.max(...ys)*.25);k++){
    if(!buckets.has(k))buckets.set(k,[]);
    buckets.get(k).push([kind,rings]);
  }
}
export function richmondGrade(x,y) {
  const [l,b,r,t]=richmond.limits;
  if(x<l||y<b||x>r||y>=t)return;
  for(const [kind,rings] of buckets.get(Math.floor(y*.25))??[]){
    if(contains(rings[0],x,y)&&!rings.slice(1).some(p=>contains(p,x,y)))return richmondHeight(kind,y,x);
  }
}
