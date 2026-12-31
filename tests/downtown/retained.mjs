import assert from 'node:assert/strict';
import {load} from '../access-audit.mjs';
import {blocked} from '../../src/simulation/campus/scene.js';
import {retainedWall} from '../../src/simulation/campus/downtown/retained.js';
import {westPorches} from '../../src/simulation/campus/quad-west.js';
import {gardenEntry,low,nY,main} from '../../src/world/campus/downtown/blocks/hydro-plan.js';
import {streetBlocked} from '../../src/simulation/campus/downtown/street-objects.js';
const {pass,height,sim}=load('Campus');
const solid=(x,y,h)=>blocked(x,y,sim.sim.boxes,h);
for(const p of [[924.611183,-603.194362],[737.862888,-470.57979],
 [608.404861,-495.873429],[525.017517,-531.316031],[435.687036,-416.501373],
 [583.123962,-510.241265],[581.648987,-488.319665]]){
  assert(retainedWall(...p),p.toString());
  assert(solid(...p,.139),p.toString());
}
let gate=0,stair=0,garden=0;
for(const cx of [431.48,461.2]){
  for(let i=-2;i<=2;i++)for(let j=0;j<=690;j++){
    const x=cx+i*.2,y=-413-j*.01;
    assert(pass(x,y),'Cawthra gate '+[x,y]);
    gate++;
  }
}
// Test all six leaves. The central pilasters are not entrances.
for(const [f,doors] of [[westPorches.henry64,[4.942,6.772]],
 [westPorches.henry60,[1.54,10.08]],[westPorches.henry56,[4.785,6.692]]]){
  const [,centre,,run]=f.flights[0];
  for(const offset of doors)for(const side of [-.18,0,.18])for(const direction of [-1,1]){
    const end=f.x-f.front+(f.count-.5)*run,y=f.y+offset+side;
    let h;
    for(let j=0;j<=720;j++){
      const k=direction>0?j:720-j,x=f.x+.41+(end-f.x-.41)*k/720;
      const z=height(x,y,h);
      assert(!solid(x,y,h??z),'Henry doorway '+[x,y,h,z]);
      if(h!==undefined)assert(Math.abs(z-h)<.18,'Henry stair '+[x,y,h,z]);
      h=z;stair++;
    }
    const target=direction>0?f.pad:f.top;
    assert(Math.abs(h-target)<.001,'Henry sill '+[h,target,centre]);
  }
}
// Lower entrance in the Intact Centre garden. The upper rail runs
// continuously over the door. A central mullion and two pulls project
// beyond the recessed glass leaves.
for(let i=-75;i<=75;i++){
  const x=gardenEntry.x+i*.01;
  for(let j=0;j<=170;j++){
    const y=nY-1.8+j*.01;
    assert(!solid(x,y,low),'garden approach '+[x,y]);
    assert(Math.abs(height(x,y,low)-low)<.014,'garden level '+[x,y]);
    garden++;
  }
  assert(solid(x,nY+.152,low),'garden closed');
  assert(solid(x,nY+.168,main),'garden rail');
}
for(const s of [-1,1]){
  assert(streetBlocked(701.198+s*.577,-1407.286,.215));
  assert(streetBlocked(701.198,-1407.286+s*.727,.215));
  assert(!streetBlocked(701.198+s*.904,-1407.286,.215));
}
console.log({gate,stair,garden});
