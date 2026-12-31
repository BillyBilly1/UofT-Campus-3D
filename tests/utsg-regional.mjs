// Canonical wall extents are independent of group order, ring winding,
// amount of subdivision and the number of stacked masses on either side.
import { strict as assert } from 'node:assert';
import { makeSkyData } from '../src/engine/renderer/horizon-data.js';
import { exposedWalls } from '../src/engine/renderer/region-walls.js';

const part=(id,x,u,z,winding=1,base=-18)=>({id,x,u,y:0,v:0,z,winding,base});
function spans(pieces) {
  const spans=[];
  exposedWalls(pieces,(edge,a,b,base,z)=>{
    const at=f=>edge.x+(edge.u-edge.x)*f;
    const range=[at(a),at(b)].sort((x,y)=>x-y);
    spans.push([...range,base,z,edge.id]);
  });
  return spans.sort((p,q)=>p[0]-q[0]||p[2]-q[2]);
}
const left=part(1,0,12,25);
for(const parts of [[left,part(2,3,9,42)],[part(2,9,3,42,-1),left]]) {
  assert.deepEqual(spans(parts),[[0,3,-18,25,1],[3,9,-18,42,2],[9,12,-18,25,1]]);
}
assert.deepEqual(spans([left,part(2,12,0,25)]),[]);
assert.deepEqual(spans([left,part(2,0,12,25)]),[[0,12,-18,25,1]]);
assert.deepEqual(spans([left,part(3,3,9,48),part(2,6,0,26)]),[
  [0,3,25,26,2],[3,6,26,48,3],[6,9,-18,48,3],[9,12,-18,25,1]
]);
assert.deepEqual(spans([left,part(2,12,0,27,1,-20)]),[[0,12,-20,-18,2],[0,12,25,27,2]]);
assert.equal(spans([left,{...part(2,0,12,24),y:.001,v:.001}]).length,2);

// Test actual shader inputs. A north and a south wing share the middle
// six metres of a 12 m facade. A partial upper strip still uses the bay
// and storey counts and offsets of the complete 16 m elevation.
function build(rows) {
  return makeSkyData('Campus',{Campus:{rows,ground:0,tower:[10000,10000,0]}});
}
const north=[990001,160,0,0,0,120,0,120,50,0,50];
const south=[990002,100,0,90,0,30,0,30,-50,90,-50];
function yZero(model) {
  const rows=[];
  for(let i=0;i<model.ids.length;i+=6) {
    const a=model.ids[i],b=model.ids[i+1],c=model.ids[i+2];
    const p=model.positions,q=model.courses;
    if(p[3*a+1]!==0||p[3*b+1]!==0||p[3*c+1]!==0)continue;
    rows.push([p[3*a],p[3*b],p[3*a+2],p[3*c+2],q[a*4],q[b*4],q[a*4+1],q[c*4+1],q[a*4+2],q[a*4+3]]);
  }
  return rows.sort((p,q)=>p[0]-q[0]);
}
const [[,,,,,,bar,,floors,bays]]=yZero(build([north]));
const expected=[[0,3,-18,16,0,bays/4,bar,0,floors,bays],
  [3,9,10,16,bays/4,bays*3/4,6/16*floors,0,floors,bays],
  [9,12,-18,16,bays*3/4,bays,bar,0,floors,bays]];
assert.deepEqual(yZero(build([north,south])),expected);
assert.deepEqual(yZero(build([south,north])),expected);
console.log('Regional party walls, elevation offsets and course continuity passed');
