// Reproject the independent camera sample points into the same high detail model.
// Output is diagnostic only. Each witness is checked again in the game.
import {readFileSync as read} from 'node:fs';
import {scene} from '../../../src/engine/geometry/context.js';
import {supply} from '../../../src/engine/geometry/input.js';
import {beginDistrict} from '../../../src/world/campus/core/district.js';
for(const f of ['Campus/materials.txt','Campus/pbr/layers.tsv','type.mesh','autos.mesh'])supply(f,read('assets/'+f));
beginDistrict();
const inputs=JSON.parse(read('qa/downtown/west/notes/'+(process.argv[2]||'r5-all')+'.json'));
const root='../../../src/world/campus/downtown/west/';
for(const [file,fn]of process.argv[3]==='all'?[['index','west']]:[['sides','gallerySides'],['sharp','tabletop'],['college','college'],['artshop','artShop'],['tower','bellTower'],['soho','soho'],['queen-276','queen276']]){
 const render=(await import(root+file+'.js'))[fn];
 const original=scene.v.put;scene.v.length=0;
 render();
 let trace=new Set(),indices=inputs.map(()=>[]);
 const colors=new Map();
 for(let [k,a]of inputs.entries())for(let c of new Set(a.slice(9))){
   if(!colors.has(c))colors.set(c,[]);
   colors.get(c).push(k);
 }
 const pt=(k)=>scene.v[k].p.clone();
 for(let j=0;j<scene.v.length;j+=3){
  const first=scene.v[j],ks=colors.get(first.rgb);
  if(!ks)continue;
  const n=first.n,p=first.p;
  for(let k of ks){
   let [f,count,exact,x,y,z,a,b,c]=inputs[k];

   if(n.x*a+n.y*b+n.z*c<.99987)continue;
   const dot=u=>u.x*n.x+u.y*n.y+u.z*n.z;const dist=(x-p.x)*n.x+(y-p.y)*n.y+(z-p.z)*n.z;
   if(Math.abs(dist)>.003)continue;
   const point=pt(j);point.x=x;point.y=y;point.z=z;
   const tri=[pt(j),pt(j+1),pt(j+2)];
   if(!tri.every((s,i)=>dot(tri[(i+1)%3].sub(s).cross(point.sub(s)))>-1e-4))continue;
   trace.add(j);indices[k].push([j,first.rgb,dist]);
  }
 }
 const refs=new Map();
 scene.v.length=0;
 Error.stackTraceLimit=22;
 scene.v.put=(...args)=>{
   let j=scene.v.length;
   if(trace.has(j)){
     const at=[...new Error().stack.matchAll(/downtown\/west\/([a-z0-9-]+\.js:\d+):\d+/g)].slice(0,4).map(m=>m[1]).join(' ');
     refs.set(j,at);
   }
   original(...args);
 };
 render();
 scene.v.put=original;
 for(let [k,seq]of indices.entries())if(seq.length){
   const [f,n,flag]=inputs[k];
   console.log(k,f,n,flag,...seq.map(([j,c,d])=>[c.toString(16),Math.round(d*1e4),refs.get(j)].join(':')));
 }
}
