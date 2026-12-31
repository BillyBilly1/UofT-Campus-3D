// Run after a full build. Approach from the public footway, test both
// sides of each tread, stop at the actual door, and try crossing the rail.
import assert from 'node:assert/strict';
import {load} from './access-audit.mjs';
import {howlandWalks} from '../src/simulation/campus/bloor-stairs.js';
const {pass,height}=load('Campus');
const pub=[[209.4,745.565],[207.17,745.565],[204.79,745.565],[203.934,746.025],8];
let checks=0;
for(const [index,[gate,start,top,door,n]]of [...howlandWalks,pub].entries()){
  const x=top[0]-start[0],y=top[1]-start[1],length=Math.hypot(x,y);
  const dx=x/length,dy=y/length;
  const startDistance=Math.hypot(...gate.map((s,j)=>s-start[j]));
  const end=(door[0]-start[0])*dx+(door[1]-start[1])*dy;
  const pt=(t,w)=>[start[0]+t*dx-w*dy,start[1]+t*dy+w*dx];
  const [z,rise,width]=n===8?[.16,.165,1.345]:[.165,.16,.835];
  for(const side of [-.367,0,.367]){
    for(let k=0;k<n;k++){
      const t=length*(k+.5)/n,p=pt(t,side);
      assert(pass(...p),'blocked tread '+[index,k,...p]);
      assert(Math.abs(height(...p)-z-(k+1)*rise)<.002,'tread height '+[index,k]);
      checks+=2;
    }
    for(let t=-startDistance-.43;t<end-.252;t+=.113){
      const p=pt(t,side);
      assert(pass(...p),'approach '+[index,...p]);checks++;
    }
    assert(!pass(...pt(end-.044,side)),'door '+index);checks++;
  }
  for(const sign of [-1,1])for(let i=0;i<n;i++){
    assert(!pass(...pt((i+.5)*length/n,sign*(width-.079))),'rail '+[index,sign,i]);checks++;
  }
}
assert(pass(204.45,745.98)&&Math.abs(height(204.45,745.98)-1.48)<.002);
assert(!pass(203.934,746.025));
checks+=2;
for(const y of [732.4,742.23,747.85,751.39]){
  assert(!pass(209.397,y),'Madison fence '+y);checks++;
}
console.log(checks+' clearances, landings, rails and tread heights on Howland and Madison');

// Exercise the gap between the kerb and each analytic stair profile.
// On Madison the crossing stays north of the obstruction by the 14 sign.
// Coming south along the pavement avoids cutting diagonally across the fence.
let approaches=0;
function path(points){
  for(let i=1;i<points.length;i++){
    const [x,y]=points[i-1],dx=points[i][0]-x,dy=points[i][1]-y;
    const n=Math.ceil(Math.hypot(dx,dy)/.073);
    for(let step=0;step<=n;step++){
      const a=x+dx*step/n,b=y+dy*step/n;
      assert(pass(a,b),'kerb to gate '+[a,b]);
      approaches++;
    }
  }
}
for(const [[x,y],[a,b]]of howlandWalks){
  const start=-280.68;
  path([[start,y+(start-x)*(b-y)/(a-x)],[x,y]]);
}
path([[217,752],[210.53,752],[210.53,745.565],pub[0]]);
console.log(approaches+' external approaches on nine Howland crossings and the Madison pavement');
