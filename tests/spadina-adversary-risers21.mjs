// Inspect every vertical riser of the three down flights *from below*.
// A successful grade/step test does not verify triangle winding.
// All planes are checked independently of the procedural surface helper.
import fs from 'node:fs';
import {join} from 'node:path';
import {load} from './access-audit.mjs';
import {addRanges,campusTriangles} from '../tools/campus-triangles.js';
const dir=process.env.EVIDENCE||'qa/spadina-adversary/facades21';
const read=s=>fs.readFileSync(s,'utf8');
import {marketLots} from '../src/world/campus/spadina-link/market-perimeter.js';
const {meta}=load('Campus');
const spans=new Map(),groups=[];
for(const [zone,tag]of [['Campus','A'],['Campus-market','H']]){
 for(const [idx,g]of JSON.parse(read('.cache/'+zone+'-groups.json')).entries()){
  const b=g.bounds;
  if(!b||b[0]>-8||b[1]>-800||b[3]<-18||b[4]<-880||b[2]>.15||b[5]<-1.6||g.file?.match(/\/(vehicles|cast)\//))continue;
  addRanges(spans,g,groups.push({tag:tag+(idx+1),name:g.name})-1);
 }
}
const flights=[];
for(const [id,no,edge,nose,run,count,l,r]of [[140260,'20/22',8,-2.891,.223,7,6.619,7.729],[140285,'44',2,-2.172,.284,7,2.04,4.478],[140599,'36',25,-3.172,.238,8,5.416,6.846]]){
 const [,ring]=marketLots[id];
 const [x,y]=ring[edge],[x1,y1]=ring[edge+1],len=Math.hypot(x1-x,y1-y);
 const ux=(x1-x)/len,uy=(y1-y)/len;
 const rows=Array.from({length:count},(_,i)=>{
   const D=nose+i*run,z=.137-(i+1)*.174;
   const samples=[];
   for(let j=0;j<11;j++)for(let h=0;h<7;h++){
     samples.push({u:l+(r-l)*(j+.5)/11,z:z+.174*(h+.6)/7,d:D,front:false,back:false});
   }
   return {index:i+1,d:D,z,samples};
 });
 flights.push({id,no,nose,run,rows,uv:(a,b)=>[(a-x)*ux+(b-y)*uy,(b-y)*ux-(a-x)*uy]});
}
for(const {p,indices,runs,pane} of campusTriangles(read,meta,spans)){
 if(pane)continue;
 for(const [idx,l,r] of runs)for(let t=l;t<r;t+=3){
   const i=indices[t]*3,j=indices[t+1]*3,k=indices[t+2]*3;
   const z=p[i+2],a=p[j+2]-z,b=p[k+2]-z;
   if(z+Math.max(0,a,b)<-1.265||z+Math.min(0,a,b)>.15)continue;
   for(const {rows,uv,nose,run} of flights){
     const [x,y]=uv(p[i],p[i+1]);
     const n=Math.round((y-nose)/run),row=rows[n];if(!row||Math.abs(y-row.d)>.001)continue;
     const [s,h]=uv(p[j],p[j+1]),[u,v]=uv(p[k],p[k+1]);
     if(Math.max(Math.abs(h-row.d),Math.abs(v-row.d))>.001)continue;
     const ny=a*(u-x)-b*(s-x);if(Math.abs(ny)<1e-8)continue;
     for(const q of row.samples){
       const m=((q.z-z)*(u-x)-(q.u-x)*b)/ny,n=(a*(q.u-x)-(s-x)*(q.z-z))/ny;
       if(m<0||n<0||m+n>1)continue;
       if(ny>0)q.front=true;else q.back=true;
       q.owner=groups[idx].tag;
     }
   }
 }
}
const report=flights.map(({id,no,rows})=>({id,no,risers:rows.map(({samples,index,d,z})=>({
 index,d,z,count:samples.length,valid:samples.filter(s=>s.front&&!s.back).length,
 reverse:samples.filter(s=>s.back&&!s.front).length,duplicate:samples.filter(s=>s.back&&s.front).length,missing:samples.filter(s=>!s.back&&!s.front).length,
 example:samples.find(s=>!s.front||s.back)
}))}));
fs.writeFileSync(join(dir,'market/risers.json'),JSON.stringify(report,null,2)+'\n');
console.table(report.flatMap(({no,risers})=>risers.map(({example,...r})=>({no,...r}))));
