// Downstairs side walls must face into the occupied void. Trace from
// the stair to sampled side-wall positions using the packed triangles.
import fs from 'node:fs';
import {join} from 'node:path';
import {load} from './access-audit.mjs';
import {addRanges,campusTriangles} from '../tools/campus-triangles.js';
const dir=process.env.EVIDENCE||'qa/spadina-adversary/facades20';
const read=s=>fs.readFileSync(s,'utf8');
import {marketLots} from '../src/world/campus/spadina-link/market-perimeter.js';
const {meta,height,pass}=load('Campus');
const spans=new Map(),groups=[];
for(const [zone,tag]of [['Campus','A'],['Campus-market','H']]){
 for(const [idx,g]of JSON.parse(read('.cache/'+zone+'-groups.json')).entries()){
  const b=g.bounds;
  if(!b||b[0]>-8||b[1]>-800||b[3]<-18||b[4]<-880||b[2]>.15||b[5]<-1.6||g.file?.match(/\/(vehicles|cast)\//))continue;
  addRanges(spans,g,groups.push({tag:tag+(idx+1),name:g.name})-1);
 }
}
const shift=Number(process.env.WELL_BIAS||0);
if(Math.abs(shift)>.001)throw Error('Shift less than 1 mm');
const data=[],pits=[[140260,8,7.203],[140285,2,3.16]];
if(+dir.slice(-2)>=21)pits.push([140599,25,6.115]);
for(const [id,edge,along]of pits){
 const [,ring]=marketLots[id];
 const [x,y]=ring[edge],[x1,y1]=ring[edge+1],len=Math.hypot(x1-x,y1-y);
 const ux=(x1-x)/len,uy=(y1-y)/len;
 const rays=[];
 for(let i=0;i<143;i++){
   const depth=(id===140599?-3.173:-2.933)+.03*i+shift,hx=x+ux*along-uy*depth,hy=y+uy*along+ux*depth;
   const z=height(hx,hy),standing=pass(hx,hy);
   for(let k=z+.041;k<.118;k+=.06)for(const sign of [-1,1]){
     rays.push({depth,k,sign,standing,first:Infinity});
   }
 }
 data.push({id,along,rays,uv:(a,b)=>[(a-x)*ux+(b-y)*uy-along,(b-y)*ux-(a-x)*uy]});
}
for(const {p,indices,runs,pane} of campusTriangles(read,meta,spans)){
 if(pane)continue;
 for(const [idx,l,r] of runs)for(let t=l;t<r;t+=3){
   const i=indices[t]*3,j=indices[t+1]*3,k=indices[t+2]*3;
   const z=p[i+2],a=p[j+2]-z,b=p[k+2]-z;
   if(z+Math.max(0,a,b)<-1.26||z+Math.min(0,a,b)>.15)continue;
   for(const {rays,uv} of data){
     const [x,y]=uv(p[i],p[i+1]),[s,h]=uv(p[j],p[j+1]),[u,v]=uv(p[k],p[k+1]);
     if(Math.min(x,s,u)>2||Math.max(x,s,u)<-2||Math.min(y,h,v)>1||Math.max(y,h,v)<-3.3)continue;
     const nx=(h-y)*b-(v-y)*a;
     if(Math.abs(nx)<1e-8)continue;
     for(const q of rays){
       const m=((q.depth-y)*b-(q.k-z)*(v-y))/nx,n=((q.k-z)*(h-y)-(q.depth-y)*a)/nx;
       if(m<0||n<0||m+n>1)continue;
       const dist=q.sign*(x+(s-x)*m+(u-x)*n);
       if(dist<.04||dist>2||dist>=q.first)continue;
       q.first=dist;q.front=q.sign*nx<0;q.owner=groups[idx].tag;
     }
   }
 }
}
const report=data.flatMap(({rays,id,along})=>[-1,1].map(sign=>{
 const sample=rays.filter(r=>r.sign===sign),back=sample.filter(r=>r.front===false),miss=sample.filter(r=>!isFinite(r.first));
 if(!sample.length)throw Error('Empty stair '+id);
 return {id,along,sign,n:sample.length,standing:sample.filter(t=>t.standing).length,reverseAtPlayer:back.filter(t=>t.standing).length,missAtPlayer:miss.filter(t=>t.standing).length,back:back.length,miss:miss.length,examples:[...back.filter(t=>t.standing).slice(0,4),...back.slice(0,4),...miss.slice(0,4)]};
}));
fs.writeFileSync(join(dir,'market/well-sides'+(shift?'-'+shift:'')+'.json'),JSON.stringify(report,null,2)+'\n');
console.table(report.map(({examples,...row})=>row));
