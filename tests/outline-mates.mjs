import assert from 'node:assert/strict';
import { rectangularMates } from '../tools/outline-mates.js';
const f=new Float32Array(72);
const page=4;
function raw(){
  const pages=[f.slice(0,12*page),f.slice(12*page)];
  return {length:6,size:page,pages,words:pages.map(v=>new Uint32Array(v.buffer))};
}
const a=[1,2,3],b=[3,5,3],c=[3,5,6],d=[1,2,6];
function load(vertices){
  f.fill(0);
  vertices.forEach((p,i)=>f.set(p,12*i));
}
const run=(index=0,groups=[['A',0]])=>rectangularMates(raw(),groups,[index],new Set([index]),1);
for(const order of [[a,b,c,a,c,d],[a,d,c,a,c,b]]){
  load(order);
  assert.deepEqual(run(),[3]);
  assert.deepEqual(run(3),[0]);
  assert.deepEqual(run(3,[['A',0],['B',3]]),[]);
  for(const k of [36,3*12+8,3*12+10,3*12+11,5*12+2]){
    f[k]+=.1;
    assert.deepEqual(run(),[]);
    load(order);
  }
  assert.deepEqual(rectangularMates(raw(),[],[3],new Set([0,3]),10),[]);
}
console.log('Both windings, page boundaries, group isolation, flags, materials and non-coplanar exclusions passed');
