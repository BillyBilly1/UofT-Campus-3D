// Check the physical joint between 34 Oxford's north and south wings.
// Use actual, independently streamed glass, walls and upward roof faces.
import fs from 'node:fs';
import {join} from 'node:path';
import {oxford34 as north} from '../src/simulation/campus/robert-village.js';
import {campusTriangles,addRanges} from '../tools/campus-triangles.js';
import {load} from './access-audit.mjs';
const dir=process.env.EVIDENCE||'qa/spadina-adversary/facades18',read=p=>fs.readFileSync(p,'utf8');
const south=JSON.parse(read(join(dir,'market/inventory.json'))).find(t=>t.id===140384);
const spans=new Map(),groups=[],{meta}=load('Campus');
for(const [i,g] of JSON.parse(read('.cache/Campus-groups.json')).entries()){
 if(!/^(Horizon \/ Toronto municipal massing|肯辛顿市场 · 34 Oxford Street)/.test(g.name))continue;
 addRanges(spans,g,groups.length);
 groups.push({i:i+1,name:g.name});
}
if(groups.length!==2)throw Error('Expected original north wing and new south wing');
const fields=[];
for(const j of [21,22,23,24]){
 const [x,y]=south.ring[j],[b,c]=south.ring[j+1];
 const width=Math.hypot(b-x,c-y),n=Math.ceil(width/.01),ux=(b-x)/width,uy=(c-y)/width;
 // Restrict test to actual common return. The final short run along
 // the southern wall of oxfordNorth is also directly underneath it.
 const local=(a,b)=>[(a-x)*ux+(b-y)*uy,(a-x)*uy-(b-y)*ux];
 fields.push({j,x,y,n,width,ux,uy,local,roof:new Uint8Array(n*20),
  glassBelow:new Uint8Array(n*300),glassAbove:new Uint8Array(n*300),
  southFace:new Uint8Array(n*300)});
}
const raster=(table,cols,rows,x,y,a,b,c,d)=>{
 const det=a*d-b*c;
 if(Math.abs(det)<1e-8)return;
 const l=Math.max(0,Math.ceil(x+Math.min(0,a,c)-.5)),r=Math.min(cols-1,Math.floor(x+Math.max(0,a,c)-.5));
 const bot=Math.max(0,Math.ceil(y+Math.min(0,b,d)-.5)),top=Math.min(rows-1,Math.floor(y+Math.max(0,b,d)-.5));
 for(let j=bot;j<=top;j++)for(let i=l;i<=r;i++){
  const u=i+.5-x,v=j+.5-y,h=(u*d-v*c)/det,k=(a*v-b*u)/det;
  if(h>=0&&k>=0&&h+k<=1)table[i+j*cols]=1;
 }
};
for(const {p,indices,runs,pane} of campusTriangles(read,meta,spans))for(const [id,l,r] of runs)for(let k=l;k<r;k+=3){
 const i=3*indices[k],j=3*indices[k+1],q=3*indices[k+2];
 const x=p[i],y=p[i+1],z=p[i+2];
 if(Math.min(x,p[j],p[q])> -1||Math.max(x,p[j],p[q])< -9||
    Math.min(y,p[j+1],p[q+1])> -474||Math.max(y,p[j+1],p[q+1])< -496)continue;
 const a=p[j]-x,b=p[j+1]-y,c=p[q]-x,d=p[q+1]-y,e=p[j+2]-z,f=p[q+2]-z;
 const faceUp=a*d-b*c>0;
 for(const g of fields){
  const [u,v]=g.local(x,y),[t,s]=g.local(x+a,y+b),[m,w]=g.local(x+c,y+d);
  if(Math.max(u,t,m)<0||Math.min(u,t,m)>g.width)continue;
  const xscale=g.n/g.width;
  if(!pane&&faceUp&&Math.min(z,z+e,z+f)>10.68&&Math.max(z,z+e,z+f)<16.25){
    raster(g.roof,g.n,20,u*xscale,v*100+10,(t-u)*xscale,(s-v)*100,(m-u)*xscale,(w-v)*100);
  }
  if(Math.max(Math.abs(v),Math.abs(s),Math.abs(w))>.25)continue;
  const table=pane&&id===0?(z+e/3+f/3<south.h?g.glassBelow:g.glassAbove):!pane&&id===1?g.southFace:null;
  if(!table)continue;
  raster(table,g.n,300,u*xscale,z*20,(t-u)*xscale,e*20,(m-u)*xscale,f*20);
 }
}
const totals=fields.map(g=>{
 const at=(i,z,v=0)=>[g.x+g.ux*(i+.5)*g.width/g.n+v*g.uy,g.y+g.uy*(i+.5)*g.width/g.n-v*g.ux,z].map(a=>+a.toFixed(4));
 const b=[],u=[],holes=[];
 let above=0;
 g.glassBelow.forEach((hit,j)=>{
  if(!hit)return;
  const z=(Math.floor(j/g.n)+.5)/20;
  if(z>=south.h){above++;return;}
  (g.southFace[j]?b:u).push(at(j%g.n,z));
 });
 g.roof.forEach((hit,j)=>{if(!hit)holes.push(at(j%g.n,0,(Math.floor(j/g.n)-9.5)/100))});
 const area=b.length*.05*g.width/g.n;
 return {side:g.j,length:g.width,roofProbe:g.roof.length,noRoof:holes.length,firstHole:holes[0],buried:b.length,area,first:b[0],last:b.at(-1),open:u.length,firstOpen:u[0],above:above+g.glassAbove.reduce((p,t)=>p+t,0)};
});
console.log(totals);
fs.writeFileSync(join(dir,'market/oxford-wall.json'),JSON.stringify({groups,north,south:south.ring,totals},null,2)+'\n');
