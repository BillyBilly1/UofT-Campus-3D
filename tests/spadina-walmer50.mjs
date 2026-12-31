// Run with node tests/spadina-walmer50.mjs. An optional source root
// permits D49 negative controls using the same measurements and camera.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {readFileSync} from 'node:fs';
const root=process.argv[2]??'.';
const load=name=>import(pathToFileURL(root+'/src/'+name+'.js').href);
const north=name=>load('world/campus/spadina-north/'+name);
const {supply}=await load('engine/geometry/input');
for(const f of ['autos.mesh','type.mesh','Campus/materials.txt','Campus/pbr/layers.tsv'])
  supply(f,readFileSync('assets/'+f));
const {beginDistrict}=await load('world/campus/core/district');
beginDistrict();
const {scene}=await load('engine/geometry/context');
const {annexEdges}=await north('edges'),{spadinaNorth}=await north('index');
const {doorPaths}=await north('walks');
const {northGrade}=await load('simulation/spadina');
const {annexWall}=await load('simulation/campus/annex');
const {sweep,collides,indexBarriers}=await load('simulation/barriers');
spadinaNorth('Annex / 99A-99B-101A-101B Walmer Road · 359972');
annexEdges('Annex return / 100–102 Walmer Road · 357560');
const boxes=scene.obstacles;
indexBarriers(boxes,boxes.length);
const hit=p=>annexWall(p.x,p.y)||collides(p.x,p.y,boxes);
const axes=[
  [38.134,1234.464,359972,1.28,7,1.17,.182],
  [38.086,1227.456,359972,1.28,7,1.17,.182],
  [10.715,1202.4375,357560,.98,5,1.21,.173],
  [10.705,1203.7325,357560,.98,5,1.21,.173]
];
assert.equal(doorPaths.length,4);
let sweeps=0,checks=0,blocked=0,grades=0,missing=0,paint=0,invalid=0;
for(const [x,y,id,top,n,recess,level]of axes){
  const p=doorPaths.find(t=>t.id===id&&Math.hypot(t.entry.x-x,t.entry.y-y)<.00001);
  assert(p&&p.road==='Walmer Rd'&&p.d>7);
  const at=(out,b=0)=>({x:x-p.k.x*out+p.k.y*b,y:y-p.k.y*out-p.k.x*b});
  // Read real triangles on every landing, tread and foot connection.
  const floor=[];
  for(let i=0;i<scene.v.length;i+=3){
    const {p:q,n}=scene.v.at(i);
    if(n.z<.999||q.z<.155||q.z>top+.006||Math.abs(q.y-y)>7||Math.abs(q.x-x)>10)continue;
    floor.push([q,scene.v.at(i+1).p,scene.v.at(i+2).p]);
  }
  const supports=(out,b,z)=>{
    const a=at(out,b);
    return floor.some(t=>Math.abs(t[0].z-z)<1e-5&&t.every((v,i)=>{
      const q=t[(i+1)%3];
      return (q.x-v.x)*(a.y-v.y)-(q.y-v.y)*(a.x-v.x)>=-1e-6;
    }));
  };
  for(let j=-12;j<=12;j++){
    const b=(id===357560?.081:.312)*j/12;
    if(sweep(at(.271,b),at(p.d-.071,b),boxes))invalid++;
    sweeps++;
    for(let t=.271;t<p.d-.07;t+=.0065){
      const u=at(t,b),k=Math.max(0,Math.ceil((t-recess)/.288)-1);
      const cross=id===359972&&t>=3.312&&t<=4.33&&(y>1231?b>=-.016:b<=.016);
      const z=k<n?top-(top-.16)*k/n:cross?.187:level;
      if(hit(u))blocked++;
      if(Math.abs(northGrade(u.x,u.y)-z)>1e-6)grades++;
      checks++;
    }
    for(let k=-1;k<n+1;k++){
      const t=k<0?.526:k<n?recess+(k+.5)*.288:5.532;
      const z=k<0?top:k<n?top-(top-.16)*k/n:level;
      if(!supports(t,b,z))missing++;
      paint++;
    }
  }
  // Both rails must stop the player and the house must remain closed.
  for(const side of [-1,1])for(const out of [.491,1.371,2.41]){
    if(!sweep(at(out),at(out,side*1.108),boxes))invalid++;
    sweeps++;
  }
  assert(hit(at(.213))&&hit(at(-.091)));
}
console.log({sweeps,checks,paint,blocked,grades,missing,invalid});
assert.equal(blocked+grades+missing+invalid,0);
