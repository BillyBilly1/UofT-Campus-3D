import assert from 'node:assert/strict';
import {prepare} from '../tools/source.js';
import {scene,group} from '../src/engine/geometry/context.js';
import {beginDistrict} from '../src/world/campus/core/district.js';
import {garden,mcGillFootprint} from '../src/world/campus/buildings/yonge-college/garden.js';
import {yongeSurface} from '../src/simulation/campus/yonge.js';
prepare('Campus');
beginDistrict();
garden();
group('end');
assert.equal(mcGillFootprint().length,6);
const index=scene.groups.findIndex(([s])=>s.includes('McGill Parkette'));
assert.ok(index>=0);
const side=(a,b,x,y)=>(b.x-a.x)*(y-a.y)-(b.y-a.y)*(x-a.x);
const L=1610.231,B=-606.007,d=.077,W=1133,H=1196;
const actual=new Float32Array(W*H);
for(let k=scene.groups[index][1];k<scene.groups[index+1][1];k+=3){
  const a=scene.v.at(k).p,b=scene.v.at(k+1).p,c=scene.v.at(k+2).p;
  const level=p=>[.201,.212,.261,.281].some(z=>Math.abs(p.z-z)<1e-6);
  if(!level(a)||!level(b)||!level(c))continue;
  const area=side(a,b,c.x,c.y);
  if(area<=1e-8)continue;
  const l=Math.max(0,Math.ceil((Math.min(a.x,b.x,c.x)-L)/d));
  const r=Math.min(W-1,Math.floor((Math.max(a.x,b.x,c.x)-L)/d));
  const low=Math.max(0,Math.ceil((Math.min(a.y,b.y,c.y)-B)/d));
  const high=Math.min(H-1,Math.floor((Math.max(a.y,b.y,c.y)-B)/d));
  for(let j=low;j<=high;j++)for(let i=l;i<=r;i++){
    const x=L+i*d,y=B+j*d;
    const f=side(a,b,x,y),g=side(b,c,x,y),h=side(c,a,x,y);
    if(f>=0&&g>=0&&h>=0)actual[i+j*W]=(f*c.z+g*a.z+h*b.z)/area;
  }
}
let above47mm=0,samples=0,drives=0,miss=0,maxDelta=0;
for(let i=0;i<actual.length;i++){
  if(!actual[i])continue;
  const x=L+(i%W)*d,y=B+Math.floor(i/W)*d;
  const delta=Math.abs(yongeSurface(x,y)-actual[i]);
  if(delta>.0001)miss++;
  if(delta>.0475)above47mm++;
  maxDelta=Math.max(delta,maxDelta);
  if(y< -580&&x>=1631&&x<=1641)drives++;
  samples++;
}
console.log('Sheard and McGill',{samples,drives,miss,maxDelta,above47mm});
assert.ok(samples>210000&&drives>30000);
assert.equal(miss,0);
for(const y of [-580,-589,-598])for(const x of [1633.8,1638.7])
  assert.equal(yongeSurface(x,y),.212);
