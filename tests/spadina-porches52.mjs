// Measure 13 additional stone flights against the built treads and both handrails.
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
const {parcels}=await north('plan');
for(const id of [359831, 357518, 359971, 359824, 357675, 357091, 357275, 359853, 357257]){
  const edge=id===359853||id===357257;
  const [,,name]=(edge?(await north('edge-plan')).edgeLots:parcels).find(q=>q[0]===id);
  if(edge)annexEdges('Annex return / '+name+' · '+id);
  else spadinaNorth('Annex / '+name+' · '+id);
}
const boxes=scene.obstacles;
indexBarriers(boxes,boxes.length);
const hit=p=>annexWall(p.x,p.y)||collides(p.x,p.y,boxes);
const axes=[
  [234.5225,1127.8225,357257,1.28,7,1.17,.182],
  [207.28,1123.995,359831,1.28,7,1.17,0.182],
  [38.42625,1175.84,357518,1.28,7,1.17,0.182],
  [39.5275,1169.165,357518,1.28,7,1.17,0.182],
  [38.123,1246.333,359971,1.28,7,1.17,0.182],
  [38.129,1244.539,359971,1.28,7,1.17,0.182],
  [44.425,1315.371666666667,359824,1.23,7,1.17,0.182],
  [45.24,1317.79,359824,1.23,7,1.17,0.182],
  [42.275833333333,1335.946666666667,357675,1.28,7,1.17,0.182],
  [42.1625,1328.48,357675,1.28,7,1.17,0.182],
  [197.5775,1343.12,357091,1.28,7,1.17,0.182],
  [196.205,1358.3725,357275,1.28,7,1.17,0.182],
  [235.05625,917.50625,359853,1.26755,7,1.17,0.182]
];
assert.equal(doorPaths.length,13);
let sweeps=0,checks=0,blocked=0,grades=0,missing=0,paint=0,invalid=0;
for(const [x,y,id,top,n,recess,level]of axes){
  const p=doorPaths.find(t=>t.id===id&&Math.hypot(t.entry.x-x,t.entry.y-y)<.00001);
  assert(p&&p.road===(x<80?'Walmer Rd':'Madison Ave')&&p.d>3.2);
  const at=(out,b=0)=>({x:x-p.k.x*out+p.k.y*b,y:y-p.k.y*out-p.k.x*b});
  // Read real triangles on every landing, tread and foot connection.
  const floor=[];
  for(let i=0;i<scene.v.length;i+=3){
    const {p:q,n}=scene.v.at(i);
    if(n.z<.999||q.z<.155||q.z>top+.006||Math.abs(q.y-y)>18||Math.abs(q.x-x)>23)continue;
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
    const b=(.312)*j/12;
    if(sweep(at(.271,b),at(p.d-.071,b),boxes))invalid++;
    sweeps++;
    for(let t=.271;t<p.d-.07;t+=.0065){
      const u=at(t,b),run=t-recess;
      const k=Math.max(0,Math.ceil(run/.288)-1);
      const z=k<n?top-(top-.16)*k/n:level;
      if(hit(u))blocked++;
      if(Math.abs(northGrade(u.x,u.y)-z)>1e-6)grades++;
      checks++;
    }
    for(let k=-1;k<n+1;k++){
      const t=k<0?.526:k<n?recess+(k+.5)*.288:p.d-.18;
      const z=k<0?top:k<n?top-(top-.16)*k/n:level;
      if(!supports(t,b,z))missing++;
      paint++;
    }
  }
  // Both rails must stop the player and the house must remain closed.
  for(const side of [-1,1])for(const out of [.491,1.371,2.22]){
    if(!sweep(at(out),at(out,side*1.58),boxes))invalid++;
    sweeps++;
  }
  console.log({id,x,sweeps,checks,paint,blocked,grades,missing,invalid});
  assert(hit(at(.213))&&hit(at(-.091)));
}
console.log({sweeps,checks,paint,blocked,grades,missing,invalid});
assert.equal(blocked+grades+missing+invalid,0);
