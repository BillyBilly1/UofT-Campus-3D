// Rays through the west side of the Walmer crest as seen from the actual
// northbound player. The reference bearings are fixed from revision 19.
import fs from 'node:fs';
import {join} from 'node:path';
import {load} from './access-audit.mjs';
import {addRanges,campusTriangles} from '../tools/campus-triangles.js';

const dir=process.env.EVIDENCE || 'qa/spadina-adversary/facades19';
const read=f=>fs.readFileSync(f,'utf8');
const camera='r19-a358491-hill';
const eye=(JSON.parse(read(join(dir,'more.json'))).find(t=>t.id===camera)?.view ?? JSON.parse(read(join(dir,'views.json'))).Campus[camera]).slice(0,3);
const {pass,meta}=load('Campus'),groups=JSON.parse(read('.cache/Campus-groups.json'));
const spans=new Map(),names={};
for(const [i,g] of groups.entries()){
  if(!/Casa Loma west bank|Walmer Hill junction/.test(g.name))continue;
  addRanges(spans,g,i);
  names[i]=g.name;
}
if(Object.keys(names).length<2)throw Error('Missing hillside surfaces');
const cross=([a,b,c],[d,e,f])=>[b*f-c*e,c*d-a*f,a*e-b*d];
const sub=([a,b,c],[d,e,f])=>[a-d,b-e,c-f];
const dot=([a,b,c],[d,e,f])=>a*d+b*e+c*f;
const triangles=[];
for(const {p,indices,pane,runs} of campusTriangles(read,meta,spans)){
  if(pane)continue;
  for(const [g,start,end] of runs)for(let i=start;i<end;i+=3){
    const [a,b,c]=[0,1,2].map(k=>p.subarray(3*indices[i+k],3*indices[i+k]+3));
    if(Math.min(a[0],b[0],c[0])>eye[0]||Math.max(a[1],b[1],c[1])<eye[1])continue;
    const ab=sub(b,a),ac=sub(c,a),t=sub(eye,a);
    const q=cross(t,ab),numerator=dot(ac,q);
    triangles.push({g,ab,ac,t,q,numerator});
  }
}
function visible(target){
  const ray=sub(target,eye);
  let front=null,back=null;
  for(const {g,ab,ac,t,q,numerator} of triangles){
    const p=cross(ray,ac),det=dot(ab,p);
    if(Math.abs(det)<1e-8)continue;
    const distance=numerator/det;
    if(distance<0||distance>=(det>0?front:back)?.distance)continue;
    const u=dot(t,p)/det,v=dot(ray,q)/det;
    if(u<0||v<0||u+v>1)continue;
    const hit={g,distance};
    if(det>0)front=hit;
    else back=hit;
  }
  return {front,back};
}
// Query fixed directions through the middle 96% of the original split.
// This deliberately excludes trunks and vehicles, which can hide the sky.
const high=[[1897.821,.115],[1904.952,2.723],[1923.56,10.191],[1974,18.909],[2000,21.613]];
const low=[[1895,.223],[1905,1.4],[1922.03,4.59],[1934,7.64],[1949.27,11.55],[1956.38,13.48],[1980,18.126],[1990.43,19.437],[2000,20.481]];
function interp(points,y){
  const i=points.findIndex(p=>p[0]>=y);
  const [a,b]=points[i-1],[c,d]=points[i];
  return b+(d-b)*(y-a)/(c-a);
}
const rows=[];
for(let y=1902;y<=1974;y+=.5){
  const a=interp(low,y),b=interp(high,y);
  const targets=Array.from({length:25},(_,k)=>{
    const target=[-80,y,a+(.02+.04*k)*(b-a)];
    const {front,back}=visible(target);
    return {target,front,back};
  });
  rows.push({y,a,b,targets,inside:pass(-80,y),empty:targets.filter(t=>!t.front).length,
    frontMissingWithBack:targets.filter(t=>!t.front&&t.back).length});
}
const count=rows.reduce((n,t)=>n+t.targets.length,0);
const missing=rows.filter(t=>t.empty);
const summary={camera,eye,pass:pass(...eye),names,triangles:triangles.length,count,
  empty:missing.reduce((n,t)=>n+t.empty,0),
  frontMissingWithBack:missing.reduce((n,t)=>n+t.frontMissingWithBack,0),
  locationsInPlay:missing.filter(t=>t.inside).length,from:missing[0]?.y,to:missing.at(-1)?.y};
console.log(summary);
fs.writeFileSync(join(dir,'walmer-split.json'),JSON.stringify({summary,rows},null,2)+'\n');
