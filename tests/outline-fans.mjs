import {joinFans} from '../tools/outline-fans.js';
import assert from 'node:assert/strict';
// Sloping base with an internal vertex M, fan apex P out of that line.
const l=[8,31,51],m=[18,36,66],r=[24,39,75],p=[15,40,87];
const page=(...v)=>[-32768,2,...v.flatMap(q=>[...q.flat(),32772,1])];
for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let dir of [1,-1]){
  const shift=(q,offset)=>[...q.slice(offset),...q.slice(0,offset)];
  const x=dir===1?l:r,y=dir===1?r:l;
  const v=page(shift([x,m,p],i),shift([m,y,p],j));
  assert.equal(joinFans(v),1);
  assert.deepEqual(v,page(shift([x,y,p],i)));
}
for(let [i,k] of [[0,1],[3,-1],[7,1],[9,-32768],[10,1]]){
  const a=page([l,m,p],[m,r,p]);
  a[i+13]+=k;
  const before=a.slice();
  assert.equal(joinFans(a),0);assert.deepEqual(a,before);
}
for(let q of [[p,r,m],[m,l,p],[m,[1600,827,2439],p],[m,[12,33,57],p]]){
  assert.equal(joinFans(page([l,m,p],q)),0);
}
console.log('Survey fan tests passed including winding, overlap, material, origin and length');
