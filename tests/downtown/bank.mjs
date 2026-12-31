// Probe transformed triangles, not only the drawn lines in plan.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {supply} from '../../src/engine/geometry/input.js';
import {scene} from '../../src/engine/geometry/context.js';
import {beginDistrict} from '../../src/world/chinatown/core/district.js';
import {shop} from '../../src/world/chinatown/buildings/shop.js';
import {localBank,bankXY,bankLevel,bankRise,retailDoors,fences,width,mainDepth,annexDepth} from '../../src/world/chinatown/downtown/bank-plan.js';
import {swept} from './sweep.mjs';
for(const k of ['type.mesh','Chinatown/quality.cfg','Chinatown/tiles.lst','Chinatown/pbr/layers.tsv'])
  supply(k,readFileSync(new URL('../../assets/'+k,import.meta.url)));
beginDistrict();
for(const [id,step] of [['cibc-49',12],['ankang-62',18],['tim-68',26]]){
  const p=await import('../../src/world/chinatown/buildings/parcels/'+id+'.js');
  shop(p.default(),-1);
  assert.equal(scene.gen.i,step);
}
assert.deepEqual(Array.from({length:4},()=>scene.gen.sample()),[1058084663,1856216222,408508644,1706690519]);
let invalid=0,tiny=0;
const bad={};
for(let i=0;i<scene.v.length;i+=3){
  const a=scene.v.at(i),b=scene.v.at(i+1),c=scene.v.at(i+2);
  if(!Number.isFinite(a.p.x+b.p.y+c.p.z+a.n.len()))invalid++;
  const twiceArea=b.p.sub(a.p).cross(c.p.sub(a.p)).len();
  if(!(twiceArea>0))invalid++;
  if(twiceArea<1e-6){
    tiny++;
    const key=a.rgb.toString(16);bad[key]=(bad[key]||0)+1;
  }
}
const local=(x,d,z,X,t,h)=>{
  const [l,b]=bankXY(X,t),[r,a]=bankXY(x,d);
  return swept(scene.v,0,[l,b,z,r,a,h]);
};
const check=(key,want,...args)=>{
  const hit=local(...args);
  assert.equal(!!hit.count,want,key+' '+JSON.stringify(hit));
};
for(const [u,w,d,z,shop] of retailDoors){
  const gap=Math.min(w/2-.164,.542);
  check(shop+' threshold '+u,false,u-gap,-1.494,z+.117,u+gap,d-.184,z+1.889);
  check(shop+' doors',true,u-gap,d-.018,z+.473,u+gap,d+.049,z+1.631);
  check(shop+' ground',true,u-.054,-.246,z-.046,u+.053,-.185,z+.053);
  const [x,y]=bankXY(u,d-.313);
  assert(Math.abs(bankLevel(x,y)-z)<.001);
  assert(!scene.obstacles.some(k=>x>=k.left&&x<=k.right&&y>=k.bottom&&y<=k.top));
}
for(const [u,d] of [[25.49,2.201],[5.975,3.621],[13.616,1.944]]){
  const [a,b]=localBank(...bankXY(u,d));
  assert(Math.hypot(a-u,b-d)<1e-6);
}
for(const [a,b,d] of fences){
  const u=(a+b)/2,[x,y]=bankXY(u,d);
  assert(scene.obstacles.some(k=>x>=k.left&&x<=k.right&&y>=k.bottom&&y<=k.top));
  check('handrail',true,u-.146,d-.05,bankRise(u)+.806,u+.157,d+.05,bankRise(u)+1.108);
}
check('high roof',true,12.241,8.79,10.763,12.862,9.43,10.842);
check('stepped roof',false,8.162,mainDepth+.18,8.38,9.802,annexDepth-.11,10.993);
check('low roof',true,12.241,19.75,7.927,12.863,20.27,8.05);
check('west corner glazed',true,width-.153,.075,5.725,width-.092,.902,6.711);
check('west top recess',false,width-.661,.27,8.75,width-.187,1.141,10.256);
console.log('140897',scene.v.length/3,'faces',scene.obstacles.length,'barriers',tiny,'small',bad);
assert.equal(invalid,0);
