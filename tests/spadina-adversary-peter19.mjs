// Check whether the dark material along the Peter St corner of 375 Queen
// and the north curb of Dundas are holes, solid road or raised sidewalk.
import fs from 'node:fs';
import {join} from 'node:path';
import {load} from './access-audit.mjs';
import {addRanges,campusTriangles} from '../tools/campus-triangles.js';
const read=s=>fs.readFileSync(s,'utf8'),dir=process.env.EVIDENCE||'qa/spadina-adversary/facades19';
const {meta,pass,height}=load('Campus'),group=[],spans=new Map();
const checks=[['Peter',365.86,-1476.22,.02,.02,381,711],['Dundas',-105.25,-963.35,.05,.01,1830,92]].map(([key,x,y,dx,dy,w,h])=>{
 const a=Array.from({length:w*h},(_,i)=>{
  const u=x+(i%w)*dx,v=y+Math.floor(i/w)*dy;
  return {x:u,y:v,free:pass(u,v),floor:height(u,v),z:-9,top:-9,sloped:-9};
 });
 return {key,x,y,w,h,dx,dy,X:x+w*dx,Y:y+h*dy,a};
});
for(const [zone,prefix]of [['Campus','A'],['Campus-market','H']]){
 for(const [i,g]of JSON.parse(read('.cache/'+zone+'-groups.json')).entries()){
  const b=g.bounds;
  if(!b||g.file?.match(/\/(vehicles|cast)\//)||b[2]>.36||b[5]<-.35)continue;
  const sites=checks.filter(q=>b[0]<q.X&&b[3]>q.x&&b[1]<q.Y&&b[4]>q.y);
  if(!sites.length)continue;
  addRanges(spans,g,group.push({tag:prefix+(i+1),name:g.name,sites})-1);
 }
}
for(const {p,indices,runs,pane}of campusTriangles(read,meta,spans)){
 if(pane)continue;
 for(const [id,l,r]of runs)for(let t=l;t<r;t+=3){
  const i=indices[t]*3,j=indices[t+1]*3,k=indices[t+2]*3;
  const x=p[i],y=p[i+1],z=p[i+2],ax=p[j]-x,ay=p[j+1]-y,az=p[j+2]-z,bx=p[k]-x,by=p[k+1]-y,bz=p[k+2]-z;
  const det=ax*by-ay*bx;
  const slope=Math.hypot(ay*bz-az*by,az*bx-ax*bz)/det;
  if(det<1e-10||slope>.5)continue;
  if(z+Math.max(0,az,bz)<-.2||z+Math.min(0,az,bz)>.32)continue;
  const u=x+Math.min(0,ax,bx),v=x+Math.max(0,ax,bx),s=y+Math.min(0,ay,by),w=y+Math.max(0,ay,by);
  for(const q of group[id].sites){
   if(v<q.x||u>q.X||s>q.Y||w<q.y)continue;
   const L=Math.max(0,Math.ceil((u-q.x)/q.dx)),R=Math.min(q.w-1,Math.floor((v-q.x)/q.dx));
   const S=Math.max(0,Math.ceil((s-q.y)/q.dy)),T=Math.min(q.h-1,Math.floor((w-q.y)/q.dy));
   for(let m=S;m<=T;m++)for(let n=L;n<=R;n++){
    const o=q.a[m*q.w+n],dx=o.x-x,dy=o.y-y;
    const a=(dx*by-dy*bx)/det,b=(dy*ax-dx*ay)/det;
    if(a<0||b<0||a+b>1)continue;
    const alt=z+a*az+b*bz;
    if(alt>.32)continue;
    // Preserve the .40 threshold for comparison with the previous
    // test. Also retain the .50 curb-slope pass used in steps18.
    if(Math.abs(alt-o.floor)<Math.abs(o.sloped-o.floor)){o.sloped=alt;o.ramp=id;}
    if(slope>.4)continue;
    if(alt>o.top){o.owner=id;o.top=alt}
    if(Math.abs(o.floor-alt)<Math.abs(o.floor-o.z)){o.near=id;o.z=alt}
   }
  }
 }
}
const point=o=>[o.x,o.y,o.floor,o.z,o.top].map(q=>+q.toFixed(4)).concat(group[o.owner]?.tag,+o.sloped.toFixed(4),group[o.ramp]?.tag);
const rows=checks.map(({a,...q})=>{
 const free=a.filter(t=>t.free),blocked=a.length-free.length;
 const band=r=>{let x=Infinity,y=Infinity,X=-Infinity,Y=-Infinity;
  for(const o of r){x=Math.min(x,o.x);y=Math.min(y,o.y);X=Math.max(X,o.x);Y=Math.max(Y,o.y);}
  return {n:r.length,extent:[x,y,X,Y],samples:[r[0],r[Math.floor(r.length/2)],r.at(-1)].filter(Boolean).map(point)};
 };
 const cuts=[];
 const across=q.key==='Peter',m=across?q.h:q.w,n=across?q.w:q.h;
 for(let j=0;j<m;j+=across?12:25){
  let before='';const trace=[];
  for(let k=0;k<n;k++){
   const o=a[across?j*q.w+k:k*q.w+j],state=(o.free?'free':'blocked')+':'+o.owner+':'+Math.round(100*o.top)+':'+(Math.abs(o.z-o.floor)>.075)+':'+Math.round(100*o.sloped);
   if(before!==state)trace.push([o.free,...point(o)]);
   before=state;
  }
  cuts.push(trace);
 }
 return {...q,total:a.length,free:free.length,blocked,
 unsupportedIncludingCurb:band(free.filter(o=>Math.abs(o.sloped-o.floor)>.075)),
 missing:band(free.filter(o=>o.z===-9)),unsupported:band(free.filter(o=>Math.abs(o.z-o.floor)>.075)),lower:band(free.filter(o=>o.z<o.floor-.075)),raised:band(free.filter(o=>o.top>=.11)),cuts};
});
fs.writeFileSync(join(dir,'street-grade.json'),JSON.stringify({groups:group.map(({name,tag})=>({name,tag})),columns:['free','x','y','ground','nearest','upper','owner','includingCurb','ramp'],rows},null,2)+'\n');
for(const {cuts,...r}of rows)console.log(r.key,r.total,r.free,r.missing.n,r.unsupported.n,r.unsupported.extent,r.raised.n);

