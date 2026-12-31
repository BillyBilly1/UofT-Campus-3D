// Probe all 8 staggered doorways through both the actual game floor query
// and the decoded triangles. Use fixed surveyed axes and measured risers
// rather than asking the runtime stair function for the expected result.
import fs from 'node:fs';
import {load} from './access-audit.mjs';
import {addRanges,campusTriangles} from '../tools/campus-triangles.js';
import {sweep} from '../src/simulation/barriers.js';
const dir=process.env.EVIDENCE??'qa/spadina-adversary/facades16';
const f=x=>+x.toFixed(5),read=p=>fs.readFileSync(p,'utf8'),save=(k,p)=>fs.writeFileSync(dir+'/'+k+'.json',JSON.stringify(p,null,2)+'\n');
const X=164.09+152.17,Y=48.97-961.01;
const doors=[];
for(const [no,l,m,r] of [[81,.115,2.706,4.938],[79,4.938,7.123,9.804],[77,9.804,12.369,14.567],[75,14.567,17.318,19.29]]){
 for(const upper of [true,false]){
  const a=upper?l+.138:m+.106,b=upper?l+1.348:r-.11;
  const x=X+(upper?.79:.888),y=Y-(a+b)/2;
  doors.push({no:no+(upper?'-upper':'-lower'),x:f(x),y:f(y),nx:-1,ny:0,width:f(b-a),rise:upper?.165:-.176,top:upper?1.304:-1.083});
 }
}
save('huron-portals',doors);
if(process.argv.includes('--layout'))process.exit();
const {pass,height,sim,meta}=load('Campus'),walks=[],cuts=[];
for(const door of doors){
 const {x,y,no,rise}=door;
 for(const off of [-.28,-.14,0,.14,.28]){
  const pts=[],events=[];
  let prev=null,maxStep=0;
  for(let j=0;j<=771;j++){
   const a=X-2.905+j*.005,b=y+off,z=height(a,b),q={x:a,y:b,z};
   const issue=!pass(a,b)?'stop':prev&&sweep(prev,q,sim.sim.boxes)?'sweep':prev&&Math.abs(prev.z-z)>.20?'grade':null;
   if(issue){events.push({issue,at:[f(a),f(b),f(z)],gap:f(x-a)});if(issue==='stop')break;}
   if(prev)maxStep=Math.max(maxStep,Math.abs(z-prev.z));
   if(!prev||Math.abs(prev.z-z)>.1)pts.push([f(a),f(b),f(z)]);
   prev=q;
  }
  walks.push({no,off,events,maxStep:f(maxStep),treads:pts,last:prev});
  for(let k=0;k<8;k++){
    const a=f(X-1.45+Math.min(k+.5,7.045)*.267),b=f(y+off),expect=f(.149+rise*Math.min(7,k+1));
    cuts.push({no,k,off,x:a,y:b,expected:expect,runtime:f(height(a,b)),pass:pass(a,b),hits:[]});
  }
 }
}
const spans=new Map(),covered={};
for(const name of ['Campus','Campus-market']){
 for(const [i,g] of JSON.parse(read('.cache/'+name+'-groups.json')).entries()){
  const b=g.bounds;
  if(!b||g.file?.match(/\/(cast|vehicles)\//)||b[0]>X+.51||b[3]<X-1.65||b[1]>Y||b[4]<Y-19.45||b[2]>3.1||b[5]<-1.2)continue;
  const label=(name==='Campus'?'A':'H')+(i+1);
  addRanges(spans,g,label);covered[label]=g.name;
 }
}
for(const {p,indices,runs,pane} of campusTriangles(read,meta,spans)){
 if(pane)continue;
 for(const [id,a,b] of runs)for(let k=a;k<b;k+=3){
   const i=3*indices[k],j=3*indices[k+1],m=3*indices[k+2];
   const l=Math.min(p[i],p[j],p[m]),r=Math.max(p[i],p[j],p[m]),t=Math.max(p[i+1],p[j+1],p[m+1]),u=Math.min(p[i+1],p[j+1],p[m+1]);
   if(l>X+.51||r<X-1.65||t<Y-19.45||u>Y)continue;
   const ax=p[j]-p[i],ay=p[j+1]-p[i+1],bx=p[m]-p[i],by=p[m+1]-p[i+1],d=ax*by-ay*bx;
   if(Math.abs(d)<1e-10)continue;
   for(const c of cuts){
    if(c.x<l||c.x>r||c.y>t||c.y<u)continue;
    const s=c.x-p[i],v=c.y-p[i+1],m1=(s*by-v*bx)/d,m2=(ax*v-ay*s)/d;
    if(m1<0||m2<0||m1+m2>1)continue;
    const z=f(p[i+2]+m1*(p[j+2]-p[i+2])+m2*(p[m+2]-p[i+2]));
    if(z>c.expected-.35&&z<c.expected+2.2)c.hits.push({id,z,up:d>0});
   }
 }
}
for(const c of cuts){
 c.surface=c.hits.some(t=>t.up&&Math.abs(t.z-c.runtime)<.008);
 c.inBody=c.hits.filter(t=>t.z>c.runtime+.18&&t.z<c.runtime+1.8);
}
const verdicts=doors.map(q=>{
 const s=cuts.filter(c=>c.no===q.no),walk=walks.filter(t=>t.no===q.no);
 return {no:q.no,tests:s.length,missing:s.filter(c=>!c.surface).length,blocked:s.filter(c=>!c.pass).length,head:s.filter(c=>c.inBody.length).length,mismatch:s.filter(c=>Math.abs(c.expected-c.runtime)>.003).length,lines:walk.length,bad:walk.filter(t=>t.events.length!==1||t.events[0].issue!=='stop'||t.events[0].gap>.568||t.events[0].gap<.19||t.maxStep>.2).length};
});
save('huron',{doors,verdicts,walks,cuts,covered});console.log(verdicts);
