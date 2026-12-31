// Ground samples along the original stepped approaches and the storefronts.
// Positive normal and near-horizontal faces only. Retain the lower support
// and nearest higher projection separately so a stair nosing is visible.
import fs from 'node:fs';
import {join} from 'node:path';
import {load} from './access-audit.mjs';
import {campusTriangles,addRanges} from '../tools/campus-triangles.js';
const d=process.env.EVIDENCE||'qa/spadina-adversary/facades18',dir=join(d,process.argv.includes('--beverley')?'beverley':process.argv.includes('--dundas')?'dundas':process.argv.includes('--east')?'east':'market');
const {meta,pass,height}=load('Campus'),read=s=>fs.readFileSync(s,'utf8');
const doors=JSON.parse(read(join(dir,'doors.json'))),groups=[],spans=new Map();
const step=.01,offsets=[-.7,-.55,-.39,-.16,0,.16,.39,.55,.7],cols=offsets.length,rows=456,round=t=>Number.isFinite(t)?+t.toFixed(5):null;
const profiles=doors.map(q=>{
 const {x,y,nx,ny}=q,field=[];
 for(let j=0;j<rows;j++)for(const i of offsets){
  const r=.235+step*j,a=x+r*nx-i*ny,b=y+r*ny+i*nx;
  field.push({r,i,a,b,z:height(a,b),free:pass(a,b),near:-999,dist:Infinity,above:-999,high:Infinity});
 }
 const xx=field.map(t=>t.a),yy=field.map(t=>t.b);
 return {q,field,l:Math.min(...xx),r:Math.max(...xx),b:Math.min(...yy),t:Math.max(...yy)};
});
for(const [zone,tag] of [['Campus','A'],['Campus-market','H']]){
 for(const [i,g] of JSON.parse(read('.cache/'+zone+'-groups.json')).entries()){
  const b=g.bounds;if(!b||g.file?.match(/\/(vehicles|cast)\//)||b[2]>2||b[5]<-.2)continue;
  const cells=profiles.filter(t=>b[0]<=t.r&&b[3]>=t.l&&b[1]<=t.t&&b[4]>=t.b);
  if(!cells.length)continue;
  addRanges(spans,g,groups.push({tag:tag+(i+1),name:g.name,cells})-1);
 }
}
for(const {p,indices,runs,pane}of campusTriangles(read,meta,spans)){
 if(pane)continue;
 for(const [id,l,r]of runs)for(let k=l;k<r;k+=3){
  const a=3*indices[k],b=3*indices[k+1],c=3*indices[k+2],x=p[a],y=p[a+1],z=p[a+2];
  if(z>2||z<-.2)continue;
  const ux=p[b]-x,uy=p[b+1]-y,uz=p[b+2]-z,vx=p[c]-x,vy=p[c+1]-y,vz=p[c+2]-z;
  const det=ux*vy-uy*vx;
  if(det<1e-10||Math.hypot(uy*vz-uz*vy,uz*vx-ux*vz)>.5*det)continue;
  const left=x+Math.min(0,ux,vx),right=x+Math.max(0,ux,vx),bot=y+Math.min(0,uy,vy),top=y+Math.max(0,uy,vy);
  for(const t of groups[id].cells){
   if(left>t.r||right<t.l||bot>t.t||top<t.b)continue;
   const {x:a,y:b,nx,ny}=t.q;
   const m=(x-a)*nx+(y-b)*ny-.235,h=ux*nx+uy*ny,f=vx*nx+vy*ny;
   const j0=Math.max(0,Math.ceil((m+Math.min(0,h,f))/step)),j1=Math.min(rows-1,Math.floor((m+Math.max(0,h,f))/step));
   for(let j=j0*cols;j<(j1+1)*cols;j++){
    const s=t.field[j];
    if(s.a<left||s.a>right||s.b<bot||s.b>top)continue;
    const dx=s.a-x,dy=s.b-y,n=(dx*vy-dy*vx)/det,o=(ux*dy-uy*dx)/det;
    if(n<0||o<0||n+o>1)continue;
    const level=z+uz*n+vz*o,gap=level-s.z;
    if(Math.abs(gap)<s.dist){s.dist=Math.abs(gap);s.near=level;s.group=id;}
    if(gap>.075&&gap<s.high){s.above=level;s.high=gap;s.upper=id;}
   }
  }
 }
}
const shot=t=>t&&[t.i,round(t.r),round(t.a),round(t.b),round(t.z),round(t.near),groups[t.group]?.tag,round(t.above),groups[t.upper]?.tag];
const measure=q=>{
 const large=q.filter(t=>t.dist>.075),high=q.filter(t=>t.high>.22&&t.high<.85);
 return {n:q.length,missing:q.filter(t=>t.near===-999).length,over75mm:large.length,worst:shot(large.sort((a,b)=>b.dist-a.dist)[0]),high:high.length,highExample:shot(high[0])};
};
const lines=profiles.map(({q,field})=>{
 const clear=field.filter(t=>t.free),middle=clear.filter(t=>Math.abs(t.i)<=.16);
 return {key:q.key,all:measure(clear),centre:measure(middle),lanes:offsets.map(i=>{
   const lane=clear.filter(t=>t.i===i);
   return {i,...measure(lane),transitions:lane.filter((t,n,a)=>!n||Math.abs(t.z-a[n-1].z)>.04).map(shot)};
 })};
});
const save={step,cols,rows,offsets,groups:groups.map(({tag,name})=>({tag,name})),lines};
fs.writeFileSync(join(dir,'surfaces.json'),JSON.stringify(save,null,2)+'\n');
console.log(lines.map(t=>[t.key,t.all.over75mm,t.centre.over75mm,t.centre.high]).filter(t=>t.slice(1).some(Boolean)));
