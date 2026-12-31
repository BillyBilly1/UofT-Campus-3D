// No use of coffeeHeight or of the stair outline. Along-edge coordinates
// come from the City's OID 140285 wall and dynamic ground is compared to
// upward triangles in the saved game, including the neighbouring zone.
import fs from 'node:fs';
import {join} from 'node:path';
import {load} from './access-audit.mjs';
import {walk} from '../src/simulation/walking.js';
import {blocked} from '../src/simulation/campus/scene.js';
import {addRanges,campusTriangles} from '../tools/campus-triangles.js';
const dir=join(process.env.EVIDENCE||'qa/spadina-adversary/facades20','market');
const read=s=>fs.readFileSync(s,'utf8');
const ring=JSON.parse(read(join(dir,'inventory.json'))).find(q=>q.id===140285).ring;
const [x0,y0]=ring[2],[x1,y1]=ring[3],len=Math.hypot(x1-x0,y1-y0);
const ex=(x1-x0)/len,ey=(y1-y0)/len;
const xy=(u,d)=>[x0+ex*u-ey*d,y0+ey*u+ex*d];
const uv=(x,y)=>[(x-x0)*ex+(y-y0)*ey,(y-y0)*ex-(x-x0)*ey];
const round=t=>Number.isFinite(t)?+t.toFixed(5):null;
const {meta,sim,pass,height}=load('Campus');
const bins=sim.sim.boxes;
// Probe both sides of exact stair edges: the nominal grid lands on two
// riser planes and the packed coordinates are 32-bit floats.
const bias=Number(process.env.WELL_BIAS||0);
if(!Number.isFinite(bias)||Math.abs(bias)>.001)throw Error('Submillimetre offset expected');
const lo=1.511,bot=-2.752+bias,step=.01,cols=Math.ceil((len+.15-lo)/step),rows=370;
const grid=Array.from({length:cols*rows},(_,i)=>{
 const u=lo+i%cols*step,d=bot+Math.floor(i/cols)*step;
 const [x,y]=xy(u,d);
 return {u,d,x,y,z:height(x,y),ok:pass(x,y),nearest:Infinity,top:-Infinity,clearance:Infinity};
});
const bbox=[-16.42,-812.3,-11.82,-808];
const groups=[],spans=new Map();
for(const [zone,tag]of [['Campus','A'],['Campus-market','H']]){
 for(const [idx,g]of JSON.parse(read('.cache/'+zone+'-groups.json')).entries()){
  const b=g.bounds;
  if(!b||b[0]>bbox[2]||b[1]>bbox[3]||b[3]<bbox[0]||b[4]<bbox[1]||b[2]>2.6||b[5]<-1.6||g.file?.match(/\/(vehicles|cast)\//))continue;
  addRanges(spans,g,groups.push({tag:tag+(idx+1),name:g.name})-1);
 }
}
for(const {p,indices,runs,pane}of campusTriangles(read,meta,spans)){
 if(pane)continue;
 for(const [id,l,r]of runs)for(let t=l;t<r;t+=3){
  const i=indices[t]*3,j=indices[t+1]*3,k=indices[t+2]*3;
  const x=p[i],y=p[i+1],z=p[i+2],ux=p[j]-x,uy=p[j+1]-y,uz=p[j+2]-z,vx=p[k]-x,vy=p[k+1]-y,vz=p[k+2]-z;
  const area=ux*vy-uy*vx;
  if(Math.abs(area)<1e-10||z+Math.max(0,uz,vz)<-1.7||z+Math.min(0,uz,vz)>2.7)continue;
  const [a,b]=uv(x,y),[s,h]=uv(p[j],p[j+1]),[c,q]=uv(p[k],p[k+1]);
  const l0=Math.max(0,Math.ceil((Math.min(a,s,c)-lo)/step)),r0=Math.min(cols-1,Math.floor((Math.max(a,s,c)-lo)/step));
  const y0=Math.max(0,Math.ceil((Math.min(b,h,q)-bot)/step)),y1=Math.min(rows-1,Math.floor((Math.max(b,h,q)-bot)/step));
  const flat=area>0&&Math.hypot(uy*vz-uz*vy,uz*vx-ux*vz)<.45*area;
  for(let m=y0;m<=y1;m++)for(let n=l0;n<=r0;n++){
   const t=grid[m*cols+n],dx=t.x-x,dy=t.y-y;
   const a=(dx*vy-dy*vx)/area,b=(ux*dy-uy*dx)/area;
   if(a<0||b<0||a+b>1)continue;
   const abs=z+a*uz+b*vz,dz=abs-t.z;
   if(flat&&Math.abs(dz)<Math.abs(t.nearest)){
    t.nearest=dz;t.floorOwner=id;
   }
   if(dz>.045&&dz<t.clearance){
    t.clearance=dz;t.capOwner=id;t.front=area>0;
   }
   if(flat&&dz<.035&&abs>t.top)t.top=abs;
  }
 }
}
const shot=r=>r&&{local:[r.u,r.d].map(round),world:[r.x,r.y,r.z].map(round),surface:round(r.top),delta:round(r.nearest),floor:groups[r.floorOwner]?.tag,clearance:round(r.clearance),upper:groups[r.capOwner]?.tag,front:r.front};
const summarise=(a)=>{
 const unsupported=a.filter(t=>Math.abs(t.nearest)>.045),cover=a.filter(t=>t.clearance<1.84);
 const issue=q=>({n:q.length,samples:[q[0],q[Math.floor(q.length/2)],q.at(-1)].filter(Boolean).map(shot),groups:[...new Set(q.map(r=>groups[r.capOwner]?.tag))]});
 return {samples:a.length,missing:a.filter(t=>!Number.isFinite(t.nearest)).length,clearMin:round(a.reduce((s,t)=>Math.min(s,t.clearance),Infinity)),unsupported:issue(unsupported),obstruction:issue(cover)};
};
const free=grid.filter(r=>r.ok),well=free.filter(r=>r.z<-.01);
const middle=well.filter(r=>Math.abs(r.u-3.251)<.4),door=well.filter(r=>Math.abs(r.u-2.481)<.1);
const profiles=[1.75,2.23,2.48,2.72,3.251,3.88,4.225,4.62].map(u=>{
 const line=grid.filter(t=>Math.abs(t.u-u)<.0049);
 return {u,breaks:line.filter((t,i,a)=>!i||t.ok!==a[i-1].ok||Math.abs(t.z-a[i-1].z)>.055).map(t=>({...shot(t),free:t.ok}))};
});
const test=(u,d,angle,duration,fast=false)=>{
 const [x,y]=xy(u,d),p={x,y,yaw:Math.atan2(ey,ex)*180/Math.PI+angle,floor:height(x,y)};
 const player={p,keys:new Set([13]),turn(){},eye:1.655,standingEye:1.655,z:p.floor+1.655,bob:0,phase:0,fast};
 const sample=()=>[...uv(p.x,p.y),p.floor].map(round);
 const start=sample(),free=pass(x,y),events=[];
 let maximum=0,entered=false;
 if(free)for(let k=0;k<Math.round(duration*60);k++){
  const before={...p};walk(player,1/60,before,bins,blocked,height);
  const z=Math.abs(p.floor-before.floor);
  maximum=Math.max(maximum,z);
  if(z>.04)events.push([k,...sample()]);
  if(p.floor<-1)entered=true;
 }
 return {start,free,fast,angle,maximum:round(maximum),end:sample(),entered,events};
};
const axis=[],side=[],oblique=[];
for(const fast of [false,true]){
 for(const u of [2.241,2.381,2.481,2.582,2.713,3.251,3.831,4.112,4.296]){
  const down=test(u,-2.621,90,2.1,fast);
  const up=test(down.end[0],down.end[1]-.002,-90,2.04,fast);
  axis.push({down,up});
 }
 for(const [d,u]of [[-2.626,2.322],[-2.631,3.113],[-2.691,4.127]])for(const a of [82,98])oblique.push(test(u,d,a,2.27,fast));
 for(let d=-2.028;d<.01;d+=.142)for(const [u,a]of [[3.251,0],[3.251,180],[5.031,180],[1.34,0]])side.push(test(u,d,a,1.32,fast));
}
const defects={
 failed:axis.filter(q=>!q.down.entered||q.down.end[1]>.45||q.up.end[2]<.08||q.up.end[1]>-2.2||q.up.maximum>.23||q.down.maximum>.23),
 leak:side.filter(q=>q.free&&((q.start[0]<1.85&&q.end[0]>1.85)||(q.start[0]>4.64&&q.end[0]<4.64)||(q.start[0]===3.251&&(q.end[0]<1.85||q.end[0]>4.64)))),
 outlier:[...oblique,...side].filter(q=>q.maximum>.23)
};
const summary={bias,cols,rows,total:grid.length,free:summarise(free),well:summarise(well),middle:summarise(middle),door:summarise(door),paths:axis.length*2+side.length+oblique.length,sideStarts:side.filter(t=>t.free).length,failed:defects.failed.length,leak:defects.leak.length,outlier:defects.outlier.length};
fs.writeFileSync(join(dir,bias?'well44-'+bias+'.json':'well44.json'),JSON.stringify({summary,groups,defects,profiles,axis,side,oblique},null,2)+'\n');
console.log(summary,defects.failed.slice(0,2));

