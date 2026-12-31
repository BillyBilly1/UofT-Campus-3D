// Replay walking controls instead of projecting an arbitrary point directly
// onto the height map. Try both the centre stairs and a crosswise entrance
// at each tread, at 60 Hz. The two types are never counted interchangeably.
import fs from 'node:fs';
import {join} from 'node:path';
import {load} from './access-audit.mjs';
import {walk} from '../src/simulation/walking.js';
import {blocked} from '../src/simulation/campus/scene.js';
import {entries} from '../src/world/campus/spadina-link/market-limits.js';
const beverley=process.argv.includes('--beverley'),dundas=process.argv.includes('--dundas'),east=process.argv.includes('--east'),dir=join(process.env.EVIDENCE||'qa/spadina-adversary/facades18',beverley?'beverley':dundas?'dundas':east?'east':'market');
const {pass,height,sim}=load('Campus'),boxes=sim.sim.boxes;
const doors=JSON.parse(fs.readFileSync(join(dir,'doors.json')));
const round=t=>+t.toFixed(4),rows=[];
for(const d of doors){
 const details=beverley||east||dundas?d.stairs:entries[+d.owner.slice(1)]?.[d.no];
 if(!details)continue;
 const {nx,ny,x,y}=d;
 const [n,rise,run,front]=details,r=front+(n-1)*run;
 function test(u,v,tu,tv){
  const a=x+u*nx-v*ny,b=y+u*ny+v*nx;
  const dx=(tu-u)*nx-(tv-v)*ny,dy=(tu-u)*ny+(tv-v)*nx;
  const p={x:a,y:b,floor:height(a,b),yaw:Math.atan2(dy,dx)*180/Math.PI};
  const player={p,keys:new Set([13]),turn(){},eye:1.655,standingEye:1.655,z:1.655+p.floor,bob:0,phase:0};
  const world=(a,b)=>[round((a-x)*nx+(b-y)*ny),round((b-y)*nx-(a-x)*ny)];
  const free=pass(a,b),steps=Math.round(Math.hypot(dx,dy)/.028);
  let maxStep=0,near=Infinity,at,events=[];
  if(free)for(let i=0;i<steps;i++){
   const before={...p};
   walk(player,1/60,before,boxes,blocked,height);
   const rise=Math.abs(p.floor-before.floor);
   const [u,v]=world(p.x,p.y);maxStep=Math.max(maxStep,rise);
   if(rise>.04)events.push([u,v,round(p.floor),round(rise)]);
   // Horizontal centre-line distance to the physical side rails.
   const l=Math.hypot(Math.max(0,d.depth-u,u-d.depth-r),Math.abs(v)-(east?.603:beverley||dundas?d.half:.615));
   if(l<near){near=l;at=[round(p.x),round(p.y),u,v];}
  }
  return {path:[u,v,tu,tv].map(round),free,maxStep:round(maxStep),end:world(p.x,p.y),z:round(p.floor),events,minRailDistance:free?round(near):null,at};
 }
 const centre=test(d.depth+r+.54,0,.24,0);
 const sides=[-1,1].flatMap(s=>[.26,front-.14, ...Array.from({length:n-1},(_,i)=>front+run*(i+.5))].map(u=>test(d.depth+u,s*(beverley?d.half+.485:1.11),d.depth+u,0)));
 const diagonal=[-1,1].map(s=>test(d.depth+2.2,s*.88,.38,0));
 rows.push({key:d.key,risers:n,rise,centre,sides,diagonal});
}
fs.writeFileSync(join(dir,'motion.json'),JSON.stringify(rows,null,2)+'\n');
for(const t of rows)console.log(t.key,t.centre.end,t.centre.maxStep,t.sides.filter(t=>t.free&&Math.abs(t.end[1])<.26).length,t.sides.filter(t=>t.free).length,t.diagonal.map(t=>[t.end,t.maxStep,t.minRailDistance]));
