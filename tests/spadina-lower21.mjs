// Cross-check the saved mesh with the live controller. Use street distances
// along the City outlines, independently of the three stairs' definitions.
import {readFileSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {join} from 'node:path';
import {addRanges,campusTriangles} from '../tools/campus-triangles.js';
import {marketLots} from '../src/world/campus/spadina-link/market-perimeter.js';
import {walk} from '../src/simulation/walking.js';
import {blocked} from '../src/simulation/campus/scene.js';
import {load} from './access-audit.mjs';
const {meta,pass,height,sim}=load('Campus');
const read=p=>readFileSync(p,'utf8');
const spans=new Map(),labels=[];
for(const [district,name] of [['Campus','A'],['Campus-market','H']]){
 for(const [j,g] of JSON.parse(read('.cache/'+district+'-groups.json')).entries()){
   const b=g.bounds;
   if(!b||b[0]>-8||b[3]<-18||b[1]>-800||b[4]<-880||b[2]>2.1||b[5]<-1.4)continue;
   addRanges(spans,g,labels.push(name+(j+1)+' '+g.name)-1);
 }
}
const wells=[
 [140260,8,'20–22',6.538,7.868,-2.891,-.505,7,.223],
 [140599,25,'36',5.354,6.891,-3.172,-.321,8,.238],
 [140285,2,'44',1.853,4.644,-2.172,.691,7,.284],
];
const round=n=>Number.isFinite(n)?+n.toFixed(6):null;
function inspect([id,edge,name,l,r,nose,door,count,run]){
 const [,outline]=marketLots[id];
 const [x,y]=outline[edge],[a,b]=outline[edge+1],w=Math.hypot(a-x,b-y);
 const c=(a-x)/w,s=(b-y)/w,phi=Math.atan2(s,c)*180/Math.PI;
 const xy=(u,d)=>[x+u*c-d*s,y+u*s+d*c];
 // Plate 115 shows the upper flight on the left. Probe the former
 // cellar axis, now on the stoop, for an unintended second depression.
 if(name==='36'){
  for(const u of [4.223,4.515,4.609])for(const d of [-3.101,-2.474,-1.841,-1.36,-.668]){
   const pos=xy(u,d);
   assert(pass(...pos),'former 36 well blocked '+pos);
   assert(height(...pos)>.101,'ghost well '+pos);
   if(d> -1.508)assert(Math.abs(height(...pos)-.94)<.004,'upper landing '+pos);
  }
 }
 const uv=(X,Y)=>[(X-x)*c+(Y-y)*s,(Y-y)*c-(X-x)*s];
 const u0=l+.0033,d0=nose-.1637,step=.01,cols=Math.ceil((r-u0)/step),rows=Math.ceil((door-d0)/step);
 const cells=[];
 for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
   const u=u0+i*step,d=d0+j*step,[x,y]=xy(u,d);
   cells.push(pass(x,y)?{u,d,x,y,z:height(x,y),floor:Infinity,cap:Infinity}:null);
 }
 // Include both front and back faces for clearance. Only reasonably level
 // upward-facing, opaque triangles may supply a walking surface.
 function add(A,B,C,idx,pane){
   const [[a,b,z],[p,q,t],[e,f,h]]=[A,B,C];
   const area=(p-a)*(f-b)-(e-a)*(q-b);
   if(Math.abs(area)<1e-10)return;
   const flat=!pane&&area>0&&Math.hypot((q-b)*(h-z)-(t-z)*(f-b),(t-z)*(e-a)-(h-z)*(p-a))<.45*area;
   const [[u,v],[u1,v1],[u2,v2]]=[uv(a,b),uv(p,q),uv(e,f)];
   const left=Math.max(0,Math.ceil((Math.min(u,u1,u2)-u0)/step)),right=Math.min(cols-1,Math.floor((Math.max(u,u1,u2)-u0)/step));
   if(right<left)return;
   const front=Math.max(0,Math.ceil((Math.min(v,v1,v2)-d0)/step)),back=Math.min(rows-1,Math.floor((Math.max(v,v1,v2)-d0)/step));
   for(let j=front;j<=back;j++)for(let i=left;i<=right;i++){
     const sample=cells[j*cols+i];if(!sample)continue;
     const dx=sample.x-a,dy=sample.y-b;
     const m=(dx*(f-b)-dy*(e-a))/area,n=(dy*(p-a)-dx*(q-b))/area;
     if(m<0||n<0||m+n>1)continue;
     const dz=z+(t-z)*m+(h-z)*n-sample.z;
     if(flat&&Math.abs(dz)<Math.abs(sample.floor)){
       sample.floor=dz;sample.below=labels[idx];
     }
     if(dz>.045&&dz<sample.cap){
       sample.cap=dz;sample.above=labels[idx];
     }
   }
 }
 function route(u,d,dir,fast){
   const [x,y]=xy(u,d);
   const p={x,y,yaw:phi+dir,floor:height(x,y)};
   const avatar={p,keys:new Set([13]),turn(){},eye:1.655,standingEye:1.655,z:p.floor+1.655,bob:0,phase:0,fast};
   const start=[u,d,p.floor].map(round);
   let maxStep=0,risers=0;
   const clear=pass(x,y);
   if(clear)for(let k=0;k<132;k++){
     const prev={...p};
     walk(avatar,1/60,prev,sim.sim.boxes,blocked,height);
     const change=Math.abs(p.floor-prev.floor);if(change>.058)risers++;
     maxStep=Math.max(maxStep,change);
     // A sprint continues across Kensington and both curbs if allowed
     // the same 132-frame budget as the slow walk. End the ascent on
     // the original sidewalk, checking the last transition as well.
     if(dir===-90&&uv(p.x,p.y)[1]<nose-.21)break;
   }
   return {start,clear,dir,fast,end:[...uv(p.x,p.y),p.floor].map(round),maxStep:round(maxStep),risers};
 }
 function report(){
   const free=cells.filter(Boolean),below=free.filter(t=>t.z<0);
   const blockedHead=free.filter(t=>t.cap<1.84),unsupported=free.filter(t=>Math.abs(t.floor)>.01);
   const outside=free.filter(t=>t.d>nose+.001&&t.z>=0);
   const measured=below.filter(t=>Math.abs(t.z-(.137-.174*Math.min(count,Math.floor((t.d-nose)/run)+1)))>.003);
   const paths=[],cross=[],issues=[];
   for(const fast of [false,true]){
     for(let k=0;k<7;k++){
       const u=l+.39+(r-l-.78)*k/6;
       const down=route(u,nose-.33,90,fast);
       const up=route(down.end[0],down.end[1]-.002,-90,fast);
       paths.push({down,up});
       if(!down.clear||!up.clear||down.risers!==count||up.risers!==count||down.end[1]>=door-.22||
           down.end[2]>-1||up.end[1]>nose-.14||up.end[2]<.1||Math.max(up.maxStep,down.maxStep)>.193)
         issues.push({down,up});
     }
     for(let d=nose+.154;d<door-.446;d+=.187)for(const dir of [0,180]){
       const side=route(.5*(l+r),d,dir,fast);
       cross.push(side);
       // Sliding along a slightly oblique rail may move to the next
       // tread. Only allow a crossing at the actual nosing, never
       // a step through the guard or an unexplained height change.
       const index=d=>Math.min(count,Math.floor((d-nose)/run)+1);
       if(!side.clear||side.end[0]<l+.24||side.end[0]>r-.24||
          side.maxStep>.18||Math.abs(side.end[1]-d)>.03||
          side.risers!==Math.abs(index(d)-index(side.end[1])))issues.push(side);
     }
   }
   const worst=rows=>({n:rows.length,examples:rows.slice(0,3)});
   return {id,name,samples:free.length,below:below.length,
     minClearance:round(below.reduce((h,t)=>Math.min(h,t.cap),Infinity)),
     maxError:round(free.reduce((h,t)=>Math.max(h,Math.abs(t.floor)),0)),
     blockedHead:worst(blockedHead),unsupported:worst(unsupported),outside:worst(outside),
     incorrectStep:worst(measured),badPaths:worst(issues),paths,cross};
 }
 return {add,report};
}
const checks=wells.map(inspect);
for(const {p,indices,runs,pane} of campusTriangles(read,meta,spans)){
 for(const [idx,l,r] of runs)for(let t=l;t<r;t+=3){
   const i=indices[t]*3,j=indices[t+1]*3,k=indices[t+2]*3;
   if(Math.min(p[i],p[j],p[k])>-8||Math.max(p[i],p[j],p[k])< -18||
      Math.min(p[i+1],p[j+1],p[k+1])> -800||Math.max(p[i+1],p[j+1],p[k+1])< -880||
      Math.min(p[i+2],p[j+2],p[k+2])>2.1||Math.max(p[i+2],p[j+2],p[k+2])< -1.4)continue;
   const a=p.subarray(i,i+3),b=p.subarray(j,j+3),c=p.subarray(k,k+3);
   for(const {add} of checks)add(a,b,c,idx,pane);
 }
}
const results=checks.map(q=>q.report());
if(process.env.EVIDENCE)writeFileSync(join(process.env.EVIDENCE,'lower-checks.json'),JSON.stringify(results,null,2)+'\n');
console.table(results.map(t=>({name:t.name,samples:t.samples,below:t.below,min:t.minClearance,error:t.maxError,
 missing:t.unsupported.n,head:t.blockedHead.n,level:t.outside.n,grade:t.incorrectStep.n,
 trips:2*t.paths.length,cross:t.cross.length,failed:t.badPaths.n})));
for(const t of results){
  assert(t.below>1000);
  for(const key of ['unsupported','blockedHead','outside','incorrectStep','badPaths'])assert.equal(t[key].n,0,t.name+' '+key+' '+JSON.stringify(t[key].examples[0]));
}
