// Check actual controller surfaces, not just the geometry function.
import assert from 'node:assert/strict';
import {load} from './access-audit.mjs';
import {linkEntries} from '../src/world/campus/spadina-link/plan.js';
const {pass,height,sim}=load('Campus');
const w=Math.hypot(12.09,.122);
function at(u,d){return [215.938+(12.09*u-.122*d)/w,-842.488-(.122*u+12.09*d)/w]}
let tested=0;
for (const u of [1.127,1.519,1.987,2.235,2.495,2.789]){
  for(let k=0;k<425;k++){
    const d=.003+k*.005,[x,y]=at(u,d);
    const expected=d<=.801?.618:u>=1.377&&u<=2.284?.618-(d-.801)*(.457/1.332):.618-.115*Math.ceil((d-.801)/.444);
    assert(Math.abs(height(x,y)-expected)<.0001,[u,d,height(x,y),expected].join(' '));
    if(d>.34)assert(pass(x,y),'approach '+[u,d]);
    tested++;
  }
}
for(const [u,d] of [[.794,1.49],[3.162,1.299],[.413,1.791],[3.627,1.84],[5.048,3.472],[10.122,3.472],[1.699,-.159],[7.458,-.018]])
  assert(!pass(...at(u,d)),'walked through '+[u,d]);
const p=sim.player.p;
for(const x of [1.641,2.593])for(const fps of [9,20,30,60,120])for(const input of [1,257]){
  const [a,b]=at(x,4.285);
  Object.assign(p,{x:a,y:b,yaw:89.42184881281685,pitch:0,floor:height(a,b)});
  for(let k=0;k<fps*3;k++)sim.step(1/fps,input,true);
  assert(pass(p.x,p.y)&&Math.abs(p.floor-.618)<.002,'door '+[x,fps,input,p.x,p.y,p.floor]);
}
for(const [id,n]of [[140470,3],[141166,1],[141258,2]]){
  const gates=linkEntries.filter(g=>g.id===id);
  assert.equal(gates.length,n);
  for(const g of gates){
    const yaw=g.yaw*Math.PI/180;
    for(let k=0;k<=125;k++){
      const d=k*.023;
      for(const u of [-.164,0,.164]){
        const x=g.x-d*Math.cos(yaw)+u*Math.sin(yaw),y=g.y-d*Math.sin(yaw)-u*Math.cos(yaw);
        assert(pass(x,y),'obstructed '+[id,g.x,x,y]);tested++;
      }
    }
  }
}
console.log(tested,'samples, 20 frame-rate and speed combinations, 6 entry lanes');
