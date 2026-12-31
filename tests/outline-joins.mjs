import assert from 'node:assert/strict';
import { joinPanels } from '../tools/outline-joins.js';
function quad(axis,x,y,w,h,{col=137,cell=1,z=21,flip=false,skew=0}={}){
  const pt=(u,v)=>axis===0?[z,u,v]:axis===1?[v,z,u]:[u,v,z];
  const [a,b,c,d]=[pt(x,y),pt(x+w,y),pt(x+w+skew,y+h),pt(x,y+h)];
  const tri=(a,b,c)=>[...a,...b,...c,col,cell];
  return flip?[...tri(a,d,c),...tri(a,c,b)]:[...tri(a,b,c),...tri(a,c,d)];
}
for(let axis=0;axis<3;axis++)for(const flip of [true,false]){
  const first=quad(axis,3,7,8,9,{flip,col:65535});
  for(const [x,y,w,h] of [[11,7,15,9],[-4,7,7,9],[3,16,8,11],[3,-5,8,12]]){
    const next=quad(axis,x,y,w,h,{flip,col:65535});
    for(const input of [[...first,...next],[...next,...first]]){
      const a=[-32768,2,...input];
      assert.equal(joinPanels(a),2);
      const l=Math.min(x,3), b=Math.min(y,7);
      assert.deepEqual(a,[-32768,2,...quad(axis,l,b,Math.max(x+w,11)-l,Math.max(y+h,16)-b,{flip,col:65535})]);
    }
  }
  for(const changes of [{flip:!flip},{z:25},{cell:2},{col:65433},{skew:2},{x:10},{x:12},{y:9},{w:1300}]){
    const a=[-32768,2,...first,...quad(axis,changes.x??11,changes.y??7,changes.w??11,9,{flip,col:65535,...changes})];
    const saved=a.slice();
    assert.equal(joinPanels(a),0);
    assert.deepEqual(a,saved);
  }
}
// A strip of odd triangles on either side of a batch split cannot move.
const a=[-32768,2,...Array(8201).fill(quad(0,0,0,2,2).slice(0,11)).flat()];
const saved=a.slice();
assert.equal(joinPanels(a),0);
assert.deepEqual(a,saved);
console.log('Panel joining verified on all axes, reversed windings, distinct tints, origins, seams and offsets.');
import {joinStacks} from '../tools/outline-stacks.js';
for(const flip of [false,true])for(const reverse of [false,true]){
  const panel=(z,h,mat=36475,u=776,v=-558,cell=768)=>{
    const [a,b,c,d]=[[331,-361,z],[u,v,z],[u,v,z+h],[331,-361,z+h]];
    const pair=(p,q,r)=>[...p,...q,...r,mat,cell];
    return flip?[...pair(a,d,c),...pair(a,c,b)]:[...pair(a,b,c),...pair(a,c,d)];
  };
  const data=[panel(-4,117),panel(113,111),panel(224,132),panel(356,143)];
  const full=[-32768,2,...(reverse?data.reverse():data).flat()];
  assert.equal(joinStacks(full),6);
  assert.deepEqual(full,[-32768,2,...panel(-4,503)]);
  for(const q of [panel(115,80),panel(112,80),panel(113,1191),panel(113,12,4584),
    panel(113,80,36475,777),panel(113,80,36475,776,-557),panel(113,80,36475,776,-558,1)]){
    const a=[-32768,2,...panel(-4,117),...q],original=a.slice();
    assert.equal(joinStacks(a),0);assert.deepEqual(a,original);
  }
}
console.log('Skew curtain stacks verified across ascending and descending storeys');
