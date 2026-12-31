// Orthographic inspection at surveyed door stations. Test first *visible*
// glass, then closest forward-facing wall and nearest reversed surface.
// The physical probe omits the 1st and last 7 cm of each side jamb.
// A missing pane may be deliberate opaque wood. Never infer a fake wall
// from this alone. Keep 375 Queen and FIKA printouts for manual crosscheck.
import fs from 'node:fs';
import {join} from 'node:path';
import {addRanges,campusTriangles} from '../tools/campus-triangles.js';
import {load} from './access-audit.mjs';
const base=process.env.EVIDENCE||'qa/spadina-adversary/facades19',read=p=>fs.readFileSync(p,'utf8'),get=k=>JSON.parse(read(join(base,k+'.json')));
const groups=[],spans=new Map(),{meta,height}=load('Campus');
const ext=process.argv.includes('--beverley');
const doors=ext?get('beverley/doors'):[...get('market/doors'),...get('east/doors'),...get('dundas/doors')];
if(!ext){
if(+base.slice(-2)>=20){
 const {nx,ny}=doors.find(d=>d.key==='m140285-44');
 const [a,b]=get('market/inventory').find(t=>t.id===140285).ring[2];
 const depth=.691;
 // Separate the fixed panes and the operable leaf. The public entrance
 // is beside the upper vintage-store stairs, not under the other address.
 for(const [name,u,width]of [['left',2.444,1.18],['middle',3.552,1.026],['right',4.354,.576]]){
  doors.push({key:'well44-'+name,x:a-u*ny-depth*nx,y:b+u*nx-depth*ny,nx,ny,width,depth,z:-.738,h:1.19});
 }
}
const f=get('market/inventory').find(t=>t.id===140604).ring;
const [x,y]=f[11],[u,v]=f[12],width=Math.hypot(u-x,v-y);
for(const [key,z,h]of [['lower',1.336,2.69],['upper',3.781,6.24],['attic',7.59,8.61]]){
 doors.push({key:'fika-'+key,x:(x+u)*.5,y:(y+v)*.5,nx:(v-y)/width,ny:(x-u)/width,width,depth:0,z,h});
}
}
if(!ext&&+base.slice(-2)>=21)doors.push(...get('extra-doors').filter(t=>t.span||t.key==='queen-365'&&t.width));
const columns=[];
for(const t of doors){
 const {nx,ny,depth}=t;
 const dx=t.x+nx*depth,dy=t.y+ny*depth;
 const lo=t.z??height(t.x+nx*.50,t.y+ny*.50)+.356,hi=t.h??lo+1.62;
 const s=t.key.startsWith('queen')?.008:.016,a=t.width*-.5+.07;
 const cols=Math.floor((-2*a)/s),rows=Math.floor((hi-lo)/s),N=cols*rows;
 const field=()=>new Float32Array(N).fill(Infinity);
 const local=(x,y)=>[-ny*(x-dx)+nx*(y-dy),-nx*(x-dx)-ny*(y-dy)];
 const corners=[-.4,14].flatMap(q=>[a,-a].map(r=>[dx-nx*q-ny*r,dy-ny*q+nx*r]));
 const xx=corners.map(t=>t[0]),yy=corners.map(t=>t[1]);
 columns.push({t,dx,dy,s,a,cols,rows,N,lo,hi,local,nx,ny,l:Math.min(...xx),r:Math.max(...xx),b:Math.min(...yy),top:Math.max(...yy),
   glass:field(),front:field(),back:field(),gid:new Uint16Array(N),fid:new Uint16Array(N),bid:new Uint16Array(N)});
}
for(const [zone,tag]of [['Campus','A'],['Campus-market','H']]){
 for(const [i,g] of JSON.parse(read('.cache/'+zone+'-groups.json')).entries()){
  const b=g.bounds;if(!b||g.file?.match(/\/(vehicles|cast)\//))continue;
  const sets=columns.filter(t=>b[0]<=t.r&&b[3]>=t.l&&b[1]<=t.top&&b[4]>=t.b&&b[2]<=t.hi&&b[5]>=t.lo);
  if(!sets.length)continue;
  addRanges(spans,g,groups.push({tag:tag+(i+1),name:g.name,sets})-1);
 }
}
for(const {p,indices,runs,pane}of campusTriangles(read,meta,spans)){
 for(const [id,l,r]of runs)for(let k=l;k<r;k+=3){
  const i=3*indices[k],j=3*indices[k+1],m=3*indices[k+2],x=p[i],y=p[i+1],z=p[i+2];
  const ax=p[j]-x,ay=p[j+1]-y,az=p[j+2]-z,bx=p[m]-x,by=p[m+1]-y,bz=p[m+2]-z;
  const left=x+Math.min(0,ax,bx),right=x+Math.max(0,ax,bx),bot=y+Math.min(0,ay,by),top=y+Math.max(0,ay,by),floor=z+Math.min(0,az,bz),ceiling=z+Math.max(0,az,bz);
  for(const c of groups[id].sets){
   if(left>c.r||right<c.l||bot>c.top||top<c.b||ceiling<c.lo||floor>c.hi)continue;
   const {nx,ny}=c,ua=-ny*ax+nx*ay,ub=-ny*bx+nx*by,da=-nx*ax-ny*ay,db=-nx*bx-ny*by,det=ua*bz-ub*az;
   if(Math.abs(det)<1e-10)continue;
   const [u,d]=c.local(x,y);
   if(d+Math.min(0,da,db)>14||d+Math.max(0,da,db)<-.4)continue;
   const l=Math.max(0,Math.ceil((u+Math.min(0,ua,ub)-c.a)/c.s-.5)),r=Math.min(c.cols-1,Math.floor((u+Math.max(0,ua,ub)-c.a)/c.s-.5));
   const b=Math.max(0,Math.ceil((floor-c.lo)/c.s-.5)),h=Math.min(c.rows-1,Math.floor((ceiling-c.lo)/c.s-.5));
   const field=pane?c.glass:det>0?c.front:c.back,gids=pane?c.gid:det>0?c.fid:c.bid;
   for(let row=b;row<=h;row++)for(let col=l;col<=r;col++){
    const wx=c.a+(col+.5)*c.s-u,wz=c.lo+(row+.5)*c.s-z,s=(wx*bz-wz*ub)/det,q=(wz*ua-wx*az)/det;
    if(s<0||q<0||s+q>1)continue;
    const depth=d+s*da+q*db,ptr=row*c.cols+col;if(depth<-.4||depth>14||field[ptr]<=depth)continue;
    field[ptr]=depth;gids[ptr]=id;
   }
  }
 }
}
const fmt=t=>Number.isFinite(t)?+t.toFixed(5):null;
const rows=columns.map(c=>{
 const glass=[],depth=[],holes=[],reversed=[],flat=[],owners={};let hidden=0;
 for(let i=0;i<c.N;i++){
  const d=c.glass[i];if(!Number.isFinite(d))continue;
  const a=c.front[i],b=c.back[i];
  if(a<=d+.0006){hidden++;continue;}
  const u=c.a+(i%c.cols+.5)*c.s,z=c.lo+(Math.floor(i/c.cols)+.5)*c.s;
  const hit=[fmt(c.dx-c.nx*d-c.ny*u),fmt(c.dy-c.ny*d+c.nx*u),fmt(z),fmt(d),fmt(a),fmt(b),groups[c.gid[i]].tag,Number.isFinite(a)?groups[c.fid[i]].tag:null,Number.isFinite(b)?groups[c.bid[i]].tag:null];
  owners[hit[6]]=(owners[hit[6]]||0)+1;
  glass.push(d);
  if(!Number.isFinite(a))holes.push(hit);
  else{depth.push(a-d);if(a-d<.075)flat.push(hit);}
  if(b<a-.025)reversed.push(hit);
 }
 const stats=v=>{v.sort((a,b)=>a-b);return [v[0],v[Math.floor(v.length/2)],v.at(-1)].map(fmt)};
 const issue=l=>({n:l.length,samples:[l[0],l[Math.floor(l.length/2)],l.at(-1)].filter(Boolean)});
 return {key:c.t.key,base:c.lo,cap:c.hi,step:c.s,samples:c.N,hidden,glass:glass.length,owners,glassPlane:stats(glass),gap:stats(depth),flat:issue(flat),holes:issue(holes),reversed:issue(reversed)};
});
fs.writeFileSync(join(base,ext?'beverley/door-glass.json':'door-glass.json'),JSON.stringify({groups:groups.map(({tag,name})=>({tag,name})),rows},null,2)+'\n');
for(const t of rows)if(t.holes.n>0||t.reversed.n>24||/^(queen|fika)/.test(t.key))console.log(t.key,t.glass,t.glassPlane,t.gap,t.holes.n,t.reversed.n);
