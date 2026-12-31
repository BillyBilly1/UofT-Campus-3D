// Compare the sloped Dundas asphalt with its inlaid finishes and check
// that the four surveyed rear apron joints still share a single edge.
import assert from 'node:assert/strict';
import {inputs} from '../tools/source.js';
import {scene} from '../src/engine/geometry/context.js';
import {supply} from '../src/engine/geometry/input.js';
import {east,north} from '../src/simulation/spadina-origin.js';
import {packedTop} from '../src/world/spadina/court-boundaries.js';

for(const [name,data] of inputs('Chinatown'))supply(name,data);
const {beginDistrict}=await import('../src/world/chinatown/core/district.js');
const {streetBase,asphaltHeight}=await import('../src/world/chinatown/streets/paving.js');
const {northServiceLane}=await import('../src/world/chinatown/spadina-south/dundas-west.js');
beginDistrict();
streetBase();
const first=scene.v.length;
northServiceLane();
const tints=new Set([0xa1a0a5,0x87878d,0x676365,0x747179,0x8a898c,0xacaab1]);
const sections=new Map([[9.332,.147],[17.351,.145],[23.94,.145],[25.038,.145]]);
let count=0,drops=0,rear=0;
for(let i=0;i<scene.v.length;i+=3){
  const vertex=scene.v.at(i);
  if(i<first?vertex.layer!==scene.ids.road:vertex.rgb!==0x665f59)continue;
  const [a,b,c]=[vertex.p,scene.v.at(i+1).p,scene.v.at(i+2).p];
  const area=b.sub(a).cross(c.sub(a)).z/2;
  if(i<first){
    if(a.z<-.021||a.z>.028)continue;
    if(!tints.has(vertex.rgb)&&!(a.y>=-95&&a.y<=-75))continue;
    if(tints.has(vertex.rgb)){
      for(const p of [a,b,c])
        assert(Math.abs(p.z-asphaltHeight(p.x,p.y))<1e-6,`raised finish at ${p.x},${p.y}`);
      drops+=area;
    }
  }else{
    for(const p of [a,b,c]){
      const y=Math.round(p.y*1000)/1000;
      if(sections.has(y))assert(Math.abs(p.z-sections.get(y))<1e-6,`rear apron at ${y}`);
    }
    rear+=area;
  }
  assert(area>0&&packedTop(a,b,c,east,north),`fold at ${a.x},${a.y}`);
  count++;
}
assert(drops>.681&&drops<.685,`inlaid asphalt finish area ${drops}`);
assert(Math.abs(rear-171.202)<.002,`rear apron coverage ${rear}`);
console.log('Dundas asphalt and service apron', {count,drops,rear});
