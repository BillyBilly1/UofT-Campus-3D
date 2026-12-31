// Shoot horizontally through the mid-height of each of the four exposed
// corners. A view reaching the wall axis without meeting the facing fails.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {supply} from '../src/engine/geometry/input.js';
import {scene} from '../src/engine/geometry/context.js';
import {beginDistrict} from '../src/world/campus/core/district.js';
import {spadinaLink} from '../src/world/campus/spadina-link/index.js';
import {sites} from '../src/world/campus/spadina-link/survey.js';
for(const f of ['Campus/materials.txt','Campus/pbr/layers.tsv'])supply(f,readFileSync('assets/'+f));
beginDistrict();
spadinaLink('Link / 141167');
const r=sites[141167][1];
const normal=(a,b)=>Math.atan2(a[0]-b[0],b[1]-a[1]);
const failed=[];
let n=0;
for(const [h,d] of [[.24,.106],[.537,.106],[.82,.106],[.956,.152],[1.11,.152]]){
  const edges=[];
  for(let i=0;i<scene.v.length;i+=3){
    const pts=[0,1,2].map(k=>scene.v.at(i+k).p),cut=[];
    for(let j=0;j<3;j++){
      const a=pts[j],b=pts[(j+1)%3];
      if((a.z>h)===(b.z>h))continue;
      const t=(h-a.z)/(b.z-a.z);
      cut.push([a.x+(b.x-a.x)*t,a.y+(b.y-a.y)*t]);
    }
    if(cut.length===2)edges.push(cut);
  }
  for(const i of [3,4,7,8]){
    const v=r[i+1],start=normal(r[i],v),end=normal(v,r[i+2]);
    const angle=Math.atan2(Math.sin(end-start),Math.cos(end-start));
    assert(angle>.45&&angle<1.28);
    for(let k=1;k<16;k++){
      const a=start+angle*k/16,u=Math.cos(a),w=Math.sin(a);
      n++;
      const hit=edges.some(([[x,y],[p,q]])=>{
        const s=(x-v[0])*w-(y-v[1])*u,t=(p-v[0])*w-(q-v[1])*u;
        if(s*t>0||s===t)return false;
        const z=s/(s-t),dist=(x+z*(p-x)-v[0])*u+(y+z*(q-y)-v[1])*w;
        return dist>d*.79&&dist<d+.001;
      });
      if(!hit)failed.push([i,h,k]);
    }
  }
}
console.log('160 Huron',n,'probes,',failed.length,'open',failed.slice(0,3));
assert.equal(failed.length,0);
