// Test the garden without a browser or a map rebuild. Collision and grade
// checks go through the Campus rules, including the off-deck bypass.
import assert from 'node:assert/strict';
import {scene} from '../src/engine/geometry/context.js';
import {V} from '../src/engine/geometry/math.js';
import {majorPark} from '../src/world/campus/buildings/bloor-annex/major-park.js';
import {majorLevel,majorPosts,majorRacks,majorTrees} from '../src/simulation/campus/major-park.js';
import {load} from './access-audit.mjs';
scene.currentCity={lights:[]};
majorPark();
const {pass,height}=load('Campus');
const tris=[];
for(let j=0;j<scene.v.length;j+=3){
  const a=scene.v[j].p,b=scene.v[j+1].p,c=scene.v[j+2].p;
  const u=b.sub(a),v=c.sub(a),area=u.cross(v).len();
  assert.ok(Number.isFinite(area)&&area>0,'Major triangle '+j);
  tris.push([a,u,v]);
}
const dot=(a,b)=>a.x*b.x+a.y*b.y+a.z*b.z;
let rays=0,checks=0;
function cast(x,y,z,dx,dy,dz,lo,hi){
  const eye=new V(x,y,z),dir=new V(dx,dy,dz);
  let first=Infinity;
  for(const [a,u,v] of tris){
    const p=dir.cross(v),det=dot(u,p);
    if(det<1e-10)continue;
    const s=eye.sub(a),r=dot(s,p)/det;
    if(r<0||r>1)continue;
    const q=s.cross(u),f=dot(dir,q)/det;
    if(f<0||f+r>1)continue;
    const t=dot(v,q)/det;
    if(t>0&&t<first)first=t;
  }
  assert.ok(first>=lo&&first<=hi,[x,y,z,first,lo,hi].join(','));
  rays++;
}
function test(x,y,open){
  assert.equal(majorLevel(x,y),open?.189:-1,[x,y].join(','));
  assert.equal(pass(x,y),open,[x,y].join(','));
  if(open)assert.equal(height(x,y,.18),.189);
  checks++;
}
for(const y of majorRacks){
  test(-89.586,y,false);
  cast(-87.91,y,.877,-1,0,0,1.319,1.404);
}
for(const y of majorPosts){
  test(-88.961,y,false);
  cast(-87.91,y,.676,-1,0,0,.972,1.01);
  cast(-88.961,y,1.6,0,0,-1,.437,.491);
}
for(const [x,y]of majorTrees){
  test(x,y,false);
  cast(x+.44,y,1.212,-1,0,0,.337,.43);
}
for(const [x,y]of [[-89.512,601.251],[-89.437,616.783],[-89.637,618.754]]){
  test(x,y,false);
  cast(x,y,1.29,0,0,-1,.628,.653);
}
for(const y of [613.274,613.768,614.323,614.786,615.133]){
  test(-89.42,y,false);
  cast(-89.541,y,1.112,0,0,-1,.421,.521);
  cast(-90.174,y,1.112,0,0,-1,.149,.32);
}
cast(-90.054,605.69,1.731,0,0,-1,.389,.64);
test(-90.054,605.69,false);
test(-88.65,607.51,true);
for(let j=0;j<231;j++)for(const x of [-88.43,-88.65])test(x,596.56+j*.1,true);
for(const y of [597.426,599.906,601.854,606.647,608.743,613.451,614.786,618.861,619.62])
  cast(-88.506,y,1.512,0,0,-1,1.318,1.337);
for(const [x,y] of [[-91.58,607],[-88.27,608],[-90.42,596],[-90.53,619.72]])assert.equal(majorLevel(x,y),null);
assert.equal(scene.currentCity.lights.length,2);
console.log('Major park:',checks,'collision and grade samples,',rays,'mesh rays,',tris.length,'non-degenerate triangles');
