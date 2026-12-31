// Retest the six termini flagged by the independent R17 road audit.
// Distinguish rejection by a discrete physical obstacle from an access
// rule. The second case can also be a building, so inspect in game.
import fs from 'node:fs';
import {join} from 'node:path';
import {load} from './access-audit.mjs';
import {northRoads,sectionAt} from '../src/simulation/spadina.js';
import {linkRoads} from '../src/simulation/spadina-corridor.js';
import {collides,sweep} from '../src/simulation/barriers.js';
const dir=process.env.EVIDENCE||'qa/spadina-adversary/facades18';
const {pass,height,sim}=load('Campus'),boxes=sim.sim.boxes;
const list=[],round=t=>+t.toFixed(5);
for(const [name,side,old] of [['Huron St N',-1,1459.10],['Oxford St',-1,-41.08],['Nassau St',-1,-35.42],['Baldwin St',-1,-44],['Baldwin St',1,352],['St Andrew St',-1,-14.69]]){
 const r=[...northRoads,...linkRoads].filter(t=>t.name===name).sort((a,b)=>side*(b.start-a.start))[0];
 const now=side===-1?r.start:r.end;
 const lines=[];
 for(const f of (r.north?[.15,.3,.5,.7,.85]:[-.8,-.5,-.2,0,.2,.5,.8])){
  const n=Math.ceil((r.north?75:5)*50),events=[],counts={};let prev;
  for(let i=0;i<=n;i++){
    const a=now-side*i*.02,[c,w,s]=sectionAt(r,a),v=f===0?c:c+Math.sign(f)*w+f*s;
    const [x,y]=r.north?[v,a]:[a,v],z=height(x,y),p={x,y,z};
    const state=!pass(x,y)?collides(x,y,boxes)?'object':'rule':prev&&Math.abs(prev.z-z)>.24?'jump':prev&&sweep(prev,p,boxes)?'sweep':'walk';
    counts[state]=(counts[state]||0)+1;
    if(events.at(-1)?.state!==state)events.push({i,state,at:[x,y,z].map(round)});
    prev=p;
  }
  lines.push({f,n:n+1,events,counts});
 }
 list.push({name,old,now,side,lines});
}
const witness=[326.68,1493.72];
const out={list,witness,pass:pass(...witness),box:collides(...witness,boxes)};
fs.writeFileSync(join(dir,'ends.json'),JSON.stringify(out,null,2)+'\n');
for(const {name,old,now,lines} of list)console.log(name,old,now,lines.filter(t=>t.counts.walk===t.n).length,lines.map(t=>t.counts.rule||0));
console.log(witness,out.pass,out.box);
