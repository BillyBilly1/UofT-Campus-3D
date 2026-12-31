// El Rey, main arch. The fourth leaf after the one facing north grazes
// the right-hand approach above the pot, before the frame or the handle.
// The final stop at those solids cannot detect a missed tip in mid-step.
import assert from 'node:assert/strict';
import {load} from './access-audit.mjs';
import {sweep,bodyRadius} from '../src/simulation/barriers.js';

const angle=4*2.4;
const tipU=.948+.302*Math.cos(angle),tipV=.384-.317*Math.sin(angle);
const nx=.999936664,ny=.011254698;
for(const zone of ['Campus','Chinatown']){
  const {pass,sim}=load(zone);
  const x0=-13.9984794-(zone==='Campus'?0:152.17);
  const y0=-941.7543291+(zone==='Campus'?0:961.01);
  const p=(u,n)=>({x:x0-ny*u+nx*n,y:y0+nx*u+ny*n});
  const free=(u,n)=>{const {x,y}=p(u,n);return pass(x,y)};
  const boxes=sim.sim.boxes;
  const tip=p(tipU,tipV);
  const nearby=boxes.filter(b=>b.left<tip.x+1&&b.right>tip.x-1&&b.top>tip.y-1&&b.bottom<tip.y+1);
  let paths=0;
  for(let j=0;j<=24;j++){
    const u=.4115+j*.0005;
    const hit=tipV+Math.sqrt(bodyRadius**2-(tipU-u)**2);
    assert(free(u,hit+.003),zone+' blocked before leaf '+u);
    assert(!free(u,hit-.003),zone+' passes leaf '+u);
    const a=p(u,.61),b=p(u,.222);
    assert(free(u,.61)&&free(u,.222));
    assert(sweep(a,b,nearby)&&sweep(b,a,nearby),zone+' no swept hit '+u);
    paths++;
  }
  // The adjacent chord outside the tangency remains passable. Remove
  // the leaf points and the central crossing must clear once more.
  const clean=nearby.filter(b=>Math.hypot(b.left-tip.x,b.bottom-tip.y)>.09);
  assert(!sweep(p(.4235,.61),p(.4235,.222),clean));
  for(const u of [.4085,.39,.105,-.4235]){
    assert(!sweep(p(u,.88),p(u,.222),nearby),zone+' obstructed clear path '+u);
  }
  console.log(zone,paths,'El Rey leaf crossings in both directions, negative controls clear');
}
