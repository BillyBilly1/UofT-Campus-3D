// The 720 patio is separate from the wall and door groups. Characterize
// the roundels using their actual mesh, without testing against source args.
import fs from 'node:fs';
import {load} from './access-audit.mjs';
import {addRanges,campusTriangles} from '../tools/campus-triangles.js';
import {sweep} from '../src/simulation/barriers.js';
const dir=process.env.EVIDENCE??'qa/spadina-adversary/facades16';
const {pass,height,sim,meta}=load('Campus'),read=p=>fs.readFileSync(p,'utf8');
const spans=new Map(),ranges=JSON.parse(read('.cache/Campus-groups.json'));
const i=ranges.findIndex(t=>t.name.includes('entry courts at 666, 710 and 720'));
if(i<0)throw Error('Missing 720 group');
addRanges(spans,ranges[i],i);
const normals=[[124.747,null],[null,510.347]];
const maxGap=.004;
const sections=normals.map(([x,y])=>({x,y,triangles:0,outliers:0,minZ:Infinity,maxZ:-Infinity,longest:0,examples:[]}));
const f=t=>+t.toFixed(5);
for(const {p,indices,runs} of campusTriangles(read,meta,spans)){
 for(const [,first,end] of runs)for(let k=first;k<end;k+=3) {
  const v=[0,1,2].map(j=>Array.from(p.subarray(3*indices[k+j],3*indices[k+j]+3)));
  for(const a of sections){
   if(!v.every(([x,y])=>(a.x?Math.abs(x-a.x)<maxGap:Math.abs(y-a.y)<maxGap)&&x>105&&x<140&&y>482&&y<525))continue;
   const d=Math.max(...v.map(([x,y,z],m)=>Math.hypot(x-v[(m+1)%3][0],y-v[(m+1)%3][1],z-v[(m+1)%3][2])));
   const z=v.map(t=>t[2]);a.longest=f(Math.max(a.longest,d));a.minZ=f(Math.min(a.minZ,...z));a.maxZ=f(Math.max(a.maxZ,...z));a.triangles++;
   // Horizontal rail caps spanning the gaps between intentionally short roundels.
   const cap=Math.abs(Math.min(...z)-1.052)<.0002&&Math.abs(Math.max(...z)-1.091)<.0002&&d<=7.66;
   if(cap)a.capFaces=(a.capFaces||0)+1;
   if(!cap&&(d>.4||Math.min(...z)<0||Math.max(...z)>1.8)){a.outliers++;if(a.examples.length<2)a.examples.push(v.map(w=>w.map(f)))}
  }
 }
}
function line(id,x,y,a,b){
 const n=Math.ceil(Math.hypot(b-y,a-x)/.01);
 let prev=null,last=false,fail=[];
 for(let k=0;k<=n;k++){
   const u=x+(a-x)*k/n,v=y+(b-y)*k/n,z=height(u,v),pos={x:u,y:v,z};
   const issue=!pass(u,v)?'stop':prev&&sweep(prev,pos,sim.sim.boxes)?'sweep':prev&&Math.abs(prev.z-z)>.27?'grade':null;
   if(issue&&!last)fail.push({issue,x:f(u),y:f(v),z:f(z)});
   prev=pos;last=!!issue;
 }
 return {id,from:[x,y],to:[a,b],samples:n+1,fail};
}
const sidewalk=[125.26,125.63,126,126.58,127.11,127.57,127.92].map(x=>line('sidewalk '+x,x,486,x,514.45));
const gates=[497.93,503.74].flatMap(y=>[-.64,-.32,0,.32,.64].map(t=>line(y+' '+t,128.1,y+t,121.63,y+t)));
const rails=[494.722,501.134,506.521,509.776].map(y=>line('rail '+y,128.11,y,123,y));
const payload={group:'A'+(i+1)+' '+ranges[i].name,sections,sidewalk,gates,rails};
console.log(payload.group,sections,sidewalk.filter(t=>t.fail.length),gates.filter(t=>t.fail.length),rails.map(t=>t.fail[0]));
const name=process.argv.includes('--baseline')?'patio15':'patio'+dir.slice(-2);
fs.writeFileSync(dir+'/'+name+'.json',JSON.stringify(payload,null,2)+'\n');
