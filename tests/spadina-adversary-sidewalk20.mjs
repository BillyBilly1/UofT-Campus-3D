// Can a 48 cm avatar travel forward along *each* designed pavement?
// Chain adjacent cross-sections and traverse laterally when there is room.
// This is a static diagnostic. A parked truck or a fire hydrant can stop
// a line without forming an invisible wall across a street.
import fs from 'node:fs';
import {join} from 'node:path';
import {load} from './access-audit.mjs';
import {northRoads,southRoads,sectionAt} from '../src/simulation/spadina.js';
import {linkRoads} from '../src/simulation/spadina-corridor.js';
import {east,north} from '../src/simulation/spadina-origin.js';
import {collides,sweep,indexBarriers,bodyRadius} from '../src/simulation/barriers.js';
const dir=process.env.EVIDENCE||'qa/spadina-adversary/facades20';
const {sim,pass,height}=load('Campus'),boxes=sim.sim.boxes;
indexBarriers(boxes,boxes.length);
const tests=[
 [northRoads,'Spadina Rd'],[northRoads,'Dupont St'],[northRoads,'Davenport Rd'],
 [linkRoads,'Spadina Ave'],[linkRoads,"D'Arcy St"],[southRoads,'Spadina Ave'],
 [southRoads,'Queen St W'],[southRoads,'Richmond St W']
];
const out=[];
const fmt=x=>+x.toFixed(3),xyz=p=>[fmt(p.x),fmt(p.y),fmt(p.z)];
const step=.12;
function clear(a,b){
 if(!a||!b||Math.abs(a.z-b.z)>.24||sweep(a,b,boxes))return false;
 const x=(a.x+b.x)/2,y=(a.y+b.y)/2;
 return pass(x,y)&&Math.abs(a.z-height(x,y))<=.24&&Math.abs(b.z-height(x,y))<=.24;
}
for(const [table,name] of tests)for(const sign of [-1,1]){
 const road=table.find(r=>r.name===name);
 if(!road)throw Error(name);
 const south=table===southRoads;
 const n=Math.ceil((road.end-road.start)/step);
 const width=Math.max(...road.points.map(t=>t[3]));
 const m=Math.ceil((width-2*bodyRadius)/step);
 const gaps=[],events=[];
 let prior=null,usable=0,total=0,first,last;
 for(let i=0;i<=n;i++){
  const t=road.start+(road.end-road.start)*i/n;
  const [mid,half,w]=sectionAt(road,t);
  let nb=0,nr=0;
  const line=Array.from({length:m+1},(_,j)=>{
   const offset=mid+sign*(half+bodyRadius+(w-2*bodyRadius)*j/m);
   const x=(road.north?offset:t)+(south?east:0);
   const y=(road.north?t:offset)+(south?north:0);
   const p={x,y,z:height(x,y)};
   const ok=pass(x,y);
   if(!ok)collides(x,y,boxes)?nb++:nr++;
   else usable++;
   total++;
   return {p,ok};
  });
  const here=xyz(line[m>>1].p);
  first??=here;last=here;
  const free=line.map(t=>t.ok&&t.p);
  const reachable=free.map((p,j)=>p&&(!prior||clear(prior[j],p)||clear(prior[j-1],p)||clear(prior[j+1],p))?p:null);
  if(!reachable.some(Boolean)){
   const why=free.some(Boolean)?'no-chain':nb===line.length?'box':nr===line.length?'rule':'mixed';
   const streak=gaps.at(-1);
   if(streak?.reason===why&&streak.i1+1===i){
    streak.end=here;streak.i1=i;streak.distance=fmt((i-streak.i0)*(road.end-road.start)/n);
   }else gaps.push({reason:why,i0:i,i1:i,distance:0,start:here,end:here,
     inner:xyz(line[0].p),outer:xyz(line[m].p),nb,nr});
   prior=free.some(Boolean)?free:null;
   continue;
  }
  for(let j=1;j<=m;j++)if(!reachable[j]&&clear(reachable[j-1],free[j]))reachable[j]=free[j];
  for(let j=m-1;j>=0;j--)if(!reachable[j]&&clear(reachable[j+1],free[j]))reachable[j]=free[j];
  prior=reachable;
  if(i%Math.round(20/step)===0)events.push([here,reachable.filter(Boolean).length]);
 }
 const side=road.north?(sign<0?'W':'E'):(sign<0?'S':'N');
 const region=south?'market':table===northRoads?'north':'link';
 // A single continuous exclusion at either end can change cause from a
 // zone rule to its neighbouring fence. Classify the union, not the pieces.
 const runs=[];
 for(const g of gaps){
   if(runs.at(-1)?.i1===g.i0-1)Object.assign(runs.at(-1),{i1:g.i1,end:g.end});
   else runs.push({i0:g.i0,i1:g.i1,start:g.start,end:g.end});
 }
 for(const g of runs)g.kind=g.i0===0&&g.i1===n?'closed':g.i0===0||g.i1===n?'end':'interior';
 const clearGaps=runs.filter(q=>q.kind!=='end');
 out.push({region,name,side,first,last,width,rows:n+1,lanes:m+1,total,usable,events,gaps,runs});
 console.log(region,name,side,total,'gaps',gaps.length,'interior',clearGaps.length,clearGaps.slice(0,4).map(t=>t.start.slice(0,2)+' '+t.kind).join(' | '));
}
fs.writeFileSync(join(dir,'sidewalks.json'),JSON.stringify(out,null,2)+'\n');
