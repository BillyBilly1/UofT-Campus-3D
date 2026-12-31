// Run from the project root. Exercise the actual registrations and walk
// functions in memory. This script creates no generated campus assets.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
const load=f=>import(pathToFileURL(process.cwd()+'/'+f+'.js'));
const {supply}=await load('src/engine/geometry/input');
const {scene}=await load('src/engine/geometry/context');
const {survey,site,mass,activePlans}=await load('src/world/campus/buildings/context');
const {flights}=await load('src/world/campus/buildings/village/joinery');
const {robertLanding}=await load('src/simulation/campus/robert-village');
const {surface}=await load('src/simulation/campus/grade');
const {blocked}=await load('src/simulation/campus/scene');
const expected={};
for (const row of readFileSync(new URL('../docs/utsg-robert/README.md',import.meta.url),'utf8').split('\n')) {
  if(!/^\| \d{6} \|/.test(row))continue;
  const [,key,,,,edges,v]=row.split('|');
  expected[key.trim()]=[Number(edges),Number(v)];
}
assert.equal(Object.keys(expected).length,59);
scene.currentCity={lights:[]};scene.sourceDir='Campus';supply('Campus/context.txt',readFileSync('assets/Campus/context.txt'));survey();
const buildings=activePlans();let exposed=0;
for(const [id,[edges,v]] of Object.entries(expected)){
 const P=buildings.find(p=>p.id==id);
 const begin=scene.v.length;let count=0;
 mass(P,buildings,{view(){return 1}},type=>{if(type==='exposed')count++});
 assert.equal(count,edges,'wall ownership '+id);
 assert.equal(scene.v.length-begin,v,'geometry baseline '+id);
 for(let j=begin;j<scene.v.length;j+=3){
   const {p,n}=scene.v[j];
   assert.ok(Number.isFinite(p.x+p.y+p.z+n.x+n.y+n.z),'invalid vector '+id);
   assert.ok(scene.v[j+1].p.sub(p).cross(scene.v[j+2].p.sub(p)).len()>1e-9,'collapsed triangle '+id);
 }
 exposed+=count;
}
console.log('exposed',exposed,'v',scene.v.length,'flights',flights.length)
let cnt=0,errors=0;
for(const [no,x,y,c,s,w,n,depth,run] of flights){
 const check=(u,d,z)=>{
   const a=x+s*d+c*u,b=y-c*d+s*u,h=robertLanding(a,b),lh=blocked(a,b,[]);
   if(!(Math.abs(h-z)<1e-5)||lh!==(z<0)||z>=0&&Math.abs(surface(a,b)-z)>.005){console.warn(no,a,b,n,u,d,z,h,lh);errors++}
   cnt++;
 };
 check(0,depth/2,.134+n*.164);
 check(0,.048,-1);
 check(w/2-.026,depth,-1);check(-w/2+.026,depth,-1);
 for(let k=0;k<n;k++)check(0,depth+(k+.5)*run,.134+.164*(n-k))
}
console.log('test',cnt,'err',errors)
assert.equal(flights.length,117);
assert.equal(cnt,901);
assert.equal(errors,0);
assert.equal(robertLanding(-26,-458),-1);
assert.equal(robertLanding(-21,-458),undefined);
