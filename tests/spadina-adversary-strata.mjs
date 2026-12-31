// Keep the original pending and rejected units distinct. Use only IDs and
// original groups from the other register, not its visual criteria or votes.
import fs from 'node:fs';
import {dirname,join} from 'node:path';
const d=process.env.EVIDENCE||'qa/spadina-adversary/facades16';
const read=f=>JSON.parse(fs.readFileSync(f));
const original=read(join(dirname(d),'west10/facades16.json')).items;
const reviews=read(join(d,'review.json'));
const strata=['退回','待实景复核','侧街','需补证'],counts=[31,105,404,1];
const map=new Map(original.map(t=>[t.key,t.group]));
const rows=reviews.map(({index,key,label,road,status,decision,note,views})=>{
 const group=map.get(key);
 if(!strata.includes(group))throw Error('Unknown group '+key+' '+group);
 return {index,key,label,road,group,status,decision,note,views:views.map(v=>v.path)};
});
if(new Set(rows.map(t=>t.key)).size!==541||map.size!==541)throw Error('Registration mismatch');
const checks=strata.map((g,i)=>{
 const v=rows.filter(t=>t.group===g);
 if(v.length!==counts[i])throw Error('Wrong size '+g);
 return {g,n:v.length,totals:Object.fromEntries(Object.entries(Object.groupBy(v,q=>q.status)).map(([k,l])=>[k,l.length])),issues:v.filter(t=>t.status!=='待实景复核'||i===3).map(t=>t.key)};
});
for(const c of checks)console.log(c);
fs.writeFileSync(join(d,'strata.json'),JSON.stringify({checks,rows},null,2)+'\n');
