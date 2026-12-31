// Confirm the low stands on both sides of the 14 entrance can contain
// each pair, a stable heel and forefoot, and a gap under the arch.
import assert from 'node:assert/strict';
import {scene} from '../src/engine/geometry/context.js';
import {footwear} from '../src/world/campus/spadina-link/courage-shoes.js';
scene.currentCity={lights:[]};
const silhouettes=new Set();
for(let k=0;k<8;k++){
  for(const s of [-1,1]){
    const begin=scene.v.length;
    footwear(s*.083,.051,0,k,s);
    const points=[];
    for(let t=begin;t<scene.v.length;t+=3){
      const [a,b,c]=[0,1,2].map(j=>scene.v.at(t+j).p);
      assert.ok(b.sub(a).cross(c.sub(a)).len()>1e-10);
      points.push(a,b,c);
    }
    assert.ok(points.every(({x,y,z})=>x*s>.001&&x*s<.171&&y>0&&y<.413&&z>=0));
    assert.ok(points.some(p=>p.z===0&&p.y<.195),'forefoot contact');
    assert.ok(points.some(p=>p.z===0&&p.y>.3),'heel contact');
    assert.ok(points.every(p=>p.z>.005||p.y<.205||p.y>.273),'unbroken flat sole');
    silhouettes.add(Math.round(Math.max(...points.map(p=>p.z))*10000));
  }
}
assert.equal(silhouettes.size,8);
console.log({shapes:silhouettes.size,triangles:scene.v.length/3});
