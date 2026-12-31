// Site-specific regression for the two rows between Augusta and Kensington.
// The 2025 roof rings, OAR stations and centreline are independent of the
// façade generator. Verify actual triangle intersections above each lane.
import assert from 'node:assert/strict';
import {ShapeUtils,Vector2} from 'three';
import {scene} from '../src/engine/geometry/context.js';
import {east,north} from '../src/simulation/spadina-origin.js';
import {southernStreet} from '../src/simulation/spadina-corridor.js';
import {blocked} from '../src/simulation/chinatown/scene.js';
import {collides} from '../src/simulation/barriers.js';
import {placeTrees,terrace,fitzroy} from '../src/world/chinatown/spadina-south/kensington-place-plan.js';
import {edgeTrees} from '../src/world/chinatown/spadina-south/edge-plan.js';
import {v,quad} from '../src/world/chinatown/spadina-south/kit.js';
import {kensingtonPlace} from '../src/world/chinatown/spadina-south/kensington-place.js';
scene.currentCity={lights:[]};
kensingtonPlace((r,h,m)=>{
  for(const [a,b,c] of ShapeUtils.triangulateShape(r.map(([x,y])=>new Vector2(x,y)),[]))
    quad(v(...r[a],h),v(...r[b],h),v(...r[c],h),v(...r[c],h),m);
});
const tris=[];
let glass=0;
for(let k=0;k<scene.v.length;k+=3){
  const a=scene.v.at(k),p=a.p,q=scene.v.at(k+1).p,r=scene.v.at(k+2).p;
  const n=q.sub(p).cross(r.sub(p));
  assert(Number.isFinite(n.len())&&n.len()>1e-10&&n.x*a.n.x+n.y*a.n.y+n.z*a.n.z>0,'invalid triangle '+k/3);
  tris.push([p,q,r].map(u=>[u.x+east,u.y+north,u.z]));
  if(a.gloss< -5)glass++;
}
function hits(axis,x,y,faces=tris){
  const i=(axis+1)%3,j=(axis+2)%3,values=[];
  for(const [p,q,r] of faces){
    if(Math.max(p[i],q[i],r[i])<x||Math.min(p[i],q[i],r[i])>x||
       Math.max(p[j],q[j],r[j])<y||Math.min(p[j],q[j],r[j])>y)continue;
    const a=q[i]-p[i],b=r[i]-p[i],c=q[j]-p[j],d=r[j]-p[j];
    const k=a*d-c*b;if(Math.abs(k)<1e-11)continue;
    const u=((x-p[i])*d-(y-p[j])*b)/k,w=((y-p[j])*a-(x-p[i])*c)/k;
    if(u>=-1e-7&&w>=-1e-7&&u+w<=1+1e-7)values.push(p[axis]+u*(q[axis]-p[axis])+w*(r[axis]-p[axis]));
  }
  return values;
}
const row=[-838.6423,-835.5373,-831.8371,-828.3038,-824.4603,-820.638,-816.9135,
  -813.2994,-809.448,-804.4288,-802.0563,-798.4624,-794.9985,-792.0077];
for(const y of row){
  assert(hits(0,y,1.596).some(t=>t>-52.476&&t< -50.23),'missing east wall at '+y);
  assert(hits(0,y,4.26).some(t=>t>-52.476&&t< -50.23),'missing upper wall at '+y);
  assert(Math.max(...hits(2,-56.791,y))>7.21,'shared roof '+y);
  assert(!southernStreet(-47.08,y)&&blocked(-47.08-east,y-north,[]));
}
for(const x of [-71.47,-64.189,-58.115,-53.61,-47.8648]){
  assert(hits(1,1.579,x).some(t=>t>-864.667&&t< -859.81),'Fitzroy wall at '+x);
  assert(Math.max(...hits(2,x,-858.166))>4.86);
}
assert(hits(0,-843.553,1.673).some(t=>t>-52.563&&t< -50.372),'end gable');
assert(Math.max(...hits(2,-55.887,-843.553))>6.521);
assert.equal(placeTrees.length,9);
function inside(r,x,y){
  let cross=false;
  for(let i=0;i<r.length;i++){
    const [a,b]=r[i],[c,d]=r[(i+1)%r.length];
    if((y>b)!==(y>d)&&x<a+(c-a)*(y-b)/(d-b))cross=!cross;
  }
  return cross;
}
for(const [x,y,z,f,k] of placeTrees){
  assert(!inside(terrace,x,y)&&!inside(fitzroy,x,y));
  assert(!southernStreet(x,y)&&blocked(x-east,y-north,[]),'lane remains outside walk boundary');
  assert(edgeTrees.some(([a,b,c,d,e])=>a===x-east&&b===y-north&&z===c&&f===d&&k===e));
  assert(hits(2,x,y).some(t=>Math.abs(t-z)<.0001),'missing soil at '+[x,y]);
  for(let j=0;j<64;j++){
    const u=Math.cos(j*Math.PI/32),s=Math.sin(j*Math.PI/32);
    assert(collides(x-east+u*(.239+f*.16),y-north+s*(.239+f*.16),scene.obstacles),'exposed trunk');
    assert(!collides(x-east+u*.706,y-north+s*.706,scene.obstacles),'oversized pit');
  }
}
// Negative controls. Remove the ridge or all tree obstacles.
assert(!hits(2,-56.791,row[0],tris.filter(q=>q.every(p=>p[2]<=7))).some(t=>t>7.21));
assert(!collides(placeTrees[0][0]-east,placeTrees[0][1]-north,[]));
assert(glass>170);
console.log(JSON.stringify({triangles:tris.length,glass,row:row.length,fitzroy:5,gable:1,trees:placeTrees.length,treeSamples:placeTrees.length*128,negative:2}));
