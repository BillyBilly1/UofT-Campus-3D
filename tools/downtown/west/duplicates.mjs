// Diagnostic for co-located faces in a single western model.
import {readFileSync as read} from 'node:fs';
import {scene} from '../../../src/engine/geometry/context.js';
import {supply} from '../../../src/engine/geometry/input.js';
import {beginDistrict} from '../../../src/world/campus/core/district.js';
for(const f of ['Campus/materials.txt','Campus/pbr/layers.tsv','type.mesh','autos.mesh'])supply(f,read('assets/'+f));
beginDistrict();
const root='../../../src/world/campus/downtown/west/';
const [file,fn=file,mode='equal']=process.argv.slice(2);
const render=(await import(root+file+'.js'))[fn];
render();
const originals=new Map(),groups=new Map(),trace=new Set();
const pt=(j)=>{const p=scene.v[j].p;return [p.x,p.y,p.z].map(e=>Math.round(1e5*e)).join(',')};
for(let j=0;j<scene.v.length;j+=3){
  const key=[pt(j),pt(j+1),pt(j+2)].sort().join('/');
  if(!originals.has(key))originals.set(key,j);
  else {
    const a=originals.get(key);
    const v=scene.v[j].n,w=scene.v[a].n,d=v.x*w.x+v.y*w.y+v.z*w.z;
    if(mode==='reverse'?d>-.9999:d<.9999)continue;
    if(!groups.has(key))groups.set(key,[a]);
    groups.get(key).push(j);
    trace.add(a);trace.add(j);
  }
}
console.log('triangles',scene.v.length/3,mode==='reverse'?'back-to-back duplicates':'same-facing duplicates',trace.size-groups.size);
if(trace.size>0&&trace.size<4096){
  const refs=new Map(),original=scene.v.put;
  scene.v.length=0;
  Error.stackTraceLimit=18;
  scene.v.put=(...args)=>{
    let j=scene.v.length;
    if(trace.has(j)){
      const at=[...new Error().stack.matchAll(/downtown\/west\/([a-z0-9-]+\.js:\d+):\d+/g)].slice(0,4).map(m=>m[1]).join(' ');
      refs.set(j,at);
    }
    original.apply(scene.v,args);
  };
  render();
  const summary=new Map();
  for(const [key,ii]of groups){
    const name=ii.map(i=>refs.get(i)).join(' / ');
    if(summary.has(name)){summary.get(name).count++;continue;}
    summary.set(name,{count:1,at:pt(ii[0])});
  }
  for(const [name,{count,at}]of summary)console.log(count,name,at);
}
