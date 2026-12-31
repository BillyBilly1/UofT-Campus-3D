import fs from 'node:fs';
import {load} from './access-audit.mjs';
const {pass,height}=load('Campus');
const base='qa/spadina-adversary/',src=base+'facades12/',dst=base+'facades13/';
const read=f=>JSON.parse(fs.readFileSync(f+'.json','utf8')),write=(f,q)=>fs.writeFileSync(dst+f+'.json',JSON.stringify(q,null,2)+'\n');
fs.mkdirSync(dst,{recursive:true});
const pre=read(src+'review'),paths=read(src+'paths');
const jobs=read(base+'dupont12/retakes13').map(({key,id,pose:view})=>({key,id,view,free:pass(view[0],view[1]),street:view[2]<2.5}));
const entries=read(base+'dupont12/doorPaths13').filter(q=>[357856,357814,357834,359994].includes(q.id));
write('dupont-paths',entries);
function add(key,tag,x,y,z,u,v,h){
 const view=[x,y,z??height(x,y)+1.65,u,v,h].map(v=>+v.toFixed(3));
 if(!view.every(Number.isFinite))throw Error(key);
 jobs.push({id:'r13-'+key+'-'+tag,key,view,free:pass(x,y),street:z==null});
}
for(const [i,p] of [...entries,...paths.filter(q=>q.id===357601)].entries()){
 const side=i%2===0?1:-1;
 for(const s of (i<6?[side]:[-1,1])){
  const d=Math.max(2.82,p.yStart+1.08),dx=1.78*s;
  add('a'+p.id,'lining'+i+(s===1?'l':'r'),p.entry.x-d*p.k.x+dx*p.k.y,p.entry.y-d*p.k.y-dx*p.k.x,null,p.entry.x,p.entry.y,i<6?1.39:1.92);
 }
}
const points=[
 ['a357856','roof',-116,1597,19.5,-120,1578,5],
 ['a357814','roof',-131,1595,19.5,-130,1577,5],
 ['a357834','roof',-159,1589,19.5,-140,1575,6],
 ['a359994','gate',-158.45,1545.58,1.7,-153.21,1543.9,1.45],
 ['a359994','roof',-134,1531,18,-143,1543,3.5],
 ['a359994','edge',-139.35,1551,null,-146.1,1545.7,2.78],
 ['a139579','threshold',127.7,-320.83,null,125.965,-320.39,.41],
 ['a139579','reverse',128,-318.92,null,125.98,-320.22,.85],
 ['alink140196','ground',58.2,-521.8,null,58.2,-516,.22],
 ['alink140196','ground20',62.5,-522.1,null,59.8,-516,.12],
 ['a138813','roof',199.8,219.5,30.84,198.5,225.77,29.1],
 ['a139091','host',68.8,228.6,15.91,82,241.25,3.1],
 ['a139091','east',95.25,236.22,null,89.7,240.11,3],
 ['hNcontextw76','recess',76,-962.45,null,71.84,-958.1,1.39],
 ['hNcontextw67','recess',77.85,-962.05,null,82.55,-958.1,1.39],
 ['h140707','base',-60.31,-1244.36,null,-56.64,-1241,.53],
 ['h140759','west',-60.37,-1262.74,null,-65.1,-1264.52,1.52]
];
for(const p of points)add(...p);
for(const q of pre.filter(q=>q.status!=='待实景复核'&&!jobs.some(t=>t.key===q.key))){
 const [a,b,,x,y]=q.views[0].pose,d=Math.hypot(x-a,y-b),u=(a-x)/d,v=(b-y)/d;
 const [rx,ry]=q.views[1].pose,side=(rx-x)*v-(ry-y)*u>0?-1:1;
 let best;
 for(const r of [4.23,6.72,9.52,3.18,2.61])for(const i of [1,-1,.51,-.51]){
  const px=x+r*(u+i*side*.57*v),py=y+r*(v-i*side*.57*u);
  if(!best&&pass(px,py))best=[q.key,'edge',px,py,null,x,y,1.68];
 }
 if(best)add(...best);
}
const out=Object.fromEntries(jobs.map(q=>[q.id,q.view]));
if(Object.keys(out).length!==jobs.length)throw Error('duplicate');
console.log(jobs.length,'shots',jobs.filter(q=>q.street&&!q.free).map(q=>q.id));
fs.writeFileSync('/tmp/spcity/inspector13.json',JSON.stringify(out)+'\n');
write('additions',jobs);
