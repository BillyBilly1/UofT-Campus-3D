// Ground-floor walking route. Never use a punched hole through the opposite
// street wall as evidence of a door or a valid floor.
import assert from 'node:assert/strict';
import {annexWall} from '../src/simulation/campus/annex.js';
import {linkFloor} from '../src/simulation/spadina-corridor.js';
import {sweep} from '../src/simulation/barriers.js';
import {linkEntries} from '../src/world/campus/spadina-link/plan.js';
import {columns,cores,ramp} from '../src/world/campus/spadina-link/parking-plan.js';
import {load} from './access-audit.mjs';

const {pass,height,sim}=load('Campus');
const path=[[51.6,-790],[51.6,-768],[45.53,-765.51],[45.56,-729],[77.63,-729],[77.63,-716.81]];
let samples=0;
for(const offset of [-.48,-.24,0,.24,.48]){
  let previous;
  for(let j=1;j<path.length;j++){
    const [a,b]=path[j-1],[u,v]=path[j],n=Math.ceil(Math.hypot(u-a,v-b)/.019);
    for(let i=0;i<=n;i++){
      const x=a+(u-a)*i/n+offset,y=b+(v-b)*i/n+offset;
      assert(!annexWall(x,y),'obstacle '+x+' '+y);
      const h=linkFloor(x,y);
      assert(Number.isFinite(h)&&Math.abs(h-.145)<.03,'missing support');
      assert(pass(x,y),'world obstruction '+x+' '+y);
      assert(Math.abs(height(x,y)-h)<.02,'grade '+x+' '+y);
      if(previous)assert(!sweep(previous,{x,y},sim.sim.boxes),'blocked segment');
      previous={x,y};samples++;
    }
  }
}
for(const [x,y] of columns)assert(!pass(x,y),'missing column '+x+' '+y);
for(const [x,y,u,t] of [...cores,ramp])assert(!pass((x+u)/2,(y+t)/2));
const doors=linkEntries.filter(e=>e.id===141141&&e.no==='433');
assert.equal(doors.length,3);
for(const [j,{x,y}] of doors.entries()){
  const d=[.946,.102,.104][j]+.705;
  for(const offset of [-.047,0,.047]){
    assert(pass(x+d-.37,y+offset),'433 approach '+j);
    assert(!pass(x+d+.11,y+offset),'433 pass through '+j);
  }
}
console.log('Garage samples',samples,'columns',columns.length,'433 doors',doors.length);
