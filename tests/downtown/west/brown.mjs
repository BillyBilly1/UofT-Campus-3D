// Exercise the same ground and accumulated collision used by the player.
// Ignore no extra source obstruction. Street roots, posts and survey
// buildings are deliberately included via cityBarrier.
import {strict as assert} from 'node:assert';
import {brownRows,brownSites,brownSolids,fromBrown,pairPoint,brownGrade,
  pairInBrown,backStep,brownGround,brownLot} from '../../../src/world/campus/downtown/west/brown-plan.js';
import {cityFloor,cityBarrier} from '../../../src/simulation/campus/downtown/streets.js';
let n=0,blocked=0,tests=0,steps=0,maxJump=0;
const name=['39','37','35','33','31','29'];
const xs=[5.313,6.569,15.286,16.589,25.49,26.688];
function walk(title,p,flight){
  let prev=cityFloor(...p[0],.215),rises=0;
  for(let i=1;i<p.length;i++){
    const [x,y]=p[i-1],[u,t]=p[i];
    const total=Math.ceil(Math.hypot(x-u,y-t)/.0221);
    for(let j=0;j<=total;j++){
      const X=x+(u-x)*j/total,Y=y+(t-y)*j/total;
      const h=cityFloor(X,Y,prev),delta=Math.abs(h-prev);
      const msg=title+' '+[X,Y,h,prev].map(a=>a?.toFixed(5)).join(' ');
      assert.ok(Number.isFinite(h),msg+' no ground');
      assert.ok(!cityBarrier(X,Y,h),msg+' blocked');
      assert.ok(delta<.188,msg+' jump');
      if(delta>.104){rises++;steps++;}
      maxJump=Math.max(maxJump,delta);
      n++;prev=h;
    }
  }
  if(Number.isFinite(flight))assert.equal(rises,flight,title);
  tests++;
}
function both(name,fn,path,flight){
  const p=path.map(x=>fn(...x));
  walk(name,p,flight);walk(name+' return',p.toReversed(),flight);
}
for(let [i,x]of xs.entries()){
  const [a,b,l,u,s,count,top,t]=brownRows[i>>1];
  const enter=[.476,10.456,11.181,20.811,21.852,31.381][i];
  for(let shift of [-.031,0,.031]){
    const a=enter+shift;
    both(name[i],fromBrown,[[a,-1.922],[a,-.747],[x+shift,-.747],[x+shift,.548]],count);
  }
  assert.ok(Math.abs(brownGrade(...fromBrown(x,.482))-top)<.001);
}
for(let [name,x]of [['45',4.057],['47',5.019]]){
  for(let j of [-.15,0,.15])both(name,pairPoint,[[x+j,-3.828],[x+j,.521]],9);
}
for(let x of [2.898,3.109,3.408])both('39 porch',fromBrown,[[x,19.863],[x,17.132],[2.006,17.132]],backStep[5]);
for(let x of [1.931,1.947,2.271,2.633,2.968,3.307,3.321])both('45 white wing',pairPoint,[[x,21.897],[x,20.164]],2);
both('back yard',fromBrown,[[-2.102,19.709],[8.469,19.709],[22.277,19.709],[28.811,19.709],[28.811,34.121]]);
both('below balcony',fromBrown,[[19.084,20.135],[19.011,17.707],[13.966,17.49],[13.952,20.105]]);
both('lightwell North',fromBrown,[[11.551,19.927],[11.551,10.557]]);
both('lightwell South',fromBrown,[[21.626,19.88],[21.626,10.646]]);
both('Beverley', (x,y)=>[x,y],[[510.598,-1301.28],[510.237,-1306.786],[510.189,-1312.833],[510.331,-1337.952]]);
both('Stephanie',(x,y)=>[x,y],[[510.598,-1301.28],[545.999,-1300.92]]);
both('Cayley',(x,y)=>[x,y],[[545.999,-1300.92],[545.839,-1336.118]]);
for(let p of brownSolids){
  for(let xy of p){assert.ok(cityBarrier(...xy,.215));blocked++;}
}
for(let [x,y]of brownSites){assert.ok(cityBarrier(x,y,.211));blocked++;}
console.log({n,tests,steps,blocked,maxJump,bounds:brownLot.length});
