import fs from 'node:fs';
import { load } from './access-audit.mjs';
import { sweep } from '../src/simulation/barriers.js';
import { northRoads, sectionAt } from '../src/simulation/spadina.js';
const d=process.env.EVIDENCE||'qa/spadina-adversary/facades13';
const {sim,pass,height}=load('Campus');
const road=northRoads.find(q=>q.name.startsWith('Dupont'));
const step=.025,round=n=>+n.toFixed(4);
const at=(x,s=0,f=.5)=>{
 const [y,r,b]=sectionAt(road,x);return [x,y+s*(r+f*b)];
};
function route(name,pts){
 let prev=null,first=[],last=false,n=0,distance=0,high=0;
 for(let i=1;i<pts.length;i++){
  const [x,y]=pts[i-1],[u,v]=pts[i],len=Math.hypot(u-x,v-y),k=Math.ceil(len/step);
  if(!k)continue;
  distance+=len;
  for(let j=prev?1:0;j<=k;j++){
   const a=x+(u-x)*j/k,b=y+(v-y)*j/k,z=height(a,b),p={x:a,y:b,z};
   const diff=prev?Math.abs(z-prev.z):0;
   const problem=!pass(a,b)?'blocked':prev&&sweep(prev,p,sim.sim.boxes)?'swept':!Number.isFinite(z)||diff>.27?'grade':null;
   if(problem&&!last)first.push({x:round(a),y:round(b),problem});
   if(!problem&&!last)high=Math.max(high,diff);
   last=!!problem;prev=p;n++;
  }
 }
 return {name,waypoints:pts,n,distance:round(distance),maxStep:round(high),pass:!first.length,first};
}
const rows=[];
for(const [s,side] of [[0,'road'],[-1,'south'],[1,'north']]){
 for(const f of (s?[.18,.35,.5,.65,.82]:[0])){
   const pts=[at(122,s,f),...road.points.map(q=>q[0]).filter(x=>x>-143.75&&x<122).reverse().map(x=>at(x,s,f)),at(-143.75,s,f)];
   rows.push(route(side+f,pts));
 }
}
for(const q of JSON.parse(fs.readFileSync(d+'/dupont-paths.json'))){
 const {entry:{x,y},k,d:t,yStart}=q;
 const mid=r=>[x-k.x*r,y-k.y*r];
 const sidewalk=mid(t);
 rows.push(route('door '+q.id+' '+round(x),[at(sidewalk[0]),at(sidewalk[0],1),sidewalk,mid(yStart+.45)]));
}
fs.writeFileSync(d+'/dupont/route.json',JSON.stringify({step,rows},null,2)+'\n');
console.log(rows.map(r=>[r.name,r.pass,r.first[0]]));
