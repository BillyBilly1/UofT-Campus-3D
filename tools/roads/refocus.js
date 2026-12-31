// At a real map edge an eye can face out of the world. Keep the failed
// evidence, then look *inward* along the same segment at the nearest
// exported pavement. Both builds use the identical replacement poses.
// First run without logs, rasterize PREFIX-tries.txt in both builds,
// rerun with the log filenames. Never discard the initial ledger.
import fs from 'node:fs';
const [plan,prefix,...logs]=process.argv.slice(2);
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const axes=read(plan+'/axes.json'),retry=read(prefix+'-review.json'),views=read(prefix+'-views.json');
const counts=logs.map(file=>new Map(fs.readFileSync(file,'utf8').trim().split(/\r?\n/).filter(Boolean).map(row=>{
  const [name,,coverage]=row.split(' ');
  return [name,Number(coverage)];
})));
const candidates={},selected={},legend=[],missing=[];
for(const q of retry)for(const mode of q.low){
  const a=q.anchor;
  if(!a){missing.push({id:q.id,x:q.x,y:q.y,mode});continue;}
  const {px,py,z}=a,[dx,dy]=axes[q.i],key=mode.split('-')[0];
  const [height,back,forward]=({walk:[1.73,.48,4.55],angle:[10.5,11.4,1],
    top:[32,0,0],fpv:[5.7,6.4,1]})[key];
  let best=null;
  // Try both directions first. At a corner the inward view may be
  // slightly oblique. Preserve the requested eye height in each case.
  for(const [j,angle] of [0,180,27,-27,153,-153,74,-74,105,-105].entries()){
    const c=Math.cos(angle*Math.PI/180),s=Math.sin(angle*Math.PI/180);
    const u=dx*c-dy*s,v=dy*c+dx*s,name='edge-'+q.i+'-'+key+'-'+j;
    const pose=[px-back*u,py-back*v,z+height,px+forward*u,py+forward*v,z+(key==='walk'?.23:0)].map(n=>+n.toFixed(4));
    candidates[name]=pose;
    if(!counts.length)continue;
    const fills=counts.map(c=>c.get(name));
    if(fills.some(q=>!Number.isFinite(q)))throw Error('missing replay '+name);
    const quality=Math.min(...fills)-Math.abs(Math.sin(angle*Math.PI/180))*.2;
    if(!best||quality>best.quality)best={name,angle,fills,quality,pose};
  }
  if(!counts.length)continue;
  if(!best||Math.min(...best.fills)<.05)missing.push({id:q.id,x:q.x,y:q.y,mode,best});
  else{
    selected[best.name]=best.pose;
    legend.push({id:q.id,station:q.i,mode,anchor:a,...best});
  }
}
const save=(f,value)=>fs.writeFileSync(prefix+'-'+f+'.json',JSON.stringify(value));
if(!counts.length)fs.writeFileSync(prefix+'-tries.txt',Object.entries(candidates).map(([k,v])=>
  [k,352,208,...v,86,90].join(' ')).join('\n')+'\n');
else{
  save('recovered',legend);save('edge',selected);
  save('patrol',{...views,...selected});
}
save('unresolved',missing);
console.log({attempts:Object.keys(candidates).length,selected:legend.length,missing:missing.length});
if(missing.length)process.exitCode=1;
