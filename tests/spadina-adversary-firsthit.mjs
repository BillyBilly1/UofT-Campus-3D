// Resolve potential gaps using first actual local hits across the whole scene.
// Retain separate front, reverse and pane distances relative to the eye.
import fs from 'node:fs';
import {campusTriangles,addRanges} from '../tools/campus-triangles.js';
const dst=process.env.EVIDENCE||'qa/spadina-adversary/facades14',read=n=>fs.readFileSync(n,'utf8'),data=n=>JSON.parse(read(dst+'/'+n+'.json'));
const groups={A:JSON.parse(read('.cache/Campus-groups.json')),H:JSON.parse(read('.cache/Campus-market-groups.json'))};
const catalogue=JSON.parse(read('data/catalogue.js').split(' = ')[1].trim().slice(0,-1));
const spans=new Map(),jobs=[];
const sources=[...data('clerestory'),...data('sky'),...data('cohort-sky')],ids=new Set();
if(fs.existsSync(dst+'/market/sky.json'))sources.unshift(...data('market/sky'));
for(const {eye,key,id,clusters} of sources){
 if(ids.has(id))continue;
 ids.add(id);
 for(const {sample,glass,count} of clusters.filter(t=>t.glass>=12).sort((a,b)=>b.glass-a.glass).slice(0,4)){
  const o=eye.slice(0,3),v=sample.map((x,i)=>x-o[i]),len=Math.hypot(...v);
  const u=v.map(x=>x/len);
  jobs.push({key,id,glass,count,sample,len,o,u,front:null,rev:null,pane:null});
 }
}
const replay=process.argv.includes('--repeat19')?19:process.argv.includes('--repeat18')?18:process.argv.includes('--repeat17')?17:process.argv.includes('--repeat16')?16:process.argv.includes('--repeat15')?15:process.argv.includes('--repeat14')?14:0;
const probe=process.argv.includes('--edge-grid');
if(probe){
 jobs.length=0;
 const prior=JSON.parse(read('qa/spadina-adversary/facades16/firsthit.json'));
 const used=new Set();
 for(const r of prior.filter(t=>['h141074','a137831','h140672'].includes(t.key)&&['empty','far'].includes(t.state))){
   if(used.has(r.sample.join('/')))continue;
   used.add(r.sample.join('/'));
   const axis=r.key==='h141074'?0:1;
   for(let i=-10;i<=10;i++)for(let j=-10;j<=10;j++){
    const sample=[...r.sample];sample[axis]+=i*.01;sample[2]+=j*.01;
    const o=r.o,v=sample.map((x,k)=>x-o[k]),len=Math.hypot(...v),u=v.map(s=>s/len);
    jobs.push({id:r.id+'-'+r.sample[2],key:r.key,offset:[i,j],sample,len,o,u,front:null,rev:null,pane:null});
   }
 }
}
if(replay){
 jobs.length=0;
 const previous=JSON.parse(read('qa/spadina-adversary/facades'+replay+'/firsthit.json'));
 for(const [n,r] of previous.entries())jobs.push({...r,probe:n,['state'+replay]:r.state,oldPane:r.pane,oldFront:r.front,oldRev:r.rev,front:null,rev:null,pane:null});
}
for(const [prefix,gg] of Object.entries(groups))for(const [i,g] of gg.entries()){
 const b=g.bounds;if(!b)continue;
 const q=jobs.filter(t=>{
  let s=.05,h=t.len+46;
  for(let j=0;j<3;j++){
   if(!t.u[j]){if(t.o[j]<b[j]-.05||t.o[j]>b[j+3]+.05)return false;continue;}
   const a=(b[j]-.05-t.o[j])/t.u[j],c=(b[j+3]+.05-t.o[j])/t.u[j];
   s=Math.max(s,Math.min(a,c));h=Math.min(h,Math.max(a,c));if(s>h)return false;
  }
  return true;
 });
 if(q.length)addRanges(spans,g,{list:q,group:prefix+(i+1)});
}
for(const {p,pane,indices,runs} of campusTriangles(read,catalogue.Campus,spans))
 for(const [{list,group},a,b] of runs)for(let j=a;j<b;j+=3){
  const x=indices[j]*3,y=indices[j+1]*3,z=indices[j+2]*3;
  const ax=p[x],ay=p[x+1],az=p[x+2],bx=p[y]-ax,by=p[y+1]-ay,bz=p[y+2]-az,cx=p[z]-ax,cy=p[z+1]-ay,cz=p[z+2]-az;
  for(const r of list){
   const {o,u}=r,dx=o[0]-ax,dy=o[1]-ay,dz=o[2]-az;
   const px=u[1]*cz-u[2]*cy,py=u[2]*cx-u[0]*cz,pz=u[0]*cy-u[1]*cx,det=bx*px+by*py+bz*pz;
   if(Math.abs(det)<1e-10)continue;
   const m=(dx*px+dy*py+dz*pz)/det;
   if(m<0||m>1)continue;
   const qx=dy*bz-dz*by,qy=dz*bx-dx*bz,qz=dx*by-dy*bx,n=(u[0]*qx+u[1]*qy+u[2]*qz)/det;
   if(n<0||n+m>1)continue;
   const l=(cx*qx+cy*qy+cz*qz)/det;
   if(l<.05||l>r.len+46)continue;
   const field=pane?'pane':det>0?'front':'rev';
   if(!r[field]||l<r[field].l)r[field]={l,group,point:u.map((k,j)=>+(o[j]+l*k).toFixed(4))};
  }
 }
for(const t of jobs){
 t.state=(!t.pane||t.pane.l>t.len+6)?'no-close-pane':t.front&&t.front.l<t.pane.l?'occluded':!t.front?'empty':t.front.l>t.pane.l+15?'far':'backed';
}
fs.writeFileSync(dst+(probe?'/edge-grid.json':replay?'/repeated'+replay+'.json':'/firsthit.json'),JSON.stringify(jobs,null,2)+'\n');
if(probe)for(const [k,t] of Object.entries(Object.groupBy(jobs,u=>u.id)))console.log(k,Object.entries(Object.groupBy(t,u=>u.state)).map(([s,a])=>[s,a.length]));
console.log(jobs.length,Object.entries(Object.groupBy(jobs,t=>t.state)).map(([k,l])=>[k,l.length]));
