// A cross-section at the toe alone cannot detect a missing row of paths
// 15 m uphill. Replay the packed grade, guide and sites in both directions.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {controller} from '../tools/roads/footing.js';
import {Spawn} from '../src/simulation/campus/coordinates.js';
import {blocked} from '../src/simulation/campus/scene.js';
import {bridgeY,approachX,crescentApproach,deck} from '../src/simulation/campus/bridge.js';
const {sim}=await controller(process.cwd(),p=>fs.readFileSync(p,'utf8'));
const ramp=(u,v)=>{
  const x=approachX(u,v);
  return [x,bridgeY(x,v),deck(u,v)];
};
let traversals=0,steps=0;
function run(tag,at,progress,start,end,check) {
  const dir=Math.sign(end-start);
  const [x,y,floor]=at(start);
  assert(!blocked(x,y,sim.sim.boxes,floor),tag+' start '+[x,y,floor]);
  sim.player.jump(Object.assign(new Spawn(x,y,0,0),{floor}));
  const p=sim.player.p;
  assert(Math.hypot(p.x-x,p.y-y,p.floor-floor)<.055,tag+' displaced');
  let t=start;
  for(let i=0;i<Math.ceil(Math.abs(end-start)/.075)+6;i++){
    const [u,v]=at(t+.65*dir);
    sim.look(Math.atan2(v-p.y,u-p.x)*180/Math.PI-p.yaw,0);
    sim.step(.1,1,true);
    const next=progress(p);
    assert((next-t)*dir>.0001,tag+' blocked '+[p.x,p.y,p.floor]);
    check(p);
    steps++;
    if((next-end)*dir>=-.07){traversals++;return;}
    t=next;
  }
  assert.fail(tag+' short '+[p.x,p.y,p.floor]);
}
for(const side of [-1,1])for(const direction of [-1,1]){
  for(let i=0;i<29;i++){
    const u=830.4+i*.5;
    for(const v of [47,52.2,55.5,60,67.95]){
      const [x,y]=ramp(u,side*v);
      assert(crescentApproach(x,y),'raster extent '+[x,y]);
    }
    const progress=p=>side*(p.y-bridgeY(p.x));
    run('Queen’s Park ramp '+[side,direction,u],v=>ramp(u,side*v),progress,
      direction>0?42:65,direction>0?65:42,p=>{
        const v=progress(p);
        assert(Math.abs(p.floor-deck(u,v))<.15,'wrong ramp level '+[p.x,p.y,p.floor]);
      });
  }
}
for(const v of [-7.4,0,5.61]){
  for(const dir of [-1,1]){
    run('Wellesley '+[v,dir],x=>[x,bridgeY(x,v),v===0?.19:.286],p=>p.x,
      dir>0?821:850,dir>0?850:821,p=>assert(p.floor<.32&&p.floor>.1,'lower road '+[p.x,p.y,p.floor]));
  }
}
assert.equal(traversals,122);
console.log('Queen’s Park Crescent and Wellesley crossings',{traversals,steps});
