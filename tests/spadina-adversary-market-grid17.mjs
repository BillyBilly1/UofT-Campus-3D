// Verify that a walk starting in the established Spadina corridor can
// actually reach the approaches of all additional houses. A free-standing
// camera or a short clean path at the shop itself cannot establish this.
import fs from 'node:fs';
import {load} from './access-audit.mjs';
import {sweep} from '../src/simulation/barriers.js';
const base=process.env.EVIDENCE||'qa/spadina-adversary/facades17',read=k=>JSON.parse(fs.readFileSync(base+'/'+k+'.json'));
const {pass,height,sim}=load('Campus');
const wide=/facades(?:19|2[0-9])$/.test(base);
const extended=+base.slice(-2)>=20;
const left=wide?-180:-64,bottom=extended?-1580:wide?-989:-956,step=.25;
const w=extended?3121:wide?2745:2281,n=extended?4481:wide?2117:1985,count=w*n;
const predecessor=new Int32Array(count).fill(-1),level=new Float32Array(count),queue=new Int32Array(count);
const index=(x,y)=>Math.round((x-left)/step)+w*Math.round((y-bottom)/step);
const point=k=>({x:left+(k%w)*step,y:bottom+Math.floor(k/w)*step});
const start=index(132,-726);
const seed=point(start);
if(!pass(seed.x,seed.y))throw Error('Choose a new free-walk start on Spadina');
let begin=0,end=0;queue[end++]=start;predecessor[start]=start;level[start]=height(seed.x,seed.y);
while(begin<end){
 const k=queue[begin++],a=point(k);
 for(const off of [-1,1,w,-w]){
  const j=k+off;
  if(j<0||j>=count||predecessor[j]!==-1)continue;
  if((off===1&&j%w===0)||(off===-1&&k%w===0))continue;
  const b=point(j);
  if(!pass(b.x,b.y)){predecessor[j]=-2;continue;}
  const z=height(b.x,b.y);
  if(!Number.isFinite(z)||Math.abs(level[k]-z)>.24||sweep(a,b,sim.sim.boxes))continue;
  predecessor[j]=k;queue[end++]=j;level[j]=z;
 }
}
const market=read('market/doors'),huron=read('huron-portals').map(p=>({...p,key:'huron-'+p.no,depth:.79}));
const reach=[];
const east=wide?read('east/doors').filter(q=>q.id!==137502):[];
const dundas=wide?read('dundas/doors'):[];
const lower=[];
if(+base.slice(-2)>=20){
 // The lower and upper entrances are on the same wall but two
 // different stair flights. Measure along the surveyed wall to the
 // centre of the left-hand glass leaf of the coffee shop.
 const upper=market.find(t=>t.key==='m140285-44');
 const [a,b]=read('market/inventory').find(t=>t.id===140285).ring[2];
 const {nx,ny}=upper,depth=.691;
 lower.push({key:'m140285-44-lower',nx,ny,depth,x:a-2.481*ny-depth*nx,y:b+2.481*nx-depth*ny});
}
const extra=extended?[...read('beverley/doors'),...read('east/doors').filter(q=>q.id===137502)]:[];
if(+base.slice(-2)>=21)extra.push(...read('extra-doors'));
for(const q of [...market,...huron,...east,...dundas,...lower,...extra]){
 const {x,y,nx,ny}=q;
 const findings=[];
 for(const t of [.5,.8,1+q.depth,2.2+q.depth]){
  const a=x+t*nx,b=y+t*ny;
  const k=index(a,b),{x:u,y:v}=point(k);
  const inGrid=k>=0&&k<count&&Math.hypot(a-u,b-v)<.18;
  const linked=inGrid&&predecessor[k]>=0;
  const actual=pass(a,b),ok=actual&&linked&&Math.abs(level[k]-height(a,b))<=.24&&!sweep({x:u,y:v},{x:a,y:b},sim.sim.boxes);
  findings.push({t,actual,grid:[u,v],inGrid,linked,ok,k});
 }
 const match=findings.find(t=>t.ok);
 let metres=null,corners=[];
 if(match){
  let length=0,prior=null;
  for(let k=match.k;start!==k;){
   const j=predecessor[k];
   if(prior!==(j-k))corners.push(point(k));
   length++;prior=j-k;k=j;
  }
  corners.push(seed);
  metres=length*step;
 }
 reach.push({key:q.key,x,y,findings,metres,corners:corners.reverse()});
}
const failures=reach.filter(t=>t.metres==null).map(t=>t.key);
const nearest=reach.filter(t=>!t.findings[0].ok).map(t=>t.key);
const summary={seed,left,bottom,step,w,n,free:end,total:reach.length,failures,nearest};
console.log(summary);
fs.writeFileSync(base+'/market/access.json',JSON.stringify({...summary,reach},null,2)+'\n');
// The D35 west end repairs are on background parcels. Check which actual
// cameras in this round can be walked to without leaving the playable area.
if(base.endsWith('facades24')){
 const poses=read('views').Campus;
 const routeReport=[];
 for(const [id,[x,y,z]] of Object.entries(poses)){
  const k=index(x,y),grid=point(k),dz=z-height(x,y);
  const sample=k>=0&&k<count&&Math.hypot(grid.x-x,grid.y-y)<.18;
  const standing=pass(x,y),eye=dz>=1.42&&dz<1.82;
  if(!id.startsWith('r24-path-')&&!eye)continue;
  const connected=standing&&eye&&sample&&predecessor[k]>=0&&Math.abs(level[k]-height(x,y))<=.24&&!sweep(grid,{x,y},sim.sim.boxes);
  let metres=null,corners=[];
  if(connected){
   let steps=0,last=-1;
   for(let i=k;i!==start;){
    const next=predecessor[i];
    if(last!==next-i)corners.push(point(i));
    last=next-i;i=next;steps++;
   }
   metres=steps*step+Math.hypot(grid.x-x,grid.y-y);
   corners.push(seed);corners.reverse();
  }
  routeReport.push({id,x,y,z,standing,eye,sample,connected,metres,corners});
 }
 fs.writeFileSync(base+'/market/camera-paths.json',JSON.stringify(routeReport,null,2)+'\n');
 const app=routeReport.filter(t=>t.id.startsWith('r24-path-'));
 console.log('western routes',app.length,'connected',app.filter(t=>t.connected).length,'no route',app.filter(t=>!t.connected).map(t=>t.id));
}
