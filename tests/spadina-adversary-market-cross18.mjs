// A moved door is not an identical view. Keep the old camera and the
// new axis separately so the old framing can be read in context.
import fs from 'node:fs';
import {join,dirname} from 'node:path';
const d=process.env.EVIDENCE||'qa/spadina-adversary/facades18',dir=join(d,'market'),old=join(dirname(d),'facades'+(Number(d.slice(-2))-1));
const read=(root,k)=>JSON.parse(fs.readFileSync(join(root,k+'.json')));
const shots=read(d,'more'),doors=read(d,'market/doors'),previous=read(old,'market/doors'),lookup=new Map(shots.map(t=>[t.id,t.view]));
const rows=doors.map(t=>{
 const u=previous.find(v=>v.key===t.key);
 const poses=t.views.map((id,i)=>{
   const v=lookup.get(id),q=u?.views[i],z=lookup.get(q);
   if(q&&!z)throw Error('missing '+q);
   const same=z&&v.every((c,k)=>z[k]===c);
   return {id,old:q,same,now:v,before:z};
 });
 const shift=u?Math.hypot(t.wall[0]-u.wall[0],t.wall[1]-u.wall[1]):null;
 return {key:t.key,name:t.label,shift,poses};
});
const stats={keys:rows.length,added:rows.filter(t=>!t.poses[0].old).map(t=>t.key),moved:rows.filter(t=>t.shift>.001).map(t=>[t.key,+t.shift.toFixed(3)]),same:rows.flatMap(t=>t.poses).filter(v=>v.same).length};
console.log(stats);
fs.writeFileSync(join(dir,'cross.json'),JSON.stringify({stats,rows},null,2)+'\n');
