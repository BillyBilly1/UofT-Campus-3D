import assert from 'node:assert/strict';
import {windDue} from '../src/engine/renderer/cascades.js';
function render(sky, fixed=()=>false, frames=48) {
  let last=0, debt=false;
  const run=[];
  for(let i=1;i<=frames;i++) {
    const age=i-last;
    if(windDue(age,debt,fixed(i),sky(i))){
      assert(age>=2 && age<=4);
      debt=age===4 || (debt && age===3);
      run.push(i); last=i;
    }
    assert(i-last<=3);
  }
  return run;
}
assert.deepEqual(render(i=>i===3,undefined,15),[4,6,9,12,15]);
assert.deepEqual(render(()=>false,undefined,12),[3,6,9,12]);
assert.deepEqual(render(()=>true,()=>true,12),[4,8,12]);
assert.deepEqual(render(i=>i%3===0,undefined,12),[4,7,10]);
assert.deepEqual(render(()=>true,undefined,16),[4,7,10,13,16]);
for(let m=0;m<65536;m++)render(i=>m&(1<<(i%16)),i=>i%11===1);
console.log('Wind shadow cadence checked for 65,536 redraw patterns');
