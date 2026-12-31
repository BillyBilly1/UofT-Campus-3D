import assert from 'node:assert/strict';
import {VertexBuffer} from '../src/engine/geometry/buffer.js';
import {V} from '../src/engine/geometry/math.js';
import {resolvePaving} from '../tools/roads/ownership.js';

for (const size of [2,3,4,5,7,8,16,64,2048]) {
  const core=new VertexBuffer(size),groups=[];
  const group=name=>groups.push([name,core.length]);
  const tri=(x,y,h,s=4,actor=0,ink=0xffab1234)=>{
    for(const [a,b]of [[x,y],[x+s,y],[x,y+s]]) {
      core.put(new V(a,b,h),new V(0,0,1),5+a-.5*b,2-2*a+b,ink,0,.0224,actor);
    }
  };
  group('before'); tri(8,8,0);
  group('UTSG / public path network');
  tri(0,0,.166); tri(12,0,.166); tri(6,0,.166);
  group('front'); tri(1,1,.166,1); tri(12,0,.166); tri(7,1,.167,1);
  tri(0,0,.166,4,1); tri(12,8,.166);
  group('after'); tri(-4,-4,.129);
  const read=(a,b)=>Array.from({length:b-a},(_,j)=>{
    const k=j+a,i=(k%size)*12;
    return [...core.words[Math.floor(k/size)].subarray(i,i+12)];
  });
  const tail=read(9+3,core.length);
  const ledger=resolvePaving({core,groups});
  assert.equal(ledger.length,1);
  assert.equal(ledger[0].faces,2);
  assert.equal(ledger[0].removed,8.5);
  assert.equal(groups[0][1],0);
  assert.equal(groups[1][1],3);
  assert.equal(groups[3][1],core.length-3);
  assert.deepEqual(tail,read(groups[2][1],core.length));
  const v=read(groups[1][1],groups[2][1]).map(row=>{
    assert.equal(row[8],0xffab1234);
    const p=new Float32Array(Uint32Array.from(row).buffer);
    assert(Math.abs(p[6]-(5+p[0]-.5*p[1]))<.00001);
    assert(Math.abs(p[7]-(2-2*p[0]+p[1]))<.00001);
    return p;
  });
  let area=0;
  for(let i=0;i<v.length;i+=3) {
    const [a,b,c]=v.slice(i,i+3);
    const det=(b[0]-a[0])*(c[1]-a[1])-(c[0]-a[0])*(b[1]-a[1]);
    assert(det>0);
    area+=det/2;
  }
  assert(Math.abs(area-15.5)<1e-6);
  assert.deepEqual(resolvePaving({core,groups}),[]);
}
console.log('Shared paving boundaries, UVs, actor exclusions, group offsets, 9 page sizes');
// A plaza and a rotated entrance block within the same authored mesh.
// Swapping insertion order, sub-millimetre seams and an upper canopy
// exercise the order-independent material rules.
for(const reverse of [false,true])for(const size of [2,7,32]){
  const core=new VertexBuffer(size);
  const rows=[[0xaba5a1,.194,4],[0x827f7d,.194,3],[0x827f7d,.195,4]];
  for(const [ink,h,w]of reverse?rows.toReversed():rows){
    for(const [x,y]of [[0,0],[w,0],[0,w]]) {
      const p=new V(895.91+.6*x-.8*y,639.88+.8*x+.6*y,h);
      core.put(p,new V(0,0,1),x,y,ink,0,.0226,0);
    }
  }
  const mesh={core,groups:[['Queen’s Park North / King Edward VII oval',0]]};
  const [q]=resolvePaving(mesh);
  assert.equal(q.faces,1);
  assert(Math.abs(q.removed-4.5)<.00025);
  assert.deepEqual(resolvePaving(mesh),[]);
}

// Sidewalk across a lot boundary. Clip only the surveyed, public part
// of the bearing plane, preserving the same UVs and the private return.
import {finishCuts} from '../tools/roads/planes.js';
const cases=[
  {name:'Annex',station:0},{name:'Market',station:-1000},
];
for(const {name,station} of cases)for(const offset of [0,.0002,.001]){
  const u=station,groups=[[name+' lot',0],[name+' kerb',3]];
  const under=[new V(0,u,.144),new V(4,u,.144),new V(0,u+4,.144)];
  const over=[new V(0,u,.144+offset),new V(3,u,.144+offset),new V(0,u+3,.144+offset)];
  let witness;
  const probe=(_src,start,_end,_z,fn)=>fn(start,start?over:under,214,start?0x999999:0xaaaaaa);
  const cut=(_src,j,tri,mask)=>{
    assert.equal(j,0);
    let amount=0;
    mask.tile(tri,1,(a,b,c,mat)=>{if(mat===2)amount+=b.sub(a).cross(c.sub(a)).z*.5;});
    witness=amount;
    return {out:[],removed:amount};
  };
  const scopes={names:groups.map(q=>q[0]),fields:[[0,214,1,214,[[.144,0,u,1,u+1]]]]};
  const solved=finishCuts({length:6},groups,probe,cut,scopes);
  if(offset>=.001)assert.equal(solved.changes.size,0);
  else assert(Math.abs(witness-1)<.002,'finish partition left survey bounds');
}
