// Independent vertical lines of travel in the old Chinatown frame, plus
// short full-width transects of the Oxford gate and the boundary by 539.
import fs from 'node:fs';
import { load } from './access-audit.mjs';
import { sweep, collides } from '../src/simulation/barriers.js';
import { annexZone } from '../src/simulation/spadina.js';
const dir=process.env.EVIDENCE || 'qa/spadina-adversary/facades13';
const {sim,pass,height}=load('Campus'),boxes=sim.sim.boxes;
const round=n=>Math.round(n*10000)/10000;
function scan(id,zone,x,y,u,v,ds=.01){
 const n=Math.ceil(Math.hypot(u-x,v-y)/ds);
 let last,high=0,runs=[];
 for(let j=0;j<=n;j++){
  const a=x+(u-x)*j/n,b=y+(v-y)*j/n,px=a+(zone==='H'?152.17:0),py=b+(zone==='H'?-961.01:0);
  const z=height(px,py),p={x:px,y:py,z},open=pass(px,py);
  const issue=open ? (last?.open && sweep(last,p,boxes)?'sweep':last?.open&&Math.abs(z-last.z)>.27?'ledge':'open')
   : collides(px,py,boxes)?'box':zone==='A'&&!annexZone(px,py)?'border':'profile';
  const sample=[round(a),round(b),round(z)];
  if(last?.open && open)high=Math.max(high,Math.abs(z-last.z));
  if(runs.at(-1)?.issue!==issue)runs.push({issue,start:sample});
  runs.at(-1).end=sample;last={...p,open};
 }
 return {id,zone,spacing:ds,count:n+1,maxOpenStep:round(high),runs};
}
const dundas=[['530',-81.439,2.961],['526',-69.181,3.208],['8090',-75.991,4.014]].map(([k,x,wanted])=>{
 const row=scan(k,'H',x,0,x,5,.001);
 row.reported=wanted;row.observed=row.runs.find(t=>t.issue!=='open')?.start?.[1] ?? null;
 row.delta=row.observed==null?null:round(row.observed-wanted);return row;
});
const rail=[-521.25,-521.01,-520.95,-520.84,-520.5].map(y=>scan('Oxford '+y,'C',55.8,y,64,y,.005));
const border=[1543.91,1546.25,1547.3,1551.5,1557,1565.35,1566.48].map(y=>scan('Dupont '+y,'A',-130,y,-158,y));
const result={legend:'H coordinates relative to Chinatown. C and A are campus coordinates. A tests western limit of annexZone. Start outside the door on legal ground.',dundas,rail,border};
fs.writeFileSync(dir+'/sections.json',JSON.stringify(result,null,2)+'\n');
console.log(dundas.map(t=>[t.id,t.observed,t.delta]),rail[2],border[3]);
