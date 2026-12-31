import { linkFloor } from './yonge-thresholds.js';
import { courts } from '../../../world/campus/downtown/streets/courts.js';
import { DistrictIndex } from './spatial.js';
import { ramps } from '../../../world/campus/downtown/streets/ramps.js';
import { decks } from '../../../world/campus/downtown/streets/decks.js';

import { beverleyLaneZ } from '../../../world/campus/downtown/streets/lane-profile.js';
import { approaches } from '../../../world/campus/downtown/streets/approaches.js';

// Street_rises.py cuts the same start, finish, shoulders and diagonals
// into the visible surfaces. A shoulder outside the kerbs keeps a narrow
// change in road grade from affecting the whole neighbouring courtyard.
export function roadZ(x,y) {
  if(x>=600||y> -581)return .105;
  let z=1;
  for(let i=0;i<approaches.length;i++){
    const a=approaches[i],t=a[0]?y:x;
    const end=Math.max(0,a[1]-t,t-a[2]);
    if(end>=a[6])continue;
    const c=t<=a[1]?a[3]:t>=a[2]?a[4]:
      a[3]+(a[4]-a[3])*(t-a[1])/(a[2]-a[1]);
    const side=Math.abs((a[0]?x:y)-c)-a[5];
    if(side>=a[7])continue;
    z=Math.min(z,Math.max(end/a[6],side/a[7]));
    if(z===0)break;
  }
  return .105*z;
}
const flat = {
  asphalt:.105,lane:.116,drive:.132,parking:.125,yard:.136,slab:.217,walk:.215,
  courtBrick:.198,courtStone:.198,path:.198,lawn:.177,bed:.216,court:.183,verge:.204,paving:.139
};
const aprons = new DistrictIndex();
for (const r of ramps) {
  const [x,y]=r;
  aprons.put(x-3.1,y-3.1,x+3.1,y+3.1,r);
}
export function curbFall(x,y) {
  let f=0;
  for (const [a,b,u,v,drive] of aprons.near(x,y)) {
    const p=x-a,q=y-b;
    const out=p*u+q*v;
    if(out< -1.1 || out>1.85)continue;
    const tangent=Math.abs(q*u-p*v);
    const slope=Math.min(1,(out+1.1)/.61,(1.82-out)/1.61,((drive?2.35:1.86)-tangent)/.72);
    f=Math.max(f,slope);
  }
  return f;
}
export function finishZ(type,x,y) {
  if(type==='courtFoot')return .19;
  if(type==='courtSlope')return .217-.027*(x-1010.04)/6.51;
  const road=roadZ(x,y);
  if(type==='asphalt')return road;
  if(type==='lane'){
    if(x>=468&&x<=491.8111&&y>=-916&&y<=-907){
      const gutter=beverleyLaneZ(x,y);
      if(gutter!==undefined)return gutter;
    }
    return road+.011;
  }
  const z=flat[type]-(.105-road)*.67;
  if(type==='walk' || type==='verge' || type==='slab' || type==='path') {
    const a=curbFall(x,y);
    return z+(road+.016-z)*a;
  }
  return z;
}
let index;
function layers(){
  const grid=new DistrictIndex();
  for(const [k,g] of decks)grid.polygon(g,k);
  return grid;
}
export function fabric(x,y) {
  if(x<298 || x>1591 || y< -1579 || y> -424.37)return;
  return (index??=layers()).at(x,y);
}
export function streetSurface(x,y) {
  const gallery=linkFloor(x,y);
  if(gallery!==undefined)return gallery;
  const kind=fabric(x,y);
  if(kind)return finishZ(kind,x,y);
  if((x>300.9&&x<=415.3&&y>=-1391.49&&y< -1160)||
     (x>=410.11&&x<=455.869&&y>=-734.735&&y<=-699.27)||
     (x>=542.272&&x<=570.181&&y>=-918.441&&y<=-881.936)){
    let ground;
    for(const [l,b,r,t,z] of courts){
      if(x>=l&&x<=r&&y>=b&&y<=t&&(ground==null||z>ground))ground=z;
    }
    return ground;
  }
}
