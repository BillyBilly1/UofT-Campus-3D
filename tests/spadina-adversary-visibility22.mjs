// Diagnose cameras that see the wrong side of a wall. Five rays are sent at
// the aim point and at +/-40 cm offsets, in the local plane of that point.
// Entries report front surfaces only, by authoring group. This excludes cars,
// traffic, instanced assets, vegetation masks and renderer clipping. A pillar,
// hedge or gate is also an intersection, not proof of an error.
import fs from 'node:fs';
import {join} from 'node:path';
import {addRanges,campusTriangles} from '../tools/campus-triangles.js';
import {load} from './access-audit.mjs';
const root=process.env.EVIDENCE||'qa/spadina-adversary/facades22';
const read=f=>fs.readFileSync(f,'utf8'),json=f=>JSON.parse(read(join(root,f+'.json')));
const {meta}=load('Campus'),plan=json('views').Campus;
for(const t of [...json('more'),...json('extra')])plan[t.id]=t.view;
if(fs.existsSync(join(root,'capture/clarify/jobs.json')))for(const t of json('capture/clarify/jobs'))plan[t.id]=t.view;
const bundles=[],bins=new Map(),groups=[],spans=new Map();
const bucket=x=>Math.floor(x/4),code=(i,j)=>i*10000+j;
function each(l,r,b,t,fn){
 for(let i=bucket(l);i<=bucket(r);i++)for(let j=bucket(b);j<=bucket(t);j++)fn(code(i,j));
}
for(const [k,[x,y,z,a,b,c]]of Object.entries(plan)){
 const angle=Math.atan2(b-y,a-x);
 const rays=[[0,0],[-.4,0],[.4,0],[0,.4],[0,-.4]].map(([u,v])=>{
  const dx=a-x-u*Math.sin(angle),dy=b-y+u*Math.cos(angle),dz=c-z+v;
  return {dx,dy,dz,d:Math.hypot(dx,dy,dz),opaque:Infinity,glass:Infinity};
 });
 const q={k,x,y,z,rays,l:Math.min(x,a-.4),r:Math.max(x,a+.4),b:Math.min(y,b-.4),t:Math.max(y,b+.4),lo:Math.min(z,c-.4),hi:Math.max(z,c+.4),stamp:0};
 bundles.push(q);
 each(q.l,q.r,q.b,q.t,n=>{if(!bins.has(n))bins.set(n,[]);bins.get(n).push(q)});
}
for(const [zone,tag]of [['Campus','A'],['Campus-market','H']]){
 for(const [i,g] of JSON.parse(read('.cache/'+zone+'-groups.json')).entries()){
  const b=g.bounds;if(!b||g.file?.match(/\/(vehicles|cast)\//))continue;
  if(!bundles.some(t=>b[0]<=t.r&&b[3]>=t.l&&b[1]<=t.t&&b[4]>=t.b&&b[2]<=t.hi&&b[5]>=t.lo))continue;
  addRanges(spans,g,groups.push({tag:tag+(i+1),name:g.name})-1);
 }
}
let stamp=0,raysChecked=0;
for(const {p,indices,runs,pane}of campusTriangles(read,meta,spans)){
 for(const [id,first,last]of runs)for(let n=first;n<last;n+=3){
  ++stamp;
  const i=3*indices[n],j=3*indices[n+1],k=3*indices[n+2];
  const x=p[i],y=p[i+1],z=p[i+2],ax=p[j]-x,ay=p[j+1]-y,az=p[j+2]-z,bx=p[k]-x,by=p[k+1]-y,bz=p[k+2]-z;
  const l=x+Math.min(0,ax,bx),r=x+Math.max(0,ax,bx),b=y+Math.min(0,ay,by),t=y+Math.max(0,ay,by),lo=z+Math.min(0,az,bz),hi=z+Math.max(0,az,bz);
  for(let h=bucket(l);h<=bucket(r);h++)for(let m=bucket(b);m<=bucket(t);m++){
   const candidates=bins.get(code(h,m));if(!candidates)continue;
   for(const q of candidates){
    if(q.stamp===stamp||l>q.r||r<q.l||b>q.t||t<q.b||lo>q.hi||hi<q.lo)continue;
    q.stamp=stamp;
    const sx=q.x-x,sy=q.y-y,sz=q.z-z;
    const ux=sy*az-sz*ay,uy=sz*ax-sx*az,uz=sx*ay-sy*ax;
    const dist=bx*ux+by*uy+bz*uz;
    if(dist<=0)continue;
    for(const ray of q.rays){
     raysChecked++;
     const {dx,dy,dz}=ray;
     const vx=dy*bz-dz*by,vy=dz*bx-dx*bz,vz=dx*by-dy*bx;
     const det=ax*vx+ay*vy+az*vz;
     if(det<dist||det<1e-10)continue;
     const u=sx*vx+sy*vy+sz*vz;
     if(u<0||u>det)continue;
     const v=dx*ux+dy*uy+dz*uz;
     if(v<0||u+v>det)continue;
     const hit=dist/det;
     if(hit*ray.d<.04)continue;
     if(pane){if(hit<ray.glass){ray.glass=hit;ray.glassId=id}}
     else if(hit<ray.opaque){ray.opaque=hit;ray.opaqueId=id}
    }
   }
  }
 }
}
const result={};
for(const q of bundles){
 const describe=(ray,side)=>Number.isFinite(ray[side])?{...groups[ray[side+'Id']],short:+((1-ray[side])*ray.d).toFixed(3)}:null;
 const rays=q.rays.map(r=>({glass:describe(r,'glass'),opaque:describe(r,'opaque')}));
 result[q.k]={blocked:rays.filter(t=>t.opaque?.short>1).length,rays};
}
fs.writeFileSync(join(root,'visibility.json'),JSON.stringify(result));
console.log({cameras:bundles.length,triangles:stamp,raysChecked,allEarly:Object.values(result).filter(r=>r.blocked===5).length});
