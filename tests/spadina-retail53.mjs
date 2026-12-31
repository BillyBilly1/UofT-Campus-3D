// Street order, unobstructed approaches and projecting sign faces.
// The expected doorway positions are independent of the current partition.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {supply} from '../src/engine/geometry/input.js';
import {scene} from '../src/engine/geometry/context.js';
import {beginDistrict} from '../src/world/campus/core/district.js';
import {spadinaLink} from '../src/world/campus/spadina-link/index.js';

for(const name of ['Campus/materials.txt','Campus/pbr/layers.tsv'])
  supply(name,readFileSync('assets/'+name));
import {spadinaArcade} from '../src/world/chinatown/spadina-south/spadina-arcade.js';
import {baysByWall,linkEntries} from '../src/world/campus/spadina-link/plan.js';
import {annexWall} from '../src/simulation/campus/annex.js';
import {load} from './access-audit.mjs';
import {sites} from '../src/world/campus/spadina-link/survey.js';
beginDistrict();
const local=process.argv.includes('--local');
const {pass}=local?{pass:(x,y)=>!annexWall(x,y)}:load('Campus');
let samples=0;
for(const [id,i,no,expected] of [[140654,2,'356',-766.837],[141156,0,'415',-506.1014],[141156,0,'413',-507.5834]]){
 const q=baysByWall.get(id+'/'+i).find(q=>q.no===no);
 const c=q.cells.find(c=>c.depth>0);
 const [[x,y],[u,v]]=sites[id][1].slice(i,i+2),w=Math.hypot(x-u,y-v),a=(u-x)/w,b=(v-y)/w;
 const at=(s,d)=>[x+a*s-b*d,y+b*s+a*d];
 const g=linkEntries.filter(o=>o.id===id&&o.no===no);
 assert.equal(g.length,1);assert(pass(g[0].x,g[0].y));
 const s=(c.a+c.b)/2;
 assert(Math.abs(at(s,0)[1]-expected)<.002,no);
 assert(no==='413'?c===q.cells[0]:c===q.cells.at(-1));
 for(const off of [-.163,-.083,0,.083,.163]){
   for(let d=-1.638;d<c.depth-.48;d+=.004){
     assert(pass(...at(s+off,d)),no+' '+[off,d]);samples++;
   }
   assert(!pass(...at(s+off,c.depth-.1)),no+' glass');
 }
}
for(const id of [140654,141156,141254,140942,140895,140918,141167]){
 const start=scene.v.length;
 spadinaLink('Link / '+id);
 const n=scene.v.length;
 assert(n>start,id);
 for(let i=start;i<n;i+=3){
   const [a,b,c]=[0,1,2].map(j=>scene.v.at(i+j).p);
   const m=b.sub(a).cross(c.sub(a)).len();
   assert(Number.isFinite(m),id+' non-finite');
 }
 console.log(id,(n-start)/3);
}
const start=scene.v.length;
spadinaArcade();
for(const [x,y,z] of [[16.787,-1.012,3.017],[27.036,-1.293,2.827]]){
 const faces=[0,0];
 for(let i=start;i<scene.v.length;i+=3){
  const [a,b,c]=[0,1,2].map(j=>scene.v.at(i+j).p);
  if(Math.abs(a.x-x)>.126||a.y>-.346||a.y<y-.02||a.z<z-.03||a.z>3.89)continue;
  const normal=b.sub(a).cross(c.sub(a));
  if(Math.abs(normal.x)>.000001)faces[Number(normal.x>0)]++;
 }
 assert(Math.min(...faces)>16,'two-sided sign '+[x,faces]);
}
console.log({local,samples});
import {linkFloor} from '../src/simulation/spadina-corridor.js';
const height=local?linkFloor:load('Campus').height;
const ground=(off,d)=>{
 const w=Math.hypot(.06,11.6),s=8.50278385085+off;
 return [167.81+(-.06*s+11.6*d)/w,-613.47+(-11.6*s-.06*d)/w];
};
let stair=0;
for(const dx of [-.487,-.312,-.167,0,.167,.312,.487]){
 const levels=new Set();
 for(let k=-224;k<=1170;k+=2){
   const d=k/1000,[x,y]=ground(dx,d);
   assert(pass(x,y),'377 blocked '+[dx,d]);
   const z=height(x,y);
   if(d<0)assert(z<.2,'raised sidewalk');
   else if(d>.03){
     const expected=d<.306?.316:d<.589?.471:.626;
     if(Math.min(Math.abs(d-.306),Math.abs(d-.589))>.002)assert(Math.abs(z-expected)<.005,[dx,d,z,expected]);
     levels.add(z.toFixed(3));
   }
   stair++;
 }
 assert.equal(levels.size,3);assert(!pass(169.32,-621.981-dx),'377 door');
}
console.log({stair});
// Ray-cast the first standing surface below head level, including
// interiors and the neighbouring bay. An uncut room floor would appear
// as a false step above the first two stair treads.
import {storefront} from '../src/world/campus/spadina-link/retail.js';
const base=scene.v.length;
storefront(141254,baysByWall.get('141254/2').find(q=>q.no==='377'),5.44);
const deck=[];
for(let i=base;i<scene.v.length;i+=3){
 const [a,b,c]=[0,1,2].map(j=>scene.v.at(i+j).p);
 const u=b.x-a.x,v=b.y-a.y,r=c.x-a.x,s=c.y-a.y,t=u*s-v*r;
 if(Math.abs(t)<1e-8||Math.max(a.y,b.y,c.y)<.015||Math.min(a.y,b.y,c.y)>1.24)continue;
 if(Math.max(a.x,b.x,c.x)<7.87||Math.min(a.x,b.x,c.x)>9.13)continue;
 deck.push([a.x,a.y,a.z,u,v,r,s,t,b.z-a.z,c.z-a.z]);
}
let confirmed=0;
for(const off of [-.536,-.311,-.123,0,.123,.311,.536]){
 for(let d=.0275;d<1.23;d+=.004){
   const X=8.50278385+off;
   const z=height(...ground(off,d));
   let hit=-1;
   for(const [x,y,h,u,v,r,s,t,b,c]of deck){
     const i=((X-x)*s-(d-y)*r)/t,j=((d-y)*u-(X-x)*v)/t;
     if(Math.min(i,j)<-1e-6||i+j>1.000001)continue;
     const level=h+i*b+j*c;
     if(level<z+2.08)hit=Math.max(hit,level);
   }
   assert(Math.abs(hit-z)<.005,'377 floor or head clearance '+[off,d,z,hit]);
   confirmed++;
 }
}
console.log({confirmed});
