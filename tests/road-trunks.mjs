import assert from 'node:assert/strict';
import {trunkBarriers} from '../tools/roads/trunks.js';
import {collides} from '../src/simulation/barriers.js';

function tree(material,r=.19,top=3) {
  const vertices=[];
  for(let i=0;i<12;i++){
    const p=(k,z)=>[r*Math.cos(k*Math.PI/6),r*Math.sin(k*Math.PI/6),z];
    vertices.push(p(i,0),p(i+1,0),p(i,top),p(i+1,0),p(i+1,top),p(i,top));
  }
  const size=7,pages=[];
  for(const [i,t]of vertices.entries()) {
    const page=Math.floor(i/size);
    const a=pages[page]??=new Float32Array(size*12);
    a.set(t,i%size*12);a[i%size*12+10]=material;
  }
  return {raw:{length:vertices.length,size,pages}};
}
const prototypes=[tree(-.75),tree(-.75,.056),tree(-.76),tree(-.77),tree(-.75,.3,.65)];
const row=(x,id,z=.16)=>[x,-5.89,z,1.54,.84,1.14,25,id];
const mesh={grove:{},placements:[row(-8,0),row(0,1),row(3,2),row(5,3),row(8,4),row(10,1,2.15),
  row(-2,0),row(19,0,.48)],prototypes,boxes:[{left:-2.05,right:-1.95,bottom:-6,top:-5.7}]};
const grade=x=>x===19?.48:.16;
const s=trunkBarriers(mesh,grade);
assert.deepEqual(s,{trees:8,sections:4,existing:1,added:3});
for(const x of [-8,0,-2,19]){
  assert(collides(x,-5.89,mesh.boxes));
  assert(!collides(x+.48,-5.89,mesh.boxes));
}
for(const x of [3,5,8,10])assert(!collides(x,-5.89,mesh.boxes));
assert.equal(trunkBarriers(mesh,grade).added,0);
console.log('Trunk sections',s);
// Offset a 7 cm trunk across the boundary of the next 8 m cell.
const lean=tree(-.75,.035);
for(let i=0;i<lean.raw.length;i++) {
  const page=lean.raw.pages[Math.floor(i/lean.raw.size)],j=(i%lean.raw.size)*12;
  page[j]+=.096*page[j+2];
}
const saplings={grove:{},placements:[[7.982,10,.15,0,1,1,0,0]],prototypes:[lean],boxes:[]};
assert.equal(trunkBarriers(saplings,()=>.15).added,1);
assert(saplings.boxes[0].left>8);
assert.equal(trunkBarriers(saplings,()=>.15).added,0);
assert(collides(8.013,10,saplings.boxes));

// An avenue tree, timber pole, hedge, tree without bark and roof plant.
// Identifiers intentionally fall well outside the first 22 LOD models.
const tagged=(bark,leaf,twig)=>{
  const sample=tree(bark);
  for (const [i,m] of [[0,leaf],[3,twig]]) for(let k=i;k<i+3;k++)
    sample.raw.pages[0][k*12+10]=m;
  return sample;
};
const extended=[];
extended[102]=tagged(-.75,-.76,-.78);
extended[106]=tree(-.75);
extended[108]=tagged(-.75,-.76,-.76);
extended[122]=tagged(-.77,-.76,-.78);
const more={grove:{},prototypes:extended,boxes:[],placements:[
  row(11,102),row(13,106),row(15,108),row(17,122),row(19,102,2)
]};
assert.deepEqual(trunkBarriers(more,grade),{trees:2,sections:1,existing:0,added:1});
assert(collides(11,-5.89,more.boxes));
for(const x of [13,15,17,19])assert(!collides(x,-5.89,more.boxes));
assert.equal(trunkBarriers(more,grade).added,0);
// Market barriers are generated locally then transferred to Campus.
const local={prototypes:[null,extended[102]],placements:[row(-4,1)],boxes:[]};
assert.equal(trunkBarriers(local,grade).added,1);
const linked={grove:{},prototypes:extended,placements:[row(32,102)],
  boxes:local.boxes.map(b=>({...b,left:b.left+36,right:b.right+36}))};
assert.equal(trunkBarriers(linked,grade).added,0);
assert(collides(32,-5.89,linked.boxes));

// A root box cannot protect a leaning stem. Rotate the same two-stem
// specimen across a grid boundary and keep the other side unobstructed.
function splitBirch(material,top=2.8){
  const count=144,vertices=new Float32Array(count*12);
  for(const k of [0,1]){
    const {raw}=tree(k?material:-.75,.12,k?top:3);
    for(let j=0;j<raw.length;j++){
      const i=(k*raw.length+j)*12,p=raw.pages[Math.floor(j/raw.size)],q=j%raw.size*12;
      vertices.set(p.subarray(q,q+12),i);
      if(k)vertices[i]+=.248+.174*vertices[i+2];
    }
  }
  return {raw:{length:count,size:count,pages:[vertices]}};
}
for(const [material,top,added] of [[-.75,2.8,1],[-.75,1.25,0],[-.78,2.8,0]]){
  const prototypes=[];
  prototypes[20]=splitBirch(material,top);
  const stand={grove:{},prototypes,placements:[[3,7.75,.16,Math.PI/2,1,1,24,20]],
    boxes:[{left:2.86,right:3.14,bottom:7.61,top:7.89}]};
  assert(!collides(3,8.22,stand.boxes));
  assert.equal(trunkBarriers(stand,grade).added,added);
  assert.equal(collides(3,8.22,stand.boxes),!!added);
  assert(!collides(3.325,8.22,stand.boxes));
  assert(!collides(3,7.29,stand.boxes));
  assert.equal(trunkBarriers(stand,grade).added,0);
}

// A few trunks lean out from behind a covered centre. Exercise the
// measured range of rigid Birch sections and make sure a twig, crown,
// low stump or disconnected branch cannot close a passage.
function plantedPair(radius,material,top,start,lean,base=0){
  const pages=[new Float32Array(144*12)];
  for(const k of [0,1]){
    const {raw}=tree(k?material:-.75,k?radius:.12,k?top:3);
    for(let j=0;j<raw.length;j++){
      const i=(k*raw.length+j)*12,p=raw.pages[Math.floor(j/raw.size)],q=j%raw.size*12;
      pages[0].set(p.subarray(q,q+12),i);
      if(k){
        pages[0][i+2]+=base;
        pages[0][i]+=start+lean*pages[0][i+2];
      }
    }
  }
  return {raw:{length:144,size:144,pages}};
}
let variants=0;
for(const yaw of [0,Math.PI/2,Math.PI,-Math.PI/2]){
  for(const [radius,material,top,offset,lean,base,n]of [
    [.05,-.75,2.75,.244,.12,0,1],
    [.105,-.75,2.75,.162,.159,0,1],
    [.044,-.75,2.75,.244,.12,0,0],
    [.051,-.78,2.75,.244,.12,0,0],
    [.051,-.76,2.75,.244,.12,0,0],
    [.051,-.75,1.42,.244,.12,0,0],
    [.051,-.75,2.75,.244,.12,.78,0],
  ]){
    const x=7.88,y=-8.02,c=Math.cos(yaw),s=Math.sin(yaw),prototypes=[];
    prototypes[20]=plantedPair(radius,material,top,offset,lean,base);
    const stand={grove:{},prototypes,placements:[[x,y,.16,yaw,1,1,24,20]],
      boxes:[{left:x-.14,right:x+.14,bottom:y-.14,top:y+.14}]};
    const near=(u,v)=>collides(x+c*u-s*v,y+s*u+c*v,stand.boxes);
    assert(!near(.408,0));
    if(radius===.105)assert(near(.373,0));
    const result=trunkBarriers(stand,grade);
    assert.equal(result.added,n,[yaw,radius,material,top,offset,base]);
    assert.equal(near(.408,0),!!n);
    assert(!near(.408,.31));
    assert(!near(-.42,0));
    assert.equal(trunkBarriers(stand,grade).added,0);
    variants++;
  }
}
console.log('Birch edge cases',variants);
