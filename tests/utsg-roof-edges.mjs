// Check the front faces in the delivered building packets. Verify that
// rooftop solar panels are reachable by the same rays in the outline.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Vector3, Triangle, Ray } from 'three';
import { campusTriangles, addRanges } from '../tools/campus-triangles.js';
import { indexedOutline } from '../src/engine/renderer/horizon-data.js';
import { outlinePacket } from '../tools/skyline-ownership.js';
import { Airspace } from '../src/simulation/flight.js';

const read=key=>readFileSync(key,'utf8');
const cat=JSON.parse(read('data/catalogue.js').split(' = ')[1].trim().slice(0,-1)).Campus;
const groups=JSON.parse(read('.cache/Campus-groups.json'));
const names=['215 Huron / courts','Stewart Building / Toronto','215 College / south service'];
const ranges=new Map();
const probes=names.map(()=>[]);
for(const [id,prefix] of names.entries()){
  const matching=groups.filter(g=>g.name.startsWith(prefix));
  assert.equal(matching.length,1,prefix);
  addRanges(ranges,matching[0],id);
}
function aim(i,x,y,z,dir,distance){
  const direction=new Vector3(...dir).normalize();
  const origin=new Vector3(x,y,z).addScaledVector(direction,-distance);
  probes[i].push({ray:new Ray(origin,direction),distance,near:Infinity,far:Infinity});
}
for(let j=0;j<5;j++)for(let i=0;i<8;i++){
  const x=333.03+i*1.177,y=-377.217+j*2.743;
  for(const u of [.19,.81])aim(0,x+u*1.133,y+.71*2.105,19.862+.305*.71,[0,0,-1],1.4);
}
// Two slopes per dormer plus the outer cheeks of the common loggia.
for(const [x,y,r,z,h,s] of [[806.076,-414.004,1.454,21.644,23.749,1],
    [808.984,-414.004,1.454,21.644,23.749,-1],[802.864,-414.568,1.37,20.315,21.805,0],
    [812.642,-414.568,1.37,20.315,21.805,0]]){
  for(const side of [-1,1]){
    aim(1,x+side*r*.52,y-.93,z+.48*(h-z),[0,0,-1],2);
    if(side!==s)aim(1,x+side*(s?r:1.21),y-.76,z-.39,[-side,0,0],.29);
  }
}
// North returns face the gardens. The middle is part of the main
// building and must not receive a second facade behind its windows.
for(const [l,b,r,t] of [[437.58,-467.02,439.27,-467.04],[450.04,-467.19,452.92,-467.23]])
  for(const u of [.24,.5,.77])for(const z of [3.1,4.605,6.58])
    aim(2,l+u*(r-l),b+u*(t-b),z,[t-b,l-r,0],.75);
const tri=new Triangle(),point=new Vector3();
function check(positions,indices,start,end,id,key){
  for(let j=start;j<end;j+=3){
    const a=3*indices[j],b=3*indices[j+1],c=3*indices[j+2];
    if(id===0 && (positions[a]<332 || positions[a]>344 || positions[a+1]<-378 || positions[a+1]>-363
        ||positions[a+2]<19.8 || positions[a+2]>20.23))continue;
    if(id===1 && positions[a+2]<18.6)continue;
    tri.a.fromArray(positions,a);tri.b.fromArray(positions,b);tri.c.fromArray(positions,c);
    for(const p of probes[id]){
      if(p.ray.intersectTriangle(tri.a,tri.b,tri.c,true,point))p[key]=Math.min(p[key],point.distanceTo(p.ray.origin));
    }
  }
}
for(const {p,indices,runs} of campusTriangles(read,cat,ranges)){
  for(const [id,a,b] of runs)check(p,indices,a,b,id,'near');
}
const raw=outlinePacket();
const mesh=indexedOutline(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength));
check(mesh.xyz,mesh.blocks.indices,0,mesh.blocks.indices.length,0,'far');
for(const [i,tests] of probes.entries()){
  for(const p of tests){
    assert(Math.abs(p.near-p.distance)<.006,names[i]+' near '+JSON.stringify(p));
    if(!i)assert(Math.abs(p.far-p.distance)<.021,names[i]+' far '+JSON.stringify(p));
  }
  console.log(names[i],tests.length,'front-facing samples');
}
const air=new Airspace({campus:true,outline:mesh,w:{sim:{boxes:[]}}},mesh.xyz);
for(let j=0;j<5;j++)for(let i=0;i<8;i++){
  const x=333.03+i*1.177+.5,y=-377.217+j*2.743;
  assert.equal(air.obstruction(point.set(x,y+2.06,20.16)),'obstacle');
  assert(!air.obstruction(point.set(x,y+2.06,20.42)));
  assert(!air.obstruction(point.set(x,y+2.43,20.16)));
}
console.log('40 inclined solar panels, both clearance and row gaps passed');
