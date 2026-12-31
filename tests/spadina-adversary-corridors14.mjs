// Cross the former invisible boundary, walk the garage on dry ground,
// and follow the paths up to the two brick stoops on Spadina Crescent.
import fs from 'node:fs';
import {load} from './access-audit.mjs';
import {sweep,collides} from '../src/simulation/barriers.js';
import {annexZone,northRoads,sectionAt} from '../src/simulation/spadina.js';
import {porchFrames} from '../src/simulation/campus/crescent-houses.js';
import {sites} from '../src/world/campus/spadina-link/survey.js';
const d=process.env.EVIDENCE||'qa/spadina-adversary/facades14';
const {pass,height,sim}=load('Campus'),boxes=sim.sim.boxes;
const round=n=>+n.toFixed(4),read=k=>JSON.parse(fs.readFileSync(d+'/'+k+'.json')),write=(k,v)=>fs.writeFileSync(d+'/'+k+'.json',JSON.stringify(v,null,2)+'\n');
function walk(name,pts,step=.02){
 let prev=null,prevProblem,events=[],n=0,distance=0,maxStep=0;
 for(const [i,[a,b]] of pts.slice(1).entries()){
  const [x,y]=pts[i],len=Math.hypot(a-x,b-y),count=Math.ceil(len/step);distance+=len;
  if(!count)continue;
  for(let j=prev?1:0;j<=count;j++){
   const u=x+(a-x)*j/count,v=y+(b-y)*j/count,z=height(u,v),p={x:u,y:v,z},delta=prev?Math.abs(z-prev.z):0;
   const issue=!pass(u,v)?collides(u,v,boxes)?'box':v>1400&&!annexZone(u,v)?'limit':'boundary/profile':prev&&sweep(prev,p,boxes)?'sweep':delta>.27||!Number.isFinite(z)?'grade':null;
   if(issue!==prevProblem){events.push({issue,start:[round(u),round(v),round(z)]});prevProblem=issue;}
   events.at(-1).end=[round(u),round(v),round(z)];
   if(!issue)maxStep=Math.max(maxStep,delta);prev=p;n++;
  }
 }
 return {name,pts,step,n,distance:round(distance),maxStep:round(maxStep),free:!events.some(t=>t.issue),events};
}
const road=northRoads.find(q=>q.name==='Dupont St');
const at=(x,s,f=.5)=>{const [y,r,b]=sectionAt(road,x);return [x,y+s*(r+f*b)]};
const runs=[];
for(const s of [0,-1,1])for(const f of s?[.18,.35,.5,.65,.82]:[.5]){
 for(const [x0,x1]of [[122,-211.1],[-141,-211.1]]){
  const pts=[at(x0,s,f),...road.points.map(q=>q[0]).filter(x=>x<x0&&x>x1).reverse().map(x=>at(x,s,f)),at(x1,s,f)];
  runs.push(walk('Dupont x='+x0+' side='+s+' offset='+f,pts));
 }
}
const entrances=[];
for(const p of read('dupont-paths')){
 const {entry:{x,y},k,d:r,yStart}=p,mid=t=>[x-k.x*t,y-k.y*t],side=mid(r);
 let street=p.road.startsWith('Brunswick')?[[-167.71,1556.735],[-163.35,1551.34],[-163.34,1546.74],[-163.35,y]]:[at(side[0],0),at(side[0],-Math.sign(k.y))];
 entrances.push(walk(p.id+' '+round(x)+' '+round(y),[...street,side,mid(Math.max(yStart,0)+.45)]));
}
const limit=[1546.25,1547.3,1551.5,1557,1565.35,1566.48].map(y=>walk('western limit '+y,[[-130,y],[-220,y]],.01));
for(const x of [-173.37,-168.26,-163.42])limit.push(walk('southern limit '+x,[[x,1554],[x,1523]],.01));
write('dupont/extension',{runs,entrances,limit});
const green=[],curbs=[],blocked=[];
for(const lateral of [-.93,-.57,-.28,0,.28,.57,.93]){
 const path=[[51.608,-791.07],[51.686,-778.13],[51.79,-766.23],[59.07,-763.67],[59.65,-745.09],[60.24,-735.41],[77.169,-735.102],[77.58,-720.1],[77.64,-713.62]].map(([x,y])=>[x+lateral,y-.14*lateral]);
 for(const forward of [true,false])green.push(walk('garage '+lateral+' '+(forward?'north':'south'),forward?path:path.slice().reverse(),.01));
}
for(const [x,y]of [[51.617,-785.847],[77.608,-718.68]])for(const offset of [-1.42,0,1.4])curbs.push(walk('Green P '+y+' t='+offset,[[x-4.1,y+offset],[x+4.1,y+offset]],.005));
for(const [k,path] of Object.entries({ramp:[[51,-765.01],[51,-759]],column:[[59.2,-753.949],[54.02,-753.949]],westCore:[[45,-737.5],[39.13,-737.5]],eastCore:[[57.5,-779.1],[61.42,-779.1]]}))blocked.push(walk(k,path,.01));
const [h,ring]=sites[140658];
write('green',{h,ring,green,curbs,blocked});
const crescent=[];
for(const q of porchFrames.slice(0,2)){
 const range=q.kind==='552'?5.31:6.72;
 for(const offset of [-.46,-.24,0,.24,.46]){
  const p=t=>[q.x+q.b*t+offset*q.a,q.y-q.a*t+offset*q.b];
  const approach=walk(q.kind+' '+offset,[p(range+1.14),p(2.08)],.015);
  const threshold=walk(q.kind+' '+offset,[p(2.08),p(-.24)],.005);
  crescent.push({approach,threshold});
 }
}
write('crescent',{crescent});
for(const [name,rows] of Object.entries({runs,entrances,green,crescent:crescent.map(t=>t.approach)}))console.log(name,rows.length,rows.filter(t=>t.free).length,rows.filter(t=>!t.free).map(t=>[t.name,t.events.find(e=>e.issue)?.start]).slice(0,8));
console.log('edge',limit.map(t=>[t.name,t.events.filter(q=>q.issue).map(q=>q.start)]));
