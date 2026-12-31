// Use fixed municipal edge endpoints, not the geometry's placement
// matrices. Check all five approaches against bodies, treads and rails.
import assert from 'node:assert/strict';
import {scene} from '../src/engine/geometry/context.js';
import {load} from './access-audit.mjs';
import {annexWall} from '../src/simulation/campus/annex.js';
import {linkFloor} from '../src/simulation/spadina-corridor.js';
import {backWall} from '../src/world/campus/spadina-link/blocks.js';
import {linkEntries} from '../src/world/campus/spadina-link/plan.js';
const packed=!process.argv.includes('--local');
const {pass,height}=packed?load('Campus'):{pass:(x,y)=>!annexWall(x,y),height:linkFloor};
scene.currentCity={lights:[]};
let walks=0,stops=0,support=0,rails=0,gates=0;
for(const [id,i,x,y,X,Y,h,doors]of [
 [140895,20,224.52,-547.60,224.50,-544.23,6.25,[['8',.854,0]]],
 [140895,22,222.84,-544.19,222.96,-539.52,6.25,[['10',3.549,1.264]]],
 [140942,9,292.21,-692.60,292.69,-678.35,7,[['114',1.188,.0,.582,3,1.485,.855],['116',10.693,0,.588,3,1.17,.789],['118',13.07,0,.711,4,1.583,.831]]],
]){
 const w=Math.hypot(X-x,Y-y),u=(X-x)/w,v=(Y-y)/w;
 const at=(s,d)=>[x+u*s+v*d,y+v*s-u*d];
 const start=scene.v.length;
 backWall(id,[],i,w,h);
 const triangles=[];
 for(let k=start;k<scene.v.length;k+=3){
  const [a,b,c]=[0,1,2].map(j=>scene.v.at(k+j).p);
  const U=b.x-a.x,V=b.y-a.y,H=c.x-a.x,K=c.y-a.y,t=U*K-V*H;
  assert([a,b,c].every(p=>Number.isFinite(p.x+p.y+p.z)));
  if(Math.abs(t)<1e-8||Math.max(a.z,b.z,c.z)>.76)continue;
  triangles.push([a.x,a.y,a.z,U,V,H,K,t,b.z-a.z,c.z-a.z]);
 }
 for(const [no,s,d,top,count,end,rail]of doors){
  const entries=linkEntries.filter(e=>e.id===id&&e.no===no);
  assert.equal(entries.length,1,no);
  const e=entries[0],p=at(s,d+.73);
  assert(Math.hypot(e.x-p[0],e.y-p[1])<.008&&pass(e.x,e.y),'bad anchor '+no);
  gates++;
  for(const j of [-.22,-.11,0,.11,.22]){
   const levels=new Set();let last;
   for(let q=d+.316;q<(top?4.191:3.16);q+=.0043){
    const p=at(s+j,q),z=height(...p);
    assert(pass(...p),[no,s+j,q,'blocked']);walks++;
    if(!top||q>end-.001)continue;
    assert(z<=top+.004&&z>.22&&(!last||Math.abs(last-z)<.173),[no,q,z,last]);
    last=z;levels.add(z.toFixed(3));
    assert(triangles.some(([a,b,c,U,V,H,K,t,z1,z2])=>{
     const r=((s+j-a)*K-(-q-b)*H)/t,o=((-q-b)*U-(s+j-a)*V)/t;
     return r>=-1e-6&&o>=-1e-6&&r+o<1.000001&&Math.abs(c+r*z1+o*z2-z)<.006;
    }),[no,q,z,'unsupported']);support++;
   }
   if(top)assert.equal(levels.size,count);
   assert(!pass(...at(s+j,d-.047)),[no,'through door']);stops++;
  }
  if(top)for(const sign of [-1,1])for(let a=.038;a<end;a+=.023){
    assert(!pass(...at(s+sign*rail,a)),[no,'rail',a]);rails++;
  }
 }
 if(id===140942)for(const [l,r] of [[.1,.37],[2,9.9],[11.536,12.24],[13.91,14.16]])
  for(let p=l;p<r;p+=.029){
   assert(!pass(...at(p,3.782)),['wire mesh',p]);rails++;
  }
}
console.log({packed,gates,walks,support,stops,rails});
