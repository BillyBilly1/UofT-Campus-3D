// Test an entire line of movement in both directions. Also test if a
// blocked line can be bypassed *inside* the sidewalk without crossing
// a lane. A previous map edge clipped the western 52 m of this street.
import fs from 'node:fs';
import {join} from 'node:path';
import {load} from './access-audit.mjs';
import {sectionAt} from '../src/simulation/spadina.js';
import {linkRoads} from '../src/simulation/spadina-corridor.js';
import {collides,sweep} from '../src/simulation/barriers.js';
const dir=process.env.EVIDENCE||'qa/spadina-adversary/facades19';
const {pass,height,sim}=load('Campus'),boxes=sim.sim.boxes,fmt=t=>+t.toFixed(4);
const road=linkRoads.find(t=>t.name==='Kensington Ave');
const rows=[];
for(const side of [-1,1]){
 const profiles=Array.from({length:17},(_,j)=>({m:.3+j*.1,events:[],counts:{}}));
 const breaks=[];
 let prior=null,worst=null;
 const start=-956,end=-714.5;
 let empty=0,former=0,total=0;
 for(let i=0;i<=Math.round((end-start)/.05);i++){
  const y=start+i*.05,[c,w,s]=sectionAt(road,y);
  const candidates=profiles.map(({m,events,counts},j)=>{
   const x=c+side*(w+m),z=height(x,y),at={x,y,z};
   const state=!pass(x,y)?collides(x,y,boxes)?'box':'rule':'open';
   counts[state]=(counts[state]||0)+1;
   if(events.at(-1)?.state!==state)events.push({i,x:fmt(x),y:fmt(y),z:fmt(z),state});
   if(state!=='open')return;
   if(!prior)return at;
   for(let k=Math.max(j-1,0);k<=Math.min(j+1,16);k++){
    const p=prior[k];
    if(p&&Math.abs(p.z-z)<.24&&!sweep(p,at,boxes))return at;
   }
  });
  total+=17;
  if(candidates.some(Boolean))prior=candidates;
  else{
   const reason=profiles.map(t=>t.events.at(-1).state);
   if(!reason.includes('open'))empty++;
   if(y>=-953&&y<=-901)former++;
   if(!breaks.length||breaks.at(-1).last!==i-1)breaks.push({first:i,last:i,y,reason});
   breaks.at(-1).last=i;prior=null;
  }
 }
 const data={side,start,end,total,former,empty,profiles,breaks};
 rows.push(data);
 console.log(side,total,former,empty,breaks.slice(0,5).map(t=>[t.first,t.last,t.y,t.reason.join(',')]));
}
fs.writeFileSync(join(dir,'kensington-walk.json'),JSON.stringify(rows,null,2)+'\n');
