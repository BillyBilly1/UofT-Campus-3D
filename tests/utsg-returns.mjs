// Test the shipped static triangles, including their visible side. A ray
// test against double-sided geometry alone missed two mirrored skylights.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Vector3, Triangle, Ray } from 'three';
import { verandaContact } from '../src/simulation/campus/quad-west.js';
import { campusTriangles } from '../tools/campus-triangles.js';
const read=key=>readFileSync(key,'utf8');
const cat=JSON.parse(read('data/catalogue.js').split(' = ')[1].trim().slice(0,-1)).Campus;
const probes=[];
function add(name,origin,dir,expected,kind=null) {
  probes.push({name,ray:new Ray(new Vector3(...origin),new Vector3(...dir)),expected,kind,hit:Infinity});
}
for(const [x,y] of [[266.51,-121.72],[286.22,-126.84]]) {
  const right=x>277.19;
  const dx=x-277.19,dy=y+119.18;
  const normal=new Vector3(-dy,dx,0).normalize().multiplyScalar(right?-1:1);
  const p=new Vector3(277.19+.71*dx,-119.18+.71*dy,19.996);
  add('Earth Sciences return '+x,p.addScaledVector(normal,1.275).toArray(),normal.negate().toArray(),1.275,.0215);
}
for(const sign of [-1,1]) {
  add('Earth Sciences roof light '+sign,[277.153+.939*sign,-126.159,24],[0,0,-1],24-21.539+.939*.343,-6);
}
for(let j=0;j<7;j++) {
  const z=20.961+4.542*j+1.913;
  for(const sign of [-1,1]) {
    add('Pharmacy NS '+j+' '+sign,[851.761,-360.842+sign*18.605,z],[0,-sign,0],1.013,-7);
    add('Pharmacy EW '+j+' '+sign,[851.03+sign*22.07,-360.151,z],[-sign,0,0],1.013,-7);
  }
}
const packets=new Map([...cat.packs,'4_-2','4_-3','12_-6','13_-6'].map(k=>[k,null]));
const tri=new Triangle(),out=new Vector3();
for(const {p,material,indices} of campusTriangles(read,cat,packets)){
  for(let i=0;i<indices.length;i+=3) {
    const a=3*indices[i],b=3*indices[i+1],c=3*indices[i+2];
    if(p[a+2]<16||!((p[a]>255&&p[a]<300&&p[a+1]>-150&&p[a+1]<-105)||
        (p[a]>823&&p[a]<880&&p[a+1]>-389&&p[a+1]<-330)))continue;
    tri.a.fromArray(p,a);tri.b.fromArray(p,b);tri.c.fromArray(p,c);
    for(const q of probes) {
      if(Math.abs(q.ray.origin.z-p[a+2])>9 || Math.abs(q.ray.origin.x-p[a])>50)continue;
      if(!q.ray.intersectTriangle(tri.a,tri.b,tri.c,true,out))continue;
      const dist=out.distanceTo(q.ray.origin);
      if(dist<q.hit) {q.hit=dist;q.material=material[indices[i]];}
    }
  }
}
for(const q of probes) {
  assert(Math.abs(q.hit-q.expected)<.014,q.name+' distance '+q.hit);
  assert.equal(q.material,Math.fround(q.kind),q.name);
}
console.log(probes.length,'exterior front-face rays passed');

// At 21 cm clearance the vehicle meets the net. A millimetre probe
// through an actual mesh opening, and the open level, must remain clear.
assert(verandaContact(338.775,537.548,6.278,.21));
assert(verandaContact(338.775,537.548,6.278,.0015));
assert(!verandaContact(338.796,537.548,6.32,.0015));
assert(!verandaContact(338.775,537.548,5,.21));
assert(!verandaContact(337.625,537.548,6.278,.21));
